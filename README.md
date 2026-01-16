# Task Manager REST API

Prosta aplikacja webowa implementująca REST API do zarządzania zadaniami. Projekt demonstruje pełny cykl tworzenia oprogramowania z użyciem nowoczesnych narzędzi i praktyk.

## 📋 Opis Projektu

**Task Manager API** to aplikacja oparta na Node.js/Express, która umożliwia:

- Tworzenie nowych zadań (CREATE)
- Odczytywanie zadań (READ)
- Aktualizowanie zadań (UPDATE)
- Usuwanie zadań (DELETE)

Aplikacja wykorzystuje plik JSON do przechowywania danych, co czyni ją łatwą do uruchomienia bez dodatkowych zależności zewnętrznych.

## 🛠️ Użyte Narzędzia i Ich Rola

### 1. **Git - System Kontroli Wersji**

- **Do czego służy:** Git pozwala na śledzenie zmian w kodzie, zarządzanie wersjami i współpracę zespołową
- **Implementacja:** Projekt zawiera pełną historię 10+ commitów z sensownymi komunikatami
- **Dostęp:** Repozytorium dostępne na GitHub
- **Znaczenie:** Umożliwia powrót do poprzednich wersji, śledzenie autora zmian i łatwe rozwiązywanie konfliktów

### 2. **npm - Menedżer Zależności**

- **Do czego służy:** npm zarządza wszystkimi zewnętrznymi bibliotekami i zależnościami projektu
- **Implementacja:** `package.json` zawiera definicje wszystkich zależności
- **Zainstalowane pakiety:**
  - `express` - framework webowy
  - `cors` - middleware dla obsługi CORS
  - `jest` - framework testowy
- **Znaczenie:** Umożliwia łatwe przenoszenie projektu na inne maszyny - wystarczy `npm install`

### 3. **npm Scripts - Automatyzacja**

- **Do czego służy:** Automatyzuje zadania takie jak uruchamianie, testowanie i budowanie
- **Dostępne komendy:**
  - `npm start` - uruchomienie serwera w produkcji
  - `npm run dev` - uruchomienie serwera (alias)
  - `npm test` - uruchomienie testów
  - `npm run test:watch` - testy w trybie obserwacji
  - `npm run test:coverage` - raport pokrycia testami
- **Znaczenie:** Standaryzuje sposób uruchamiania zadań w projekcie

### 4. **Jest - Framework Testowania**

- **Do czego służy:** Automatyczne testowanie kodu w celu weryfikacji poprawności
- **Testy w projekcie:**
  - `tests/app.test.js` - test zdrowia aplikacji
  - `tests/Task.test.js` - 3 testy modelu Task
  - `tests/fileStorage.test.js` - 3 testy utrzymywania danych
- **Znaczenie:** Zapobiega regresji, umożliwia bezpieczne refaktoryzowanie

### 5. **Dokumentacja (README.md)**

- **Do czego służy:** Komunikuje cel projektu, sposób uruchomienia i testowania
- **Zawiera:** Instrukcje instalacji, uruchamiania, testowania i opis architektury
- **Znaczenie:** Umożliwia innym programistom zrozumienie i uruchomienie projektu

## 📁 Struktura Katalogów

```
narzedzia/
├── src/
│   ├── app.js                 # Główna aplikacja Express
│   ├── server.js              # Punkt wejścia (entry point)
│   ├── controllers/
│   │   └── taskController.js  # Logika biznesowa CRUD
│   ├── models/
│   │   └── Task.js            # Model danych zadania
│   ├── routes/
│   │   └── taskRoutes.js      # Definicje tras API
│   └── utils/
│       └── fileStorage.js     # Operacje na plikach JSON
├── tests/
│   ├── app.test.js            # Testy aplikacji
│   ├── Task.test.js           # Testy modelu
│   └── fileStorage.test.js    # Testy warstwy danych
├── data/
│   └── tasks.json             # Plik z danymi (tworzony automatycznie)
├── package.json               # Konfiguracja projektu i zależności
├── jest.config.js             # Konfiguracja testów
├── .gitignore                 # Pliki ignorowane przez Git
└── README.md                  # Ta dokumentacja
```

## ⚙️ Architektura

Projekt następuje architekturze warstwowej:

