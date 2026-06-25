import AuthForm from '@/components/AuthForm'

export const metadata = {
  title: 'Sign Up — NEXUS.AI',
  description: 'Create your NEXUS.AI account and start trading.',
}

export default function SignupPage() {
  return <AuthForm mode="signup" />
}