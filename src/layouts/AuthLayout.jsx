import React from 'react';
import Navbar from '../components/Navbar';
import { Outlet } from 'react-router';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AuthLayout = () => {
  return (
    <div className='bg-base-200 min-h-screen'>
      <header className='py-6 w-11/12 mx-auto'>
        <Navbar></Navbar>
      </header>
      <main className='w-11/12 mx-auto py-5'>
        <Outlet></Outlet>
      </main>
      <ToastContainer></ToastContainer>
    </div>
  );
};

export default AuthLayout;