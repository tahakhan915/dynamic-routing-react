import React from 'react'
import { useLocation } from 'react-router-dom'

const navbar = () => {
  const {pathname} = useLocation()
  console.log(pathname)
  return (
    <ul>
        <li>home</li>
        <li>about</li>
    </ul>
  )
}

export default navbar