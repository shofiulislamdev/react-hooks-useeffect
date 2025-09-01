import React from 'react'

const Shofiul = (props) => {
  const { userId, id, title, } = props.items
  return (

    <div className='bg'>
      <h1>userId: {userId}</h1>
      <h1>id: {id}</h1>
      <h1>title: {title}</h1>
    </div>


  )
}

export default Shofiul