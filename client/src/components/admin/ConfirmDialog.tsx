import React from 'react';
import AdminModal from './AdminModal';
import Button from '../ui/button';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  title,
  message,
  confirmLabel = 'Delete',
  loading = false,
  onConfirm,
  onCancel,
}) => {
  return (
    <AdminModal open={open} title={title} onClose={onCancel} maxWidthClass="max-w-md">
      <p className="text-sm text-gray-600 mb-6">{message}</p>
      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={onCancel} disabled={loading}>
          Cancel
        </Button>
        <Button
          onClick={onConfirm}
          isLoading={loading}
          className="bg-red-600 hover:bg-red-700 text-white"
        >
          {confirmLabel}
        </Button>
      </div>
    </AdminModal>
  );
};

export default ConfirmDialog;
