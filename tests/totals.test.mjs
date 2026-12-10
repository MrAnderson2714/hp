import test from 'node:test';import assert from 'node:assert/strict';import {sumVisibleHP} from '../js/totals.js';import {categoryCounts,filterCategories} from '../js/search.js';
const hp1={QTD_DECODER_HD:2,QTD_PONTO_HFC:3,QTD_PONTO_GPON:0},hp2={QTD_DECODER_HD:1,QTD_PONTO_HFC:0,QTD_PONTO_GPON:4};const rows=[{hp:hp1,color:'green'},{hp:hp1,color:'green'},{hp:hp2,color:'blue'}];
test('totais por HP unico mesmo com varias vendas',()=>{assert.equal(sumVisibleHP(rows,'QTD_DECODER_HD'),3);assert.equal(sumVisibleHP(rows,'QTD_PONTO_HFC'),3);assert.equal(sumVisibleHP(rows,'QTD_PONTO_GPON'),4);});
test('totais respondem aos filtros da legenda',()=>{const filtered=filterCategories(rows,new Set(['blue']));assert.equal(sumVisibleHP(filtered,'QTD_DECODER_HD'),1);assert.equal(sumVisibleHP(filtered,'QTD_PONTO_GPON'),4);assert.equal(categoryCounts(rows).green,2);});
test('sem registros retorna zero',()=>assert.equal(sumVisibleHP([],'QTD_DECODER_HD'),0));
