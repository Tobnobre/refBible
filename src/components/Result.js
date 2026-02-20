/*
  Componente Result
  Exibe o resultado final do quiz com score e opção de recomeçar
  
  Props:
  - acertos: quantas respostas corretas o usuário teve
  - total: total de perguntas
  - onRecomecar: função chamada quando clica em "Tentar novamente"
*/

'use client';

export default function Result({ acertos, total, onRecomecar }) {
  // Calcula a porcentagem de acertos
  const porcentagem = Math.round((acertos / total) * 100);

  // Define mensagem baseada na porcentagem
  const getMensagem = () => {
    if (porcentagem === 100) return "Perfeito! Você está em dia com a leitura bíblica!";
    if (porcentagem >= 80) return "Excelente! Pelo visto não está faltando nenhuma EBD!";
    if (porcentagem >= 60) return "Bom trabalho! Continue estudando a Palavra!";
    if (porcentagem >= 40) return "Você pode fazer melhor! Tente novamente!";
    return "Continue tentando! Você consegue! Vamos ler mais a Bíblia!";
  };

  // Define cor baseada na performance
  const getCor = () => {
    if (porcentagem >= 80) return "text-green-600";
    if (porcentagem >= 60) return "text-blue-600";
    if (porcentagem >= 40) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg text-center">
      {/* Título */}
      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Quiz Finalizado!
      </h1>

      {/* Exibição de acertos */}
      <div className="mb-8">
        <p className={`text-5xl font-bold ${getCor()} mb-4`}>
          {acertos}/{total}
        </p>
        <p className="text-2xl font-semibold text-gray-700 mb-4">
          {porcentagem}% de acertos
        </p>
      </div>

      {/* Mensagem personalizada */}
      <p className="text-xl text-gray-600 mb-8">
        {getMensagem()}
      </p>

      {/* Botão para recomeçar */}
      <button
        onClick={onRecomecar}
        className="px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-lg transition-all text-lg"
      >
        Tentar Novamente
      </button>
    </div>
  );
}
