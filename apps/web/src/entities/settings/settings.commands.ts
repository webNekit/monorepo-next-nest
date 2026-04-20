import { toFormData } from "@/shared/lib/form-data";
import { settingsService } from "./settings.service";
import { UpdateSettingsInput } from "./settings.schema";

export type SettingsCommandResult = 
    | { success: true }
    | { success: false, error: string };

export async function updateSettingsCommand(data: UpdateSettingsInput): Promise<SettingsCommandResult> {
    try {
        await settingsService.upsertSettings(toFormData(data));
        return { success: true };
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Ошибка при сохранении настроек";
        return { success: false, error: message };
    }
}