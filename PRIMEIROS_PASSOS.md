# Bem-vindo ao Next.js - Primeiros Passos 🚀

## O que foi criado?

Seu projeto Next.js foi inicializado com a seguinte estrutura:

```
refbible/
├── src/
│   ├── app/                    # Rotas da aplicação (App Router)
│   │   ├── layout.js          # Layout principal (HTML wrapper)
│   │   ├── page.js            # Página inicial (/)
│   │   └── globals.css        # CSS global
│   ├── components/             # Componentes React (você criará aqui)
│   └── pages/                  # Se preferir usar Pages Router (opcional)
├── public/                      # Arquivos estáticos (imagens, ícones)
├── package.json                # Dependências do projeto
├── tailwind.config.js          # Configuração do Tailwind CSS
├── next.config.js              # Configuração do Next.js
└── README.md                    # Documentação original
```

## Conceitos Essenciais do Next.js

### 1. **App Router vs Pages Router**
- Você está usando **App Router** (padrão moderno)
- Arquivos em `src/app/` definem rotas automaticamente
- `page.js` dentro de uma pasta = URL dessa pasta
- Exemplo: `src/app/quiz/page.js` = `/quiz`

### 2. **Layout.js**
- Arquivo especial que embrulha todas as páginas
- Ideal para header, footer, navegação
- Componentes dentro dele aparecem em todas as rotas

### 3. **Components**
- Componentes React reutilizáveis
- Você criará componentes do quiz aqui
- Exporta e importa em qualquer página

### 4. **Tailwind CSS**
- Já vem instalado!
- Use classes CSS direto no HTML: `<div className="text-blue-500">`
- Sem precisar de arquivo CSS separado

## Próximos Passos para Aprender

### Passo 1: Entender a página inicial
1. Abra `src/app/page.js`
2. Veja como é um componente React
3. Note o uso de `className` (React) em vez de `class` (HTML)

### Passo 2: Criar a estrutura de minigames
1. Crie pasta `src/app/quiz/` 
2. Dentro dela, crie `page.js`
3. Isso criará a rota `/quiz`

### Passo 3: Criar seu primeiro componente
1. Crie arquivo `src/components/QuizGame.js`
2. Exporte um componente React básico
3. Importe e use em `src/app/quiz/page.js`

## Como Rodar o Projeto

```bash
npm run dev
```

Depois acesse: **http://localhost:3000**

## Estrutura que você PRECISA criar para o Quiz

```
src/
├── app/
│   ├── quiz/
│   │   └── page.js          # Página do quiz
│   └── page.js              # Página inicial com menu
├── components/
│   ├── QuizGame.js          # Lógica principal do quiz
│   ├── Question.js          # Componente de pergunta
│   ├── Result.js            # Componente de resultado
│   └── Navigation.js        # Menu de minigames
```

## Dicas Importantes

1. **Componentes funcionais**: Use `export default function NomeComponente() { ... }`
2. **Arquivo de dados**: Crie `src/data/quizQuestions.js` para suas perguntas
3. **Estado**: Use `const [state, setState] = useState(initialValue)` (já importado automaticamente)
4. **Rotas**: Novo arquivo/pasta em `app/` = nova rota automaticamente

## Próximo: Abra o terminal e rode:
```bash
npm run dev
```

Depois diga-me quando o servidor estiver rodando e vamos criar o primeiro componente juntos!
