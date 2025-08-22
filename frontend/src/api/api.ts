// Endpoints de producto


import { handleApiError } from "../helpers/errorHandler"
import type { Product } from "../schemas/product-schema"
import api from "../utils/axios"

// ------------------------- Productos -------------------------

// - Obtención de productoa
export const getProducts = async () => {
  try {
    const { data } = await api.get('/get')
    return data
  } catch (error) {
    handleApiError(error)
  }
}


// - Creación de producto
export const createProduct = async (dataProduct: Product) => {
  try {
    const { data } = await api.post('/add-product', dataProduct)
    return data
  } catch (error) {
    handleApiError(error)
  }
}


// - Actualización de producto
export const updateProduct = async (dataProduct: Product) => {
  try {
    const { data } = await api.put('/update-product', dataProduct)
    return data
  } catch (error) {
    handleApiError(error)
  }
}


// - Eliminaciòn de producto
export const deleteProduct = async (idProduct: string) => {
  try {
    const { data } = await api.delete(`/delete-product/${idProduct}`)
    return data
  } catch (error) {
    handleApiError(error)
  }
}
