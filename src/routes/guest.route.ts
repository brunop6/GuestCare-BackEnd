import { Router } from "express";
import {
  getAllGuests,
  getGuestsByAdmin,
  getGuestById,
  createGuest,
  updateGuest,
  deleteGuest,
} from "../controllers/guest.controller";

const router = Router();

router.get("/", getAllGuests);
router.get("/admin/:adminId", getGuestsByAdmin);
router.get("/:id", getGuestById);
router.post("/", createGuest);
router.put("/:id", updateGuest);
router.delete("/:id", deleteGuest);

export default router;