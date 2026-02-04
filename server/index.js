const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;

const markers = new Map();

function getPicsumImageUrl(seed, width = 300, height = 300) {
  return `https://picsum.photos/seed/${seed}/${width}/${height}`;
}

// GET markers - lista wszystkich markerów
app.get('/markers', (req, res) => {
  const list = Array.from(markers.values());
  res.json(list);
});

// GET markers/:id - jeden marker
app.get('/markers/:id', (req, res) => {
  const marker = markers.get(req.params.id);
  if (!marker) {
    return res.status(404).json({ error: 'Marker nie znaleziony' });
  }
  res.json(marker);
});

// POST markers - dodaj marker
app.post('/markers', (req, res) => {
  const { title, description, imageUrl, coordinates } = req.body;
  if (!coordinates || coordinates.latitude == null || coordinates.longitude == null) {
    return res.status(400).json({ error: 'Wymagane: coordinates.latitude i coordinates.longitude' });
  }
  const id = `m${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  const image = imageUrl && imageUrl.trim() ? imageUrl.trim() : getPicsumImageUrl(id);
  const marker = {
    id,
    title: title ?? 'Bez tytułu',
    description: description ?? '',
    imageUrl: image,
    coordinates: {
      latitude: Number(coordinates.latitude),
      longitude: Number(coordinates.longitude),
    },
  };
  markers.set(id, marker);
  res.status(201).json(marker);
});

// PUT markers/:id - edytuj marker
app.put('/markers/:id', (req, res) => {
  const existing = markers.get(req.params.id);
  if (!existing) {
    return res.status(404).json({ error: 'Marker nie znaleziony' });
  }
  const { title, description, imageUrl, coordinates } = req.body;
  const marker = {
    id: existing.id,
    title: title !== undefined ? title : existing.title,
    description: description !== undefined ? description : existing.description,
    imageUrl: imageUrl !== undefined ? (imageUrl.trim() || getPicsumImageUrl(existing.id)) : existing.imageUrl,
    coordinates: coordinates
      ? { latitude: Number(coordinates.latitude), longitude: Number(coordinates.longitude) }
      : existing.coordinates,
  };
  markers.set(req.params.id, marker);
  res.json(marker);
});

// DELETE markers/:id - usuń marker
app.delete('/markers/:id', (req, res) => {
  if (!markers.has(req.params.id)) {
    return res.status(404).json({ error: 'Marker nie znaleziony' });
  }
  markers.delete(req.params.id);
  res.status(204).send();
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`API markerów: http://localhost:${PORT}`);
});
