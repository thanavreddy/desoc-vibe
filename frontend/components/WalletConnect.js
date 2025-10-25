import { useState } from 'react'

export default function WalletConnect(){
  const [connected, setConnected] = useState(false)

  return (
    <button onClick={()=>setConnected(!connected)} className="px-3 py-1 bg-gray-100 rounded">
      {connected ? 'Wallet Connected (mock)' : 'Connect Wallet'}
    </button>
  )
}
