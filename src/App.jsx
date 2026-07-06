import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Pets from './pages/Pets'
import PetDetail from './pages/PetDetail'
import About from './pages/About'
import NotFound from './pages/NotFound'

// Define o layout geral e o mapa de rotas da aplicação.
// A rota coringa "*" captura qualquer URL inexistente (página 404).
export default function App() {
  return (
    <>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pets" element={<Pets />} />
          <Route path="/pets/:id" element={<PetDetail />} />
          <Route path="/sobre" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="footer">
        <div className="container">
          <p>
            MiauCare · MVP de Desenvolvimento Front-end Avançado (PUC-Rio) ·
            Dados ilustrativos, consulte sempre um médico-veterinário.
          </p>
        </div>
      </footer>
    </>
  )
}
