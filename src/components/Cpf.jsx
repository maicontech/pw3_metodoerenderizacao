import { useState } from 'react';

function Cpf() {

    const [cpf, setCpf] = useState('');
    const [userCpf, setUserCpf] = useState('')

    function enviarCpf(e) {
        e.preventDefault();
        setUserCpf(cpf)
        console.log("cpf definida: ", cpf);
    }
    function limparCpf() {
        setCpf('')
    }

    return (
        <div>
            <h2>Digite seu Cpf: </h2>
            <form>
                <input
                    type="number"
                    placeholder="Digite seu cpf:"
                    onChange={(e) => setCpf(e.target.value)}
                    value={cpf}
                />
                <button type="submit" onClick={enviarCpf}>Enviar </button>
                <button onClick={limparCpf}> limpar </button>
                {userCpf && (
                    <div>
                        <p>Cpf: {userCpf}</p>
                    </div>
                )}
            </form>
        </div>
    );
}

export default Cpf;