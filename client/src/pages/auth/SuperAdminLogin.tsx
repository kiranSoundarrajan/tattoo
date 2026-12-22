import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Crown, Lock, Mail, AlertCircle } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { clearError, loginSuperAdmin } from '../../store/slices/authSlice';
import Button from '../../components/ui/button';
import PasswordInput from '../../components/ui/PasswordInput';

const SuperAdminLogin: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.auth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await dispatch(loginSuperAdmin({ email, password }));
    if (loginSuperAdmin.fulfilled.match(result)) {
      navigate('/super-admin/admins', { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-neutral-900 to-black flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40 mb-4">
            <Crown className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            <span className="text-amber-400">Super</span> Admin Console
          </h1>
          <p className="text-gray-400 text-sm">
            Restricted access — full platform control
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-gray-900 border border-amber-500/30 rounded-2xl shadow-2xl p-8 space-y-5"
        >
          {error && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-red-950/60 border border-red-500/40 text-red-200 text-sm">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              <Mail className="w-4 h-4 inline mr-1.5" />
              Super Admin Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              placeholder="superadmin@inkmasters.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              <Lock className="w-4 h-4 inline mr-1.5" />
              Password
            </label>
            <PasswordInput
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              inputClassName="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              buttonClassName="text-gray-400 hover:text-white"
              placeholder="••••••••"
              required
            />
          </div>

          <Button
            type="submit"
            isLoading={loading}
            className="w-full bg-amber-500 hover:bg-amber-400 text-gray-950 font-semibold"
            size="lg"
          >
            Sign In as Super Admin
          </Button>
        </form>

        <div className="text-center mt-6">
          <Link to="/" className="text-gray-500 hover:text-gray-300 text-sm">
            ← Back to Main Website
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default SuperAdminLogin;
