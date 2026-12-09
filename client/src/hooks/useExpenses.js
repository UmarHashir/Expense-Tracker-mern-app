import { useQuery } from "@tanstack/react-query";
import { getExpenses } from "../api/expenseApi";
import { useAuth } from "../context/AuthContext";

const useExpenses = () => {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["expenses", user?._id],

    queryFn: async () => {
      const res = await getExpenses();
      return res.data.data;
    },

    // Never fetch protected data for logged-out visitors
    // (public pages like /login and /register stay clean).
    enabled: Boolean(user),

    // Don't retry auth failures — they only spam toasts.
    retry: (failureCount, error) =>
      error?.response?.status !== 401 && failureCount < 2,
  });
};

export default useExpenses;
