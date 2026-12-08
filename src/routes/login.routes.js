import { Router } from 'express';
import { loginController, logoutController } from '../controllers/login.controller.js';
import authMiddleware from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validate.js';
import { loginSchema } from '../validators/auth.validator.js';

const router = Router();

router.post("/login", validate(loginSchema), loginController)
router.post("/logout", authMiddleware, logoutController)

export default router;
