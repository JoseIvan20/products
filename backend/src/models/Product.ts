// Model ode producto

import mongoose, { Schema, Document } from 'mongoose'


export type ProductType = Document & {
  name: string
  price: string
  sku: string
}

const ProductSchema: Schema = new Schema({
  name: {
    type: String,
    require: true,
    trim: true,
  },
  price: {
    type: String,
    required: true,
    trim: true
  },
  sky: {
    type: String,
    required: true,
    trim: true
  }
})

const Product = mongoose.model<ProductType>('Product', ProductSchema)


export default Product
