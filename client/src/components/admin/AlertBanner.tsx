import React from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';

interface AlertBannerProps {
  type: 'error' | 'success';
  message: string;
}

const AlertBanner: React.FC<AlertBannerProps> = ({ type, message }) => {
  if (!message) return null;
  const isError = type === 'error';

  return (
    <div
      className={`flex items-start gap-2 p-3 rounded-lg text-sm border ${
        isError
          ? 'bg-red-50 border-red-200 text-red-700'
          : 'bg-green-50 border-green-200 text-green-700'
      }`}
    >
      {isError ? (
        <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
      ) : (
        <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
      )}
      <span>{message}</span>
    </div>
  );
};

export default AlertBanner;
