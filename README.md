# Consulta Integrada de HP

Dashboard estático para consultar HPs, imóveis, contratos, topologia e disponibilidade técnica/comercial com três bases JSON.

## Status
**Versão 1.1.0, candidata à homologação.** Testes unitários de regras de negócio passaram. **Ainda não homologada com os JSON reais e não publicada automaticamente no GitHub.**

## Como publicar em https://mranderson2714.github.io/hp
1. Faça backup ZIP do repositório atual antes de substituir arquivos.
2. Copie **o conteúdo desta pasta** para a raiz do repositório `hp` (não copie a pasta `hp_dashboard` como subpasta).
3. Preserve os arquivos JSON/JSON.GZ originais do repositório; este pacote **não contém** dados de produção.
4. Confira os caminhos em `data/manifest.json`. O manifesto aceita lista de alternativas para cada base. Se os arquivos reais estiverem em outro local, indique seus caminhos relativos à raiz do site.
5. Faça commit/push na branch usada pelo Pages. Em Settings > Pages selecione `Deploy from a branch`, a branch correta e `/(root)`.
6. Aguarde a publicação e acesse o endereço acima. Em DevTools > Network confirme HTTP 200 para `index.html`, CSS, JS, manifesto e cada JSON; em Console confira erros.
7. Valide o esquema real e os 20 cenários do documento original antes de considerar a versão pronta para produção.

## Funcionamento
- UF e cidade são os únicos controles de consulta exibidos inicialmente; busca aparece após escolher ambos.
- Busca única, acionada por LOCALIZAR ou Enter. IDs de contrato/HP/imóvel: exatos. Node/topologia/endereço/IND_DT: parciais e sem distinção de acento/caixa.
- `HP INNER JOIN CIDADE` por COD_IBGE e `HP LEFT JOIN VENDA` por COD_HP.
- Sem vendas, o HP permanece. Vendas distintas são mantidas; vendas exatamente iguais em todos os campos são consolidadas.
- Cores priorizam bloqueios comerciais, depois técnicos.
- Ordenação, paginação e colunas configuráveis. Apenas a preferência de colunas é salva no navegador.

## Estrutura
- `index.html`: entrada do dashboard.
- `css/style.css`: visual responsivo.
- `js/data.js`: carregamento, validação mínima, aliases e índices.
- `js/search.js`: pesquisa e cores.
- `js/table.js`: tabela e preferências.
- `js/app.js`: eventos e fluxo da interface.
- `data/manifest.json`: caminhos para arquivos existentes.
- `tests/core.test.mjs`: testes com dados sintéticos (não publicados como dados de produção).

## Testar
`npm test` (Node.js 18+). Para executar localmente, utilize um servidor HTTP, como `python3 -m http.server 8000`, e abra `http://localhost:8000/`.

## Pendências para homologação
- Verificar os nomes, tipos, chaves e cardinalidade nas três bases reais.
- Verificar duplicatas de CIDADE por COD_IBGE. A versão atual utiliza a primeira ocorrência, o que exige confirmação de consistência.
- Verificar se identificadores foram serializados como texto; zeros à esquerda já perdidos no JSON não podem ser reconstruídos.
- Testar carregamento, memória e latência com o volume real. Arquivos grandes podem exigir processamento em Web Worker.
- Validar funcionamento em GitHub Pages e dispositivos móveis.

## Segurança
**GitHub Pages é público.** Dados pessoais, contratos e informações comerciais restritas não devem ser publicados em arquivos JSON públicos. Omitir dados da tela não os protege. Para bases restritas, use autenticação e autorização em backend.

## Correcoes 1.2.0 com as bases reais
A base CIDADE utiliza `CD_IBGE`, `NM_CIDADE`, `UF`; HP utiliza `COD_IBGE`, `COD_HP`, `NUM_CONTRATO`; VENDA utiliza `CD_HP`, `NR_CONTRATO`, `IND_DT`. Os aliases em `js/data.js` reconhecem esses nomes sem alterar as bases. `NR_CONTRATO` em VENDA nao equivale a `NUM_CONTRATO` em HP.

**Para publicar:** extraia este pacote e copie o conteudo de `hp_release_1_2_0/` para a raiz do repositorio `hp`, preservando o backup anterior. Os tres arquivos de dados originais estao incluidos neste pacote.
