import AuthForm from '@/components/AuthForm'

export const metadata = {
  title: 'Reset Password — NEXUS.AI',
  description: 'Reset your NEXUS.AI account password.',
}

export default function ResetPasswordPage() {
  return <AuthForm mode="reset" />
}