import { defineEventHandler } from 'h3'
import { mockMovies } from '../data'

export default defineEventHandler((event) => {
  const sorted = [...mockMovies].sort((a, b) => b.rating - a.rating)
  return {
    success: true,
    data: sorted.slice(0, 4),
    message: "Top-rated movies retrieved successfully"
  }
})
