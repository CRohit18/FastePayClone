import { Router } from "express";
import {
  createUser,
  getUsers,
  getSingleUser,
  updateUser,
  deleteUser,
} from "../controllers/user.controller.js";
import { verifyJWT, requireSuperAdmin } from "../middleware/auth.middleware.js";
import {
  validateUserCreate,
  validateUserUpdate,
} from "../middleware/validate.middleware.js";

const router = Router();

// 1. Verify token authenticity globally across all route paths
router.use(verifyJWT);

// 2. requireSuperAdmin restricts creation, reading, and updates strictly to SuperAdmins
router.post("/", requireSuperAdmin, validateUserCreate, createUser);
router.get("/", requireSuperAdmin, getUsers);
router.get("/:id", requireSuperAdmin, getSingleUser);
router.put("/:id", requireSuperAdmin, validateUserUpdate, updateUser);
router.delete("/:id", requireSuperAdmin, deleteUser);

export default router;
