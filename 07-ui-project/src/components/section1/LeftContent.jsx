import React from 'react'
import Herotxt from './herotxt'
import Arrow from './Arrow'

const LeftContent = () => {
  return (
    <div className='h-full w-1/3 flex flex-col justify-between '>
        <Herotxt />
        <div className='text-8xl'>
          <Arrow />
        </div>
    </div>
  )
}

export default LeftContent
