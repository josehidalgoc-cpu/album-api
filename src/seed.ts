import { NestFactory } from '@nestjs/core';
import { DataSource } from 'typeorm';
import { AppModule } from './app.module.js';
import { Album } from './albumes/entities/album.entity.js';
import { Etiqueta } from './fotos/entities/etiqueta.entity.js';
import { Foto } from './fotos/entities/foto.entity.js';
import { Rol, Usuario } from './usuarios/entities/usuario.entity.js';
import bcrypt from 'bcryptjs';

const app = await NestFactory.createApplicationContext(AppModule);
const ds = app.get(DataSource);
await ds.query(
  'TRUNCATE fotos_etiquetas, fotos, etiquetas, albumes RESTART IDENTITY CASCADE',
);
const albumes = await ds.getRepository(Album).save(
  ['Viajes', 'Guayaquil', 'Naturaleza'].map((nombre) => ({ nombre })),
);
const etiquetas = await ds.getRepository(Etiqueta).save(
  ['playa', 'ciudad', 'noche', 'cielo', 'montaña', 'río']
    .map((texto) => ({ texto })),
);
const azar = <T>(lista: T[]) => lista[Math.floor(Math.random() * lista.length)];

for (let i = 1; i <= 20; i++) {
  await ds.getRepository(Foto).save({
    titulo: `Foto ${i}`,
    calificacion: Math.round(Math.random() * 50) / 10,
    ruta: `https://picsum.photos/id/${i * 10}/600/400`,
    album: azar(albumes),
    etiquetas: [...new Set([azar(etiquetas), azar(etiquetas)])],
  });
}

// Sesión 8: usuario administrador que usan las pruebas e2e
const usuarios = ds.getRepository(Usuario);
if (!(await usuarios.existsBy({ email: 'admin@album.com' }))) {
  await usuarios.save({
    nombre: 'Administrador',
    email: 'admin@album.com',
    password: await bcrypt.hash('Admin12345', 10),
    rol: Rol.ADMIN,
  });
}
console.log('Usuario admin@album.com / Admin12345');
console.log('3 álbumes, 6 etiquetas y 20 fotos insertadas');

await app.close();
