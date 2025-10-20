import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import RightAside from '../components/HomeLayout/RightAside';
import NewsDetailsCard from '../components/NewsDetailsCard';
import { useLoaderData, useParams } from 'react-router';

const NewsDetails = () => {
  const [news, setNews] = useState([])
  const {id} = useParams()
  const newsData = useLoaderData()

  useEffect(()=> {
    const newsDetails = newsData.find(singleNews => singleNews.id === id)
    setNews(newsDetails)
  },[id, newsData])


  return (
    <div>
      <header className='mt-6'>
        <Header></Header>
      </header>
      <main className='w-11/12 mx-auto my-8 grid grid-cols-12 gap-6'>
        <section className='col-span-9'>
          <h2 className='font-bold text-accent mb-4'>News Details</h2>
            <NewsDetailsCard news={news}></NewsDetailsCard>
        </section>
        <aside className='right-nav col-span-3 sticky top-0 h-fit'>
          <RightAside></RightAside>
        </aside>
      </main>
    </div>
  );
};

export default NewsDetails;