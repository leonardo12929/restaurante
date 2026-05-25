
import { Link, useNavigate } from "react-router-dom";
import foto from "../assets/logo-rest.png"

import "./login.css"

class LogarUsuario {
    constructor(email, senha) {
        this.email = email;
        this.senha = senha;
    }
}

function Login() {


    const navigate = useNavigate();

     async function fazerLogin(e) {
        e.preventDefault();

        const email = e.target.email.value;
        const senha = e.target.senha.value;

        const usuario = new LogarUsuario(email, senha);

        try {

            const resp = await fetch(
                "https://servidor-usuario.up.railway.app/contausuario/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(usuario)
                }
            );

            if (!resp.ok) {

                alert("Verifique seu email e senha");

                return;

            }

            navigate("/");

            } catch (erro) {

                console.log(erro);

                alert("Erro ao conectar com servidor");

            }

        
    }


    return (
        <div id="login">

            <div id="body">
                <img src={foto} id="foto"></img>
                
                <form name="formulario" id="form" onSubmit={fazerLogin}>
                    <fieldset id ="field">
                        <div id="divDados"></div>    

                        <input type="email" name="email" required className="dados" placeholder="Email"/><br/><br/>
                
                        <input type="password" name="senha" required className="dados" placeholder="Senha"/><br/><br/>
                                                            
                        <input type="submit" id="registrar"name="enviar" value="ENTRAR"/><br/>
                        <Link to="../cadastro"> Não tem conta? Cadastrar-se</Link>
                    </fieldset>

                </form>
            
            </div>
           
        </div>
    );
}
    
export default Login;