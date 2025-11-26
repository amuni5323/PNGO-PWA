import React, { useState } from 'react';
import Header from '../component/layout/Header';
import Footer from '../component/layout/Footer';
import { useNavigate } from 'react-router-dom';
import images from '../assets/images/images.jpg';
import { FaGlobe } from 'react-icons/fa';
import '../App.css';


const Home = () => {
  const navigate = useNavigate();
  // const [language, setLanguage] = useState('en'); // default English

  const handleCreateAccount = () => {
    navigate('/auth/login');
    navigate("/data-officer-register");
  };

  // Function to toggle language globally using Google Translate
  // const toggleLanguage = () => {
  //   const newLang = language === 'en' ? 'ar' : 'en';
  //   setLanguage(newLang);

  //   // Retry interval until the hidden select exists
  //   const interval = setInterval(() => {
  //     const select = document.querySelector('select.goog-te-combo');
  //     if (select) {
  //       select.value = newLang;
  //       select.dispatchEvent(new Event('change'));
  //       clearInterval(interval);
  //     }
  //   }, 500);
  // };

  return (
    <div className="d-flex flex-column min-vh-100 position-relative bg-light">
      {/* Language Toggle Button */}
     {/* <button
  onClick={toggleLanguage}
  className="btn btn-secondary position-absolute"
  style={{ top: '125px', left: '20px', zIndex: 1000 }}
>
  Switch Language
</button> */}


      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-grow-1 d-flex flex-column align-items-center justify-content-center text-center p-4 bg-light" >
        <h1 className="mb-3 display-4 fw-bold">
          Welcome to the Palestinian NGO Network
        </h1>

        <img
          src={images}
          alt="LES ASS"
          className="img-fluid rounded shadow mb-4"
          style={{ maxWidth: '600px', width: '100%' }}
        />

     <button
        onClick={handleCreateAccount}
        className="btn btn-secondary btn-lg mt-3"
      >
        Create Account
      </button>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
