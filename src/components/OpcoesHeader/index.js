import './Opcoes.css'

const textOpcoes = ['CATEGORIAS' , 'ESTANTE' , 'FAVORITOS']

function OpcoesHeader(){
    return(
        <ul className='opcoes'>
          {textOpcoes.map((texto) => (
            <li className='escolha'><p>{texto}</p></li>
          ))}
      </ul>
    )
}

export default OpcoesHeader