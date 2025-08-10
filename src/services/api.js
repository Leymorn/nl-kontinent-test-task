import axios from 'axios'

const api = axios.create({
  baseURL: 'https://nlstar.com/api/catalog3/v1'
})

export default api