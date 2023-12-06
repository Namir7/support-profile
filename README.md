# LMS Support Profile

## Авторизация

1. Кроссдоменая авторизация по cookie - лямбда должна быть внутри домена, в котором находится любое приложение из lms (admin, tutor, student), и должно быть установлено валидное значение cookie[a_token] (пользователь должен быть авторизован)

2. Авторизация токену в параметре запроса - В запросе передается валидный парметр по ключу "token"

## Параметры запроса

1. strategy - SINGLE_BY_ID или MULTIPLE_BY_EMAILS
   если strategy = SINGLE_BY_ID, то передаем userId параметр,
   если strategy = MULTIPLE_BY_EMAILS, то передаем emails параметр
2. userId - id-шник пользователя\
   пример: userId=8a0e33f8-a376-49ea-963a-26a46ad19398
3. emails - список валидных email-ов в формате массива JSON\
   пример: emails=["user_2@example.com","user_1@testq.com"]

4. lang - язык, ‘en' или 'pt’ или 'es’ ( en - по-дефолту )

5. token - токен для авторизации в lms