import "./reserva.css"
import foto from "../assets/logo-rest.png"
function Reserva() {
    return (
        <div id="reserva">

             <div id="body">
                <img src={foto} id="foto"></img>
                <form name="formulario" id="form">
                    <fieldset id ="field">
                        <div id="divDados"></div>    

                        <input type="number" required class="dados" placeholder="Pessoas"/><br/><br/>
                
                        <input type="date" required class="dados" placeholder="Data"/><br/><br/>

                        <input type="time" required class="dados" placeholder="horário"/><br/><br/>
                                        
                        <span id="erro"></span>
                    
                        <input type="submit" id="registrar"name="enviar" value="Reserva"/><br/>
                    </fieldset>

                </form>
            </div>

        </div>
    );
}

export default Reserva;