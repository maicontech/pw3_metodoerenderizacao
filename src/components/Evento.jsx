import Button from "./evento/Button";

function Evento(){

    function primeiroEvento(){
        console.log("Primeiro Disparo Ativado!")
    }
    function segundoEvento(){
        console.log("Segundo Disparo Ativado!")
    }

    return(
        <>
            <p>Clique para disparar um evento:</p>
            <Button event ={primeiroEvento} text="Primeiro disparo"> </Button>
            <Button event ={segundoEvento} text="Primeiro disparo"> </Button>
        </>
    )

}

export default Evento;