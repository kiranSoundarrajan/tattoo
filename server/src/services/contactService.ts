import Contact from '../models/Contact';
import { IContact } from '../types';

class ContactService {
  async createContact(contactData: IContact) {
    // Extract only the fields that match the model
    const { name, phone, email, message } = contactData;
    return await Contact.create({ name, phone, email, message });
  }

  async getAllContacts() {
    return await Contact.findAll({
      order: [['createdAt', 'DESC']],
    });
  }

  async getContactById(id: number) {
    return await Contact.findByPk(id);
  }

  async deleteContact(id: number) {
    const contact = await Contact.findByPk(id);
    
    if (!contact) {
      throw new Error('Contact not found');
    }

    await contact.destroy();
    return true;
  }
}

export default new ContactService();