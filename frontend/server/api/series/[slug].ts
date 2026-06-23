import { defineEventHandler, getRouterParam } from 'h3'
import { mockSeries } from '../data'

export default defineEventHandler((event) => {
  const slug = getRouterParam(event, 'slug')
  const series = mockSeries.find(s => s.slug === slug)
  
  if (!series) {
    return {
      success: false,
      data: null,
      message: `Series with slug '${slug}' not found`
    }
  }

  return {
    success: true,
    data: series,
    message: "Series retrieved successfully"
  }
})
