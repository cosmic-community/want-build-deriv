import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
      <div className="text-6xl mb-4">🤖</div>
      <h1 className="text-3xl font-extrabold mb-2">Page Not Found</h1>
      <p className="text-foreground/60 mb-8">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <Link
        href="/"
        className="inline-block rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
      >
        Back Home
      </Link>
    </div>
  )
}