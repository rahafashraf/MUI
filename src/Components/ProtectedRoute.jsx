import React from 'react'
import { Navigate } from 'react-router';

function ProtectedRoute({children}) {
    const user =false;
  return (
    user ? children : <Navigate to="/login"  replace ={true}/>
  )
}

export default ProtectedRoute
