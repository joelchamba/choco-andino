// scripts/seed.mjs
// Siembra la base de datos Neon (PostgreSQL) con el schema, usuario admin y las 40 especies iniciales.
// Uso: npm run seed

import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

// Cargar .env y .env.local si existen
dotenv.config({ path: path.join(rootDir, '.env') });
dotenv.config({ path: path.join(rootDir, '.env.local'), override: true });

import { neon } from '@neondatabase/serverless';
import crypto from 'node:crypto';
import fs from 'node:fs';
import { especies as especiesIniciales } from '../src/data/especies.ts';

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL || !DATABASE_URL.trim()) {
  console.error('\n❌ ERROR: La variable DATABASE_URL no está definida.');
  console.error('👉 Abre el archivo .env en la raíz del proyecto y agrega tu connection string de Neon:');
  console.error('   DATABASE_URL="postgresql://usuario:password@ep-xxxx.us-east-2.aws.neon.tech/neondb?sslmode=require"\n');
  process.exit(1);
}

const sql = neon(DATABASE_URL);

async function runStatement(statement) {
  return sql(Object.assign([statement], { raw: [statement] }));
}

async function main() {
  console.log('🌱 ==============================================================');
  console.log('   SEMBRADO DE BASE DE DATOS: CHOCÓ ANDINO (Neon PostgreSQL)');
  console.log('   ==============================================================\n');

  // 1. Aplicar Schema
  console.log('1️⃣ Aplicando schema PostgreSQL...');
  const schemaPath = path.resolve(__dirname, '../src/db/schema.postgres.sql');
  const schemaSql = fs.readFileSync(schemaPath, 'utf8');

  const statements = schemaSql
    .split(';')
    .map(s => s.trim())
    .filter(s => s.length > 0 && !s.startsWith('--'));

  for (const stmt of statements) {
    try {
      await runStatement(stmt + ';');
    } catch (err) {
      const msg = err.message || '';
      if (!msg.includes('already exists') && !msg.includes('duplicate')) {
        console.warn(`   ⚠ Advertencia en statement: ${msg}`);
      }
    }
  }
  console.log('   ✓ Schema y tablas creadas exitosamente.\n');

  // 2. Crear o Actualizar Administrador Inicial
  console.log('2️⃣ Verificando usuario administrador...');
  const defaultUser = (process.env.DEFAULT_ADMIN_USER || 'admin').toLowerCase();
  const defaultPass = process.env.DEFAULT_ADMIN_PASSWORD || 'ChocoAndino2026!';

  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(defaultPass, salt, 64).toString('hex');

  const existingAdmin = await sql`
    SELECT id FROM usuarios WHERE LOWER(username) = LOWER(${defaultUser}) LIMIT 1
  `;
  if (existingAdmin.length === 0) {
    const id = crypto.randomUUID();
    await sql`
      INSERT INTO usuarios (id, username, password_hash, salt, nombre, email, rol)
      VALUES (${id}, ${defaultUser}, ${hash}, ${salt}, 'Administrador del Chocó', 'admin@chocoandino.org', 'admin')
    `;
    console.log(`   ✓ Administrador creado: Usuario "${defaultUser}"`);
  } else {
    await sql`
      UPDATE usuarios
      SET password_hash = ${hash}, salt = ${salt}, rol = 'admin'
      WHERE id = ${existingAdmin[0].id}
    `;
    console.log(`   ✓ Credenciales de administrador actualizadas para "${defaultUser}".`);
  }

  // 3. Sembrado de las 40 Especies Iniciales
  console.log(`\n3️⃣ Sembrando catálogo de ${especiesIniciales.length} especies iniciales...`);
  let insertadas = 0;
  let omitidas = 0;

  for (const esp of especiesIniciales) {
    const d = esp.data;
    const slug = esp.id;
    const id = esp.id;

    try {
      await sql`
        INSERT INTO especies (
          id, slug, nombre, nombre_cientifico, categoria, estado_conservacion, estado_tono,
          habitat, alimentacion, imagen, alt_imagen, imagenes_adicionales, descripcion,
          clasificacion, caracteristicas_fisicas, tamano_peso, rasgos_identificacion,
          distribucion_geografica, rango_altitudinal, comportamiento_habitos, reproduccion_ciclo,
          funcion_ecologica, importancia_choco_andino, amenazas_principales, medidas_proteccion,
          familia_botanica, caracteristicas_botanicas, condiciones_crecimiento, relacion_organismos,
          datos_curiosos, fuentes
        ) VALUES (
          ${id},
          ${slug},
          ${d.nombre},
          ${d.nombreCientifico},
          ${d.categoria},
          ${d.estadoConservacion},
          ${d.estadoTono || 'ok'},
          ${d.habitat || ''},
          ${d.alimentacion || ''},
          ${d.imagen},
          ${d.altImagen || d.nombre},
          ${JSON.stringify([])},
          ${d.descripcion},
          ${JSON.stringify(d.clasificacion || {})},
          ${d.caracteristicasFisicas || ''},
          ${d.tamanoPeso || ''},
          ${d.rasgosIdentificacion || ''},
          ${d.distribucionGeografica || ''},
          ${d.rangoAltitudinal || ''},
          ${d.comportamientoHabitos || ''},
          ${d.reproduccionCiclo || ''},
          ${d.funcionEcologica || ''},
          ${d.importanciaChocoAndino || ''},
          ${d.amenazasPrincipales || ''},
          ${d.medidasProteccion || ''},
          ${d.familiaBotanica || null},
          ${d.caracteristicasBotanicas ? JSON.stringify(d.caracteristicasBotanicas) : null},
          ${d.condicionesCrecimiento || null},
          ${d.relacionOrganismos || null},
          ${JSON.stringify(d.datosCuriosos || [])},
          ${JSON.stringify(d.fuentes || [])}
        )
        ON CONFLICT (id) DO UPDATE SET
          nombre = EXCLUDED.nombre,
          nombre_cientifico = EXCLUDED.nombre_cientifico,
          categoria = EXCLUDED.categoria,
          estado_conservacion = EXCLUDED.estado_conservacion,
          estado_tono = EXCLUDED.estado_tono,
          habitat = EXCLUDED.habitat,
          alimentacion = EXCLUDED.alimentacion,
          imagen = EXCLUDED.imagen,
          descripcion = EXCLUDED.descripcion,
          clasificacion = EXCLUDED.clasificacion
      `;
      insertadas++;
    } catch (err) {
      console.warn(`   ⚠ Error insertando "${d.nombre}":`, err.message);
      omitidas++;
    }
  }

  console.log(`   ✓ Proceso completado: ${insertadas} especies sincronizadas (${omitidas} omitidas).`);

  const total = await sql`SELECT COUNT(*)::int AS count FROM especies`;
  console.log(`\n🎉 Total actual de especies en Neon: ${total[0].count}`);
  console.log('==============================================================\n');
}

main().catch(err => {
  console.error('\n❌ Error fatal en el sembrado:', err);
  process.exit(1);
});
