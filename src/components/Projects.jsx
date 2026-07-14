import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Play, Trash2, Edit, Plus, Search, X, Trophy, Gamepad2, Info } from 'lucide-react';

// --- SYNTHESIZED AUDIO CONTROLLER FOR RETRO SFX ---
const playSound = (type) => {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'eat') {
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.1); // A5
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } else if (type === 'gameover') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(300, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.45);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } else if (type === 'click') {
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    }
  } catch (e) {
    // Audio context not supported or user gesture blocked
  }
};

// --- PLAYABLE SNAKE GAME COMPONENT ---
function SnakeGameModal({ isOpen, onClose }) {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => parseInt(localStorage.getItem('snake_highscore') || '0'));
  const [gameOver, setGameOver] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [paused, setPaused] = useState(false);

  // Snake State
  const gridCount = 20;
  const directionRef = useRef({ x: 1, y: 0 });
  const snakeRef = useRef([
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 }
  ]);
  const foodRef = useRef({ x: 5, y: 5 });
  const speedRef = useRef(110); // ms per frame

  // Handle Keyboard Direction changes
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!gameStarted || gameOver || paused) return;
      const dir = directionRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (dir.y === 0) directionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (dir.y === 0) directionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (dir.x === 0) directionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (dir.x === 0) directionRef.current = { x: 1, y: 0 };
          break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameStarted, gameOver, paused]);

  // Main Game Loop
  useEffect(() => {
    if (!isOpen || !gameStarted || gameOver || paused) return;

    let timer;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const spawnFood = () => {
      let rx, ry;
      let valid = false;
      while (!valid) {
        rx = Math.floor(Math.random() * gridCount);
        ry = Math.floor(Math.random() * gridCount);
        // Check if overlaps with snake
        valid = !snakeRef.current.some(segment => segment.x === rx && segment.y === ry);
      }
      foodRef.current = { x: rx, y: ry };
    };

    const updateGame = () => {
      const snake = [...snakeRef.current];
      const dir = directionRef.current;
      const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

      // Wall collision check
      if (head.x < 0 || head.x >= gridCount || head.y < 0 || head.y >= gridCount) {
        handleGameOver();
        return;
      }

      // Self collision check
      if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
        handleGameOver();
        return;
      }

      // Unshift new head
      snake.unshift(head);

      // Check if food eaten
      if (head.x === foodRef.current.x && head.y === foodRef.current.y) {
        setScore(prev => {
          const ns = prev + 10;
          if (ns > highScore) {
            setHighScore(ns);
            localStorage.setItem('snake_highscore', ns.toString());
          }
          return ns;
        });
        playSound('eat');
        spawnFood();
        // Speed up slightly
        speedRef.current = Math.max(60, speedRef.current - 1);
      } else {
        // Remove tail segment
        snake.pop();
      }

      snakeRef.current = snake;
      drawGame();
      timer = setTimeout(updateGame, speedRef.current);
    };

    const handleGameOver = () => {
      setGameOver(true);
      playSound('gameover');
    };

    const drawGame = () => {
      const tileSize = canvas.width / gridCount;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw Grid Background
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.lineWidth = 0.5;
      for (let i = 0; i <= gridCount; i++) {
        ctx.beginPath();
        ctx.moveTo(i * tileSize, 0);
        ctx.lineTo(i * tileSize, canvas.height);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, i * tileSize);
        ctx.lineTo(canvas.width, i * tileSize);
        ctx.stroke();
      }

      // Draw Food
      ctx.fillStyle = '#22D3EE'; // Cyan neon food
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#22D3EE';
      ctx.beginPath();
      ctx.arc(
        foodRef.current.x * tileSize + tileSize / 2,
        foodRef.current.y * tileSize + tileSize / 2,
        tileSize / 2.5,
        0,
        Math.PI * 2
      );
      ctx.fill();
      ctx.shadowBlur = 0; // reset shadow

      // Draw Snake
      snakeRef.current.forEach((seg, sIdx) => {
        // Head is solid primary, segments fade down
        if (sIdx === 0) {
          ctx.fillStyle = '#7C3AED'; // Violet
          ctx.shadowBlur = 12;
          ctx.shadowColor = '#7C3AED';
        } else {
          ctx.fillStyle = `rgba(139, 92, 246, ${1 - (sIdx / snakeRef.current.length) * 0.75})`;
        }
        
        ctx.beginPath();
        ctx.roundRect(
          seg.x * tileSize + 1.5,
          seg.y * tileSize + 1.5,
          tileSize - 3,
          tileSize - 3,
          4
        );
        ctx.fill();
        ctx.shadowBlur = 0;
      });
    };

    drawGame();
    timer = setTimeout(updateGame, speedRef.current);

    return () => clearTimeout(timer);
  }, [isOpen, gameStarted, gameOver, paused, highScore]);

  // Restart Game
  const resetGame = () => {
    playSound('click');
    snakeRef.current = [
      { x: 10, y: 10 },
      { x: 9, y: 10 },
      { x: 8, y: 10 }
    ];
    directionRef.current = { x: 1, y: 0 };
    foodRef.current = { x: 5, y: 5 };
    speedRef.current = 110;
    setScore(0);
    setGameOver(false);
    setPaused(false);
    setGameStarted(true);
  };

  const handleMobileKey = (dir) => {
    if (!gameStarted || gameOver || paused) return;
    const currentDir = directionRef.current;
    playSound('click');
    if (dir === 'up' && currentDir.y === 0) directionRef.current = { x: 0, y: -1 };
    if (dir === 'down' && currentDir.y === 0) directionRef.current = { x: 0, y: 1 };
    if (dir === 'left' && currentDir.x === 0) directionRef.current = { x: -1, y: 0 };
    if (dir === 'right' && currentDir.x === 0) directionRef.current = { x: 1, y: 0 };
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative w-full max-w-lg rounded-3xl glass p-6 border border-white/10 dark:border-white/10 light-mode:border-black/10 flex flex-col justify-between"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3.5 border-b border-white/5 pb-4">
          <Gamepad2 className="w-6 h-6 text-accent animate-bounce" />
          <div>
            <h3 className="text-xl font-heading font-extrabold text-white">Play Snake Game</h3>
            <p className="text-xs text-gray-400 font-mono">React Engine running Interactive Playable Canvas</p>
          </div>
        </div>

        {/* Stats Row */}
        <div className="flex items-center justify-between mt-4 mb-3 font-mono text-sm px-1.5 text-gray-300">
          <div className="flex items-center gap-1.5">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>Score: <strong className="text-white">{score}</strong></span>
          </div>
          <div>
            <span>High Score: <strong className="text-accent">{highScore}</strong></span>
          </div>
        </div>

        {/* Canvas Screen Wrapper */}
        <div className="relative flex justify-center bg-gray-950/70 border border-white/10 rounded-2xl overflow-hidden aspect-square w-full">
          <canvas
            ref={canvasRef}
            width={400}
            height={400}
            className="w-full h-full block"
          />

          {/* Overlay Screens */}
          {!gameStarted && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/75 p-6 text-center">
              <Gamepad2 className="w-14 h-14 text-primary animate-pulse mb-3" />
              <h4 className="text-lg font-bold text-white font-heading">Classic Snake Game</h4>
              <p className="text-xs text-gray-400 max-w-xs mt-1.5 leading-relaxed">
                Control the snake with Arrow keys or W/A/S/D. Grow long without running into borders or yourself.
              </p>
              <button
                onClick={resetGame}
                className="mt-5 bg-primary hover:bg-secondary text-white font-bold px-6 py-2.5 rounded-full cursor-pointer transition-all hover:scale-105 shadow-lg shadow-primary/20 text-sm font-heading"
              >
                Start Mission
              </button>
            </div>
          )}

          {gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-red-950/80 p-6 text-center">
              <h4 className="text-2xl font-extrabold text-red-500 font-heading">Game Over</h4>
              <p className="text-sm font-mono text-gray-300 mt-2">Final Score: {score}</p>
              <button
                onClick={resetGame}
                className="mt-5 bg-red-600 hover:bg-red-500 text-white font-bold px-6 py-2.5 rounded-full cursor-pointer transition-all hover:scale-105 text-sm font-heading"
              >
                Try Again
              </button>
            </div>
          )}
        </div>

        {/* Mobile controls */}
        <div className="mt-4 flex flex-col items-center">
          <div className="grid grid-cols-3 gap-2 w-32">
            <div />
            <button
              onClick={() => handleMobileKey('up')}
              className="p-3 bg-white/5 active:bg-white/15 border border-white/10 hover:border-accent/40 rounded-xl text-white font-bold cursor-pointer text-center select-none"
            >
              ▲
            </button>
            <div />
            
            <button
              onClick={() => handleMobileKey('left')}
              className="p-3 bg-white/5 active:bg-white/15 border border-white/10 hover:border-accent/40 rounded-xl text-white font-bold cursor-pointer text-center select-none"
            >
              ◀
            </button>
            <button
              onClick={() => { playSound('click'); setPaused(!paused); }}
              className="p-3 bg-white/5 border border-white/10 rounded-xl text-gray-400 text-xs flex items-center justify-center font-bold cursor-pointer select-none"
            >
              {paused ? 'RES' : 'PAU'}
            </button>
            <button
              onClick={() => handleMobileKey('right')}
              className="p-3 bg-white/5 active:bg-white/15 border border-white/10 hover:border-accent/40 rounded-xl text-white font-bold cursor-pointer text-center select-none"
            >
              ▶
            </button>
            
            <div />
            <button
              onClick={() => handleMobileKey('down')}
              className="p-3 bg-white/5 active:bg-white/15 border border-white/10 hover:border-accent/40 rounded-xl text-white font-bold cursor-pointer text-center select-none"
            >
              ▼
            </button>
            <div />
          </div>
          <div className="text-[10px] text-gray-500 font-mono mt-3">Press Space/Esc to close. Playable on both Desktop & Mobile.</div>
        </div>
      </motion.div>
    </div>
  );
}

