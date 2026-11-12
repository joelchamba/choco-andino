// scripts/seed.cjs
// Siembra la base de datos Neon con el schema PostgreSQL y el usuario administrador inicial.
// Uso: node scripts/seed.cjs
// Requiere: DATABASE_URL en el entorno (o en .env)

try { require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') }); } catch {}

const { neon } = require('@neondatabase/serverless');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) {
  console.error('❌ Error: La variable DATABASE_URL no está definida.');
  console.error('   Copia .env.example como .env y completa tu connection string de Neon.');
  process.exit(1);
}

const sql = neon(DATABASE_URL);

async function runStatement(statement) {
  // neon() tagged-template trick: wrapping the string as a tagged template literal
  return sql(Object.assign([statement], { raw: [statement] }));
}

async function main() {
  console.log('=== SEMBRADO DE BASE DE DATOS CHOCÓ ANDINO (Neon/PostgreSQL) ===\n');

  // 1. Leer y aplicar el schema PostgreSQL
  const schemaPath = path.resolve(__dirname, '../src/db/schema.postgres.sql');
  const schemaSql = fs.readFileSync(schemaPath, 'utf8');

  const statements = schemaSql
    .split(';')
    .map(s => s.trim())
    .filter(s => s.length > 0 && !s.startsWith('--'));

  console.log(`Ejecutando ${statements.length} statements del schema...`);
  for (const stmt of statements) {
    try {
      await runStatement(stmt);
    } catch (err) {
      const msg = err.message || '';
      if (!msg.includes('already exists') && !msg.includes('duplicate')) {
        console.warn(`  ⚠ Warning: ${stmt.slice(0, 80)}...`);
        console.warn(`    ${msg}`);
      }
    }
  }
  console.log('✓ Schema aplicado.\n');

  // 2. Crear usuario administrador si no existe
  const defaultUser = (process.env.DEFAULT_ADMIN_USER || 'admin').toLowerCase();
  const defaultPass = process.env.DEFAULT_ADMIN_PASSWORD || 'ChocoAndino2026!';

  const existingUsers = await sql`SELECT COUNT(*)::int AS count FROM usuarios`;
  if (existingUsers[0].count === 0) {
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(defaultPass, salt, 64).toString('hex');
    const id = crypto.randomUUID();

    await sql`
      INSERT INTO usuarios (id, username, password_hash, salt, nombre, email, rol)
      VALUES (${id}, ${defaultUser}, ${hash}, ${salt}, 'Administrador del Chocó', 'admin@chocoandino.org', 'admin')
    `;
    console.log(`✓ Usuario administrador creado: "${defaultUser}" / "${defaultPass}"`);
  } else {
    console.log('✓ Ya existe un usuario administrador registrado.');
  }

  // 3. Verificar especies
  const speciesCount = await sql`SELECT COUNT(*)::int AS count FROM especies`;
  console.log(`\nEspecies en la base de datos: ${speciesCount[0].count}`);
  if (speciesCount[0].count === 0) {
    console.log('\n⚠ La tabla de especies está vacía.');
    console.log('  Puedes agregar especies directamente desde el Panel de Administración.');
    console.log('  Ve a: /admin/nueva después de deployar en Vercel.\n');
  }

  console.log('\n=== PROCESO FINALIZADO ===');
}

main().catch(err => {
  console.error('❌ Error durante el sembrado:', err);
  process.exit(1);
});
