// src/pages/Home.jsx
import React from 'react';
import Navbar from '../components/Navbar';
import Reataurant from '../components/Reataurant';
import Offer from '../components/Offer';
import Category from '../components/Category';
import PopularItem from '../components/PopularItem';
import Footer from '../components/Footer';
const Home = () => {
  return (
    <>
 
      <Reataurant />
     
      <PopularItem/>
      <Offer/>
      <Footer/>
    </>
  );
};

export default Home;
