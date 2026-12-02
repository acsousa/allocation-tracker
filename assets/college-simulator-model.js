const CollegeSimulatorModel=(()=>{
 const defaults={currentAge:2,savings:25000,annualCost:35000,annualContribution:6000,costBasis:'today',startAge:18,years:4,costGrowthPct:4,inflationPct:2.5,glide:'moderate',contributionMode:'fixed',continueContributions:false};
 const limits={currentAge:[0,25],savings:[0,10000000],annualCost:[0,1000000],annualContribution:[0,1000000],startAge:[15,25],years:[1,10],costGrowthPct:[0,20],inflationPct:[0,10]};
 function validate(input){const value={},errors={};for(const [k,[lo,hi]] of Object.entries(limits)){const raw=input?.[k],n=Number(raw);if(raw==null||typeof raw==='boolean'||String(raw).trim()===''||!Number.isFinite(n)||n<lo||n>hi||(['currentAge','startAge','years'].includes(k)&&!Number.isInteger(n)))errors[k]=`Enter ${lo}–${hi}${['currentAge','startAge','years'].includes(k)?' in whole years':''}.`;else value[k]=n;}
 for(const [k,choices] of Object.entries({costBasis:['today','college'],glide:['moderate','aggressive','conservative'],contributionMode:['fixed','inflation']})){if(!choices.includes(input?.[k]))errors[k]='Choose an available option.';else value[k]=input[k];}
 if(typeof input?.continueContributions!=='boolean')errors.continueContributions='Choose whether to continue contributions.';else value.continueContributions=input.continueContributions;
 if(value.currentAge>=value.startAge+value.years)errors.currentAge='The plan must include at least one remaining college year.';
 return {valid:!Object.keys(errors).length,value,errors};}
 function config(input,options={}){const checked=validate(input);if(!checked.valid)throw Error(Object.values(checked.errors).join(' '));const v=checked.value,currentYear=options.currentYear??new Date().getFullYear(),paths=options.paths??10000;if(!Number.isInteger(currentYear)||currentYear<1900||currentYear>2200||!Number.isInteger(paths)||paths<1||paths>10000)throw Error('Invalid simulation settings');
 const birthYear=currentYear-v.currentAge,estimateYear=v.costBasis==='college'?birthYear+v.startAge:currentYear;
 const schedule=collegeCostSchedule({amount:v.annualCost,estimateYear,growthPct:v.costGrowthPct,inflationPct:v.inflationPct,currentYear,birthYear,startAge:v.startAge,years:v.years});
 const bands=GLIDE_PRESETS[v.glide].bands;
 return {startBal:v.savings,currentAge:v.currentAge,startAge:v.startAge,years:v.years,annualCost:v.annualCost,annualContrib:v.annualContribution,contribGrowth:v.contributionMode==='inflation'?0:1/(1+v.inflationPct/100)-1,continueContributions:v.continueContributions,...schedule,paths,seed:24680,deterministic:!!options.deterministic,msByAge:age=>{const band=bands.find(b=>age>=b.ageFrom&&age<=b.ageTo)||bands.at(-1),map={stocks:'us_large',bonds:'us_bond',cash:'cash'};return blendMuSigma(Object.fromEntries(Object.entries(band.targets).map(([k,n])=>[map[k],n])));}};}
 function run(input,options={}){const v=validate(input).value,cfg=config(input,options),result=runCollegeProjection(cfg),year=options.currentYear??new Date().getFullYear();return {...result,input:v,currentYear:year,bills:cfg.bills.filter(b=>b.age>=v.currentAge),bands:result.bands.map(b=>Object.fromEntries(Object.entries(b).map(([k,n])=>[k,k==='age'?n:n*Math.pow(1+v.inflationPct/100,b.age-v.currentAge)]))),paths:cfg.paths,allocation:GLIDE_PRESETS[v.glide].bands};}
 return {defaults,validate,config,run};
})();
globalThis.CollegeSimulatorModel=CollegeSimulatorModel;
if(typeof module!=='undefined')module.exports=CollegeSimulatorModel;
