# Student Management System

A modern, responsive Next.js application for managing students with complete authentication system including registration, email verification, and password reset.

## 🎯 Features

### Authentication
- ✅ **User Registration** with email/password
- ✅ **Email Verification** (sends verification emails)
- ✅ **Login System** with NextAuth.js
- ✅ **Password Reset** functionality
- ✅ **Role-based Access** (Admin & Staff)
- ✅ **Secure Sessions** with JWT tokens

### Student Management
- 📋 View all students
- 🔍 Search by name or class
- 🎯 Filter students by specific class
- ➕ Add new students (Admin only)
- 🗑️ Delete students (Admin only)

### Student Fields
- **Emri** (First Name)
- **Mbiemri** (Last Name)
- **Klasa** (Class)
- **Zyra Kujdestare** (Guidance Office)
- **Ora** (Time/Hour)

### Design
- 📱 **Fully Responsive** (mobile, tablet, desktop)
- 🎨 **Modern UI** with Tailwind CSS
- 🖼️ **School Logo** on every page
- 💫 **Smooth animations** and transitions

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Navigate to project folder:**
```bash
cd student-management
```

2. **Install dependencies:**
```bash
npm install
```

3. **Set up the database:**
```bash
npm run setup
```
This will:
- Generate Prisma client
- Create SQLite database
- Run migrations
- Seed with demo data

4. **Start the development server:**
```bash
npm run dev
```

5. **Open your browser:**
Go to [http://localhost:3000](http://localhost:3000)

## 🔐 Demo Accounts

After running the seed script, you can login with:

**Admin Account:**
- Email: `admin@example.com`
- Password: `admin123`

**Staff Account:**
- Email: `staff@example.com`
- Password: `staff123`

## 📧 Email Verification

During development, emails are sent using **Ethereal Email** (a fake SMTP service). When a user registers:

1. Check the console output for the preview URL
2. Click the URL to view the verification email
3. Click the verification link in the email

For production, configure real SMTP credentials in `.env`:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

## 👥 User Roles

### Staff Role
- ✅ View all students
- ✅ Search students
- ✅ Filter by class
- ❌ Cannot add students
- ❌ Cannot delete students

### Admin Role
- ✅ All staff permissions
- ✅ Add new students
- ✅ Delete students
- ✅ Full system access

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Authentication:** NextAuth.js
- **Database:** SQLite (via Prisma ORM)
- **Password Hashing:** bcryptjs
- **Email:** Nodemailer
- **Token Generation:** nanoid

## 📁 Project Structure

```
student-management/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── [...nextauth]/route.ts  # NextAuth config
│   │   │   ├── register/route.ts       # Registration endpoint
│   │   │   ├── verify-email/route.ts   # Email verification
│   │   │   └── reset-password/route.ts # Password reset
│   │   └── students/route.ts           # Students CRUD API
│   ├── admin/page.tsx                  # Admin panel
│   ├── staff/page.tsx                  # Staff panel
│   ├── register/page.tsx               # Registration page
│   ├── verify-email/page.tsx           # Email verification page
│   ├── forgot-password/page.tsx        # Password reset request
│   ├── reset-password/page.tsx         # Set new password
│   ├── page.tsx                        # Login page
│   ├── layout.tsx                      # Root layout
│   ├── providers.tsx                   # NextAuth provider
│   └── globals.css                     # Global styles
├── lib/
│   ├── prisma.ts                       # Prisma client
│   └── email.ts                        # Email utilities
├── prisma/
│   ├── schema.prisma                   # Database schema
│   └── seed.ts                         # Seed script
├── public/
│   └── logo.png                        # School logo
└── types/
    └── next-auth.d.ts                  # NextAuth types
```

## 🗄️ Database Schema

### User Model
- `id` - Unique identifier
- `email` - User email (unique)
- `name` - Full name
- `password` - Hashed password
- `role` - "admin" or "staff"
- `emailVerified` - Verification timestamp
- `verificationToken` - Email verification token
- `resetToken` - Password reset token
- `resetTokenExpiry` - Reset token expiration

### Student Model
- `id` - Unique identifier
- `emri` - First name
- `mbiemri` - Last name
- `klasa` - Class
- `zyrhaKujdestare` - Guidance office
- `ora` - Time/hour

## 🔧 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Lint code

npm run setup        # Complete database setup (generate + migrate + seed)
npm run prisma:generate  # Generate Prisma client
npm run prisma:migrate   # Run database migrations
npm run prisma:seed      # Seed database with demo data
```

## 🔒 Security Features

- ✅ Password hashing with bcrypt
- ✅ Email verification required before login
- ✅ Secure password reset with expiring tokens
- ✅ JWT session management
- ✅ Role-based authorization
- ✅ CSRF protection (via NextAuth)
- ✅ Secure HTTP-only cookies

## 🚨 Production Checklist

Before deploying to production:

1. ✅ Change database from SQLite to PostgreSQL/MySQL
2. ✅ Set strong `NEXTAUTH_SECRET` in environment variables
3. ✅ Configure real SMTP email service
4. ✅ Update `NEXTAUTH_URL` and `NEXT_PUBLIC_APP_URL`
5. ✅ Enable HTTPS
6. ✅ Add rate limiting for API routes
7. ✅ Implement proper error logging
8. ✅ Add password strength requirements
9. ✅ Set up backup strategy
10. ✅ Configure proper CORS policies

## 📝 Environment Variables

Required variables in `.env`:

```env
DATABASE_URL="file:./dev.db"  # Change for production
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-super-secret-key"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

Optional for production:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

## 🆘 Troubleshooting

### Database errors
```bash
# Reset database
rm prisma/dev.db
npm run setup
```

### Email not sending
- Check console for Ethereal preview URLs in development
- Verify SMTP credentials in production

### Session issues
- Clear browser cookies
- Restart development server

## 📄 License

MIT

## 🙏 Support

For issues or questions, please check the code comments or create an issue in the repository.
