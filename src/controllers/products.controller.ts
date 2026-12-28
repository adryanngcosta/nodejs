import type { Request, Response } from "express";
import { createProduct, ProductServiceError } from "../services/products.service";
import { productSchema } from "../schemas/product.schema";

export const createProductController = async (req: Request, res: Response) => {
  const validation = productSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      message: "Dados do produto inválidos",
      errors: validation.error.issues,
    });
  }

  try {
    const product = await createProduct(validation.data);
    return res.status(201).json(product);
  } catch (error) {
    if (error instanceof ProductServiceError) {
      return res.status(error.statusCode).json({ message: error.message });
    }

    console.error("Erro ao cadastrar produto:", error);
    return res.status(500).json({ message: "Erro ao cadastrar produto" });
  }
};
