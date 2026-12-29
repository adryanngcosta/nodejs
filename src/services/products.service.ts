import { prisma } from "../lib/prisma";
import { Prisma } from "../../generated/prisma/client";

export type CreateProductData = {
  name: string;
  sku: string;
  description?: string | undefined;
  price: number;
  minStock: number;
  categoryId: string;
  businessId: string;
  clientId: string;
};

export class ProductServiceError extends Error {
  constructor(
    message: string,
    public readonly statusCode: number,
  ) {
    super(message);
    this.name = "ProductServiceError";
  }
}

export const createProduct = async (dataProduct: CreateProductData) => {
  const category = await prisma.category.findFirst({
    where: {
      id: dataProduct.categoryId,
      businessId: dataProduct.businessId,
      deletedAt: null,
    },
    select: { id: true },
  });

  if (!category) {
    throw new ProductServiceError("Categoria não encontrada para este negócio", 404);
  }

  const existingProduct = await prisma.product.findUnique({
    where: {
      businessId_sku: {
        businessId: dataProduct.businessId,
        sku: dataProduct.sku,
      },
    },
    select: { id: true },
  });

  if (existingProduct) {
    throw new ProductServiceError("Já existe um produto com este SKU neste negócio", 409);
  }

  try {
    return await prisma.product.create({
      data: {
        name: dataProduct.name,
        sku: dataProduct.sku,
        ...(dataProduct.description !== undefined ? { description: dataProduct.description } : {}),
        price: dataProduct.price,
        minStock: dataProduct.minStock,
        stock: 0,
        businessId: dataProduct.businessId,
        clientId: dataProduct.clientId,
        categoryId: dataProduct.categoryId,
      },
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      throw new ProductServiceError("Já existe um produto com este SKU neste negócio", 409);
    }

    throw error;
  }
};
