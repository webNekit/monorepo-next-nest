"use client";

import { useAction } from "next-safe-action/hooks";
import { Button } from "@/components/ui/button";
import { ImageIcon, Loader2 } from "lucide-react";
import { useSettingsForm } from "../hooks/use-settings-form";
import { updateSettingsAction } from "../actions/settings.action";
import { SiteSettings } from "@/entities/settings/settings.type";
import { extractValidationErrors } from "@/shared/lib/utils";

interface Props {
    settings: SiteSettings;
}

/**
 * Форма редактирования глобальных настроек сайта для Админ-панели.
 */
export function SettingsForm({ settings }: Props) {
    // Подключаем RHF с предзаполненными данными
    const { register, formState: { errors: fieldErrors } } = useSettingsForm(settings);
    
    // Подключаем next-safe-action
    const { execute, isExecuting, result } = useAction(updateSettingsAction);

    return (
        <form action={execute} className="max-w-4xl w-full grid gap-8">
            
            {/* Вывод серверной ошибки (если бэкенд упал или недоступен) */}
            {result.serverError && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                    {result.serverError}
                </div>
            )}

            {/* Вывод ошибок валидации Zod (если пользователь сломал HTML-инпуты) */}
            {result.validationErrors && (
                <ul className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400 space-y-1 list-disc pl-8">
                    {extractValidationErrors(result.validationErrors).map((err, i) => (
                        <li key={i}>{err}</li>
                    ))}
                </ul>
            )}

            <div className="grid gap-6">
                {/* Название сайта */}
                <div>
                    <label htmlFor="siteName" className="block text-xs font-medium text-zinc-500 mb-2 uppercase tracking-wider">
                        Название сайта *
                    </label>
                    <input
                        id="siteName"
                        {...register("siteName")}
                        placeholder="Например: My Project"
                        className="w-full bg-transparent text-3xl font-semibold text-white placeholder-zinc-700 focus:outline-none tracking-tight leading-tight border-b border-white/10 pb-2 transition-all focus:border-rose-500/50"
                    />
                    {fieldErrors.siteName && (
                        <span className="text-xs text-rose-500 mt-2 block">{fieldErrors.siteName.message}</span>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
                    {/* Контактный Email */}
                    <div>
                        <label htmlFor="email" className="block text-xs font-medium text-zinc-500 mb-2 uppercase tracking-wider">
                            Контактный Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            {...register("email")}
                            placeholder="admin@example.com"
                            className="p-3 w-full rounded-xl bg-white/[0.03] border border-white/10 text-white focus:outline-none focus:border-rose-500/50 focus:bg-white/[0.05] transition-all"
                        />
                        {fieldErrors.email && (
                            <span className="text-xs text-rose-500 mt-2 block">{fieldErrors.email.message}</span>
                        )}
                    </div>

                    {/* Описание сайта */}
                    <div className="md:col-span-2">
                        <label htmlFor="description" className="block text-xs font-medium text-zinc-500 mb-2 uppercase tracking-wider">
                            SEO Описание сайта
                        </label>
                        <textarea
                            id="description"
                            rows={3}
                            {...register("description")}
                            placeholder="Краткое описание платформы для поисковых систем..."
                            className="p-4 w-full rounded-xl bg-white/[0.03] border border-white/10 text-white focus:outline-none focus:border-rose-500/50 focus:bg-white/[0.05] transition-all resize-none"
                        ></textarea>
                    </div>
                </div>

                {/* Блок загрузки логотипа */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 mt-4 p-6 rounded-2xl border border-white/5 bg-white/[0.01]">
                    <div className="shrink-0">
                        <label htmlFor="file" className="cursor-pointer group block">
                            <div className="w-24 h-24 rounded-2xl border-2 border-dashed border-zinc-700 flex items-center justify-center relative overflow-hidden bg-white/[0.02] group-hover:border-rose-500/50 transition-colors">
                                {settings.logo ? (
                                    <img src={settings.logo} alt="Логотип сайта" className="object-cover w-full h-full" />
                                ) : (
                                    <ImageIcon className="w-8 h-8 text-zinc-600 group-hover:text-white transition-colors" />
                                )}
                            </div>
                        </label>
                        <input
                            id="file"
                            {...register("file")}
                            type="file"
                            className="hidden"
                            accept="image/*"
                        />
                    </div>
                    <div className="flex-1">
                        <h3 className="text-white font-medium text-lg">Логотип проекта</h3>
                        <p className="text-sm text-zinc-500 max-w-sm mt-1 mb-3">
                            Загрузите логотип (PNG, JPG, WEBP). Максимальный размер файла — 5 МБ. Рекомендуемое соотношение 1:1.
                        </p>
                        {/* Кнопка-дублер для удобства */}
                        <label htmlFor="file" className="inline-flex cursor-pointer text-sm text-zinc-300 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-lg transition-colors">
                            Выбрать файл
                        </label>
                    </div>
                </div>

                {/* Кнопка сохранения */}
                <div className="flex justify-end pt-6 border-t border-white/5 mt-4">
                    <Button 
                        type="submit" 
                        disabled={isExecuting} 
                        className="bg-white text-black hover:bg-zinc-200 px-8 py-6 rounded-xl text-base font-medium transition-colors cursor-pointer"
                    >
                        {isExecuting ? (
                            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Сохранение...</>
                        ) : (
                            "Сохранить настройки"
                        )}
                    </Button>
                </div>
            </div>
        </form>
    );
}