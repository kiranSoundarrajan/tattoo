import { Request, Response, NextFunction } from 'express';
import { AppointmentStatus } from '../constants/permissions';
import appointmentService from '../services/appointmentService';
import { AppError, sendSuccess } from '../utils/apiResponse';
import { requireParamId } from '../utils/request';
import { toStringValue } from '../utils/helpers';

class AppointmentController {
  async createAppointment(req: Request, res: Response, next: NextFunction) {
    try {
      const clientName = toStringValue(req.body.clientName);
      const clientEmail = toStringValue(req.body.clientEmail);
      const clientPhone = toStringValue(req.body.clientPhone);
      const service = toStringValue(req.body.service);
      const date = toStringValue(req.body.date);
      const time = toStringValue(req.body.time);
      const location = toStringValue(req.body.location);
      const description = toStringValue(req.body.description);

      if (
        !clientName ||
        !clientEmail ||
        !clientPhone ||
        !service ||
        !date ||
        !time ||
        !location ||
        !description
      ) {
        throw new AppError('Please fill in all required booking fields', 400);
      }

      const appointment = await appointmentService.createAppointment({
        artistId: toStringValue(req.body.artistId),
        service,
        date,
        time,
        duration: Number(req.body.duration) || 1,
        location,
        description,
        clientName,
        clientEmail,
        clientPhone,
      });

      return sendSuccess(
        res,
        appointment,
        201,
        'Appointment request submitted successfully'
      );
    } catch (error) {
      next(error);
    }
  }

  async getAppointments(req: Request, res: Response, next: NextFunction) {
    try {
      const status =
        typeof req.query.status === 'string'
          ? (req.query.status as AppointmentStatus)
          : undefined;
      const artistId =
        typeof req.query.artistId === 'string' ? req.query.artistId : undefined;
      const search =
        typeof req.query.search === 'string' ? req.query.search : undefined;

      const appointments = await appointmentService.getAppointments({
        status,
        artistId,
        search,
      });
      return sendSuccess(res, appointments);
    } catch (error) {
      next(error);
    }
  }

  async updateStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const id = requireParamId(req.params.id, 'appointment');
      const status = toStringValue(req.body.status) as AppointmentStatus;
      const appointment = await appointmentService.updateStatus(id, status);
      return sendSuccess(res, appointment, 200, 'Appointment status updated');
    } catch (error) {
      next(error);
    }
  }

  async deleteAppointment(req: Request, res: Response, next: NextFunction) {
    try {
      const id = requireParamId(req.params.id, 'appointment');
      await appointmentService.deleteAppointment(id);
      return sendSuccess(res, null, 200, 'Appointment deleted successfully');
    } catch (error) {
      next(error);
    }
  }
}

export default new AppointmentController();
