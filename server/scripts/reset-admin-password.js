import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from '../models/User.js';

dotenv.config();

const run = async () => {
  const email = process.argv[2];
  const newPassword = process.argv[3];

  if (!email || !newPassword) {
    console.log('Usage: node scripts/reset-admin-password.js <email> <newPassword>');
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGODB_URI);

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(newPassword, salt);

  const user = await User.findOneAndUpdate(
    { email: email.toLowerCase(), role: 'admin' },
    { password: hashedPassword },
    { new: true }
  );

  if (user) {
    console.log(`✅ Successfully reset password for Admin: ${user.email}`);
  } else {
    console.log(`❌ Admin with email ${email} not found.`);
  }

  await mongoose.disconnect();
  process.exit(0);
};

run().catch(console.error);