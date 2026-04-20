import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const input = process.argv[2];
if (!input) {
  console.error('❌ Пожалуйста, укажите название модуля для удаления (например: npm run remove test)');
  process.exit(1);
}

const pluralize = (word) => {
    if (word.endsWith('y')) return word.slice(0, -1) + 'ies';
    if (!word.endsWith('s')) return word + 's';
    return word;
};

const pluralName = pluralize(input.toLowerCase());
const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const PluralPascal = capitalize(pluralName);

const SRC_DIR = path.join(__dirname, '..', 'src');
const ENTITIES_DIR = path.join(SRC_DIR, 'entities', pluralName);
const FEATURES_DIR = path.join(SRC_DIR, 'features', pluralName);

async function remove() {
    console.log(`🗑  Начинаем удаление модуля: ${PluralPascal}...`);

    let deleted = false;

    try {
        // Проверяем существование перед удалением
        await fs.access(ENTITIES_DIR);
        await fs.rm(ENTITIES_DIR, { recursive: true, force: true });
        console.log(`✅ Удалена папка: entities/${pluralName}`);
        deleted = true;
    } catch (e) {
        /* Папка не существует */
    }

    try {
        await fs.access(FEATURES_DIR);
        await fs.rm(FEATURES_DIR, { recursive: true, force: true });
        console.log(`✅ Удалена папка: features/${pluralName}`);
        deleted = true;
    } catch (e) {
         /* Папка не существует */
    }

    if (deleted) {
        console.log(`\n✨ Модуль ${PluralPascal} успешно удален!`);
        console.log(`👉 Не забудьте также почистить связанные роуты из API_ROUTES и APP_ROUTES`);
    } else {
        console.log(`\n⚠️ Модуль ${PluralPascal} не найден (папки entities/${pluralName} и features/${pluralName} отсутствуют).`);
    }
}

remove().catch(console.error);
