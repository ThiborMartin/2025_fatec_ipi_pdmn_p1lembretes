import React from 'react'

class LembreteEntrada extends React.Component {
  constructor(props){
    super(props)
    this.state = {novoLembrete: ''}
    this.handleSubmit = this.handleSubmit.bind(this)
    this.onInputChange = this.onInputChange.bind(this)
  }

  handleSubmit(e){
    e.preventDefault()
    if(this.state.novoLembrete.trim() === '') return
    this.props.onAdicionarLembrete(this.state.novoLembrete)
    this.setState({novoLembrete: ''})
  }

  onInputChange(event){
    this.setState({novoLembrete: event.target.value})
  }

  render(){
    return (
      <div className='card border-0 p-0 align-items-center w-100'>
        <form onSubmit={this.handleSubmit} className='w-100'>
          <div className='mb-2'>
            <input 
              className='form-control text-center border-1 rounded-2 p-2 w-100' 
              type="text" 
              placeholder='Digite seu lembrete' 
              value={this.state.novoLembrete} 
              onChange={this.onInputChange}
            />
          </div>
          <div>
            <button type="submit" className='btn btn-success p-2 w-100'>
              Salvar
            </button>
          </div>
        </form>
      </div>
    )
  }
}

export default LembreteEntrada