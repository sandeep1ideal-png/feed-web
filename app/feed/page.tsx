import Link from 'next/link'

async function getUsers() {
    const res = await fetch('https://jsonplaceholder.typicode.com/users')
    if (!res.ok) {
        throw new Error('Failed to fetch data')
    }
    return res.json()
}

export default async function Feed() {
    const users = await getUsers()

    return (
        <main className="flex min-h-screen flex-col items-center justify-between p-24">
            <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
                <h1 className="text-4xl font-bold mb-8">User List</h1>
                <ul className="w-full">
                    {users.map((user: any) => (
                        <li key={user.id} className="mb-4 p-4 border rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                            <Link href={`/feed/${user.id}`} className="block">
                                <h2 className="text-xl font-semibold">{user.name}</h2>
                                <p className="text-gray-600 dark:text-gray-400">{user.email}</p>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </main>
    )
}
