import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import connectDB from "../config/db.js";
import { ensureDemoUser, seedDemoData } from "../utils/demoData.js";

/**
 * Seed (or reset) the public demo account and its sample
 * data. Idempotent — safe to run repeatedly.
 *
 * Usage: npm run seed:demo   (from the server/ directory)
 * Requires MONGO_URI (and JWT_SECRET is not needed here).
 */
const run = async () => {
  await connectDB();

  const user = await ensureDemoUser();
  const counts = await seedDemoData(user._id);

  console.log(`Demo user ready: ${user.email}`);
  console.log(
    `Seeded ${counts.income} income, ${counts.expenses} expenses, ` +
      `${counts.budgets} budgets, ${counts.goals} goals.`
  );

  await mongoose.disconnect();
  process.exit(0);
};

run().catch(async (error) => {
  console.error("Demo seed failed:", error.message);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
