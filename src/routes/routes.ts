import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";
import categoryRoutes from "./category.routes";
import productRoutes from "./products.routes";

const router = Router();

router.use(authenticate);
router.use("/categories", categoryRoutes);
router.use("/products", productRoutes);

export default router;
