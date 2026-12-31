import React from 'react'
import Section1 from "./components/section1/section1.jsx";
import Section2 from "./components/section2/Section2.jsx";
const App = () => {
  const users = [
    {
      img:'https://images.unsplash.com/photo-1545184180-25d471fe75eb?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro:'',
      tag:'Satiesfied'
    },{
      img:'https://images.unsplash.com/flagged/photo-1575227057258-50cb9bffb1af?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro:'',
      tag:'UnderServed'
    },{
      img:'https://plus.unsplash.com/premium_photo-1669627111607-fd97efe8866c?q=80&w=386&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro:'',
      tag:'Underbanked'
    },
    {
      img:'https://images.unsplash.com/photo-1798535634413-fc5df21712b0?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro:'',
      tag:'UnderWear'
    }
  ]
  return (
    <div>
      <Section1 users={users} />
      <Section2 />
    </div>
  )
}

export default App
