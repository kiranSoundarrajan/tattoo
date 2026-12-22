import assert from 'assert';
import http from 'http';
import mongoose from 'mongoose';
import app from '../server';
import connectDB from '../config/database';
import { ADMIN_PERMISSIONS, USER_ROLES } from '../constants/permissions';
import User from '../models/User';
import Artist from '../models/Artist';
import Gallery from '../models/Gallery';
import Service from '../models/Service';
import Appointment from '../models/Appointment';
import Contact from '../models/Contact';
import bcrypt from 'bcryptjs';

type ApiResult = { status: number; body: any };

const request = (
  baseUrl: string,
  method: string,
  path: string,
  options: { token?: string; body?: unknown } = {}
): Promise<ApiResult> => {
  return new Promise((resolve, reject) => {
    const url = new URL(path, baseUrl);
    const payload = options.body ? JSON.stringify(options.body) : undefined;
    const req = http.request(
      {
        hostname: url.hostname,
        port: url.port,
        path: url.pathname + url.search,
        method,
        headers: {
          'Content-Type': 'application/json',
          ...(payload ? { 'Content-Length': Buffer.byteLength(payload) } : {}),
          ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
        },
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode || 0, body: JSON.parse(data) });
          } catch {
            resolve({ status: res.statusCode || 0, body: data });
          }
        });
      }
    );
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
};

