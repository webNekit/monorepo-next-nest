Действуй как Senior Fullstack Developer (NestJS + Next.js + Prisma).
Я передаю тебе файл с полным кодом моего monorepo-проекта (TurboRepo). Сейчас это отличный стартовый шаблон (Boilerplate), но в нем зашита специфика конкретного проекта (система блогов, курсов, ресурсов и фриланс-биржи).

Твоя задача — очистить проект от специфичной бизнес-логики, оставив только чистое, работающее ядро шаблона. После твоих правок проект должен запускаться без ошибок компиляции и сломанных импортов.

### 📌 ЧТО НУЖНО ОСТАВИТЬ (Ядро шаблона):

1. Инфраструктуру (Turbo, ESLint, Prettier, TypeScript config, CLI-скрипты `.cli/make.mjs` и `.cli/remove.mjs`).
2. Базовые сущности и модули:
   - Auth (аутентификация, куки, токены).
   - Users (управление пользователями, роли ADMIN/USER, профиль).
   - Settings (глобальные настройки сайта - это частый функционал для админок, оставляем).
   - Prisma (подключение к БД).
3. Всю папку `src/common` в API и `src/shared`, `src/widgets`, `src/components` в Web.
4. Функционал сессий (`SessionTimer`) и статуса бэкенда (`BackendStatus`).

### 🗑 ЧТО НУЖНО УДАЛИТЬ (Специфика проекта):

Сущности: Articles (Статьи), Categories (Категории), Courses (Курсы), Lessons (Уроки), Resources (Ресурсы), Favorites (Избранное).

### 🛠 ПОШАГОВЫЙ ПЛАН ДЕЙСТВИЙ (Что тебе нужно сделать):

**ШАГ 1: База данных (Prisma)**
Напиши обновленный файл `apps/api/prisma/schema.prisma`.

- Оставь только модели `User` и `SiteSettings`, а также `enum Role`.
- Удали модели `Category`, `Course`, `Lesson`, `Article`, `Resource` и `enum CategoryType`.
- Очисти модель `User` от связей с удаленными моделями (`authoredCourses`, `savedCourses` и т.д.).

**ШАГ 2: Очистка API (NestJS)**

1. Дай список команд `rm -rf` для удаления папок из `apps/api/src/modules/`: `articles`, `categories`, `courses`, `lessons`, `resources`, `favorites`.
2. Напиши обновленный `apps/api/src/app.module.ts`, убрав импорты удаленных модулей.

**ШАГ 3: Очистка Web (Next.js) - Логика и UI**

1. Дай список команд `rm -rf` для удаления папок из:
   - `apps/web/src/entities/`: `articles`, `categories`, `resources`.
   - `apps/web/src/features/`: `articles`, `categories`, `resources`.
   - `apps/web/src/app/(admin)/dashboard/`: `articles`, `categories`, `resources`.
2. Напиши обновленные конфигурации роутов:
   - `apps/web/src/shared/routes/api-routes.ts` (удали удаленные эндпоинты).
   - `apps/web/src/shared/routes/app-routes.ts` (удали роуты админки для статей, ресурсов, категорий).

**ШАГ 4: Очистка Web (Next.js) - Клиентская часть и Главная страница**
Текущая главная страница (`apps/web/src/app/(public)/page.tsx`) и сайдбары (`FilterSidebar`, `Sidebar` с вакансиями) содержат верстку фриланс-биржи.

1. Напиши новый, максимально простой `apps/web/src/app/(public)/page.tsx` (например, красивый Hero-блок с приветствием "Welcome to Starter Kit" и ссылками на Login/Dashboard).
2. Напиши обновленный `apps/web/src/app/(public)/layout.tsx`, убрав из него импорты и рендер `Sidebar` и `FilterSidebar`, оставив просто рендер `children` и `Header` (или базовый Navbar).
3. Дай команды на удаление специфичных виджетов из `apps/web/src/widgets/public/`: `filter-sidebar`, `job-feed`, `sidebar`.

**Формат ответа:**
Выдавай ответ структурировано. Сначала единый блок bash-команд для удаления всех лишних папок и файлов. Затем — полные коды обновленных файлов (с указанием пути к файлу комментариями), которые необходимо переписать, чтобы проект не сломался.
