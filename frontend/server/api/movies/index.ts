import { defineEventHandler, readBody } from 'h3'
import { mockMovies } from '../data'

export default defineEventHandler(async (event) => {
  const method = event.node.req.method

  if (method === 'POST') {
    const body = await readBody(event)
    const newMovie = {
      id: 'm' + (mockMovies.length + 1),
      title: body.title,
      slug: body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      description: body.description || '',
      poster: body.poster || 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=500&q=80',
      banner: body.banner || 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1200&q=80',
      youtubeUrl: body.youtubeUrl || '',
      trailerUrl: body.youtubeUrl || '',
      releaseYear: parseInt(body.releaseYear) || new Date().getFullYear(),
      duration: parseInt(body.duration) || 120,
      rating: parseFloat(body.rating) || 7.0,
      ageRating: body.ageRating || 'PG13',
      country: body.country || 'USA',
      language: body.language || 'English',
      status: 'PUBLISHED',
      genres: body.genres || [],
      cast: body.cast || [],
      director: body.director || '',
      reviews: []
    }
    mockMovies.push(newMovie)
    return {
      success: true,
      data: newMovie,
      message: "Movie created successfully"
    }
  }

  return {
    success: true,
    data: mockMovies,
    message: "Movies retrieved successfully"
  }
})
