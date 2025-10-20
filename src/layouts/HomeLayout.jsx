import React from 'react';
import { Outlet, useNavigation } from 'react-router';
import Header from '../components/Header';
import LatestNews from '../components/LatestNews';
import Navbar from '../components/Navbar';
import LeftAside from '../components/HomeLayout/LeftAside';
import RightAside from '../components/HomeLayout/RightAside';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Loading from '../components/Loading';

const HomeLayout = () => {
  const {state} = useNavigation()
  return (
    <div>
      <header className='mt-6'>
        <Header></Header>
        {import.meta.env.VITE_name}
        <section className='w-11/12 mx-auto my-3'>
          <LatestNews></LatestNews>
        </section>
        <nav>
          <Navbar></Navbar>
        </nav>
      </header>
      <main className='w-11/12 mx-auto my-4 grid grid-cols-12 gap-4'>
        <aside className='left-nav col-span-3 sticky top-0 h-fit'>
          <LeftAside></LeftAside>
        </aside>
        <section className='main col-span-6'>
         {state == "loading" ? <Loading></Loading> : <Outlet></Outlet>}
        </section>
        <aside className='right-nav col-span-3 sticky top-0 h-fit'>
          <RightAside></RightAside>
        </aside>
      </main>
      <ToastContainer></ToastContainer>
    </div>
  );
};

export default HomeLayout;