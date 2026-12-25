export const initialWorld=()=>({budget:12,access:0,choice:0,ecology:0,round:0});
export const options=Object.freeze([
{id:'kitchen',title:'Accessible shared kitchens',cost:4,access:3,choice:1,ecology:1,tradeoff:'Shared infrastructure needs inclusive design and oversight.'},
{id:'grants',title:'Individual grants',cost:3,access:1,choice:3,ecology:0,tradeoff:'Choice expands, but supply barriers may remain.'},
{id:'garden',title:'Community gardens',cost:3,access:1,choice:1,ecology:3,tradeoff:'Land, water and accessible participation are necessary.'},
{id:'transport',title:'Accessible transport',cost:4,access:3,choice:2,ecology:1,tradeoff:'Operating costs and coverage need ongoing review.'}
]);
export function applyChoice(state,id){const o=options.find(x=>x.id===id);if(!o||state.round>=3||state.budget<o.cost)throw new RangeError('Choice unavailable');return {budget:state.budget-o.cost,access:state.access+o.access,choice:state.choice+o.choice,ecology:state.ecology+o.ecology,round:state.round+1};}
