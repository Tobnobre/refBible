// Array de perguntas bíblicas com estrutura inteligente
// Cada pergunta tem a referência completa + opções para diferentes modos

export const biblicalQuestions = [
  {
    id: 1,
    versiculo: "E conhecereis a verdade, e a verdade vos libertará.",
    
    // Resposta correta (única fonte da verdade)
    referencia: {
      livro: "João",
      capitulo: 8,
      versiculo: 32,
    },
    
    // Opções para cada modo de jogo
    opcoes: {
      livroApenas: ["João", "Mateus", "Lucas", "Marcos"],
      completaExata: [
        { livro: "João", capitulo: 8, versiculo: 32 },
        { livro: "Mateus", capitulo: 11, versiculo: 28 },
        { livro: "Lucas", capitulo: 12, versiculo: 34 },
        { livro: "Marcos", capitulo: 10, versiculo: 27 },
      ],
    },
    
    // Qual é o índice correto em cada modo
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },
  
  {
    id: 2,
    versiculo: "Porque Deus amou ao mundo de tal maneira que deu o seu Filho unigênito, para que todo o que nele crê não pereça, mas tenha a vida eterna.",
    referencia: {
      livro: "João",
      capitulo: 3,
      versiculo: 16,
    },
    opcoes: {
      livroApenas: ["João", "Romanos", "Efésios", "II Coríntios"],
      completaExata: [
        { livro: "João", capitulo: 3, versiculo: 16 },
        { livro: "João", capitulo: 11, versiculo: 28 },
        { livro: "Efésios", capitulo: 3, versiculo: 16 },
        { livro: "II Coríntios", capitulo: 3, versiculo: 16 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },
  
  {
    id: 3,
    versiculo: "O Senhor é o meu pastor; nada me faltará.",
    referencia: {
      livro: "Salmos",
      capitulo: 23,
      versiculo: 1,
    },
    opcoes: {
      livroApenas: ["Salmos", "Provérbios", "Eclesiastes", "Cânticos (Cantares)"],
      completaExata: [
        { livro: "Salmos", capitulo: 23, versiculo: 1 },
        { livro: "Salmos", capitulo: 22, versiculo: 1 },
        { livro: "Provérbios", capitulo: 16, versiculo: 1 },
        { livro: "Eclesiastes", capitulo: 3, versiculo: 1 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 4,
    versiculo: "No princípio era o Verbo, e o Verbo estava com Deus, e o Verbo era Deus.",
    referencia: {
      livro: "João",
      capitulo: 1,
      versiculo: 1,
    },
    opcoes: {
      livroApenas: ["João", "Gênesis", "Apocalipse", "Hebreus"],
      completaExata: [
        { livro: "João", capitulo: 1, versiculo: 1 },
        { livro: "Gênesis", capitulo: 1, versiculo: 1 },
        { livro: "Apocalipse", capitulo: 22, versiculo: 21 },
        { livro: "Hebreus", capitulo: 6, versiculo: 3 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 5,
    versiculo: "E Jesus, olhando para eles, disse-lhes: Aos homens é isso impossível, mas a Deus tudo é possível.",
    referencia: {
      livro: "Mateus",
      capitulo: 19,
      versiculo: 26,
    },
    opcoes: {
      livroApenas: ["Mateus", "Marcos", "Lucas", "João"],
      completaExata: [
        { livro: "Mateus", capitulo: 19, versiculo: 26 },
        { livro: "Marcos", capitulo: 10, versiculo: 27 },
        { livro: "Lucas", capitulo: 18, versiculo: 27 },
        { livro: "João", capitulo: 10, versiculo: 27 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    }, 
  },

  {
    id: 6,
    versiculo: "E conhecereis a verdade, e a verdade vos libertará.",
    referencia: {
      livro: "João",
      capitulo: 8,
      versiculo: 32,
    },
    opcoes: {
      livroApenas: ["João", "Mateus", "Lucas", "Marcos"],
      completaExata: [
        { livro: "João", capitulo: 8, versiculo: 32 },
        { livro: "Lucas", capitulo: 11, versiculo: 28 },
        { livro: "Lucas", capitulo: 12, versiculo: 34 },
        { livro: "Marcos", capitulo: 10, versiculo: 27 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 7,
    versiculo: "Porque pela graça sois salvos, por meio da fé; e isto não vem de vós, é dom de Deus.",
    referencia: {
      livro: "Efésios",
      capitulo: 2,
      versiculo: 8,
    },
    opcoes: {
      livroApenas: ["Efésios", "Romanos", "Gálatas", "Tito"],
      completaExata: [
        { livro: "Efésios", capitulo: 2, versiculo: 8 },
        { livro: "Efésios", capitulo: 1, versiculo: 2 },
        { livro: "Romanos", capitulo: 8, versiculo: 10 },
        { livro: "I Coríntios", capitulo: 2, versiculo: 11 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 8,
    versiculo: "Eleitos segundo a presciência de Deus Pai, em santificação do Espírito, para a obediência e aspersão do sangue de Jesus Cristo: Graça e paz vos sejam multiplicadas.",
    referencia: {
      livro: "I Pedro",
      capitulo: 1,
      versiculo: 2,
    },
    opcoes: {
      livroApenas: ["I Pedro", "Hebreus", "I João", "Marcos"],
      completaExata: [
        { livro: "I Pedro", capitulo: 1, versiculo: 2 },
        { livro: "II Pedro", capitulo: 2, versiculo: 3 },
        { livro: "Romanos", capitulo: 3, versiculo: 10 },
        { livro: "I João", capitulo: 1, versiculo: 5 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 9,
    versiculo: "E o Verbo se fez carne e habitou entre nós, e vimos a sua glória, como a glória do Unigênito do Pai, cheio de graça e de verdade",
    referencia: {
      livro: "João",
      capitulo: 1,
      versiculo: 14,
    },
    opcoes: {
      livroApenas: ["João", "Mateus", "Apocalipse", "Hebreus"],
      completaExata: [
        { livro: "João", capitulo: 1, versiculo: 14 },
        { livro: "Mateus", capitulo: 10, versiculo: 10 },
        { livro: "Apocalipse", capitulo: 22, versiculo: 21 },
        { livro: "Hebreus", capitulo: 6, versiculo: 3 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 10,
    versiculo: "Aquele que habita no esconderijo do Altíssimo, à sombra do Onipotente descansará",
    referencia: {
      livro: "Salmos",
      capitulo: 91,
      versiculo: 1,
    },
    opcoes: {
      livroApenas: ["Salmos", "Provérbios", "Eclesiastes", "Cânticos (Cantares)"],
      completaExata: [
        { livro: "Salmos", capitulo: 91, versiculo: 1 },
        { livro: "Salmos", capitulo: 90, versiculo: 1 },
        { livro: "Provérbios", capitulo: 3, versiculo: 5 },
        { livro: "Eclesiastes", capitulo: 12, versiculo: 1 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 11,
    versiculo: "O coração do homem planeja o seu caminho, mas o Senhor lhe dirige os passos.",
    referencia: {
      livro: "Provérbios",
      capitulo: 16,
      versiculo: 9,
    },
    opcoes: {
      livroApenas: ["Provérbios", "Salmos", "Eclesiastes", "Cânticos (Cantares)"],
      completaExata: [
        { livro: "Provérbios", capitulo: 16, versiculo: 9 },
        { livro: "Provérbios", capitulo: 3, versiculo: 5 },
        { livro: "Salmos", capitulo: 37, versiculo: 23 },
        { livro: "Eclesiastes", capitulo: 7, versiculo: 14 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 12,
    versiculo: "O Senhor é a minha luz e a minha salvação; a quem temerei? O Senhor é a fortaleza da minha vida; de quem me recearei?",
    referencia: {
      livro: "Salmos",
      capitulo: 27,
      versiculo: 1,
    },
    opcoes: {
      livroApenas: ["Salmos", "Provérbios", "Eclesiastes", "Cânticos (Cantares)"],
      completaExata: [
        { livro: "Salmos", capitulo: 27, versiculo: 1 },
        { livro: "Salmos", capitulo: 23, versiculo: 1 },
        { livro: "Salmos", capitulo: 3, versiculo: 5 },
        { livro: "Eclesiastes", capitulo: 12, versiculo: 1 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 13,
    versiculo: "Consolai, consolai o meu povo, diz o vosso Deus",
    referencia: {
      livro: "Isaías",
      capitulo: 40,
      versiculo: 1,
    },
    opcoes: {
      livroApenas: ["Isaías", "Jeremias", "Ezequiel", "Daniel"],
      completaExata: [
        { livro: "Isaías", capitulo: 40, versiculo: 1 },
        { livro: "Jeremias", capitulo: 31, versiculo: 13 },
        { livro: "Ezequiel", capitulo: 36, versiculo: 26 },
        { livro: "Daniel", capitulo: 9, versiculo: 19 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 14,
    versiculo: "E o Senhor te guiará continuamente, e fartará a tua alma em lugares secos, e fortificará os teus ossos; e serás como um jardim regado, e como um manancial cujas águas nunca faltam.",
    referencia: {
      livro: "Isaías",
      capitulo: 58,
      versiculo: 11,
    },
    opcoes: {
      livroApenas: ["Isaías", "Jeremias", "Ezequiel", "Daniel"],
      completaExata: [
        { livro: "Isaías", capitulo: 58, versiculo: 11 },
        { livro: "Jeremias", capitulo: 17, versiculo: 7 },
        { livro: "Ezequiel", capitulo: 47, versiculo: 9 },
        { livro: "Daniel", capitulo: 12, versiculo: 3 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 15,
    versiculo: "E a paz de Deus, que excede todo o entendimento, guardará os vossos corações e os vossos sentimentos em Cristo Jesus.",
    referencia: {
      livro: "Filipenses",
      capitulo: 4,
      versiculo: 7,
    },
    opcoes: {
      livroApenas: ["Filipenses", "Salmos", "Eclesiastes", "Romanos"],
      completaExata: [
        { livro: "Filipenses", capitulo: 4, versiculo: 7 },
        { livro: "Salmos", capitulo: 17, versiculo: 7 },
        { livro: "Eclesiastes", capitulo: 8, versiculo: 10 },
        { livro: "Romanos", capitulo: 10, versiculo: 15 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 16,
    versiculo: "O Senhor é a minha força e o meu cântico; ele se tornou a minha salvação.",
    referencia: {
      livro: "Êxodo",
      capitulo: 15,
      versiculo: 2,
    },
    opcoes: {
      livroApenas: ["Êxodo", "Salmos", "Levítico", "Cânticos (Cantares)"],
      completaExata: [
        { livro: "Êxodo", capitulo: 15, versiculo: 2 },
        { livro: "Salmos", capitulo: 62, versiculo: 5 },
        { livro: "Levítico", capitulo: 19, versiculo: 18 },
        { livro: "Cânticos (Cantares)", capitulo: 2, versiculo: 10 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0, 
    },
  },

  {
    id: 17,
    versiculo: "'Escondi a tua palavra no meu coração, para eu não pecar contra ti.",
    referencia: {
      livro: "Salmos",
      capitulo: 119,
      versiculo: 11,
    },
    opcoes: {
      livroApenas: ["Salmos", "Provérbios", "Eclesiastes", "Isaías"],
      completaExata: [
        { livro: "Salmos", capitulo: 119, versiculo: 11 },
        { livro: "Salmos", capitulo: 91, versiculo: 10 },
        { livro: "Provérbios", capitulo: 3, versiculo: 5 },
        { livro: "Eclesiastes", capitulo: 12, versiculo: 1 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 18,
    versiculo: "O Senhor é a minha luz e a minha salvação; a quem temerei? O Senhor é a fortaleza da minha vida; de quem me recearei?",
    referencia: {
      livro: "Salmos",
      capitulo: 27,
      versiculo: 1,
    },
    opcoes: {
      livroApenas: ["Salmos", "Provérbios", "Eclesiastes", "Cânticos (Cantares)"],
      completaExata: [
        { livro: "Salmos", capitulo: 27, versiculo: 1 },
        { livro: "Salmos", capitulo: 90, versiculo: 1 },
        { livro: "Provérbios", capitulo: 3, versiculo: 5 },
        { livro: "Eclesiastes", capitulo: 12, versiculo: 1 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 19,
    versiculo: "No princípio, criou Deus os céus e a terra. ",
    referencia: {
      livro: "Gênesis",
      capitulo: 1,
      versiculo: 1,
    },
    opcoes: {
      livroApenas: ["Gênesis", "Êxodo", "Levítico", "João"],
      completaExata: [
        { livro: "Gênesis", capitulo: 1, versiculo: 1 },
        { livro: "Êxodo", capitulo: 20, versiculo: 1 },
        { livro: "Levítico", capitulo: 19, versiculo: 18 },
        { livro: "João", capitulo: 1, versiculo: 1 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 20,
    versiculo: "Ele muda os tempos e as horas; ele remove os reis e estabelece os reis;",
    referencia: {
      livro: "Daniel",
      capitulo: 2,
      versiculo: 21,
    },
    opcoes: {
      livroApenas: ["Daniel", "Provérbios", "Esdras", "Salmos"],
      completaExata: [
        { livro: "Daniel", capitulo: 2, versiculo: 21 },
        { livro: "Provérbios", capitulo: 10, versiculo: 3 },
        { livro: "Salmos", capitulo: 4, versiculo: 1 },
        { livro: "Salmos", capitulo: 81, versiculo: 2 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 21,
    versiculo: "Meus filhinhos, estas coisas vos escrevo para que não pequeis; e, se alguém pecar, temos um Advogado para com o Pai, Jesus Cristo, o Justo.",
    referencia: {
      livro: "1 João",
      capitulo: 2,
      versiculo: 1,
    },
    opcoes: {
      livroApenas: ["1 João", "2 João", "I Coríntios", "Marcos"],
      completaExata: [
        { livro: "1 João", capitulo: 2, versiculo: 1 },
        { livro: "2 João", capitulo: 1, versiculo: 16 },
        { livro: "I Coríntios", capitulo: 5, versiculo: 6 },
        { livro: "Marcos", capitulo: 16, versiculo: 1 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 22,
    versiculo: "Então, aparecerá no céu o sinal do Filho do Homem; e todas as tribos da terra se lamentarão e verão o Filho do Homem vindo sobre as nuvens do céu, com poder e grande glória.",
    referencia: {
      livro: "Mateus",
      capitulo: 24,
      versiculo: 30,
    },
    opcoes: {
      livroApenas: ["Mateus", "Daniel", "Apocalipse", "João"],
      completaExata: [
        { livro: "Mateus", capitulo: 24, versiculo: 30 },
        { livro: "Daniel", capitulo: 12, versiculo: 12 },
        { livro: "Apocalipse", capitulo: 21, versiculo: 27 },
        { livro: "João", capitulo: 14, versiculo: 15 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 23,
    versiculo: "Não to mandei eu? Esforça-te e tem bom ânimo; não pasmes, nem te espantes, porque o Senhor, teu Deus, é contigo, por onde quer que andares.",
    referencia: {
      livro: "Josué",
      capitulo: 1,
      versiculo: 9,
    },
    opcoes: {
      livroApenas: ["Josué", "Deuteronômio", "Samuel", "Salmos"],
      completaExata: [
        { livro: "Josué", capitulo: 1, versiculo: 9 },
        { livro: "Deuteronômio", capitulo: 31, versiculo: 6 },
        { livro: "Samuel", capitulo: 15, versiculo: 30 },
        { livro: "Salmos", capitulo: 2, versiculo: 5 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 24,
    versiculo: "Porque assim diz o Senhor dos Exércitos: Ainda uma vez, daqui a pouco, e farei tremer os céus, e a terra, e o mar, e a terra seca;",
    referencia: {
      livro: "Ageu",
      capitulo: 2,
      versiculo: 6,
    },
    opcoes: {
      livroApenas: ["Ageu", "Isaías", "Malaquias", "Ezequiel"],
      completaExata: [
        { livro: "Ageu", capitulo: 2, versiculo: 6 },
        { livro: "Isaías", capitulo: 24, versiculo: 1 },
        { livro: "Malaquias", capitulo: 3, versiculo: 6 },
        { livro: "Ezequiel", capitulo: 38, versiculo: 10 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 25,
    versiculo: "E o Senhor será rei sobre toda a terra; naquele dia, um será o Senhor, e um será o seu nome.",
    referencia: {
      livro: "Zacarias",
      capitulo: 14,
      versiculo: 9,
    },
    opcoes: {
      livroApenas: ["Zacarias", "Isaías", "Mateus", "Apocalipse"],
      completaExata: [
        { livro: "Zacarias", capitulo: 14, versiculo: 9 },
        { livro: "Isaías", capitulo: 25, versiculo: 1 },
        { livro: "Mateus", capitulo: 24, versiculo: 10 },
        { livro: "Apocalipse", capitulo: 11, versiculo: 15 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 26,
    versiculo: "Quando passares pelas águas, estarei contigo, e, quando pelos rios, eles não te submergirão; quando passares pelo fogo, não te queimarás, nem a chama arderá em ti.",
    referencia: {
      livro: "Isaías",
      capitulo: 43,
      versiculo: 2,
    },
    opcoes: {
      livroApenas: ["Isaías", "Jeremias", "Ezequiel", "Salmos"],
      completaExata: [
        { livro: "Isaías", capitulo: 43, versiculo: 2 },
        { livro: "Jeremias", capitulo: 10, versiculo: 19 },
        { livro: "Ezequiel", capitulo: 2, versiculo: 6 },
        { livro: "Salmos", capitulo: 3, versiculo: 17 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 27,
    versiculo: "bem-aventurados os que choram, porque eles serão consolados;",
    referencia: {
      livro: "Mateus",
      capitulo: 5,
      versiculo: 4,
    },
    opcoes: {
      livroApenas: ["Mateus", "Lucas", "João", "Marcos"],
      completaExata: [
        { livro: "Mateus", capitulo: 5, versiculo: 4 },
        { livro: "Lucas", capitulo: 6, versiculo: 21 },
        { livro: "João", capitulo: 14, versiculo: 15 },
        { livro: "Marcos", capitulo: 12, versiculo: 30 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 28,
    versiculo: "Porque eu bem sei os pensamentos que penso de vós, diz o Senhor; pensamentos de paz e não de mal, para vos dar o fim que esperais.",
    referencia: {
      livro: "Jeremias",
      capitulo: 29,
      versiculo: 11,
    },
    opcoes: {
      livroApenas: ["Jeremias", "Isaías", "Ezequiel", "Daniel"],
      completaExata: [
        { livro: "Jeremias", capitulo: 29, versiculo: 11 },
        { livro: "Isaías", capitulo: 40, versiculo: 31 },
        { livro: "Ezequiel", capitulo: 36, versiculo: 26 },
        { livro: "Daniel", capitulo: 12, versiculo: 3 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 29,
    versiculo: "Lâmpada para os meus pés é tua palavra e luz para o meu caminho.",
    referencia: {
      livro: "Salmos",
      capitulo: 119,
      versiculo: 105,
    },
    opcoes: {
      livroApenas: ["Salmos", "Provérbios", "Eclesiastes", "Isaías"],
      completaExata: [
        { livro: "Salmos", capitulo: 119, versiculo: 105 },
        { livro: "Salmos", capitulo: 81, versiculo: 3 },
        { livro: "Provérbios", capitulo: 3, versiculo: 5 },
        { livro: "Eclesiastes", capitulo: 12, versiculo: 1 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 30,
    versiculo: "Porque onde estiver o vosso tesouro, aí estará também o vosso coração.",
    referencia: {
      livro: "Mateus",
      capitulo: 6,
      versiculo: 21,
    },
    opcoes: {
      livroApenas: ["Mateus", "Salmos", "João", "Provérbios"],
      completaExata: [
        { livro: "Mateus", capitulo: 6, versiculo: 21 },
        { livro: "Salmos", capitulo: 12, versiculo: 6 },
        { livro: "João", capitulo: 3, versiculo: 16 },
        { livro: "Provérbios", capitulo: 8, versiculo: 36 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 31,
    versiculo: "Mas buscai primeiro o reino de Deus, e a sua justiça, e todas estas coisas vos serão acrescentadas.",
    referencia: {
      livro: "Mateus",
      capitulo: 6,
      versiculo: 33,
    },
    opcoes: {
      livroApenas: ["Mateus", "Hebreus", "Salmos", "Marcos"],
      completaExata: [
        { livro: "Mateus", capitulo: 6, versiculo: 33 },
        { livro: "Hebreus", capitulo: 12, versiculo: 24 },
        { livro: "Salmos", capitulo: 14, versiculo: 7 },
        { livro: "Marcos", capitulo: 10, versiculo: 29 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 32,
    versiculo: "Porque o salário do pecado é a morte, mas o dom gratuito de Deus é a vida eterna em Cristo Jesus nosso Senhor.",
    referencia: {
      livro: "Romanos",
      capitulo: 6,
      versiculo: 23,
    },
    opcoes: {
      livroApenas: ["Romanos", "Gálatas", "Efésios", "Colossenses"],
      completaExata: [
        { livro: "Romanos", capitulo: 6, versiculo: 23 },
        { livro: "Gálatas", capitulo: 5, versiculo: 22 },
        { livro: "Efésios", capitulo: 2, versiculo: 8 },
        { livro: "Colossenses", capitulo: 3, versiculo: 16 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 33,
    versiculo: "Mas os que esperam no Senhor renovarão as suas forças; subirão com asas como águias; correrão, e não se cansarão; caminharão, e não se fatigarão.",
    referencia: {
      livro: "Isaías",
      capitulo: 40,
      versiculo: 31,
    },
    opcoes: {
      livroApenas: ["Isaías", "Provérbios", "Ezequiel", "Mateus"],
      completaExata: [
        { livro: "Isaías", capitulo: 40, versiculo: 31 },
        { livro: "Provérbios", capitulo: 30, versiculo: 19 },
        { livro: "Ezequiel", capitulo: 36, versiculo: 26 },
        { livro: "Mateus", capitulo: 12, versiculo: 50 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    }, 
  },

  {
    id: 34,
    versiculo: "Eu sou o caminho, e a verdade, e a vida; ninguém vem ao Pai, senão por mim.",
    referencia: {
      livro: "João",
      capitulo: 14,
      versiculo: 6,
    },
    opcoes: {
      livroApenas: ["João", "Mateus", "Lucas", "Marcos"],
      completaExata: [
        { livro: "João", capitulo: 14, versiculo: 6 },
        { livro: "Mateus", capitulo: 7, versiculo: 13 },
        { livro: "Lucas", capitulo: 10, versiculo: 25 },
        { livro: "Lucas", capitulo: 8, versiculo: 34 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 35,
    versiculo: "Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.",
    referencia: {
      livro: "Mateus",
      capitulo: 11,
      versiculo: 28,
    },
    opcoes: {
      livroApenas: ["Mateus", "João", "Lucas", "Marcos"],
      completaExata: [
        { livro: "Mateus", capitulo: 11, versiculo: 28 },
        { livro: "João", capitulo: 7, versiculo: 37 },
        { livro: "Lucas", capitulo: 6, versiculo: 20 },
        { livro: "Marcos", capitulo: 6, versiculo: 31 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 36,
    versiculo: "E, naquele tempo, se levantará Miguel, o grande príncipe, que se levanta pelos filhos do teu povo, e haverá um tempo de angústia, qual nunca houve, desde que houve nação até àquele tempo; mas, naquele tempo, livrar-se-á o teu povo, todo aquele que se achar escrito no livro. ",
    referencia: {
      livro: "Daniel",
      capitulo: 12,
      versiculo: 1,
    },
    opcoes: {
      livroApenas: ["Daniel", "Mateus", "Apocalipse", "Isaías"],
      completaExata: [
        { livro: "Daniel", capitulo: 12, versiculo: 1 },
        { livro: "Mateus", capitulo: 24, versiculo: 14 },
        { livro: "Apocalipse", capitulo: 7, versiculo: 10 },
        { livro: "Isaías", capitulo: 44, versiculo: 16 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 37,
    versiculo: "Por isso, se chamou o seu nome Babel, porquanto ali confundiu o Senhor a língua de toda a terra e dali os espalhou o Senhor sobre a face de toda a terra.",
    referencia: {
      livro: "Gênesis",
      capitulo: 11,
      versiculo: 9,
    },
    opcoes: {
      livroApenas: ["Gênesis", "Êxodo", "Levítico", "Isaías"],
      completaExata: [
        { livro: "Gênesis", capitulo: 11, versiculo: 9 },
        { livro: "Êxodo", capitulo: 20, versiculo: 10 },
        { livro: "Levítico", capitulo: 1, versiculo: 17 },
        { livro: "Gênesis", capitulo: 20, versiculo: 10 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 38,
    versiculo: "Então, o levou fora e disse: Olha, agora, para os céus e conta as estrelas, se as podes contar. E disse-lhe: Assim será a tua semente.",
    referencia: {
      livro: "Gênesis",
      capitulo: 15,
      versiculo: 5,
    },
    opcoes: {
      livroApenas: ["Gênesis", "Êxodo", "Levítico", "Hebreus"],
      completaExata: [
        { livro: "Gênesis", capitulo: 15, versiculo: 5 },
        { livro: "Êxodo", capitulo: 3, versiculo: 14 },
        { livro: "Levítico", capitulo: 19, versiculo: 18 },
        { livro: "Hebreus", capitulo: 6, versiculo: 13 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 39,
    versiculo: "E o Senhor Deus disse à serpente: Porquanto fizeste isto, maldita serás entre todos os animais domésticos e entre todos os animais selvagens; sobre o teu ventre andarás e pó comerás todos os dias da tua vida.",
    referencia: {
      livro: "Gênesis",
      capitulo: 3,
      versiculo: 14,
    },
    opcoes: {
      livroApenas: ["Gênesis", "Êxodo", "Levítico", "Hebreus"],
      completaExata: [
        { livro: "Gênesis", capitulo: 3, versiculo: 14 },
        { livro: "Êxodo", capitulo: 20, versiculo: 1 },
        { livro: "Gênesis", capitulo: 19, versiculo: 18 },
        { livro: "Hebreus", capitulo: 6, versiculo: 13 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 40,
    versiculo: "E o Senhor Deus fez ao homem e à mulher túnicas de peles e os vestiu.",
    referencia: {
      livro: "Gênesis",
      capitulo: 3,
      versiculo: 21,
    },
    opcoes: {
      livroApenas: ["Gênesis", "Êxodo", "Levítico", "Hebreus"],
      completaExata: [
        { livro: "Gênesis", capitulo: 3, versiculo: 21 },
        { livro: "Êxodo", capitulo: 20, versiculo: 1 },
        { livro: "Gênesis", capitulo: 19, versiculo: 18 },
        { livro: "Hebreus", capitulo: 6, versiculo: 13 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 41,
    versiculo: "E o Senhor Deus ordenou ao homem, dizendo: De toda árvore do jardim comerás livremente;",
    referencia: {
      livro: "Gênesis",
      capitulo: 2,
      versiculo: 16,
    },
    opcoes: {
      livroApenas: ["Gênesis", "Êxodo", "Levítico", "Hebreus"],
      completaExata: [
        { livro: "Gênesis", capitulo: 2, versiculo: 16 },
        { livro: "Gênesis", capitulo: 20, versiculo: 1 },
        { livro: "Levítico", capitulo: 19, versiculo: 18 },
        { livro: "Hebreus", capitulo: 6, versiculo: 13 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 42,
    versiculo: "E o Senhor Deus formou o homem do pó da terra e soprou em suas narinas o fôlego de vida, e o homem se tornou um ser vivente.",
    referencia: {
      livro: "Gênesis",
      capitulo: 2,
      versiculo: 7,
    },
    opcoes: {
      livroApenas: ["Gênesis", "Êxodo", "Levítico", "Hebreus"],
      completaExata: [
        { livro: "Gênesis", capitulo: 2, versiculo: 7 },
        { livro: "Gênesis", capitulo: 1, versiculo: 27 },
        { livro: "Levítico", capitulo: 19, versiculo: 18 },
        { livro: "Hebreus", capitulo: 6, versiculo: 13 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },
  
  {
    id: 43,
    versiculo: "E Jacó disse, quando os viu: Este é o exército de Deus. E chamou o nome daquele lugar Maanaim.",
    referencia: {
      livro: "Gênesis",
      capitulo: 32,
      versiculo: 2,
    },
    opcoes: {
      livroApenas: ["Gênesis", "Êxodo", "Levítico", "Deuteronômio"],
      completaExata: [
        { livro: "Gênesis", capitulo: 32, versiculo: 2 },
        { livro: "Levítico", capitulo: 18, versiculo: 12 },
        { livro: "Êxodo", capitulo: 6, versiculo: 18 },
        { livro: "Deuteronômio", capitulo: 6, versiculo: 13 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 44,
    versiculo: "E disse Deus a Moisés: Eu Sou o Que Sou. Disse mais: Assim dirás aos filhos de Israel: Eu Sou me enviou a vós.",
    referencia: {
      livro: "Êxodo",
      capitulo: 3,
      versiculo: 14,
    },
    opcoes: {
      livroApenas: ["Êxodo", "Gênesis", "I Coríntios", "Romanos"],
      completaExata: [
        { livro: "Êxodo", capitulo: 3, versiculo: 14 },
        { livro: "Gênesis", capitulo: 20, versiculo: 1 },
        { livro: "I Coríntios", capitulo: 16, versiculo: 22 },
        { livro: "Romanos", capitulo: 6, versiculo: 13 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 45,
    versiculo: "Vem agora, pois, e eu te enviarei a Faraó, para que tires o meu povo, os filhos de Israel, do Egito.",
    referencia: {
      livro: "Êxodo",
      capitulo: 3,
      versiculo: 10,
    },
    opcoes: {
      livroApenas: ["Êxodo", "Gênesis", "I Coríntios", "Romanos"],
      completaExata: [
        { livro: "Êxodo", capitulo: 3, versiculo: 10 },
        { livro: "Êxodo", capitulo: 36, versiculo: 11 },
        { livro: "Levítico", capitulo: 16, versiculo: 22 },
        { livro: "Romanos", capitulo: 6, versiculo: 13 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 46,
    versiculo: "E aconteceu que, descendo Moisés do monte Sinai (e Moisés trazia as duas tábuas do Testemunho em sua mão, quando desceu do monte), Moisés não sabia que a pele do seu rosto resplandecia, depois que o Senhor falara com ele.",
    referencia: {
      livro: "Êxodo",
      capitulo: 34,
      versiculo: 29,
    },
    opcoes: {
      livroApenas: ["Êxodo", "Gênesis", "Levítico", "Êxodo"],
      completaExata: [
        { livro: "Êxodo", capitulo: 34, versiculo: 29 },
        { livro: "Gênesis", capitulo: 32, versiculo: 30 },
        { livro: "Levítico", capitulo: 19, versiculo: 18 },
        { livro: "Êxodo", capitulo: 6, versiculo: 24 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 47,
    versiculo: "Vinho ou bebida forte tu e teus filhos contigo não bebereis, quando entrardes na tenda da congregação, para que não morrais; estatuto perpétuo será isso entre as vossas gerações,",
    referencia: {
      livro: "Levítico",
      capitulo: 10,
      versiculo: 9,
    },
    opcoes: {
      livroApenas: ["Levítico", "Êxodo", "Gênesis", "Provérbios"],
      completaExata: [
        { livro: "Levítico", capitulo: 10, versiculo: 9 },
        { livro: "Êxodo", capitulo: 20, versiculo: 1 },
        { livro: "Gênesis", capitulo: 9, versiculo: 21 },
        { livro: "Provérbios", capitulo: 6, versiculo: 3 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 48,
    versiculo: "Fala aos filhos de Israel e dize-lhes: As solenidades do Senhor, que convocareis, serão santas convocações; estas são as minhas solenidades.",
    referencia: {
      livro: "Levítico",
      capitulo: 23,
      versiculo: 2,
    },
    opcoes: {
      livroApenas: ["Levítico", "Êxodo", "II Coríntios", "Hebreus"],
      completaExata: [
        { livro: "Levítico", capitulo: 23, versiculo: 2 },
        { livro: "Êxodo", capitulo: 12, versiculo: 14 },
        { livro: "II Coríntios", capitulo: 6, versiculo: 10 },
        { livro: "Hebreus", capitulo: 2, versiculo: 10 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 49,
    versiculo: "Toma os levitas em lugar de todo primogênito entre os filhos de Israel e os animais dos levitas em lugar dos seus animais; porquanto os levitas serão meus. Eu sou o Senhor.",
    referencia: {
      livro: "Números",
      capitulo: 3,
      versiculo: 45,
    },
    opcoes: {
      livroApenas: ["Números", "Êxodo", "Levítico", "Deuteronômio"],
      completaExata: [
        { livro: "Números", capitulo: 3, versiculo: 45 },
        { livro: "Êxodo", capitulo: 30, versiculo: 13 },
        { livro: "Levítico", capitulo: 27, versiculo: 32 },
        { livro: "Deuteronômio", capitulo: 15, versiculo: 19 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 50,
    versiculo: "O Senhor te abençoe e te guarde; o Senhor faça resplandecer o seu rosto sobre ti e tenha misericórdia de ti; o Senhor sobre ti levante o seu rosto e te dê a paz.",
    referencia: {
      livro: "Números",
      capitulo: 6,
      versiculo: 24-26,
    },
    opcoes: {
      livroApenas: ["Números", "Deuteronômio", "Salmos", "Provérbios"],
      completaExata: [
        { livro: "Números", capitulo: 6, versiculo: 24-26 },
        { livro: "Deuteronômio", capitulo: 28, versiculo: 12-14 },
        { livro: "Salmos", capitulo: 23, versiculo: 4-6 },
        { livro: "Provérbios", capitulo: 3, versiculo: 5-6 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 51,
    versiculo: "Então, o Senhor abriu a boca da jumenta, a qual disse a Balaão: Que te fiz eu, que me espancaste estas três vezes?",
    referencia: {
      livro: "Números",
      capitulo: 22,
      versiculo: 28,
    },
    opcoes: {
      livroApenas: ["Números", "Gênesis", "Êxodo", "Levítico"],
      completaExata: [
        { livro: "Números", capitulo: 22, versiculo: 28 },
        { livro: "Gênesis", capitulo: 37, versiculo: 24 },
        { livro: "Êxodo", capitulo: 2, versiculo: 3 },
        { livro: "Levítico", capitulo: 19, versiculo: 18 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 52,
    versiculo: "Quando um homem fizer voto ao Senhor ou fizer juramento, ligando a sua alma com obrigação, não violará a sua palavra; segundo tudo o que saiu da sua boca, fará.",
    referencia: {
      livro: "Números",
      capitulo: 30,
      versiculo: 2,
    },
    opcoes: {
      livroApenas: ["Números", "Deuteronômio", "Levítico", "Êxodo"],
      completaExata: [
        { livro: "Números", capitulo: 30, versiculo: 2 },
        { livro: "Deuteronômio", capitulo: 23, versiculo: 21 },
        { livro: "Levítico", capitulo: 19, versiculo: 18 },
        { livro: "Êxodo", capitulo: 20, versiculo: 7 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 53,
    versiculo: "Também teve sete filhos e três filhas. E chamou o nome da primeira, Jemima, e o nome da outra, Quezia, e o nome da terceira, Quéren-Hapuque.",
    referencia: {
      livro: "Jó",
      capitulo: 42,
      versiculo: 13-14,
    },
    opcoes: {
      livroApenas: ["Jó", "Gênesis", "Números", "Levítico"],
      completaExata: [
        { livro: "Jó", capitulo: 42, versiculo: 13-14 },
        { livro: "Gênesis", capitulo: 45, versiculo: 9-10 },
        { livro: "Números", capitulo: 31, versiculo: 10-11 },
        { livro: "Levítico", capitulo: 7, versiculo: 2-3 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

  {
    id: 54,
    versiculo: "E a paz de Deus, que excede todo o entendimento, guardará os vossos corações e os vossos sentimentos em Cristo Jesus.",
    referencia: {
      livro: "Filipenses",
      capitulo: 4,
      versiculo: 7,
    },
    opcoes: {
      livroApenas: ["Filipenses", "Romanos", "Efésios", "Colossenses"],
      completaExata: [
        { livro: "Filipenses", capitulo: 4, versiculo: 7 },
        { livro: "Romanos", capitulo: 8, versiculo: 28 },
        { livro: "Efésios", capitulo: 2, versiculo: 8 },
        { livro: "Colossenses", capitulo: 3, versiculo: 16 },
      ],
      respostasCorretas: {
        livroApenas: 0,
        completaExata: 0,
      },
    },
  },

  {
    id: 55,
    versiculo: "porque o Reino de Deus não é comida nem bebida, mas justiça, e paz, e alegria no Espírito Santo.",
    referencia: {
      livro: "Romanos",
      capitulo: 14,
      versiculo: 17,
    },
    opcoes: {
      livroApenas: ["Romanos", "Gálatas", "Efésios", "Colossenses"],
      completaExata: [
        { livro: "Romanos", capitulo: 14, versiculo: 17 },
        { livro: "Gálatas", capitulo: 5, versiculo: 22 },
        { livro: "Efésios", capitulo: 5, versiculo: 9 },
        { livro: "Colossenses", capitulo: 3, versiculo: 16 },
      ],
    },
    respostasCorretas: {
      livroApenas: 0,
      completaExata: 0,
    },
  },

];