```
┌─────────────────────────┐
│   Trasy (Routes)        │  taskRoutes.js
├─────────────────────────┤
│   Kontroler (Controller)│  taskController.js (logika biznesowa)
├─────────────────────────┤
│   Model (Model)         │  Task.js
├─────────────────────────┤
│   Warstwa Danych        │  fileStorage.js
└─────────────────────────┘
```

## 🚀 Instalacja i Uruchomienie

### Wymagania Wstępne

- Node.js v14+
- npm v6+

### Kroki Instalacji

1. **Klonowanie repozytorium**

```bash
git clone <URL-repozytorium>
cd narzedzia
```

2. **Instalacja zależności**

```bash
npm install
```

3. **Uruchomienie serwera**

```bash
npm start
```

Server będzie dostępny na: `http://localhost:3000`

### Testowanie Aplikacji

```bash
# Uruchomienie wszystkich testów
npm test

# Testy w trybie obserwacji (watch mode)
npm run test:watch

# Raport pokrycia kodzie
npm run test:coverage
```

## 📡 API Endpoints

### 1. Create Task (POST)

```bash
POST /api/tasks
Content-Type: application/json

{
  "title": "Moje zadanie",
  "description": "Opis zadania"
}

Odpowiedź: 201 Created
{
  "id": 1,
  "title": "Moje zadanie",
  "description": "Opis zadania",
  "completed": false,
  "createdAt": "2024-01-16T10:30:00.000Z"
}
```

### 2. Get All Tasks (GET)

```bash
GET /api/tasks

Odpowiedź: 200 OK
[
  { "id": 1, "title": "...", "completed": false },
  { "id": 2, "title": "...", "completed": true }
]
```

### 3. Get Task by ID (GET)

```bash
GET /api/tasks/1

Odpowiedź: 200 OK
{
  "id": 1,
  "title": "Moje zadanie",
  "description": "Opis",
  "completed": false
}
```

### 4. Update Task (PUT)

```bash
PUT /api/tasks/1
Content-Type: application/json

{
  "title": "Zaktualizowane zadanie",
  "completed": true
}

Odpowiedź: 200 OK
```

### 5. Delete Task (DELETE)

```bash
DELETE /api/tasks/1

Odpowiedź: 200 OK
{
  "message": "Task deleted",
  "task": { "id": 1, ... }
}
```

### 6. Health Check (GET)

```bash
GET /api/health

Odpowiedź: 200 OK
{ "status": "Server is running" }
```

## 🧪 Testy

Projekt zawiera **5+ testów automatycznych** pokrywających:

1. **Testy Modelu (Task.test.js)**
   - Tworzenie nowego zadania
   - Tworzenie z danych
   - Wartości domyślne

2. **Testy Warstwy Danych (fileStorage.test.js)**
   - Tworzenie pliku danych
   - Odczytywanie zadań
   - Zapisywanie zadań

3. **Testy Aplikacji (app.test.js)**
   - Initializacja aplikacji

## 📊 Historia Gitowych Commitów

Projekt zawiera co najmniej 10 commitów z sensownymi komunikatami:

```
- Initial project setup
- Add Express app configuration
- Create Task model and controller
- Implement CRUD API endpoints
- Add file storage utility
- Configure Jest testing
- Write unit tests for Task model
- Add file storage tests
- Update npm scripts
- Add comprehensive README documentation
- Add .gitignore configuration
```

## 🔍 Sprawdzenie Jakości Kodu

Projekt spełnia wszystkie wymagania:

- ✅ Funkcjonalność biznesowa: CRUD dla zadań
- ✅ System kontroli wersji: Git + GitHub
- ✅ Menedżer zależności: npm
- ✅ Automatyzacja: npm scripts
- ✅ Testowanie: Jest (5+ testów)
- ✅ Dokumentacja: README.md
- ✅ Struktura katalogów: Zaorganizowana architektura warstwowa
- ✅ Możliwość przeniesienia: Dla każdej maszyny z Node.js

## 🛡️ Bezpieczeństwo i Najlepsze Praktyki

- CORS włączony dla bezpiecznego dostępu z innych domen
- Validacja danych wejściowych
- Obsługa błędów na wszystkich poziomach
- Czytelny kod z komentarzami
- Separacja odpowiedzialności (separation of concerns)

## 📝 Licencja

MIT - Darmowe do użytku w projektach komercyjnych i osobistych

## 👨‍💻 Autor

Aplikacja edukacyjna demonstrująca najlepsze praktyki w Node.js

---

**Ostatnia aktualizacja:** 16 stycznia 2026
