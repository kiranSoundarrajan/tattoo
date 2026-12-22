import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, User, AlertCircle, CheckCircle } from 'lucide-react';
import { authApi } from '../../api/authApi';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { clearError, loginUser } from '../../store/slices/authSlice';
import Button from '../../components/ui/button';
import PasswordInput from '../../components/ui/PasswordInput';

const UserLogin: React.FC = () => {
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
    const result = await dispatch(loginUser({ email, password }));
    if (loginUser.fulfilled.match(result)) {
      navigate('/', { replace: true });
    }
  };

  const handleResend = async () => {
    if (!email.trim()) return;
    setResending(true);
    setResendMsg('');
    try {
      await authApi.resendVerification(email.trim());
      navigate(
        `/verify-email?portal=user&resent=1&email=${encodeURIComponent(email.trim())}`
      );
    } catch (err: any) {
      setResendMsg(err.message || 'Could not resend OTP.');
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-red-100 text-red-600 mb-4">
            <User className="w-7 h-7" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-1">Welcome Back</h1>
          <p className="text-gray-600 text-sm">Sign in to your account</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 space-y-5"
        >
          {error && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm space-y-2">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>{error}</span>
              </div>
              {isUnverified && (
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <Link
                    to={`/verify-email?portal=user&email=${encodeURIComponent(email.trim())}`}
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
              placeholder="you@example.com"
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
                to="/forgot-password?portal=user"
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
            Sign In
          </Button>

          <div className="text-center text-sm text-gray-600 pt-4 border-t border-gray-200 space-y-2">
            <p>
              Don't have an account?{' '}
              <Link to="/register" className="text-red-600 font-semibold hover:underline">
                Create account
              </Link>
            </p>
            <p>
              Have an OTP to verify?{' '}
              <Link
                to={`/verify-email?portal=user${email.trim() ? `&email=${encodeURIComponent(email.trim())}` : ''}`}
                className="text-red-600 font-medium hover:underline"
              >
                Verify Email with OTP
              </Link>
            </p>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default UserLogin;
