import { Request, Response, NextFunction } from 'express';
import { ADMIN_PERMISSIONS, PERMISSION_LABELS } from '../constants/permissions';
import superAdminService from '../services/superAdminService';
import { requireParamId } from '../utils/request';
import { AppError, sendSuccess } from '../utils/apiResponse';

class SuperAdminController {
  getPermissionCatalog(_req: Request, res: Response) {
    const catalog = ADMIN_PERMISSIONS.map((key) => ({
      key,
      label: PERMISSION_LABELS[key],
    }));
    return sendSuccess(res, catalog);
  }

  async listAdmins(_req: Request, res: Response, next: NextFunction) {
    try {
      const admins = await superAdminService.listAdmins();
      return sendSuccess(res, admins);
    } catch (error) {
      next(error);
    }
  }

  async createAdmin(req: Request, res: Response, next: NextFunction) {
    try {
      const admin = await superAdminService.createAdmin(req.body);
      return sendSuccess(res, admin, 201, 'Admin account created successfully');
    } catch (error) {
      next(error);
    }
  }

  async updateAdmin(req: Request, res: Response, next: NextFunction) {
    try {
      const id = requireParamId(req.params.id, 'admin');
      const admin = await superAdminService.updateAdmin(id, req.body);
      return sendSuccess(res, admin, 200, 'Admin account updated successfully');
    } catch (error) {
      next(error);
    }
  }

  async toggleStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const id = requireParamId(req.params.id, 'admin');
      if (typeof req.body.isActive !== 'boolean') {
        throw new AppError('isActive boolean is required', 400);
      }
      const admin = await superAdminService.toggleAdminStatus(id, req.body.isActive);
      return sendSuccess(
        res,
        admin,
        200,
        req.body.isActive ? 'Admin activated' : 'Admin deactivated'
      );
    } catch (error) {
      next(error);
    }
  }

  async deleteAdmin(req: Request, res: Response, next: NextFunction) {
    try {
      const id = requireParamId(req.params.id, 'admin');
      await superAdminService.deleteAdmin(id);
      return sendSuccess(res, null, 200, 'Admin account deleted successfully');
    } catch (error) {
      next(error);
    }
  }
}

export default new SuperAdminController();
