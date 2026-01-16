# Quick Start Guide

## Uruchomienie Aplikacji

### Opcja 1: Lokalne (Rekomendowane dla Developmentu)

```bash
# 1. Zainstaluj zależności
npm install

# 2. Uruchom serwer
npm start

# 3. Serwer będzie dostępny na http://localhost:3000
```

### Opcja 2: Docker

```bash
# Zbuduj i uruchom w kontenerze
docker-compose up --build

# Serwer będzie dostępny na http://localhost:3000
```

## Testowanie Aplikacji

### Uruchomienie Testów

```bash
# Uruchom wszystkie testy
npm test

# Testy w trybie watch (auto-refresh)
npm run test:watch

# Raport pokrycia kodzie (coverage)
npm run test:coverage
```

### Manualne Testowanie API

Możesz używać narzędzi takich jak:

- **curl** (linia komend)
- **Postman** (GUI)
- **Thunder Client** (VS Code)
- **REST Client** (VS Code)

#### Przykład z curl:

```bash
# Dodaj nowe zadanie
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Moje zadanie","description":"Opis"}'

# Pobierz wszystkie zadania
curl http://localhost:3000/api/tasks

# Pobierz zadanie o ID 1
curl http://localhost:3000/api/tasks/1

# Zaktualizuj zadanie
curl -X PUT http://localhost:3000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'

# Usuń zadanie
curl -X DELETE http://localhost:3000/api/tasks/1

# Health check
curl http://localhost:3000/api/health
```

## Rozwiązywanie Problemów

| Problem                     | Rozwiązanie                                     |
| --------------------------- | ----------------------------------------------- |
| Port 3000 zajęty            | Zmień PORT: `PORT=4000 npm start`               |
| node_modules nie znalezione | Uruchom `npm install`                           |
| Testy się nie uruchamiają   | Upewnij się, że Node.js v14+ jest zainstalowany |
| Docker error                | Sprawdź czy Docker Desktop jest uruchomiony     |

## Struktura Danych

Zadania są przechowywane w `data/tasks.json`:

```json
[
  {
    "id": 1,
    "title": "Moje zadanie",
    "description": "Opis zadania",
    "completed": false,
    "createdAt": "2024-01-16T10:30:00.000Z"
  }
]
```
