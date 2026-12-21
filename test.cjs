// Run from the repository root with Node.js 20 or later.
const fs=require('node:fs');
const assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const src=html.split('<script>').at(-1).split('</script>')[0].split('const $=q=>')[0];
const {build,stl,presets,parseProject,serialize,describe,limit,fitBed,profileName,plates}=new Function(src+'\nreturn {build,stl,presets,parseProject,serialize,describe,limit,fitBed,profileName,plates}')();
function checkMesh(model){
 const bytes=stl(model), view=new DataView(bytes.buffer);
 const n=view.getUint32(80,true);
 assert.equal(84+n*50,bytes.length);
 const points=new Map(),edges=new Map();
 let vol=0;
 for(let offset=84;offset<bytes.length;offset+=50){
  const vertices=[12,24,36].map(p=>[0,4,8].map(k=>view.getFloat32(offset+p+k,true)));
  const ids=vertices.map(v=>{
   const key=v.join(',');
   if(!points.has(key))points.set(key,points.size);
   return points.get(key);
  });
  const [a,b,c]=vertices,u=b.map((x,j)=>x-a[j]),v=c.map((x,j)=>x-a[j]);
  const normal=[0,1,2].map(j=>u[(j+1)%3]*v[(j+2)%3]-v[(j+1)%3]*u[(j+2)%3]);
  assert.ok(Math.hypot(...normal)>0,'Degenerate STL triangle');
  vol+=normal.reduce((sum,z,j)=>sum+z*a[j],0)/6;
  for(let j=0;j<3;j++){
   const x=ids[j],y=ids[(j+1)%3],key=Math.min(x,y)*10000000+Math.max(x,y);
   const count=edges.get(key)??0,bit=x<y?1:2;
   assert.ok(!(count&bit),'Duplicate directed edge');
   edges.set(key,count|bit);
  }
 }
 for(const count of edges.values())assert.equal(count,3,'Open edge');
 assert.equal(points.size-edges.size+n,2,'Unexpected topology');
 assert.ok(vol>0 && Math.abs(vol-model.volume)<model.volume*.0001,'Volume mismatch');
}
let count=0;
function test(s){
 const m=build(s);
 assert.ok(Math.max(m.worst,m.baseWorst)<=Math.atan(limit(s))*180/Math.PI+.021);
 assert.deepEqual(parseProject(serialize(s)),s);
 for(const en of [true,false]){
  const fields=describe(s,m,en);
  assert.ok(!fields.join('').match(/undefined|NaN|Infinity/));
  assert.ok(fields[3].startsWith('#')&&!fields[2].includes('#'));
 }
 checkMesh(m);count++;
}
for(const s of presets)test(s);
for(let pattern=0;pattern<8;pattern++){
 for(const [front,back,outer,tip,layer] of [[15,62,0,.4,.28],[51,51,6,.6,.32],[53,12,10,.4,.2]]){
  test({...presets[0],pattern,front,back,outer,inner:0,tip,layer,pitch:8,relief:1.6});
 }
}
const {classic,tip,layer,...model}=presets[1];
const legacy=parseProject(JSON.stringify({format:'Fachform',version:1,model}));
assert.ok(legacy.classic);
const m=build(legacy);
assert.deepEqual(m.dimensions,[218.4,62.2,60]);
assert.equal(m.count,33);
checkMesh(m);
assert.throws(()=>parseProject('{}'));
assert.throws(()=>build({...model,classic,tip,layer,rows:[]}));
assert.throws(()=>build({...model,classic,tip,layer,wall:-1}));
console.log(count+' optimized models and the 33-compartment legacy model passed.');
// Plate fit must consider the actual relief envelope and machine-specific keep-outs.
const fit=(dims,name='P1S',gap=3)=>fitBed(dims,{name,gap});
assert.ok(fit([232,250,250]).ok);
assert.ok(!fit([232.01,250,250]).ok);
assert.ok(!fit([240,240,40]).ok);
assert.ok(fit([240,240,40],'A1').ok);
assert.ok(fit([250,232,40]).turn);
assert.ok(fit([225,225,100]).shifted);
assert.ok(!fit([20,20,250.1]).ok);
assert.ok(fit([174,174,180],'A1 mini').ok);
assert.ok(!fit([174.1,120,180],'A1 mini').ok);
assert.ok(fit([180,180,180],'A1 mini',0).ok);
assert.ok(!fit([180,180,181],'A1 mini',0).ok);
assert.ok(!fit([250,250,250],'P2S').ok);
assert.ok(!fit([317,317,320],'H2D',0).ok);
assert.ok(fit([150,303,320],'H2D').ok);
assert.throws(()=>fit([0,5,10]));
assert.throws(()=>fit([30,30,30],'unknown'));
assert.equal(profileName('{"printer_settings_id":"Bambu Lab A1 mini 0.4 nozzle"}'),'A1 mini');
assert.throws(()=>profileName('{"printer_model":"unknown"}'));
let testBox={...presets[4],rows:[{d:40,widths:[170]}],pattern:0};
assert.ok(fit(build(testBox).dimensions,'A1 mini').ok);
assert.ok(!fit(build({...testBox,pattern:1}).dimensions,'A1 mini').ok);
for(const [name,[width,depth,height]] of Object.entries(plates)){
 assert.ok(!fit([width+1,depth+1,10],name,0).ok);
 assert.ok(!fit([30,30,height+1],name,0).ok);
 for(const gap of [0,3,10]){
  for(const w of [40,174,180,228,232,238,240,250,256,300,310,320]){
   for(const d of [50,178,225,231,236,249,254,307,319]){
    let f=fit([w,d,30],name,gap);
    if(!f.ok)continue;
    const {x,y,L,R,zone}=f;
    assert.ok(x>=L+gap&&x+f.w<=R-gap&&y>=gap&&y+f.d<=depth-gap);
    if(zone)assert.ok(x>=zone[2]+gap||x+f.w<=zone[0]-gap||y>=zone[3]+gap||y+f.d<=zone[1]-gap);
   }
  }
 }
}
console.log('Plate placement and export dimensions verified on '+Object.keys(plates).length+' printer profiles.');

