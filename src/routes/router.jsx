import { createBrowserRouter } from 'react-router-dom'
import App from '../App'
import PaginaInicial from '../Components/PaginaInicial'
import FormularioCadastro from '../Components/FormularioCadastro'
import PaginaClima from '../Components/PaginaClima'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <PaginaInicial />,
      },
      {
        path: 'cadastro',
        element: <FormularioCadastro />,
      },
      {
        path: 'clima',
        element: <PaginaClima />,
      },
    ],
  },
])

export default router