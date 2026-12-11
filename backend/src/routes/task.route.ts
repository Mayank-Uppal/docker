import { Router } from "express";
import * as taskController from '../controller/task.controller.js';

const router = Router();

router.get("/", taskController.fetchTasks);
router.post("/", taskController.addTask);
router.patch("/:id", taskController.updateTask);
router.delete("/:id", taskController.removeTask);

export default router;
