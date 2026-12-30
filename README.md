# Novo site Contaí

Site institucional estático da Contaí, preservando o HTML original, as 17 páginas de serviços, navegação, identidade visual e efeitos.

## Diagnóstico guiado
O diagnóstico recomenda um serviço com base na área e no desafio selecionados. Ao final, registra nome, empresa, WhatsApp e respostas em `public.diagnostic_submissions` no Supabase e oferece continuidade pelo WhatsApp.

## Supabase
- Projeto: `adoaeydpprwlyynbxzje`
- Edge Function: `contai-diagnostic`
- Endpoint: `https://adoaeydpprwlyynbxzje.supabase.co/functions/v1/contai-diagnostic`
- A chave de serviço é usada somente no ambiente da Edge Function. Nenhuma chave secreta está no HTML ou no GitHub.

## Publicação
O workflow em `.github/workflows/pages.yml` publica somente `index.html` no GitHub Pages a cada push em `main`. Em Settings > Pages, selecione **GitHub Actions** como origem caso ainda não esteja configurada.

## Desenvolvimento local
Abra `index.html` no navegador ou sirva a pasta com qualquer servidor estático.
