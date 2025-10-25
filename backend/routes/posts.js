const express = require('express')
const router = express.Router()
const db = require('../db')

router.get('/', async (req, res) => {
  const data = await db.read()
  const posts = data.posts.map(p => ({ ...p }))
  res.json(posts)
})

router.post('/', async (req, res) => {
  const { authorId, content } = req.body
  const data = await db.read()
  const id = data.posts.length + 1
  const post = { id, authorId, content, likes: 0 }
  data.posts.push(post)
  await db.write(data)

  // MOCK: call token reward endpoint (in real app, this would mint tokens)
  // For now, just return the created post
  res.status(201).json(post)
})

router.post('/:id/like', async (req, res) => {
  const id = Number(req.params.id)
  const data = await db.read()
  const post = data.posts.find(p => p.id === id)
  if(!post) return res.status(404).json({error: 'Post not found'})
  post.likes = (post.likes || 0) + 1
  await db.write(data)

  // MOCK: backend would mint SocialToken to the liker/author

  res.json(post)
})

module.exports = router
