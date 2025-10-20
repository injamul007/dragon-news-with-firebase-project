import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import userImg from "../assets/user.png"
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Navbar = () => {
  const {user, logOut} = use(AuthContext)

  const handleLogout = ()=> {
    logOut()
    .then(()=> {
      // console.log('LogOut successfully')
      toast.success('LogOut Successfully')
    })
    .catch(error => {
      console.log(error.message)
    })
  }

  return (
    <div className='w-11/12 mx-auto'>
      <div className='flex items-center justify-between'>
      <div className={`${user ? 'mr-1': 'mr-[180px]'}`}>{user && user.email}</div>
      <div className='nav flex gap-5 text-accent'>
        <NavLink to={'/home'}>Home</NavLink>
        <NavLink to={'/about'}>About</NavLink>
        <NavLink to={'/career'}>Career</NavLink>
      </div>
      <div className='login_btn flex items-center gap-4'>
        <img className='w-10 h-10 rounded-full' src={`${user ? user.photoURL : userImg}`} alt="" />
        {
          user ? <button onClick={handleLogout} className='btn btn-primary'>LogOut</button> : <Link to={'/auth/login'} className='btn btn-primary px-7'>Login</Link>
        }
      </div>
    </div>
    </div>
  );
};

export default Navbar;