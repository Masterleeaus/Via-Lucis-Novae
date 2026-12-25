// Explicit, local-only path import. Never accepts inferred beliefs or unknown fields.
export const VALUES=Object.freeze(['Truth','Compassion','Freedom','Hope','Sustainability']);
export function validatePath(input){
 if(!input||typeof input!=='object'||Array.isArray(input)||!Array.isArray(input.values)||typeof input.reflection!=='string'||input.reflection.length>10000)throw new RangeError('Invalid path');
 if(input.schemaVersion!==undefined&&input.schemaVersion!==1)throw new RangeError('Unsupported path version');
 if(input.values.length>VALUES.length||input.values.some(v=>!VALUES.includes(v))||new Set(input.values).size!==input.values.length)throw new RangeError('Invalid values');
 return {schemaVersion:1,values:[...input.values],reflection:input.reflection};
}
export function parsePath(raw){
 if(typeof raw!=='string'||raw.length>65536)throw new RangeError('Path file too large');
 return validatePath(JSON.parse(raw));
}
