import { Router } from "express";
import taskRoute from './routes/task.route.js';


const router = Router();

router.use("/tasks", taskRoute);

export default router;
