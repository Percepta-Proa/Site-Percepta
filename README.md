# Percepta

Site de apresentação do projeto Percepta. A abertura usa a rolagem para aproximar os elementos visuais e revelar quatro pastas com o conceito, a pesquisa, as telas do protótipo e informações sobre uso e dados.

[Acesse o site publicado](https://percepta-apresentacao.teodoro-lucas-dev.chatgpt.site/)

## Como rodar

Use Node.js 22.12 ou superior e npm. Na raiz do repositório, execute:

```sh
npm ci
npm run dev
```

Abra [http://127.0.0.1:4188](http://127.0.0.1:4188/). Para compilar e conferir a versão de produção:

```sh
npm run build
npm run preview
```

A compilação verifica os tipos e gera a pasta `site/`. Para hospedar a versão estática, publique o conteúdo dessa pasta, incluindo `index.html` e `assets/`.

## Estrutura

| Caminho | Responsabilidade |
| --- | --- |
| `index.html` e `src/main.tsx` | Documento de entrada e inicialização do React. |
| `src/site.tsx` | Composição da página, navegação e seções. |
| `src/components/ui/` | Túnel em perspectiva e pastas de vidro reutilizáveis. |
| `src/components/project-archive.tsx` | Visualizador do PDF, galeria de telas e reprodução do vídeo. |
| `src/components/chameleon.tsx` | Camaleão interativo com opções de cores e controle de mistura. |
| `src/components/practice.tsx` | Demonstração guiada com reflexão e diário local. |
| `src/lib/archive-data.ts` | Organização dos conteúdos das quatro pastas. |
| `src/lib/navigation.ts` | Navegação até a cena que revela as pastas. |
| `src/styles.css` e `src/archive.css` | Identidade visual, responsividade e estilos do visualizador. |
| `public/assets/` | Artes da marca e materiais apresentados no site. |
| `vite.config.ts` | Configuração do Vite, integração do Tailwind e saída estática. |

O site usa React, TypeScript, Vite, Tailwind CSS e Motion. A preferência por movimento reduzido oferece uma abertura estática com acesso direto às pastas.

## Materiais e demonstração

A pasta `public/assets/project/` contém a apresentação de 14 páginas, 11 telas extraídas da gravação do protótipo e os vídeos usados no visualizador. A demonstração guiada salva as observações no armazenamento local do navegador. As análises apresentadas nos materiais são simulações do protótipo.
