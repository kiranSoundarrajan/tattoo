import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { KeyRound, Mail, CheckCircle, AlertCircle } from 'lucide-react';
import { authApi } from '../../api/authApi';
import Button from '../../components/ui/button';

const ForgotPassword: React.FC = () => {
  const [searchParams] = useSearchParams();
  const portal = searchParams.get('portal') === 'admin' ? 'admin' : 'user';
  const backToLogin = portal === 'admin' ? '/admin/login' : '/login';

  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await authApi.forgotPassword(email.trim(), portal);
      setPreviewMode(Boolean(res.data?.previewMode));
      setSubmitted(true);
    } catch (err: any) {
      setError(err.message || 'Could not process request');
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
            <KeyRound className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Forgot Password</h1>
          <p className="text-gray-400 text-sm">
            Enter your email address and we'll send you a reset link
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          {submitted ? (
            <div className="text-center py-4 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Check Your Inbox</h2>
              <p className="text-sm text-gray-600">
                If an account exists for <strong>{email}</strong>, a password reset link
                has been sent. It expires in 1 hour.
              </p>
              {previewMode && (
                <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg p-2.5">
                  SMTP is not configured yet — check the backend terminal log for the reset
                  link.
                </p>
              )}
              <Link
                to={backToLogin}
                className="inline-flex px-6 py-2.5 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-black"
              >
                Back to Sign In
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                  <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{error}</span>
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

              <Button type="submit" isLoading={loading} className="w-full" size="lg">
                Send Reset Link
              </Button>

              <p className="text-center text-sm text-gray-600 pt-3 border-t border-gray-200">
                <Link to={backToLogin} className="text-red-600 font-semibold hover:underline">
                  ← Back to Sign In
                </Link>
              </p>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
