import { Router } from "express";
import { HabitController } from "../controllers/Habit.controller";
import { body } from "express-validator";
import { validation } from "../middleware/validation";

const router = Router()

router.post("/",
  body('title').notEmpty().withMessage('Title is required'),
  body('description').optional().isString().withMessage('Frequency must be a string'),
  body('frequency').isIn(['daily', 'weekly', 'monthly']).withMessage('Frequency must be daily, weekly, or monthly'),
  body('status').isBoolean().withMessage('Status must be a boolean'),
  validation,
  HabitController.createHabits
)

router.get("/", HabitController.getHabits);

router.get("/search",
  HabitController.getTitleHabits
);

router.get("/:id", HabitController.getHabitById);

router.put("/:id",
  body('title').optional().notEmpty().withMessage('Title cannot be empty'),
  body('description').optional().isString().withMessage('Description must be a string'),
  body('frequency').isIn(['daily', 'weekly', 'monthly']).withMessage('Frequency must be daily, weekly, or monthly'),
  body('status').isBoolean().withMessage('Status must be a boolean'),
  validation,
  HabitController.updateHabits
);

router.delete("/:id", HabitController.deleteHabits);

router.patch("/:id",
  body('status').isBoolean().withMessage('Status must be a boolean'),
  validation,
  HabitController.changeStatus
);

router.get("/frequency/:frequency",
  HabitController.getFrequencyHabits
);

router.get("/status/:status",
  HabitController.getStatusHabits
);

export default router;