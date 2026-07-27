import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    if (username === 'admin' && password === 'admin123') {
      sessionStorage.setItem('dmp_admin', 'true')
      navigate('/dashboard')
    } else {
      setError('Invalid credentials. Try admin / admin123')
    }
  }

  return (
    <div className="login-page">
      <form className="login-box" onSubmit={handleLogin}>
        <h2>Admin Login</h2>
        <p className="hint">Default: admin / admin123</p>
        <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
        {error && <p className="error-text">{error}</p>}
        <button type="submit" className="btn-primary full-width">Login</button>
      </form>
    </div>
  )
}
