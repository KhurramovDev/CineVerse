import { defineEventHandler, getHeader } from 'h3'

export default defineEventHandler((event) => {
  const authHeader = getHeader(event, 'authorization')
  
  if (!authHeader) {
    return {
      success: false,
      data: null,
      message: "Unauthorized"
    }
  }

  const isAdmin = authHeader.includes('ADMIN')
  const role = isAdmin ? 'ADMIN' : 'USER'
  
  const user = {
    id: isAdmin ? "u-admin" : "u-user",
    name: isAdmin ? "CineVerse Admin" : "John Doe",
    email: isAdmin ? "admin@cineverse.com" : "user@cineverse.com",
    role,
    profiles: [
      {
        id: isAdmin ? "p-admin-main" : "p-user-main",
        name: isAdmin ? "Admin View" : "Main Profile",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80",
        isKids: false,
        maxAgeRating: "NC17"
      }
    ]
  }

  return {
    success: true,
    data: user,
    message: "Authorized successfully"
  }
})
