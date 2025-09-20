import { useState } from 'react';

function Nome() {

    const [nome, setNome] = useState('');
    const [userNome, setUserNome] = useState('')



    function enviarNome(e) {
        e.preventDefault();
        setUserNome(nome)
        console.log("Nome definido: ", nome);
    }
    function limparNome() {
        setNome('')
    }

    return (
        <div>
            <h2>Digite seu Nome e sobrenome: </h2>
            <form>
                <input
                    type="text"
                    placeholder="Digite seu nome:"
                    onChange={(e) => setNome(e.target.value)}
                    value={nome}
                />
                <button type="submit" onClick={enviarNome}>Enviar </button>
                <button onClick={limparNome}> limpar </button>
                {userNome && (
                    <div>
                        <p>Nome: {userNome}</p>
                        
                    </div>
                )}
            </form>
        </div>
    );
}

export default Nome;