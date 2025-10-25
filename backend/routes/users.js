const express = require('express')
const router = express.Router()
const db = require('../db')

router.post('/register', async (req, res) => {
  const { email, name } = req.body
  const data = await db.read()
  const id = data.users.length + 1
  const user = { id, email, name, role: 'user', tokenBalance: 0, creatorCoin: null }
  data.users.push(user)
  await db.write(data)
  res.json(user)
})

router.post('/login', async (req, res) => {
  const { email } = req.body
  const data = await db.read()
  const user = data.users.find(u => u.email === email)
  if(!user) return res.status(404).json({error: 'User not found'})
  res.json(user)
})

router.get('/:id', async (req, res) => {
  const id = Number(req.params.id)
  const data = await db.read()
  const user = data.users.find(u => u.id === id)
  if(!user) return res.status(404).json({error: 'User not found'})
  res.json(user)
})

module.exports = router
