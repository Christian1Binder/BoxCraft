// Run from the repository root with Node.js 20 or later.
const fs=require('node:fs');
const assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const src=html.split('<script>').at(-1).split('</script>')[0].split('const $=q=>')[0];
const {build,stl,presets,parseProject,serialize,describe,limit}=new Function(src+'\nreturn {build,stl,presets,parseProject,serialize,describe,limit}')();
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
