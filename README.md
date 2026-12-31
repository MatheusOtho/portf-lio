# Matheus Otho

Portfólio bilíngue em português brasileiro e inglês. Para conferir a versão local já gerada, abra [Português](reports/pt.html) ou [English](reports/en.html) no Chrome. Mantenha os dois arquivos na mesma pasta. Eles incluem CSS, monograma, interações, Canvas e os shaders GLSL. Esse modo usa fontes do sistema e WebGL direto, sem o runtime Next, R3F ou GSAP. Mantenha a pasta public ao lado de reports para acessar fotos, logos e currículos offline.

## Desenvolvimento

Use Node 24 e npm. Em uma máquina com acesso ao registro npm, execute na raiz:

```sh
npm install
npm run dev
```

Abra /pt e /en na porta 3000. A raiz usa cookie de escolha explícita, depois Accept-Language e por fim PT. A troca de idioma preserva a seção. Ctrl ou Cmd + K abre a busca. Esc fecha o painel. Menu contém terminal, redução de movimento e diagnóstico. A sequência ↑ ↑ ↓ ↓ ← → ← → B A alterna a paleta secreta.

```sh
npm run lint
npm run check
npm test
npm run flows
npm run visual
npm run gpu
npm run build
npm start
```

O Playwright usa Chrome instalado. CHANNEL permite indicar outro canal disponível. Os testes visuais usam o mesmo componente React renderizado em HTML por scripts/preview.mjs com interceptação das rotas locais. npm run preview serve esse HTML em 127.0.0.1 na porta 4173. npm run offline gera os arquivos em reports. Reinicie o processo após alterações de conteúdo.

## Estrutura e cadastro

- app/Portfolio.tsx contém a composição acessível, textos e contatos. app/Effects.tsx carrega as melhorias de movimento. app/field.ts compartilha GLSL entre app/Scene.tsx e a versão independente. public/ui.js gerencia os controles. public/style.css define o sistema visual.
- content/data.json armazena listas validadas por scripts/manifest.mjs. Pares de texto seguem a ordem PT e EN. Em stack, cada categoria traz o título e grupos com nível seguido das tecnologias. Os códigos 0, 1, 2, 3 e 4 representam estudando, básico, intermediário, avançado e básico em estudo. Traduções de termos usam barra vertical.
- education contém instituição, curso, modalidade ou situação, início e fim. jobs contém empresa, cargo, início, fim e contribuições. Use AAAA-MM ou apenas AAAA para formação sem mês confirmado. Fim vazio em carreira indica vínculo atual. Duração profissional conta os meses de calendário inclusivos. Progresso acadêmico usa meses decorridos somente quando as duas datas têm mês.
- certs recebe emissor, título bilíngue, data ISO ou string vazia e área bilíngue. A filtragem por tipo distingue registro e registro com documento. Não há horas, validade ou categoria profissional inferidas.
- O manifesto app/data.json é gerado antes do desenvolvimento e do build. Não edite o arquivo gerado. Para atualizar manualmente use `node scripts/manifest.mjs`. Remova a entrada na fonte para excluir conteúdo.

### Mídias

Todos os arquivos em public são públicos por URL, inclusive os que a interface não mostra. Publique somente cópias autorizadas e revisadas, sem dados privados ou metadados sensíveis. robots.txt não fornece controle de acesso. Documentos e retrato são ignorados no Git por padrão.

| Caminho em public | Comportamento sem arquivo |
| --- | --- |
| images/profile.webp | Monograma MO |
| resumes/resume-pt.pdf e resumes/resume-en.pdf | Com um arquivo, ambos os idiomas indicam seu idioma real. Com zero, todos os acessos somem |
| certificates/cisco.pdf, huawei.pdf ou senai.pdf na mesma pasta | Mantém o registro sem visualizador. Também aceita .webp |
| projects/identificador.webp | Omite a mídia |

Substitua ou remova o arquivo no caminho previsto e gere o manifesto novamente. A verificação estrutural de PDF e WebP não substitui a revisão manual ou a decodificação integral do arquivo.

### Projetos

content/projects começa vazio. Crie um arquivo .mdx com nome alfanumérico, hífen ou sublinhado. O leitor aceita um subconjunto local e restrito de MDX. A primeira linha exporta um objeto JSON sem ponto e vírgula. Depois vêm dez blocos Markdown, cada um precedido por uma linha com três hífens e separado do conteúdo por linha vazia. Use problema, solução, arquitetura, segurança e resultados em PT e depois a mesma sequência em EN. Não inclua JSX, expressões, links ou imagens no corpo. Informe links HTTPS em link e github e a imagem local em media. Os três são opcionais. Somente referências públicas verificadas devem ser cadastradas.

Exemplo de cabeçalho inativo para documentação:

```mdx
export const project = {"published":false,"title":["Título em português","Title in English"],"type":"Lab","featured":false}
```

type aceita Lab ou Case Study. featured seleciona a faixa de destaques ou a grade. Ative published apenas após revisão. Desative ou remova o arquivo para retirar o projeto. Arquivos inválidos são ignorados e registrados no terminal. Sem projetos válidos a seção e seus acessos são omitidos. Remova também as mídias públicas que não quiser manter.

## Validação local e pendências

- Chrome com Playwright em PT e EN nas dimensões 320×700, 360×800, 720×450, 768×1024 e 1440×900. A largura de 720 simula o espaço disponível a 200% em desktop de 1440. Não houve teste do zoom nativo. Capturas em reports. Corrigidos o CTA de 320 px, a quebra das especialidades e o filtro persistente da paleta.
- Testes de introdução, retorno de foco, Escape, comandos, busca, filtros, âncoras, contato, 404 da prévia, redução de movimento e perda de contexto WebGL. Fixtures temporárias exercitam o manifesto com zero, um e dois currículos, retrato, credencial, conteúdo inválido e um projeto. Os testes não cobrem cada combinação visual de anexos.
- O ambiente bloqueou o registro npm e conexões a localhost. React, TypeScript e Playwright vieram do cache local. ESLint 9 com regras gerais e checagem estrita de Portfolio, field e site passaram. O lint Next, a checagem completa e a compilação de produção permanecem bloqueados. A instalação offline não gerou package-lock.json. Gere e versione o lockfile após a primeira instalação completa. Em seguida use npm ci nas instalações reproduzíveis.
- Ainda é necessário validar em execução o Next App Router, proxy, Tailwind, fontes, ScrollTrigger e React Three Fiber com Drei. A prévia independente valida o GLSL, sem certificar o desempenho dessa integração. Confirme as datas da FIAP antes da publicação. A data do SENAI não foi fornecida.

## GitHub e Vercel

Nada foi publicado. Somente após autorização e validação do build, revise o conteúdo público e o lockfile, envie o código ao repositório escolhido e importe-o na Vercel com preset Next.js, raiz do projeto e comando npm run build. Configure SITE_URL com a origem HTTPS de produção para canonical, hreflang, Open Graph, robots e sitemap. Sem configuração, usa VERCEL_PROJECT_PRODUCTION_URL ou localhost. Ao habilitar a integração GitHub, confirme o branch de produção e as permissões das prévias. Alterações no branch de produção podem disparar deploy automático. Para retirar material já publicado, remova também os arquivos, revise versões anteriores e caches e gere novo deploy autorizado.