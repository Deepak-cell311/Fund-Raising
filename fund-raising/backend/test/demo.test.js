const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const {once}=require('node:events');
const net=require('node:net');
let child,base;
before(async()=>{
  const listener=net.createServer();
  await new Promise(resolve=>listener.listen(0,'127.0.0.1',resolve));
  const port=listener.address().port;
  await new Promise(resolve=>listener.close(resolve));
  base='http://127.0.0.1:'+port;
  child=spawn(process.execPath,['server.js'],{cwd:require('node:path').join(__dirname,'..'),env:{PATH:process.env.PATH,PORT:String(port),HOST:'127.0.0.1',FRONTEND_ORIGINS:'http://127.0.0.1:5173'},stdio:'ignore'});
  for(let i=0;i<80;i++){
    try{if((await fetch(base)).ok)return;}catch{}
    await new Promise(resolve=>setTimeout(resolve,50));
  }
  throw Error('API did not start');
});
after(async()=>{if(child && child.exitCode===null){child.kill();await once(child,'exit');}});
const post=(path,body,origin)=>fetch(base+path,{method:'POST',headers:{'Content-Type':'application/json',...(origin?{Origin:origin}:{})},body:JSON.stringify(body)});
test('actual entrypoint starts without DB credentials, exposes no store',async()=>{
  const r=await fetch(base); assert.equal(r.status,200);assert.equal(r.headers.get('cache-control'),'no-store');assert.equal((await r.json()).demoOnly,true);
});
test('all legacy donor/history endpoints fail closed',async()=>{
  for(const route of ['/api/donations','/api/payments','/api/payments/arbitrary']){
    assert.equal((await fetch(base+route)).status,410);
    const r=await post(route,{name:'Example',email:'fixture@example.invalid',amount:5000});
    assert.equal(r.status,410);assert.doesNotMatch(await r.text(),/fixture@example/);
  }
});
test('valid preset returns only stateless simulation fields, no receipt',async()=>{
  const r=await post('/api/demo-pledges',{amount:5000});assert.equal(r.status,200);assert.deepEqual(await r.json(),{amount:5000,currency:'INR',status:'simulated',demoOnly:true});assert.equal((await fetch(base+'/api/demo-pledges')).status,404);
});
test('rejects non-preset, string, missing, negative, arrays, and any extra fields',async()=>{
  for(const body of [{amount:1},{amount:'5000'},{},{amount:-5000},[{amount:5000}],{amount:5000,email:'fixture@example.invalid'},{amount:5000,donorName:'Example'}]){
    const r=await post('/api/demo-pledges',body);assert.equal(r.status,400);assert.doesNotMatch(await r.text(),/fixture@example/);
  }
});
test('JSON input only, malformed JSON handled, oversize rejected',async()=>{
  const a=await fetch(base+'/api/demo-pledges',{method:'POST',body:'amount=5000'});assert.equal(a.status,400);
  const b=await fetch(base+'/api/demo-pledges',{method:'POST',headers:{'Content-Type':'application/json'},body:'{"amount":'});assert.equal(b.status,400);
  assert.equal((await post('/api/demo-pledges',{amount:5000,padding:'a'.repeat(2000)})).status,413);
});
test('exact origins allowed; arbitrary origin denied',async()=>{
  const a=await post('/api/demo-pledges',{amount:5000},'http://127.0.0.1:5173');assert.equal(a.status,200);assert.equal(a.headers.get('access-control-allow-origin'),'http://127.0.0.1:5173');
  const b=await post('/api/demo-pledges',{amount:5000},'https://evil.invalid');assert.equal(b.status,403);assert.equal(b.headers.get('access-control-allow-origin'),null);
});
