# THEOKRATÍA — Entre o Sagrado e o Poder

Exposição de Ensino Religioso sobre Estado Teocrático para o Grupo 3. Os vinte slides têm seis capítulos, um quiz de oito questões e roteiros de fala em português brasileiro.

## Abrir no computador da escola

Na distribuição ZIP, extraia **toda a pasta** e abra `index.html` em um navegador moderno. Mapas, imagens, fontes, perguntas e roteiros acompanham os arquivos. Para uma apresentação em outro computador, leve a pasta completa. A consulta aos sites de referência exige internet.

Também é possível servir a pasta que contém `index.html` com `python -m http.server 8000` (Windows) ou `python3 -m http.server 8000` e abrir http://localhost:8000. No repositório de desenvolvimento, a pasta a servir é `dist/`. Não há compilação, instalação de pacotes ou cadastro.

Ao usar HTTPS ou localhost, mantenha a primeira visita aberta até **Ferramentas → Visualização** indicar “Disponível offline”. Depois, o navegador poderá reabrir a exposição sem internet se os dados do site forem preservados. Pela abertura direta de `index.html`, todo o conteúdo já vem no ZIP.

## Antes de apresentar

1. Abra **Ficha do grupo**, preencha os dados acadêmicos e, na aba **Integrantes**, informe a quantidade e os nomes na ordem de fala.
2. Em **Distribuição**, distribua os slides automaticamente ou escolha uma pessoa por slide. Salve a ficha. Os dados permanecem no navegador utilizado. O arquivo distribuído começa com a ficha em branco.
3. Em **Ferramentas**, escolha o percurso completo (20 slides, aproximadamente 18–25 min) ou resumido (12 slides, aproximadamente 10–12 min). Os capítulos, o índice e endereços como `#slide-8` continuam acessíveis nos dois modos.
4. Abra **Modo apresentador**. No Windows, use **Win + P → Estender**, leve a janela principal ao projetor e deixe o painel de fala no notebook. As notas ficam na janela do apresentador. Em espelhamento, o projetor reproduz a janela visível no computador.
5. Ajuste a estimativa em minutos e revise as falas, o responsável e a próxima transição. O cronômetro começa em **Iniciar apresentação** ou pelo painel do apresentador. É possível pausá-lo e zerá-lo.

## Navegação e impressão

| Comando | Ação |
| --- | --- |
| → ou Espaço | Avançar na sequência escolhida |
| ← | Voltar |
| Início / Fim | Capa / Referências |
| I / P | Índice / Janela do apresentador |
| F / Esc | Alternar tela cheia / sair da tela cheia |
| H | Ocultar ou mostrar controles |
| Gesto horizontal | Avançar ou voltar no celular |

**Ferramentas → Imprimir ou salvar PDF** prepara vinte páginas horizontais com quadros e respostas estáticas. Escolha **Salvar como PDF** ou uma impressora, desative os cabeçalhos e rodapés do navegador e permita os gráficos de fundo. O navegador também aceita Ctrl + P. Os links, a busca e o quiz interativo ficam disponíveis na versão web.

## Alterar o projeto e publicar no GitHub Pages

- `src/content.js` contém títulos, capítulos, sínteses, roteiros e referências.
- `src/exhibits.js` contém os dados e as atividades dos slides 2–15. `src/learning.js` reúne as curiosidades, o glossário, as questões e as reflexões.
- `src/app.js` coordena a navegação, o teclado e a impressão. O painel privado e a ficha ficam em `src/presenter.js`.
- Fotografias e cartografia estão em `assets/`. As fontes e suas licenças ficam em `assets/fonts/`. A lista de créditos está em `assets/credits.js` e no slide 20.
- Depois de alterar conteúdos, rode `python3 atualizar-offline.py` na pasta que contém `index.html` para atualizar a versão e o inventário do cache.
- No GitHub, crie um repositório e envie o **conteúdo da pasta extraída** à raiz da branch `main`, de modo que `index.html` fique na raiz. Outra opção é colocar esse conteúdo em `docs/`.
- Em **Settings → Pages → Build and deployment**, selecione **Deploy from a branch**. Escolha `main` e `/(root)`, ou `/docs` para a segunda opção. Salve e, após a publicação, abra **Visit site**. A disponibilidade depende do plano e da visibilidade do repositório.

Documentação do GitHub: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
