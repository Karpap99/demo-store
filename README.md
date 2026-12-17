# Demo Store

Невеликий навчальний магазин для тестового завдання. Дані беруться з публічного API [DummyJSON](https://dummyjson.com/docs/products), ключ не потрібен.

**Умови завдання — у [TASK.md](TASK.md).**

## Запуск

```bash
npm install
npm run dev
```

Сайт відкриється на http://localhost:3000.

## Стек

- Next.js 16 (App Router, увімкнено Cache Components)
- TypeScript
- Tailwind CSS 4

## Структура

| Шлях | Що там |
| --- | --- |
| `app/page.tsx` | Каталог на головній |
| `app/product/[id]/page.tsx` | Сторінка товару |
| `components/ProductCard.tsx` | Картка товару в каталозі |
| `components/Header.tsx` | Шапка з лічильником кошика |
| `components/CartProvider.tsx` | Стан кошика (React context) |
| `components/AddToCartButton.tsx` | Кнопка «У кошик» |
| `lib/products.ts` | Запити до API DummyJSON |
| `lib/format.ts` | Форматування ціни |

## Як здати завдання

Працюйте в гілці `test/<ваше-ім'я>` і відкрийте pull request у `main`. Звіт напишіть в описі pull request.
