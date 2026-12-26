// Representative sizes, not universal ranges; fictional layer has no metric.
export const levels=Object.freeze([
 Object.freeze({label:'Human',metres:1.7,display:'1.7 m',note:'Representative adult height; individuals vary.'}),
 Object.freeze({label:'Human hair width',metres:0.00007,display:'70 µm',note:'Illustrative diameter; hair thickness varies.'}),
 Object.freeze({label:'Animal cell',metres:0.00002,display:'20 µm',note:'Representative cell dimension; cell types vary greatly.'}),
 Object.freeze({label:'Bacterium',metres:0.000002,display:'2 µm',note:'Representative bacterial length, not a universal size.'}),
 Object.freeze({label:'Virus particle',metres:0.0000001,display:'100 nm',note:'Illustrative viral particle diameter; viruses vary greatly.'})
]);
export function scaleAt(index){if(!Number.isInteger(index)||index<0||index>=levels.length)throw new RangeError('Invalid scale');return {...levels[index],relative:levels[0].metres/levels[index].metres};}
export function logPosition(metres){if(!Number.isFinite(metres)||metres<levels.at(-1).metres||metres>levels[0].metres)throw new RangeError('Outside ladder');return (Math.log10(levels[0].metres)-Math.log10(metres))/(Math.log10(levels[0].metres)-Math.log10(levels.at(-1).metres));}
export const contactChoices=Object.freeze({permission:'Ask whether contact is welcome. A community may refuse, and that refusal is respected.',translation:'Consider competing interpretations. A translated word may refer to a place, relationship or boundary.',pause:'Allow silence. The absence of a reply is not consent or evidence of hostility.'});
