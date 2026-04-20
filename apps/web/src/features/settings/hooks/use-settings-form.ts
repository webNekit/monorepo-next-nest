"use client"

import { UpdateSettingsInput, updateSettingsSchema } from "@/entities/settings/settings.schema";
import { SiteSettings } from "@/entities/settings/settings.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

/**
 * Хук для управления состоянием формы настроек сайта.
 * 
 * @param currentSettings Текущие настройки из БД для предзаполнения (defaultValues)
 */
export function useSettingsForm(currentSettings: SiteSettings) {
    return useForm<UpdateSettingsInput>({
        resolver: zodResolver(updateSettingsSchema),
        defaultValues: {
            siteName: currentSettings.siteName,
            description: currentSettings.description || "",
            email: currentSettings.email || "",
        },
    });
}