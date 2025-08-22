import { Router } from "express";
import {
  getAllLeases,
  getLeasesByAdmin,
  getLeaseById,
  createLease,
  updateLease,
  deleteLease,
} from "../controllers/lease.controller";

const router = Router();

router.get("/", getAllLeases);
router.get("/admin/:adminId", getLeasesByAdmin);
router.get("/:id", getLeaseById);
router.post("/", createLease);
router.put("/:id", updateLease);
router.delete("/:id", deleteLease);

export default router;