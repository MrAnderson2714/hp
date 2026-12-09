# Changelog

## [1.1.0] - 2026-12-09
### Adicionado
- README com instalação, publicação, operação, segurança e roteiro de diagnóstico.
- Registro explícito de pendências de homologação e dependência dos JSON originais.
- Checklist de revisão de conformidade com a especificação.
### Validado
- Testes automatizados de relacionamentos, buscas exatas/parciais, cores e duplicatas com dados sintéticos.
### Pendente
- Diagnóstico da implantação existente e publicação direta: acesso remoto bloqueado neste ambiente.
- Validação de esquemas reais, volume de produção e GitHub Pages.

## [1.0.0] - 2026-12-09
### Adicionado
- Interface HTML/CSS responsiva, filtros geográficos e pesquisa única.
- Índices Map, relacionamentos HP/CIDADE/VENDA e busca integrada.
- Cores por situação, tabela paginada, ordenação e seleção de colunas.
- Manifesto para caminhos JSON/JSON.GZ e testes de regras.

## [1.2.0] - 2026-12-09
### Corrigido
- Mapeamento real CIDADE.CD_IBGE para HP.COD_IBGE.
- Mapeamento real VENDA.CD_HP para HP.COD_HP.
- Identificacao de cidade por CIDADE.NM_CIDADE.
- Preservados todos os arquivos JSON/JSON.GZ originais do pacote recebido.
### Validacao
- Inspecionados 24 registros CIDADE, 217.635 HP e 33.196 VENDA.
- Confirmados 217.635 HP com cidade e 33.117 registros VENDA associados a HP; 79 vendas sem HP correspondente.
- NUM_CONTRATO pesquisado em HP; NR_CONTRATO da VENDA nao e tratado como numero do contrato.
