import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='z-10 h-full w-full absolute top-0 left-0 p-6 flex flex-col justify-between'>
      <h2 className='bg-white text-xl font-bold rounded-full h-10 w-10 flex justify-center items-center'>
        {props.index+1}
      </h2>

      <div>
        <p className='text-sm leading-5 text-gray-400 mb-7 font-bold'>
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>

        <div className='flex justify-between'>
          <button className='bg-blue-600 text-white font-medium px-5 py-1 rounded-full'>
            {props.tag}
          </button>

          <button className='bg-blue-600 text-white font-medium px-3 py-1 rounded-full'>
            <i className='ri-arrow-right-line'></i>
          </button>
        </div>
      </div>
    </div>
  )
}

export default RightCardContent