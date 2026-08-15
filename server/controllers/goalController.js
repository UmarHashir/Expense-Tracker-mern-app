import Goal from "../models/Goal.js";

export const createGoal =
async(req,res)=>{

try{

const goal=
await Goal.create({

...req.body,

user:req.user._id

});

res.status(201).json({

success:true,

goal

});

}catch(error){

res.status(500).json({

success:false,

message:error.message

});

}

};

export const getGoals =
async(req,res)=>{

try{

const goals=
await Goal.find({

user:req.user._id

}).sort({

createdAt:-1

});

res.json({

success:true,

data:goals

});

}catch(error){

res.status(500).json({

success:false,

message:error.message

});

}

};

export const addSaving =
async(req,res)=>{

try{

const goal=
await Goal.findById(
req.params.id
);

if(!goal){

return res.status(404).json({

success:false,

message:"Goal not found"

});

}

goal.savedAmount +=
Number(req.body.amount);

await goal.save();

res.json({

success:true,

goal

});

}catch(error){

res.status(500).json({

success:false,

message:error.message

});

}

};

export const deleteGoal =
async(req,res)=>{

await Goal.findByIdAndDelete(
req.params.id
);

res.json({

success:true

});

};

export const updateGoal =
async (req, res) => {

try {

const goal =
await Goal.findByIdAndUpdate(

req.params.id,

req.body,

{
new: true,
runValidators: true,
}

);

res.json({

success: true,

goal,

});

} catch (error) {

res.status(500).json({

success: false,

message: error.message,

});

}

};
