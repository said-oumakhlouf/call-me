"use client"

import { ContactContext } from "@/context/ContactContext"
import { Contact } from "@/types/contact"
import { use } from "react"
import { useRouter } from "next/navigation"


export default function AddContactForm({ }) {
    const { contact, setContact } = use(ContactContext)
    const router = useRouter()
    const handleSubmitForm = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const form = new FormData(e.currentTarget)

        const nouveauContact: Contact = {
            id: Math.round(Math.random() * 100),
            name: form.get("name") as string,
            email: form.get("email") as string,
            telephone: form.get("telephone") as string,
            avatar: `https://randomuser.me/api/portraits/${Math.random() > 0.5 ? 'men' : 'women'}/${Math.floor(Math.random() * 100)}.jpg`
        };

        setContact([nouveauContact, ...contact])
        router.push("/contacts")
        e.currentTarget.reset()
    }

    return (
        <form
            onSubmit={handleSubmitForm}
            className="
            mt-2 w-full max-w-lg mx-auto
            bg-white rounded-xl shadow-lg p-8 space-y-6
            animate-in fade-in slide-in-from-bottom-6 duration-600 ease-out
            motion-safe:animate-in
        "
        >
            <div>
                <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900">
                    Nom du contact
                </label>
                <input
                    type="text"
                    name="name"
                    id="name"
                    required
                    minLength={3}
                    placeholder="Nom du contact"
                    className="
                    w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-300 rounded-lg
                    focus:ring-2 focus:ring-blue-400 focus:border-blue-400
                    focus:shadow-md focus:shadow-blue-100/40
                    hover:border-gray-400
                    transition-all duration-200 ease-in-out
                    placeholder:text-gray-400
                "
                />
            </div>

            <div>
                <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900">
                    Email du contact
                </label>
                <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    placeholder="Email du contact"
                    className="
                    w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-300 rounded-lg
                    focus:ring-2 focus:ring-blue-400 focus:border-blue-400
                    focus:shadow-md focus:shadow-blue-100/40
                    hover:border-gray-400
                    transition-all duration-200 ease-in-out
                    placeholder:text-gray-400
                "
                />
            </div>

            <div>
                <label htmlFor="telephone" className="block mb-2 text-sm font-medium text-gray-900">
                    Téléphone du contact
                </label>
                <input
                    type="tel"
                    name="telephone"
                    id="telephone"
                    required
                    placeholder="Téléphone du contact"
                    className="
                    w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-300 rounded-lg
                    focus:ring-2 focus:ring-blue-400 focus:border-blue-400
                    focus:shadow-md focus:shadow-blue-100/40
                    hover:border-gray-400
                    transition-all duration-200 ease-in-out
                    placeholder:text-gray-400
                "
                />
            </div>

            <div className="flex justify-center pt-4">
                <button
                    type="submit"
                    className="
                    px-8 py-3 text-sm font-medium text-white bg-blue-600 rounded-lg
                    hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200/40 hover:scale-105
                    active:scale-95 active:shadow-md
                    focus:outline-none focus:ring-4 focus:ring-blue-300/50
                    transition-all duration-200 ease-in-out
                "
                >
                    Ajouter le contact
                </button>
            </div>
        </form>
    )
}