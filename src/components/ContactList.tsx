"use client"
import ContactCard from './ContactCard'
import { ContactContext } from '@/context/ContactContext'
import { use } from 'react'

export default function ContactList() {
    const {contact} = use(ContactContext)

    return (
        <div>
            {contact.map((contact) => (
                <ContactCard key={contact.id} contact={contact} />
            ))}
        </div>
    )
}