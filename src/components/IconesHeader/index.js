import './Icone.css'
import perfil from '../../image/perfil.svg'
import sacola from '../../image/sacola.svg'

const icones =[perfil, sacola]


function IconesHeader(){
  return( 
<ul className='icones'>
  {icones.map((icone, index) => (
    <li key={index}>
      <img src={icone} alt="icone" className="icone" />
    </li>
  ))}
</ul>
) }

export default IconesHeader