const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const usersRouter = require('./routes/users')
const postsRouter = require('./routes/posts')
const creatorRouter = require('./routes/creator')

const app = express()
app.use(cors())
app.use(bodyParser.json())

app.use('/api/users', usersRouter)
app.use('/api/posts', postsRouter)
app.use('/api/creator', creatorRouter)

const PORT = process.env.PORT || 4000
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`))
