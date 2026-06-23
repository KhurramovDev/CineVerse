import { defineEventHandler } from 'h3'
import { mockMovies } from '../data'

export default defineEventHandler((event) => {
  const sorted = [...mockMovies].sort((a, b) => b.releaseYear - a.releaseYear)
  return {
    success: true,
    data: sorted,
    message: "Latest movies retrieved successfully"
  }
})
