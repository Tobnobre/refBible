/* Gerencia a lógica do quiz */

'use client';

import { useState, useEffect } from 'react';
import Question from './Question';
import WriteReference from './WriteReference';
import Result from './Result';
import { biblicalQuestions } from '@/data/biblicalQuestions';
import { books } from '@/data/books';
import { useRouter } from 'next/navigation';

// Embaralha um array (Fisher–Yates)
function shuffleArray(array) {
  const a = array.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * QuizGame
 * - Suporta modos: 'completaExata' (referência completa) e 'livroApenas' (apenas o livro)
 * - Embaralha perguntas e opções
 * - Permite escolher número de perguntas
 */
export default function QuizGame() {
  const [mode, setMode] = useState('completaExata');
  const [numQuestions, setNumQuestions] = useState(5);
  const [started, setStarted] = useState(false);

  const [questions, setQuestions] = useState([]); // perguntas preparadas para o quiz
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const router = useRouter();   


  // CARREGAR O JOGO: Roda apenas uma vez quando a página é aberta
  useEffect(() => {
    // Tenta ler o caderninho do navegador
    const savedState = localStorage.getItem('refbible_save');
    
    // Se existir algo salvo, nós transformamos de volta em variáveis e atualizamos a tela
    if (savedState) {
      const parsedState = JSON.parse(savedState);
      
      setMode(parsedState.mode);
      setNumQuestions(parsedState.numQuestions);
      setStarted(parsedState.started);
      setFinished(parsedState.finished);
      setCurrentIndex(parsedState.currentIndex);
      setScore(parsedState.score);
      setQuestions(parsedState.questions);
    }
  }, []); // <-- Os colchetes vazios significam: "Rode isso apenas UMA VEZ ao abrir o site"

  // VIGIA DO SAVE GAME: Salva o progresso sempre que uma variável importante mudar
  /* Adaptação para salvar o estado do jogo no localStorage do navegador. Assim, 
  se o usuário fechar a aba ou recarregar a página, ele pode retomar de onde parou. */
  useEffect(() => {
    // Criamos um objeto com o "retrato" do jogo atual
    const gameState = {
      mode,
      numQuestions,
      started,
      finished,
      currentIndex,
      score,
      questions
    };

    // Transformamos o objeto em texto (JSON) e salvamos no navegador
    localStorage.setItem('refbible_save', JSON.stringify(gameState));
    
  }, [mode, numQuestions, started, finished, currentIndex, score, questions]); // O vigia fica de olho nessas variáveis


  // Prepara as perguntas com base no modo selecionado
  const prepareQuiz = () => {
    const pool = shuffleArray(biblicalQuestions);
    const selected = pool.slice(0, Math.min(numQuestions, pool.length));

    const prepared = selected.map((q) => {
      const text = q.versiculo;

      if (mode === 'livroApenas') {
        const opts = q.opcoes.livroApenas.slice();
        const shuffled = shuffleArray(opts);
        const correctIndex = shuffled.indexOf(q.referencia.livro);
        return { type: 'mcq', text, options: shuffled, correctIndex };
      }

      if (mode === 'escreverReferencia') {
        // For write mode we supply the list of books and the correct reference
        return { type: 'write', text, correct: q.referencia, books };
      }

      // modo 'completaExata'
      const optsObj = q.opcoes.completaExata.slice();
      const display = optsObj.map((o) => `${o.livro} ${o.capitulo}:${o.versiculo}`);
      const shuffledDisplay = shuffleArray(display);
      const correctStr = `${q.referencia.livro} ${q.referencia.capitulo}:${q.referencia.versiculo}`;
      const correctIndex = shuffledDisplay.indexOf(correctStr);
      return { type: 'mcq', text, options: shuffledDisplay, correctIndex };
    });

    setQuestions(prepared);
    setCurrentIndex(0);
    setScore(0);
    setFinished(false);
    setStarted(true);
  };

  const handleAnswer = (optionIndexOrResult) => {
    const current = questions[currentIndex];

    // Se for do tipo MCQ (Multiple Choice Question), esperamos um índice da opção selecionada
    if (current.type === 'mcq') {
      setSelectedAnswer(optionIndexOrResult);
      if (optionIndexOrResult === current.correctIndex) setScore((s) => s + 1); 
    }

    // Se for do tipo write, esperamos um objeto '{ isCorrect, detail }'
    // POSTERIORMENTE: ajustar lógica para avançar para a próxima pergunta (sem timeout - indicando resposta correta/incorreta até o acerto ou pulo)
    else if (current.type === 'write') {
      if (optionIndexOrResult && optionIndexOrResult.isCorrect) setScore((s) => s + 1);
    }
  };

  // Função que será chamada quando o relógio zerar
  const handleTimeUp = () => {
    setSelectedAnswer(null); // Limpa a marcação
    
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1); // Vai para a próxima
    } else {
      setFinished(true); // Fim de jogo
      setStarted(false);
    }
  };

  const handleRestart = () => {
    setStarted(false);
    setFinished(false);
    setQuestions([]);
    setCurrentIndex(0);
    setScore(0);
  };

  const handleGoHome = () => {
    router.push('/');
  };

    // ESCUTADOR DE TECLADO: Permite usar as teclas 1, 2, 3 e 4
  useEffect(() => {
    const handleKeyDown = (event) => {
      // 1. Se o jogo não começou, já acabou, ou a pergunta atual já foi respondida, ignoramos o teclado.
      if (!started || finished || selectedAnswer !== null) return;

      const currentQ = questions[currentIndex];

      // 2. Só fazemos isso se for uma pergunta de múltipla escolha ('mcq')
      if (currentQ && currentQ.type === 'mcq') {
        const key = event.key; // Qual tecla foi apertada? (ex: "1", "2")
        const parsedKey = parseInt(key, 10); // Transforma o texto "1" no número 1
        const numOptions = currentQ.options.length; // Quantas opções essa pergunta tem?

        // 3. Se a tecla for um número válido para as opções disponíveis (ex: entre 1 e 4)
        if (parsedKey >= 1 && parsedKey <= numOptions) {
          // Passamos para a função de resposta. Como o teclado é 1,2,3,4 e o array é 0,1,2,3, subtraímos 1!
          handleAnswer(parsedKey - 1);
        }
      }
    };

    // Ativa o escutador quando o componente carrega
    window.addEventListener('keydown', handleKeyDown);
    
    // Limpa o escutador quando a tela muda (muito importante para não dar bugs no React!)
    return () => window.removeEventListener('keydown', handleKeyDown);
    
  }, [started, finished, selectedAnswer, currentIndex, questions]); // O escutador precisa saber o estado atual dessas variáveis


  return (
    <div className="min-h-screen bg-gradient-to-br from-black-900 to-gray-800 flex items-center justify-center py-8">
      {!started && !finished && (
        <div className="w-full max-w-5xl mx-auto p-8 bg-white rounded-xl shadow-xl">
          <h1 className="text-2xl font-bold mb-4 text-black text-dark-emphasis">Configurações do Quiz</h1>

          <div className="mb-4">
            <label className="block mb-1 font-semibold text-gray-900">Modo</label>
            <select value={mode} onChange={(e) => setMode(e.target.value)} className="w-full p-2 border rounded text-gray-900">
              <option value="completaExata">Referência completa (livro capítulo:versículo)</option>
              <option value="livroApenas">Apenas o livro</option>
            </select>
          </div>

          <div className="mb-6">
            <label className="block mb-1 font-semibold text-gray-900">Número de perguntas (máx {biblicalQuestions.length})</label>
            <input
              type="number"
              min={1}
              max={biblicalQuestions.length}
              value={numQuestions}
              onChange={(e) => setNumQuestions(Number(e.target.value))}
              className="w-full p-2 border rounded text-gray-900"
            />
          </div>

          <div className="flex gap-4">
            <button onClick={prepareQuiz} className="px-6 py-2 bg-blue-500 text-white rounded font-bold cursor-pointer hover:bg-blue-600">Iniciar Quiz</button>
            <button onClick={handleGoHome} className="px-6 py-2 bg-red-500 text-white rounded font-bold cursor-pointer hover:bg-red-600">Cancelar</button>
          </div>
        </div>
      )}

      {/* SEÇÃO DO JOGO ATIVO (Agrupamos tudo em uma div relative) */}
      {started && questions.length > 0 && (
        <div className="relative w-full max-w-5xl lg:max-w-6xl mx-auto">
          
          {/* Pop-up de Dica do Teclado (Agora ele usa esta div como âncora) */}
          {currentIndex === 0 && selectedAnswer === null && (
            <div className="hidden lg:flex absolute -right-45 bottom-0 bg-indigo-100 border border-indigo-300 text-indigo-800 p-4 rounded-xl shadow-lg flex-col items-center animate-bounce-short z-10 w-32 text-center">
              <span className="text-3xl mb-1">⌨️</span>
              <p className="text-sm font-bold">Dica!</p>
              <p className="text-xs mt-1">Use o seu teclado - com as teclas de 1 a 4 - para responder.</p>
            </div>
          )}

          {/* Renderização dos Cards */}
          {questions[currentIndex].type === 'write' ? (
            <WriteReference
              text={questions[currentIndex].text}
              correct={questions[currentIndex].correct}
              books={questions[currentIndex].books}
              numeroPergunta={currentIndex + 1}
              totalPerguntas={questions.length}
              onRespondida={handleAnswer}
            />
          ) : (
            <Question
              text={questions[currentIndex].text}
              options={questions[currentIndex].options}
              numeroPergunta={currentIndex + 1}
              totalPerguntas={questions.length}
              onRespondida={handleAnswer}
              respostaUsuario={selectedAnswer}
              respostaCorreta={questions[currentIndex].correctIndex}
            />
          )}

        </div>
      )}
      
      {/* Se o usuário respondeu, exibe o nosso relógio isolado */}
      {selectedAnswer !== null && !finished && (
        <CountdownTimer onComplete={handleTimeUp} />
      )}

      {finished && (
        <Result acertos={score} total={questions.length} onRecomecar={handleRestart} />
      )}
    </div>
  );
}