// --- INTERACTIVE STUDENT MANAGEMENT CRUD COMPONENT ---
function StudentCrudModal({ isOpen, onClose }) {
  const [students, setStudents] = useState([
    { id: '1', rollNo: 'CSE-AI-01', name: 'Aditya Sharma', course: 'B.Tech CSE (AI & ML)', cgpa: '8.8', email: 'aditya@example.com' },
    { id: '2', rollNo: 'CSE-AI-07', name: 'Ananya Verma', course: 'B.Tech CSE (AI & ML)', cgpa: '9.2', email: 'ananya@example.com' },
    { id: '3', rollNo: 'CSE-AI-12', name: 'Rohit Keshri', course: 'B.Tech CSE (AI & ML)', cgpa: '7.9', email: 'rohit@example.com' },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [editId, setEditId] = useState(null);
  
  // Form State
  const [rollNo, setRollNo] = useState('');
  const [name, setName] = useState('');
  const [course, setCourse] = useState('B.Tech CSE (AI & ML)');
  const [cgpa, setCgpa] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const clearForm = () => {
    setRollNo('');
    setName('');
    setCgpa('');
    setEmail('');
    setEditId(null);
  };

  const handleAddOrEdit = (e) => {
    e.preventDefault();
    if (!rollNo.trim() || !name.trim() || !cgpa.trim() || !email.trim()) {
      setMessage('All fields are required.');
      return;
    }

    if (editId) {
      // Edit Student
      setStudents(students.map(s => s.id === editId ? { id: editId, rollNo, name, course, cgpa, email } : s));
      setMessage('Student record updated successfully!');
      playSound('click');
    } else {
      // Add Student
      const newStudent = {
        id: Date.now().toString(),
        rollNo,
        name,
        course,
        cgpa,
        email
      };
      setStudents([...students, newStudent]);
      setMessage('Student record added successfully!');
      playSound('eat');
    }
    clearForm();
    setTimeout(() => setMessage(''), 3000);
  };

  const startEdit = (student) => {
    playSound('click');
    setEditId(student.id);
    setRollNo(student.rollNo);
    setName(student.name);
    setCourse(student.course);
    setCgpa(student.cgpa);
    setEmail(student.email);
  };

  const handleDelete = (id) => {
    playSound('gameover');
    setStudents(students.filter(s => s.id !== id));
    setMessage('Student record deleted.');
    setTimeout(() => setMessage(''), 3000);
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.rollNo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative w-full max-w-4xl h-[85vh] rounded-3xl glass p-5 sm:p-7 border border-white/10 dark:border-white/10 light-mode:border-black/10 flex flex-col justify-between overflow-hidden"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3.5 border-b border-white/5 pb-4 mb-4 flex-shrink-0">
          <div className="p-2.5 rounded-xl bg-accent/10 text-accent">
            <Search className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-heading font-extrabold text-white">Student Management System</h3>
            <p className="text-xs text-gray-400 font-mono">React Front-End & In-Memory CRUD Controller Showcase</p>
          </div>
        </div>

        {/* Success / Info feedback bar */}
        {message && (
          <div className="mb-3 px-4 py-2 bg-primary/20 border border-primary/40 rounded-xl text-xs text-accent font-mono animate-pulse flex-shrink-0">
            {message}
          </div>
        )}

        <div className="flex-grow grid grid-cols-1 lg:grid-cols-12 gap-5 overflow-hidden min-h-0">
          {/* Form Pane (4 cols) */}
          <div className="lg:col-span-4 bg-black/30 border border-white/5 rounded-2xl p-4 overflow-y-auto flex flex-col h-full">
            <h4 className="text-xs font-bold uppercase tracking-wider text-accent font-mono mb-4 border-b border-white/5 pb-1">
              {editId ? '📝 Edit Record' : '➕ Register Student'}
            </h4>
            <form onSubmit={handleAddOrEdit} className="space-y-3.5 text-xs text-left">
              <div>
                <label className="block text-gray-400 font-semibold mb-1 font-mono">Student Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul Sen"
                  className="w-full bg-white/5 border border-white/10 focus:border-accent rounded-lg p-2 text-white outline-none"
                  required
                />
              </div>
              
              <div>
                <label className="block text-gray-400 font-semibold mb-1 font-mono">Roll Number</label>
                <input
                  type="text"
                  value={rollNo}
                  onChange={(e) => setRollNo(e.target.value)}
                  placeholder="e.g. CSE-AI-18"
                  className="w-full bg-white/5 border border-white/10 focus:border-accent rounded-lg p-2 text-white outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-400 font-semibold mb-1 font-mono">Branch/Course</label>
                <select
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  className="w-full bg-gray-900 border border-white/10 focus:border-accent rounded-lg p-2 text-white outline-none"
                >
                  <option value="B.Tech CSE (AI & ML)">B.Tech CSE (AI & ML)</option>
                  <option value="B.Tech Computer Science">B.Tech Computer Science</option>
                  <option value="B.Tech Information Technology">B.Tech IT</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-gray-400 font-semibold mb-1 font-mono">CGPA</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="10"
                    value={cgpa}
                    onChange={(e) => setCgpa(e.target.value)}
                    placeholder="e.g. 8.4"
                    className="w-full bg-white/5 border border-white/10 focus:border-accent rounded-lg p-2 text-white outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-400 font-semibold mb-1 font-mono">Status</label>
                  <div className="bg-white/5 border border-white/5 rounded-lg p-2 text-emerald-400 text-center font-bold">
                    ACTIVE
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-gray-400 font-semibold mb-1 font-mono">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. student@aktu.edu"
                  className="w-full bg-white/5 border border-white/10 focus:border-accent rounded-lg p-2 text-white outline-none"
                  required
                />
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="submit"
                  className="flex-grow bg-primary hover:bg-secondary text-white font-bold p-2.5 rounded-xl cursor-pointer hover:shadow-lg hover:shadow-primary/20 transition-all font-heading uppercase text-[10px] tracking-wider"
                >
                  {editId ? 'Update Record' : 'Insert Record'}
                </button>
                {editId && (
                  <button
                    type="button"
                    onClick={clearForm}
                    className="bg-white/5 border border-white/10 text-gray-400 px-3.5 rounded-xl hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Database Grid Pane (8 cols) */}
          <div className="lg:col-span-8 bg-black/10 border border-white/5 rounded-2xl p-4 overflow-hidden flex flex-col h-full">
            {/* Search filter row */}
            <div className="relative mb-3 flex-shrink-0">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search by student name or roll number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 focus:bg-white/10 border border-white/10 focus:border-accent rounded-xl pl-9 pr-4 py-2 text-xs text-white outline-none"
              />
            </div>

            {/* Scrollable Table Area */}
            <div className="flex-grow overflow-auto min-h-0 rounded-xl border border-white/5 bg-black/20">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 text-gray-300 border-b border-white/10 uppercase tracking-wider text-[10px] font-mono">
                    <th className="p-3">Roll No</th>
                    <th className="p-3">Name</th>
                    <th className="p-3">Course</th>
                    <th className="p-3 text-center">CGPA</th>
                    <th className="p-3 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-gray-300">
                  {filteredStudents.length > 0 ? (
                    filteredStudents.map((student) => (
                      <tr key={student.id} className="hover:bg-white/5 transition-colors">
                        <td className="p-3 font-mono text-accent font-semibold">{student.rollNo}</td>
                        <td className="p-3 text-white font-bold">{student.name}</td>
                        <td className="p-3">{student.course}</td>
                        <td className="p-3 text-center font-bold text-emerald-400">{student.cgpa}</td>
                        <td className="p-3">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => startEdit(student)}
                              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 hover:text-accent cursor-pointer transition-colors"
                              title="Edit Record"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDelete(student.id)}
                              className="p-1.5 rounded-lg bg-red-950/30 border border-red-500/20 hover:bg-red-600 hover:text-white cursor-pointer transition-colors"
                              title="Delete Record"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="p-6 text-center text-gray-500 font-mono italic">
                        No students match search filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer info banner */}
        <div className="mt-4 flex-shrink-0 text-[10px] text-gray-500 font-mono border-t border-white/5 pt-3 text-center flex items-center justify-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-accent" />
          <span>Note: Changes reside entirely in local browser RAM state and reset on refresh.</span>
        </div>
      </motion.div>
    </div>
  );
}

// --- PROJECTS BASE SECTION ---
export default function Projects() {
  const [activeSnake, setActiveSnake] = useState(false);
  const [activeCrud, setActiveCrud] = useState(false);

  const projectsData = [
    {
      title: '🐍 Classical Retro Snake Game',
      image: '/snake_preview.jpg',
      tags: ['Python', 'Game Loop', 'Canvas Renderer', 'Sound Synth'],
      description: 'A playable, retro-arcade themed Snake Game. Features keyboard direction controls, collision physics, automated food respawning, scoreboard caching, and synth sound effects.',
      features: ['Keyboard & Mobile DPad', 'Synthesized Audio SFX', 'Local Storage High Score', 'Speed-Up Multipliers'],
      actionLabel: 'Play Game Demo',
      onAction: () => { playSound('click'); setActiveSnake(true); },
      github: 'https://github.com/shivangivardhan30/Snake-Game'
    },
    {
      title: '💻 Student Record Management System',
      image: '/student_preview.jpg',
      tags: ['React.js', 'Express', 'MongoDB', 'CRUD Engine'],
      description: 'A comprehensive, cloud-oriented dashboard designed to register, update, display, and delete student credentials securely. Leverages in-memory arrays for simulated database handling.',
      features: ['Full CRUD Integration', 'Wildcard Search Querying', 'Form Validations & Triggers', 'Responsive UI grid layout'],
      actionLabel: 'Open Mockup App',
      onAction: () => { playSound('click'); setActiveCrud(true); },
      github: 'https://github.com/shivangivardhan30'
    }
  ];


  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-dark-bg dark:bg-[#0B0F19] light-mode:bg-white transition-colors duration-300">
      {/* Background decoration */}
      <div className="absolute top-[20%] left-[-10%] w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white dark:text-white light-mode:text-slate-900 tracking-tight">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Projects</span>
          </h2>
          <div className="mt-2 w-16 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-gray-400 dark:text-gray-400 light-mode:text-slate-500">
            Interactive, functional applications displaying frontend expertise and software architecture.
          </p>
        </div>

        {/* Projects Cards Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-12">
          {projectsData.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="glass rounded-3xl overflow-hidden border border-white/5 hover:border-primary/20 shadow-xl group flex flex-col justify-between"
            >
              {/* Project Image Preview Cover */}
              <div className="relative aspect-video w-full overflow-hidden bg-slate-950/80 border-b border-white/5">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-103 transition-transform duration-500 select-none opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-transparent opacity-60" />
                
                {/* Float tags */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="text-[9px] font-bold uppercase tracking-wider bg-[#0B0F19]/80 border border-white/10 text-accent px-2.5 py-1 rounded-full font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Body content */}
              <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white dark:text-white light-mode:text-slate-800 font-heading leading-tight group-hover:text-primary transition-colors duration-250">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 dark:text-gray-400 light-mode:text-slate-500 mt-3 leading-relaxed">
                    {project.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-white/5 pt-4">
                    {project.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2 text-xs text-gray-300 dark:text-gray-300 light-mode:text-slate-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card CTA Actions */}
                <div className="mt-8 pt-4 border-t border-white/5 flex gap-4">
                  <button
                    onClick={project.onAction}
                    className="flex-grow inline-flex items-center justify-center gap-2 bg-primary hover:bg-secondary text-white font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl cursor-pointer hover:shadow-lg hover:shadow-primary/20 transition-all active:scale-98 font-heading"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    {project.actionLabel}
                  </button>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white/5 border border-white/10 text-gray-400 hover:text-white rounded-xl hover:bg-white/10 hover:border-accent/40 cursor-pointer transition-all"
                    title="View Source on GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* MODALS RENDERING */}
      <AnimatePresence>
        {activeSnake && (
          <SnakeGameModal isOpen={activeSnake} onClose={() => setActiveSnake(false)} />
        )}
        {activeCrud && (
          <StudentCrudModal isOpen={activeCrud} onClose={() => setActiveCrud(false)} />
        )}
      </AnimatePresence>
    </section>
  );
}
