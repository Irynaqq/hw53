# Homework 53 — Encoding та Environment

## Опис
У цьому завданні реалізовано набір функцій для:

- визначення режиму відладки (`isDebugMode`)
- кодування рядків у Base64 та Hex
- декодування даних
- безпечного декодування з перевіркою валідності

## Функції

### isDebugMode()
Перевіряє значення `NODE_ENV` та повертає `true`, якщо середовище — `development`.

### encodeToBase64(...args)
Об'єднує аргументи через `:` і кодує у Base64.

### encodeToHex(...args)
Об'єднує аргументи через `:` і кодує у Hex.

### decodeFromBase64(str)
Декодує Base64 рядок.

### decodeFromHex(str)
Декодує Hex рядок.

### safeDecodeFromBase64(str)
Перевіряє валідність Base64 та декодує.

### safeDecodeFromHex(str)
Перевіряє валідність Hex та декодує.

## Запуск

```bash
node main.js
```