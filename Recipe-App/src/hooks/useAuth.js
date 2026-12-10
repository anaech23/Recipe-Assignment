import { useState } from 'react'

export function useAuth() {
  const [token, setToken] = useState(localStorage.getItem('token') || '')
  const [isLoginView, setIsLoginView] = useState(true)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleAuth = async (e) => {
    e.preventDefault()
    const endpoint = isLoginView ? '/api/v1/auth/login' : '/api/v1/auth/signup'
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Authentication failed')

      if (isLoginView) {
        localStorage.setItem('token', data.token)
        setToken(data.token)
        alert('Logged in successfully!')
      } else {
        alert('Signup successful! Please log in.')
        setIsLoginView(true)
      }
      setUsername('')
      setPassword('')
    } catch (err) {
      alert(err.message)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    setToken('')
  }

  return {
    token,
    setToken,
    isLoginView,
    setIsLoginView,
    username,
    setUsername,
    password,
    setPassword,
    handleAuth,
    handleLogout,
  }
}
