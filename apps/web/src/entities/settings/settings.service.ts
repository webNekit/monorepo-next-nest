import { httpServer } from "@/shared/api/http-server";
import { BackendResponse } from "@/shared/auth/types";
import { SiteSettings } from "./settings.type";
import { API_ROUTES } from "@/shared/routes/api-routes";

export const settingsService = {
    async getSettings() {
        const response = await httpServer<BackendResponse<SiteSettings>>({
            method: "GET",
            cache: "no-store",
            endpoint: API_ROUTES.SETTINGS.INDEX,
        });
        return response.data;
    },

    async upsertSettings(formData: FormData) {
        const response = await httpServer<BackendResponse<SiteSettings>>({
            method: "PATCH",
            body: formData,
            endpoint: API_ROUTES.SETTINGS.INDEX,
        });
        return response.data;
    },
};