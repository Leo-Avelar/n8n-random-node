# Custom n8n Node - Random Number Generator

Projeto de conector personalizado, gerador de números aleatórios para a plataforma de automação n8n.


## Pré-requisitos

- Git
- Docker
- Docker Compose
- Node.js (v22 LTS ou superior)


## Instruções

### 1) Clone o repositório:
```bash
git clone https://github.com/Leo-Avelar/n8n-random-node.git
```

### 2) Configure o arquivo `.env` conforme necessário (Opcional)

Siga o modelo do arquivo `.env.example` para criar o arquivo `.env` com as variáveis de ambiente desejadas.

Caso não seja configurado, serão usadas as seguintes variáveis padrão:

```
POSTGRES_DB=n8n
POSTGRES_USER=user
POSTGRES_PASSWORD=password
```

### 3) Execute o comando na pasta raiz do projeto:
```bash
npm start
```
Obs: Esse comando faz o build do projeto, instala as dependências e sobe o n8n em um container docker.

Sendo equivalente a executar os comandos:
``` bash
npm install
npm run build
docker compose up -d
```

### 4) Acesse o n8n em seu navegador:
``` 
http://localhost:5678
```

### 5) No site do n8n, configure a conta de administrador (nome, email e senha)

### 6) Crie um novo workflow e adicione o node Random


</br>

## Para adicionar um novo conector (node):

1) Crie uma pasta dentro de `nodes` com o nome desejado (Ex: `Random`)

2) Crie o arquivo em TypeScript (Ex: Random.node.ts)

3) Adicione o arquivo .svg na mesma pasta (Ex: `random.svg`)

4) Adicione o conector no `package.json` (Ex: `"dist/nodes/Random/Random.node.js"`)

</br>

## Caso precise de um reset completo:

Esse comando irá derrubar os containers e remover o volume do banco de dados, excluindo todos os dados.
```
docker compose down -v
```
Para subir o n8n novamente:
```
npm start
```