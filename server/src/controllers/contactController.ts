import { Request, Response } from 'express';
import mongoose from 'mongoose';
import contactService from '../services/contactService';
import { validateEmail, validatePhone } from '../utils/helpers';

class ContactController {
  async createContact(req: Request, res: Response) {
    try {
      const { name, phone, email, message } = req.body;

      // Validation
      if (!name || !phone || !email) {
        return res.status(400).json({
          success: false,
          message: 'Please provide all required fields',
        });
      }

      if (!validateEmail(email)) {
        return res.status(400).json({
          success: false,
          message: 'Please provide a valid email',
        });
      }

      if (!validatePhone(phone)) {
        return res.status(400).json({
          success: false,
          message: 'Please provide a valid phone number',
        });
      }

      const contact = await contactService.createContact({ name, phone, email, message });

      res.status(201).json({
        success: true,
        data: contact,
        message: 'Contact form submitted successfully',
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getContacts(req: Request, res: Response) {
    try {
      const contacts = await contactService.getAllContacts();
      res.status(200).json({
        success: true,
        data: contacts,
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async deleteContact(req: Request, res: Response) {
    try {
      const { id } = req.params;

      if (!id || Array.isArray(id) || !mongoose.isValidObjectId(id)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid contact id',
        });
      }

      await contactService.deleteContact(id);

      res.status(200).json({
        success: true,
        message: 'Contact deleted successfully',
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

export default new ContactController();
