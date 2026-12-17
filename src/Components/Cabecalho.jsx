import './Cabecalho.css'
import { Link } from 'react-router-dom'

const Cabecalho = (props) => {
  return (
    <header className="cabecalho">
      <div className="container cabecalho-conteudo">
        <Link className="marca" to="/" aria-label={`${props.nomeArena} — início`}>
          <img className="logo" src={props.logo} alt={props.nomeArena} />
        </Link>
        <nav className="navegacao" aria-label="Navegação principal">
          <Link className="link-nav" to="/">Início</Link>
          <Link className="link-nav" to="/clima">Clima</Link>
          <Link className="botao botao-amarelo" to="/cadastro">
            <span className="texto-desktop">Cadastre-se</span>
            <span className="texto-celular">Cadastro</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Cabecalho