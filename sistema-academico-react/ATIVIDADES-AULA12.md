# Respostas — Atividades da Aula 12 (Introdução a SPA e React)

## Verificação do Ambiente e Estrutura

- **2. Node.js**
  1. **Para que o Node.js será utilizado nesta aula?** Para dar suporte ao ambiente de desenvolvimento, executando JavaScript fora do navegador para rodar ferramentas como `npm` e `Vite`.
  2. **Estamos construindo um back-end com Node.js?** Não. Nesta aula o Node.js apoia apenas o ambiente de desenvolvimento do front-end.
- **3. Qual é a função do npm em um projeto React?** Instalar e gerenciar as dependências (pacotes) e executar os scripts configurados no projeto.
- **9. `package.json`**
  1. **Para que serve `scripts`?** Define comandos automatizados do projeto (como `dev` para iniciar o servidor local e `build` para gerar a versão de produção).
  2. **Onde ficam registradas as dependências?** Nas seções `dependencies` (usadas em produção pela aplicação) e `devDependencies` (usadas apenas no desenvolvimento/build).
- **10. Por que `npm run dev` executa o Vite?** Porque dentro de `scripts` no `package.json` existe a entrada `"dev": "vite"`, que mapeia o comando `dev` ao executável local do Vite.
- **11. Qual é a função do elemento `root` no `index.html`?** É o ponto de montagem (`<div id="root"></div>`) onde o React renderiza dinamicamente toda a interface da aplicação.
- **12. Qual é a relação entre `main.jsx` e `index.html`?** O `main.jsx` seleciona o elemento `#root` do `index.html` com `document.getElementById("root")` e inicializa o React nele via `createRoot(...).render(<App />)`.
- **13. Por que `App` começa com letra maiúscula?** Porque no React a convenção (PascalCase) diferencia componentes personalizados (`<App />`) de tags HTML nativas (`<div>`, `<h1>`).
- **16. Qual ferramenta fornece atualização rápida durante o desenvolvimento?** O **Vite** (com Hot Module Replacement / HMR).

## JSX, Fragment, className e SPA

- **19. Para que servem as chaves `{ }` em JSX?** Para inserir e avaliar expressões JavaScript (variáveis, propriedades de objetos, operações matemáticas, chamadas de funções como `map()` e operador ternário) dentro da marcação JSX.
- **21. Qual é a vantagem do Fragment (`<>...</>`)?** Permite agrupar múltiplos elementos irmãos em um único retorno JSX sem criar uma `<div>` desnecessária no DOM.
- **22. Correção de JSX incorreto:**
  ```jsx
  return (
    <>
      <h1>Sistema</h1>
      <p>Acadêmico</p>
    </>
  );
  ```
- **23. Por que não utilizamos `class`?** Porque `class` é uma palavra reservada do JavaScript (usada para declarar classes); por isso, em JSX utilizamos `className`.
- **26. Por que não criar novos arquivos `.html` muda em relação às aulas anteriores?** Porque antes a aplicação era MPA (multipágina, carregando um HTML diferente por tela); com React passamos para SPA (Single Page Application), usando um único `index.html` base e atualizando a interface dinamicamente via JavaScript/React.
- **40. Quais conteúdos das Aulas 06 e 07 continuam sendo utilizados?** CSS Grid, Flexbox, Media Queries (`@media (min-width: ...)`), layout responsivo e abordagem Mobile-First.

## Listas, Ternário e Comparação com DOM

- **47. Análise do `map()`**
  1. **Para que serve `map()`?** Percorrer um array e transformar cada item em um novo valor (no React, em elementos JSX).
  2. **O `map()` altera o array original?** Não, ele retorna um novo array sem modificar o original.
  3. **O que está sendo retornado para cada aluno?** Um elemento `<li>` contendo os dados daquele aluno e uma propriedade `key` única (`aluno.id`).
- **48. Qual é a função de `key` em listas React?** Identificar cada item de forma única para que o React consiga acompanhar inserções, remoções e atualizações de maneira eficiente.
- **53. Qual operador JavaScript foi utilizado para decidir o texto exibido?** O **operador ternário** (`condicao ? valorSeVerdadeiro : valorSeFalso`).
- **54. Principal diferença em relação à Aula 10:** Na Aula 10 manipulávamos o DOM manualmente (`querySelector`, `createElement`, `append`, `innerHTML`). No React descrevemos a interface declarativamente com JSX e o próprio React gerencia o DOM.
- **55. Diferença entre DOM manual e JSX:** No DOM manual é preciso criar o elemento passo a passo em JavaScript e atribuir `textContent`; com JSX escrevemos diretamente `<h2>Alunos</h2>`, de forma declarativa, mais legível e concisa.
- **58. Diferença entre `<p>totalAlunos</p>` e `<p>{totalAlunos}</p>`:** Sem chaves, `totalAlunos` é renderizado como texto literal; com chaves `{totalAlunos}`, o React avalia a variável JavaScript e exibe seu valor.
- **59. Convenção para componentes React:** Nomes de componentes sempre começam com letra maiúscula (PascalCase), como `function App()`.
- **61. Onde podem aparecer informações úteis de erro?** No **Console do DevTools** do navegador, no **overlay de erro do Vite** na tela e no **terminal** onde `npm run dev` está rodando.

