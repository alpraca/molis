import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Clear existing data
  await prisma.student.deleteMany()
  await prisma.user.deleteMany()

  // Create admin user (verified)
  const adminPassword = await bcrypt.hash('admin123', 10)
  const admin = await prisma.user.create({
    data: {
      email: 'admin@example.com',
      name: 'Administrator',
      password: adminPassword,
      role: 'admin',
      emailVerified: new Date(),
    },
  })
  console.log('✅ Created admin user:', admin.email)

  // Create staff user (verified)
  const staffPassword = await bcrypt.hash('staff123', 10)
  const staff = await prisma.user.create({
    data: {
      email: 'staff@example.com',
      name: 'Staff Member',
      password: staffPassword,
      role: 'staff',
      emailVerified: new Date(),
    },
  })
  console.log('✅ Created staff user:', staff.email)

  // Create sample students
  const students = [
    { emri: 'Andi', mbiemri: 'Hoxha', klasa: '10A', zyrhaKujdestare: 'Mësuesja 1', ora: '08:00' },
    { emri: 'Besa', mbiemri: 'Krasniqi', klasa: '10A', zyrhaKujdestare: 'Mësuesja 1', ora: '09:00' },
    { emri: 'Dardan', mbiemri: 'Morina', klasa: '10B', zyrhaKujdestare: 'Mësuesja 2', ora: '10:00' },
    { emri: 'Era', mbiemri: 'Berisha', klasa: '11A', zyrhaKujdestare: 'Mësuesja 3', ora: '11:00' },
    { emri: 'Florim', mbiemri: 'Gashi', klasa: '11B', zyrhaKujdestare: 'Mësuesja 3', ora: '12:00' },
    { emri: 'Gresa', mbiemri: 'Ismajli', klasa: '12A', zyrhaKujdestare: 'Mësuesja 4', ora: '13:00' },
    { emri: 'Hana', mbiemri: 'Ramadani', klasa: '12B', zyrhaKujdestare: 'Mësuesja 4', ora: '14:00' },
    { emri: 'Ilir', mbiemri: 'Shala', klasa: '10A', zyrhaKujdestare: 'Mësuesja 1', ora: '08:30' },
  ]

  for (const student of students) {
    await prisma.student.create({ data: student })
  }
  console.log(`✅ Created ${students.length} students`)

  console.log('🎉 Seeding completed!')
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
