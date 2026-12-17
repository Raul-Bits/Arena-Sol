import './PaginaClima.css'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

const URL_API =
  'https://api.open-meteo.com/v1/forecast?latitude=-5.249&longitude=-38.128&current=temperature_2m,wind_speed_10m&timezone=America%2FFortaleza'

const gerarRecomendacao = (temperatura, vento) => {
  if (vento >= 25) {
    return {
      titulo: 'Atenção ao vento forte',
      texto:
        'Os ventos estão acima de 25 km/h. O saque e o controle da bola no beach tennis e no vôlei exigem mais cuidado.',
      tipo: 'alerta',
    }
  }

  if (temperatura >= 33) {
    return {
      titulo: 'Calor intenso na quadra',
      texto:
        'Temperatura elevada no momento. Capriche na hidratação e dê preferência aos horários do fim da tarde.',
      tipo: 'alerta',
    }
  }

  return {
    titulo: 'Condições ideais para jogar!',
    texto:
      'Clima agradável e vento tranquilo na areia. Ótimo momento para reunir a dupla e aproveitar as quadras.',
    tipo: 'ideal',
  }
}

const PaginaClima = () => {
  const [clima, setClima] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  const buscarClima = async () => {
    setCarregando(true)
    setErro('')

    try {
      const resposta = await axios.get(URL_API)
      setClima(resposta.data.current)
    } catch {
      setErro('Não foi possível carregar a previsão do tempo agora. Tente novamente.')
    } finally {
      setCarregando(false)
    }
  }

  useEffect(() => {
    buscarClima()
  }, [])

  const recomendacao = clima
    ? gerarRecomendacao(clima.temperature_2m, clima.wind_speed_10m)
    : null

  return (
    <section className="area-clima container" aria-labelledby="titulo-clima">
      <div className="clima-cabecalho">
        <p className="sobretitulo">Condições em tempo real · Tabuleiro do Norte</p>
        <h1 id="titulo-clima">Como está o clima na arena?</h1>
        <p className="descricao">
          Confira a temperatura e o vento antes de marcar seu jogo ao ar livre.
        </p>
      </div>

      {carregando && (
        <p className="clima-estado" role="status">
          Carregando condições climáticas...
        </p>
      )}

      {erro !== '' && (
        <div className="clima-erro" role="alert">
          <p>{erro}</p>
          <button className="botao" type="button" onClick={buscarClima}>
            Tentar novamente
          </button>
        </div>
      )}

      {!carregando && erro === '' && clima && (
        <div className="clima-conteudo">
          <div className="grade-clima">
            <article className="card-clima">
              <span className="rotulo-clima">Temperatura atual</span>
              <strong className="valor-clima">{clima.temperature_2m} °C</strong>
            </article>

            <article className="card-clima">
              <span className="rotulo-clima">Velocidade do vento</span>
              <strong className="valor-clima">{clima.wind_speed_10m} km/h</strong>
            </article>
          </div>

          <article className={`recomendacao-clima ${recomendacao.tipo}`}>
            <h2>{recomendacao.titulo}</h2>
            <p>{recomendacao.texto}</p>
          </article>

          <div className="clima-acoes">
            <button className="botao" type="button" onClick={buscarClima}>
              Atualizar previsão
            </button>
            <Link className="botao botao-amarelo" to="/cadastro">
              Quero jogar na arena <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      )}
    </section>
  )
}

export default PaginaClima