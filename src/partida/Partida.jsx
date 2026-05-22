
import moto from "../assets/entrega-de-alimentos.png"
import "./partida.css"
function Partida() {
    return (
        <div id="partida" >
            <div id="body">
                <img src={moto} id="moto"></img>
                <h2 id="info">Seu pedido já está sendo preparado, logo estará a caminho (:</h2>
            </div>
        </div>
    );
}

export default Partida;