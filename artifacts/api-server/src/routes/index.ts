import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import dashboardRouter from "./dashboard";
import subjectsRouter from "./subjects";
import tasksRouter from "./tasks";
import chatRouter from "./chat";
import homeworkRouter from "./homework";
import statsRouter from "./stats";
import videosRouter from "./videos";
import scheduleRouter from "./schedule";
import gamificationRouter from "./gamification";
import parentRouter from "./parent";
import teacherRouter from "./teacher";
import adminRouter from "./admin";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(dashboardRouter);
router.use(subjectsRouter);
router.use(tasksRouter);
router.use(chatRouter);
router.use(homeworkRouter);
router.use(statsRouter);
router.use(videosRouter);
router.use(scheduleRouter);
router.use(gamificationRouter);
router.use(parentRouter);
router.use(teacherRouter);
router.use(adminRouter);

export default router;
