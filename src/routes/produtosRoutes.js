const express = require("express");
const { z } = require("zod");
const { ProductAlreadyExistsError } = require("../errors/AppError");

const router = express.Router();

// Simulação de "banco" em memória para o exercício
const produtos = [
  { id: 1, nome: "Mouse Sem Fio", preco: 85.0, estoque: 30 }
];

const criarProdutoSchema = z.object({
  nome: z
    .string({ required_error: "O nome é obrigatório." })
    .trim()
    .min(2, "O nome deve ter pelo menos 2 caracteres."),
  preco: z
    .number({ invalid_type_error: "O preço deve ser um número." })
    .positive("O preço deve ser maior que zero."),
  estoque: z
    .number({ invalid_type_error: "O estoque deve ser um número." })
    .int("O estoque deve ser um número inteiro.")
    .nonnegative("O estoque não pode ser negativo.")
});

router.get("/", (req, res) => {
  res.status(200).json({ total: produtos.length, data: produtos });
});

router.post("/", (req, res, next) => {
  try {
    // 1) Valida antes de qualquer processamento/persistência
    const dadosValidados = criarProdutoSchema.parse(req.body);

    // 2) Regra de negócio: impede produto duplicado (retorna 409 via Global Handler)
    const jaExiste = produtos.some(
      (item) => item.nome.toLowerCase() === dadosValidados.nome.toLowerCase()
    );
    if (jaExiste) {
      throw new ProductAlreadyExistsError(dadosValidados.nome);
    }

    const novoProduto = {
      id: produtos.length + 1,
      ...dadosValidados
    };
    produtos.push(novoProduto);

    return res.status(201).json({
      message: "Produto cadastrado com sucesso.",
      data: novoProduto
    });
  } catch (err) {
    return next(err);
  }
});

// Rota auxiliar para testar erro inesperado 500
router.get("/erro-teste", (req, res, next) => {
  next(new Error("Falha simulada no serviço de produtos."));
});

module.exports = router;
