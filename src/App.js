import logo from './logo.svg';
import './App.css';
import TicketList from './components/TicketList';
import {BrowserRouter,Routes,Route,Link} from'react-router-dom';
import AddTicketForm from './components/AddTicketForm';
import TicketDetails from './components/TicketDetails';
import { useEffect, useState } from 'react';
import axios from"axios";
function App() {

  const [tickets,setTickets]=useState([
    {id:'1',titre:'Maroc vs Argentine',ticketDay:'2030-02-15',price:'200'},
    {id:'2',titre:'Bresil vs Palestine',ticketDay:'2030-02-18',price:'150'}
  ])

  useEffect(()=>{
    axios.get("https://api.exemple.com/tickets")
    .then((res)=>{setTickets(res.data);})
    .catch((error)=>{
      console.log(error);
    });
  },[])
  
  return (
    <div>
      <BrowserRouter>
     <menu>
      <Link to={'/'} style={{backgroundColor:"purple",margin:'5px',color:'white',padding:'5px'}}>Tickets</Link>
      <Link to={'/add'} style={{backgroundColor:"purple",margin:'5px',color:'white',padding:'5px'}}>Ajouter</Link>
     </menu>
      <Routes>
        <Route path='/' element={<TicketList tickets={tickets}></TicketList>}></Route>
        <Route path='/add' element={<AddTicketForm tickets={tickets} setTickets={setTickets}></AddTicketForm>}></Route>
        <Route path='/ticket/:id' element={<TicketDetails tickets={tickets}></TicketDetails>}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
