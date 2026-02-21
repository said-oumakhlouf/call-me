"use client"

import { ContactContext } from '@/context/ContactContext';
import { contacts } from '@/data/contacts';
import { ReactNode, useState } from 'react';

type Props = {
  children: ReactNode;
}

export default function Provider({ children }: Props) {
  const [contactsList, setContactsList] = useState(contacts)
  return (
    <>
      <ContactContext.Provider
        value={{
          contact: contactsList,
          setContact: setContactsList
        }}>
        {children}
      </ContactContext.Provider>
    </>
  )
}