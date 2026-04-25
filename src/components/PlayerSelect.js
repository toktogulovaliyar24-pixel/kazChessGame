import React from 'react';
import { PLAYERS } from '../hooks/useChess';

function PlayerSelect({ onSelectPlayer }) {
  const getDifficultyLevel = (depth) => {
    if (depth <= 2) return { level: 1, label: '★ Средний' };
    if (depth <= 3) return { level: 2, label: '★★ Сложный' };
    return { level: 3, label: '★★★ Эксперт' };
  };

  const renderAvatar = (player) => {
    if (player.photo) {
      return (
        <img 
          src={player.photo} 
          alt={player.name} 
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.parentNode.textContent = player.emoji;
          }}
        />
      );
    }
    return player.emoji;
  };

  return (
    <div className="app">
      <div className="header">
        <div className="logo">
          <svg className="logo-icon" viewBox="0 0 42 42" fill="none">
            <circle cx="21" cy="21" r="20" fill="none" stroke="#F0C040" strokeWidth="1.5"/>
            <text x="21" y="28" textAnchor="middle" fontSize="22" fill="#F0C040">♚</text>
          </svg>
          <div>
            <div className="logo-text">Kaz<span>Chess</span></div>
            <div className="logo-sub">Легенды Казахстана</div>
          </div>
        </div>
      </div>

      <div className="select-screen">
        <div className="ornament">✦ ✦ ✦</div>
        <h1 className="select-title">Выбери <span className="gold">соперника</span></h1>
        <p className="select-sub">Каждый гроссмейстер — уникальный стиль и настоящая история</p>
        <div className="players-grid">
          {PLAYERS.map(player => {
            const difficulty = getDifficultyLevel(player.depth);
            return (
              <div 
                key={player.id} 
                className="player-card" 
                onClick={() => onSelectPlayer(player)}
              >
                <div className="player-avatar">
                  {renderAvatar(player)}
                </div>
                <div className="player-title">{player.title}</div>
                <div className="player-name">{player.name}</div>
                <div className="player-rating">Рейтинг ELO: {player.rating}</div>
                <div className="player-style">
                  <strong>Стиль:</strong> {player.style}
                </div>
                <div className={`difficulty-badge diff-${difficulty.level}`}>
                  {difficulty.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default PlayerSelect;
