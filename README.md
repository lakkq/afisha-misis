# Afisha — афиша мероприятий

Учебный проект по курсу «Веб-ориентированные базы данных» (повторная сдача, 2 семестр 2025–2026).
Приложение показывает список мероприятий, позволяет добавлять их в избранное, фильтровать,
добавлять новые события и смотреть подробную информацию.

## Стек

- React 19 + Vite
- React Router DOM
- Material UI (`@mui/material`, `@emotion/react`, `@emotion/styled`)
- Данные организаторов: `https://jsonplaceholder.typicode.com/users`

## Запуск

```bash
npm install
npm run dev
```

Приложение откроется на `http://localhost:5173`.

Сборка production-версии:

```bash
npm run build
npm run preview
```

## Структура

```
src/
  components/   EventCard, EventList, EventForm, Organizers,
                FavoriteConfirmDialog
  context/      FavoritesContext (список и избранное), ToastContext (уведомления)
  data/         events.js — стартовый список мероприятий
  hooks/        useFavoriteToggle — добавление/удаление из избранного
  pages/        Home, EventDetails, Favorites
  theme/        theme.js — тема Material UI
  App.jsx       маршруты, AppBar, провайдеры контекстов
  main.jsx      ThemeProvider, CssBaseline, BrowserRouter
```

## Этапы

1. Компоненты, props, списки, пустое состояние.
2. `useState`, избранное, фильтры по категориям, счётчик.
3. Форма с валидацией, загрузка организаторов через `useEffect` + `fetch`,
   состояния loading / error / retry.
4. `react-router-dom`, страницы Home / EventDetails / Favorites,
   `FavoritesContext` вместо props drilling.
5. `React.memo`, `useCallback`, `useMemo`, семантические теги, ARIA,
   видимый focus, skip-link.
6. Material UI, Toast (Snackbar), модальное подтверждение, Skeleton.

## Проверено

- `npm run build` — сборка проходит;
- `npm run lint` — предупреждения только про fast refresh в файле контекста;
- сценарии добавления, фильтрации, избранного и навигации проверены в браузере.
