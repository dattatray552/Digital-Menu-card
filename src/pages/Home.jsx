import { Link } from 'react-router-dom'
import { useMenu } from '../context/MenuContext.jsx'

export default function Home() {
  const { restaurant, items } = useMenu()
  const featured = items.slice(0, 4)

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-tag">Welcome to</p>
          <h1>{restaurant.name}</h1>
          <p className="hero-sub">{restaurant.tagline}</p>
          <Link to="/menu" className="btn-primary">View Digital Menu →</Link>
        </div>
      </section>

      <section className="featured">
        <h2>Today's Favourites</h2>
        <div className="featured-grid">
          {featured.map(item => (
            <div className="featured-card" key={item.id}>
              <img src={item.img} alt={item.name} />
              <div className="featured-info">
                <h4>{item.name}</h4>
                <p>₹{item.price}</p>
              </div>
            </div>
          ))}
        </div>
        <Link to="/menu" className="btn-secondary">Explore Full Menu</Link>
      </section>

      <footer className="footer">
        <p>📍 {restaurant.address}</p>
        <p>📞 {restaurant.phone}</p>
      </footer>
    </div>
  )
}
