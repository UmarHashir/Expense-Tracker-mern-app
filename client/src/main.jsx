import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import App from "./App";
import "./index.css";
import {
  ExpenseProvider,
} from "./context/ExpenseContext";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import { FinanceProvider } from "./context/FinanceContext";
import { ExpenseModalProvider } from "./context/ExpenseModalContext";
import { BudgetProvider } from "./context/BudgetContext";
import { GoalProvider } from "./context/GoalContext";
import {
  IncomeProvider,
} from "./context/IncomeContext";

import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";



const queryClient =
  new QueryClient();

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>

    <QueryClientProvider client={queryClient}>

  <BrowserRouter>

    <AuthProvider>

      

        <FinanceProvider>
          <IncomeProvider>

          <ExpenseProvider>

            <ExpenseModalProvider>

              <BudgetProvider>

                <GoalProvider>

<ThemeProvider>
                  <App />
                  <Toaster />

</ThemeProvider>

                </GoalProvider>

              </BudgetProvider>

            </ExpenseModalProvider>

          </ExpenseProvider>
          </IncomeProvider>

        </FinanceProvider>

    </AuthProvider>

  </BrowserRouter>

</QueryClientProvider>

  </React.StrictMode>
);