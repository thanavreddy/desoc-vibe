const express = require('express')
const router = express.Router()
const db = require('../db')

// Mock upgrade to creator: charge (mock) and create a creator coin entry
router.post('/upgrade', async (req, res) => {
  const { userId } = req.body
  const data = await db.read()
  const user = data.users.find(u => u.id === userId)
  if(!user) return res.status(404).json({ error: 'User not found' })

  // Mock payment success
  user.role = 'creator'
  user.creatorCoin = { symbol: `CR_${userId}`, supply: 0 }
  await db.write(data)

  // In a real flow: deploy CreatorCoin via smart contract factory and record address
  res.json({ message: 'Upgraded to creator (mock)', user })
})

module.exports = router
