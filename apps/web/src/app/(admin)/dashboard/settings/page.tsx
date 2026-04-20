import { Metadata } from "next";
import { requireAdmin } from "@/shared/auth/guards"; // Твой гард из shared
import { settingsService } from "@/entities/settings/settings.service";
import { SettingsForm } from "@/features/settings/ui/settings-form";

export const metadata: Metadata = {
    title: "Настройки сайта | Панель управления",
    description: "Глобальные настройки проекта",
};

export default async function AdminSettingsPage() {
    // Только администраторы могут управлять настройками
    await requireAdmin();

    // Получаем текущие настройки сервера (Server Component)
    const settings = await settingsService.getSettings();

    return (
        <div className="w-full max-w-4xl mx-auto py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-semibold text-white tracking-tight">Настройки проекта</h1>
                <p className="text-zinc-500 mt-2">Управляйте глобальными параметрами, названием и логотипом.</p>
            </div>
            
            {/* Передаем данные в клиентскую форму */}
            <div className="glass-panel p-8 rounded-2xl border border-white/5">
                <SettingsForm settings={settings} />
            </div>
        </div>
    );
}