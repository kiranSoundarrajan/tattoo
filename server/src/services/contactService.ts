import mongoose from 'mongoose';
import Contact from '../models/Contact';
import { serializeLeanDoc, serializeLeanList } from '../models/transform';
import { IContact } from '../types';
import { AppError } from '../utils/apiResponse';

class ContactService {
  async createContact(contactData: IContact) {
    const contact = await Contact.create({
      name: contactData.name,
      phone: contactData.phone,
      email: contactData.email,
      subject: contactData.subject || 'General Inquiry',
      message: contactData.message || '',
    });
    return contact.toJSON();
  }

  async getAllContacts(unreadOnly = false) {
    const filter = unreadOnly ? { isRead: false } : {};
    const contacts = await Contact.find(filter).sort({ createdAt: -1 }).lean();
    return serializeLeanList(contacts);
  }

  async setReadStatus(id: string, isRead: boolean) {
    if (!mongoose.isValidObjectId(id)) {
      throw new AppError('Invalid contact id', 400);
    }

    const contact = await Contact.findByIdAndUpdate(
      id,
      { isRead: Boolean(isRead) },
      { returnDocument: 'after' }
    ).lean();

    if (!contact) {
      throw new AppError('Contact not found', 404);
    }
    return serializeLeanDoc(contact);
  }

  async deleteContact(id: string) {
    if (!mongoose.isValidObjectId(id)) {
      throw new AppError('Invalid contact id', 400);
    }

    const contact = await Contact.findByIdAndDelete(id).lean();
    if (!contact) {
      throw new AppError('Contact not found', 404);
    }
    return true;
  }
}

export default new ContactService();
