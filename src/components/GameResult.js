import React from 'react';

function GameResult({ gameOver, opponent, duration, onNewGame, onSelectOpponent }) {
  const formatDuration = (ms) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getResultMessage = () => {
    if (gameOver.type === 'checkmate') {
      if (gameOver.winner === 'white') {
        return {
          title: '🎉 Победа!',
          message: `Вы победили ${opponent.name}!`,
          subtitle: 'Отличная партия!',
          resultClass: 'win'
        };
      } else {
        return {
          title: '💀 Поражение',
          message: `${opponent.name} победил`,
          subtitle: 'В следующий раз получится!',
          resultClass: 'loss'
        };
      }
    } else {
      return {
        title: '🤝 Ничья',
        message: 'Партия закончилась вничью',
        subtitle: 'Равная борьба!',
        resultClass: 'draw'
      };
    }
  };

  const result = getResultMessage();

  return (
    <div className="game-result-overlay">
      <div className="game-result-modal">
        <div className={`result-header ${result.resultClass}`}>
          <h2>{result.title}</h2>
          <p>{result.message}</p>
          <p className="result-subtitle">{result.subtitle}</p>
        </div>
        
        <div className="result-stats">
          <div className="stat-item">
            <div className="stat-label">Соперник</div>
            <div className="stat-value">{opponent.name}</div>
            <div className="stat-detail">{opponent.title}</div>
          </div>
          
          <div className="stat-item">
            <div className="stat-label">Длительность</div>
            <div className="stat-value">{formatDuration(duration)}</div>
            <div className="stat-detail">Время игры</div>
          </div>
          
          <div className="stat-item">
            <div className="stat-label">Результат</div>
            <div className="stat-value result-badge">
              {gameOver.type === 'checkmate' ? 
                (gameOver.winner === 'white' ? 'Победа' : 'Поражение') : 
                'Ничья'
              }
            </div>
            <div className="stat-detail">
              {gameOver.type === 'checkmate' ? 'Мат' : 'Пат'}
            </div>
          </div>
        </div>

        <div className="result-actions">
          <button className="btn btn-primary" onClick={onNewGame}>
            🔄 Сыграть ещё раз
          </button>
          <button className="btn" onClick={onSelectOpponent}>
            👥 Другой соперник
          </button>
        </div>

        <div className="result-quote">
          <div className="quote-icon">"</div>
          <div className="quote-text">{opponent.quote}</div>
          <div className="quote-author">— {opponent.name}</div>
        </div>
      </div>
    </div>
  );
}

export default GameResult;
