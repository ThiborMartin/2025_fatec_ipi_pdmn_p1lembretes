import React from 'react'

const LembreteLista = (props) => {
  return (
    <div className='card align-items-center border-0 m-0 p-0'>
      <div className='d-flex justify-content-between align-items-center w-100 border m-2 rounded-2 px-3 py-2'>

        <p className='m-0 text-center flex-grow-1'>{props.lembrete}</p>

        <button type='button' className='btn m-0 p-0 b-0' onClick={props.favoritar}>
          <i className={`m-0 ${props.isFavorito ? props.iconesFavoritar.favorito : props.iconesFavoritar.nFavorito} fa-lg text-warning`}></i>
        </button>

        <button type='button' className='btn m-0 p-0 b-0' onClick={props.remover}>
          <i className="m-0 fa-solid fa-trash fa-lg text-danger"></i>
        </button>
      </div>
    </div>
  )
}

export default LembreteLista