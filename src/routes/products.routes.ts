import { Router } from "express";
import { createProductController } from "../controllers/products.controller";

const productRoutes = Router();

productRoutes.post("/", createProductController);

export default productRoutes;
