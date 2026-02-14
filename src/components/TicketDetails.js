import{Link,useParams}from'react-router-dom';
export default function TicketDetails({tickets}){
    const {id}=useParams();
    const ticket = tickets.find((t) => t.id.toString() === id.toString());
    if(!ticket){
        return<h2>ticket non trouvee</h2>
    }
    return(
        <div style={{backgroundColor:"purple",width:'300px',textAlign:'center',marginLeft:'10px',paddingBottom:'9px'}}>
            <h2>Titre:{ticket.titre}</h2>
                    <p>Jour:{ticket.ticketDay}</p>
                    <p>Price:{ticket.price}</p>
                    <Link to={'/'}>Retour</Link>
        </div>
    )
}