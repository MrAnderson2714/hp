## [1.5.5] - 2026-12-10
- Corrigido problema de atualização em cache dos módulos JavaScript com identificador de versão nos imports.
- Confirmada regra amarela para DSC_STATUS_CONTRATO = DESABILITADO, inclusive quando DSC_MOTIVO_SITUACAO = NAO INSTALADO.
- Preservada prioridade vermelha de bloqueios técnicos e comerciais.

## [1.5.4] - 2026-12-10
- Nova legenda amarela **Desabilitado** para DSC_STATUS_CONTRATO = DESABILITADO.
- A legenda possui contador e filtro clicável; linhas correspondentes são amarelas.
- Bloqueios comerciais e técnicos permanecem prioritários (vermelho).
- Mantidos os totalizadores QTD_CABLE, QTD_EMTA e QTD_DECODER_HD.

## [1.5.3] - 2026-12-10
- Substituídos os totalizadores por QTD_CABLE, QTD_EMTA e QTD_DECODER_HD, nessa ordem.
- Identificação da versão 1.5.3 no cabeçalho.
- Preservados filtros, somas por HP único, dados originais e demais recursos.

## [1.5.2] - 2026-12-10
- Substituídos os cartões anteriores por três cartões nesta ordem: QTD_PONTO_HFC, QTD_PONTO_GPON, QTD_DECODER_HD.
- Mantidas as somas filtradas, sem duplicar HP com múltiplas vendas.

## [1.5.1] - 2026-12-10
- Localizador ignora pontuação, incluindo : ; , . ( ) / e outros símbolos, tanto no termo quanto nos campos consultados.
- Mantida correspondência integral para contrato, HP e imóvel, sem eliminar zeros à esquerda.
- Mantidos os três totalizadores QTD_DECODER_HD, QTD_PONTO_HFC e QTD_PONTO_GPON: os dois campos solicitados para remoção e inclusão são idênticos.

## [1.5.0] - 2026-12-10
- Totalizadores de QTD_DECODER_HD, QTD_PONTO_HFC e QTD_PONTO_GPON na área de resultados.
- Totais calculados somente nos registros após filtros de legenda, independentemente da página.
- Evitada contagem dupla do mesmo objeto HP quando há várias vendas.
- Legendas clicáveis com contadores; data de atualização no cabeçalho.

## [1.3.0] - 2026-12-09
- Arrastar cabeçalhos da tabela para reorganizar colunas horizontalmente.
- Persistência automática da ordem e seleção de colunas em localStorage.
- Clique ou Enter em uma linha abre detalhes verticais somente das colunas visíveis.
- Paginação de 500 registros adicionada.
- Correção dos aliases reais CD_IBGE, CD_HP e NM_CIDADE mantida.
- Bases originais preservadas sem alteração.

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
