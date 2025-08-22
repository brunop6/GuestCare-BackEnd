import { Router } from "express";
import {
  getAllDecorations,
  getDecorationsByAdmin,
  getDecorationById,
  createDecoration,
  updateDecoration,
  deleteDecoration,
} from "../controllers/decoration.controller";

const router = Router();

router.get("/", getAllDecorations);
router.get("/admin/:adminId", getDecorationsByAdmin);
router.get("/:id", getDecorationById);
router.post("/", createDecoration);
router.put("/:id", updateDecoration);
router.delete("/:id", deleteDecoration);

export default router;