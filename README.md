# Projeto de TCC - Formulario React com Comunicacao entre Componentes

## Tema do TCC

**POPULARIZACAO DA AUTOMACAO RESIDENCIAL: Desenvolvimento de um Sistema de Monitoramento e Intrusao Residencial baseado em IoT e Protocolos Web**

## Sobre o projeto

Este projeto foi atualizado como atividade pratica da disciplina, com foco na criacao de um formulario funcional em React, usando TypeScript, JSX, Bootstrap, gerenciamento de estado com `useState` e comunicacao entre componentes por callback.

A aplicacao apresenta uma interface inspirada no tema do TCC e demonstra uma funcionalidade central do sistema: o registro de ocorrencias de sensores e dispositivos de uma residencia inteligente, com envio dos dados do formulario para o componente pai.

## Objetivo da atividade

Atender aos requisitos solicitados no enunciado:

- usar React com TypeScript;
- aplicar `useState` para controlar cada campo do formulario;
- usar `onSubmit` para capturar o envio;
- enviar os dados para o componente pai por callback via props;
- tipar os dados e props com interfaces TypeScript;
- aplicar `useEffect` para comportamento reativo e simulacao de carregamento;
- manter a interface alinhada ao contexto do TCC com Bootstrap.

## O que foi desenvolvido

O projeto atual contem:

- uma pagina principal em React com layout responsivo;
- um formulario de ocorrencia do sistema de monitoramento;
- campos controlados para nome do responsavel, dispositivo, localizacao, prioridade e observacoes;
- envio de dados para o componente pai com callback tipada;
- exibicao, no `App`, do ultimo relatorio recebido e do historico recente;
- simulacao de preenchimento inicial e atualizacao do titulo da aba com `useEffect`;
- alternancia entre tema claro e escuro;
- exibicao da data atual formatada;
- calculo dos dias restantes ate a entrega prevista do TCC;
- rodape com identificacao do aluno.

## Objetivo do formulario

O formulario principal foi pensado para representar o registro de ocorrencias ou observacoes sobre sensores e dispositivos do sistema de monitoramento residencial do TCC.

Dentro do contexto do projeto, ele permite simular:

- o relato de falhas ou eventos dos dispositivos;
- a coleta de informacoes relevantes do ambiente monitorado;
- o envio desses dados para o painel principal do sistema.

## Como o controle de estado e o envio foram implementados

- Cada campo do formulario e controlado com `useState` dentro do componente `IncidentReportForm`.
- O envio e tratado por `onSubmit`, que monta um objeto tipado com os dados informados.
- Esse objeto e enviado ao `App` por meio da prop `onSubmitReport`.
- O componente pai recebe o relatorio, atualiza o estado com `setSubmittedReports` e renderiza os dados recebidos.

## Como usei props, useEffect e Bootstrap

Foram aplicados conceitos praticos com React e TypeScript:

- `props` para passar a callback do `App` para o formulario;
- `useEffect` no formulario para simular o carregamento de dados iniciais;
- `useEffect` no formulario para atualizar o titulo da aba com base no nome digitado;
- `useState` para formulario, tema, data atual e lista de relatorios enviados;
- `useEffect` para atualizar a data e persistir o tema;
- `useMemo` para filtrar os cards de apoio;
- `calculateRemainingDays()` para calcular os dias restantes ate a data final;
- `formatFullDate()` para exibir a data atual formatada;
- Bootstrap com classes como `form-control`, `form-select`, `card`, `row`, `col`, `btn` e `alert`.

## Proximo passo ou melhoria futura

Uma evolucao natural seria conectar esse formulario a uma API real para salvar os relatorios em banco de dados, validar os campos com mensagens mais detalhadas e permitir filtro ou busca no historico de ocorrencias.

## Tecnologias utilizadas

As principais tecnologias e bibliotecas do projeto sao:

- **React 19**;
- **React DOM 19**;
- **TypeScript 6**;
- **Bootstrap 5.3.8**;
- **Vite 8**;
- **CSS3** para estilos complementares;
- **Node.js + npm** para execucao e dependencias.

## Como executar o projeto

### 1. Instalar as dependencias

```bash
npm install
```

### 2. Iniciar em modo desenvolvimento

```bash
npm run dev
```

Depois, acesse:

```text
http://localhost:5173/
```

### 3. Gerar a build de producao

```bash
npm run build
```

### 4. Visualizar a versao de producao

```bash
npm run preview
```

## Scripts disponiveis

- `npm run dev`: inicia o servidor local com Vite;
- `npm run build`: compila o TypeScript e gera a build;
- `npm run preview`: abre a versao final gerada.

## Estrutura do projeto

Principais arquivos:

- `index.html`: estrutura base da aplicacao;
- `src/main.tsx`: ponto de entrada com `ReactDOM.createRoot`;
- `src/App.tsx`: estrutura principal da pagina em React;
- `src/components/IncidentReportForm.tsx`: formulario controlado com callback para o componente pai;
- `src/components/MonitoringCatalog.tsx`: catalogo dinamico mantido como funcionalidade complementar;
- `src/components/TccFeatureCard.tsx`: componente reutilizavel com props tipadas;
- `src/style.css`: estilos personalizados;
- `src/assets/tcc-smart-home.svg`: imagem principal da interface;
- `vite.config.ts`: configuracao do Vite com plugin React;
- `package.json`: dependencias e scripts do projeto.

## Validacao

O projeto foi validado com:

- execucao em ambiente local com `npm run dev`;
- build de producao com `npm run build`.

## Autor

- **Paulo Cesar Pereira**
- **Pos-graduando em Desenvolvimento Web & Mobile**
- GitHub: [pclinux-48](https://github.com/pclinux-48)
- Codigo-fonte no GitHub: [https://github.com/pclinux-48](https://github.com/pclinux-48)
- LinkedIn: [paulocesarper](https://www.linkedin.com/in/paulocesarper/)
