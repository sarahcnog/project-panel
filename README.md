# Case Studio — painel administrativo de cases

Protótipo funcional para cadastrar cases de portfólio com conteúdo em português e inglês, imagens, etapas do processo e blocos de Key Features. Os dados são armazenados no `localStorage` do navegador. O botão **Exportar ZIP** gera uma pasta independente com `index.html`, `project.json`, imagens e instruções.

## Como testar localmente

1. Descompacte a pasta `case-studio`.
2. Abra `index.html` em um navegador moderno (recomendado: Chrome/Edge).
3. Senha inicial do protótipo: `case1234`.
4. Entre, abra **Insumos** ou crie um projeto, edite os campos PT/EN e teste a prévia e exportação.

O gerador de ZIP usa JSZip por CDN, portanto a exportação exige conexão com a internet.

## Importante sobre privacidade e autenticação

Este é um protótipo estático. A senha `case1234` é apenas um bloqueio visual no navegador; qualquer pessoa com acesso aos arquivos pode inspecionar ou contornar a verificação. O `localStorage` também fica no navegador e não é sincronizado entre dispositivos. **Não publique este painel em um endereço público do GitHub Pages esperando que essa senha proteja seus projetos.**

Para uso privado real, hospede o painel atrás de um serviço de controle de acesso (por exemplo, Cloudflare Access) ou implemente autenticação com backend. O site público exportado não contém o painel administrativo nem os dados de outros projetos.

## Publicar um case

1. No painel, selecione o projeto e clique em **Exportar ZIP**.
2. Descompacte o ZIP.
3. Copie `index.html`, `project.json` e a pasta `assets` para uma pasta do seu repositório, por exemplo `projetos/insumos/`.
4. Faça commit e push. O GitHub Pages servirá `projetos/insumos/` como página estática.
5. Ajuste no HTML exportado o link “Voltar ao portfólio” (`../../`) caso a estrutura de pastas seja diferente.

## Estrutura do painel

- `index.html`: estrutura da aplicação administrativa.
- `styles.css`: estilos responsivos.
- `app.js`: dados, navegação, editor, prévia, armazenamento local e exportação ZIP.
