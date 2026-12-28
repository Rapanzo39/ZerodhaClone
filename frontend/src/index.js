import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter, Routes , Route} from 'react-router-dom';
import './index.css';

// Importing components for different pages
import HomePage from './landing_page/home/HomePage';
import Signup from './landing_page/signup/Signup';
import Login from './landing_page/Login/Login';
import AboutPage from './landing_page/about/AboutPage';
import ProductPage from './landing_page/products/ProductPage';
import PricingPage from './landing_page/pricing/PricingPage';
import SupportPage from './landing_page/support/SupportPage';
import PageNotFound from './landing_page/PageNotFound';


import Navbar from "././Navbar";
import Footer from "././Footer";
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(

 <BrowserRouter>
  <Navbar />

 <Routes>
  <Route path="/" element={<HomePage/>} />
  <Route path="/login" element={<Login />} />
  <Route path="/signup" element={<Signup/>} />
  <Route path="/about" element={<AboutPage/>} />
  <Route path="/product" element={<ProductPage/>} />
  <Route path="/pricing" element={<PricingPage/>} />
  <Route path="/support" element={<SupportPage/>} />
  <Route path="/*" element={<PageNotFound/>} />

 </Routes>
 <Footer />
 </BrowserRouter>
);
