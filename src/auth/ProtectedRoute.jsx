import React, { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { onAuthStateChanged } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { auth, db } from '../firebase' // Adjust path to your firebase config

const ProtectedRoute = ({ children, requiredRole }) => {
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState(null)
  const [userRole, setUserRole] = useState(null)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (authUser) => {
      if (authUser) {
        try {
          // Get user document from Firestore
          const userDocRef = doc(db, 'users', authUser.uid)
          const userDocSnap = await getDoc(userDocRef)
          
          if (userDocSnap.exists()) {
            const userData = userDocSnap.data()
            setUser(authUser)
            setUserRole(userData.role?.toLowerCase())
            
            // Update localStorage with current user data
            localStorage.setItem('currentUser', JSON.stringify({
              uid: authUser.uid,
              email: authUser.email,
              role: userData.role?.toLowerCase(),
              displayName: userData.displayName || userData.email,
              ...userData
            }))
          } else {
            // User document doesn't exist
            setUser(null)
            setUserRole(null)
            localStorage.removeItem('currentUser')
          }
        } catch (error) {
          console.error('Error fetching user data:', error)
          setUser(null)
          setUserRole(null)
          localStorage.removeItem('currentUser')
        }
      } else {
        setUser(null)
        setUserRole(null)
        localStorage.removeItem('currentUser')
      }
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        fontSize: '18px'
      }}>
        Loading...
      </div>
    )
  }

  // Not authenticated
  if (!user) {
    return <Navigate to="/user-selection" replace />
  }

  // Authenticated but role doesn't match
  if (requiredRole && userRole !== requiredRole.toLowerCase()) {
    return <Navigate to="/user-selection" replace />
  }

  // Authenticated and authorized
  return children
}

export default ProtectedRoute