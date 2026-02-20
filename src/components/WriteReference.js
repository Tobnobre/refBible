'use client';

import { useState } from 'react';

/**
 * Componente WriteReference
 * - Recebe: text (versículo), correct (objeto {livro, capitulo, versiculo}), books (array de livros)
 * - Mostra seleção de livro (clique) e inputs numéricos para capítulo e versículo
 * - Ao submeter, mostra feedback por campo e chama onRespondida({ isCorrect, detail })
 */
export default function WriteReference({ text, correct, books, numeroPergunta, totalPerguntas, onRespondida }) {
  const [selectedBook, setSelectedBook] = useState('');
  const [capitulo, setCapitulo] = useState('');
  const [versiculo, setVersiculo] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    const capNum = Number(capitulo);
    const verNum = Number(versiculo);
    const bookCorrect = selectedBook === correct.livro;
    const capCorrect = capNum === Number(correct.capitulo);
    const verCorrect = verNum === Number(correct.versiculo);
    const isAllCorrect = bookCorrect && capCorrect && verCorrect;
    setSubmitted(true);
    onRespondida({ isCorrect: isAllCorrect, detail: { bookCorrect, capCorrect, verCorrect } });
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <div className="mb-6">
        <p className="text-sm text-gray-500 mb-2">Pergunta {numeroPergunta} de {totalPerguntas}</p>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${(numeroPergunta / totalPerguntas) * 100}%` }}></div>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-gray-800 mb-6">{text}</h2>

      <div className="mb-4">
        <p className="font-semibold mb-2">Escolha o livro</p>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 max-h-48 overflow-auto">
          {books.map((b) => {
            const correctClass = submitted && b === correct.livro ? 'ring-2 ring-green-500' : '';
            const wrongSelected = submitted && b === selectedBook && b !== correct.livro ? 'opacity-60 ring-2 ring-red-400' : '';
            return (
              <button
                key={b}
                onClick={() => setSelectedBook(b)}
                className={`text-sm p-2 border rounded text-left text-gray-800 bg-gray-50 hover:bg-gray-100 ${correctClass} ${wrongSelected}`}
              >
                {b}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex gap-4 mb-6">
        <div className="flex-1">
          <label className="block font-semibold mb-1">Capítulo</label>
          <input type="number" min={1} value={capitulo} onChange={(e) => setCapitulo(e.target.value)} className="w-full p-2 border rounded" />
          {submitted && (
            <p className={`mt-2 ${Number(capitulo) === Number(correct.capitulo) ? 'text-green-600' : 'text-red-600'}`}>
              {Number(capitulo) === Number(correct.capitulo) ? 'Capítulo correto ✓' : `Esperado: ${correct.capitulo}`}
            </p>
          )}
        </div>

        <div className="flex-1">
          <label className="block font-semibold mb-1">Versículo</label>
          <input type="number" min={1} value={versiculo} onChange={(e) => setVersiculo(e.target.value)} className="w-full p-2 border rounded" />
          {submitted && (
            <p className={`mt-2 ${Number(versiculo) === Number(correct.versiculo) ? 'text-green-600' : 'text-red-600'}`}>
              {Number(versiculo) === Number(correct.versiculo) ? 'Versículo correto ✓' : `Esperado: ${correct.versiculo}`}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button onClick={handleSubmit} className="px-6 py-2 bg-blue-500 text-white rounded font-bold">Enviar</button>
        <div>
          {submitted && (
            <p className={`font-bold ${selectedBook === correct.livro && Number(capitulo) === Number(correct.capitulo) && Number(versiculo) === Number(correct.versiculo) ? 'text-green-600' : 'text-yellow-600'}`}>
              {selectedBook === correct.livro && Number(capitulo) === Number(correct.capitulo) && Number(versiculo) === Number(correct.versiculo) ? 'Resposta 100% correta! ✓' : 'Resposta parcial (veja os marcadores acima).'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
