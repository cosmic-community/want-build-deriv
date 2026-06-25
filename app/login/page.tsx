import AuthForm from '@/components/AuthForm'

export const metadata = {
  title: 'Login — NEXUS.AI',
  description: 'Sign in to your NEXUS.AI trading dashboard.',
}

export default function LoginPage() {
  return <AuthForm mode="login" />
}