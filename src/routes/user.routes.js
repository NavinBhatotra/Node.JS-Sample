import { Router } from 'express';
import { createUserController, deleteUserController, getUserController } from '../controllers/user.controller.js';
import authorizeRoles from '../middleware/roleMiddleware.js';
import { validate } from '../middleware/validate.js';
import { createUserSchema } from '../validators/user.validator.js';

const router = Router();

router.get("/", getUserController);
router.delete("/", deleteUserController);
router.post("/createUser", authorizeRoles("admin"), validate(createUserSchema), createUserController);

export default router;
