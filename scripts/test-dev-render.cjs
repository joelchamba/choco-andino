// scripts/test-dev-render.cjs
const http = require('http');
const { spawn } = require('child_process');

console.log('Iniciando astro dev en puerto 4333...');

const devServer = spawn('cmd', ['/c', 'npx', 'astro', 'dev', '--port', '4333', '--host', '127.0.0.1'], {
  stdio: 'pipe',
  cwd: process.cwd(),
  env: process.env
});

devServer.stdout.on('data', (d) => process.stdout.write(d));
devServer.stderr.on('data', (d) => process.stderr.write(d));

setTimeout(() => {
  console.log('\nConsultando http://127.0.0.1:4333/ ...');
  http.get('http://127.0.0.1:4333/', (res) => {
    let data = '';
    res.on('data', (c) => data += c);
    res.on('end', () => {
      console.log('Status code:', res.statusCode);
      console.log('Contiene error "especies.filter":', data.includes('especies.filter'));
      console.log('Contiene "Catálogo de Biodiversidad":', data.includes('Catálogo de Biodiversidad'));
      console.log('Contiene "Traductor de Biodiversidad":', data.includes('Traductor de Biodiversidad'));
      console.log('Cantidad de tarjetas de especies renderizadas:', (data.match(/species-card/g) || []).length);

      const hasError = res.statusCode !== 200 || data.includes('especies.filter') || !data.includes('Catálogo de Biodiversidad');
      devServer.kill();
      process.exit(hasError ? 1 : 0);
    });
  }).on('error', (err) => {
    console.error('Error de conexión a dev server:', err);
    devServer.kill();
    process.exit(1);
  });
}, 4500);
