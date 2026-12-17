# React - Company Website

Aplicação web construída com **React 18** para apresentar conteúdo de uma empresa, com autenticação e gerenciamento de conteúdo usando Firebase.

### 🔑 Principais funcionalidades

* 🏢 Páginas de apresentação, serviços, portfólio, clientes, preços e contato
* 🔥 Conteúdo carregado do **Firebase Realtime Database**
* 🖼️ Exibição de imagens por URLs HTTPS externas
* 🔐 Login e área administrativa protegida por autenticação e Custom Claims
* ⚡ Carregamento sob demanda das páginas administrativas e módulos Firebase
* ✅ Testes com **Vitest** e **Testing Library**
* 📱 Layout responsivo com **Bootstrap**
* 🚀 Build e desenvolvimento com **Vite**

---

## Organização do código

- `src/app`: inicialização da aplicação e composição das rotas.
- `src/features`: páginas e componentes agrupados por domínio (`admin`, `auth`, `contact`, `portfolio`, entre outros).
- `src/shared/ui` e `src/shared/layouts`: componentes e estruturas visuais reutilizados.
- `src/shared/services` e `src/shared/contexts`: serviços e contextos compartilhados.
- `src/infrastructure/firebase`: configuração e integração com o Firebase.
- `src/main.jsx`: ponto de entrada do Vite.

Imports internos podem usar o alias `@/` para apontar para `src/`.

---

# 🌐 Aplicação Online

📍 [**website-sabrinabm94.web.app**](https://website-sabrinabm94.web.app)

---

# ⚙️ Executando o Projeto

### Pré-requisitos

- Node.js 20 ou superior
- npm
- Projeto Firebase configurado

### Instalação

```bash
npm install
```

### Configuração do Firebase

Copie o arquivo de exemplo para criar a configuração local:

```powershell
Copy-Item env.sample .env.local
```

Ou, em Bash:

```bash
cp env.sample .env.local
```

Preencha as variáveis `VITE_FIREBASE_*` em `.env.local` com os dados do aplicativo Web no Console do Firebase:

```dotenv
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_DATABASE_URL=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
```

O arquivo `.env.local` é ignorado pelo Git; mantenha nele somente a configuração local. `env.sample` é o modelo sem valores e pode ser versionado.

> ⚠️ As variáveis `VITE_*` são incluídas no JavaScript entregue ao navegador. A configuração do Firebase Web, inclusive a API Key, não é um segredo privado. Não coloque neste arquivo senhas, tokens privados, chaves de service account ou credenciais de servidor.
>
> Proteja os dados com Firebase Security Rules e controle administrativo no servidor. As escritas administrativas deste projeto exigem o Custom Claim `admin: true`. Não confie apenas nas rotas ou na interface do React para autorização.

### Conceder acesso administrativo

Crie primeiro a conta em **Firebase Console → Authentication → Users** e copie o UID. O script abaixo lê o ID do projeto de `.env.local`; a credencial do Admin SDK deve ser fornecida separadamente e nunca armazenada em variáveis `VITE_*`.

No PowerShell, configure uma credencial de servidor autorizada (ou ADC) e passe o UID:

```powershell
$env:GOOGLE_APPLICATION_CREDENTIALS = "C:\caminho-seguro\firebase-admin.json"
npm run admin:grant -- UID_DO_USUARIO
```

Após sucesso, o usuário deve sair e entrar novamente para atualizar o token. Guarde a chave de serviço fora do repositório e revogue-a quando não for mais necessária.

### Ambiente de desenvolvimento

```bash
npm run dev
# ou
npm start
```

O Vite informa o endereço local ao iniciar; por padrão, `http://localhost:5173`. A página de login fica em `/login` e a área administrativa em `/admin/company`.

Nas páginas administrativas, abra **Register list** para editar um registro existente com **edit** ou removê-lo com **x**. Edições e remoções pedem confirmação; para imagens, informe uma URL HTTPS externa.

### Executar testes

```bash
npm test
```

Executar os testes com cobertura:

```bash
npm run test:coverage
```

---

# 🚀 Build e Deploy

### Login no Firebase

```bash
npx firebase-tools login
```

### Build de produção

```bash
npm run build
```

Os arquivos de produção são gerados no diretório `build`.

### Preview local da build

```bash
npm run preview
```

### Deploy no Firebase Hosting

```bash
npx firebase-tools deploy --only hosting
```

### Publicar regras do Realtime Database

Revise e teste as regras antes de publicar:

```bash
npx firebase-tools deploy --only database
```

Para publicar Hosting e regras juntos:

```bash
npx firebase-tools deploy
```

---

# 📦 Gerenciamento de Dependências

## Verificar vulnerabilidades

```bash
# Dependências de produção e desenvolvimento
npm audit

# Somente dependências de produção
npm audit --omit=dev

# Relatório JSON para automação/CI
npm audit --json
```

`npm audit` pode terminar com código diferente de zero quando encontrar vulnerabilidades. Revise os pacotes afetados, a severidade e se são dependências de produção ou desenvolvimento. A auditoria do npm cobre vulnerabilidades conhecidas na árvore de dependências; não substitui uma revisão de segurança do código ou das configurações Firebase.

Para aplicar correções compatíveis com as versões declaradas:

```bash
npm audit fix
```

Depois, revise `package.json` e `package-lock.json`, execute build e testes e rode novamente `npm audit`. Evite `npm audit fix --force` sem revisar as mudanças: pode instalar versões incompatíveis ou introduzir alterações major.

## Atualizar dependências

```bash
npm outdated
npm update
```

Para atualizar Vite ou React Router entre versões major, revise os guias oficiais de migração e valide build e testes antes de publicar.

## Instalar ou remover pacotes

```bash
npm install <pacote>
npm uninstall <pacote>
```

---

# 🛠️ Solução de Problemas

### Problemas de instalação

```bash
npm install
```

Confira as versões instaladas com `node --version` e `npm --version`. Se o npm reportar conflito de peer dependencies, revise a compatibilidade das versões antes de instalar; não use `--legacy-peer-deps` como solução permanente.

### O Firebase não inicializa localmente

Confirme se `.env.local` existe, contém as variáveis `VITE_FIREBASE_*` necessárias e se o servidor Vite foi reiniciado após alterações no arquivo.

---

# 👩‍💻 Contato

**Sabrina B.**

📧 [sabrinabm94@gmail.com](mailto:sabrinabm94@gmail.com)

🔗 [GitHub](https://github.com/sabrinabm94/about/blob/main/ABOUT-ME.md)

🔗 [LinkedIn](https://www.linkedin.com/in/sabrinabm94/?locale=en_US)
