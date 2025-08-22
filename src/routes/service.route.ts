import { Router } from "express";
import {
  getAllServices,
  getAllRequestedServices,
  getServiceById,
  getServicesByWorker,
  getServicesByLease,
  createService,
  updateService,
  deleteService,
  addWorkerToService,
  removeWorkerFromService,
} from "../controllers/service.controller";

const router = Router();

router.get("/", getAllServices);
router.get("/requested/:requesterId", getAllRequestedServices);
router.get("/worker/:workerId", getServicesByWorker);
router.get("/lease/:leaseId", getServicesByLease);
router.get("/:id", getServiceById);
router.post("/", createService);
router.put("/:id", updateService);
router.delete("/:id", deleteService);
router.post("/:serviceId/workers/:workerId", addWorkerToService);
router.delete("/:serviceId/workers/:workerId", removeWorkerFromService);

export default router;