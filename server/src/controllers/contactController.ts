import { Request, Response, NextFunction } from 'express';
import contactService from '../services/contactService';
import { AppError, sendSuccess } from '../utils/apiResponse';
import { requireParamId } from '../utils/request';
import { toBoolean, toStringValue, validateEmail, validatePhone } from '../utils/helpers';

class ContactController {
  async createContact(req: Request, res: Response, next: NextFunction) {
    try {
      const name = toStringValue(req.body.name);
      const phone = toStringValue(req.body.phone);
      const email = toStringValue(req.body.email);
      const subject = toStringValue(req.body.subject) || 'General Inquiry';
      const message = toStringValue(req.body.message);

      if (!name || !phone || !email) {
        throw new AppError('Please provide all required fields', 400);
      }
      if (!validateEmail(email)) {
        throw new AppError('Please provide a valid email', 400);
      }
      if (!validatePhone(phone)) {
        throw new AppError('Please provide a valid phone number', 400);
      }

      const contact = await contactService.createContact({
        name,
        phone,
        email,
        subject,
        message,
      });

      return sendSuccess(res, contact, 201, 'Contact form submitted successfully');
    } catch (error) {
      next(error);
    }
  }

  async getContacts(req: Request, res: Response, next: NextFunction) {
    try {
      const unreadOnly = toBoolean(req.query.unreadOnly, false);
      const contacts = await contactService.getAllContacts(unreadOnly);
      return sendSuccess(res, contacts);
    } catch (error) {
      next(error);
    }
  }

  async setReadStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const id = requireParamId(req.params.id, 'contact');
      const isRead = req.body?.isRead !== undefined ? Boolean(req.body.isRead) : true;
      const contact = await contactService.setReadStatus(id, isRead);
      return sendSuccess(res, contact, 200, 'Contact status updated');
    } catch (error) {
      next(error);
    }
  }

  async deleteContact(req: Request, res: Response, next: NextFunction) {
    try {
      const id = requireParamId(req.params.id, 'contact');
      await contactService.deleteContact(id);
      return sendSuccess(res, null, 200, 'Contact deleted successfully');
    } catch (error) {
      next(error);
    }
  }
}

export default new ContactController();
