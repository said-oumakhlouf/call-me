import ContactList from "@/components/ContactList"
import Link from "next/link"

type Props = {}

export default function page({ }: Props) {
    return (
        <div className="mt-2">
            <header className="text-2xl font-bold mb-4 mr-4 flex items-center justify-between">
                <h1>Liste des contacts</h1>
                <Link href={"add-contact"} className="bg-blue-500 text-white px-2 py-2 rounded hover:bg-blue-600 transition-colors">
                    Ajouter un contact
                </Link>
            </header>
            <ContactList />
        </div>
    )
}