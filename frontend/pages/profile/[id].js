import { useRouter } from 'next/router'
import Navbar from '../../components/Navbar'

export default function Profile(){
  const router = useRouter()
  const { id } = router.query

  return (
    <div>
      <Navbar />
      <main className="max-w-2xl mx-auto mt-6 px-4">
        <h1 className="text-2xl font-semibold">Profile {id}</h1>
        <p className="mt-2 text-sm text-gray-600">This is a placeholder profile. Creator status and tokens will be shown here.</p>
      </main>
    </div>
  )
}
