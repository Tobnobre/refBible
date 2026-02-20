/*
  Página do Quiz
  
  Em Next.js, cada arquivo page.js dentro de uma pasta
  vira uma rota automaticamente!
  
  Este arquivo está em: src/app/quiz/page.js
  Então fica acessível em: http://localhost:3000/quiz
 */

import QuizGame from '@/components/QuizGame';

export default function QuizPage() {
  return <QuizGame />;
}
