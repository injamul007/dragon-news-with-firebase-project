import React, { useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import app from '../firebase/firebase.config';
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth';

const auth = getAuth(app);

const AuthProvider = ({children}) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const createUser = (email, password) => {
    setLoading(true)
    return createUserWithEmailAndPassword(auth, email, password)
  }

  const loginUser = (email, password) => {
    setLoading(true)
    return signInWithEmailAndPassword(auth, email, password)
  }

  const updateUser = (updatedData) => {
    return updateProfile(auth.currentUser, updatedData)
  }

  
  useEffect(()=> {
    const unsubscribe = onAuthStateChanged(auth, (currentUser)=> {
      setUser(currentUser)
      setLoading(false)
    });
    return ()=> {
      unsubscribe();
    }
  },[])


  const logOut = ()=> {
    return signOut(auth)
  }


    const authData = {
      user,
      setUser,
      createUser,
      updateUser,
      loginUser,
      logOut,
      loading,
      setLoading,
    }

  return <AuthContext value={authData}>{children}</AuthContext>
};

export default AuthProvider;