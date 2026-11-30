const { ZodError } = require("zod");
const { AppError, ValidationError, NotFoundError } = require("../errors/AppError");

function formatErrorResponse({ status, error, message, details = null }) {
  return {
    status,
    error,
    message,
    details,
    timestamp: new Date().toISOString()
  };
}

// Captura JSON malformado enviado no body (ex: { "nome": "Mouse", })
function jsonSyntaxErrorHandler(err, req, res, next) {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json(
      formatErrorResponse({
        status: 400,
        error: "INVALID_JSON",
        message: "O corpo da requisição contém um JSON inválido.",
        details: [{ field: "body", message: "Verifique a sintaxe do JSON enviado." }]
      })
    );
  }
  return next(err);
}

// Captura rotas inexistentes (404)
function notFoundHandler(req, res, next) {
  next(new NotFoundError(`Rota '${req.method} ${req.originalUrl}' não encontrada.`));
}

// Middleware Global de Erros (não expõe stack trace ao cliente)
function globalErrorHandler(err, req, res, next) {
  let operationalError = err;

  if (err instanceof ZodError) {
    const details = err.issues.map((issue) => ({
      field: issue.path.join(".") || "body",
      message: issue.message
    }));
    operationalError = new ValidationError(details);
  }

  if (operationalError instanceof AppError && operationalError.isOperational) {
    return res.status(operationalError.statusCode).json(
      formatErrorResponse({
        status: operationalError.statusCode,
        error: operationalError.error,
        message: operationalError.message,
        details: operationalError.details
      })
    );
  }

  // Bônus: log interno no servidor para erros inesperados (500)
  console.error("[ERRO_INTERNO_500]", {
    method: req.method,
    url: req.originalUrl,
    message: err.message,
    stack: err.stack,
    timestamp: new Date().toISOString()
  });

  return res.status(500).json(
    formatErrorResponse({
      status: 500,
      error: "INTERNAL_SERVER_ERROR",
      message: "Erro interno no servidor. Tente novamente mais tarde.",
      details: null
    })
  );
}

module.exports = {
  jsonSyntaxErrorHandler,
  notFoundHandler,
  globalErrorHandler
};
