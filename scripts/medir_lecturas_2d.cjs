// Medición local de solo lectura. Usar una sesión ficticia existente y API en localhost.
const os = require('node:os');
const {performance} = require('node:perf_hooks');
const id = process.argv[2];
if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(id || '')) {
  console.error('Uso: node scripts/medir_lecturas_2d.cjs <UUID de sesión ficticia existente>');
  process.exit(1);
}
(async () => {
  console.log(JSON.stringify({node: process.version, plataforma: os.platform(), version_so: os.release(), arquitectura: os.arch(), cpu: os.cpus()[0].model.trim(), hilos_logicos: os.cpus().length, ram_gib: Math.round(os.totalmem()/1024**3)}));
  for (const path of ['/usuarios', '/ejercicios', '/rutinas', `/sesiones-realizadas/${id}`]) {
    const times = [], sizes = [];
    for (let i=0; i<12; i++) {
      const start=performance.now();
      const response=await fetch(`http://127.0.0.1:3000${path}`);
      const body=await response.text();
      const elapsed=performance.now()-start;
      if (response.status!==200) throw Error(`${path}: HTTP ${response.status}`);
      if (i>=2) { times.push(Number(elapsed.toFixed(2))); sizes.push(Buffer.byteLength(body)); }
    }
    times.sort((a,b)=>a-b);
    console.log(JSON.stringify({ruta:path, n:times.length, ms_ordenados:times, mediana_ms:Number(((times[4]+times[5])/2).toFixed(2)), max_ms:times[9], bytes_min:Math.min(...sizes), bytes_max:Math.max(...sizes)}));
  }
})().catch(error => { console.error(error.message); process.exitCode=1; });
