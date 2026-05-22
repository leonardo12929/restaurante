
import "./cardapio.css"
import cafeDaManha from "../assets/cafeManha.webp"
import saborParaense from "../assets/saborBelem.webp"
import lanche from "../assets/lanches.webp"
import bebidas from "../assets/bebidas.webp"
import sobreMesa from "../assets/sobremesa.webp"
import foto from "../assets/logo-rest.png"
function Cardapio() {

    function mostrarFoto(foto) {
        
        window.open(foto, "_blank");
        
    }
    return (
        <div id="cardapio">
            <div id="body">
                <img src={foto} id="foto"></img>
                <button onClick={ () => mostrarFoto(cafeDaManha)} className="botoes">Café da manhã</button>
                <button onClick={() => mostrarFoto(saborParaense)} className="botoes">Sabor Paraense</button>
                <button onClick={() => mostrarFoto(lanche)} className="botoes">Lanche</button>
                <button onClick={() => mostrarFoto(bebidas)} className="botoes">Bebidas</button>
                <button onClick={() => mostrarFoto(sobreMesa)} className="botoes">Sobremesa</button>
            </div>
        </div>
    );

}

export default Cardapio;