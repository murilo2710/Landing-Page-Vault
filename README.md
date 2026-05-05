# Vault - Gestão Inteligente de Documentos Veiculares

Landing page desenvolvida em Angular para uma plataforma SaaS que ajuda concessionárias a automatizar a leitura de CRLV, organizar dados de veículos e acompanhar vencimentos de documentos.

## Requisitos

Antes de começar, tenha instalado:

- [Node.js](https://nodejs.org/)
- npm
- Angular CLI, opcionalmente

Para verificar se o Node.js e o npm estão instalados, rode:

```bash
node -v
npm -v
```

## Instalação

Instale as dependências do projeto:

```bash
npm install
```

## Servidor de desenvolvimento

Para iniciar o projeto localmente, rode:

```bash
npm start
```

Também é possível usar:

```bash
ng serve
```

Depois que o servidor iniciar, acesse no navegador:

```text
http://localhost:4200/
```

A aplicação será recarregada automaticamente sempre que algum arquivo do projeto for alterado.

## Gerar novos arquivos com Angular CLI

O Angular CLI permite gerar componentes, diretivas, pipes e outros arquivos automaticamente.

Para criar um novo componente:

```bash
ng generate component nome-do-componente
```

Para ver todas as opções disponíveis:

```bash
ng generate --help
```

## Build do projeto

Para gerar a versão de produção, rode:

```bash
npm run build
```

Também é possível usar:

```bash
ng build
```

Os arquivos finais serão gerados na pasta:

```text
dist/
```

Por padrão, o build de produção otimiza a aplicação para melhor desempenho.

## Testes unitários

Para executar os testes unitários com o Karma, rode:

```bash
npm test
```

Também é possível usar:

```bash
ng test
```

## Testes end-to-end

O Angular CLI não inclui uma ferramenta de testes end-to-end por padrão.

Caso queira adicionar esse tipo de teste, escolha uma ferramenta como Cypress, Playwright ou outra de sua preferência.

## Scripts disponíveis

Os principais scripts configurados no projeto são:

```bash
npm start
```

Inicia o servidor de desenvolvimento.

```bash
npm run build
```

Gera a versão final do projeto.

```bash
npm test
```

Executa os testes unitários.

## Mais informações

Para mais detalhes sobre o Angular CLI, acesse a documentação oficial:

[Angular CLI Overview and Command Reference](https://angular.dev/tools/cli)
