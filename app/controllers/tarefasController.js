const tarefasModel = require("../models/tarefasModel");
const moment = require("moment");
moment.locale('pt-br');
const { body, validationResult } = require("express-validator");
const tarefasController = {
  
  async listarTarefas(req, res) {
    res.locals.moment = moment;
    try {
        
        const result = await tarefasModel.findAll(); 
        
        
        return res.render("pages/index", { listaTarefas: result });
    } catch (erro) {
        console.log(erro);
        return res.status(500).send("Erro ao carregar a lista de tarefas.");
    }
  },


  regrasValidacao: [
   body("tarefa").isLength({ min: 5, max: 45 }).withMessage("Nome da tarefa deve ter de 5 a 45 caracteres!"),
        body("situacao").isInt({ min: 0, max: 4 }).withMessage("Situação deve ser um inteiro de 0 a 4"),
        body("prazo").isISO8601().withMessage("A data deve ser válida!"),
        body("prazo").custom((value) => {
            moment.locale('en')
            let hoje = moment().format("L");
            let prazo = moment(value).format("L");
            moment.locale('pt-br');
            if (moment(prazo).isSameOrAfter(hoje)) {
                return true;
            } else {
                throw new Error("A data deve ser hoje ou no futuro!");
            }

        }),
  ],


  exibirFormularioCadastro(req, res) {
    res.locals.moment = moment;
    
    return res.render("pages/cadastro", {
        tituloPagina: "Cadastro de Tarefas", 
        tituloAba: "Cadastro",
        tarefa: {
            id_tarefa: 0, 
            nome_tarefa: "",
            prazo_tarefa: "", 
            situacao_tarefa: 1
        }
    });
  },


  async exibirFormularioEdicao(req, res) {
    res.locals.moment = moment;
    const id = req.query.id; // Recuperando o ID da querystring

    try {
        const result = await tarefasModel.findById(id);
        
        return res.render("pages/cadastro", {
            tituloPagina: "Alterar Tarefa", 
            tituloAba: "Edição de Tarefa",
            tarefa: result[0] // Passa a tarefa encontrada para preencher os campos
        });
    } catch (erro) {
        console.log(erro);
        return res.status(500).send("Erro ao buscar a tarefa para edição.");
    }
  },

  async excluirTarefa(req, res) {
    const id = req.query.id; // Recupera o ID enviado via querystring

    try {
        // Chama a função do Model para atualizar o status no banco
        await tarefasModel.deleteLogico(id);
        
        // Redireciona o usuário de volta para a lista principal
        return res.redirect("/");
    } catch (erro) {
        console.log(erro);
        return res.status(500).send("Erro ao tentar excluir a tarefa.");
    }
  },

  async testarInsercao(req, res) {
    const objDados = {
        nome: "limpar gabinete PC",
        prazo: "2026-03-23"
    };
    try {
        const result = await tarefasModel.create(objDados);
        return res.send(result);
    } catch (erro) {
        console.log(erro);
        return res.status(500).send("Erro no teste de inserção.");
    }
  },

  async salvarTarefa(req, res) {
    const objDados = {
        id: req.body.id,
        nome: req.body.nome,
        prazo: req.body.prazo,
        situacao: req.body.situacao
    };

    try {
        if (objDados.id == 0) {
            await tarefasModel.create(objDados);  
        } else {
            await tarefasModel.update(objDados);  
        }
        
        // Redireciona para a página inicial após salvar
        return res.redirect("/");
    } catch (erro) {
        console.log(erro);
        // É uma boa prática enviar uma resposta de erro caso algo dê errado no banco
        return res.status(500).send("Erro ao salvar a tarefa.");
    }
  },

};


module.exports = tarefasController;