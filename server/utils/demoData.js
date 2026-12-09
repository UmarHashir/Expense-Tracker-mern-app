import User from "../models/User.js";
import Expense from "../models/Expense.js";
import Income from "../models/Income.js";
import Budget from "../models/Budget.js";
import Goal from "../models/Goal.js";

export const DEMO_EMAIL = "demo@expensetracker.app";
export const DEMO_NAME = "Demo User";

// Demo-only credential for a public demo account that only
// ever holds sample data. Override with DEMO_USER_PASSWORD.
export const getDemoPassword = () =>
  process.env.DEMO_USER_PASSWORD || "demo1234";

const daysAgo = (days) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date;
};

const monthsAgo = (months, day = 1) => {
  const date = new Date();
  date.setMonth(date.getMonth() - months, day);
  return date;
};

/**
 * Find or create the demo user. Idempotent: safe to run on
 * every demo login. The demo password is reset each time so
 * the one-click demo can never be locked out.
 */
export const ensureDemoUser = async () => {
  let user = await User.findOne({ email: DEMO_EMAIL });

  if (!user) {
    user = await User.create({
      name: DEMO_NAME,
      email: DEMO_EMAIL,
      password: getDemoPassword(),
      isDemo: true,
    });
    return user;
  }

  user.name = DEMO_NAME;
  user.isDemo = true;
  user.password = getDemoPassword();
  await user.save();

  return user;
};

const buildSampleData = (userId) => {
  const now = new Date();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();

  const income = [
    { source: "Salary", amount: 150000, incomeDate: monthsAgo(0, 1), description: "Monthly salary", isRecurring: true, recurringType: "monthly" },
    { source: "Salary", amount: 150000, incomeDate: monthsAgo(1, 1), description: "Monthly salary", isRecurring: true, recurringType: "monthly" },
    { source: "Salary", amount: 145000, incomeDate: monthsAgo(2, 1), description: "Monthly salary", isRecurring: true, recurringType: "monthly" },
    { source: "Freelance", amount: 42000, incomeDate: daysAgo(9), description: "Landing page project" },
    { source: "Freelance", amount: 28000, incomeDate: daysAgo(38), description: "Logo + brand kit" },
    { source: "Other", amount: 6500, incomeDate: daysAgo(16), description: "Sold old headphones" },
  ].map((item) => ({ ...item, user: userId }));

  const expenses = [
    { title: "Groceries", amount: 8450, category: "Food", expenseDate: daysAgo(2), paymentMethod: "Card" },
    { title: "Restaurant dinner", amount: 4200, category: "Food", expenseDate: daysAgo(5), paymentMethod: "Card" },
    { title: "Coffee & snacks", amount: 950, category: "Food", expenseDate: daysAgo(1), paymentMethod: "Cash" },
    { title: "Fuel", amount: 6000, category: "Transport", expenseDate: daysAgo(3), paymentMethod: "Card" },
    { title: "Ride-hailing trips", amount: 1850, category: "Transport", expenseDate: daysAgo(7), paymentMethod: "EasyPaisa" },
    { title: "Electricity bill", amount: 9800, category: "Bills", expenseDate: daysAgo(6), paymentMethod: "Bank" },
    { title: "Internet bill", amount: 3500, category: "Bills", expenseDate: daysAgo(6), paymentMethod: "Bank" },
    { title: "New sneakers", amount: 8999, category: "Shopping", expenseDate: daysAgo(11), paymentMethod: "Card" },
    { title: "Movie night", amount: 2400, category: "Entertainment", expenseDate: daysAgo(8), paymentMethod: "Cash" },
    { title: "Streaming subscription", amount: 1200, category: "Entertainment", expenseDate: daysAgo(4), paymentMethod: "Card" },
    { title: "Pharmacy", amount: 1750, category: "Health", expenseDate: daysAgo(13), paymentMethod: "Cash" },
    { title: "Online course", amount: 5500, category: "Education", expenseDate: daysAgo(15), paymentMethod: "Card" },
    { title: "Groceries", amount: 7920, category: "Food", expenseDate: daysAgo(33), paymentMethod: "Card" },
    { title: "Fuel", amount: 5400, category: "Transport", expenseDate: daysAgo(36), paymentMethod: "Card" },
    { title: "Electricity bill", amount: 9100, category: "Bills", expenseDate: daysAgo(35), paymentMethod: "Bank" },
    { title: "Dinner with friends", amount: 5100, category: "Food", expenseDate: daysAgo(41), paymentMethod: "Cash" },
    { title: "Weekend trip", amount: 18500, category: "Travel", expenseDate: daysAgo(48), paymentMethod: "Card" },
    { title: "Groceries", amount: 8100, category: "Food", expenseDate: daysAgo(63), paymentMethod: "Card" },
    { title: "Electricity bill", amount: 8700, category: "Bills", expenseDate: daysAgo(64), paymentMethod: "Bank" },
    { title: "Gym membership", amount: 4000, category: "Health", expenseDate: daysAgo(58), paymentMethod: "Bank" },
    { title: "Books", amount: 2600, category: "Education", expenseDate: daysAgo(70), paymentMethod: "Cash" },
  ].map((item) => ({ ...item, user: userId, type: "expense" }));

  const budgets = [
    { category: "Food", amount: 25000, month, year },
    { category: "Transport", amount: 12000, month, year },
    { category: "Bills", amount: 18000, month, year },
    { category: "Shopping", amount: 15000, month, year },
    { category: "Entertainment", amount: 8000, month, year },
  ].map((item) => ({ ...item, user: userId }));

  const goals = [
    {
      title: "Emergency Fund",
      targetAmount: 300000,
      savedAmount: 165000,
      deadline: monthsAgo(-6, 1),
      icon: "🛡️",
    },
    {
      title: "New Laptop",
      targetAmount: 220000,
      savedAmount: 84000,
      deadline: monthsAgo(-3, 1),
      icon: "💻",
    },
    {
      title: "Vacation",
      targetAmount: 150000,
      savedAmount: 27000,
      deadline: monthsAgo(-8, 1),
      icon: "✈️",
    },
  ].map((item) => ({ ...item, user: userId }));

  return { income, expenses, budgets, goals };
};

/**
 * Reset the demo account to a known-good sample dataset.
 * Runs on every demo login so the demo is always fresh,
 * no matter what a previous visitor changed.
 */
export const seedDemoData = async (userId) => {
  const { income, expenses, budgets, goals } = buildSampleData(userId);

  await Promise.all([
    Expense.deleteMany({ user: userId }),
    Income.deleteMany({ user: userId }),
    Budget.deleteMany({ user: userId }),
    Goal.deleteMany({ user: userId }),
  ]);

  await Promise.all([
    Income.insertMany(income),
    Expense.insertMany(expenses),
    Budget.insertMany(budgets),
    Goal.insertMany(goals),
  ]);

  return {
    income: income.length,
    expenses: expenses.length,
    budgets: budgets.length,
    goals: goals.length,
  };
};
