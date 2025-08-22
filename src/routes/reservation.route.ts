import { Router } from "express";
import {
  getAllReservations,
  getReservationsByAdmin,
  getReservationsByReceptionist,
  getReservationsByLease,
  getReservationById,
  createReservation,
  updateReservation,
  deleteReservation,
  addGuestToReservation,
  removeGuestFromReservation,
} from "../controllers/reservation.controller";

const router = Router();

router.get("/", getAllReservations);
router.get("/admin/:adminId", getReservationsByAdmin);
router.get("/receptionist/:receptionistId", getReservationsByReceptionist);
router.get("/lease/:leaseId", getReservationsByLease);
router.get("/:id", getReservationById);
router.post("/", createReservation);
router.put("/:id", updateReservation);
router.delete("/:id", deleteReservation);
router.post("/:reservationId/guests/:guestId", addGuestToReservation);
router.delete("/:reservationId/guests/:guestId", removeGuestFromReservation);

export default router;