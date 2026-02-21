"use client"

import { Contact } from "@/types/contact"
import { useRouter } from "next/navigation"

type Props = { contact: Contact }

export default function ContactCardAtion({ contact }: Props) {
    const router = useRouter()
    const handleNavigate = () => {
        router.push(`/contacts/${contact.id}`)
    }
    return (
        <div className="flex justify-evenly mt-5">
            <button onClick={handleNavigate} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Voir</button>
            <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 ml-2">Supprimer</button>
        </div>
    )
}