# BPC — Bombeiro Profissional Civil

Site institucional e catálogo de cursos profissionalizantes para Bombeiro Civil.

## ⚙️ Configurações Gerais (`src/config/dados.js`)

Para alterar links, textos e informações do site, edite as variáveis em `src/config/dados.js`:

| Variável | Descrição |
| :--- | :--- |
| `matricula` | Link principal de matrícula (WhatsApp) |
| `localizacoes` | Lista de polos e links do Google Maps |
| `fotos` | Fotos da galeria na página inicial |
| `perguntas` | Perguntas frequentes (FAQ) |
| `rotas` | Links do menu de navegação |
| `rede` | Ícones e links das redes sociais |

## 📚 Gerenciar Cursos (`src/config/cursos.json`)

Para adicionar, editar ou remover cursos, altere o arquivo `src/config/cursos.json` seguindo este padrão:

```json
[
  {
    "nome": "APH",
    "slug": "curso-de-aph",
    "sobre": "Treinamento essencial de Atendimento Pré-Hospitalar.",
    "imagem": "/cursos/logoAphcurso.jpg",
    "preco": 350
  }
]
```

> **Dica:** O campo `slug` define a URL do curso (ex.: `/cursos/curso-de-aph`). Use apenas letras minúsculas, números e hífens, sem espaços ou acentos.

## 🖼️ Banners (`public/banner/`)

Para adicionar ou trocar os banners da página inicial, basta colocar as imagens dentro da pasta `public/banner/`. O site carrega todas automaticamente.

## 🚀 Como rodar o projeto

```bash
# Instalar as dependências
npm install

# Iniciar em modo de desenvolvimento
npm run dev
```
