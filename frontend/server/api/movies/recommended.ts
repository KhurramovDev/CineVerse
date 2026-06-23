import { defineEventHandler } from 'h3'
import { mockMovies } from '../data'

export default defineEventHandler((event) => {
  // Mock recommendations (e.g., Dune and Interstellar because they share genres)
  const recommended = mockMovies.filter(m => m.genres.includes('Sci-Fi'))
  return {
    success: true,
    data: recommended,
    message: "Recommended movies retrieved successfully"
  }
})
