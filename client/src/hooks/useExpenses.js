import {
  useQuery,
} from "@tanstack/react-query";

import {
  getExpenses,
} from "../api/expenseApi";

const useExpenses = () => {

  return useQuery({

    queryKey: [
      "expenses",
    ],

    queryFn: async () => {

      const res =
        await getExpenses();

      return res.data.data;

    },

  });

};

export default useExpenses;