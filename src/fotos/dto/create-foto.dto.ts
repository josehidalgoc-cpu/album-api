import {
  IsArray,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

// Reto sesión 5: mensajes de validación en español
export class CreateFotoDto {
  @IsString({ message: 'El título debe ser texto' })
  @IsNotEmpty({ message: 'El título es obligatorio' })
  @MaxLength(100, { message: 'El título no puede superar los 100 caracteres' })
  titulo: string;

  @IsOptional()
  @IsString({ message: 'La descripción debe ser texto' })
  descripcion?: string;

  @IsNumber({}, { message: 'La calificación debe ser un número' })
  @Min(0, { message: 'La calificación mínima es 0' })
  @Max(5, { message: 'La calificación máxima es 5' })
  calificacion: number;

  @IsUrl({}, { message: 'La ruta debe ser una URL válida' })
  ruta: string;

  // Columna del reto de la sesión 3
  @IsOptional()
  @IsString({ message: 'El fotógrafo debe ser texto' })
  fotografo?: string;

  @IsOptional()
  @IsInt({ message: 'El albumId debe ser un número entero' })
  albumId?: number;

  @IsOptional()
  @IsArray({ message: 'Las etiquetas deben ser una lista' })
  @IsString({ each: true, message: 'Cada etiqueta debe ser texto' })
  etiquetas?: string[]; // ej. ["playa", "noche"]
}
