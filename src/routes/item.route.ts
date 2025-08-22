import { Router } from "express";
import {
  getAllItems,
  getItemsByAdmin,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
} from "../controllers/item.controller";

const router = Router();

router.get("/", getAllItems);
router.get("/admin/:adminId", getItemsByAdmin);
router.get("/:id", getItemById);
router.post("/", createItem);
router.put("/:id", updateItem);
router.delete("/:id", deleteItem);

export default router;