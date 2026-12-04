import { PartialType } from '@nestjs/swagger'; // PASO 53: así también se documenta
import { CreateFotoDto } from './create-foto.dto.js';

// Los mismos campos, todos opcionales
export class UpdateFotoDto extends PartialType(CreateFotoDto) {}
