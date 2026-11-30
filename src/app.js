const express = require("express");
const produtosRoutes = require("./routes/produtosRoutes");
const {
  jsonSyntaxErrorHandler,
  notFoundHandler,
  globalErrorHandler
} = require("./middlewares/errorHandler");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(jsonSyntaxErrorHandler);

app.use("/produtos", produtosRoutes);

app.use(notFoundHandler);
app.use(globalErrorHandler);

app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});
