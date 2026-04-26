import React from 'react';
import PlayerSelect from './components/PlayerSelect';
import ChessBoard from './components/ChessBoard';
import GamePanel from './components/GamePanel';
import GameResult from './components/GameResult';
import HintSystem from './components/HintSystem';
import OpponentComments from './components/OpponentComments';
import SoundManager from './components/SoundManager';
import TutorialMode from './components/TutorialMode';
import AppThemeSelector from './components/AppThemeSelector';
import { useChess } from './hooks/useChess';

function App() {
  const chess = useChess();
  const [showTutorial, setShowTutorial] = React.useState(false);
  const [showThemeSelector, setShowThemeSelector] = React.useState(true);
  const [selectedTheme, setSelectedTheme] = React.useState('dark');

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleThemeChange = (theme) => {
    setSelectedTheme(theme);
  };

  const handleThemeNext = () => {
    setShowThemeSelector(false);
  };

  const handleSelectPlayer = (player) => {
    if (player.isTutorial) {
      setShowTutorial(true);
    } else {
      chess.startGame(player);
    }
  };

  const handleTutorialComplete = () => {
    setShowTutorial(false);
  };

  const handleNewGame = () => {
    chess.startGame(chess.opponent);
  };

  const handleSelectOpponent = () => {
    chess.startGame(null);
  };

  const getGameDuration = () => {
    if (!chess.gameStartTime) return 0;
    return chess.gameOver ? 
      (Date.now() - chess.gameStartTime) : 
      (Date.now() - chess.gameStartTime);
  };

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

  if (showThemeSelector) {
    return (
      <AppThemeSelector 
        selectedTheme={selectedTheme}
        onThemeChange={handleThemeChange}
        onNext={handleThemeNext}
      />
    );
  }

  if (showTutorial) {
    return <TutorialMode onComplete={handleTutorialComplete} />;
  }

  if (!chess.opponent) {
    return <PlayerSelect onSelectPlayer={handleSelectPlayer} />;
  }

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
        <button className="btn" style={{width: 'auto'}} onClick={() => chess.startGame(null)}>
          ← Выбрать соперника
        </button>
      </div>

      <div className="game-screen">
        <GamePanel 
          opponent={chess.opponent}
          captured={chess.captured}
          moveHistory={chess.moveHistory}
          onNewGame={handleNewGame}
          gameOver={chess.gameOver}
        />

        <div className="board-area">
          <HintSystem 
            board={chess.board}
            turn={chess.turn}
            gameState={chess.gameState}
            selected={chess.selected}
            onHintUsed={() => {}}
          />
          <div className="vs-bar">
            <div className={`vs-player ${chess.turn === 'black' && !chess.gameOver ? 'active' : ''}`}>
              {renderAvatar(chess.opponent, 'sm')}
              <div>
                <div className="vs-name">{chess.opponent.name}</div>
                <div className="vs-rating">Чёрные</div>
              </div>
            </div>
            <div className="vs-sep">vs</div>
            <div className={`vs-player ${chess.turn === 'white' && !chess.gameOver ? 'active' : ''}`}>
              <div className="vs-avatar">👤</div>
              <div>
                <div className="vs-name">Вы</div>
                <div className="vs-rating">Белые</div>
                {chess.turn === 'white' && !chess.gameOver && (
                  <div className="vs-timer">{formatTime(chess.moveTimer)}</div>
                )}
              </div>
            </div>
          </div>

          <div style={{display:'flex'}}>
            <div style={{display:'flex',flexDirection:'column',justifyContent:'space-around',marginRight:'2px'}}>
              <div className="coord">8</div><div className="coord">7</div><div className="coord">6</div>
              <div className="coord">5</div><div className="coord">4</div><div className="coord">3</div>
              <div className="coord">2</div><div className="coord">1</div>
            </div>
            <div>
              <ChessBoard 
                board={chess.board}
                selected={chess.selected}
                legalMoves={chess.legalMoves}
                lastMove={chess.lastMove}
                onSquareClick={chess.handleSquareClick}
              />
              <div style={{display:'flex',marginTop:'2px'}}>
                <div className="coord-bottom">a</div><div className="coord-bottom">b</div><div className="coord-bottom">c</div>
                <div className="coord-bottom">d</div><div className="coord-bottom">e</div><div className="coord-bottom">f</div>
                <div className="coord-bottom">g</div><div className="coord-bottom">h</div>
              </div>
            </div>
          </div>

          <div className={`status-bar ${chess.turn === 'white' ? 'turn-white' : 'turn-black'}`}>
            <div className={`turn-piece ${chess.turn === 'white' ? 'white' : 'black'}`}>
              {chess.turn === 'white' ? '♔' : '♚'}
            </div>
            <span>
              {chess.gameOver ? (
                chess.gameOver.type === 'checkmate' ? (
                  chess.gameOver.winner === 'white' ? '🎉 Вы выиграли!' : `💀 ${chess.opponent.name} победил!`
                ) : '🤝 Ничья — пат'
              ) : chess.aiThinking ? (
                `${chess.opponent.name} думает...`
              ) : (
                'Ваш ход — белые'
              )}
            </span>
          </div>
        </div>
      </div>

      {chess.opponent && (
        <SoundManager 
          lastMove={chess.lastMove}
          turn={chess.turn}
          gameOver={chess.gameOver}
        />
      )}
      
      {chess.opponent && (
        <OpponentComments 
          opponent={chess.opponent}
          lastMove={chess.lastMove}
          board={chess.board}
          turn={chess.turn}
          gameState={chess.gameState}
        />
      )}
      
      {chess.gameOver && (
        <GameResult 
          gameOver={chess.gameOver}
          opponent={chess.opponent}
          duration={getGameDuration()}
          onNewGame={handleNewGame}
          onSelectOpponent={handleSelectOpponent}
        />
      )}
    </div>
  );
}

export default App;
