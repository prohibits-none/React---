import React from 'react'
import RightCardContent from './RightCardContent'
import RightCardImg from './RightCardImg'

const RightCard = (props) => {
  return (
    <div className=' z-10 shrink-0 overflow-hidden h-full w-54 rounded-4xl relative '>
      <RightCardImg img={props.img}/>
      <RightCardContent index={props.index} tag={props.tag} />
    </div>
  )
}

export default RightCard
