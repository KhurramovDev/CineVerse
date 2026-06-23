import { defineEventHandler, readBody } from 'h3'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const name = body.name || 'New User'
  const email = body.email || 'user@cineverse.com'

  const user = {
    id: "u-new",
    name,
    email,
    role: "USER",
    profiles: [
      {
        id: "p-new-main",
        name: "Main Profile",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80",
        isKids: false,
        maxAgeRating: "NC17"
      }
    ]
  }

  return {
    success: true,
    data: {
      user,
      token: "mock-jwt-token-for-USER"
    },
    message: "Registration successful"
  }
})
