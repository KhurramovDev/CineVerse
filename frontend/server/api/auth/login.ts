import { defineEventHandler, readBody } from 'h3'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const email = (body.email || '').toLowerCase().trim()
  const password = body.password

  if (!email || !password) {
    return {
      success: false,
      message: "Email and password are required"
    }
  }

  // Pre-configured mock accounts
  const isProdAdmin = email === 'admin@cineverse.com'
  const role = isProdAdmin ? 'ADMIN' : 'USER'
  const name = isProdAdmin ? 'CineVerse Admin' : 'John Doe'

  const user = {
    id: isProdAdmin ? "u-admin" : "u-user",
    name,
    email,
    role,
    profiles: [
      {
        id: isProdAdmin ? "p-admin-main" : "p-user-main",
        name: isProdAdmin ? "Admin View" : "Main Profile",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80",
        isKids: false,
        maxAgeRating: "NC17"
      },
      {
        id: isProdAdmin ? "p-admin-kids" : "p-user-kids",
        name: isProdAdmin ? "Admin Kids" : "Junior Profile",
        avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&h=100&q=80",
        isKids: true,
        maxAgeRating: "G"
      }
    ]
  }

  return {
    success: true,
    data: {
      user,
      token: `mock-jwt-token-for-${role}`
    },
    message: "Login successful"
  }
})
