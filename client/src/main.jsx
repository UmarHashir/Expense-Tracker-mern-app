import React from "react";
import ReactDOM from "react-dom/client";
import { Toaster } from "react-hot-toast";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import { ExpenseProvider } from "./context/ExpenseContext";

import "./index.css";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <BrowserRouter>
    <ExpenseProvider>
      <App />
      <Toaster />
    </ExpenseProvider>
  </BrowserRouter>
);