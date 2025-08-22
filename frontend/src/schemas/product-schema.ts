import z from "zod"

export interface Product {
  name: string
  price: string
  sku: string
}

export const ProductSchema = z.object({
  name: z.string(),
  price: z.string(),
  sku: z.string()
})


export type Producto = z.infer<typeof ProductSchema>
