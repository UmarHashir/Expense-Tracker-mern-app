import express from "express";

import protect from "../middleware/authMiddleware.js";

import{

createGoal,

getGoals,

addSaving,

deleteGoal,
updateGoal,
}
from "../controllers/goalController.js";

const router=
express.Router();

router.use(protect);

router.get(
"/",
getGoals
);

router.post(
"/",
createGoal
);



router.put(
  "/:id",
  updateGoal
);

router.delete(
"/:id",
deleteGoal
);

router.put(
"/:id/save",
addSaving
);

export default router;