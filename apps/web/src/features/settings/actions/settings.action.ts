"use server"
import { updateSettingsCommand } from "@/entities/settings/settings.commands";
import { updateSettingsSchema } from "@/entities/settings/settings.schema";
import { actionClient } from "@/shared/lib/safe-action";
import { redirectWithToast, revalidateAndRedirectWithToast } from "@/shared/lib/server-action";
import { APP_ROUTES } from "@/shared/routes/app-routes";

const PATH = APP_ROUTES.ADMIN.SETTINGS.INDEX();

export const updateSettingsAction = actionClient
    .schema(updateSettingsSchema)
    .action(async ({ parsedInput }) => {
        const result = await updateSettingsCommand(parsedInput);
        if (!result.success) redirectWithToast(PATH, "error", result.error);
        revalidateAndRedirectWithToast(PATH, "success", "Настройки сайта успешно сохранены");
    })