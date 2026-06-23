import { defineEventHandler } from 'h3'
import { mockMovies } from '../data'

export default defineEventHandler((event) => {
  return {
    success: true,
    data: mockMovies.slice(0, 4),
    message: "Trending movies retrieved successfully"
  }
})
