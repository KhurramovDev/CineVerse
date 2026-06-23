import { defineEventHandler, readBody } from 'h3'
import { mockSeries } from '../data'

export default defineEventHandler(async (event) => {
  const method = event.node.req.method

  if (method === 'POST') {
    const body = await readBody(event)
    const newSeries = {
      id: 's' + (mockSeries.length + 1),
      title: body.title,
      slug: body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      description: body.description || '',
      poster: body.poster || 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=500&q=80',
      banner: body.banner || 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&w=1200&q=80',
      status: 'PUBLISHED',
      genres: body.genres || [],
      seasons: []
    }
    mockSeries.push(newSeries)
    return {
      success: true,
      data: newSeries,
      message: "Series created successfully"
    }
  }

  return {
    success: true,
    data: mockSeries,
    message: "Series retrieved successfully"
  }
})
