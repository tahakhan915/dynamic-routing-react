import React from 'react'
import {Routes, Route} from 'react-router-dom'
import HomeScreen from "../screens/home-screen/home-screen"
import AboutScreen from "../screens/about-screen/about-screen"
import NotFoundScreen from "../screens/not-found/not-found"



const AppRoutes = () => {
  return (
    <Routes>
        <Route path='/' element={<HomeScreen/>}/>
        <Route path="/about" element={<AboutScreen/>}/>
        <Route path="*" element={<NotFoundScreen/>}/>

    </Routes>

  )
}

export default AppRoutes