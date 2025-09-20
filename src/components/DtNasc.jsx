import { useState } from 'react';

function DtNasc() {

    const [data, setData] = useState('');
    const [userData, setUserData] = useState('')



    function enviarData(e) {
        e.preventDefault();
        setUserData(data)
        console.log("Data de nascimento definida: ", data);
    }
    function limparData() {
        setData('')
    }

    return (
        <div>
            <h2>Digite sua data de nascimento: </h2>
            <form>
                <input
                    type="date"
                    placeholder="Digite sua data de nascimento:"
                    onChange={(e) => setData(e.target.value)}
                    value={data}
                />
                <button type="submit" onClick={enviarData}>Enviar </button>
                <button onClick={limparData}> limpar </button>
                {userData && (
                    <div>
                        <p>Data de nascimento: {userData}</p>
                        
                    </div>
                )}
            </form>
        </div>
    );
}

export default DtNasc;