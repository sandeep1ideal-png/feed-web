import Hello from '@/app/components/counter/Hello'
import type { Metadata } from 'next'
import Link from 'next/link'

type Props = {
    params: Promise<{ id: string }>
}

async function getUser(id: string) {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
    if (!res.ok) {
        if (res.status === 404) {
            return null;
        }
        throw new Error('Failed to fetch user')
    }
    return res.json()
}

export async function generateMetadata(
    { params }: Props,
): Promise<Metadata> {
    const { id } = await params
    const user = await getUser(id)

    if (!user) {
        return {
            title: 'User Not Found',
        }
    }

    return {
        title: `${user.name} - User Details`,
        description: `Details for user ${user.name}`,
    }
}

export default async function Page({ params }: Props) {
    const { id } = await params
    const user = await getUser(id)

    if (!user) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-between p-24">
                <h1 className="text-4xl font-bold">User Not Found</h1>
                <Link href="/" className="mt-4 text-blue-500 hover:underline">Back to Home</Link>
            </main>
        )
    }

    return (
        <main className="flex min-h-screen flex-col items-center p-24">
            <div className="z-10 max-w-5xl w-full font-mono text-sm">
                <Link href="/" className="mb-8 block text-blue-500 hover:underline">← Back to Home</Link>
                <div className="bg-white dark:bg-zinc-800/30 p-8 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm">
                    <h1 className="text-4xl font-bold mb-4">{user.name}</h1>
                    <div className="space-y-2">
                        <p><strong>Username:</strong> {user.username}</p>
                        <p><strong>Email:</strong> {user.email}</p>
                        <p><strong>Phone:</strong> {user.phone}</p>
                        <p><strong>Website:</strong> {user.website}</p>
                        <p><strong>Company:</strong> {user.company?.name}</p>
                        <div className="mt-4">
                            <h2 className="text-xl font-semibold mb-2">Address</h2>
                            <p>{user.address?.street}, {user.address?.suite}</p>
                            <p>{user.address?.city}, {user.address?.zipcode}</p>
                        </div>
                    </div>
                    <Hello/>
                </div>
            </div>
        </main>
    )
}
