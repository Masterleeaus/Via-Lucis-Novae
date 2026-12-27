// Narrative-only gifts and echoes. No scores, power farming, or inference about real people.
const id=x=>typeof x==="string"&&x.trim().length>0;
const origins=new Set(["knowledge","relationship","given","source"]);
const visibility=new Set(["unrevealed","reader-only","protagonist"]);
export function validateGift(gift){
  if(!gift||![gift.id,gift.description,gift.sceneId].every(id)||!origins.has(gift.origin))throw new TypeError("Invalid narrative gift");
  if(gift.origin==="relationship"&&(!id(gift.allyId)||gift.voluntary!==true))throw new TypeError("Relationship gifts must be voluntary and attributed");
  if(gift.origin==="given"&&gift.voluntary!==true)throw new TypeError("Gift requires voluntary giving");
  if(!Array.isArray(gift.requires)||gift.requires.some(x=>!id(x))||new Set(gift.requires).size!==gift.requires.length||gift.requires.includes(gift.id))throw new TypeError("Invalid gift dependencies");
  return true;
}
// Apply authored story consequences, never derive gifts from a kindness tally or a reader profile.
export function receiveGift(state,gift){
  validateGift(gift);
  if(!Array.isArray(state)||state.some(x=>!id(x)))throw new TypeError("Invalid story state");
  if(state.includes(gift.id))return [...state];
  if(!gift.requires.every(x=>state.includes(x)))throw new Error("Missing narrative prerequisite");
  return [...state,gift.id];
}
export function availableCombinations(owned,recipes){
  if(!Array.isArray(owned)||!Array.isArray(recipes)||owned.some(x=>!id(x)))throw new TypeError("Invalid combination input");
  for(const r of recipes)if(!r||![r.id,r.description].every(id)||!Array.isArray(r.requires)||r.requires.length<2||r.requires.some(x=>!id(x))||new Set(r.requires).size!==r.requires.length)throw new TypeError("Invalid combination");
  return recipes.filter(r=>r.requires.every(x=>owned.includes(x))).map(r=>({id:r.id,description:r.description}));
}
// An echo is an authored fictional event, with a reveal gate. Unknowns stay unknown.
export function validateEcho(echo){
  if(!echo||![echo.id,echo.sceneId,echo.surface].every(id)||!visibility.has(echo.visibility)||!["assistance","ordinary","unresolved"].includes(echo.cause))throw new TypeError("Invalid echo");
  if(echo.visibility!=="unrevealed"&&!id(echo.revealMilestone))throw new TypeError("Missing spoiler gate");
  if(echo.cause==="assistance"&&(!id(echo.allyId)||echo.voluntary!==true||!id(echo.hiddenPerspective)||!id(echo.limitation)))throw new TypeError("Assistance needs agency, perspective and limits");
  return true;
}
export function viewEcho(echo,completed=[],audience="reader"){
  validateEcho(echo);
  if(!Array.isArray(completed)||!["reader","protagonist"].includes(audience))throw new TypeError("Invalid echo view");
  const surface={id:echo.id,sceneId:echo.sceneId,surface:echo.surface};
  if(echo.visibility==="unrevealed"||!completed.includes(echo.revealMilestone)||(audience==="protagonist"&&echo.visibility==="reader-only"))return surface;
  return {...surface,cause:echo.cause,...(echo.cause==="assistance"?{perspective:echo.hiddenPerspective,limitation:echo.limitation}:{})};
}
