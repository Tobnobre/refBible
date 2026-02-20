/**
 * Página Inicial - Menu de Minigames
 * 
 * Esta é a página principal do site em http://localhost:3000
 * Aqui o usuário pode escolher qual jogo jogar
 * Página /quiz
 */

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black-900 to-gray-800 flex items-center justify-center py-8">
      <main className="w-full max-w-4xl mx-auto px-6">
        {/* Cabeçalho */}
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold text-white-800 mb-4">
            📖 RefBible Minigames 🎮
          </h1>
          <p className="text-2xl text-white-600">
            Escolha um jogo para começar!
          </p>
        </div>

        {/* Grade de minigames */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card do Quiz */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-40 flex items-center justify-center">
              <span className="text-8xl">❓</span>
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Quiz
              </h2>
              <p className="text-gray-600 mb-6">
                Teste seus conhecimentos respondendo a perguntas sobre diversos tópicos.
              </p>
              <a
                href="/quiz"
                className="inline-block px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-lg transition-all"
              >
                Jogar Quiz →
              </a>
            </div>
          </div>

          {/* Card para futuro minigame */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden opacity-50">
            <div className="bg-gradient-to-r from-gray-400 to-gray-500 h-40 flex items-center justify-center">
              <span className="text-6xl">🔒</span>
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Em Breve
              </h2>
              <p className="text-gray-600 mb-6">
                Novos minigames estão chegando em breve!
              </p>
              <button
                disabled
                className="inline-block px-6 py-3 bg-gray-400 text-white font-bold rounded-lg cursor-not-allowed"
              >
                Em Desenvolvimento
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
