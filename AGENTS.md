# Runforge

## Структура проекта

- `frontend/` — React, TypeScript и Vite с React Compiler. Используй Feature-Sliced Design.
- `frontend/src/app/` — точка входа `entry-point/main.tsx`, роутер в `router/` и глобальные стили в `styles/global.scss`.
- `frontend/src/pages/` — страницы `runs` и `run` для маршрутов `/runs` и `/runs/:runId`. Используй React Router в Data Mode.
- `frontend/src/features/` — пользовательские сценарии, `frontend/src/entities/` — доменные сущности.
- `frontend/src/shared/` — переиспользуемый код. Общие стили лежат в `shared/styles/`, миксины и функции — в `shared/styles/helpers/`.
- `server/` — локальные JSON Server и WebSocket-сервер. Данные JSON Server хранятся в `server/db.json`.
- `types/` — общие типы клиента и сервера. На фронтенде импортируй их через `@shared/types`. Этот модуль реэкспортирует типы из `@runforge/types`, доступного серверу напрямую.

Для установки зависимостей и запуска используй pnpm. На фронтенде используй Axios для HTTP-запросов, TanStack Query для серверного состояния и Zustand для общего клиентского состояния. Проверяй код ESLint и форматируй его через `.prettierrc` с плагином сортировки импортов Trivago.

## Стиль интерфейса

- Используй молочный фон, тёмно-синие элементы и единую шкалу отступов. Общие значения храни в `shared/styles/variables.scss` как CSS-переменные и обращайся к ним через `var(...)`.
- Переиспользуй функции и миксины из `shared/styles/helpers`, если они подходят. Vite подключает их во все SCSS-точки входа через `additionalData`.
- Пиши каждый медиамиксин внутри селектора элемента, к которому относятся его правила. Если одно условие применяется к нескольким селекторам, включай миксин отдельно в каждом из них.
- Проверяй удобство интерфейса начиная с ширины 360 px. Для статусов используй текстовую подпись вместе с цветовым различием.

## Правила для React-компонентов

- Не деструктурируй props в аргументах компонента.

  Пример

  ```tsx
  interface Props {
  	title: string
  }

  export const Example = (props: Props) => {
  	const { title } = props

  	return <h2>{title}</h2>
  }
  ```

- Не используй `useEffect`, если задачу можно решить без него.
- Не усложняй компоненты преждевременной оптимизацией.
- Используй семантический HTML.
- При создании UI страницы объявляй локальную константу `titleId` для главного заголовка, передавай её в `aria-labelledby` у содержащего этот заголовок `<section>` и в `id` у `<h1>`.

## Команды

- `pnpm install` — установить зависимости workspace.
- `pnpm dev` — запустить фронтенд и оба mock-сервера.
- `pnpm --filter frontend build` — проверить типы и собрать фронтенд.
- `pnpm --filter frontend lint` — проверить фронтенд ESLint.
- `pnpm --filter server dev` — запустить JSON Server и WebSocket с симулятором.
- `pnpm --filter server dev:api` — запустить только JSON Server на порту `3001`.
- `pnpm --filter server dev:ws` — запустить WebSocket с симулятором на порту `3002`.

JSON Server запускается с `NODE_ENV=production`, чтобы автоперечитывание файла не откатывало параллельные PATCH. После ручного редактирования `db.json` перезапусти JSON Server.
