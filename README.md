# Todo Frontend - React + TypeScript + Vite

Nowoczesna aplikacja Todo z real-time synchronizacją przez SignalR.

## 🚀 Technologie

- **React 19.2** - Biblioteka UI
- **TypeScript** - Typowanie statyczne
- **Vite 7.2** - Build tool i dev server
- **SignalR** - Real-time komunikacja
- **Axios** - HTTP client
- **React Toastify** - Powiadomienia
- **Lucide React** - Ikony

## 🎨 Kolorystyka

Aplikacja wykorzystuje niebiesko-białą paletę kolorów:

- **Primary Blue**: `#1976d2`
- **Primary Blue Dark**: `#1565c0`
- **Primary Blue Light**: `#42a5f5`
- **Background White**: `#ffffff`
- **Background Light**: `#f5f7fa`
- **Background Blue Light**: `#e3f2fd`

## 📋 Funkcjonalności

### ✅ Zarządzanie zadaniami
- Lista zadań z filtrowaniem (kategoria, priorytet, status)
- Sortowanie (priorytet, data, data utworzenia)
- Tworzenie nowego zadania
- Edycja statusu zadania (Todo/InProgress/Done)
- Oznaczanie jako wykonane
- Usuwanie zadania
- Wyświetlanie szczegółów zadania

### 📁 Zarządzanie kategoriami
- Lista kategorii z kolorami (mapowanie po stronie klienta)
- Tworzenie kategorii z wyborem koloru
- Automatyczne generowanie kolorów z nazwy
- Personalizacja kolorów (localStorage)
- Usuwanie kategorii
- Filtrowanie zadań po kategorii

### 💬 Komentarze do zadań
- Wyświetlanie komentarzy
- Dodawanie komentarzy
- Real-time aktualizacja przez SignalR

### 🌐 Czat globalny
- Panel czatu globalnego
- Wysyłanie wiadomości
- Real-time aktualizacja przez SignalR

### ⚡ Real-time (SignalR)
- Automatyczna synchronizacja zadań
- Automatyczna synchronizacja kategorii
- Real-time komentarze
- Real-time czat globalny

## 🛠️ Instalacja i uruchomienie

### Wymagania
- Node.js 18+
- npm lub yarn
- Backend API działający na https://localhost:44390

### Instalacja zależności
```bash
npm install
```

### Uruchomienie dev server
```bash
npm run dev
```

Aplikacja będzie dostępna pod adresem: http://localhost:5173/

### Build produkcyjny
```bash
npm run build
```

### Preview buildu
```bash
npm run preview
```

## 🔌 Konfiguracja Backend API (IIS Express)

Aplikacja łączy się z backend API przez **Vite Proxy**, co rozwiązuje problem z CORS.

### Backend API:
- **HTTPS URL**: `https://localhost:44390`
- **API URL**: `https://localhost:44390/api`
- **SignalR Hub**: `https://localhost:44390/hubs/tasks`
- **Swagger**: `https://localhost:44390/swagger`

### Vite Proxy:
Frontend używa względnych ścieżek (`/api`, `/hubs`), które są automatycznie przekierowywane do backendu przez Vite proxy.

Konfiguracja proxy znajduje się w pliku `vite.config.ts`:
```typescript
server: {
  proxy: {
    '/api': {
      target: 'https://localhost:44390',
      changeOrigin: true,
      secure: false,
    },
    '/hubs': {
      target: 'https://localhost:44390',
      changeOrigin: true,
      secure: false,
      ws: true,
    },
  },
}
```

Aby zmienić adres backendu, edytuj plik `vite.config.ts`.

## 📁 Struktura projektu

```
src/
├── components/
│   ├── categories/      # Komponenty kategorii
│   ├── chat/           # Czat globalny
│   ├── layout/         # Layout (Header, Sidebar, MainLayout)
│   ├── tasks/          # Komponenty zadań
│   └── ui/             # Podstawowe komponenty UI
├── hooks/              # Custom hooks (useSignalR)
├── services/           # API services
├── types/              # TypeScript interfaces
├── App.tsx             # Główny komponent
├── main.tsx            # Entry point
└── index.css           # Globalne style
```

## 🎯 Główne komponenty

### TaskList
Wyświetla listę zadań z filtrowaniem i sortowaniem.

### TaskCard
Karta pojedynczego zadania z akcjami (edycja, usuwanie, zmiana statusu).

### TaskForm
Formularz tworzenia nowego zadania.

### TaskDetails
Modal ze szczegółami zadania i komentarzami.

### CategoryList
Lista kategorii w sidebarze z kolorami (mapowanymi lokalnie).

### CategoryForm
Formularz tworzenia kategorii z wyborem koloru z palety.

### GlobalChat
Panel czatu globalnego z real-time komunikacją.

## 🎨 System Kolorów Kategorii

### Mapowanie po stronie klienta
Backend **nie przechowuje** kolorów kategorii. Kolory są mapowane i zarządzane po stronie frontendu.

### Automatyczne generowanie
Kolory są generowane **deterministycznie** z nazwy kategorii - ta sama nazwa zawsze daje ten sam kolor.

### Personalizacja
Użytkownik może wybrać kolor z palety podczas tworzenia kategorii. Kolory są zapisywane w **localStorage**.

### Paleta kolorów
12 kolorów do wyboru: czerwony, turkusowy, niebieski, łososiowy, miętowy, żółty, fioletowy, jasnoniebieski, pomarańczowy, zielony, różowy, błękitny.

### Więcej informacji
- **CATEGORY-COLORS.md** - Szczegółowa dokumentacja systemu kolorów
- **MIGRATION-GUIDE.md** - Przewodnik migracji ze starego systemu

## 🔄 SignalR Events

### Nasłuchiwane eventy:
- `TaskCreated` - nowe zadanie
- `TaskUpdated` - aktualizacja zadania
- `TaskDeleted` - usunięcie zadania
- `CategoryCreated` - nowa kategoria
- `CategoryDeleted` - usunięcie kategorii
- `GlobalMessageReceived` - nowa wiadomość w czacie
- `CommentAdded` - nowy komentarz

### Wywoływane metody:
- `SendGlobalMessage(author, message)` - wyślij wiadomość
- `JoinTask(taskId)` - dołącz do grupy zadania
- `LeaveTask(taskId)` - opuść grupę zadania

