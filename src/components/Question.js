/*
Componente Question
Responsável por exibir uma pergunta e suas opções de resposta

Props:
- pergunta: objeto com { pergunta, opcoes, respostaCorreta }
- numeroPergunta: qual pergunta é (1, 2, 3...)
- totalPerguntas: total de perguntas do quiz
- onRespondida: função chamada quando usuário responde
- respostaUsuario: índice da opção selecionada pelo usuário (para feedback visual)
- respostaCorreta: índice da opção correta (para feedback visual)
*/
'use client'; // Necessário para usar hooks como useState

export default function Question({ text, options, numeroPergunta, totalPerguntas, onRespondida, respostaUsuario, respostaCorreta }) {
  // Função chamada quando usuário clica em uma opção
  const handleResposta = (indiceOpcao) => {
    // Manda para o componente pai qual foi a resposta
    onRespondida(indiceOpcao);
  };

  
  return (
    <div className="w-full flex flex-col gap-4">
      {/* Cabeçalho principal com o banner e a fita */}
      <div className="relative mb-8 mx-auto max-w-fit text-center bg-gradient-to-r from-black-600 to-gray-700 p-6 rounded-lg shadow-lg">
        
        {/* O Marcador de Página Global */}
        {/* fixed: prende na tela | top-0: encosta no teto | left-8: afasta um pouco da esquerda | h-[85vh]: ocupa 85% da altura da tela */}
        <div 
          className="hidden lg:block fixed top-0 left-10 w-14 h-[95vh] bg-red-600 shadow-xl z-0"
          style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 96%, 0 100%)' }}
        ></div>

        <h1 className="text-xl md:text-3xl font-extrabold text-white uppercase tracking-widest font-serif">
          Qual a referência do versículo?
        </h1>
      </div>

      <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-lg shadow-lg">
        {/* Cabeçalho do card com número da pergunta */}
        <div className="mb-6">
          <p className="text-sm text-gray-500 mb-2">
            Pergunta {numeroPergunta} de {totalPerguntas}
          </p>
          {/* Barra de progresso */}
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-500 h-2 rounded-full transition-all"
              style={{ width: `${(numeroPergunta / totalPerguntas) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Texto da pergunta */}
        <h2 className="text-2xl font-bold text-gray-800 mb-8">
          {`"${text}"`}
        </h2>

        {/* Opções de resposta */}
        <div className="grid grid-cols-1 gap-4 text-gray-700">
          {options.map((opcao, indice) => {
            const isRespondida = respostaUsuario !== null;
            const isCorreta = indice === respostaCorreta;
            const isSelecionada = indice === respostaUsuario;

            let corDeFundo = "bg-white hover:bg-gray-100"; // Cor padrão (quando não respondida) 

            if (isRespondida) {
              if (isCorreta) {
                corDeFundo = "bg-green-500 hover:bg-green-200 border-green-500"; // Verde para correta
              } else if (isSelecionada) {
                corDeFundo = "bg-red-500 hover:bg-red-200 border-red-500"; // Vermelho para incorreta selecionada
              } else {
                corDeFundo = "bg-gray-100 hover:bg-gray-200 border-gray-300 opacity-50"; // Cinza para opções não selecionadas
              }
            }
            return (<button
                key={indice}
                disabled={isRespondida} // Desabilita os botões após responder
                onClick={() => handleResposta(indice)}
                className={`p-4 text-left border-2 rounded-lg transition-all font-semibold cursor-pointer ${corDeFundo} justify-between flex items-center w-full`} 
              >
                <span>{opcao}</span>
                <span className='bg-gray-500/50 text-black-800 rounded-full w-8 h-8 justify-center flex items-center'>{indice + 1}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>  
  );
}
