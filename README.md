# Consulta Integrada de HP 1.4.0

## Alterações
- Cabeçalho com **ATUALIZAÇÃO DD/MM/YYYY**: usa a data HTTP `Last-Modified` mais recente dos três arquivos de dados efetivamente carregados. Se o servidor não fornecer a data, exibe `Não informada` em vez de inventar uma data.
- Opcionalmente, informe `"updatedAt":"2026-12-10"` no nível principal de `data/manifest.json` quando o upload tiver uma data oficial controlada pelo publicador. Essa data prevalece sobre o cabeçalho HTTP.
- Legendas interativas com contagem de todos os resultados da pesquisa, antes do filtro por situação. Clique para ocultar/exibir uma categoria; o total exibido e a paginação são atualizados. As contagens continuam fixas durante a alternância para evitar confusão.
- Preservados: pesquisa única, joins, seleção de colunas, arrastar cabeçalhos, detalhes verticais e paginação até 500.

## Publicação
**Este pacote contém o código completo, mas não contém os JSON originais da versão 1.3.0.** Ao atualizar o repositório `hp`, mantenha `data/cidade.json`, `data/hp.json.gz` e `data/venda.json` existentes, substituindo somente os arquivos de código e documentação. Faça backup antes.

Os caminhos esperados estão em `data/manifest.json`. O site requer HTTP(S) e é compatível com GitHub Pages.

**Segurança:** GitHub Pages é público; não publique dados restritos de contratos, clientes ou endereços sem autorização.
