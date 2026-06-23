import { defineEventHandler, getQuery } from 'h3'
import { mockMovies, mockSeries } from '../data'

export default defineEventHandler((event) => {
  const query = getQuery(event)
  const q = ((query.q as string) || '').toLowerCase().trim()

  if (!q) {
    return {
      success: true,
      data: {
        movies: mockMovies,
        series: mockSeries
      },
      message: "Return all items"
    }
  }

  // Filter movies
  const movies = mockMovies.filter(m => 
    m.title.toLowerCase().includes(q) || 
    m.description.toLowerCase().includes(q) ||
    m.genres.some(g => g.toLowerCase().includes(q))
  )

  // Filter series
  const series = mockSeries.filter(s => 
    s.title.toLowerCase().includes(q) || 
    s.description.toLowerCase().includes(q) ||
    s.genres.some(g => g.toLowerCase().includes(q))
  )

  return {
    success: true,
    data: {
      movies,
      series
    },
    message: "Search completed successfully"
  }
})
