# Отчёт по шагу 05 - Матвеев Андрей ИСр25-1

- **Ссылка на Pages:** https://anbier-gazer.github.io/kitis-isr/steps/step-5-js-events
- **Ссылка на папку шага в репозитории:** https://github.com/anbie-gazer/kitis-isr/steps/step-5-js-events
- **Автопроверка:** 9, 9 (прогнал check.html, число честное)

## Что сделано

- [x] скопировал renderDay с шага 4
- [x] сделал selectDay и по интуиции взял classList.toggle/add/remove
- [x] selectDay(0) работает так что добавил event listener для кнопок дней
- [x] updateFav обновляет все нужное для избранного, classList не работает но высвечивается в getAttribute

## ИИ (обязательно, честно)

Не использовал

## Затыки и вопросы

- не указывалось как добавить классы через classList
- также с aria-pressed, которое является атрибутом
- tick: не сразу указано что нужна точность посекундная
- forEach(t, index) <- есть index (увидел через автозаполнение), т.к index lesson-meta идентичен его дню с lesson-card я использовал это (скорее всего пропустил шаг?) 

## Готов к защите

Частично да, не полностью привык к JS