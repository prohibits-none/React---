import React from 'react'

const card = (props) => {
  return (
        
      <div className="card">
        <img src={props.url} alt="" />
        <h1>{props.user}</h1> 
        <p>{props.message}</p>
        <button>view Profile</button> 
      </div>
  )
}

export default card
