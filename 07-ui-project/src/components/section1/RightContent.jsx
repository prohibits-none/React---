
import 'remixicon/fonts/remixicon.css'
import RightCard from './RightCard'
const RightContent = (props) => {
  return (
    <div className=' overflow-x-auto flex flex-nowrap gap-10 p-6 h-full w-2/3' >
      {props.user.map(function(elem){
        return <RightCard img={elem.img}/>
      })}
    </div>  
  )
}

export default RightContent
