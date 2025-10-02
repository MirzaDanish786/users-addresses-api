import { Router } from "express";
import userRoutes from './user.route'
import addressRoutes from './address.route'

const router = Router();
router.use('/users', userRoutes );
router.use('/addresses', addressRoutes);
export default router;