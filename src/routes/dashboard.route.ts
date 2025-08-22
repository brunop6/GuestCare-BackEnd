import { Router } from "express";
import { getDashboardStats } from "../controllers/dashboard.controller";

const router = Router();

router.get("/:adminId", getDashboardStats);

export default router;