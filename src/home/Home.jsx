import fundo from "../assets/fundo.webp"

import "./home.css"

import logo from "../assets/logo-rest.png"
import { Link } from "react-router-dom";


function Home() {

    return (
        <div id="home"> 

            <div id="body">
                
                <img src={logo}  id="logo"></img>

                <input type="text" id="pesquisaHome"></input>

            
            
                <div id="principal">

                    <img src={fundo} id="fundo" />
                  
                </div>  

                <header id="cabecalho">
                    <Link to="/cadastro">Cadastrar</Link>
                    <Link to="/login"id="login">Login</Link>
                    <Link to="/reserva"id="reserva">Reservar</Link>
                    <Link to="/cardapio"id="cardapio">Cardapio</Link>
                    <Link to="/pedido"id="pedido">Pedido</Link>
                </header>
            </div>

        </div>
        
    );
}

export default Home