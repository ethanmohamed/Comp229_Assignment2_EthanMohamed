
import Contact from '../models/contact.js'

export async function getAllContacts(req, res) {
  const data = await Contact.find()
  res.json(data)
}

export async function getContactById(req, res) {
  const item = await Contact.findById(req.params.id)
  if (!item) return res.status(404).json({ error: 'Contact not found' })
  res.json(item)
}

export async function addContact(req, res) {
  const created = await Contact.create(req.body)
  res.status(201).json(created)
}

export async function updateContact(req, res) {
  const updated = await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true })
  if (!updated) return res.status(404).json({ error: 'Contact not found' })
  res.json(updated)
}

export async function removeContact(req, res) {
  const deleted = await Contact.findByIdAndDelete(req.params.id)
  if (!deleted) return res.status(404).json({ error: 'Contact not found' })
  res.json({ deleted: deleted._id })
}

export async function removeAllContacts(req, res) {
  const result = await Contact.deleteMany({})
  res.json({ deletedCount: result.deletedCount })
}
