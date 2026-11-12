import crypto from 'node:crypto';
import { getDb, hasDb } from './connection';

export interface User {
  id: string;
  username: string;
  nombre: string;
  email: string | null;
  rol: 'admin' | 'editor';
  createdAt: string;
}

export function hashPassword(password: string): { hash: string; salt: string } {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return { hash, salt };
}

export function verifyPassword(password: string, storedHash: string, salt: string): boolean {
  try {
    const computedHash = crypto.scryptSync(password, salt, 64).toString('hex');
    const bufA = Buffer.from(computedHash, 'hex');
    const bufB = Buffer.from(storedHash, 'hex');
    if (bufA.length !== bufB.length) return false;
    return crypto.timingSafeEqual(bufA, bufB);
  } catch {
    return false;
  }
}

export async function authenticateUser(username: string, password: string): Promise<User | null> {
  if (!hasDb()) return null;

  try {
    const sql = getDb();
    const rows = await sql`
      SELECT id, username, password_hash, salt, nombre, email, rol, created_at
      FROM usuarios
      WHERE LOWER(username) = LOWER(${username.trim()})
      LIMIT 1
    `;
    const user = rows[0] as any;
    if (!user) return null;

    const valid = verifyPassword(password, user.password_hash, user.salt);
    if (!valid) return null;

    return {
      id: user.id,
      username: user.username,
      nombre: user.nombre,
      email: user.email,
      rol: user.rol,
      createdAt: user.created_at,
    };
  } catch (err) {
    console.warn('Error en authenticateUser:', err);
    return null;
  }
}

export async function createSession(userId: string): Promise<string> {
  const sql = getDb();
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();

  await sql`
    INSERT INTO sesiones (id, usuario_id, expires_at)
    VALUES (${token}, ${userId}, ${expiresAt})
  `;

  return token;
}

export async function verifySession(token: string | null | undefined): Promise<User | null> {
  if (!token || !hasDb()) return null;

  try {
    const sql = getDb();

    // Limpiar sesiones caducadas oportunamente
    try {
      await sql`DELETE FROM sesiones WHERE expires_at <= NOW()`;
    } catch {}

    const rows = await sql`
      SELECT u.id, u.username, u.nombre, u.email, u.rol, u.created_at
      FROM sesiones s
      JOIN usuarios u ON s.usuario_id = u.id
      WHERE s.id = ${token} AND s.expires_at > NOW()
      LIMIT 1
    `;

    const user = rows[0] as any;
    if (!user) return null;

    return {
      id: user.id,
      username: user.username,
      nombre: user.nombre,
      email: user.email,
      rol: user.rol,
      createdAt: user.created_at,
    };
  } catch (err) {
    console.warn('Error en verifySession:', err);
    return null;
  }
}

export async function deleteSession(token: string): Promise<void> {
  if (!token || !hasDb()) return;
  try {
    const sql = getDb();
    await sql`DELETE FROM sesiones WHERE id = ${token}`;
  } catch {}
}

export async function createAdminUser(
  username: string,
  password: string,
  nombre = 'Administrador',
  email: string | null = null
): Promise<User> {
  const sql = getDb();
  const id = crypto.randomUUID();
  const { hash, salt } = hashPassword(password);

  await sql`
    INSERT INTO usuarios (id, username, password_hash, salt, nombre, email, rol)
    VALUES (${id}, ${username.trim().toLowerCase()}, ${hash}, ${salt}, ${nombre}, ${email}, 'admin')
  `;

  return {
    id,
    username: username.trim().toLowerCase(),
    nombre,
    email,
    rol: 'admin',
    createdAt: new Date().toISOString(),
  };
}
