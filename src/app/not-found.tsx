import Link from 'next/link'

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h2 className="text-3xl font-bold">Not Found</h2>
            <p className="mt-4">La page que vous demandez n&apos;existe pas</p>
            <Link href={"/"} className="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Return Home</Link>
        </div>
    )
}