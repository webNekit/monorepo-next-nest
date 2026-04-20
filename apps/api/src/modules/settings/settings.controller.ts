import { Body, Controller, Get, Patch, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { SettingsService } from './settings.service';
import { ApiBody, ApiConsumes, ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Public } from 'src/common/decorators/public.decorator';
import { Roles } from 'src/common/decorators/roles.decorator';
import { Role } from '@prisma/client';
import { FileInterceptor } from '@nestjs/platform-express';
import { UpdateSettingsDto } from './dto/update-settings.dto';
import { IMAGE_VALIDATION } from 'src/common/constants/index.constant';

@ApiTags('Settings (Настройки сайта)')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('settings')
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) { }

  @ApiOperation({ summary: 'Получить настройки сайта' })
  @Public()
  @Get()
  async getSettings() {
    return this.settingsService.getSettings();
  }

  @Patch()
  @ApiCookieAuth()
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Обновить настройки сайта' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        siteName: { type: 'string' },
        description: { type: 'string' },
        email: { type: 'string' },
        file: { type: 'string', format: 'binary' },
      },
    },
  })
  @UseInterceptors(FileInterceptor('file'))
  async upsertSettings(@Body() dto: UpdateSettingsDto, @UploadedFile(IMAGE_VALIDATION) file: Express.Multer.File) {
    return this.settingsService.upsertSettings(dto, file);
  }
}
