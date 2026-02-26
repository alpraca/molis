import nodemailer from 'nodemailer'

// Create a test account if no SMTP credentials are provided
// In production, use real SMTP credentials
const createTransporter = async () => {
  // For development, we'll use Ethereal Email (fake SMTP service)
  // In production, replace with real SMTP like Gmail, SendGrid, etc.
  
  // Simple transporter without Ethereal for now
  // You can configure real SMTP here
  return nodemailer.createTransporter({
    host: process.env.SMTP_HOST || 'smtp.ethereal.email',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: false,
    auth: {
      user: process.env.SMTP_USER || 'test@test.com',
      pass: process.env.SMTP_PASS || 'test',
    },
    tls: {
      rejectUnauthorized: false
    }
  })
}

export async function sendVerificationEmail(email: string, token: string) {
  try {
    const verificationUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/verify-email?token=${token}`

    console.log('\n📧 VERIFICATION EMAIL LINK:')
    console.log(`🔗 ${verificationUrl}`)
    console.log(`📬 To: ${email}\n`)

    // For development, just log the URL - skip actual email sending
    // In production, uncomment the email sending code below
    
    /*
    const transporter = await createTransporter()
    const info = await transporter.sendMail({
      from: '"Student Management System" <noreply@studentmanagement.com>',
      to: email,
      subject: 'Verify Your Email Address',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2>Welcome to Student Management System!</h2>
          <p>Please verify your email address by clicking the button below:</p>
          <a href="${verificationUrl}" style="display: inline-block; padding: 12px 24px; background-color: #4F46E5; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0;">Verify Email</a>
          <p>Or copy and paste this link into your browser:</p>
          <p style="color: #666;">${verificationUrl}</p>
          <p style="margin-top: 30px; color: #666; font-size: 14px;">If you didn't create an account, please ignore this email.</p>
        </div>
      `,
    })
    console.log('Verification email sent:', info.messageId)
    */
  } catch (error) {
    console.error('Error with verification email:', error)
    // Don't throw error - just log it so registration can continue
  }
}

export async function sendPasswordResetEmail(email: string, token: string) {
  try {
    const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/reset-password?token=${token}`

    console.log('\n📧 PASSWORD RESET EMAIL LINK:')
    console.log(`🔗 ${resetUrl}`)
    console.log(`📬 To: ${email}\n`)

    // For development, just log the URL - skip actual email sending
    // In production, uncomment the email sending code below
    
    /*
    const transporter = await createTransporter()
    const info = await transporter.sendMail({
      from: '"Student Management System" <noreply@studentmanagement.com>',
      to: email,
      subject: 'Reset Your Password',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2>Password Reset Request</h2>
          <p>You requested to reset your password. Click the button below to proceed:</p>
          <a href="${resetUrl}" style="display: inline-block; padding: 12px 24px; background-color: #4F46E5; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0;">Reset Password</a>
          <p>Or copy and paste this link into your browser:</p>
          <p style="color: #666;">${resetUrl}</p>
          <p style="margin-top: 30px; color: #666; font-size: 14px;">This link will expire in 1 hour.</p>
          <p style="color: #666; font-size: 14px;">If you didn't request a password reset, please ignore this email.</p>
        </div>
      `,
    })
    console.log('Password reset email sent:', info.messageId)
    */
  } catch (error) {
    console.error('Error with password reset email:', error)
    // Don't throw error - just log it so reset can continue
  }
}
