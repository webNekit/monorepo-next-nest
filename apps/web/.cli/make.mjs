import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const input = process.argv[2];
if (!input) {
  console.error('❌ Пожалуйста, укажите название модуля (например: npm run make article или npm run make category)');
  process.exit(1);
}

const singularize = (word) => {
    if (word.endsWith('ies')) return word.slice(0, -3) + 'y';
    if (word.endsWith('s')) return word.slice(0, -1);
    return word;
};
const pluralize = (word) => {
    if (word.endsWith('y')) return word.slice(0, -1) + 'ies';
    if (!word.endsWith('s')) return word + 's';
    return word;
};

const singularName = singularize(input.toLowerCase());
const pluralName = pluralize(input.toLowerCase());

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const SingularPascal = capitalize(singularName);
const PluralPascal = capitalize(pluralName);

const SRC_DIR = path.join(__dirname, '..', 'src');
const ENTITIES_DIR = path.join(SRC_DIR, 'entities', pluralName);
const FEATURES_DIR = path.join(SRC_DIR, 'features', pluralName);

const templates = [
  // ---------------- ENTITIES ----------------
  {
    path: path.join(ENTITIES_DIR, `${pluralName}.type.ts`),
    content: `export interface ${SingularPascal} {
    id: string;
    createdAt: string;
    updatedAt: string;
}

export interface ${SingularPascal}QueryParams {
    // ...ваши фильтры (например: search?: string)
}
`
  },
  {
    path: path.join(ENTITIES_DIR, `${pluralName}.schema.ts`),
    content: `import { z } from "zod";
import { zfd } from "zod-form-data";

export const create${SingularPascal}Schema = zfd.formData({
    // TODO: добавьте поля (например: title: zfd.text(z.string()))
});

export const update${SingularPascal}Schema = zfd.formData({
    // TODO: добавьте поля 
});

export type Create${SingularPascal}Input = z.infer<typeof create${SingularPascal}Schema>;
export type Update${SingularPascal}Input = z.infer<typeof update${SingularPascal}Schema>;
`
  },
  {
    path: path.join(ENTITIES_DIR, `${pluralName}.service.ts`),
    content: `import { httpServer } from "@/shared/api/http-server";
import { ${SingularPascal}, ${SingularPascal}QueryParams } from "./${pluralName}.type";
import { Create${SingularPascal}Input, Update${SingularPascal}Input } from "./${pluralName}.schema";
import { BackendResponse } from "@/shared/auth/types";
import { API_ROUTES } from "@/shared/routes/api-routes";

export const ${pluralName}Service = {
    async getAll(params?: ${SingularPascal}QueryParams) {
        const searchParams = new URLSearchParams();
        const query = searchParams.toString() ? \`?\${searchParams.toString()}\` : "";

        const response = await httpServer<BackendResponse<${SingularPascal}[]>>({
            method: "GET",
            cache: "no-cache",
            // TODO: Раскомментировать, когда добавите роут в API_ROUTES
            // endpoint: \`\${API_ROUTES.${PluralPascal.toUpperCase()}.INDEX}\${query}\`,
            endpoint: \`/${pluralName}\${query}\` 
        });

        return response.data;
    },

    async getById(id: string) {
        const response = await httpServer<BackendResponse<${SingularPascal}>>({
            method: "GET",
            cache: "no-store",
            // endpoint: API_ROUTES.${PluralPascal.toUpperCase()}.SHOW(id),
            endpoint: \`/${pluralName}/\${id}\`
        });
        return response.data;
    },

    async create(data: Create${SingularPascal}Input) {
        return httpServer<BackendResponse<${SingularPascal}>>({
            method: "POST",
            body: data,
            // endpoint: API_ROUTES.${PluralPascal.toUpperCase()}.CREATE(),
            endpoint: \`/${pluralName}\`
        });
    },

    async update(id: string, data: Update${SingularPascal}Input) {
        return httpServer<BackendResponse<${SingularPascal}>>({
            method: "PATCH",
            body: data,
            // endpoint: API_ROUTES.${PluralPascal.toUpperCase()}.UPDATE(id),
            endpoint: \`/${pluralName}/\${id}\`
        });
    },

    async delete(id: string) {
        return httpServer<BackendResponse<${SingularPascal}>>({
            method: "DELETE",
            // endpoint: API_ROUTES.${PluralPascal.toUpperCase()}.DELETE(id),
            endpoint: \`/${pluralName}/\${id}\`
        });
    },
};
`
  },
  {
    path: path.join(ENTITIES_DIR, `${pluralName}.commands.ts`),
    content: `import { Create${SingularPascal}Input, Update${SingularPascal}Input } from "./${pluralName}.schema";
import { CommandResult } from "@/shared/types/command";
import { ${pluralName}Service } from "./${pluralName}.service";

export type ${SingularPascal}CommandResult = CommandResult;

export async function create${SingularPascal}Command(data: Create${SingularPascal}Input): Promise<${SingularPascal}CommandResult> {
    try {
        await ${pluralName}Service.create(data);
        return { success: true };
    } catch (error: unknown) {
        return { success: false, error: error instanceof Error ? error.message : "Ошибка создания" };
    }
}

export async function update${SingularPascal}Command(id: string, data: Update${SingularPascal}Input): Promise<${SingularPascal}CommandResult> {
    try {
        await ${pluralName}Service.update(id, data);
        return { success: true };
    } catch (error: unknown) {
        return { success: false, error: error instanceof Error ? error.message : "Ошибка обновления" };
    }
}

export async function delete${SingularPascal}Command(id: string): Promise<${SingularPascal}CommandResult> {
    try {
        await ${pluralName}Service.delete(id);
        return { success: true };
    } catch (error: unknown) {
        return { success: false, error: error instanceof Error ? error.message : "Ошибка удаления" };
    }
}
`
  },

  // ---------------- FEATURES ----------------
  {
    path: path.join(FEATURES_DIR, 'actions', `${pluralName}.action.ts`),
    content: `"use server";

import { z } from 'zod';
import { actionClient } from '@/shared/lib/safe-action';
import { create${SingularPascal}Schema, update${SingularPascal}Schema } from '@/entities/${pluralName}/${pluralName}.schema';
import { create${SingularPascal}Command, update${SingularPascal}Command, delete${SingularPascal}Command } from '@/entities/${pluralName}/${pluralName}.commands';
import { redirectWithToast, revalidateAndRedirectWithToast } from '@/shared/lib/server-action';
// import { APP_ROUTES } from '@/shared/routes/app-routes';

// TODO: Раскомментировать, когда добавите роут
// const PATH = APP_ROUTES.ADMIN.${PluralPascal.toUpperCase()}.INDEX();
const PATH = '/dashboard/${pluralName}';

export const create${SingularPascal}Action = actionClient
    .schema(create${SingularPascal}Schema)
    .action(async ({ parsedInput }) => {
        const result = await create${SingularPascal}Command(parsedInput);
        if (!result.success) redirectWithToast(PATH, 'error', result.error);
        revalidateAndRedirectWithToast(PATH, "success", "Успешно создано!");
    });

export const update${SingularPascal}Action = actionClient
    .bindArgsSchemas<[id: z.ZodString]>([z.string()])
    .schema(update${SingularPascal}Schema)
    .action(async ({ parsedInput, bindArgsParsedInputs: [id] }) => {
        const result = await update${SingularPascal}Command(id, parsedInput);
        if (!result.success) redirectWithToast(PATH, "error", result.error);
        revalidateAndRedirectWithToast(PATH, "success", "Успешно обновлено!");
    });

export const delete${SingularPascal}Action = actionClient
    .bindArgsSchemas<[id: z.ZodString]>([z.string()])
    .action(async ({ bindArgsParsedInputs: [id] }) => {
        const result = await delete${SingularPascal}Command(id);
        if (!result.success) redirectWithToast(PATH, "error", result.error);
        revalidateAndRedirectWithToast(PATH, "success", "Успешно удалено!");
    });
`
  },
  {
    path: path.join(FEATURES_DIR, 'hooks', `use-create-${singularName}-form.ts`),
    content: `"use client"

import { Create${SingularPascal}Input, create${SingularPascal}Schema } from "@/entities/${pluralName}/${pluralName}.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

export function useCreate${SingularPascal}Form() {
    return useForm<Create${SingularPascal}Input>({
        resolver: zodResolver(create${SingularPascal}Schema),
        defaultValues: { },
    });
}
`
  },
  {
    path: path.join(FEATURES_DIR, 'hooks', `use-update-${singularName}-form.ts`),
    content: `"use client"

import { Update${SingularPascal}Input, update${SingularPascal}Schema } from "@/entities/${pluralName}/${pluralName}.schema";
import { ${SingularPascal} } from "@/entities/${pluralName}/${pluralName}.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

export function useUpdate${SingularPascal}Form(${singularName}: ${SingularPascal}) {
    return useForm<Update${SingularPascal}Input>({
        resolver: zodResolver(update${SingularPascal}Schema),
        defaultValues: { },
    });
}
`
  },
  {
    path: path.join(FEATURES_DIR, 'models', 'query-params.ts'),
    content: `import { createSearchParamsCache, parseAsString } from "nuqs/server";

export const ${pluralName}QueryParamsCache = createSearchParamsCache({
    search: parseAsString.withDefault(""),
});
`
  },
  {
    path: path.join(FEATURES_DIR, 'ui', `create-${singularName}-form.tsx`),
    content: `"use client";

import { useAction } from "next-safe-action/hooks";
import { useCreate${SingularPascal}Form } from "../hooks/use-create-${singularName}-form";
import { create${SingularPascal}Action } from "../actions/${pluralName}.action";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { extractValidationErrors } from "@/shared/lib/utils";

export function Create${SingularPascal}Form() {
    const { register, formState: { errors: fieldErrors } } = useCreate${SingularPascal}Form();
    const { execute, isExecuting, result } = useAction(create${SingularPascal}Action);

    return (
        <form action={execute} className="max-w-2xl mx-auto grid gap-8">
            {result?.serverError && (
                <div className="p-4 rounded-xl bg-red-500/10 text-red-400 text-sm">{result.serverError}</div>
            )}
            
            {result?.validationErrors && (
                <ul className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400 space-y-1 list-disc pl-8">
                    {extractValidationErrors(result.validationErrors).map((err, i) => <li key={i}>{err}</li>)}
                </ul>
            )}

            {/* TODO: ДОБАВЬТЕ ВАШИ ИНПУТЫ ЗДЕСЬ */}

            <div className="flex justify-end pt-6 border-t border-white/5">
                <Button type="submit" disabled={isExecuting} className="bg-white text-black hover:bg-zinc-200 px-8 py-6 rounded-xl font-medium cursor-pointer">
                    {isExecuting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Создание...</> : "Создать"}
                </Button>
            </div>
        </form>
    );
}
`
  },
  {
    path: path.join(FEATURES_DIR, 'ui', `edit-${singularName}-form.tsx`),
    content: `"use client";

import { useAction } from "next-safe-action/hooks";
import { useUpdate${SingularPascal}Form } from "../hooks/use-update-${singularName}-form";
import { update${SingularPascal}Action } from "../actions/${pluralName}.action";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { extractValidationErrors } from "@/shared/lib/utils";
import { ${SingularPascal} } from "@/entities/${pluralName}/${pluralName}.type";

export function Edit${SingularPascal}Form({ ${singularName} }: { ${singularName}: ${SingularPascal} }) {
    const { register, formState: { errors: fieldErrors } } = useUpdate${SingularPascal}Form(${singularName});
    const updateActionWithId = update${SingularPascal}Action.bind(null, ${singularName}.id);
    const { execute, isExecuting, result } = useAction(updateActionWithId);

    return (
        <form action={execute} className="max-w-2xl mx-auto grid gap-8">
            {result?.serverError && (
                <div className="p-4 rounded-xl bg-red-500/10 text-red-400 text-sm">{result.serverError}</div>
            )}
            
            {result?.validationErrors && (
                <ul className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400 space-y-1 list-disc pl-8">
                    {extractValidationErrors(result.validationErrors).map((err, i) => <li key={i}>{err}</li>)}
                </ul>
            )}

            {/* TODO: ДОБАВЬТЕ ВАШИ ИНПУТЫ ЗДЕСЬ */}

            <div className="flex justify-end pt-6 border-t border-white/5">
                <Button type="submit" disabled={isExecuting} className="bg-white text-black hover:bg-zinc-200 px-8 py-6 rounded-xl font-medium cursor-pointer">
                    {isExecuting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Сохранение...</> : "Сохранить изменения"}
                </Button>
            </div>
        </form>
    );
}
`
  },
  {
    path: path.join(FEATURES_DIR, 'ui', `delete-${singularName}-form.tsx`),
    content: `"use client";

import { useAction } from "next-safe-action/hooks";
import { delete${SingularPascal}Action } from "../actions/${pluralName}.action";
import { Loader2 } from "lucide-react";

export function Delete${SingularPascal}Form({ id }: { id: string }) {
    const actionWithId = delete${SingularPascal}Action.bind(null, id);
    const { execute, isExecuting } = useAction(actionWithId);

    return (
        <button onClick={() => execute()} disabled={isExecuting} className="px-3 py-1.5 text-sm text-red-400 hover:bg-red-500/10 rounded-lg transition-colors cursor-pointer disabled:opacity-50">
            {isExecuting ? <Loader2 className="w-4 h-4 animate-spin"/> : "Удалить"}
        </button>
    );
}
`
  },
  {
    path: path.join(FEATURES_DIR, 'ui', 'table.tsx'),
    content: `"use client";

import { ${SingularPascal} } from "@/entities/${pluralName}/${pluralName}.type";
import { Delete${SingularPascal}Form } from "./delete-${singularName}-form";

export function ${PluralPascal}Table({ ${pluralName} }: { ${pluralName}: ${SingularPascal}[] }) {
    return (
        <div className="w-full">
            <h2 className="text-xl font-semibold mb-4">Список: ${PluralPascal}</h2>
            {${pluralName}.length === 0 ? (
                <p className="text-zinc-500">Нет данных</p>
            ) : (
                <ul className="space-y-2">
                    {${pluralName}.map(item => (
                        <li key={item.id} className="p-4 bg-zinc-900 rounded-xl flex items-center justify-between">
                            <span className="text-white">{item.id}</span>
                            <div className="flex gap-2">
                                <Delete${SingularPascal}Form id={item.id} />
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
`
  }
];

async function generate() {
    console.log(`🚀 Начинаем генерацию модуля: ${PluralPascal} (${SingularPascal})`);

    for (const file of templates) {
        const dir = path.dirname(file.path);
        await fs.mkdir(dir, { recursive: true });
        
        try {
            await fs.access(file.path);
            console.log(`⚠️  Файл уже существует, пропускаем: ${path.relative(SRC_DIR, file.path)}`);
        } catch {
            await fs.writeFile(file.path, file.content, 'utf-8');
            console.log(`✅ Создан файл: ${path.relative(SRC_DIR, file.path)}`);
        }
    }

    console.log(`\n✨ Модуль ${PluralPascal} успешно сгенерирован!`);
    console.log(`👉 Осталось добавить роуты в API_ROUTES и APP_ROUTES`);
}

generate().catch(console.error);
