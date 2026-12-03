import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { Public, Roles } from '../auth/decorator.js';
import { UsuarioActual, type UsuarioPayload } from '../auth/usuario-actual.decorator.js';
import { Rol } from '../usuarios/entities/usuario.entity.js';
import { CreateFotoDto } from './dto/create-foto.dto.js';
import { QueryFotosDto } from './dto/query-fotos.dto.js';
import { UpdateFotoDto } from './dto/update-foto.dto.js';
import { FotosService } from './fotos.service.js';

@Controller('fotos')
export class FotosController {
  constructor(private readonly fotosService: FotosService) {}

  // /api/fotos?min=3&max=5&q=foto&page=1&limit=5&etiqueta=playa&orden=desc
  @Public()
  @Get()
  findAll(@Query() filtro: QueryFotosDto) {
    return this.fotosService.findAll(filtro);
  }

  @Public()
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.fotosService.findOne(id);
  }

  @Post() // requiere sesión · 201 Created por defecto
  create(@Body() dto: CreateFotoDto, @UsuarioActual('sub') autorId: number) {
    return this.fotosService.create(dto, autorId);
  }

  @Patch(':id') // requiere sesión · solo autor o admin
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateFotoDto,
    @UsuarioActual() usuario: UsuarioPayload,
  ) {
    return this.fotosService.update(id, dto, usuario);
  }

  @Roles(Rol.ADMIN) // solo administradores
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT) // 204: éxito sin cuerpo
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.fotosService.remove(id);
  }
}
