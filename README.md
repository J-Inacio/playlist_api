# Playlist API 🎧

Esta é uma API REST simples desenvolvida para o gerenciamento de playlists de música. O objetivo principal deste projeto foi o **estudo e aprendizado** prático do desenvolvimento de APIs utilizando a plataforma Node.js e o framework Express.

> [!NOTE]
> **Projeto de Estudo:** Este é um projeto simplificado para fins de aprendizado. Para manter o foco nos conceitos de roteamento, controladores e estrutura de uma API, todos os dados são armazenados **temporariamente em memória** (isto é, as alterações são perdidas ao reiniciar o servidor) e não há integração com um banco de dados persistente.

---

## 🛠️ Tecnologias Utilizadas

- **[Node.js](https://nodejs.org/)** (Ambiente de execução Javascript runtime)
- **[Express](https://expressjs.com/)** (Framework web minimalista para Node.js)
- **[nanoid](https://github.com/ai/nanoid)** (Biblioteca para geração de IDs únicos e compactos)

---

## 📂 Estrutura do Projeto

A aplicação segue uma estrutura básica e organizada de MVC (Model-View-Controller) simplificada para APIs:

```text
src/
├── controllers/      # Lógica de controle e regras de negócio da API
├── models/           # Estruturas de dados em memória e manipulação de dados
├── routes/           # Definição dos endpoints e rotas da aplicação
└── server.js         # Inicialização do servidor Express
```

---

## 🚀 Como Executar o Projeto

Certifique-se de ter o **Node.js** instalado em sua máquina.

1. **Instale as dependências:**
   ```bash
   npm install
   ```

2. **Inicie o servidor de desenvolvimento:**
   O script de inicialização utiliza a flag `--watch` do Node.js para reiniciar automaticamente o servidor quando houver alterações no código:
   ```bash
   npm run init
   ```

3. O servidor estará rodando em `http://localhost:3000`.

---

## 📡 Endpoints da API

A API expõe os seguintes endpoints para gerenciamento das playlists:

| Método | Endpoint | Descrição |
| :--- | :--- | :--- |
| **GET** | `/playlists` | Retorna todas as playlists cadastradas |
| **GET** | `/playlists/:id` | Retorna os detalhes de uma playlist específica pelo ID |
| **POST** | `/playlists` | Cria uma nova playlist |
| **PUT** | `/playlists/:id` | Atualiza o nome ou as tags de uma playlist existente |
| **DELETE** | `/playlists/:id` | Remove uma playlist pelo ID |
| **POST** | `/playlists/:playlistId/musics` | Adiciona uma música a uma playlist específica |
| **DELETE** | `/playlists/:playlistId/musics/:musicId` | Remove uma música específica de uma playlist |

### Exemplo de Payload para Criação de Playlist (`POST /playlists`)

```json
{
  "playlistName": "Minha Playlist Favorita",
  "tags": ["Rock", "Indie"],
  "musics": [
    {
      "title": "Song Title",
      "year": "2023-01-01",
      "artist": "Artist Name",
      "album": "Album Name"
    }
  ]
}
```

### Exemplo de Payload para Adicionar Música (`POST /playlists/:playlistId/musics`)

```json
{
  "title": "Song Title",
  "year": "2023-01-01",
  "artist": "Artist Name",
  "album": "Album Name"
}
```
