# Projeto Final — API de Tarefas

**Aluno(a):** Guilherme Tomaz

**Quadro usado:** Trello

---

## Diagrama de Classes

![Diagrama de Classes](docs/diagrama-classes.png)

---

## Acompanhamento das Sprints

### Sprint 1 — CRUD de Tarefas
- **Início:**
  ![Início Sprint 1](docs/sprint1-inicio.png)
- **Fim:**
  ![Fim Sprint 1](docs/sprint1-fim.png)
- **Placar (`npm run conferir`):** Sprint 1: 14 de 14 | Bônus: 2 de 5

### Sprint 2 — Categorias e Relacionamento
- **Início:**
  ![Início Sprint 2](docs/sprint2-inicio.png)
- **Fim:**
  ![Fim Sprint 2](docs/sprint2-fim.png)
- **Placar (`npm run conferir`):** Sprint 2: 8 de 8 | Bônus: 5 de 5

---

## Tabela de Endpoints

| Método | Rota | Descrição | Sucesso | Erros |
| :--- | :--- | :--- | :---: | :---: |
| `GET` | `/tarefas` | Lista todas as tarefas (suporta filtros `status` e `prioridade`) | `200` | — |
| `GET` | `/tarefas/:id` | Busca uma tarefa específica pelo ID | `200` | `400`, `404` |
| `POST` | `/tarefas` | Cadastra uma nova tarefa (valida campos e JSON malformado) | `201` | `400` |
| `PUT` | `/tarefas/:id` | Atualiza todos os dados de uma tarefa existente | `200` | `400`, `404` |
| `PATCH` | `/tarefas/:id` | Atualiza parcialmente os dados de uma tarefa | `200` | `400`, `404` |
| `DELETE` | `/tarefas/:id` | Remove uma tarefa pelo ID | `204` | `400`, `404` |
| `GET` | `/categorias` | Lista todas as categorias | `200` | — |
| `GET` | `/categorias/:id` | Busca uma categoria específica pelo ID | `200` | `400`, `404` |
| `POST` | `/categorias` | Cadastra uma nova categoria | `201` | `400` |
| `PUT` | `/categorias/:id` | Atualiza todos os dados de uma categoria existente (bônus) | `200` | `400`, `404` |
| `PATCH` | `/categorias/:id` | Atualiza parcialmente os dados de uma categoria existente (bônus) | `200` | `400`, `404` |
| `DELETE` | `/categorias/:id` | Remove uma categoria (se não possuir tarefas vinculadas) | `204` | `400`, `404`, `409` |

---

## Reflexão Final

1. **O que funcionou bem durante o desenvolvimento?**
   A separação do projeto em camadas (rotas, controllers e services) facilitou bastante a organização do código e a localização de erros, além de permitir reaproveitar a mesma lógica estrutural da API da Livraria e validar rapidamente cada entrega com o script de testes automatizados (`npm run conferir`), alcançando pontuação máxima inclusive nos bônus.

2. **Qual foi a maior dificuldade encontrada e como foi resolvida?**
   Garantir que todas as validações de entrada (campos obrigatórios, valores permitidos para prioridade e status, integridade da chave estrangeira `categoria_id`, bloqueio de exclusão de categoria com tarefas vinculadas e retorno `400` em JSON mal escrito) retornassem exatamente os status HTTP e mensagens esperados pelo contrato da API, além de ajustar a organização da documentação e dos prints no repositório. Isso foi resolvido testando cada caso individualmente e refinando as verificações nas camadas da aplicação.

3. **Como o uso do quadro Kanban ajudou na organização das sprints?**
   Dividir o backlog em histórias pequenas (`H01` a `H10`) e acompanhar o fluxo entre as colunas *Fazer*, *Fazendo* e *Feito* ajudou a manter o foco em uma funcionalidade de cada vez, evitando tentar implementar tudo ao mesmo tempo e garantindo visibilidade clara do que já estava pronto.
