import { Contact } from "@/types/contact";
import { createContext, Dispatch, SetStateAction } from "react";
type ContactContextType = {
    contact: Contact[];
    setContact: Dispatch<SetStateAction<Contact[]>>;
};

export const ContactContext = createContext<ContactContextType>({
    contact: [],
    setContact: () => { },
});