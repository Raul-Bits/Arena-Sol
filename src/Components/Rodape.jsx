import './Rodape.css'
import { Link } from 'react-router-dom'

const Rodape = (props) => {
  return (
    <footer className="rodape">
      <div className="rodape-conteudo">
        <Link to="/" className="marca-rodape">{props.nomeArena}</Link>
        <p>Esporte, areia e boas conexões.</p>
      </div>
    </footer>
  )
}

export default Rodape