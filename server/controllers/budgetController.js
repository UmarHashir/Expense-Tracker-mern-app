import Budget from "../models/Budget.js";

export const createBudget =
async (req, res) => {

try {

const {
category,
amount,
month,
year,
} = req.body;

const budget =
await Budget.findOne({

user:req.user._id,

category,

month,

year,

});

if(budget){

budget.amount=amount;

await budget.save();

return res.json({

success:true,

budget,

});

}

const newBudget=
await Budget.create({

user:req.user._id,

category,

amount,

month,

year,

});

res.status(201).json({

success:true,

budget:newBudget,

});

}catch(error){

res.status(500).json({

success:false,

message:error.message,

});

}

};

export const getBudgets =
async(req,res)=>{

try{

const budgets=
await Budget.find({

user:req.user._id,

});

res.json({

success:true,

data:budgets,

});

}catch(error){

res.status(500).json({

success:false,

message:error.message,

});

}

};

export const deleteBudget =
async(req,res)=>{

try{

await Budget.findByIdAndDelete(
req.params.id
);

res.json({

success:true,

});

}catch(error){

res.status(500).json({

success:false,

message:error.message,

});

}

};