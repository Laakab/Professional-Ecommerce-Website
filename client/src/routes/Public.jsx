import React from 'react';
import { Route, Navigate } from 'react-router-dom';

import Home from '../components/layout/Home.jsx';
import LandingPage from '../components/layout/LandingPage.jsx';
import Login from '../components/layout/Login.jsx';
import Signup from '../components/layout/Signup.jsx';
import About from '../pages/Public/About.jsx';
import Contact from '../pages/Public/Contact.jsx';
import PublicStore from '../pages/PublicStore/PublicStore.jsx';
import Stores from '../pages/Stores/Stores.jsx';
import Event from '../pages/Public/Event.jsx';
import Offer from '../pages/Public/Offer.jsx';
import Ads from '../pages/Public/Ads.jsx';
import Banner from '../pages/Public/Banner.jsx';

const PublicRoutes = () => {
    const user = JSON.parse(localStorage.getItem('user'));

    return (
        <>
            <Route path="/" element={user ? <LandingPage /> : <Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Signup />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/store/:storeId" element={<PublicStore />} />
            <Route path="/stores" element={<Stores />} />
            <Route path="/events" element={<Event />} />
            <Route path="/offers" element={<Offer />} />
            <Route path="/ads" element={<Ads />} />
            <Route path="/banners" element={<Banner />} />
            <Route path="*" element={<Navigate to="/" />} />
        </>
    );
};

export default PublicRoutes;
