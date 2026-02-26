import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { prisma } from '@/lib/prisma'

async function verifyAuth(request: NextRequest) {
  const session = await getServerSession(authOptions)
  return session?.user ? session : null
}

export async function GET(request: NextRequest) {
  const session = await verifyAuth(request)

  if (!session) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    )
  }

  try {
    const students = await prisma.student.findMany({
      orderBy: { klasa: 'asc' }
    })
    return NextResponse.json({ students })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch students' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  const session = await verifyAuth(request)

  if (!session || (session.user as any).role !== 'admin') {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    )
  }

  try {
    const body = await request.json()
    const { emri, mbiemri, klasa, zyrhaKujdestare, ora } = body

    const newStudent = await prisma.student.create({
      data: {
        emri,
        mbiemri,
        klasa,
        zyrhaKujdestare,
        ora
      }
    })

    return NextResponse.json({ student: newStudent }, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'An error occurred' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  const session = await verifyAuth(request)

  if (!session || (session.user as any).role !== 'admin') {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    )
  }

  try {
    const { searchParams } = new URL(request.url)
    const id = parseInt(searchParams.get('id') || '0')

    await prisma.student.delete({
      where: { id }
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: 'An error occurred' },
      { status: 500 }
    )
  }
}
