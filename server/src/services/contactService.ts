import mongoose from 'mongoose';
import Contact from '../models/Contact';
import { IContact } from '../types';

class ContactService {
  async createContact(contactData: IContact) {
    const { name, phone, email, message } = contactData;
    return await Contact.create({ name, phone, email, message });
  }

  async getAllContacts() {
    return await Contact.find().sort({ createdAt: -1 });
  }

  async getContactById(id: string) {
    if (!mongoose.isValidObjectId(id)) {
      return null;
    }
    return await Contact.findById(id);
  }

  async deleteContact(id: string) {
    if (!mongoose.isValidObjectId(id)) {
      throw new Error('Invalid contact id');
    }

    const contact = await Contact.findByIdAndDelete(id);

    if (!contact) {
      throw new Error('Contact not found');
    }

    return true;
  }
}

export default new ContactService();
