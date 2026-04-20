import { fileSchema } from '@/shared/lib/schemas/file.schema';
import { z } from 'zod';
import { zfd } from 'zod-form-data';

export const updateSettingsSchema = zfd.formData({
    siteName: zfd.text(z.string().min(2, "Название сайта должно содержать минимум 2 символа").optional()),
    description: zfd.text(z.string().optional()),
    email: zfd.text(z.string().email("Введите корректный email").optional()),
    file: fileSchema().optional(),
});

export type UpdateSettingsInput = z.infer<typeof updateSettingsSchema>;