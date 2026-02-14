import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddTicketForm({ tickets, setTickets }) {
  const [titre, setTitre] = useState("");
  const [ticketDay, setTicketDay] = useState("");
  const [price, setPrice] = useState("");
  const navigate=useNavigate();
  const Ajouter = (e) => {
    e.preventDefault();
    const newTicket = {
      id:tickets.length+1,
      titre,
      ticketDay,
      price,
    };
    setTickets([...tickets, newTicket]);
    setTitre("");
    setTicketDay("");
    setPrice("");
    navigate('/')
  };

  return (
    <div>
      <form onSubmit={Ajouter}>
        <label>Titre:</label>
        <input
          type="text"
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
        />
        <br></br>
        <label>Jour:</label>
        <input
          type="text"
          value={ticketDay}
          onChange={(e) => setTicketDay(e.target.value)}
        />
        <br></br>
        <label>Price:</label>
        <input
          type="text"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <br></br>
        <button>Ajouter</button>
      </form>
    </div>
  );
}
