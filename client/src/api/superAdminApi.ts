import api, { ApiEnvelope, unwrapData } from './axiosConfig';
import { AdminUserPayload, User } from '../types';

export const superAdminApi = {
  getPermissionCatalog: () =>
    unwrapData<Array<{ key: string; label: string }>>(
      api.get('/super-admin/permissions')
    ),
  listAdmins: () => unwrapData<User[]>(api.get('/super-admin/admins')),
  createAdmin: (payload: AdminUserPayload) =>
    unwrapData<User>(api.post('/super-admin/admins', payload)),
  updateAdmin: (id: string, payload: Partial<AdminUserPayload>) =>
    unwrapData<User>(api.put(`/super-admin/admins/${id}`, payload)),
  toggleStatus: (id: string, isActive: boolean) =>
    unwrapData<User>(api.patch(`/super-admin/admins/${id}/status`, { isActive })),
  deleteAdmin: (id: string) =>
    api.delete(`/super-admin/admins/${id}`) as unknown as Promise<ApiEnvelope<null>>,
};
