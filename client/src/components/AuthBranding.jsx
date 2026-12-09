import {
  FaWallet,
  FaChartPie,
  FaBullseye,
  FaChartLine,
} from "react-icons/fa";

const features = [
  { icon: FaWallet, text: "Track income & expenses" },
  { icon: FaChartPie, text: "Category budgets that keep you on track" },
  { icon: FaChartLine, text: "Charts & monthly summaries" },
  { icon: FaBullseye, text: "Savings goals with progress tracking" },
];

/**
 * Shared branding block for the Login and Register pages so
 * first-time visitors immediately know what the app does.
 */
const AuthBranding = () => (
  <div className="text-center mb-8">
    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-2xl text-white shadow-lg">
      <FaWallet aria-hidden="true" />
    </div>

    <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
      Expense Tracker
    </p>

    <p className="mt-1 text-gray-500 dark:text-gray-400">
      Know where your money goes — and where it should go next.
    </p>

    <ul className="mx-auto mt-5 grid max-w-sm grid-cols-1 gap-2 text-left text-sm text-gray-600 dark:text-gray-300 sm:grid-cols-2">
      {features.map(({ icon: Icon, text }) => (
        <li key={text} className="flex items-center gap-2">
          <Icon className="shrink-0 text-indigo-500" aria-hidden="true" />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default AuthBranding;
