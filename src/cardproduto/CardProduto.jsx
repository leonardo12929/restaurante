import "./cardProduto.css"
function CardProduto(props) {

    return (
        <div id="cardProduto">
            <div className="card" id="produto">

                <img src={props.foto}className="foto"/>

                <div className="info" >

                    <h2>{props.nome}</h2>

                    <p>{props.preco}</p>

                    <input type="number"></input>

                </div>

            </div>

        </div>
        
    );

}

export default CardProduto;