import{Link}from'react-router-dom';
export default function TicketList({tickets}){
    return(
        <div>
            {tickets.map(t=>(
                <div style={{backgroundColor:"purple",width:'300px',textAlign:'center',marginLeft:'10px',paddingBottom:'9px'}}>
                    <h2>Titre:{t.titre}</h2>
                    <p>Jour:{t.ticketDay}</p>
                    <p>Price:{t.price}</p>
                    <Link to={`/ticket/${t.id}`}>voir les details</Link>
                </div>
            ))}
        </div>
    )
}



