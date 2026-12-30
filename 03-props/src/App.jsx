import Card from "./components/card.jsx";

const App = () => {
  return (
    <div className='parent'>
      <Card user="Harsh" message="Harsh is OP" url="https://images.unsplash.com/photo-1794284306210-e92e4255371d?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" />
      <Card user="Sarthak" message="Sarthak is OP" url="https://images.unsplash.com/photo-1682846133858-c0599bc99874?q=80&w=898&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" />
    </div>
  )
}

export default App
