'use client'
import React, { useState, useEffect } from 'react'

export default function MswExample() {
    const [user, setUser]:any = useState<[{ name: string; lastName: string }] | null>(null)

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then((res) => res.json())
            .then((res) => setUser(res))
            .catch(console.error)
    }, [])

    if (!user) {
        return <div>Loading...</div>
    }

    return (
        <div>
            <h1>Person Name: {user[0].name}</h1>
            <input role='searchbox' type="text" title='searchbox' placeholder='searchbox'/>
            <ul>
                {user.map((u:any) => (
                    <li key={u.id}>{u.name}</li>
                ))}
            </ul>
        </div>
    )
}
