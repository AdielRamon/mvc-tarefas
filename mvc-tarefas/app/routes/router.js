var express = require("express");
var router = express.Router();
const tarefasController = require("../controllers/tarefasController"); //usar sempre o {}


// No seu arquivo router.js:

// Substitua toda aquela função por isso aqui:
router.get("/", tarefasController.listarTarefas);


router.get("/nova-tarefa", tarefasController.exibirFormularioCadastro);

router.post("/manter-tarefa", tarefasController.salvarTarefa);


router.get("/editar", tarefasController.exibirFormularioEdicao);


router.get("/excluir-logico", tarefasController.excluirTarefa);



router.get("/teste-insert", tarefasController.testarInsercao);




module.exports = router;