import LembreteEntrada from "./LembreteEntrada"
import LembreteLista from "./LembreteLista"

const App = () => {
  const lembretes = [
    'Preparar aula de programação',
    'Fazer feira',
    'Preparar marmitas'
  ]
  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center">
      <div className="row w-100">

        <div className="row mb-4">
          <div className="col text-center">
            
          </div>
        </div>

        <div className="row mb-4">
          <div className="col text-center border rounded-2 p-4">
            <LembreteLista lembrete={lembretes[0]}/>
            <LembreteLista lembrete={lembretes[1]}/>
            <LembreteLista lembrete={lembretes[2]}/>
          </div>
        </div>

        <div className="row">
          <LembreteEntrada/>
        </div>
      </div>
    </div>
  )
}

export default App
