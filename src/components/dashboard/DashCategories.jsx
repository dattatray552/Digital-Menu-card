import { useState } from 'react'
import { useMenu } from '../../context/MenuContext.jsx'

export default function DashCategories() {
  const { categories, addCategory, deleteCategory, items } = useMenu()
  const [newCat, setNewCat] = useState('')

  const handleAdd = (e) => {
    e.preventDefault()
    if (!newCat.trim()) return
    addCategory(newCat.trim())
    setNewCat('')
  }

  const handleDelete = (cat) => {
    const count = items.filter(i => i.category === cat).length
    if (count > 0) {
      if (!confirm(`${count} item(s) use this category. Delete anyway?`)) return
    }
    deleteCategory(cat)
  }

  return (
    <div className="dash-categories">
      <h1>Categories</h1>
      <form className="cat-add-form" onSubmit={handleAdd}>
        <input placeholder="New category name" value={newCat} onChange={e => setNewCat(e.target.value)} />
        <button type="submit" className="btn-primary">+ Add</button>
      </form>

      <div className="cat-list">
        {categories.map(cat => (

          <div className="cat-chip" key={cat}>
            <span>{cat}</span>
            <span className="cat-count">{items.filter(i => i.category === cat).length} items</span>
            <button onClick={() => handleDelete(cat)}>✕</button>
            
          </div>
        ))}
      </div>
    </div>
  )
}
