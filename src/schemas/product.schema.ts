import { z } from "zod";

export const productSchema = z.object({
  name: z.string().trim().min(1, { message: "O nome é obrigatório" }),
  sku: z.string().trim().min(1, { message: "O SKU é obrigatório" }),
  description: z.string().optional(),
  price: z.number().positive({ message: "O preço deve ser maior que zero" }),
  minStock: z
    .number()
    .int({ message: "O estoque mínimo deve ser um número inteiro" })
    .nonnegative({ message: "O estoque mínimo não pode ser negativo" }),
  categoryId: z.string().trim().min(1, { message: "A categoria é obrigatória" }),
  businessId: z.string().trim().min(1, { message: "O negócio é obrigatório" }),
  clientId: z.string().trim().min(1, { message: "O cliente é obrigatório" }),
});