## Build e Comandos

- **63. Pasta `dist/`**
  1. **Para que serve `dist`?** Armazena os arquivos finais otimizados (build de produção) gerados por `npm run build` para publicação/deploy.
  2. **Ela deve ser usada como pasta principal de desenvolvimento?** Não. Todo desenvolvimento deve ser feito em `src/`, pois `dist/` é gerada automaticamente.
- **65. Projeto copiado sem `node_modules` — qual comando executar?** `npm install`.
- **66. Qual comando iniciar o ambiente de desenvolvimento?** `npm run dev`.

## Diagnósticos de Erro (67 a 71)

- **67. Diagnóstico 1:** O `return` tem dois elementos raiz irmãos (`<h1>` e `<p>`) sem um elemento pai ou Fragment (`<>...</>`).
- **68. Diagnóstico 2:** Trocar `class="card"` por `className="card"`.
- **69. Diagnóstico 3:** Faltam chaves `{ }` em volta da variável: `<p>{nome}</p>` (sem chaves, exibe a palavra literal `"nome"`).
- **70. Diagnóstico 4:** Falta a propriedade `key` no `<li>`: `<li key={aluno.id}>`.
- **71. Diagnóstico 5:** Verificar se o terminal está dentro da pasta correta do projeto (`cd sistema-academico-react`), onde existe o arquivo `package.json`.

## 72. Questões Teóricas

1. **SPA:** Single Page Application (Aplicação de Página Única).
2. **MPA x SPA:** MPA carrega múltiplos arquivos HTML completos a cada navegação; SPA usa um único `index.html` base e atualiza o conteúdo dinamicamente com JavaScript/React.
3. **O que é React?** Uma biblioteca JavaScript para construção de interfaces organizadas em componentes.
4. **React substitui JavaScript?** Não. JavaScript (arrays, objetos, funções, `map()`, `filter()`, módulos) continua essencial.
5. **O que é um componente?** Uma parte reutilizável da interface que combina estrutura, dados e comportamento.
6. **Função do Node.js nesta aula:** Executar JavaScript fora do navegador para suportar ferramentas de desenvolvimento como `npm` e `Vite`.
7. **Para que serve `npm`?** Gerenciar pacotes/dependências e executar scripts do projeto.
8. **Função do `package.json`:** Registrar metadados, scripts e dependências (`dependencies` e `devDependencies`) do projeto.
9. **O que é `node_modules`?** A pasta que armazena todas as bibliotecas/dependências baixadas pelo `npm`.
10. **Para que serve Vite?** Ferramenta moderna que oferece servidor de desenvolvimento rápido, processa JSX/JS/CSS e gera o build de produção.
11. **Para que serve `npm run dev`?** Inicia o servidor local de desenvolvimento do Vite com atualização automática.
12. **Função do `index.html` em um projeto React:** É o documento HTML base da SPA que carrega o ponto de entrada (`main.jsx`) e contém a `<div id="root">`.
13. **Para que serve o elemento `root`?** Servir de contêiner onde o React monta toda a aplicação.
14. **Função do `main.jsx`:** Ponto de inicialização do React que conecta o componente `<App />` ao elemento `#root`.
15. **Função do `App.jsx`:** Componente principal que reúne e descreve a estrutura da interface da aplicação.
16. **O que é JSX?** Extensão de sintaxe do JavaScript semelhante a HTML usada no React para descrever a interface.
17. **Por que usamos `className`?** Porque `class` é uma palavra reservada do JavaScript.
18. **Para que serve Fragment?** Agrupar elementos irmãos no retorno JSX sem adicionar tags extras (`<div>`) ao DOM.
19. **Como inserir uma variável JavaScript em JSX?** Envolvendo-a entre chaves: `{variavel}`.
20. **Qual a função de `key` em listas?** Ajudar o React a identificar unicamente cada item da lista ao atualizar a interface.
21. **Função do `map()` no exemplo estudado:** Percorrer os arrays `alunos` e `cursos` e transformar cada objeto em um `<li>` JSX.
22. **React elimina a necessidade de CSS?** Não, o CSS continua responsável pela estilização e responsividade.
23. **Flexbox e Grid continuam válidos em React?** Sim, funcionam exatamente da mesma forma via arquivos CSS e `className`.
24. **Por que não utilizamos `useState` nesta aula?** Porque a progressão é incremental: primeiro consolidamos ambiente, React, JSX e `App`; estado e eventos entram na Aula 14.
25. **Principal evolução da Aula 13:** Componentização detalhada e uso de **Props** (por exemplo, extrair os cards repetidos para um componente `Card` reutilizável).
