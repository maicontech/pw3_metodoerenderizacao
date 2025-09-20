import './App.css'
import Condicional from './components/Condicional'
import Senha from './components/Senha'
import Nome from './components/Nome'
import DtNasc from './components/DtNasc'
import Cpf from './components/Cpf'


function App() {
  return (
    <div className='app'>
      <h1>Renderização de Condição</h1>
      <Condicional/>
      <Senha/>
      <Nome/>
      <DtNasc/>
      <Cpf/>
    </div>
  )
}

export default App