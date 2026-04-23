



import React, { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'




const User = () => {
  const [usersDom, setUsersDom] = useState([])
  const navigate = useNavigate()


  const viewUser = (id) => {
    
    navigate(`/users/${id}`)
  }
  useEffect(() => {
    const apiData = async () => {
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
      
      

      const objFetchApiData = await response.json()
      console.log(typeof(objFetchApiData))
      setUsersDom(objFetchApiData)
      console.log(usersDom)


    }
    apiData()


  }, [])
  return (
    <>
    
    

      
      <ul>
        {
          usersDom?.map((item, index) => {
            return <li key={index}>{item.username} {' '}
              <button onClick={(e) => {
                viewUser(item.id)
              }}>view User</button>
            </li>
          })
        }
      </ul>
      
      
        
    </>
  )
}

export default User