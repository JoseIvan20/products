// Rutas

import express from 'express'
import { ProductController } from '../controller/ProductController'

const routerProduct = express.Router()

// Get
routerProduct.get('/get', ProductController.getProducts)
// Add
routerProduct.post('/add-product', ProductController.createProduc)
// Update
routerProduct.put('/update-product/:id', ProductController.updateProduct)
// Delete
routerProduct.delete('/delete-product/:id', ProductController.deleteProduct)


export default routerProduct
