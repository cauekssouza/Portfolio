# Sincronização com PDF do LinkedIn

Esta pasta armazena o arquivo `Profile.pdf` exportado diretamente do LinkedIn para manter o portfólio atualizado automaticamente via GitHub Actions.

## Como atualizar seu portfólio

1. Acesse o seu perfil no **LinkedIn**.
2. Clique no botão **Mais** (*More*) abaixo do título do perfil.
3. Selecione **Salvar em PDF** (*Save to PDF*).
4. Renomeie o arquivo baixado (se necessário) para `Profile.pdf` e substitua `linkedin/Profile.pdf` nesta pasta.
5. Faça `git add linkedin/Profile.pdf`, `git commit` e `git push` para a branch `main`.

## O que acontece automaticamente

- O workflow [`.github/workflows/sync-portfolio.yml`](../.github/workflows/sync-portfolio.yml) é disparado automaticamente em todo `push` para `main` que altere `linkedin/Profile.pdf` (e também pode ser acionado manualmente na aba **Actions → Sync Portfolio from LinkedIn PDF → Run workflow**).
- O script [`scripts/sync_linkedin_pdf.py`](../scripts/sync_linkedin_pdf.py) lê o PDF, atualiza [`src/data/profile.ts`](../src/data/profile.ts) e [`README.md`](../README.md), preservando os **Projetos em Destaque**, os **Principais Destaques** (`JavaScript`, `n8n`, `Python`, `Java`), a estrutura bilíngue **PT / EN** e as tecnologias da stack.
- **Privacidade:** números de telefone e endereços residenciais são filtrados automaticamente e nunca são gravados nos arquivos do repositório.
