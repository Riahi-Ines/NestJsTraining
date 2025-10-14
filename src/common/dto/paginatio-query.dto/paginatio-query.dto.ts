import { IsOptional, IsPositive } from 'class-validator';

export class PaginatioQueryDto {
  @IsOptional()
  @IsPositive()
  limit: number;

  @IsOptional()
  @IsPositive()
  offset: number;
}
