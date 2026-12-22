import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middlewares/auth.middleware';
import dashboardService from '../services/dashboardService';
import { sendSuccess } from '../utils/apiResponse';

class DashboardController {
  async getStats(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const stats = await dashboardService.getStats(req.user!);
      return sendSuccess(res, stats);
    } catch (error) {
      next(error);
    }
  }
}

export default new DashboardController();
