const fs=require('node:fs'),path=require('node:path');
const {extractRetirementEngine}=require('./retirement-engine');
const root=path.join(__dirname,'..');
function between(source,start,end){const a=source.indexOf(start),b=source.indexOf(end,a);if(a<0||b<a)throw Error('College engine extraction boundaries changed');return source.slice(a,b);}
function buildCollegeSimulator(source=fs.readFileSync(path.join(root,'app.html'),'utf8')){
 return `(function(){'use strict';\n${extractRetirementEngine(source)}\n${between(source,'function runCollegeProjection(cfg)','/* Run Monte Carlo work')}\n${between(source,'function collegeCostSchedule(','function collegeCostEntry(')}\n${between(source,'const GLIDE_PRESETS = {','// Load a preset track')}\n${fs.readFileSync(path.join(root,'assets/college-simulator-model.js'),'utf8')}\n})();`;
}
module.exports={buildCollegeSimulator};
