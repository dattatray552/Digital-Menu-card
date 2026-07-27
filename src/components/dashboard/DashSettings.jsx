import { useState } from 'react'
import { useMenu } from '../../context/MenuContext.jsx'

export default function DashSettings() {
  const { restaurant, setRestaurant } = useMenu()
  const [form, setForm] = useState(restaurant)
  const [saved, setSaved] = useState(false)

  const handleSave = (e) => {
    e.preventDefault()
    setRestaurant(form)
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
  }

  return (
    <div className="dash-settings">
      <h1>Restaurant Settings</h1>
      <form className="settings-form" onSubmit={handleSave}>
        <label>Restaurant Name</label>
        <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <label>Tagline</label>
        <input value={form.tagline} onChange={e => setForm({ ...form, tagline: e.target.value })} />
        <label>Phone</label>
        <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
        <label>Address</label>
        <input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
        <label>GST Number</label>
        <input value={form.gstNo} onChange={e => setForm({ ...form, gstNo: e.target.value })} />
        <button type="submit" className="btn-primary">💾 Save Changes</button>
        {saved && <p className="success-text">✅ Saved successfully!</p>}
      </form>
    </div>
  )
}
