import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateAlbumDto } from './dto/create-album.dto.js';
import { UpdateAlbumDto } from './dto/update-album.dto.js';
import { Album } from './entities/album.entity.js';

@Injectable()
export class AlbumesService {
  constructor(
    @InjectRepository(Album)
    private readonly albumesRepo: Repository<Album>,
  ) {}

  findAll() {
    return this.albumesRepo.find({ order: { id: 'ASC' } });
  }

  async findFotos(id: number) {
    const album = await this.albumesRepo.findOne({
      where: { id },
      relations: { fotos: true },
    });
    if (!album) throw new NotFoundException(`Álbum ${id} no encontrado`);
    return album;
  }

  // Reto sesión 5: CRUD de álbumes
  create(dto: CreateAlbumDto) {
    // Si el nombre ya existe, el filtro de TypeORM responde 409
    return this.albumesRepo.save(this.albumesRepo.create(dto));
  }

  async findOne(id: number) {
    const album = await this.albumesRepo.findOneBy({ id });
    if (!album) throw new NotFoundException(`Álbum ${id} no encontrado`);
    return album;
  }

  async update(id: number, dto: UpdateAlbumDto) {
    const album = await this.findOne(id);
    Object.assign(album, dto);
    return this.albumesRepo.save(album);
  }

  async remove(id: number): Promise<void> {
    const album = await this.findOne(id);
    // Las fotos no se borran: onDelete 'SET NULL' las deja sin álbum
    await this.albumesRepo.remove(album);
  }
}
