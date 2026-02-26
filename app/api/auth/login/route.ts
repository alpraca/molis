import { NextRequest, NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production'

// Demo users - In production, use a database
const users = [
  {
    username: 'admin',
    password: '$2a$10$XQqy.3WEz6TQpqZZgqYp5.F7VPl7WQnF5xghDHZxlf0YLqGqfEy8e', // hashed: admin123
    role: 'admin'
  },
  {
    username: 'staff',
    password: '$2a$10$C8K3DnHYEjXvKqw5CqK5F.KQQ5I5P5yQNXqvYfZKVJq5Xvx5ZqZ5C', // hashed: staff123
    role: 'staff'
  }
]

export async function POST(request: NextRequest) {
  try {
    const { username, password, role } = await request.json()

    // Find user
    const user = users.find(u => u.username === username && u.role === role)

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password)

    if (!isValidPassword) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // Generate token
    const token = jwt.sign(
      { username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    )

    return NextResponse.json({
      token,
      role: user.role,
      username: user.username
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'An error occurred' },
      { status: 500 }
    )
  }
}
