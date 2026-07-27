import { useState } from 'react'
import { useMenu } from '../../context/MenuContext.jsx'

const emptyForm = { name: '', category: '', price: '', desc: '', img: '', veg: true, available: true }

export default function DashItems() {
  const { items, categories, addItem, updateItem, deleteItem, toggleAvailability } = useMenu()
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)

  const resetForm = () => { setForm(emptyForm); setEditingId(null); setShowForm(false) }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.category || !form.price) { alert('Fill all required fields'); return }
    const payload = { ...form, price: Number(form.price), img: form.img || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500' }
    if (editingId) {
      updateItem(editingId, payload)
    } else {
      addItem(payload)
    }
    resetForm()
  }

  const handleEdit = (item) => {
    setForm({ name: item.name, category: item.category, price: item.price, desc: item.desc, img: item.img, veg: item.veg, available: item.available })
    setEditingId(item.id)
    setShowForm(true)
  }

  const handleDelete = (id) => {
    if (confirm('Delete this item?')) deleteItem(id)
  }

  return (
    <div className="dash-items">
      <div className="dash-header-row">
        <h1>Menu Items ({items.length})</h1>
        <button className="btn-primary" onClick={() => { resetForm(); setShowForm(!showForm) }}>
          {showForm ? '✕ Close' : '+ Add Item'}
        </button>
      </div>

      {showForm && (
        <form className="item-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <input placeholder="Item Name *" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
              <option value="">Select Category *</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <input type="number" placeholder="Price *" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
            <input placeholder="Image URL (optional)" value={form.img} onChange={e => setForm({ ...form, img: e.target.value })} />
            <input className="full-span" placeholder="Description" value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} />
            <label className="checkbox-label">
              <input type="checkbox" checked={form.veg} onChange={e => setForm({ ...form, veg: e.target.checked })} /> Vegetarian
            </label>
            <label className="checkbox-label">
              <input type="checkbox" checked={form.available} onChange={e => setForm({ ...form, available: e.target.checked })} /> Available
            </label>
          </div>
          <button type="submit" className="btn-primary">{editingId ? 'Update Item' : 'Add Item'}</button>
        </form>
      )}

      <div className="dash-table-wrap">
        <table className="dash-table">
          <thead>
            <tr><th>Img</th><th>Name</th><th>Category</th><th>Price</th><th>Type</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {items.map(item => (
              <tr key={item.id}>
                <td><img src={item.img} alt="" className="table-img" /></td>
                <td>{item.name}</td>
                <td>{item.category}</td>
                <td>₹{item.price}</td>
                <td>{item.veg ? '🟢 Veg' : '🔴 Non-Veg'}</td>
                <td>
                  <button className={`status-toggle ${item.available ? 'on' : 'off'}`} onClick={() => toggleAvailability(item.id)}>
                    {item.available ? 'Available' : 'Hidden'}
                  </button>
                </td>
                <td className="actions-cell">
                  <button onClick={() => handleEdit(item)}>✏️</button>
                  <button onClick={() => handleDelete(item.id)}>🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
