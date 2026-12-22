import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import OtpVerificationCard from '../../components/ui/OtpVerificationCard';

const VerifyEmail: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialEmail = searchParams.get('email') || '';
  const resent = searchParams.get('resent') === '1';
  const portal = searchParams.get('portal') === 'admin' ? 'admin' : 'user';
  const loginPath = portal === 'admin' ? '/admin/login' : '/login';

  const [verifiedInfo, setVerifiedInfo] = useState<{
    email: string;
    isActive: boolean;
  } | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 space-y-5">
        {verifiedInfo ? (
          <div className="text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-green-100 text-green-600 flex items-center justify-center">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Email Verified!</h1>
            <p className="text-sm text-gray-600">
              <strong>{verifiedInfo.email}</strong> has been verified successfully.
            </p>
            {!verifiedInfo.isActive && (
              <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-3">
                Your account is pending activation and permission assignment before login.
              </p>
            )}
            <Link
              to={loginPath}
              className="inline-flex px-6 py-2.5 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700"
            >
              Go to Sign In
            </Link>
          </div>
        ) : (
          <>
            {resent && (
              <div className="p-3 rounded-lg bg-green-50 border border-green-200 text-green-700 text-sm text-center">
                A new 6-digit OTP has been sent to your email. Enter it below.
              </div>
            )}
            <OtpVerificationCard
              email={initialEmail}
              allowEmailEdit
              onVerified={(res) =>
                setVerifiedInfo({ email: res.email, isActive: res.isActive })
              }
            />
            <div className="text-center pt-3 border-t border-gray-200">
              <Link to={loginPath} className="text-sm text-gray-600 hover:text-gray-900">
                ← Back to Sign In
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;
