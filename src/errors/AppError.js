class AppError extends Error {
  constructor({ statusCode = 400, error = "BAD_REQUEST", message, details = null }) {
    super(message);
    this.statusCode = statusCode;
    this.error = error;
    this.message = message;
    this.details = details;
    this.isOperational = true;
  }
}

class ValidationError extends AppError {
  constructor(details, message = "Os dados fornecidos são inválidos.") {
    super({
      statusCode: 400,
      error: "VALIDATION_ERROR",
      message,
      details
    });
  }
}

class ProductAlreadyExistsError extends AppError {
  constructor(nomeProduto) {
    super({
      statusCode: 409,
      error: "PRODUCT_ALREADY_EXISTS",
      message: `Já existe um produto cadastrado com o nome '${nomeProduto}'.`,
      details: [{ field: "nome", message: "Nome do produto já está em uso." }]
    });
  }
}

class InsufficientStockError extends AppError {
  constructor(message = "Estoque insuficiente para concluir a operação.") {
    super({
      statusCode: 422,
      error: "INSUFFICIENT_STOCK",
      message,
      details: [{ field: "estoque", message }]
    });
  }
}

class NotFoundError extends AppError {
  constructor(message = "Recurso não encontrado.") {
    super({
      statusCode: 404,
      error: "NOT_FOUND",
      message,
      details: null
    });
  }
}

module.exports = {
  AppError,
  ValidationError,
  ProductAlreadyExistsError,
  InsufficientStockError,
  NotFoundError
};
