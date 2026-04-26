import React from 'react';

const APP_THEMES = {
  dark: {
    name: 'Тёмная',
    description: 'Классическая тёмная тема',
    colors: {
      '--kz-dark': '#0a0f1a',
      '--kz-surface': '#111827',
      '--kz-card': '#1a2236',
      '--kz-border': 'rgba(240,192,64,0.2)',
      '--kz-text': '#e8e0d0',
      '--kz-muted': '#7a8699',
    },
    preview: 'linear-gradient(135deg, #0a0f1a 0%, #111827 100%)'
  },
  light: {
    name: 'Светлая',
    description: 'Светлая тема для дневной игры',
    colors: {
      '--kz-dark': '#f5f5f5',
      '--kz-surface': '#ffffff',
      '--kz-card': '#f0f0f0',
      '--kz-border': 'rgba(0,175,202,0.3)',
      '--kz-text': '#1a1a2e',
      '--kz-muted': '#666666',
    },
    preview: 'linear-gradient(135deg, #f5f5f5 0%, #ffffff 100%)'
  },
  blue: {
    name: 'Синяя',
    description: 'Глубокая синяя тема',
    colors: {
      '--kz-dark': '#0a1628',
      '--kz-surface': '#0f1f3a',
      '--kz-card': '#1a2d4d',
      '--kz-border': 'rgba(100,181,246,0.3)',
      '--kz-text': '#e3f2fd',
      '--kz-muted': '#90caf9',
    },
    preview: 'linear-gradient(135deg, #0a1628 0%, #0f1f3a 100%)'
  },
  brown: {
    name: 'Коричневая',
    description: 'Тёплая коричневая тема',
    colors: {
      '--kz-dark': '#1a1614',
      '--kz-surface': '#2d2622',
      '--kz-card': '#3d3530',
      '--kz-border': 'rgba(188,143,95,0.3)',
      '--kz-text': '#f5e6d3',
      '--kz-muted': '#c4a77d',
    },
    preview: 'linear-gradient(135deg, #1a1614 0%, #2d2622 100%)'
  },
  purple: {
    name: 'Фиолетовая',
    description: 'Мистическая фиолетовая тема',
    colors: {
      '--kz-dark': '#1a0a28',
      '--kz-surface': '#2d1a3a',
      '--kz-card': '#3d2a4d',
      '--kz-border': 'rgba(156,39,176,0.3)',
      '--kz-text': '#f3e5f5',
      '--kz-muted': '#ce93d8',
    },
    preview: 'linear-gradient(135deg, #1a0a28 0%, #2d1a3a 100%)'
  }
};

function AppThemeSelector({ selectedTheme, onThemeChange, onNext }) {
  const handleThemeSelect = (themeKey) => {
    onThemeChange(themeKey);
    // Применяем тему к document
    const theme = APP_THEMES[themeKey];
    Object.entries(theme.colors).forEach(([key, value]) => {
      document.documentElement.style.setProperty(key, value);
    });
  };

  return (
    <div className="app-theme-selector">
      <div className="theme-selector-header">
        <h1>Выберите тему</h1>
        <p>Выберите цветовую схему для игры</p>
      </div>
      
      <div className="app-theme-grid">
        {Object.entries(APP_THEMES).map(([key, theme]) => (
          <div
            key={key}
            className={`app-theme-card ${selectedTheme === key ? 'selected' : ''}`}
            onClick={() => handleThemeSelect(key)}
          >
            <div 
              className="theme-preview-box"
              style={{ background: theme.preview }}
            >
              <div className="theme-check">
                {selectedTheme === key && '✓'}
              </div>
            </div>
            <div className="theme-card-info">
              <div className="theme-card-name">{theme.name}</div>
              <div className="theme-card-desc">{theme.description}</div>
            </div>
          </div>
        ))}
      </div>

      <button 
        className="btn btn-primary btn-large"
        onClick={onNext}
        disabled={!selectedTheme}
      >
        Далее →
      </button>
    </div>
  );
}

export default AppThemeSelector;