// Bathroom shelf: check the actual rear plane and area, not only the bounding box.
const shelf=presets[8],bath=build(shelf);
assert.equal(bath.count,5);
assert.ok(fit(bath.dimensions).ok&&!fit(bath.dimensions,'A1 mini').ok);
function rearArea(mesh){
 let area=0;
 for(const f of mesh.faces){
  const [a,b,c]=f;
  if(f[4]>.999999 && [a,b,c].every(p=>Math.abs(p[1]-mesh.D)<1e-6)){
   area+=Math.abs((b[0]-a[0])*(c[2]-a[2])-(c[0]-a[0])*(b[2]-a[2]))/2;
  }
 }
 return area;
}
const contact=(bath.W-2*shelf.outer)*(shelf.back-shelf.foot);
assert.ok(Math.abs(rearArea(bath)-contact)<.001);
assert.ok(rearArea(build({...shelf,flatBack:false}))<contact*.3);
assert.ok(describe(shelf,bath,false)[1].includes('hinten 2 × (21,2 × 21,4 mm)'));
assert.ok(describe(shelf,bath,true)[1].includes('Flat back for adhesive strips'));
const split=(front,parts)=>({front,parts});
const divided={widths:[51,63,24,44],d:60,splits:[split(20,3),split(43,2),split(10,1),split(24,2)]};
for(const outer of [0,2,10,30])for(const flatBack of [false,true]){
 const variant={...shelf,front:38,back:65,outer,flatBack,band:3,rows:[divided,...shelf.rows]};
 assert.equal(build(variant).count,17);
 test(variant);
}
for(const bad of [{band:0},{band:null},{flatBack:1},{band:21},{rows:[{...divided,splits:[]}]}]){
 assert.throws(()=>parseProject(serialize({...shelf,...bad})));
}
for(const [front,parts] of [[57,2],[5,1],[32,0],[32,13],[25,8],[30,1.5]]){
 const row={...shelf.rows[0],splits:[null,split(front,parts),null]};
 assert.throws(()=>build({...shelf,rows:[row]}));
}
console.log('Rear plane, divided compartments, project and mesh tests passed.');
assert.equal(serialize(parseProject(serialize(shelf))),serialize(shelf),'Preset selection must survive reloading');
