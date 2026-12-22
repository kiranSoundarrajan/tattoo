import mongoose, { Document, Schema } from 'mongoose';
import { APPOINTMENT_STATUSES, AppointmentStatus } from '../constants/permissions';
import { baseDocTransform } from './transform';

export interface IAppointmentDocument extends Document {
  artistId?: mongoose.Types.ObjectId | null;
  artistName: string;
  service: string;
  date: string;
  time: string;
  duration: number;
  estimatedCost: number;
  location: string;
  description: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  status: AppointmentStatus;
  createdAt: Date;
  updatedAt: Date;
}

const appointmentSchema = new Schema<IAppointmentDocument>(
  {
    artistId: {
      type: Schema.Types.ObjectId,
      ref: 'Artist',
      default: null,
    },
    artistName: {
      type: String,
      required: true,
      trim: true,
    },
    service: {
      type: String,
      required: true,
      trim: true,
    },
    date: {
      type: String,
      required: true,
      trim: true,
    },
    time: {
      type: String,
      required: true,
      trim: true,
    },
    duration: {
      type: Number,
      required: true,
      min: 1,
      max: 24,
    },
    estimatedCost: {
      type: Number,
      default: 0,
      min: 0,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
    },
    clientName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
    },
    clientEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    clientPhone: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: [...APPOINTMENT_STATUSES],
      default: 'pending',
    },
  },
  {
    collection: 'appointments',
    timestamps: true,
    toJSON: { transform: baseDocTransform },
    toObject: { transform: baseDocTransform },
  }
);

appointmentSchema.index({ status: 1, date: 1, createdAt: -1 });
appointmentSchema.index({ artistId: 1, date: 1 });

const Appointment = mongoose.model<IAppointmentDocument>('Appointment', appointmentSchema);

export default Appointment;
