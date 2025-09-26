import React from 'react'
import LembreteEntrada from "./LembreteEntrada"
import LembreteLista from "./LembreteLista"

class App extends React.Component {
  constructor(props) {
    super(props)
    this.state = {lembretes: []}

    this.adicionarLembrete = this.adicionarLembrete.bind(this)
    this.remover = this.remover.bind(this)
  }

  adicionarLembrete(novoLembrete){
    if(novoLembrete.trim() !== ''){
      const lembretes = this.state.lembretes.slice()
      lembretes.push({texto: novoLembrete})
      this.setState({lembretes})
    }
  }

  remover(index){
    const lembretes = this.state .lembretes.filter((_, i) => i !== index)
    this.setState({lembretes})
    alert('Lembrete Removido')
  }

  render() {
    const lembretes = this.state.lembretes

    return(
      <div className="container vh-100 d-flex justify-content-center align-items-center">
      <div className="row w-100">

        <div className="row mb-4">
          <div className="col text-center">
            
          </div>
        </div>

        <div className="row mb-4">
          <div className="col text-center border rounded-2 p-4">
            {lembretes.map((lembrete, index) => (
              <LembreteLista
                key={index}
                lembrete={lembrete.texto}
                remover={() => this.remover(index)}
              />
            ))}
          </div>
        </div>

        <div className="row">
          <LembreteEntrada onAdicionarLembrete={this.adicionarLembrete}/>
        </div>
      </div>
    </div>
    )
  }
}

export default App
