// scripts/test-traductor-completo.cjs
const http = require('http');
const { spawn } = require('child_process');

process.env.PORT = '4332';
process.env.HOST = '127.0.0.1';

function post(path, body) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(body);
    const req = http.request({
      hostname: '127.0.0.1',
      port: 4332,
      path: path,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data)
      }
    }, (res) => {
      let resBody = '';
      res.on('data', chunk => resBody += chunk);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, body: JSON.parse(resBody) });
        } catch {
          resolve({ status: res.statusCode, body: resBody });
        }
      });
    });
    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

async function runTests() {
  console.log('Iniciando servidor para pruebas del Traductor...');
  const server = spawn('node', ['./dist/server/entry.mjs'], {
    stdio: 'pipe',
    env: process.env,
    cwd: process.cwd()
  });

  await new Promise(r => setTimeout(r, 2000));

  console.log('\n======================================================');
  console.log(' SUITE DE PRUEBAS AUTOMATIZADAS DEL TRADUCTOR');
  console.log('======================================================');

  try {
    // Prueba 1: Traducción Inglés -> Español
    console.log('1. Probando traducción Inglés -> Español:');
    const r1 = await post('/api/translate', {
      text: 'The cloud forest is essential for water conservation and endemic birds.',
      sourceLang: 'en',
      targetLang: 'es'
    });
    console.log('   Status:', r1.status);
    console.log('   Traducción:', r1.body.translatedText);
    console.log('   Proveedor:', r1.body.provider);
    if (r1.status !== 200 || !r1.body.ok || !r1.body.translatedText) {
      throw new Error('Fallo en traducción EN -> ES');
    }
    console.log('   ✓ Prueba 1 superada.\n');

    // Prueba 2: Traducción Español -> Inglés (Intercambio)
    console.log('2. Probando traducción inversa Español -> Inglés:');
    const r2 = await post('/api/translate', {
      text: 'El oso de anteojos y el gallo de la peña son especies emblemáticas.',
      sourceLang: 'es',
      targetLang: 'en'
    });
    console.log('   Status:', r2.status);
    console.log('   Traducción:', r2.body.translatedText);
    if (r2.status !== 200 || !r2.body.ok || !r2.body.translatedText) {
      throw new Error('Fallo en traducción ES -> EN');
    }
    console.log('   ✓ Prueba 2 superada.\n');

    // Prueba 3: Validación de texto vacío
    console.log('3. Probando validación con texto vacío:');
    const r3 = await post('/api/translate', {
      text: '   ',
      sourceLang: 'en',
      targetLang: 'es'
    });
    console.log('   Status:', r3.status);
    console.log('   Mensaje esperado:', r3.body.error);
    if (r3.status !== 400 || r3.body.ok !== false) {
      throw new Error('No rechazó texto vacío adecuadamente');
    }
    console.log('   ✓ Prueba 3 superada.\n');

    // Prueba 4: Mismo idioma origen y destino
    console.log('4. Probando mismo idioma origen y destino:');
    const r4 = await post('/api/translate', {
      text: 'Texto sin cambio.',
      sourceLang: 'es',
      targetLang: 'es'
    });
    console.log('   Status:', r4.status);
    console.log('   Resultado inmediato:', r4.body.translatedText);
    if (r4.status !== 200 || r4.body.translatedText !== 'Texto sin cambio.') {
      throw new Error('Fallo en manejo de mismo idioma');
    }
    console.log('   ✓ Prueba 4 superada.\n');

    console.log('======================================================');
    console.log(' ¡TODAS LAS PRUEBAS DEL TRADUCTOR FINALIZADAS CON ÉXITO! ');
    console.log('======================================================');

    server.kill();
    process.exit(0);
  } catch (err) {
    console.error('Error durante las pruebas:', err);
    server.kill();
    process.exit(1);
  }
}

runTests();
