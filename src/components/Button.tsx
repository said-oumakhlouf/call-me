"use client";
import Link from "next/link";


export default function Button() {
    const handleClick = () => {
        console.log("Button clicked!");
    }
    return (
        <Link href="/contacts" onClick={handleClick} className="bg-blue-500 hover:bg-blue-700 text-white font-bold mt-4 py-2 px-4 rounded">Visitez l&apos;application</Link>
    )
}