// Este é um componente isolado. Ele só re-renderiza a si mesmo!
function CountdownTimer({ onComplete }) {
  const [tempo, setTempo] = useState(5);
  // Um estado apenas para o preenchimento do círculo (0 = cheio, 226 = vazio)
  const [circleOffset, setCircleOffset] = useState(0); 

  // Efeito 1: O Motor dos Números (Conta de 5 a 0)
  useEffect(() => {
    if (tempo > 0) {
      const timerId = setTimeout(() => setTempo(tempo - 1), 1000);
      return () => clearTimeout(timerId);
    } else {
      onComplete(); // Quando chega a zero, avisa o QuizGame
    }
  }, [tempo, onComplete]);

  // Efeito 2: O Motor do Círculo (Dispara apenas UMA vez)
  useEffect(() => {
    // Um pequeno atraso de 50ms apenas para o navegador desenhar o círculo cheio
    // antes de começarmos a animação de esvaziar
    const animId = setTimeout(() => setCircleOffset(226), 50);
    return () => clearTimeout(animId);
  }, []);

  return (
    <div className="fixed bottom-10 left-1/2 transform -translate-x-1/2 bg-white p-4 rounded-xl shadow-2xl flex flex-col items-center animate-bounce-in z-50">
      <p className="text-gray-600 font-semibold mb-2 italic">Tudo tem o seu tempo determinado...</p>
      
      <div className="relative w-20 h-20">
        <svg className="w-full h-full transform -rotate-90">
          {/* Círculo de fundo */}
          <circle cx="40" cy="40" r="36" className="text-gray-200" strokeWidth="8" fill="none" stroke="currentColor" />
          
          {/* Círculo que esvazia */}
          <circle 
            cx="40" cy="40" r="36" 
            className="text-blue-500 ease-linear" 
            strokeWidth="8" fill="none" stroke="currentColor" 
            strokeDasharray="226" 
            style={{ 
              transition: 'stroke-dashoffset 5s linear', // NOVO: 5 segundos de animação CSS ininterrupta!
              strokeDashoffset: circleOffset // Usa o nosso novo estado
            }}
            strokeLinecap="round" 
          />
        </svg>
        
        {/* O número no centro sendo controlado pelo React */}
        <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
          <span className="text-2xl font-bold text-blue-600">{tempo}</span>
        </div>
      </div>
    </div>
  );
}