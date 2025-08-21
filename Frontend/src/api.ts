import axios from 'axios'


const api = axios.create({ baseURL: '' }) // proxied via Vite to 8000


export async function fetchRecipes(page: number, limit: number) {
const { data } = await api.get(`/api/recipes`, { params: { page, limit } })
return data
}


export async function searchRecipes(params: Record<string, string | number | undefined>) {
const { data } = await api.get(`/api/recipes/search`, { params })
return data
}