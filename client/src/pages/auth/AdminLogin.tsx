import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, Shield, AlertCircle, CheckCircle } from 'lucide-react';
import { authApi } from '../../api/authApi';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { clearError, loginAdmin } from '../../store/slices/authSlice';
import Button from '../../components/ui/button';
import PasswordInput from '../../components/ui/PasswordInput';

const AdminLogin: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.auth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [resendMsg, setResendMsg] = useState('');
  const [resending, setResending] = useState(false);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const isUnverified = (error || '').toLowerCase().includes('verify your email');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResendMsg('');
    const result = await dispatch(loginAdmin({ email, password }));
    if (loginAdmin.fulfilled.match(result)) {
      navigate('/admin', { replace: true });
    }
  };

  const handleResend = async () => {
    if (!email.trim()) return;
    setResending(true);
    setResendMsg('');
    try {
      await authApi.resendVerification(email.trim());
      navigate(
        `/verify-email?portal=admin&resent=1&email=${encodeURIComponent(email.trim())}`
      );
    } catch (err: any) {
      setResendMsg(err.message || 'Failed to resend OTP.');
    } finally {
      setResending(false);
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
            <Shield className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            <span className="text-red-500">Ink</span> Admin Portal
          </h1>
          <p className="text-gray-400 text-sm">Sign in with your admin account</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 space-y-5">
          {error && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm space-y-2">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>{error}</span>
              </div>
              {isUnverified && (
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <Link
                    to={`/verify-email?portal=admin&email=${encodeURIComponent(email.trim())}`}
                    className="inline-flex px-3 py-1.5 rounded-md bg-red-600 text-white text-xs font-semibold hover:bg-red-700"
                  >
                    Enter OTP Now
                  </Link>
                  <button
                    type="button"
                    onClick={handleResend}
                    disabled={resending}
                    className="inline-flex px-3 py-1.5 rounded-md border border-red-300 bg-white text-red-700 text-xs font-semibold hover:bg-red-50"
                  >
                    {resending ? 'Sending OTP...' : 'Resend OTP & Enter'}
                  </button>
                </div>
              )}
            </div>
          )}

          {resendMsg && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-green-50 border border-green-200 text-green-700 text-sm">
              <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{resendMsg}</span>
            </div>
          )}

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
              placeholder="admin@inkmasters.com"
              required
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-sm font-medium text-gray-700">
                <Lock className="w-4 h-4 inline mr-1.5" />
                Password
              </label>
              <Link
                to="/forgot-password?portal=admin"
                className="text-xs font-medium text-red-600 hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <PasswordInput
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <Button type="submit" isLoading={loading} className="w-full" size="lg">
            Sign In to Admin Panel
          </Button>

          <div className="pt-4 border-t border-gray-200 text-center text-sm space-y-2">
            <p className="text-gray-600">
              Need an admin account?{' '}
              <Link to="/admin/register" className="text-red-600 font-semibold hover:underline">
                Register here
              </Link>
            </p>
            <p className="text-gray-600">
              Have an OTP to verify?{' '}
              <Link
                to={`/verify-email?portal=admin${email.trim() ? `&email=${encodeURIComponent(email.trim())}` : ''}`}
                className="text-red-600 font-medium hover:underline"
              >
                Verify Email with OTP
              </Link>
            </p>
          </div>
        </form>

        <div className="text-center mt-6">
          <Link to="/" className="text-gray-400 hover:text-white text-sm">
            ← Back to Main Website
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
