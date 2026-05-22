import "./pedido.css"
import fundo from "../assets/fundoDel.png"
import relogio from "../assets/relogio.png"
import CardProduto from "../cardproduto/CardProduto";
import coxinha from "../assets/coxinha.jpeg"
import vatapa from "../assets/vatapa.webp"
import frango from "../assets/frango.jpg"
import manicoba from "../assets/manicoba.jpg"
import bolinho from "../assets/bolinho.jpg"
import local from "../assets/pin-de-localizacao.png"
import { Link } from "react-router-dom";

function Pedido() {
    return (

        <div id="pedido">

            <div id="body">

                <h3 id="endereco">Endereço: TV.primeira Qd 19</h3>
                
                <Link to="/partida" id="partida">Encerrar pedido</Link>
                <img src={local} id="local"></img>
                <img src={fundo} id="fundo"></img>
                <div id="relogio">
                    <img src={relogio}></img>
                    <img src={relogio}></img>
                </div>
               

                <div id="info1">
                    <h3>Horário de atendimento: 12:00 ás 22:00 </h3>
                    <h3>Tempo de entrega: 30min</h3>

                </div>

                <div id="produtos">
                    <CardProduto
                        foto={coxinha}
                        nome="Coxinha de frango"
                        preco="R$ 5,90"
                        id="produto"
                    />
                    <CardProduto
                        foto={vatapa}
                        nome="Vatapá de camarão"
                        preco="R$ 10,00"
                        id="produto"
                    />
                    <CardProduto
                        foto={frango}
                        nome="Frango assado de forno"
                        preco="R$ 24,00"
                        id="produto"
                    />
                    <CardProduto
                        foto={manicoba}
                        nome="Maniçoba"
                        preco="R$ 10,00"
                        id="produto"
                    />
                    <CardProduto
                        foto={bolinho}
                        nome="Bolinho de Bacalhau"
                        preco="R$ 14,00"
                        id="produto"
                    />

                </div>
                
            </div>

        </div>

    );

}

export default Pedido;