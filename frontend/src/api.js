const API_BASE = 'http://127.0.0.1:8000/api';

export async function listDecks() {
  const res = await fetch(`${API_BASE}/decks/`);
  if (!res.ok) throw new Error('Failed to load decks');
  return res.json();
}

export async function uploadDeck(file) {
  const formData = new FormData();
  formData.append('file', file);
  const res = await fetch(`${API_BASE}/decks/`, {
    method: 'POST',
    body: formData,
  });
  if (!res.ok) throw new Error('Failed to upload deck');
  return res.json();
}

export async function deleteDeck(id) {
  const res = await fetch(`${API_BASE}/decks/${id}/`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete deck');
}
