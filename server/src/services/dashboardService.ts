import { USER_ROLES } from '../constants/permissions';
import Appointment from '../models/Appointment';
import Artist from '../models/Artist';
import Contact from '../models/Contact';
import Gallery from '../models/Gallery';
import Service from '../models/Service';
import User from '../models/User';
import { serializeLeanList } from '../models/transform';
import { IAuthenticatedUser } from '../types';

class DashboardService {
  async getStats(user: IAuthenticatedUser) {
    const isSuper = user.role === USER_ROLES.SUPER_ADMIN;
    const canSee = (perm: string) => isSuper || user.permissionSet.has(perm);

    const [
      totalArtists,
      totalGallery,
      totalServices,
      totalBookings,
      pendingBookings,
      totalContacts,
      unreadContacts,
      totalAdmins,
      activeAdmins,
      recentBookings,
      recentContacts,
    ] = await Promise.all([
      canSee('artists') ? Artist.countDocuments() : Promise.resolve(0),
      canSee('gallery') ? Gallery.countDocuments() : Promise.resolve(0),
      canSee('services') ? Service.countDocuments() : Promise.resolve(0),
      canSee('bookings') ? Appointment.countDocuments() : Promise.resolve(0),
      canSee('bookings')
        ? Appointment.countDocuments({ status: 'pending' })
        : Promise.resolve(0),
      canSee('contacts') ? Contact.countDocuments() : Promise.resolve(0),
      canSee('contacts')
        ? Contact.countDocuments({ isRead: false })
        : Promise.resolve(0),
      isSuper
        ? User.countDocuments({ role: USER_ROLES.ADMIN })
        : Promise.resolve(0),
      isSuper
        ? User.countDocuments({ role: USER_ROLES.ADMIN, isActive: true })
        : Promise.resolve(0),
      canSee('bookings')
        ? Appointment.find().sort({ createdAt: -1 }).limit(5).lean()
        : Promise.resolve([]),
      canSee('contacts')
        ? Contact.find().sort({ createdAt: -1 }).limit(5).lean()
        : Promise.resolve([]),
    ]);

    return {
      counts: {
        totalArtists,
        totalGallery,
        totalServices,
        totalBookings,
        pendingBookings,
        totalContacts,
        unreadContacts,
        ...(isSuper ? { totalAdmins, activeAdmins } : {}),
      },
      recentBookings: serializeLeanList(recentBookings),
      recentContacts: serializeLeanList(recentContacts),
    };
  }
}

export default new DashboardService();
