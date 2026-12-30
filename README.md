# L8_NodeBase

Лаба 8 по Node.js (вариант 7).

Запуск:
```
npm i
npm start
```

Скрипты:
- `npm start` — запуск через nodemon (`.env.development`)
- `npm run build` — режим `.env.production`
- `npm run deploy` — режим `.env.domain`
- `npm run os` — модуль OS (`.env`, доступ при `MODE=admin`)
- `npm run fs` — проверка функций ФС (sync и async, без потоков)
- `npm run bcrypt` — шифрование 13 паролей
- `npm run use` — загрузка пользователей и запись в `users/names.txt` и `users/emails.txt`

Перед запуском скопировать `.env.example` в `.env` и вписать свои данные.

По sync vs async: синхронные функции блокируют главный поток пока не закончится работа с файлом, асинхронные отдают задачу в libuv и не тормозят остальной код.
