// Archivo que contiene la base url de apis

import axios from "axios"

const api = axios.create({
  baseURL: 'http://localhost:4000/api/product'
})

export default api