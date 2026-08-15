import {
createContext,
useContext,
useEffect,
useState,
} from "react";

import {
getBudgets,
createBudget,
deleteBudget,
} from "../api/budgetApi";

const BudgetContext=
createContext();

export const BudgetProvider=({

children,

})=>{

const [budgets,setBudgets]=
useState([]);

const fetchBudgets=
async()=>{

const res=
await getBudgets();

setBudgets(
res.data.data
);

};

useEffect(()=>{

fetchBudgets();

},[]);

const addBudget=
async(data)=>{

await createBudget(data);

fetchBudgets();

};

const removeBudget=
async(id)=>{

await deleteBudget(id);

fetchBudgets();

};

return(

<BudgetContext.Provider
value={{
budgets,
addBudget,
removeBudget,
fetchBudgets,
}}
>

{children}

</BudgetContext.Provider>

);

};

export const useBudget=()=>
useContext(BudgetContext);