import React from 'react'
import {Routes, Route} from 'react-router-dom'
import HomeScreen from "../screens/home-screen/home-screen"
import AboutScreen from "../screens/about-screen/about-screen"
import NotFoundScreen from "../screens/not-found/not-found"
import UsersScreen from '../screens/user/user'
import User from '../screens/users/users'
const AppRoutes = () => {
  return (
    <Routes>
        <Route path='/' element={<HomeScreen/>}/>
        <Route path="/about" element={<AboutScreen/>}/>
        
        <Route path="*" element={<NotFoundScreen/>}/>
        <Route path='/users' element={<User/>}></Route>
        
        <Route path='/users/:id' element={<User/>}></Route>
        <Route path='/user' element={<UsersScreen/>}></Route>

    </Routes>

  )
}

export default AppRoutes