import React from 'react';

const THEMES = {
  classic: {
    name: 'Классическая',
    lightSquare: '#f0d9b5',
    darkSquare: '#b58863',
    description: 'Традиционная деревянная доска'
  },
  green: {
    name: 'Зелёная',
    lightSquare: '#f0f0f0',
    darkSquare: '#4a7c59',
    description: 'Зелёная доска как в турнирах'
  },
  blue: {
    name: 'Синяя',
    lightSquare: '#e8e8f0',
    darkSquare: '#4a6fa5',
    description: 'Современная синяя тема'
  },
  marble: {
    name: 'Мраморная',
    lightSquare: '#f5f5f5',
    darkSquare: '#8b8680',
    description: 'Элегантный мраморный дизайн'
  }
};

const PIECE_STYLES = {
  classic: {
    name: 'Классические',
    description: 'Традиционные шахматные символы'
  },
  modern: {
    name: 'Современные',
    description: 'Минималистичный дизайн'
  },
  unicode: {
    name: 'Unicode',
    description: 'Стандартные символы Unicode'
  }
};

function ThemeSelector({ selectedTheme, selectedPieceStyle, onThemeChange, onPieceStyleChange }) {
  return (
    <div className="theme-selector">
      <div className="theme-section">
        <h3>Цвет доски</h3>
        <div className="theme-grid">
          {Object.entries(THEMES).map(([key, theme]) => (
            <div
              key={key}
              className={`theme-option ${selectedTheme === key ? 'selected' : ''}`}
              onClick={() => onThemeChange(key)}
            >
              <div className="theme-preview">
                <div className="mini-board">
                  <div className="mini-square light" style={{background: theme.lightSquare}}></div>
                  <div className="mini-square dark" style={{background: theme.darkSquare}}></div>
                  <div className="mini-square dark" style={{background: theme.darkSquare}}></div>
                  <div className="mini-square light" style={{background: theme.lightSquare}}></div>
                </div>
              </div>
              <div className="theme-info">
                <div className="theme-name">{theme.name}</div>
                <div className="theme-desc">{theme.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="theme-section">
        <h3>Стиль фигур</h3>
        <div className="piece-style-grid">
          {Object.entries(PIECE_STYLES).map(([key, style]) => (
            <div
              key={key}
              className={`piece-style-option ${selectedPieceStyle === key ? 'selected' : ''}`}
              onClick={() => onPieceStyleChange(key)}
            >
              <div className="piece-style-info">
                <div className="piece-style-name">{style.name}</div>
                <div className="piece-style-desc">{style.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ThemeSelector;
