# MiauCare — Carteirinha de Vacinação Felina 🐱

MVP desenvolvido para a disciplina **Desenvolvimento Front-end Avançado** da Pós-graduação em Desenvolvimento Full Stack da PUC-Rio.

## 📌 Sobre o projeto

O MiauCare é uma carteirinha digital de vacinação felina que reúne o calendário de cada gato em um só lugar. De relance, você acompanha o que está em dia, o que vence em breve e o que precisa de atenção, mantendo vacinas, reforços e vermífugos sempre organizados. Os gatos **Aurora**, **Nova** e **Órion** aparecem como dados de exemplo para ilustrar o uso.

O status de cada dose é calculado em tempo real a partir da data atual. Uma dose já registrada aparece como **Em dia**; ainda pendente e com a data no passado, como **Atrasada**; com data nos próximos 10 dias, como **Vence em breve**; e mais adiante, como **Agendada**.

## ✨ Funcionalidades

- Painel inicial com resumo geral (doses em dia, vencendo em breve e atrasadas) e lista das próximas doses de todos os pets
- Listagem de pets com **busca por nome ou pelagem** e mensagem condicional quando nenhum resultado é encontrado
- Carteirinha individual com timeline de vacinas e vermífugos, ordenada por data
- Registro de dose aplicada com **modal de confirmação** e **alerta de sucesso**
- Tooltips explicando cada vacina e cada indicador do painel
- Indicadores de carregamento durante as requisições simuladas
- Página 404 personalizada que mostra a URL digitada
- Layout responsivo para desktop, tablet e celular

## 🖥️ Páginas e rotas

- `/` Home: painel com resumo, cards dos pets e próximas doses
- `/pets` Meus Pets: busca e listagem dos gatinhos
- `/pets/:id` Carteirinha: detalhe do pet e timeline de doses (usa `useParams`)
- `/sobre` Sobre: propósito do projeto e tecnologias
- `*` Página 404 para qualquer rota inexistente (usa `useLocation`)

## ⚙️ Hooks utilizados

- `useState` e `useEffect` para estado e carregamento de dados em todas as páginas
- `useNavigate` para navegação programática (cards, botões de ação e página 404)
- `useParams` para capturar o id do pet na rota `/pets/:id`
- `useLocation` para destacar o link ativo no menu e exibir o caminho digitado na página 404

## 🧩 Componentes reutilizáveis

- **Header**: cabeçalho com navegação, presente em todas as páginas
- **Button**: botão com variações de estilo, tamanhos e animações, usado em todas as páginas
- **PetCard**: card de pet, usado na Home e em Meus Pets
- **StatusBadge**: selo de status da dose, usado na Home, nos cards e na carteirinha
- **DoseItem**: linha da timeline de doses da carteirinha
- **SearchBar**: campo de busca controlado da página Meus Pets
- **Spinner**: indicador de carregamento, usado em todas as páginas com dados
- **Alert**: alerta de feedback (sucesso e erro) com fechamento automático
- **Tooltip**: dica contextual, usada na Home e na carteirinha
- **Modal**: confirmação de ações críticas, como registrar uma dose
- **EmptyState**: mensagem condicional para busca sem resultado e pet não encontrado

## 🔌 Simulação de requisições

Conforme a especificação do MVP, a aplicação não usa um backend real. O módulo `src/services/api.js` lê o arquivo `src/data/pets.json` e devolve os dados em uma `Promise` com um pequeno atraso, simulando a resposta de um servidor. Esse atraso permite demonstrar os indicadores de carregamento de forma realista.

## 🚀 Como executar localmente

Pré-requisito: **Node.js 18 ou superior** instalado.

1. Clone o repositório:

```bash
git clone https://github.com/brasoares/miaucare.git
```

2. Entre na pasta do projeto:

```bash
cd miaucare
```

3. Instale as dependências:

```bash
npm install
```

4. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

5. Abra o endereço exibido no terminal (normalmente `http://localhost:5173`).

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## 📁 Estrutura de pastas

```
miaucare/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx          # Ponto de entrada (BrowserRouter)
    ├── App.jsx           # Layout geral e mapa de rotas
    ├── index.css         # Estilos globais, tema e responsividade
    ├── components/       # Componentes reutilizáveis
    ├── pages/            # Uma pasta por página da aplicação
    ├── services/         # Camada de "API" simulada
    ├── utils/            # Funções de datas e regras de status
    └── data/             # pets.json (dados lidos pela API simulada)
```

## 🛠️ Tecnologias

- React 18 (componentes funcionais, estados, props e hooks)
- React Router 6 (rotas, navegação e página 404)
- Vite 5 (ambiente de desenvolvimento e build)
- CSS puro com variáveis, animações e media queries

## ⚠️ Aviso

Os dados de vacinas e datas são ilustrativos, criados apenas para fins acadêmicos. Para orientações de saúde, consulte sempre um médico-veterinário.

## 👨‍💻 Autor

**Henoc Freire**

- GitHub: [github.com/brasoares](https://github.com/brasoares)
- LinkedIn: [linkedin.com/in/brasoares](https://linkedin.com/in/brasoares)
