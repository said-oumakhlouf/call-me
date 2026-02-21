import { Contact } from '@/types/contact';
import Image from 'next/image';
import ContactCardAtion from './ContactCardAtion';

type Props = {
    contact: Contact;
}

export default function ContactCard({ contact }: Props) {
    return (
        <div key={contact.id} className="bg-white p-5 m-4 w-90 mb-2 rounded-lg shadow-xl flex justify-center items-center flex-col">
            <Image
                src={contact.avatar}
                alt={contact.name}
                width={70}
                height={70}
                className="rounded-full mb-5"
            />
            <h4 className="text-xl font-bold">{contact.id} - {contact.name}</h4>
            <p className="text-gray-600">{contact.email}</p>
            {contact.telephone}
            <ContactCardAtion contact={contact} />
        </div>

    )
}