import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Expenses from "./pages/Expenses";

function App() {
  return (
    <Routes>

      <Route path="/" element={<Dashboard />} />
      <Route path="/expenses" element={<Expenses />} />


    </Routes>
  );
}

export default App;