import { Routes, Route } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import UserDetail from './components/UserDetail'

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/user/:id" element={<UserDetail />} />
      </Routes>
    </div>
  )
}

export default App
