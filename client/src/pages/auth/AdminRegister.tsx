import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { UserPlus, Mail, Lock, User, KeyRound, CheckCircle, AlertCircle } from 'lucide-react';
import { authApi } from '../../api/authApi';
import Button from '../../components/ui/button';
import PasswordInput from '../../components/ui/PasswordInput';
import OtpVerificationCard from '../../components/ui/OtpVerificationCard';

const AdminRegister: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [secretKey, setSecretKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [verified, setVerified] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('Full name must be at least 2 characters.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!secretKey.trim()) {
      setError('Registration secret key is required.');
      return;
    }

    setLoading(true);
    try {
      const res = await authApi.adminRegister({
        name: name.trim(),
        email: email.trim(),
        password,
        secretKey: secretKey.trim(),
      });
      setPreviewMode(Boolean(res.data?.emailPreviewMode));
      setSubmitted(true);
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-600/20 text-red-400 mb-4">
            <UserPlus className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Admin Registration</h1>
          <p className="text-gray-400 text-sm">
            Request an admin account (pending approval before login)
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          {verified ? (
            <div className="text-center py-4 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Email Verified!</h2>
              <p className="text-sm text-gray-600">
                Your email <strong>{email}</strong> is verified. Once your account is
                activated with assigned permissions, you can sign in.
              </p>
              <Link
                to="/admin/login"
                className="inline-flex px-6 py-2.5 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-black"
              >
                Go to Admin Login
              </Link>
            </div>
          ) : submitted ? (
            <OtpVerificationCard
              email={email.trim()}
              previewMode={previewMode}
              onVerified={() => setVerified(true)}
            />
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                  <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <User className="w-4 h-4 inline mr-1.5" />
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500"
                  placeholder="Your name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <Mail className="w-4 h-4 inline mr-1.5" />
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500"
                  placeholder="you@inkmasters.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <Lock className="w-4 h-4 inline mr-1.5" />
                  Password (min 8 characters)
                </label>
                <PasswordInput
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  minLength={8}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <Lock className="w-4 h-4 inline mr-1.5" />
                  Confirm Password
                </label>
                <PasswordInput
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  minLength={8}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <KeyRound className="w-4 h-4 inline mr-1.5" />
                  Registration Secret Key
                </label>
                <PasswordInput
                  value={secretKey}
                  onChange={(e) => setSecretKey(e.target.value)}
                  placeholder="Enter studio secret key"
                  autoComplete="off"
                  required
                />
              </div>

              <Button type="submit" isLoading={loading} className="w-full mt-2" size="lg">
                Submit Registration
              </Button>

              <div className="text-center text-sm text-gray-600 pt-3 border-t border-gray-200 space-y-1.5">
                <p>
                  Already approved?{' '}
                  <Link to="/admin/login" className="text-red-600 font-semibold hover:underline">
                    Sign in here
                  </Link>
                </p>
                <p>
                  Already received an OTP?{' '}
                  <Link
                    to={`/verify-email?portal=admin${email.trim() ? `&email=${encodeURIComponent(email.trim())}` : ''}`}
                    className="text-red-600 font-medium hover:underline"
                  >
                    Enter OTP here
                  </Link>
                </p>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default AdminRegister;
