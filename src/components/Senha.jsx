import { useState } from 'react';

function Senha() {

  const [senha, setSenha] = useState('');
  const [userSenha, setUserSenha] = useState('')

  

  function enviarSenha(e) {
    e.preventDefault();
     setUserSenha(senha)
    console.log("Senha definida: ", senha);
  }
  function limparSenha(){
    setSenha('')
  }

  return (
    <div>
      <h2>Crie sua senha: </h2>
      <form>
        <input 
          type="password" 
          placeholder="Digite sua senha:" 
          onChange={(e) => setSenha(e.target.value)} 
          value={senha}
        />
        <button type="submit" onClick={enviarSenha}>Enviar </button>
        <button onClick={limparSenha}> limpar </button>
        {userSenha && (
            <div>
                <p>Sua senha é: {userSenha}</p>
                
            </div>
        )}
      </form>
    </div>
  );
}

export default Senha;