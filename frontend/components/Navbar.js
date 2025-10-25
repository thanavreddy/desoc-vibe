import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href="/feed"><a className="font-bold">SocioChain</a></Link>
          <Link href="/feed"><a className="text-sm text-gray-600">Feed</a></Link>
          <Link href="/create"><a className="text-sm text-gray-600">Create</a></Link>
        </div>
        <div className="flex items-center space-x-3">
          <Link href="/profile/1"><a className="text-sm text-gray-600">Profile</a></Link>
          <div>
            {/* WalletConnect is a mock component for now */}
            <button className="px-3 py-1 bg-indigo-600 text-white rounded text-sm">Connect Wallet</button>
          </div>
        </div>
      </div>
    </nav>
  )
}
