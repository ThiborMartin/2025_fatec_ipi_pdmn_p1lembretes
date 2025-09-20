import React from 'react'

const LembreteEntrada = (props) => {
  return (
    <div className='card border-0 p-0 align-items-center'>
      <div className='row w-100 mb-2'>
        <input className='text-center border-1 rounded-2 p-2' type="text" placeholder='Digite seu lembrete'/>
      </div>

      <div className='row w-100'>
        <button type="button" className='btn btn-primary p-2'>
          Salvar
        </button>
      </div>
    </div>
  )
}

export default LembreteEntrada