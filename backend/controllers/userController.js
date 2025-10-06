
import User from '../models/user.js'

export async function getAllUsers(req, res) {
  const data = await User.find()
  res.json(data)
}

export async function getUserById(req, res) {
  const item = await User.findById(req.params.id)
  if (!item) return res.status(404).json({ error: 'User not found' })
  res.json(item)
}

export async function addUser(req, res) {
  try {
    console.log('POST /api/users body:', req.body);   // <— debug line
    const payload = { ...req.body, updated: new Date() }
    const created = await User.create(payload)
    res.status(201).json(created)
  } catch (err) {
    // Validation errors will come here instead of crashing nodemon
    res.status(400).json({
      error: 'User validation failed',
      details: err.errors
    })
  }
}


export async function updateUser(req, res) {
  const payload = { ...req.body, updated: new Date() }
  const updated = await User.findByIdAndUpdate(req.params.id, payload, { new: true })
  if (!updated) return res.status(404).json({ error: 'User not found' })
  res.json(updated)
}

export async function removeUser(req, res) {
  const deleted = await User.findByIdAndDelete(req.params.id)
  if (!deleted) return res.status(404).json({ error: 'User not found' })
  res.json({ deleted: deleted._id })
}

export async function removeAllUsers(req, res) {
  const result = await User.deleteMany({})
  res.json({ deletedCount: result.deletedCount })
}
