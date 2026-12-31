import 'remixicon/fonts/remixicon.css'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div id="right" className='overflow-x-auto flex flex-nowrap gap-10 p-6 h-full w-2/3'>
      {props.users.map(function(elem, index) {
        return (
          <RightCard
            index={index}
            img={elem.img}
            tag={elem.tag}
          />
        )
      })}
    </div>
  )
}

export default RightContent