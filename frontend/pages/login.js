import Navbar from '../components/Navbar'

export default function Login(){
  return (
    <div>
      <Navbar />
      <main className="max-w-2xl mx-auto mt-6 px-4">
        <h1 className="text-xl font-semibold">Login</h1>
        <p className="mt-2 text-sm text-gray-600">This page will support sign-in via email or wallet signature. (Placeholder)</p>
      </main>
    </div>
  )
}
