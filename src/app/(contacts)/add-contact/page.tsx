import AddContactForm from '@/components/AddContactForm'

export default function page() {
  return (
    <div className='mt-2 h-full w-full flex flex-col items-center justify-start'>
      <h1 className='text-4xl font-bold mb-4'>Ajouter un contact</h1>
      <AddContactForm />
    </div>
  )
}
