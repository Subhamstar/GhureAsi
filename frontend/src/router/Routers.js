import React from 'react'
import {Routes, Route, Navigate} from 'react-router-dom'
import Home from './../pages/Home';
import Tours from './../pages/Tours';
import TourDetails from './../pages/TourDetails';
import Login from './../pages/Login';
import Register from './../pages/Register';
import SearchResultList from './../pages/SearchResultList';
import ThankYou from "../pages/ThankYou";
import About from '../pages/About';
import CreateTrip from '../create-trip/index';
import CreateTripAi from 'create-trip/CreateTripAi';
import OAuth from '../components/Auth/OAuth';
import Payment from 'pages/Payment';
const Routers = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element = {<Navigate to='/home' />} />
        <Route path='/home' element={<Home />} />
        <Route path='/tours' element={<Tours />} />
        <Route path='/about' element={<About />} />
        <Route path='/tours/:id' element={<TourDetails />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/thank-you' element={<ThankYou />} />
        <Route path='/tours/search' element={<SearchResultList />} />
        <Route path='create-trip' element={<CreateTrip />} />
        <Route path='create-trip-ai' element={<CreateTripAi />} />
        <Route path='/google' element={<OAuth />} />
        <Route path='/payment' element={<Payment />} />
      </Routes>
    </div>
  )
}

export default Routers
