import React, { useEffect, useRef } from 'react';

function SoundManager({ lastMove, turn, gameOver }) {
  const audioContext = useRef(null);
  const lastMoveRef = useRef(null);

  useEffect(() => {
    // Инициализируем AudioContext при первом монтировании
    if (!audioContext.current) {
      audioContext.current = new (window.AudioContext || window.webkitAudioContext)();
    }
  }, []);

  useEffect(() => {
    // Проигрываем звук при каждом новом ходе
    if (lastMove && lastMove !== lastMoveRef.current) {
      const [[fromR, fromC], [toR, toC]] = lastMove;
      const isCapture = toR !== fromR || toC !== fromC;
      
      if (isCapture) {
        playCaptureSound();
      } else {
        playMoveSound();
      }
      
      lastMoveRef.current = lastMove;
    }
  }, [lastMove]);

  useEffect(() => {
    // Проигрываем звук окончания игры
    if (gameOver) {
      playGameOverSound();
    }
  }, [gameOver]);

  const playMoveSound = () => {
    if (!audioContext.current) return;
    
    const ctx = audioContext.current;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    // Параметры звука хода
    oscillator.frequency.setValueAtTime(440, ctx.currentTime); // A4
    oscillator.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.1); // A5
    
    gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.2);
  };

  const playCaptureSound = () => {
    if (!audioContext.current) return;
    
    const ctx = audioContext.current;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    // Параметры звука взятия
    oscillator.frequency.setValueAtTime(220, ctx.currentTime); // A3
    oscillator.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.15); // A2
    
    gainNode.gain.setValueAtTime(0.4, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.3);
  };

  const playGameOverSound = () => {
    if (!audioContext.current) return;
    
    const ctx = audioContext.current;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    // Мелодия окончания игры
    const notes = [523.25, 392, 329.63]; // C5, G4, E4
    
    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.frequency.setValueAtTime(freq, ctx.currentTime + index * 0.2);
      gain.gain.setValueAtTime(0.3, ctx.currentTime + index * 0.2);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + index * 0.2 + 0.3);
      
      osc.start(ctx.currentTime + index * 0.2);
      osc.stop(ctx.currentTime + index * 0.2 + 0.3);
    });
  };

  // Компонент не рендерит ничего в DOM
  return null;
}

export default SoundManager;
