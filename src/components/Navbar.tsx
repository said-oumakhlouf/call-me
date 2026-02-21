import Link from 'next/link'

export default function Navbar() {
  return (
    <header className="text-black-500 w-full h-16 mt-4">
      <Link href={"/"} className="text-3xl font-bold">Call Me</Link>
      <hr className="border-t-3 mt-4 m-8" />

    </header>
  )
}
