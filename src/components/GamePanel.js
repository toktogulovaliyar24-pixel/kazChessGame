import React from 'react';

function GamePanel({ opponent, captured, moveHistory, onNewGame, onAnalyze, gameOver }) {
  const renderAvatar = (player, size = 'sm') => {
    if (!player) return '';
    const cls = size === 'lg' ? 'opp-avatar-lg' : 'vs-avatar';
    if (player.photo) {
      return (
        <div className={cls}>
          <img 
            src={player.photo} 
            alt={player.name} 
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.parentNode.textContent = player.emoji;
            }}
          />
        </div>
      );
    }
    return <div className={cls}>{player.emoji}</div>;
  };

  return (
    <>
      {/* Left Panel */}
      <div className="side-panel">
        <div className="panel-card">
          <div className="panel-title">Соперник</div>
          <div className="opp-profile">
            {renderAvatar(opponent, 'lg')}
            <div>
              <div className="opp-name">{opponent?.name}</div>
              <div className="opp-tag">{opponent?.title} · ELO {opponent?.rating}</div>
            </div>
          </div>
          <div className="thinking-quote" style={{marginTop:'10px'}}>
            «{opponent?.quote}»
          </div>
        </div>

        <div className="panel-card">
          <div className="panel-title">Захваченные фигуры</div>
          <div style={{marginBottom:'6px',fontSize:'0.75rem',color:'var(--kz-muted)'}}>
            Вы захватили:
          </div>
          <div className="captured" id="captured-white">
            {captured.white.join('') || '—'}
          </div>
          <div style={{marginTop:'8px',marginBottom:'6px',fontSize:'0.75rem',color:'var(--kz-muted)'}}>
            ИИ захватил:
          </div>
          <div className="captured" id="captured-black">
            {captured.black.join('') || '—'}
          </div>
        </div>

        <button 
          className={`btn ${gameOver ? 'btn-gold' : ''}`} 
          onClick={onAnalyze}
          style={{display: gameOver ? '' : 'none'}}
        >
          🔍 Анализ партии от гроссмейстера
        </button>
        <button className="btn" onClick={onNewGame}>
          ↺ Новая партия
        </button>
      </div>

      {/* Right Panel */}
      <div className="side-panel">
        <div className="panel-card">
          <div className="panel-title">История ходов</div>
          <div className="move-list">
            {moveHistory.length === 0 ? (
              <div style={{color:'var(--kz-muted)',fontSize:'0.8rem',gridColumn:'span 2'}}>
                Партия только начинается...
              </div>
            ) : (
              moveHistory.map((move, i) => (
                <React.Fragment key={i}>
                  <div className="move-item">
                    <span className="move-num">{i + 1}.</span>{move.white || ''}
                  </div>
                  <div className="move-item">{move.black || ''}</div>
                </React.Fragment>
              ))
            )}
          </div>
        </div>

        <div className="panel-card">
          <div className="panel-title">Стиль игры</div>
          <div style={{fontSize:'0.85rem',color:'var(--kz-muted)',lineHeight:'1.6'}}>
            {opponent?.style}
          </div>
          <div style={{marginTop:'8px',fontSize:'0.8rem',color:'var(--kz-muted)'}}>
            {opponent?.bio}
          </div>
        </div>

        <div className="panel-card" style={{
          background:'rgba(240,192,64,0.05)',
          borderColor:'rgba(240,192,64,0.3)'
        }}>
          <div className="panel-title" style={{color:'var(--kz-gold)'}}>
            Казахский орнамент
          </div>
          <div style={{
            textAlign:'center',
            fontSize:'1.8rem',
            letterSpacing:'4px',
            color:'var(--kz-gold)',
            opacity:'0.6',
            margin:'8px 0'
          }}>
            ❖ ✦ ❖ ✦ ❖
          </div>
          <div style={{
            fontSize:'0.78rem',
            color:'var(--kz-muted)',
            textAlign:'center',
            lineHeight:'1.5'
          }}>
            «Шахматы — зеркало ума»<br/>
            <span style={{fontSize:'0.7rem'}}>— казахская мудрость</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default GamePanel;
