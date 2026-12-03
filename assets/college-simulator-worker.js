importScripts('/assets/college-simulator-model.js');
self.onmessage=({data})=>{try{self.postMessage({id:data.id,result:CollegeSimulatorModel.run(data.input)});}catch(e){self.postMessage({id:data.id,error:e.message});}};
