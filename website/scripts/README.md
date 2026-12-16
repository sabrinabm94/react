# Firebase Admin Claim

Utilitário local para conceder o Custom Claim booleano `admin: true` a uma conta do Firebase Authentication. O claim é verificado pela aplicação e pelas regras do Firebase para permitir operações administrativas.

## Pré-requisitos

- Node.js e npm instalados.
- Dependências do projeto instaladas com `npm install` (inclui `firebase-admin`).
- Arquivo `.env.local` na raiz do projeto com `VITE_FIREBASE_PROJECT_ID` definido.
- UID da conta existente em **Firebase Console → Authentication → Users**.
- Credencial ADC com permissões administrativas do Firebase Authentication.

## Credenciais

O script usa Application Default Credentials. No PowerShell, pode-se apontar para uma chave de serviço:

```powershell
$env:GOOGLE_APPLICATION_CREDENTIALS = "C:\caminho-seguro\firebase-admin.json"
```

Mantenha a chave fora do repositório, não a compartilhe e não a coloque em `.env.local` ou em variáveis `VITE_*`. Revogue a chave quando terminar de usá-la. Também é possível usar ADC configuradas para uma conta autorizada, sem chave de serviço local.

## Conceder acesso

Execute o comando na raiz do projeto, passando o UID como argumento:

```powershell
npm run admin:grant -- UID_DO_USUARIO
```

Exemplo de fluxo no PowerShell:

```powershell
$env:GOOGLE_APPLICATION_CREDENTIALS = "C:\caminho-seguro\firebase-admin.json"
npm run admin:grant -- "COLE_O_UID_AQUI"
```

O script lê `VITE_FIREBASE_PROJECT_ID` do `.env.local`, busca o usuário pelo UID e atribui `admin: true`, preservando os outros Custom Claims existentes. Se a conta já tiver esse claim, o resultado é idempotente.

Após a execução bem-sucedida, o usuário deve sair e entrar novamente na aplicação para receber um token atualizado. Se o UID não existir, o projeto estiver incorreto ou a credencial não tiver permissões suficientes, o script termina com erro.

## Segurança

- Revise cuidadosamente o UID antes de executar; o claim concede privilégios administrativos.
- Não use este script no navegador nem exponha credenciais de servidor.
- Para remover privilégios, use um procedimento administrativo separado que remova apenas `admin` e preserve outros claims.

# 👩‍💻 Contato

**Sabrina B.**

📧 [sabrinabm94@gmail.com](mailto:sabrinabm94@gmail.com)

🔗 [GitHub](https://github.com/sabrinabm94/about/blob/main/ABOUT-ME.md)

🔗 [LinkedIn](https://www.linkedin.com/in/sabrinabm94/?locale=en_US)
