# API de E-commerce — Validação, Exceções e Tratamento Global de Erros

API desenvolvida em **Node.js + Express** com validação de entrada usando **Zod**, exceções customizadas de domínio e um **Global Exception Handler** que padroniza todas as respostas de erro em JSON.

## Estrutura do Projeto
- `src/app.js`: configuração da aplicação Express, parsers e registro dos middlewares de erro.
- `src/routes/produtosRoutes.js`: rota `POST /produtos` (e `GET /produtos`), validação de schema com Zod e verificação de produto duplicado.
- `src/errors/AppError.js`: exceções customizadas (`ValidationError`, `ProductAlreadyExistsError`, `InsufficientStockError`, `NotFoundError`).
- `src/middlewares/errorHandler.js`: tratamento de JSON inválido, rota `404`, exceções de negócio (`409`, `422`), erros internos (`500` com log no servidor) e formato JSON padronizado.

## Padrão de Resposta de Erro
```json
{
  "status": 400,
  "error": "VALIDATION_ERROR",
  "message": "Os dados fornecidos são inválidos.",
  "details": [
    { "field": "preco", "message": "O preço deve ser maior que zero." }
  ],
  "timestamp": "2026-11-30T18:00:00.000Z"
}
