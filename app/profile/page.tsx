import React from 'react'
import { auth, currentUser } from '@clerk/nextjs/server'
import { log } from 'console';

async function Profile() {
    // Use `auth()` to access `isAuthenticated` - if false, the user is not signed in
  const { isAuthenticated } = await auth()
  console.log('isAuthenticated', isAuthenticated);
  

  // Protect the route by checking if the user is signed in
  if (!isAuthenticated) {
    return <div>Sign in to view this page</div>
  }

  // Get the Backend User object when you need access to the user's information
  const user = await currentUser()
  console.log('user', user);

  return (
    <div>
        <div>Welcome, {user?.firstName}!</div>
    </div>
  )
}

export default Profile