import React from 'react';
import { Link } from 'react-router';

const NewsDetailsCard = ({news}) => {
  
  return (
    <div className='p-4'>
      <img className='w-full h-[450px]' src={news.image_url} alt="" />
      <h2 className='text-2xl my-5 font-semibold'>{news.title}</h2>
      <p className='text-lg text-accent mb-10'>{news.details}</p>

      <Link className='btn btn-secondary' to={`/category/${news.category_id}`}>All News From This Category</Link>
    </div>
  );
};

export default NewsDetailsCard;