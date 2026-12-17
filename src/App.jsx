import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Cabecalho from './Components/Cabecalho'
import Rodape from './Components/Rodape'
import logoArena from './assets/logo-arena-sol.png'

const App = () => {
  const [clientes, setClientes] = useState([])

  const adicionarCliente = (novoCliente) => {
    setClientes((clientesAnteriores) => [
      ...clientesAnteriores,
      novoCliente,
    ])
  }

  return (
    <>
      <a
        className="pular-conteudo"
        href="#conteudo"
        onClick={(evento) => {
          evento.preventDefault()
          document.getElementById('conteudo').focus()
        }}
      >
        Ir para o conteúdo
      </a>
      <Cabecalho nomeArena="Arena Sol" logo={logoArena} />
      <main id="conteudo" tabIndex={-1}>
        <Outlet
          context={{
            aoCadastrar: adicionarCliente,
            totalClientes: clientes.length,
          }}
        />
      </main>
      <Rodape nomeArena="Arena Sol" />
    </>
  )
}

export default App