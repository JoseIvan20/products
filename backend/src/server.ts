// Servidor

import express from 'express'
import dotenv from 'dotenv'
import { connectDB } from './config/db'
import cors from 'cors'
import { corsOptions } from './config/configCors'
import routerProduct from './routes/productRoutes'

dotenv.config() // Variables de entorno

connectDB() // Base de datos

const app = express()

app.use(cors(corsOptions))
app.use(express.json())

// Ruta de producto
app.use('/api/product', routerProduct)


export default app
