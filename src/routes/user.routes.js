import { Router } from 'express';
import { createUserController, deleteUserController, getUserController } from '../controllers/user.controller.js';
import authorizeRoles from '../middleware/roleMiddleware.js';

const router = Router();

router.get("/:id", getUserController);
router.delete("/:id", deleteUserController);
router.post("/createUser", authorizeRoles("admin"), createUserController);

export default router;