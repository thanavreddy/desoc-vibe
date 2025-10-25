import Navbar from '../components/Navbar'
import { useState } from 'react'

export default function Create(){
  const [content, setContent] = useState('')
  const [status, setStatus] = useState('')

  async function submit(e){
    e.preventDefault()
    setStatus('Posting...')
    const res = await fetch(process.env.NEXT_PUBLIC_API_URL + '/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content, authorId: 1 })
    })
    if(res.ok) setStatus('Posted (mock)')
    else setStatus('Error')
  }

  return (
    <div>
      <Navbar />
      <main className="max-w-2xl mx-auto mt-6 px-4">
        <h1 className="text-xl font-semibold">Create Post</h1>
        <form onSubmit={submit} className="mt-4 space-y-3">
          <textarea value={content} onChange={e=>setContent(e.target.value)} className="w-full p-3 rounded border" rows={4} />
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 bg-indigo-600 text-white rounded">Post</button>
            <div className="text-sm text-gray-600">{status}</div>
          </div>
        </form>
      </main>
    </div>
  )
}
