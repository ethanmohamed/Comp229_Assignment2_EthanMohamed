
import dotenv from 'dotenv'
import connectDB from '../backend/config/db.js'
import Contact from '../backend/models/contact.js'
import User from '../backend/models/user.js'
import fs from 'fs'

dotenv.config()

async function run() {
  await connectDB()
  const contacts = JSON.parse(fs.readFileSync(new URL('./sampleContacts.json', import.meta.url)))
  const users = JSON.parse(fs.readFileSync(new URL('./sampleUsers.json', import.meta.url)))

  await Contact.deleteMany({})
  await User.deleteMany({})

  await Contact.insertMany(contacts)
  await User.insertMany(users)

  console.log('Seed complete')
  process.exit(0)
}

run().catch(err => {
  console.error(err)
  process.exit(1)
})
