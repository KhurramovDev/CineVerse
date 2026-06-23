import { defineEventHandler, getRouterParam, readBody } from 'h3'
import { mockComments } from '../../data'

export default defineEventHandler(async (event) => {
  const movieId = getRouterParam(event, 'movieId')
  const method = event.node.req.method

  if (method === 'POST') {
    const body = await readBody(event)
    const newComment = {
      id: 'c' + (mockComments.length + 1),
      movieId,
      userName: body.userName || 'Anonymous',
      avatar: body.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80',
      content: body.content || '',
      likes: 0,
      createdAt: new Date().toISOString(),
      replies: []
    }
    mockComments.push(newComment)
    return {
      success: true,
      data: newComment,
      message: "Comment posted successfully"
    }
  }

  // Filter comments for this movie
  const comments = mockComments.filter(c => c.movieId === movieId)
  return {
    success: true,
    data: comments,
    message: "Comments retrieved successfully"
  }
})
