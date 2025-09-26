import React from 'react'
import LembreteEntrada from "./LembreteEntrada"
import LembreteLista from "./LembreteLista"

class App extends React.Component {
  constructor(props) {
    super(props)
    this.state = {lembretes: [], mostrarApenasFavoritos: false}

    this.adicionarLembrete = this.adicionarLembrete.bind(this)
    this.remover = this.remover.bind(this)
    this.favoritar = this.favoritar.bind(this)
    this.alternarFiltroFavoritos = this.alternarFiltroFavoritos.bind(this)
  }

  iconesFavoritar = {
    favorito: 'fa-solid fa-star',
    nFavorito: 'fa-regular fa-star'
  }

  adicionarLembrete(novoLembrete){
    if(novoLembrete.trim() !== ''){
      const lembretes = this.state.lembretes.slice()
      lembretes.push({texto: novoLembrete, favorito: false})
      this.setState({lembretes})
    }
  }

  remover(index){
    const lembretes = this.state .lembretes.filter((_, i) => i !== index)
    this.setState({lembretes})
    alert('Lembrete Removido')
  }

  favoritar(index){
    const lembretes = this.state.lembretes.map((lembrete, i) =>{
      if(i === index){
        return {...lembrete, favorito: !lembrete.favorito}
      }
      return lembrete
    })
    this.setState({lembretes})
  }

  alternarFiltroFavoritos(){
    this.setState({mostrarApenasFavoritos: !this.state.mostrarApenasFavoritos})
  }

  render() {
    const lembretesFiltrados = this.state.mostrarApenasFavoritos ? this.state.lembretes.filter(l => l.favorito) : this.state.lembretes

    return(
      <div className="container vh-100 d-flex justify-content-center align-items-center">
      <div className="row w-100">

        <div className="row mb-4 m-0">
          <div className="col text-end">
            <button className={`btn ${this.state.mostrarApenasFavoritos ? 'btn-success' : 'btn-warning'}`} onClick={this.alternarFiltroFavoritos}>
              {this.state.mostrarApenasFavoritos ? 'Mostrar Todos' : 'Filtrar Favoritos'}
            </button>
          </div>
        </div>

        <div className="row mb-4">
          <div className="col text-center border rounded-2 p-4">
            {lembretesFiltrados.map((lembrete, index) => (
              <LembreteLista
                key={index}
                lembrete={lembrete.texto}
                remover={() => this.remover(index)}
                favoritar={() => this.favoritar(index)}
                iconesFavoritar={this.iconesFavoritar}
                isFavorito={lembrete.favorito}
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
