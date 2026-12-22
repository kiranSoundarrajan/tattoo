import React from 'react';
import LoadingSpinner from '../ui/LoadingSpinner';

interface EmptyStateProps {
  loading?: boolean;
  message: React.ReactNode;
}

const EmptyState: React.FC<EmptyStateProps> = ({ loading = false, message }) => {
  if (loading) {
    return (
      <div className="py-16 flex justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 py-14 px-6 text-center text-gray-500 text-sm">
      {message}
    </div>
  );
};

export default EmptyState;
