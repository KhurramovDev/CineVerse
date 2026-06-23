import { defineEventHandler, getRouterParam } from 'h3'
import { mockMovies } from '../data'

export default defineEventHandler((event) => {
  const slug = getRouterParam(event, 'slug')
  const movie = mockMovies.find(m => m.slug === slug)
  
  if (!movie) {
    return {
      success: false,
      data: null,
      message: `Movie with slug '${slug}' not found`
    }
  }

  return {
    success: true,
    data: movie,
    message: "Movie retrieved successfully"
  }
})
