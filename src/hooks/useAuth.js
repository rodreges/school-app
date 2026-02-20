import { useState } from 'react'

// Demo credentials
const USERS = [
  { email: 'directeur@ecole.ma', password: 'admin123', name: 'Dr. Amrani', role: 'Directeur', avatar: 'DA' },
  { email: 'enseignant@ecole.ma', password: 'prof123',  name: 'Mme. Alaoui', role: 'Enseignante', avatar: 'MA' },
  { email: 'comptable@ecole.ma', password: 'compta123', name: 'M. Fassi',   role: 'Comptable',  avatar: 'MF' },
]

export function useAuth() {
  const [user, setUser] = useState(() => {
    try {
      const saved = sessionStorage.getItem('school_user')
      return saved ? JSON.parse(saved) : null
    } catch { return null }
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const login = async (email, password) => {
    setLoading(true)
    setError('')
    // Simulate network delay
    await new Promise(r => setTimeout(r, 900))
    const found = USERS.find(u => u.email === email && u.password === password)
    if (found) {
      sessionStorage.setItem('school_user', JSON.stringify(found))
      setUser(found)
    } else {
      setError('Email ou mot de passe incorrect.')
    }
    setLoading(false)
  }

  const logout = () => {
    sessionStorage.removeItem('school_user')
    setUser(null)
  }

  return { user, login, logout, error, loading }
}
