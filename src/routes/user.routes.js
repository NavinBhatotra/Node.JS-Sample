import { Router } from 'express';
import { createUserController, deleteUserController, getUserController } from '../controllers/user.controller.js';
const router = Router();

router.get("/:id", getUserController);
router.delete("/:id", deleteUserController);
router.post("/createUser", createUserController);

export default router;