# API da Champions League

Desenvolvi esta API REST acompanhando as aulas do professor **Felipe Aguiar** no desafio [Recriando a API da Champions League com Node.js e Express](https://web.dio.me/lab/recriando-a-api-da-champions-league-com-nodejs-e-express/learning/811a74d9-93de-49b1-b04c-50001d0e93d6), da [Formação Node.js Fundamentals da DIO](https://web.dio.me/track/formacao-nodejs-fundamentals).

O objetivo foi praticar a organização de uma aplicação **Node.js, Express e TypeScript** em camadas. A API permite cadastrar, consultar e excluir jogadores e clubes, além de atualizar suas estatísticas.

## O que acrescentei ao desafio

- Ampliei o recurso de clubes com busca por ID, cadastro, atualização das estatísticas e remoção.
- Implementei a persistência em [players.json](src/data/players.json) e [clubs.json](src/data/clubs.json). As alterações ficam salvas após reiniciar o servidor.
- Incluí exemplos das dez rotas e testes automatizados dos services.

## Hospedagem da API

| Informação | Detalhes |
| --- | --- |
| Plataforma | _Nome do serviço de hospedagem_ |
| URL pública | _Cole aqui o endereço do servidor, sem o sufixo `/api`_ |

Para consultar os dados no navegador, acrescente `/api/players` ou `/api/clubs` à URL pública.

## Como executar

Use Node.js com npm. Os testes foram executados com Node.js 24. Na raiz do projeto, instale as dependências com `npm install` e crie um arquivo `.env` com a porta desejada.

```dotenv
PORT=3333
```

Execute `npm run start:dev` para iniciar a API ou `npm run start:watch` para reiniciar automaticamente ao editar o código. Acesse [http://localhost:3333/api/players](http://localhost:3333/api/players) para conferir a listagem.

## Como a aplicação funciona

O [server.ts](src/server.ts) lê a porta e inicia o servidor. O [app.ts](src/app.ts) configura o Express, a leitura de JSON, o CORS e o prefixo `/api`.

| Camada | Responsabilidade |
| --- | --- |
| [Rotas](src/routes.ts) | Associam cada método e caminho ao controller correspondente. |
| [Controllers](src/controllers) | Leem o ID e o corpo da requisição, chamam o service e enviam a resposta HTTP. |
| [Services](src/services) | Aplicam as regras de negócio e definem o status e o corpo da resposta com o [helper HTTP](src/utils/http-helper.ts). |
| [Repositories](src/repositories) | Consultam os dados em memória, verificam nomes duplicados e salvam as alterações em JSON. |
| [Models](src/models) | Descrevem os tipos de jogadores, clubes, estatísticas e respostas HTTP em TypeScript. |

[Ver diagrama da arquitetura](arch/arch.png)

## Exemplos de uso

Os exemplos usam o formato HTTP. Envie as requisições para `http://localhost:3333`. As listagens mostram apenas o primeiro item. Os cadastros usam dados fictícios e o ID `1000`. Confira se ele está livre antes de testar, pois as operações alteram os arquivos locais.

Em ambas as rotas de **PATCH**, envie as estatísticas completas diretamente no corpo, sem a chave `statistics`. O objeto enviado substitui o anterior e os campos omitidos são perdidos.

### Jogadores

#### Listar jogadores — `GET /api/players`

```http
GET /api/players HTTP/1.1
Host: localhost:3333
```

Resposta `200 OK`

```json
[
  {
    "id": 1,
    "name": "Lionel Messi",
    "club": "Paris Saint-Germain",
    "nationality": "Argentina",
    "position": "Forward",
    "statistics": {
      "Overall": 93,
      "Pace": 85,
      "Shooting": 94,
      "Passing": 91,
      "Dribbling": 95,
      "Defending": 38,
      "Physical": 65
    }
  }
]
```

#### Buscar jogador por ID — `GET /api/players/:id`

```http
GET /api/players/1 HTTP/1.1
Host: localhost:3333
```

Resposta `200 OK`

```json
{
  "id": 1,
  "name": "Lionel Messi",
  "club": "Paris Saint-Germain",
  "nationality": "Argentina",
  "position": "Forward",
  "statistics": {
    "Overall": 93,
    "Pace": 85,
    "Shooting": 94,
    "Passing": 91,
    "Dribbling": 95,
    "Defending": 38,
    "Physical": 65
  }
}
```

#### Cadastrar jogador — `POST /api/players`

```http
POST /api/players HTTP/1.1
Host: localhost:3333
Content-Type: application/json

{
  "id": 1000,
  "name": "Caio Luz",
  "club": "Paris Saint-Germain",
  "nationality": "Brazil",
  "position": "Forward",
  "statistics": {
    "Overall": 81,
    "Pace": 88,
    "Shooting": 82,
    "Passing": 76,
    "Dribbling": 85,
    "Defending": 32,
    "Physical": 73
  }
}
```

Resposta `201 Created`

```json
{
  "message": "Successful"
}
```

#### Atualizar estatísticas — `PATCH /api/players/:id`

```http
PATCH /api/players/1000 HTTP/1.1
Host: localhost:3333
Content-Type: application/json

{
  "Overall": 83,
  "Pace": 88,
  "Shooting": 82,
  "Passing": 76,
  "Dribbling": 85,
  "Defending": 32,
  "Physical": 73
}
```

Resposta `200 OK`

```json
{
  "id": 1000,
  "name": "Caio Luz",
  "club": "Paris Saint-Germain",
  "nationality": "Brazil",
  "position": "Forward",
  "statistics": {
    "Overall": 83,
    "Pace": 88,
    "Shooting": 82,
    "Passing": 76,
    "Dribbling": 85,
    "Defending": 32,
    "Physical": 73
  }
}
```

#### Remover jogador — `DELETE /api/players/:id`

```http
DELETE /api/players/1000 HTTP/1.1
Host: localhost:3333
```

Resposta `200 OK`

```json
{
  "message": "Deleted"
}
```

### Clubes

#### Listar clubes — `GET /api/clubs`

```http
GET /api/clubs HTTP/1.1
Host: localhost:3333
```

Resposta `200 OK`

```json
[
  {
    "id": 1,
    "name": "Paris Saint-Germain",
    "country": "France",
    "city": "Paris",
    "league": "Ligue 1",
    "stadium": "Parc des Princes",
    "founded": 1970,
    "statistics": {
      "Overall": 88,
      "Attack": 93,
      "Midfield": 85,
      "Defense": 84
    }
  }
]
```

#### Buscar clube por ID — `GET /api/clubs/:id`

```http
GET /api/clubs/1 HTTP/1.1
Host: localhost:3333
```

Resposta `200 OK`

```json
{
  "id": 1,
  "name": "Paris Saint-Germain",
  "country": "France",
  "city": "Paris",
  "league": "Ligue 1",
  "stadium": "Parc des Princes",
  "founded": 1970,
  "statistics": {
    "Overall": 88,
    "Attack": 93,
    "Midfield": 85,
    "Defense": 84
  }
}
```

#### Cadastrar clube — `POST /api/clubs`

```http
POST /api/clubs HTTP/1.1
Host: localhost:3333
Content-Type: application/json

{
  "id": 1000,
  "name": "Porto Azul FC",
  "country": "Portugal",
  "city": "Porto",
  "league": "Primeira Liga",
  "stadium": "Estádio Azul",
  "founded": 1950,
  "statistics": {
    "Overall": 81,
    "Attack": 84,
    "Midfield": 80,
    "Defense": 79
  }
}
```

Resposta `201 Created`

```json
{
  "message": "Successful"
}
```

#### Atualizar estatísticas — `PATCH /api/clubs/:id`

```http
PATCH /api/clubs/1000 HTTP/1.1
Host: localhost:3333
Content-Type: application/json

{
  "Overall": 83,
  "Attack": 84,
  "Midfield": 80,
  "Defense": 79
}
```

Resposta `200 OK`

```json
{
  "id": 1000,
  "name": "Porto Azul FC",
  "country": "Portugal",
  "city": "Porto",
  "league": "Primeira Liga",
  "stadium": "Estádio Azul",
  "founded": 1950,
  "statistics": {
    "Overall": 83,
    "Attack": 84,
    "Midfield": 80,
    "Defense": 79
  }
}
```

#### Remover clube — `DELETE /api/clubs/:id`

```http
DELETE /api/clubs/1000 HTTP/1.1
Host: localhost:3333
```

Resposta `200 OK`

```json
{
  "message": "Deleted"
}
```

## Outros retornos

| Situação | Status | Corpo para jogadores | Corpo para clubes |
| --- | --- | --- | --- |
| GET por ID inexistente | 204 | Sem corpo | Sem corpo |
| POST ou PATCH com `{}` | 400 | `null` | `null` |
| PATCH ou DELETE por ID inexistente | 404 | `{"message":"Player not found."}` | `{"message":"Club not found."}` |
| POST com nome já cadastrado | 409 | `{"message":"Player already exists!"}` | `{"message":"Club already exists!"}` |

## Testes

Execute `npm test` na raiz do projeto. O servidor pode estar desligado.

Os [testes dos services](tests/services.test.mjs) usam `node:test` e `tsx`. Eles verificam listagens, busca por ID, cadastro, nomes duplicados, objetos vazios, atualização, remoção e IDs inexistentes. Os repositories gravam em arquivos temporários durante os testes, preservando os dados da aplicação.

## Próximos passos

- Validar os campos obrigatórios e impedir IDs duplicados. Hoje o cliente informa o ID e a verificação de duplicidade considera apenas o nome.
- Permitir filtros por clube, posição e nacionalidade na listagem de jogadores.

## Créditos

- **Felipe Aguiar** — professor que conduziu as aulas e apresentou a arquitetura e a implementação de referência da API.
- **[Digital Innovation One (DIO)](https://web.dio.me/track/formacao-nodejs-fundamentals)** — plataforma responsável pela formação e pelo desafio de projeto.
- **[Código de referência das aulas](https://github.com/digitalinnovationone/formacao-nodejs/tree/main/projeto-champions)** — projeto original disponibilizado no repositório da DIO.
