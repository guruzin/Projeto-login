import axios from "axios"
import { ssrExportAllKey } from "vite/module-runner"

const api = axios.create({
    baseURL: 'http://localhost:3000'
})

export default api