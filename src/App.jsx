import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./home/Home";
import Cadastro from "./cadastro/Cadastro";
import Login from "./login/Login";
import Reserva from "./reserva/Reserva";
import Cardapio from "./cardapio/Cardapio";
import Pedido from "./pedido/Pedido";
import Partida from "./partida/Partida";

function App() {

    return (
       <BrowserRouter>
            <Routes>
                <Route 
                    path="/"
                    element={<Home></Home>} 
                />
                <Route 
                    path="/cadastro"
                    element={<Cadastro></Cadastro>} 
                />
                <Route 
                    path="/login"
                    element={<Login></Login>} 
                />
                <Route 
                    path="/reserva"
                    element={<Reserva></Reserva>} 
                />
                <Route 
                    path="/cardapio"
                    element={<Cardapio></Cardapio>} 
                />
                <Route 
                    path="/pedido"
                    element={<Pedido></Pedido>} 
                />
                <Route 
                    path="/partida"
                    element={<Partida></Partida>} 
                />
            </Routes>
       </BrowserRouter>
    );
}

export default App