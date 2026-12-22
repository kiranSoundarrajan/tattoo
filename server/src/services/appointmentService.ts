import mongoose from 'mongoose';
import { APPOINTMENT_STATUS_SET, AppointmentStatus } from '../constants/permissions';
import Appointment from '../models/Appointment';
import Artist from '../models/Artist';
import { serializeLeanDoc, serializeLeanList } from '../models/transform';
import { IAppointmentFilter, IAppointmentInput } from '../types';
import { AppError } from '../utils/apiResponse';
import { escapeRegex, validateEmail, validatePhone } from '../utils/helpers';

class AppointmentService {
  async createAppointment(input: IAppointmentInput) {
    if (!validateEmail(input.clientEmail)) {
      throw new AppError('Please provide a valid email address', 400);
    }
    if (!validatePhone(input.clientPhone)) {
      throw new AppError('Please provide a valid phone number', 400);
    }

    const duration = Math.max(1, Math.min(24, Number(input.duration) || 1));

    let artistId: string | null = null;
    let artistName = 'Any Available Artist';
    let hourlyRate = 200;

    if (input.artistId && mongoose.isValidObjectId(input.artistId)) {
      const artist = await Artist.findById(input.artistId)
        .select('name hourlyRate')
        .lean();
      if (artist) {
        artistId = String(artist._id);
        artistName = artist.name;
        hourlyRate = artist.hourlyRate || 200;
      }
    }

    const estimatedCost =
      input.service.toLowerCase().includes('consult') ? 0 : hourlyRate * duration;

    const appointment = await Appointment.create({
      artistId,
      artistName,
      service: input.service,
      date: input.date,
      time: input.time,
      duration,
      estimatedCost,
      location: input.location,
      description: input.description,
      clientName: input.clientName,
      clientEmail: input.clientEmail.toLowerCase().trim(),
      clientPhone: input.clientPhone.trim(),
      status: 'pending',
    });

    return appointment.toJSON();
  }

  async getAppointments(filter: IAppointmentFilter = {}) {
    const query: Record<string, unknown> = {};

    if (filter.status && APPOINTMENT_STATUS_SET.has(filter.status)) {
      query.status = filter.status;
    }

    if (filter.artistId && mongoose.isValidObjectId(filter.artistId)) {
      query.artistId = filter.artistId;
    }

    if (filter.search?.trim()) {
      const rx = new RegExp(escapeRegex(filter.search.trim()), 'i');
      query.$or = [
        { clientName: rx },
        { clientEmail: rx },
        { artistName: rx },
        { service: rx },
      ];
    }

    const appointments = await Appointment.find(query)
      .sort({ createdAt: -1 })
      .lean();

    return serializeLeanList(appointments);
  }

  async updateStatus(id: string, status: AppointmentStatus) {
    if (!mongoose.isValidObjectId(id)) {
      throw new AppError('Invalid appointment id', 400);
    }
    if (!APPOINTMENT_STATUS_SET.has(status)) {
      throw new AppError('Invalid appointment status', 400);
    }

    const appointment = await Appointment.findByIdAndUpdate(
      id,
      { status },
      { returnDocument: 'after', runValidators: true }
    ).lean();

    if (!appointment) {
      throw new AppError('Appointment not found', 404);
    }

    return serializeLeanDoc(appointment);
  }

  async deleteAppointment(id: string) {
    if (!mongoose.isValidObjectId(id)) {
      throw new AppError('Invalid appointment id', 400);
    }

    const deleted = await Appointment.findByIdAndDelete(id).lean();
    if (!deleted) {
      throw new AppError('Appointment not found', 404);
    }
    return true;
  }
}

export default new AppointmentService();
