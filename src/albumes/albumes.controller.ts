import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Public } from '../auth/decorator.js';
import { AlbumesService } from './albumes.service.js';

@Public() // todo el controlador queda abierto
@ApiTags('albumes')
@Controller('albumes')
export class AlbumesController {
  constructor(private readonly albumesService: AlbumesService) {}

  @Get()
  findAll() {
    return this.albumesService.findAll();
  }

  // Parámetro de ruta: /api/albumes/2/fotos
  @Get(':id/fotos')
  findFotos(@Param('id', ParseIntPipe) id: number) {
    return this.albumesService.findFotos(id);
  }
}
