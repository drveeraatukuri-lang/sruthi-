import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RotateCcw, Play, Pause } from 'lucide-react';
import { GRID_SIZE, INITIAL_SNAKE, INITIAL_DIRECTION, GAME_SPEED } from '../constants';

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const [highScore, setHighScore] = useState(0);
  
  const gameLoopRef = useRef<number | null>(null);
  const lastMoveTimeRef = useRef<number>(0);

  const generateFood = useCallback(() => {
    let newFood: Point;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
    } while (snake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
    setFood(newFood);
  }, [snake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setGameOver(false);
    setScore(0);
    setIsPaused(false);
    generateFood();
  };

  const nextDirectionRef = useRef<Point>(INITIAL_DIRECTION);

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setDirection(nextDirectionRef.current);
    const head = { ...snake[0] };
    head.x += nextDirectionRef.current.x;
    head.y += nextDirectionRef.current.y;

    // Check collisions
    if (
      head.x < 0 || head.x >= GRID_SIZE ||
      head.y < 0 || head.y >= GRID_SIZE ||
      snake.some(segment => segment.x === head.x && segment.y === head.y)
    ) {
      setGameOver(true);
      if (score > highScore) setHighScore(score);
      return;
    }

    const newSnake = [head, ...snake];
    if (head.x === food.x && head.y === food.y) {
      setScore(s => s + 10);
      generateFood();
    } else {
      newSnake.pop();
    }
    setSnake(newSnake);
  }, [snake, food, gameOver, isPaused, score, highScore, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Use direction from ref to avoid stale state in rapid key presses
      const currentDir = nextDirectionRef.current;
      switch (e.key) {
        case 'ArrowUp': if (currentDir.y === 0) nextDirectionRef.current = { x: 0, y: -1 }; break;
        case 'ArrowDown': if (currentDir.y === 0) nextDirectionRef.current = { x: 0, y: 1 }; break;
        case 'ArrowLeft': if (currentDir.x === 0) nextDirectionRef.current = { x: -1, y: 0 }; break;
        case 'ArrowRight': if (currentDir.x === 0) nextDirectionRef.current = { x: 1, y: 0 }; break;
        case ' ': setIsPaused(p => !p); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const loop = (time: number) => {
      if (time - lastMoveTimeRef.current > GAME_SPEED) {
        moveSnake();
        lastMoveTimeRef.current = time;
      }
      gameLoopRef.current = requestAnimationFrame(loop);
    };
    gameLoopRef.current = requestAnimationFrame(loop);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [moveSnake]);

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl relative overflow-hidden group">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-blue-500/5 pointer-events-none" />
      
      <div className="flex justify-between w-full items-end">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold mb-1">Current Score</span>
          <div className="text-4xl font-black text-white flex items-baseline gap-2">
            {score}
            <span className="text-xs font-medium text-white/40">PTS</span>
          </div>
        </div>
        
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold mb-1">High Score</span>
          <div className="text-xl font-bold text-yellow-500 flex items-center gap-2">
            <Trophy size={16} />
            {highScore}
          </div>
        </div>
      </div>

      <div 
        className="relative bg-black/80 border-4 border-white/5 rounded-xl shadow-[inset_0_0_20px_rgba(0,0,0,0.5)] overflow-hidden"
        style={{ 
          width: 'min(80vw, 400px)', 
          height: 'min(80vw, 400px)',
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        <AnimatePresence>
          {gameOver && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm p-6 text-center"
            >
              <motion.h2 
                initial={{ y: -20 }}
                animate={{ y: 0 }}
                className="text-4xl font-black text-white mb-2"
              >
                GAME OVER
              </motion.h2>
              <p className="text-white/60 mb-6">You scored {score} points!</p>
              <button 
                onClick={resetGame}
                className="flex items-center gap-2 px-8 py-3 bg-white text-black font-bold rounded-full hover:scale-105 active:scale-95 transition-all shadow-[0_0_25px_rgba(255,255,255,0.3)]"
              >
                <RotateCcw size={20} />
                PLAY AGAIN
              </button>
            </motion.div>
          )}

          {isPaused && !gameOver && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm pointer-events-none"
            >
              <div className="bg-white/10 p-4 rounded-2xl flex items-center gap-2">
                <p className="text-white font-bold tracking-widest text-sm">PRESS SPACE TO PLAY</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Render Snake */}
        {snake.map((segment, i) => (
          <motion.div 
            key={`${i}-${segment.x}-${segment.y}`}
            layoutId={`snake-${i}`}
            className={`rounded-sm sm:rounded-md shadow-sm ${
              i === 0 
                ? 'bg-gradient-to-br from-blue-400 to-blue-600 z-10 shadow-[0_0_10px_rgba(59,130,246,0.5)]' 
                : 'bg-white/20'
            }`}
            style={{
              gridColumnStart: segment.x + 1,
              gridRowStart: segment.y + 1,
            }}
          />
        ))}

        {/* Render Food */}
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.8, 1, 0.8],
            boxShadow: [
              '0 0 5px rgba(239, 68, 68, 0.5)',
              '0 0 15px rgba(239, 68, 68, 0.8)',
              '0 0 5px rgba(239, 68, 68, 0.5)'
            ]
          }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="bg-red-500 rounded-full"
          style={{
            gridColumnStart: food.x + 1,
            gridRowStart: food.y + 1,
          }}
        />
      </div>

      <div className="flex gap-4">
        <button 
          onClick={() => setIsPaused(!isPaused)}
          className="p-3 bg-white/5 hover:bg-white/10 text-white rounded-2xl transition-all border border-white/5"
        >
          {isPaused ? <Play size={20} fill="white" /> : <Pause size={20} fill="white" />}
        </button>
        <button 
          onClick={resetGame}
          className="p-3 bg-white/5 hover:bg-white/10 text-white rounded-2xl transition-all border border-white/5"
        >
          <RotateCcw size={20} />
        </button>
      </div>

      <div className="text-white/20 text-[10px] font-bold tracking-widest uppercase">
        Use arrow keys to control
      </div>
    </div>
  );
}
