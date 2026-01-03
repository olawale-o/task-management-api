import { IsOptional, MaxLength, IsString } from 'class-validator';
import { TaskStatus } from '../../task.types';
export class FindTaskRequestDto {
  @IsOptional()
  @MaxLength(50)
  @IsString()
  // @Matches(/^[a-zA-Z ]*$/)
  readonly status?: TaskStatus;
}
