import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

API.interceptors.request.use(
(config)=>{

const token=
localStorage.getItem("token");

if(token){

config.headers.Authorization=
`Bearer ${token}`;

}

return config;

}
);

export const getBudgets=()=>
API.get("/budgets");

export const createBudget=(data)=>
API.post("/budgets",data);

export const deleteBudget=(id)=>
API.delete(`/budgets/${id}`);