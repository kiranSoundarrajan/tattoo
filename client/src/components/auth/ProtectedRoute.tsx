import React, { useEffect, useMemo } from 'react';
import { Navigate, useLocation, Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchCurrentUser } from '../../store/slices/authSlice';
import {
  AdminPermission,
  buildPermissionSet,
  canAccessPermission,
  USER_ROLES,
  UserRole,
} from '../../constants/permissions';
import LoadingSpinner from '../ui/LoadingSpinner';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: readonly UserRole[];
  requiredPermission?: AdminPermission;
  redirectTo?: string;
}

const DEFAULT_ADMIN_ROLES: readonly UserRole[] = [
  USER_ROLES.SUPER_ADMIN,
  USER_ROLES.ADMIN,
];

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  allowedRoles = DEFAULT_ADMIN_ROLES,
  requiredPermission,
  redirectTo = '/admin/login',
}) => {
  const location = useLocation();
  const dispatch = useAppDispatch();
  const { user, token, initialized, isAuthenticated } = useAppSelector(
    (state) => state.auth
  );

  const allowedRoleSet = useMemo(() => new Set<string>(allowedRoles), [allowedRoles]);
  const permissionSet = useMemo(
    () => buildPermissionSet(user?.permissions),
    [user?.permissions]
  );

  useEffect(() => {
    if (token && !initialized) {
      dispatch(fetchCurrentUser());
    }
  }, [dispatch, token, initialized]);

  if (token && !initialized) {
    return <LoadingSpinner fullScreen />;
  }

  if (!token || !isAuthenticated || !user) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }

  if (!user.isActive || !allowedRoleSet.has(user.role)) {
    const fallback =
      redirectTo === '/super-admin/login' ? '/super-admin/login' : '/admin/login';
    return <Navigate to={fallback} state={{ from: location }} replace />;
  }

  if (
    requiredPermission &&
    !canAccessPermission(user.role, permissionSet, requiredPermission)
  ) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-200">
          <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Permission Required
          </h2>
          <p className="text-gray-600 text-sm mb-6">
            You do not have permission to manage the{' '}
            <span className="font-semibold text-gray-900">
              {requiredPermission}
            </span>{' '}
            section. Ask a Super Admin to grant access if needed.
          </p>
          <Link
            to="/admin"
            className="inline-flex px-5 py-2.5 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-black transition-colors"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;
