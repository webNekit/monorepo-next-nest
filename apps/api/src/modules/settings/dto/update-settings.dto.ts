import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsEmail, IsOptional, IsString } from "class-validator";

export class UpdateSettingsDto {
    @ApiPropertyOptional({ example: 'My Super Site', description: 'Название сайта' })
    @IsString({ message: 'Название сайта должно быть строкой' })
    @IsOptional()
    siteName?: string;

    @ApiPropertyOptional({ example: 'Лучший портал для обучения', description: 'Описание сайта' })
    @IsString({ message: 'Описание должно быть строкой' })
    @IsOptional()
    description?: string;

    @ApiPropertyOptional({ example: 'developer@example.com', description: 'Контактный email' })
    @IsEmail({}, { message: 'Некорректный email' })
    @IsOptional()
    email?: string;
}