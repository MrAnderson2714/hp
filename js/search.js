import {field,norm,key} from './data.js?v=1.5.5';
const exact=['NUM_CONTRATO','COD_HP','COD_IMOVEL'];
const partial=['COD_NODE','TOPOLOGIA_GPON','ENDERECO_COMPLETO','IND_DT'];
// Remove punctuation for search comparisons only; original identifiers and joins are untouched.
export const normalizeSearch=v=>norm(v).replace(/[\p{P}\p{S}]/gu,'').replace(/\s+/g,' ').trim();
export function matches(h,v,term){const rows=[h,v];return exact.some(name=>rows.some(r=>r&&field(r,name)!=null&&normalizeSearch(field(r,name))===term))||partial.some(name=>rows.some(r=>r&&field(r,name)!=null&&normalizeSearch(field(r,name)).includes(term)));}
export function classify(h,v){const commercial=norm(field(v,'DSC_SITUACAO_COMERCIAL_VIRTUA')??field(h,'DSC_SITUACAO_COMERCIAL_VIRTUA'));const technical=norm(field(h,'DSC_MOTIVO_SITUACAO')??field(v,'DSC_MOTIVO_SITUACAO'));const contractStatus=norm(field(h,'DSC_STATUS_CONTRATO')??field(v,'DSC_STATUS_CONTRATO'));if(['VENDA BLOQUEADA','VENDA NAO LIBERADA'].includes(commercial)||['NAO DISPONIVEL INSTALACAO','BLOQUEADO PELA ENGENHARIA'].includes(technical))return 'red';if(contractStatus==='DESABILITADO')return 'yellow';if(technical==='INSTALADO')return 'green';if(technical==='A INSTALAR')return 'blue';if(['NAO INSTALADO','-3'].includes(technical))return 'white';return 'gray';}
export function search(model,cityId,input){const term=normalizeSearch(input);if(!term||!cityId)return [];const result=[];const c=model.cities.get(cityId);for(const h of model.hpByCity.get(cityId)||[]){const vs=model.sales.get(key(field(h,'COD_HP')))||[null];for(const v of vs)if(matches(h,v,term))result.push({cidade:c,hp:h,venda:v,color:classify(h,v)});}return result;}

export const categories=[['green','Instalado'],['blue','A instalar'],['red','Bloqueado / indisponível'],['yellow','Desabilitado'],['white','Não instalado'],['gray','Não identificado']];
export function categoryCounts(rows){const result=Object.fromEntries(categories.map(([id])=>[id,0]));for(const row of rows)result[row.color]++;return result;}
export function filterCategories(rows,active){return rows.filter(row=>active.has(row.color));}
