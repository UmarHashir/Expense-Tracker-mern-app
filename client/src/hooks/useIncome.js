import { useQuery } from "@tanstack/react-query";
import { getIncome } from "../api/incomeApi";
import { useAuth } from "../context/AuthContext";

const useIncome = () => {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["income", user?._id],

    queryFn: async () => {
      const res = await getIncome();
      return res.data.data;
    },

    enabled: Boolean(user),

    retry: (failureCount, error) =>
      error?.response?.status !== 401 && failureCount < 2,
  });
};

export default useIncome;
