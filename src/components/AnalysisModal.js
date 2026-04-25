import React, { useState, useEffect } from 'react';

function AnalysisModal(props) {
  const { opponent, moveHistory, gameOver, onClose, onNewGame } = props;
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState('');
  const [error, setError] = useState('');

  const requestAnalysis = async () => {
    setLoading(true);
    setError('');
    setAnalysis('');

    const moves = moveHistory.map((m, i) => `${i+1}. ${m.white||''}${m.black?' '+m.black:''}`).join(' ');
    const resultText = gameOver
      ? gameOver.type === 'checkmate'
        ? (gameOver.winner === 'white' ? 'Белые выиграли (мат)' : 'Чёрные выиграли (мат)')
        : 'Ничья (пат)'
      : 'Партия прервана';

    try {
      const resp = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 800,
          system: `Ты — ${opponent.name}, ${opponent.title} по шахматам из Казахстана. Стиль игры: ${opponent.style}. 
Проанализируй сыгранную партию от первого лица, как будто ты лично играл против этого человека. 
Укажи 2-3 конкретных ключевых момента. Скажи что игрок сделал хорошо и где ошибся. Дай один совет. 
Пиши на русском, живо и лично, без markdown. 150-200 слов.`,
          messages: [{ role: 'user', content: `Ходы партии: ${moves || '(партия только началась)'}. Результат: ${resultText}. Дай разбор.` }]
        })
      });

      if (!resp.ok) {
        const err = await resp.json().catch(() => ({}));
        throw new Error(err?.error?.message || `Ошибка ${resp.status}`);
      }
      const data = await resp.json();
      setAnalysis(data.content?.[0]?.text || 'Анализ недоступен.');
    } catch (e) {
      setError(`Анализ временно недоступен: ${e.message || 'проверьте подключение'}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (opponent) {
      requestAnalysis();
    }
  }, [opponent]);

  const renderAvatar = (player) => {
    if (player?.photo) {
      return (
        <div className="opp-avatar-lg" style={{width:'48px',height:'48px',fontSize:'1.6rem'}}>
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
    return <div className="opp-avatar-lg" style={{width:'48px',height:'48px',fontSize:'1.6rem'}}>{player?.emoji}</div>;
  };

  const getResultBanner = () => {
    if (!gameOver) return null;
    
    let bannerClass = 'result-banner ';
    let bannerText = '';
    
    if (gameOver.type === 'checkmate') {
      bannerClass += gameOver.winner === 'white' ? 'res-win' : 'res-loss';
      bannerText = gameOver.winner === 'white' ? '🎉 Победа!' : `${opponent.name} победил`;
    } else {
      bannerClass += 'res-draw';
      bannerText = '🤝 Ничья';
    }
    
    return (
      <div className={bannerClass}>
        {bannerText}
      </div>
    );
  };

  return (
    <div className="modal-overlay" onClick={(e) => {
      if (e.target === e.currentTarget) onClose();
    }}>
      <div className="modal">
        <div style={{display:'flex',alignItems:'center',gap:'12px',marginBottom:'1rem'}}>
          {renderAvatar(opponent)}
          <div>
            <div className="modal-title">Разбор партии</div>
            <div className="modal-sub">персональный анализ от гроссмейстера</div>
          </div>
        </div>

        {getResultBanner()}

        {loading && (
          <div className="analysis-loading">
            <div className="spinner"></div>
            <span>Гроссмейстер анализирует партию...</span>
          </div>
        )}
        
        {!loading && error && (
          <div className="analysis-content" style={{color:'var(--kz-gold)'}}>
            {error}
          </div>
        )}
        
        {!loading && analysis && !error && (
          <div className="analysis-content">
            {analysis}
          </div>
        )}

        <div style={{marginTop:'1.5rem',display:'flex',gap:'10px'}}>
          <button className="btn btn-primary" onClick={onNewGame}>
            Новая партия
          </button>
          <button className="btn" onClick={onClose}>
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
}

export default AnalysisModal;
