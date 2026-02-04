# API markerów (REST)

## Uruchomienie

```bash
cd server
npm install
npm start
```

Serwer nasłuchuje na `http://localhost:3000`.

## Endpointy

| Metoda | Ścieżka        | Opis                    |
|--------|----------------|-------------------------|
| GET    | /markers       | Lista wszystkich markerów |
| GET    | /markers/:id   | Jeden marker            |
| POST   | /markers       | Dodaj marker            |
| PUT    | /markers/:id   | Edytuj marker           |
| DELETE | /markers/:id   | Usuń marker             |

## Format markera

- **title** (string) – tytuł
- **description** (string) – opis
- **imageUrl** (string, opcjonalnie) – URL zdjęcia; jeśli brak, używane jest losowe zdjęcie z [Lorem Picsum](https://picsum.photos/) (seed = id markera)
- **coordinates** – `{ latitude: number, longitude: number }`

### Przykład POST /markers

```json
{
  "title": "Mój punkt",
  "description": "Opis miejsca",
  "coordinates": { "latitude": 52.4064, "longitude": 16.9252 }
}
```

`imageUrl` można pominąć – wtedy serwer ustawi zdjęcie z Picsum.
