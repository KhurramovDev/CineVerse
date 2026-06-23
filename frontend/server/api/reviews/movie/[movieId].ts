import { defineEventHandler, getRouterParam, readBody } from 'h3'
import { mockReviews } from '../../data'

export default defineEventHandler(async (event) => {
  const movieId = getRouterParam(event, 'movieId')
  const method = event.node.req.method

  if (method === 'POST') {
    const body = await readBody(event)
    const newReview = {
      id: 'rev' + (mockReviews.length + 1),
      movieId,
      userName: body.userName || 'Anonymous',
      avatar: body.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80',
      rating: parseInt(body.rating) || 8,
      title: body.title || 'Untitled Review',
      content: body.content || '',
      votes: 0,
      createdAt: new Date().toISOString()
    }
    mockReviews.push(newReview)
    return {
      success: true,
      data: newReview,
      message: "Review created successfully"
    }
  }

  // Filter reviews for this movie
  const reviews = mockReviews.filter(r => r.movieId === movieId)
  return {
    success: true,
    data: reviews,
    message: "Reviews retrieved successfully"
  }
})
