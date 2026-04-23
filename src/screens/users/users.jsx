import React, { useState } from 'react'
import { useParams } from 'react-router-dom'

const Users = () => {
  const {id} = useParams()
  


  return (
    <div>{`users ${id}`}</div>
  )
}

export default Users