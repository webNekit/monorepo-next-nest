import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ConfigService } from '@nestjs/config';
import { getFileUrl } from 'src/common/utils/url.util';
import { UpdateSettingsDto } from './dto/update-settings.dto';
import { Prisma } from '@prisma/client';
import { deleteFileFromDisk } from 'src/common/utils/delete-file.util';

@Injectable()
export class SettingsService {
    constructor(
        private readonly prismaService: PrismaService,
        private readonly configService: ConfigService,
    ) { }

    /**
     * Получить текующие настройки сайта
     * Если их еще нет в базе данных, то вернуть настройки по умолчанию
     * 
     * @returns настройки сайта
     */
    async getSettings() {
        let settings = await this.prismaService.siteSettings.findFirst();

        if (!settings) {
            return {
                siteName: "NewApplication",
                description: null,
                logo: null,
                email: null,
            };
        }

        return { ...settings, logo: getFileUrl(settings.logo, this.configService) };
    }

    async upsertSettings(dto: UpdateSettingsDto, file?: Express.Multer.File) {
        let updatedSettings;
        const existing = await this.prismaService.siteSettings.findFirst();

        const data: Prisma.SiteSettingsUncheckedUpdateInput | Prisma.SiteSettingsCreateInput = {};

        if (dto.siteName !== undefined) data.siteName = dto.siteName;
        if (dto.description !== undefined) data.description = dto.description;
        if (dto.email !== undefined) data.email = dto.email;

        if (file) {
            if (existing?.logo) {
                deleteFileFromDisk(existing.logo, this.configService);
            }
            data.logo = file.filename;
        }

        if (existing) {
            updatedSettings = await this.prismaService.siteSettings.update({
                where: { id: existing.id },
                data: data as Prisma.SiteSettingsUpdateInput,
            });
        } else {
            updatedSettings = await this.prismaService.siteSettings.create({
                data: {
                    siteName: dto.siteName || 'New Application',
                    description: dto.description,
                    email: dto.email,
                    logo: file ? file.filename : null,
                },
            });
        }

        return { ...updatedSettings, logo: getFileUrl(updatedSettings.logo, this.configService) };
    }
}
