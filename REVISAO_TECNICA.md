# Revisão técnica contra a especificação

| Item | Avaliação |
|---|---|
| Carregamento de JSON e JSON.GZ | Implementado; depende dos caminhos reais |
| Análise de todos os campos reais | Pendente: bases não disponíveis neste ambiente |
| HP INNER JOIN CIDADE | Implementado por chave textual não vazia |
| HP LEFT JOIN VENDA | Implementado, inclusive HP sem venda |
| Múltiplas vendas distintas | Implementado; deduplicação de linhas comerciais idênticas |
| UF e cidade iniciais | Implementado |
| Busca única com LOCALIZAR e Enter | Implementado |
| Contrato, HP e imóvel exatos | Testado com dados sintéticos |
| Node, topologia, endereço e IND_DT parciais | Testado com dados sintéticos |
| Limpeza e isolamento geográfico | Implementado; teste de isolamento lógico |
| Cores e prioridade comercial | Testado com dados sintéticos |
| Colunas configuráveis e persistência | Implementado; teste visual pendente |
| Ordenação e paginação | Implementado; teste visual pendente |
| Responsividade | CSS implementado; teste em dispositivos pendente |
| Performance de grandes bases | Índices e paginação implementados; benchmark real pendente |
| Segurança na renderização | textContent; ausência de HTML vindo dos JSON |
| GitHub Pages | Estrutura compatível; deploy real não verificado |

## Pontos que exigem atenção
1. `data/manifest.json` deve apontar para arquivos que realmente existam. O pacote não inclui os dados originais.
2. Duplicatas conflitantes em CIDADE por COD_IBGE exigem resolução de negócio antes da homologação.
3. Uma pesquisa por campo do HP retorna suas vendas distintas; uma pesquisa por contrato retorna apenas as vendas cujo contrato corresponde, salvo se outro campo da mesma linha também corresponder ao termo.
4. A pesquisa parcial percorre os HPs da cidade e suas vendas em memória. Para milhões de registros, considerar Worker e índices invertidos.
5. O carregamento em `file://` não funciona: usar HTTP(S).
6. O endereço remoto não pôde ser diagnosticado diretamente devido a bloqueio de acesso do ambiente; não atribuir causa específica sem inspecionar os erros de rede e console no navegador.
