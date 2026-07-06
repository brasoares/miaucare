import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'

// Página Sobre: apresenta o propósito da aplicação e as tecnologias usadas.
export default function About() {
  const navigate = useNavigate()

  return (
    <section className="about">
      <h1>Sobre o MiauCare</h1>
      <p>
        O MiauCare é uma carteirinha digital de vacinação felina que reúne o
        calendário de cada gato em um só lugar. De relance, você acompanha o
        que está em dia, o que vence em breve e o que precisa de atenção,
        mantendo vacinas, reforços e vermífugos sempre organizados. Os gatos
        Aurora, Nova e Órion aparecem como dados de exemplo para ilustrar o uso.
      </p>
      <h2>Como funciona</h2>
      <p>
        A aplicação lê os dados de um arquivo JSON local, simulando a resposta
        de um servidor, e calcula o status de cada dose em tempo real com base
        na data atual. Ações importantes, como registrar uma dose aplicada,
        passam por um modal de confirmação e geram feedback visual imediato.
      </p>
      <h2>Tecnologias</h2>
      <ul>
        <li>React 18 com componentes funcionais, estados, props e hooks</li>
        <li>React Router 6 para a navegação entre páginas</li>
        <li>Vite 5 como ambiente de desenvolvimento e build</li>
        <li>CSS puro com variáveis, animações e layout responsivo</li>
      </ul>
      <p className="muted">
        Projeto desenvolvido como MVP da disciplina Desenvolvimento Front-end
        Avançado (PUC-Rio). Os dados são ilustrativos. Para orientações de
        saúde, consulte sempre um médico-veterinário.
      </p>
      <Button onClick={() => navigate('/pets')}>Conhecer os gatinhos</Button>
    </section>
  )
}
