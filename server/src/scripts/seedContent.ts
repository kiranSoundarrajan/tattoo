import mongoose from 'mongoose';
import connectDB from '../config/database';
import { DEFAULT_SERVICES, DEFAULT_SITE_CONTENT } from '../constants/defaultContent';
import { PAGE_CONTENT_KEYS } from '../constants/permissions';
import Service from '../models/Service';
import SiteContent from '../models/SiteContent';

const seedContent = async () => {
  await connectDB();

  for (const key of PAGE_CONTENT_KEYS) {
    await SiteContent.findOneAndUpdate(
      { pageKey: key },
      { $setOnInsert: { pageKey: key, data: DEFAULT_SITE_CONTENT[key] } },
      { upsert: true }
    );
  }
  console.log('Ensured default site content documents (home, about, services_meta, settings)');

  const existingCount = await Service.countDocuments();
  if (existingCount === 0) {
    await Service.insertMany(DEFAULT_SERVICES);
    console.log(`Seeded ${DEFAULT_SERVICES.length} default services`);
  } else {
    console.log(`Skipped services seed (${existingCount} already exist)`);
  }

  await mongoose.disconnect();
};

seedContent().catch(async (error) => {
  console.error('Failed to seed content:', error);
  await mongoose.disconnect().catch(() => undefined);
  process.exit(1);
});
