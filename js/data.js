export const norm = v => String(v ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().replace(/\s+/g,' ').toUpperCase();
export const key = v => String(v ?? '').trim(); // NEVER parse identifiers as numbers
const aliases = {
 COD_IBGE:['COD_IBGE','CODIGO_IBGE','CD_IBGE','IBGE'], COD_HP:['COD_HP','CODIGO_HP','CD_HP','ID_HP'],
 UF:['UF','SG_UF','SIGLA_UF','ESTADO'], CIDADE:['CIDADE','NOM_CIDADE','NOME_CIDADE','NM_CIDADE','MUNICIPIO','NOM_MUNICIPIO'],
 NUM_CONTRATO:['NUM_CONTRATO','NUMERO_CONTRATO','NR_CONTRATO'], COD_IMOVEL:['COD_IMOVEL','CODIGO_IMOVEL'],
 COD_NODE:['COD_NODE','NODE','CODIGO_NODE'], TOPOLOGIA_GPON:['TOPOLOGIA_GPON'],
 ENDERECO_COMPLETO:['ENDERECO_COMPLETO','ENDERECO','DSC_ENDERECO_COMPLETO'], IND_DT:['IND_DT'],
 DSC_MOTIVO_SITUACAO:['DSC_MOTIVO_SITUACAO'], DSC_SITUACAO_COMERCIAL_VIRTUA:['DSC_SITUACAO_COMERCIAL_VIRTUA']
};
export function field(row,name){if(!row)return undefined;const keys=Object.keys(row);for(const alias of aliases[name]||[name]){const actual=keys.find(k=>norm(k)===norm(alias));if(actual!==undefined)return row[actual];}return undefined;}
export function schema(rows){const names=new Set();for(const row of rows)for(const k of Object.keys(row))names.add(k);return [...names];}
function extract(raw,role){if(Array.isArray(raw))return raw;if(raw&&typeof raw==='object'){
 const candidates=[role,role.toUpperCase(),'data','dados','records','registros','items','rows','result'];for(const name of candidates){const value=Object.entries(raw).find(([k,v])=>norm(k)===norm(name)&&Array.isArray(v));if(value)return value[1];}
 const arrays=Object.values(raw).filter(Array.isArray);if(arrays.length===1)return arrays[0];
 }throw new Error(`Estrutura da base ${role} não reconhecida: esperado array de objetos.`);}
const modificationDates=[];
async function loadFile(path){const response=await fetch(path,{cache:'no-store'});if(!response.ok)throw Error(`HTTP ${response.status}`);const stamp=response.headers.get('Last-Modified');const ms=stamp?Date.parse(stamp):NaN;if(Number.isFinite(ms))modificationDates.push(ms);if(path.toLowerCase().endsWith('.gz')){if(!('DecompressionStream' in window))throw Error('Este navegador não oferece suporte a DecompressionStream para .gz');const stream=response.body.pipeThrough(new DecompressionStream('gzip'));return JSON.parse(await new Response(stream).text());}return response.json();}
export async function loadBases(){let manifest;try{const r=await fetch('./data/manifest.json',{cache:'no-store'});if(r.ok)manifest=await r.json();}catch{}
 const paths=manifest?.bases||{cidade:'./data/cidade.json',hp:'./data/hp.json',venda:'./data/venda.json'};
 const entries=await Promise.all(['cidade','hp','venda'].map(async role=>{const options=Array.isArray(paths[role])?paths[role]:[paths[role]];let last;for(const path of options){if(!path)continue;try{return [role,extract(await loadFile(path),role).filter(v=>v&&typeof v==='object'&&!Array.isArray(v))];}catch(e){last=e;}}throw Error(`Não foi possível carregar ${role} (${options.join(', ')}): ${last?.message||'caminho não configurado'}`);}));return {bases:Object.fromEntries(entries),lastModified:modificationDates.length?new Date(Math.max(...modificationDates)):null,updatedAt:manifest?.updatedAt||null};}
function add(map,k,v){if(!map.has(k))map.set(k,[]);map.get(k).push(v);}
export function buildModel({cidade,hp,venda}){
 const fields={cidade:schema(cidade),hp:schema(hp),venda:schema(venda)};
 for(const [role,needed] of [['cidade',['COD_IBGE','UF','CIDADE']],['hp',['COD_IBGE','COD_HP']],['venda',['COD_HP']]])for(const f of needed)if(!fields[role].some(k=>(aliases[f]||[f]).some(a=>norm(a)===norm(k))))throw Error(`Campo obrigatório ${role}.${f} ausente. Verifique o esquema e os aliases em js/data.js.`);
 const cities=new Map(),sales=new Map(),hpByCity=new Map();
 for(const c of cidade){const id=key(field(c,'COD_IBGE'));if(id&&!cities.has(id))cities.set(id,c);}
 const seenSales=new Map();for(const v of venda){const id=key(field(v,'COD_HP'));if(!id)continue;const signature=JSON.stringify(Object.keys(v).sort().map(k=>[k,v[k]]));if(!seenSales.has(id))seenSales.set(id,new Set());if(seenSales.get(id).has(signature))continue;seenSales.get(id).add(signature);add(sales,id,v);}
 for(const h of hp){const id=key(field(h,'COD_IBGE'));if(id&&cities.has(id))add(hpByCity,id,h);}
 const geo=new Map();for(const [id,records] of hpByCity){if(!records.length)continue;const c=cities.get(id),uf=norm(field(c,'UF')),name=String(field(c,'CIDADE')??'').trim();if(!uf||!name)continue;if(!geo.has(uf))geo.set(uf,[]);geo.get(uf).push({id,name});}
 for(const list of geo.values())list.sort((a,b)=>a.name.localeCompare(b.name,'pt-BR')||a.id.localeCompare(b.id));
 const columns=['cidade','hp','venda'].flatMap(role=>fields[role].map(name=>({id:`${role}.${name}`,role,name})));
 return {cities,sales,hpByCity,geo,columns,stats:{cidade:cidade.length,hp:hp.length,venda:venda.length,hpValid:[...hpByCity.values()].reduce((n,a)=>n+a.length,0)}};
}
export function value(row,col){return row[col.role]?.[col.name];}
