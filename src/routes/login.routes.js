import { Router } from 'express';
import { loginController, logoutController } from '../controllers/login.controller.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = Router();

router.post("/login", loginController)
router.post("/logout", authMiddleware, logoutController)

export default router;