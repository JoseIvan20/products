// Controlador / Lógicas
import { Request, Response } from 'express'
import Product from '../models/Product'


export class ProductController {

  // Add product
  static createProduc = async (req: Request, res: Response) => {
    try {
      const product = new Product(req.body)

      // Guardamos
      product.save()

      res.status(200).json({ message: 'Producto creado con éxito' })
    } catch (error) {
      console.log('Error al crear el producto: ', error)
      res.status(500).json({ error: 'Hubo un error al crear el producto' })
    }
  }

  // Get products
  static getProducts = async (req: Request, res: Response) => {
    try {
      const products = await Product.find({})
      res.json(products)
    } catch (error) {
      console.error('Error al obtener productos:', error)
      res.status(500).json({ error: "Hubo un error al obtener los productos." })
    }
  }

  // Update product
  static updateProduct = async (req: Request, res: Response) => {
    const { id } = req.params
    const { name, costo, sku } = req.body

    try {
      const product = await Product.findByIdAndUpdate(
        id,
        { name, costo, sku },
        { new: true }
      )

      // Validamos que el producto exista
      if (!product) {
        res.status(404).json({ error: 'Producto no encontrado' })
        return
      }

      res.json({ message: 'Producto actualizado con éxito' })
    } catch (error) {
      console.error('Error al actualizar el producto:', error)
      res.status(500).json({ error: "Hubo un error al actualizar el producto" })
    }
  }

  // Delete product
  static deleteProduct = async (req: Request, res: Response) => {
    const { id } = req.params

    try {
      const product = await Product.findByIdAndDelete(id)

      // Validamos que el producto exista
      if (!product) {
        res.status(404).json({ error: 'Producto no encontrado' })
        return
      }

      res.json({ message: 'Producto eliminado con éxito' })
    } catch (error) {
      console.error('Error al eliminar el producto:', error)
      res.status(500).json({ error: "Hubo un error al eliminar el producto" })
    }
  }

}
