import React, { useEffect, useState } from 'react';
import { ShieldCheck, AlertCircle, CheckCircle, RotateCw } from 'lucide-react';
import { authApi } from '../../api/authApi';
import Button from './button';

interface OtpVerificationCardProps {
  email: string;
  allowEmailEdit?: boolean;
  previewMode?: boolean;
  onVerified: (result: { email: string; role: string; isActive: boolean }) => void;
}

const RESEND_COOLDOWN_SEC = 30;

const OtpVerificationCard: React.FC<OtpVerificationCardProps> = ({
  email: initialEmail,
  allowEmailEdit = false,
  previewMode: initialPreview = false,
  onVerified,
}) => {
  const [email, setEmail] = useState(initialEmail);
  const [otp, setOtp] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [cooldown, setCooldown] = useState(initialEmail ? RESEND_COOLDOWN_SEC : 0);
  const [previewMode, setPreviewMode] = useState(initialPreview);

  useEffect(() => {
    setEmail(initialEmail);
  }, [initialEmail]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const handleOtpChange = (value: string) => {
    const digitsOnly = value.replace(/\D/g, '').slice(0, 6);
    setOtp(digitsOnly);
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');

    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    if (!/^\d{6}$/.test(otp)) {
      setError('Please enter the 6-digit OTP sent to your email.');
      return;
    }

    setVerifying(true);
    try {
      const res = await authApi.verifyEmailOtp(email.trim(), otp);
      onVerified(res.data);
    } catch (err: any) {
      setError(err.message || 'Invalid or expired OTP.');
    } finally {
      setVerifying(false);
    }
  };

  const handleResend = async () => {
    if (!email.trim() || cooldown > 0) return;
    setError('');
    setInfo('');
    setResending(true);
    try {
      const res = await authApi.resendVerification(email.trim());
      setPreviewMode(Boolean(res.data?.previewMode));
      setInfo('A new 6-digit OTP has been sent to your email.');
      setCooldown(RESEND_COOLDOWN_SEC);
      setOtp('');
    } catch (err: any) {
      setError(err.message || 'Failed to resend OTP.');
    } finally {
      setResending(false);
    }
  };

  return (
    <form onSubmit={handleVerify} className="space-y-4">
      <div className="text-center space-y-1.5">
        <div className="w-14 h-14 mx-auto rounded-full bg-red-100 text-red-600 flex items-center justify-center">
          <ShieldCheck className="w-7 h-7" />
        </div>
        <h2 className="text-xl font-bold text-gray-900">Enter Verification OTP</h2>
        <p className="text-sm text-gray-600">
          We sent a 6-digit OTP to{' '}
          <strong className="text-gray-900">{email || 'your email'}</strong>. It expires
          in 10 minutes.
        </p>
      </div>

      {previewMode && (
        <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-2.5 text-center">
          SMTP is not configured yet — check the backend terminal log for the 6-digit OTP.
        </p>
      )}

      {error && (
        <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
          <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {info && (
        <div className="flex items-start gap-2 p-3 rounded-lg bg-green-50 border border-green-200 text-green-700 text-sm">
          <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <span>{info}</span>
        </div>
      )}

      {allowEmailEdit && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 text-sm"
            placeholder="you@example.com"
            required
          />
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5 text-center">
          6-Digit OTP Code
        </label>
        <input
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          autoFocus
          value={otp}
          onChange={(e) => handleOtpChange(e.target.value)}
          placeholder="000000"
          maxLength={6}
          className="w-full px-4 py-3.5 text-center text-2xl font-bold tracking-[0.6em] rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500"
          required
        />
      </div>

      <Button type="submit" isLoading={verifying} className="w-full" size="lg">
        Verify OTP
      </Button>

      <div className="text-center pt-1">
        <button
          type="button"
          onClick={handleResend}
          disabled={resending || cooldown > 0 || !email.trim()}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-red-600 hover:underline disabled:text-gray-400 disabled:no-underline"
        >
          <RotateCw className={`w-4 h-4 ${resending ? 'animate-spin' : ''}`} />
          {cooldown > 0 ? `Resend OTP in ${cooldown}s` : 'Resend OTP'}
        </button>
      </div>
    </form>
  );
};

export default OtpVerificationCard;
