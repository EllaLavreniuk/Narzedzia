# Task Manager REST API - Contribution Guidelines

## Gałęzie Git

- `main` - stabilna wersja produkcyjna
- `develop` - wersja testowa
- `feature/*` - nowe funkcjonalności

## Konwencje Commitów

- `feat: dodanie nowej funkcjonalności`
- `fix: naprawienie błędu`
- `docs: aktualizacja dokumentacji`
- `test: dodanie testów`
- `refactor: zmiana kodu bez nowych funkcji`

## Procedura Merowania

1. Utwórz branch z `develop`
2. Napisz testy
3. Stwórz Pull Request
4. Czekaj na przegląd kodu
5. Merge do `develop`, następnie do `main`

## Standardy Kodowania

- Używaj `const/let` zamiast `var`
- Dodawaj komentarze do skomplikowanego kodu
- Formatuj kod za pomocą `npm run lint`
