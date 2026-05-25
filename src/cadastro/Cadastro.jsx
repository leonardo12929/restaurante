import "./Cadastro.css" 
import foto from "../assets/logo-rest.png"

import { useNavigate } from "react-router-dom";

class CadastrarUsuario {
    constructor(nomeUsuario, email, senha) {
      this.nomeUsuario = nomeUsuario;
      this.email = email;
      this.senha = senha;
    }

  }

function Cadastro() {


  const navigate = useNavigate();
  
 async function fazerCadastro(e) {

      e.preventDefault();


      const nomeUsuario = e.target.nomeUsuario.value;
      const email = e.target.email.value;
      const senha = e.target.senha.value;

      const cadastrarUsuario = new CadastrarUsuario(nomeUsuario,email,senha);
    try {
       const resp = await fetch("https://servidor-usuario.up.railway.app/contausuario/cadastrar", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(cadastrarUsuario)
      });

      if(!resp.ok) {
        alert("Verifique seu email e senha");
        return;
      }

      alert("Cadastro realizado com sucesso");

      navigate("/");

    } catch(erro) {

      console.log(erro);
      alert("Erro ao conectar com servidor");
      
    }
   
    
  
};
    
    



  return (

    <div id="cadastro">

      <div id="body">

        <img src={foto} id="foto"></img>

        <form name="formulario" onSubmit={fazerCadastro} >
  
        <fieldset id ="field" >

            <div id="divDados">
                <input type="text" id="nome" name="nomeUsuario" className="dados"placeholder="Nome" /><br /><br />
                
                <input type="email" id="email" name="email" className="dados" placeholder="Email" /><br /><br />
            
                <input type="password" id="senha" name="senha" className="dados" placeholder="Senha" /><br /><br />

                <input type="checkbox" id="checkbox" /> <span id="span1" />Eu concordo com os termos<span /><br /><br />
                
                
                <input type="submit" id="registrar"name="enviar" value="REGISTRAR" />
            </div>

        </fieldset>

      </form>
        
      </div>
      
    </div>
    

  
  );  

  
  
}

export default Cadastro