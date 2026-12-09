# Consulta Integrada de HP

## Instalação
1. Coloque os três arquivos originais JSON ou JSON.GZ em `data/`, **sem modificar seu conteúdo**.
2. Ajuste `data/manifest.json` com os caminhos reais, inclusive se estiverem fora de `data/`. A ordem dos caminhos representa alternativas; o primeiro existente será carregado.
3. Publique `index.html`, `css/`, `js/` e `data/` em GitHub Pages (Settings > Pages > Deploy from branch). Não abra `index.html` via `file://`: use HTTP(S).
4. Se os nomes de campos forem diferentes, ajuste somente `aliases` em `js/data.js` após verificar os dados reais.

## Regras
- HP INNER JOIN cidade por COD_IBGE e HP LEFT JOIN venda por COD_HP.
- IDs são comparados como texto sem conversão numérica. JSON que já codificou um ID como número perde zeros à esquerda antes de chegar ao navegador; corrigir na fonte é necessário.
- Cidades são indexadas por COD_IBGE; a primeira linha por código é usada se houver duplicatas. Vendas exatamente idênticas são deduplicadas por conteúdo completo; vendas distintas são mantidas.
- Pesquisa exata: NUM_CONTRATO, COD_HP, COD_IMOVEL. Parcial: COD_NODE, TOPOLOGIA_GPON, ENDERECO_COMPLETO, IND_DT. A pesquisa avalia tanto HP quanto vendas vinculadas, quando os campos existirem.
- Uma linha é criada para cada HP × venda distinta, ou uma linha de HP sem venda. O match é aplicado a cada linha, sem repetir linhas pelo número de campos coincidentes.
- A tabela lista todos os campos originais com prefixo da origem; a exibição mantém o valor original.
- Preferências de colunas são as únicas informações persistidas em localStorage.

## Limitações e segurança
- **Não incluir bases restritas em repositório público.** GitHub Pages não restringe acesso aos JSON, mesmo que a interface não os mostre.
- Bases grandes são carregadas em memória no navegador; indexação por cidade e venda reduz custo de junção, mas pesquisas parciais ainda varrem os HPs da cidade selecionada.
- `DecompressionStream` exige navegador moderno para `.gz`.
- Sem acesso aos três arquivos originais, o esquema real, a cardinalidade e o funcionamento com dados de produção **não foram validados**. A aplicação informa campos obrigatórios ausentes.

## Testes
Execute `node --test tests/*.test.mjs` (Node.js 18+) na raiz do projeto. Os testes usam **dados sintéticos apenas para teste**, não são bases de produção. Valide separadamente em GitHub Pages com os JSON reais e todos os cenários de aceitação.
