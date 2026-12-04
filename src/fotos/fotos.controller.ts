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
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Public, Roles } from '../auth/decorator.js';
import { Rol } from '../usuarios/entities/usuario.entity.js';
import { CreateFotoDto } from './dto/create-foto.dto.js';
import { QueryFotosDto } from './dto/query-fotos.dto.js';
import { UpdateFotoDto } from './dto/update-foto.dto.js';
import { FotosService } from './fotos.service.js';

@ApiTags('fotos') // PASO 53: agrupa las rutas en Swagger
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

  @ApiBearerAuth() // PASO 53: candado en Swagger
  @Post() // requiere sesión · 201 Created por defecto
  create(@Body() dto: CreateFotoDto) {
    return this.fotosService.create(dto);
  }

  @ApiBearerAuth()
  @Patch(':id') // requiere sesión
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateFotoDto) {
    return this.fotosService.update(id, dto);
  }

  @ApiBearerAuth()
  @Roles(Rol.ADMIN) // solo administradores
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT) // 204: éxito sin cuerpo
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.fotosService.remove(id);
  }
}