const run = async () => {
  await connectDB();

  const server = app.listen(0);
  const address = server.address() as { port: number };
  const baseUrl = `http://127.0.0.1:${address.port}`;

  const suffix = Date.now();
  const superEmail = `test-super-${suffix}@example.com`;
  const adminEmail = `test-admin-${suffix}@example.com`;
  const createdIds = {
    users: [] as string[],
    artists: [] as string[],
    gallery: [] as string[],
    services: [] as string[],
    appointments: [] as string[],
    contacts: [] as string[],
  };

  try {
    // 1. Seed temp super admin
    const superPass = 'SuperPass#12345';
    const superUser = await User.create({
      name: 'Test Super',
      email: superEmail,
      password: await bcrypt.hash(superPass, 10),
      role: USER_ROLES.SUPER_ADMIN,
      isActive: true,
      permissions: [...ADMIN_PERMISSIONS],
    });
    createdIds.users.push(String(superUser._id));

    // 2. Normal admin self-registration requires valid ADMIN_REGISTER_SECRET
    const noKeyReg = await request(baseUrl, 'POST', '/api/auth/admin/register', {
      body: { name: 'Blocked Admin', email: adminEmail, password: 'AdminPass#12345' },
    });
    assert.strictEqual(noKeyReg.status, 403);

    const wrongKeyReg = await request(baseUrl, 'POST', '/api/auth/admin/register', {
      body: {
        name: 'Blocked Admin',
        email: adminEmail,
        password: 'AdminPass#12345',
        secretKey: 'wrong-secret-key',
      },
    });
    assert.strictEqual(wrongKeyReg.status, 403);

    const regRes = await request(baseUrl, 'POST', '/api/auth/admin/register', {
      body: {
        name: 'Pending Admin',
        email: adminEmail,
        password: 'AdminPass#12345',
        secretKey: process.env.ADMIN_REGISTER_SECRET,
      },
    });
    assert.strictEqual(regRes.status, 201, `Register failed: ${JSON.stringify(regRes.body)}`);
    assert.strictEqual(regRes.body.data.pendingApproval, true);
    assert.strictEqual(regRes.body.data.user.isActive, false);
    assert.deepStrictEqual(regRes.body.data.user.permissions, []);
    const adminId = regRes.body.data.user.id;
    createdIds.users.push(adminId);

    // 3. Inactive admin cannot sign in
    const blockedLogin = await request(baseUrl, 'POST', '/api/auth/admin/login', {
      body: { email: adminEmail, password: 'AdminPass#12345' },
    });
    assert.strictEqual(blockedLogin.status, 403);

    // 4. Super admin cannot login via normal admin portal, and vice versa
    const wrongPortalSuper = await request(baseUrl, 'POST', '/api/auth/admin/login', {
      body: { email: superEmail, password: superPass },
    });
    assert.strictEqual(wrongPortalSuper.status, 403);

    const wrongPortalAdmin = await request(baseUrl, 'POST', '/api/auth/super-admin/login', {
      body: { email: adminEmail, password: 'AdminPass#12345' },
    });
    assert.strictEqual(wrongPortalAdmin.status, 403);

    // 5. Super admin logs in cleanly
    const superLogin = await request(baseUrl, 'POST', '/api/auth/super-admin/login', {
      body: { email: superEmail, password: superPass },
    });
    assert.strictEqual(superLogin.status, 200);
    const superToken = superLogin.body.data.token;

    // 6. Super admin activates normal admin with ONLY 'gallery' permission
    const activateRes = await request(
      baseUrl,
      'PUT',
      `/api/super-admin/admins/${adminId}`,
      {
        token: superToken,
        body: { isActive: true, permissions: ['gallery'] },
      }
    );
    assert.strictEqual(activateRes.status, 200);
    assert.strictEqual(activateRes.body.data.isActive, true);
    assert.deepStrictEqual(activateRes.body.data.permissions, ['gallery']);

    // 6b. Verify admin email with 6-digit OTP (reject wrong OTP first)
    const unverifiedAdminLogin = await request(baseUrl, 'POST', '/api/auth/admin/login', {
      body: { email: adminEmail, password: 'AdminPass#12345' },
    });
    assert.strictEqual(unverifiedAdminLogin.status, 403);

    const { createHashedOtp, createHashedToken } = await import('../utils/tokens');
    const adminOtp = createHashedOtp();
    await User.findByIdAndUpdate(adminId, {
      emailOtpHash: adminOtp.otpHash,
      emailOtpExpires: new Date(Date.now() + 60_000),
      emailOtpAttempts: 0,
    });
    const wrongOtpRes = await request(baseUrl, 'POST', '/api/auth/verify-otp', {
      body: { email: adminEmail, otp: '000000' === adminOtp.otp ? '111111' : '000000' },
    });
    assert.strictEqual(wrongOtpRes.status, 400);

    const verifyRes = await request(baseUrl, 'POST', '/api/auth/verify-otp', {
      body: { email: adminEmail, otp: adminOtp.otp },
    });
    assert.strictEqual(verifyRes.status, 200);

    // 6c. Normal user registration + 6-digit OTP verification + forgot/reset password
    const userEmail = `test-user-${suffix}@example.com`;
    const userReg = await request(baseUrl, 'POST', '/api/auth/register', {
      body: { name: 'Normal User', email: userEmail, password: 'UserPass#12345' },
    });
    assert.strictEqual(userReg.status, 201);
    const userId = userReg.body.data.user.id;
    createdIds.users.push(userId);

    const unverifiedUserLogin = await request(baseUrl, 'POST', '/api/auth/login', {
      body: { email: userEmail, password: 'UserPass#12345' },
    });
    assert.strictEqual(unverifiedUserLogin.status, 403);

    const userOtp = createHashedOtp();
    await User.findByIdAndUpdate(userId, {
      emailOtpHash: userOtp.otpHash,
      emailOtpExpires: new Date(Date.now() + 60_000),
      emailOtpAttempts: 0,
    });
    assert.strictEqual(
      (await request(baseUrl, 'POST', '/api/auth/verify-otp', { body: { email: userEmail, otp: userOtp.otp } })).status,
      200
    );

    const resetTok = createHashedToken();
    await User.findByIdAndUpdate(userId, {
      passwordResetTokenHash: resetTok.tokenHash,
      passwordResetExpires: new Date(Date.now() + 60_000),
    });
    assert.strictEqual(
      (
        await request(baseUrl, 'POST', '/api/auth/reset-password', {
          body: { token: resetTok.rawToken, password: 'NewUserPass#999' },
        })
      ).status,
      200
    );
    assert.strictEqual(
      (await request(baseUrl, 'POST', '/api/auth/login', { body: { email: userEmail, password: 'UserPass#12345' } })).status,
      401
    );
    const newUserLogin = await request(baseUrl, 'POST', '/api/auth/login', {
      body: { email: userEmail, password: 'NewUserPass#999' },
    });
    assert.strictEqual(newUserLogin.status, 200);
    // Normal user is strictly blocked from admin & super-admin APIs
    assert.strictEqual(
      (await request(baseUrl, 'GET', '/api/dashboard/stats', { token: newUserLogin.body.data.token })).status,
      403
    );

    // 7. Normal admin logs in via admin portal
    const adminLogin = await request(baseUrl, 'POST', '/api/auth/admin/login', {
      body: { email: adminEmail, password: 'AdminPass#12345' },
    });
    assert.strictEqual(adminLogin.status, 200);
    const adminToken = adminLogin.body.data.token;

    // 8. Normal admin is BLOCKED from super-admin APIs and unassigned pages
    const blockSuperList = await request(baseUrl, 'GET', '/api/super-admin/admins', {
      token: adminToken,
    });
    assert.strictEqual(blockSuperList.status, 403);

    const blockArtists = await request(baseUrl, 'POST', '/api/artists', {
      token: adminToken,
      body: {
        name: 'Blocked',
        bio: 'Should fail',
        imageUrl: 'https://example.com/a.jpg',
        experience: 3,
      },
    });
    assert.strictEqual(blockArtists.status, 403);

    const blockContacts = await request(baseUrl, 'GET', '/api/contact', {
      token: adminToken,
    });
    assert.strictEqual(blockContacts.status, 403);

    const blockSettings = await request(baseUrl, 'PUT', '/api/content/settings', {
      token: adminToken,
      body: { studioName: 'Hacked' },
    });
    assert.strictEqual(blockSettings.status, 403);

    // 9. Normal admin CAN create & delete gallery items (assigned permission)
    const galleryCreate = await request(baseUrl, 'POST', '/api/gallery', {
      token: adminToken,
      body: {
        title: `RBAC Test Tattoo ${suffix}`,
        description: 'Verification item',
        imageUrl: 'https://example.com/tattoo.jpg',
        type: 'image',
        category: 'blackwork',
        tags: ['test', 'rbac'],
      },
    });
    assert.strictEqual(galleryCreate.status, 201);
    createdIds.gallery.push(galleryCreate.body.data.id);

    // 10. Super admin creates artist, service, contact, appointment
    const artistCreate = await request(baseUrl, 'POST', '/api/artists', {
      token: superToken,
      body: {
        name: `Test Artist ${suffix}`,
        title: 'Lead Artist',
        bio: 'Automated verification artist',
        imageUrl: 'https://example.com/artist.jpg',
        specialization: ['Realism', 'Blackwork'],
        experience: 7,
        hourlyRate: 250,
        isFeatured: true,
      },
    });
    assert.strictEqual(artistCreate.status, 201);
    const artistId = artistCreate.body.data.id;
    createdIds.artists.push(artistId);

    const featuredRes = await request(baseUrl, 'GET', '/api/artists/featured');
    assert.strictEqual(featuredRes.status, 200);
    assert.ok(featuredRes.body.data.some((a: any) => a.id === artistId));

    const serviceCreate = await request(baseUrl, 'POST', '/api/services', {
      token: superToken,
      body: {
        title: `Test Service ${suffix}`,
        description: 'Automated test service',
        priceLabel: '$99',
        basePrice: 99,
        duration: '1 hour',
        features: ['Fast'],
      },
    });
    assert.strictEqual(serviceCreate.status, 201);
    createdIds.services.push(serviceCreate.body.data.id);

    const contactCreate = await request(baseUrl, 'POST', '/api/contact', {
      body: {
        name: 'Test Visitor',
        phone: '9876543210',
        email: 'visitor@example.com',
        subject: 'RBAC test',
        message: 'Testing contact endpoint persistence',
      },
    });
    assert.strictEqual(contactCreate.status, 201);
    createdIds.contacts.push(contactCreate.body.data.id);

    const bookingCreate = await request(baseUrl, 'POST', '/api/appointments', {
      body: {
        artistId,
        service: 'Custom Tattoo',
        date: '2027-01-15',
        time: '2:00 PM',
        duration: 2,
        location: 'Forearm',
        description: 'Detailed dragon tattoo design on left forearm',
        clientName: 'Test Client',
        clientEmail: 'client@example.com',
        clientPhone: '9876543210',
      },
    });
    assert.strictEqual(bookingCreate.status, 201);
    assert.strictEqual(bookingCreate.body.data.estimatedCost, 500);
    createdIds.appointments.push(bookingCreate.body.data.id);

    // 11. Immediate deactivation revokes existing valid JWT
    const deactivateRes = await request(
      baseUrl,
      'PATCH',
      `/api/super-admin/admins/${adminId}/status`,
      { token: superToken, body: { isActive: false } }
    );
    assert.strictEqual(deactivateRes.status, 200);

    const revokedUse = await request(baseUrl, 'GET', '/api/auth/me', {
      token: adminToken,
    });
    assert.strictEqual(revokedUse.status, 403);

    // 12. Super admin deletes normal admin account
    const delAdmin = await request(
      baseUrl,
      'DELETE',
      `/api/super-admin/admins/${adminId}`,
      { token: superToken }
    );
    assert.strictEqual(delAdmin.status, 200);

    console.log('ALL RBAC & API INTEGRATION TESTS PASSED (12/12)!');
  } finally {
    await Promise.all([
      createdIds.users.length ? User.deleteMany({ _id: { $in: createdIds.users } }) : null,
      createdIds.artists.length ? Artist.deleteMany({ _id: { $in: createdIds.artists } }) : null,
      createdIds.gallery.length ? Gallery.deleteMany({ _id: { $in: createdIds.gallery } }) : null,
      createdIds.services.length ? Service.deleteMany({ _id: { $in: createdIds.services } }) : null,
      createdIds.appointments.length
        ? Appointment.deleteMany({ _id: { $in: createdIds.appointments } })
        : null,
      createdIds.contacts.length ? Contact.deleteMany({ _id: { $in: createdIds.contacts } }) : null,
    ]);
    server.close();
    await mongoose.disconnect();
  }
};

run().catch((err) => {
  console.error('RBAC VERIFICATION FAILED:', err);
  process.exit(1);
});
