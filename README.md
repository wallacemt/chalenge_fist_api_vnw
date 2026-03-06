# Chalenge First API

API REST simples construída com **Node.js** e **Express** para gerenciar registros de contato.

## Tecnologias

- Node.js
- Express 5
- dotenv

## Instalação

```bash
npm install
```

## Configuração

Crie um arquivo `.env` na raiz do projeto:

```env
PORT=3000
```

## Executando o projeto

```bash
npm run dev
```

O servidor será iniciado com hot-reload automático.

## Endpoints

### `GET /register`

Retorna todos os registros cadastrados.

### `POST /register`

Cria um novo registro.

**Body (JSON):**

| Campo     | Tipo   | Obrigatório | Descrição                        |
| --------- | ------ | ----------- | -------------------------------- |
| `name`    | string | Sim         | Nome (mínimo 3 caracteres)       |
| `email`   | string | Sim         | E-mail válido                    |
| `tel`     | string | Sim         | Telefone com 10 ou 11 dígitos    |
| `message` | string | Não         | Mensagem (máximo 500 caracteres) |

**Exemplo de requisição:**

```json
{
  "name": "João Silva",
  "email": "joao@email.com",
  "tel": "11999998888",
  "message": "Olá, gostaria de mais informações."
}
```

**Resposta de sucesso (`201`):**

```json
{
  "message": "Registro criado com sucesso"
}
```
