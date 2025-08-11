import React from 'react';
import Nav from './nav';
import img1 from '../115716ff2673a42650ae.jpg';
import Clock from './clock';
import '../index.css';
import '../App.css';
const Home = () => {
  return (
    <>     
     <div className='image'>
    <div>
    <img src={img1} alt="background" className="w-full object-cover h-full fixed" />
    </div>
    <div className=" relative pb-20">
      <div className="logo md:flex  p-6 justify-between gap-4 items-center container mx-auto md:mb-20 mb-10">
        <div className="left">
          <h1 className='text-4xl font-bold text-white '>Timer App</h1>
        </div>
        <div className="right">
          <h2 className='text-xl font-bold text-white'>"Make every second count"</h2>
        </div>
      </div>
      <Clock/>
      <Nav />
    </div>
    
    </div>
      
    </>
  );
};

export default Home;
