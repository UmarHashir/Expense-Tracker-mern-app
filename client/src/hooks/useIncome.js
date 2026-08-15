import { useQuery } from "@tanstack/react-query";
import { getIncome } from "../api/incomeApi";

const useIncome = () => {
  return useQuery({
    queryKey: ["income"],

    queryFn: async () => {
      const res = await getIncome();

      return res.data.data;
    },
  });
};

export default useIncome;