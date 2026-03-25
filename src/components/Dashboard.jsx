import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function Dashboard() {
  const [users, setUsers] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [sortField, setSortField] = useState('name')
  const [sortDirection, setSortDirection] = useState('asc')
  const [loading, setLoading] = useState(true)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => {
        setUsers(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching users:', err)
        setLoading(false)
      })
  }, [])

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    let aVal = sortField === 'name' ? a.name : a.company.name
    let bVal = sortField === 'name' ? b.name : b.company.name
    const comparison = aVal.localeCompare(bVal)
    return sortDirection === 'asc' ? comparison : -comparison
  })

  const SortIcon = ({ field }) => {
    if (sortField !== field) return <span className="sort-icon">⇅</span>
    return <span className="sort-icon">{sortDirection === 'asc' ? '↑' : '↓'}</span>
  }

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  }

  if (loading) return <div className="loading">Loading...</div>

  return (
    <div className="dashboard">
      <header className="header">
        <h1>User Directory Dashboard</h1>
        <div className="nav-search">
          <input
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </header>

      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-label">Total Users</div>
          <div className="stat-value">{users.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Showing</div>
          <div className="stat-value">{sortedUsers.length}</div>
        </div>
      </div>

      <div className="table-container">
        <table className="user-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('name')} className="sortable">
                User <SortIcon field="name" />
              </th>
              <th>Email</th>
              <th>Phone</th>
              <th onClick={() => handleSort('company')} className="sortable">
                Company <SortIcon field="company" />
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedUsers.map(user => (
              <tr key={user.id}>
                <td>
                  <div className="user-cell">
                    <div className="user-avatar">{getInitials(user.name)}</div>
                    <div className="user-info">
                      <Link to={`/user/${user.id}`} className="user-link">
                        {user.name}
                      </Link>
                    </div>
                  </div>
                </td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>
                  <span className="company-tag">{user.company.name}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isMobile && (
        <div className="mobile-cards">
          {sortedUsers.map(user => (
            <Link to={`/user/${user.id}`} className="mobile-card" key={user.id}>
              <div className="mobile-card-header">
                <div className="user-avatar">{getInitials(user.name)}</div>
                <span className="user-link">{user.name}</span>
              </div>
              <div className="mobile-card-row">
                <label>Email</label>
                <span>{user.email}</span>
              </div>
              <div className="mobile-card-row">
                <label>Phone</label>
                <span>{user.phone}</span>
              </div>
              <span className="company-tag">{user.company.name}</span>
            </Link>
          ))}
        </div>
      )}

      {sortedUsers.length === 0 && (
        <div className="no-results">No users found matching your search</div>
      )}
    </div>
  )
}

export default Dashboard