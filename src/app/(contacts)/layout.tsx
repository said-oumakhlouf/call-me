import Navbar from '@/components/Navbar'
import Provider from '@/components/Provider'
import { ReactNode } from 'react'

type Props = {
    children: ReactNode
}

export default function layout({ children }: Props) {
    return (
        <div className="min-h-screen">
            <Provider>
                <Navbar />
                {children}
            </Provider>
        </div>
    )
}