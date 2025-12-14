import { IsEnum, IsString } from 'class-validator';
//data transfer object 
export class AddMyListDto {
  @IsString()
  contentId: string;

  @IsEnum(['MOVIE', 'TV_SHOW'])
  contentType: 'MOVIE' | 'TV_SHOW';
}
