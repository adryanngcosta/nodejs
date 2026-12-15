import { prisma } from "../lib/prisma";

type ProductData = {
  name: string;
  description?: string;
  price: number;
  stock: number;
};

export const createProduct = async (dataProduct: ProductData) => {
  const existingProduct = await prisma.product.findFirst({
    where: { name: dataProduct.name },
  });

  if (existingProduct) {
    throw new Error("Product already exists");
  }

  const newProduct = await prisma.product.create({
    data: {
      name: dataProduct.name,
      description: dataProduct.description,
      price: dataProduct.price,
      stock: dataProduct.stock,
    },
  });

  return newProduct;
};
