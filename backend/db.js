const fs = require('fs').promises
const path = require('path')

const DB_FILE = path.join(__dirname, 'data', 'db.json')

async function read(){
  try{
    const raw = await fs.readFile(DB_FILE, 'utf8')
    return JSON.parse(raw)
  }catch(e){
    return { users: [], posts: [] }
  }
}

async function write(data){
  await fs.mkdir(path.join(__dirname, 'data'), { recursive: true })
  await fs.writeFile(DB_FILE, JSON.stringify(data, null, 2), 'utf8')
}

module.exports = { read, write }
