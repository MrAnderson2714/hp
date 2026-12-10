import test from 'node:test';import assert from 'node:assert/strict';import {classify,categories} from '../js/search.js';
test('registro como na captura: nao instalado + desabilitado deve ser amarelo',()=>{const row={DSC_MOTIVO_SITUACAO:'NAO INSTALADO',DSC_STATUS_CONTRATO:'DESABILITADO'};assert.equal(classify(row,null),'yellow');assert.ok(categories.some(([id])=>id==='yellow'));});
