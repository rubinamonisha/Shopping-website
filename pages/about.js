import Link from 'next/link'

export default function About() {
    return (
        <main className="container">
            <h1>About</h1>
            <p>This page explains the sample Next.js site.</p>
            <p><Link href="/">← Back to Home</Link></p>
        </main>
    )
}
