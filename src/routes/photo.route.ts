import { Router } from "express";
import {
  getAllPhotos,
  getPhotoById,
  getPhotosByType,
  createPhoto,
  updatePhoto,
  deletePhoto,
} from "../controllers/photo.controller";

const router = Router();

router.get("/", getAllPhotos);
router.get("/type/:type", getPhotosByType);
router.get("/:id", getPhotoById);
router.post("/", createPhoto);
router.put("/:id", updatePhoto);
router.delete("/:id", deletePhoto);

export default router;