import Navbar from '../components/Navbar'
import PostCard from '../components/PostCard'

const DUMMY_POSTS = [
  { id: 1, authorName: 'Alice', authorHandle: 'alice', content: 'Hello SocioChain! Minting soon.', likes: 3, reward: 5 },
  { id: 2, authorName: 'Bob', authorHandle: 'bob', content: 'Check out my new creator coin.', likes: 8, reward: 10 },
]

export default function Home(){
  return (
    <div>
      <Navbar />
      <main className="max-w-2xl mx-auto mt-6 space-y-4 px-4">
        {DUMMY_POSTS.map(p => (
          <PostCard key={p.id} post={p} />
        ))}
      </main>
    </div>
  )
}
