import { useEffect, useRef, useState } from 'react';
import { listDecks, uploadDeck, deleteDeck } from './api';
import './App.css';

const SLIDE_WIDTH = 1920;
const SLIDE_HEIGHT = 1080;

function DeckPreview({ deck }) {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(0.13);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / SLIDE_WIDTH);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="deck-preview" ref={containerRef}>
      <iframe
        title={deck.title}
        sandbox="allow-scripts"
        src={`${deck.file}?v=${deck.id}`}
        tabIndex={-1}
        style={{
          width: SLIDE_WIDTH,
          height: SLIDE_HEIGHT,
          transform: `scale(${scale})`,
        }}
      />
    </div>
  );
}

function PresentOverlay({ deck, onExit }) {
  return (
    <div className="present-overlay">
      <button className="present-exit" onClick={onExit} title="Exit presentation (Esc)">
        ✕
      </button>
      <iframe
        title={deck.title}
        sandbox="allow-scripts"
        src={`${deck.file}?v=${deck.id}`}
        className="present-frame"
      />
    </div>
  );
}

function App() {
  const [decks, setDecks] = useState([]);
  const [error, setError] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [presentingDeck, setPresentingDeck] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    function handleFullscreenChange() {
      if (!document.fullscreenElement) {
        setPresentingDeck(null);
      }
    }
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  async function refresh() {
    try {
      setDecks(await listDecks());
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  async function handleFileChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      await uploadDeck(file);
      await refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      fileInputRef.current.value = '';
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this deck?')) return;
    try {
      await deleteDeck(id);
      await refresh();
    } catch (err) {
      setError(err.message);
    }
  }

  function handlePresent(deck) {
    setPresentingDeck(deck);
    document.documentElement.requestFullscreen?.().catch(() => {});
  }

  function handleExitPresent() {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    }
    setPresentingDeck(null);
  }

  return (
    <>
      <div className="app">
        <header className="app-header">
          <div>
            <h1>Slide Decks</h1>
            <div className="subtitle">Upload an HTML deck, present it in one click</div>
          </div>
          <label className={`upload-btn${uploading ? ' disabled' : ''}`}>
            {uploading ? 'Uploading…' : '+ Upload deck'}
            <input
              ref={fileInputRef}
              type="file"
              accept=".html"
              onChange={handleFileChange}
              disabled={uploading}
              hidden
            />
          </label>
        </header>

        {error && <div className="error-banner">{error}</div>}

        {decks.length === 0 ? (
          <p className="empty-state">
            <span className="empty-icon">🗂️</span>
            No decks yet. Upload an HTML slide deck to get started.
          </p>
        ) : (
          <div className="deck-grid">
            {decks.map((deck, i) => (
              <div
                key={deck.id}
                className="deck-card"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <DeckPreview deck={deck} />
                <div className="deck-title">{deck.title}</div>
                <div className="deck-meta">
                  {new Date(deck.uploaded_at).toLocaleString()}
                </div>
                <div className="deck-actions">
                  <button className="present-btn" onClick={() => handlePresent(deck)}>
                    ▶ Present
                  </button>
                  <button className="delete-btn" onClick={() => handleDelete(deck.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {presentingDeck && (
        <PresentOverlay deck={presentingDeck} onExit={handleExitPresent} />
      )}
    </>
  );
}

export default App;
