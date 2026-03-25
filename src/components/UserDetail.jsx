import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'

function UserDetail() {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => res.json())
      .then(data => {
        setUser(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching user:', err)
        setLoading(false)
      })
  }, [id])

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  }

  if (loading) return <div className="loading">Loading...</div>
  if (!user) return <div className="error">User not found</div>

  return (
    <div className="user-detail">
      <header className="header">
        <h1>BuyerForeSight</h1>
        <Link to="/" className="back-link">← Back to Users</Link>
      </header>

      <div className="detail-card">
        <div className="detail-header">
          <div className="avatar">{getInitials(user.name)}</div>
          <div className="detail-header-info">
            <h2>{user.name}</h2>
            <div className="username">@{user.username}</div>
          </div>
        </div>

        <div className="detail-section">
          <h3>Contact Information</h3>
          <div className="detail-grid">
            <div className="detail-item">
              <label>Email</label>
              <span>{user.email}</span>
            </div>
            <div className="detail-item">
              <label>Phone</label>
              <span>{user.phone}</span>
            </div>
            <div className="detail-item full-width">
              <label>Website</label>
              <span>{user.website}</span>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h3>Address</h3>
          <div className="detail-grid">
            <div className="detail-item full-width">
              <label>Street</label>
              <span>{user.address.street}, {user.address.suite}</span>
            </div>
            <div className="detail-item">
              <label>City</label>
              <span>{user.address.city}</span>
            </div>
            <div className="detail-item">
              <label>Zip Code</label>
              <span>{user.address.zipcode}</span>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h3>Company</h3>
          <div className="company-badge">
            <div className="company-name">{user.company.name}</div>
            <div className="company-catchphrase">"{user.company.catchPhrase}"</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserDetail