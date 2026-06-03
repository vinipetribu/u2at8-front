# CRUD de Meio de Pagamento

Projeto full stack com:

- Frontend em React com rotas para listar, consultar, incluir e alterar.
- Backend REST em Spring Boot.
- Persistência em banco H2 com chave primária gerada por `SEQUENCE`.

## Estrutura

- `frontend/`: aplicação React com Vite.
- `backend/`: API REST com Spring Boot, JPA e H2.

## Endpoints REST

- `GET /api/meios-pagamento`
- `GET /api/meios-pagamento/{id}`
- `POST /api/meios-pagamento`
- `PUT /api/meios-pagamento/{id}`
- `DELETE /api/meios-pagamento/{id}`

## Como executar

### Backend

```bash
cd backend
mvn -Dmaven.repo.local=.m2 spring-boot:run
```

API disponível em `http://localhost:8080`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Aplicação disponível em `http://localhost:5173`.

## Versionamento

O projeto já está preparado para ir ao repositório com um `.gitignore` na raiz.

Arquivos e pastas locais que **não** devem ser versionados:

- `frontend/node_modules/`
- `frontend/dist/`
- `backend/target/`
- `backend/.m2/`
- arquivos temporários do banco H2 em `backend/data/`
- arquivos de ambiente como `.env`

Se quiser iniciar o Git nesta pasta:

```bash
git init
git add .
git commit -m "chore: preparar projeto para versionamento"
```

## Regras atendidas

- Consulta geral com ações de consultar, excluir e alterar.
- Tela de consulta por registro com campos somente leitura e botão voltar.
- Tela de inclusão com botões limpar, incluir e voltar.
- Tela de alteração com botões limpar, alterar e voltar.
- Exclusão com confirmação.
- Operações feitas via requisições REST.
- Persistência em banco com chave primária `SEQUENCE` não exibida nas telas.
