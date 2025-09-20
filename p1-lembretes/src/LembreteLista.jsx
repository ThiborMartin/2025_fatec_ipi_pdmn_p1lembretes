import React from 'react'

const LembreteLista = (props) => {
  return (
    <div className='card align-items-center border-0 m-0 p-0'>
            <div className='row w-100 border m-2 rounded-2 flex-grow-1'>
                <p className='text-center pt-3'>{props.lembrete}</p>
            </div>
    </div>
  )
}

export default LembreteLista