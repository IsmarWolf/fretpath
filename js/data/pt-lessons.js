/* Tradução para o português do Brasil do currículo (níveis, lições, método).
 * Só textos: ids, cores, acordes e escalas vêm do arquivo em inglês (lessons.js).
 * As listas steps, checks e practice precisam ter o mesmo tamanho das listas em inglês.
 */
(function (root) {
  var FP = (root.FP = root.FP || {});
  FP.pt = FP.pt || {};
  var L = (FP.pt.lessons = FP.pt.lessons || {});

  FP.pt.levels = {
    0: {
      name: 'Primeiro Dia',
      span: 'Seu primeiro dia',
      tagline: 'Afine o violão, ponha ele no colo e pare de se preocupar em fazer errado.',
      milestone: 'Você consegue afinar, segurar o violão e ler um diagrama de acorde e uma linha de tablatura.'
    },
    1: {
      name: 'Fundamentos',
      span: 'Semanas 1 a 6',
      tagline: 'Oito acordes abertos, batida firme e suas primeiras músicas de verdade.',
      milestone: 'Tocar 8 acordes abertos (A, C, D, E, G, Am, Dm, Em) e trocar entre quaisquer dois no tempo de uma batida lenta.'
    },
    2: {
      name: 'Iniciante Avançado',
      span: 'Meses 2 a 5',
      tagline: 'Acorde de F, power chords, blues, sua primeira escala e seu primeiro solo.',
      milestone: 'Tocar um blues de 12 compassos com shuffle, uma música com F e um solo curto na pentatônica.'
    },
    3: {
      name: 'Intermediário I',
      span: 'Meses 5 a 10',
      tagline: 'Pestana em qualquer lugar, dedilhado, bends e o braço inteiro na pentatônica.',
      milestone: 'Tocar qualquer acorde maior ou menor com pestana, dedilhar uma música inteira e solar nos cinco desenhos da pentatônica.'
    },
    4: {
      name: 'Intermediário II',
      span: 'Meses 10 a 18',
      tagline: 'Entenda o braço: CAGED, tríades, acordes com sétima, modos e frases de verdade.',
      milestone: 'Achar qualquer acorde de cinco jeitos com o CAGED, acompanhar um jazz-blues com acordes de sétima e improvisar usando as notas do acorde.'
    },
    5: {
      name: 'Avançado',
      span: '18 meses em diante',
      tagline: 'Velocidade, harmonia estendida e a sua própria voz. Essa fase nunca acaba de verdade.',
      milestone: 'Tirar um solo de ouvido, tocar uma peça no andamento original com técnica limpa e compor algo que tenha a sua cara.'
    }
  };

  /* ── Nível 0 ─────────────────────────────────────────── */
  L['0-1'] = {
    title: 'Afine o seu violão',
    summary: 'Um violão desafinado faz até o jeito certo de tocar soar errado. Resolva isso primeiro, sempre.',
    body: 'A afinação padrão, da corda mais grossa para a mais fina, é **E A D G B E** (Mi Lá Ré Sol Si Mi). Para decorar: *Mi Lá Ré Sol Si Mi*, falado em voz alta umas vezes, já gruda. A corda mais grossa se chama 6ª corda, e a mais fina, 1ª. Os músicos contam a partir da corda fina, o que parece ao contrário por mais ou menos uma semana.\n\nUse um afinador de clipe ou um app de afinador gratuito. Toque uma corda, olhe o ponteiro e gire a tarraxa daquela corda devagar. Se a nota estiver baixa (bemol), aperte. Se estiver alta (sustenido), afrouxe até um pouco abaixo da nota e depois suba até ela, porque a corda segura melhor a afinação quando você afina subindo.\n\nAfine no começo de todo treino. Cordas novas esticam e desafinam nos primeiros dias, então conte com afinar várias vezes no início.',
    goal: 'Afinar as seis cordas em menos de dois minutos, sem ajuda.',
    steps: [
      'Prenda um afinador na mão do violão ou abra um app de afinador.',
      'Afine a 6ª corda em E (Mi), depois a 5ª em A (Lá), a 4ª em D (Ré), a 3ª em G (Sol), a 2ª em B (Si) e a 1ª em E (Mi).',
      'Toque as seis cordas soltas. Dê mais uma volta, porque afinar uma corda mexe um pouco nas outras.'
    ],
    checks: [
      'Sei o nome das cordas E A D G B E',
      'Consigo afinar as seis cordas com um afinador',
      'Afino antes de todo treino'
    ],
    practice: [
      'Afinar as seis cordas',
      'Tocar cada corda solta dizendo o nome dela'
    ]
  };

  L['0-2'] = {
    title: 'Segure o violão e a palheta',
    summary: 'Uma postura relaxada é a diferença entre treinar 20 minutos e desistir depois de 5.',
    body: 'Sente numa cadeira sem braços. Apoie a cintura do violão na perna direita (na esquerda, se você for canhoto), com o corpo do violão encostado na barriga e o braço apontando um pouco para cima. O antebraço da mão que faz a batida descansa na borda de cima do corpo, e dali a mão balança por cima da boca do violão.\n\nA mão que aperta as cordas: polegar atrás do braço, mais ou menos atrás do dedo médio, dedos curvados para apertar com a pontinha. Aperte logo atrás do traste de metal, nem em cima dele nem no meio da casa. Ali é onde precisa de menos força e onde menos trasteja.\n\nA palheta: deite ela na lateral da primeira falange do indicador e aperte o polegar por cima. Só alguns milímetros devem ficar de fora. Segure com a força exata para não deixar cair. Uma palheta média (perto de 0,6 a 0,7 mm) é uma boa primeira escolha. Se preferir, dá para fazer a batida com a lateral do polegar ou com as unhas.\n\n**Dor nos dedos é normal** nas primeiras duas ou três semanas, enquanto o calo se forma. Treine em blocos curtos várias vezes ao dia em vez de um treino longo, e pare se sentir dor aguda em vez de só um incômodo.',
    goal: 'Tirar uma nota limpa em qualquer corda com qualquer dedo, sem trastejar.',
    steps: [
      'Sente, apoie o violão na perna e deixe o braço da batida descansar por cima.',
      'Aperte uma corda logo atrás de um traste com a ponta do dedo e toque. Chegue mais perto ou mais longe do traste até soar limpo.',
      'Segure a palheta e toque as cordas soltas devagar, para baixo, oito vezes.'
    ],
    checks: [
      'Minha postura está relaxada, ombros baixos',
      'Aperto logo atrás do traste com a ponta dos dedos',
      'Consigo segurar a palheta sem deixar cair enquanto toco'
    ],
    practice: [
      'Notas limpas, cada dedo, cada corda',
      'Batidas lentas para baixo nas cordas soltas'
    ]
  };

  L['0-3'] = {
    title: 'Leia diagramas de acorde e tablatura',
    summary: 'Duas imagens que abrem quase todo material gratuito de violão da internet.',
    body: 'Um **diagrama de acorde** é um desenho do braço do violão em pé. As linhas verticais são as cordas, com o Mi grave à esquerda. As linhas horizontais são os trastes, e a linha grossa no topo é a pestana do violão (o rastilho onde as cordas apoiam). As bolinhas mostram onde vão os dedos, e os números dizem qual dedo (1 indicador, 2 médio, 3 anelar, 4 mindinho). Um **o** em cima de uma corda quer dizer que ela soa solta, e um **x** quer dizer que ela não deve ser tocada.\n\nA **tablatura** (tab) mostra seis linhas horizontais, uma por corda, com a corda mais fina, o Mi agudo, **em cima** (o contrário de como você vê o violão no colo). Os números são as casas. Um 0 é corda solta. Leia da esquerda para a direita; números empilhados na vertical são tocados juntos.\n\nA tablatura diz onde, não quando. Sempre ouça a gravação para pegar o ritmo.',
    goal: 'Ler qualquer diagrama de acorde e qualquer linha de tablatura sem ajuda.',
    steps: [
      'Abra a aba Acordes deste app e procure Ré maior. Diga o nome de cada corda e qual dedo vai onde.',
      'Procure qualquer tablatura na internet e toque os primeiros números devagar, corda por corda.'
    ],
    checks: [
      'Consigo ler um diagrama de acorde, incluindo x e o',
      'Sei que a linha de cima da tablatura é a corda Mi aguda, a mais fina'
    ],
    practice: [
      'Ler e tocar três diagramas da página de Acordes'
    ]
  };

  /* ── Nível 1 ─────────────────────────────────────────── */
  L['1-1'] = {
    title: 'Toque D e A e troque entre eles',
    summary: 'Seus dois primeiros acordes e o exercício mais útil de todo o violão para iniciantes.',
    body: 'Aprenda primeiro o **D** (Ré): ele usa só quatro cordas, então a batida começa na corda Ré solta. Depois o **A** (Lá): três dedos apertadinhos lado a lado na 2ª casa, com a batida começando na corda Lá solta.\n\nA parte difícil do violão no começo não é saber acordes, é **trocar** entre eles no tempo. Por isso você vai treinar as trocas direto com as **Trocas de Um Minuto**: ponha um cronômetro de 60 segundos, troque entre dois acordes o máximo de vezes que conseguir, conte cada chegada como uma troca e anote o número. É curto, dá para medir e o número sobe a cada poucos dias, o que ajuda muito na motivação.\n\nMova todos os dedos juntos, como um desenho só, em vez de pôr um dedo de cada vez. Olhe para o acorde de destino antes de mexer a mão.\n\nNa batida, comece com quatro batidas lentas para baixo por compasso. Mantenha a mão indo e vindo como um pêndulo, mesmo quando errar as cordas.',
    goal: 'Chegar a 30 trocas por minuto entre D e A, com todas as cordas soando.',
    steps: [
      'Monte o D, toque e confira se cada corda soa. Arrume as que trastejarem.',
      'Monte o A e faça o mesmo.',
      'Faça Trocas de Um Minuto de D para A e anote o resultado na página Treino.',
      'Toque D por quatro tempos e A por quatro tempos, em roda, num andamento lento.'
    ],
    checks: [
      'D soa limpo',
      'A soa limpo',
      'Anotei pelo menos três sessões de Trocas de Um Minuto',
      'Consigo manter quatro batidas para baixo por acorde sem parar'
    ],
    practice: [
      'Afinar e soltar as mãos',
      'Trocas de Um Minuto D ↔ A (2x)',
      'Quatro batidas para baixo por acorde, D e depois A',
      'Tocar uma música de dois acordes da página Músicas'
    ]
  };

  L['1-2'] = {
    title: 'Some o E, bata o pé, toque um riff',
    summary: 'Três acordes bastam para centenas de músicas. Um riff dá trabalho para a mão da palheta.',
    body: 'O **E maior** (Mi) usa as seis cordas. Com D, A e E você tem os três acordes de uma família inteira de músicas de rock, blues e folk.\n\n**Dedos de apoio**: quando dois acordes têm um dedo no mesmo lugar, deixe esse dedo encostado na corda enquanto os outros se mexem. Ele funciona como um pivô e deixa a troca mais rápida.\n\n**Bata o pé** em cada tempo. Seu pé é o seu metrônomo interno: se o pé para quando chega a troca de acorde, você sabe exatamente o que precisa treinar. Faça uma batida para baixo a cada batida do pé.\n\nTente um riff de notas soltas nas cordas graves (Seven Nation Army é um primeiro riff clássico, tocado numa corda só). Tocar notas uma a uma treina a precisão da mão da batida.',
    goal: '30 trocas por minuto nos três pares e uma música de três acordes tocada com o pé marcando o tempo.',
    steps: [
      'Aprenda o E. Confira se soa.',
      'Trocas de Um Minuto: D ↔ E e A ↔ E. Anote as duas.',
      'Toque um ciclo lento de D, A, E batendo o pé em cada tempo.',
      'Aprenda um riff de notas soltas da página Músicas.'
    ],
    checks: [
      'E soa limpo',
      'Meu pé continua marcando o tempo nas trocas de acorde',
      'Consigo tocar um riff de notas soltas'
    ],
    practice: [
      'Afinar',
      'Trocas de Um Minuto A ↔ E',
      'Trocas de Um Minuto D ↔ E',
      'Ciclo D-A-E, batendo o pé, batidas para baixo',
      'Música ou riff de três acordes'
    ]
  };

  L['1-3'] = {
    title: 'Acordes menores Em e Am, e batidas para cima',
    summary: 'Acordes menores trazem a cor triste e densa. As batidas para cima trazem o balanço.',
    body: 'Um **acorde menor** difere do maior por uma nota (a 3ª desce uma casa). Em e Am estão entre os desenhos mais fáceis do violão. Repare que o Am é o desenho do E passado uma corda para baixo: mesmos dedos, mesmo formato.\n\n**Batidas para cima**: mantenha a mão descendo e subindo o tempo todo, como um pêndulo. Para baixo no tempo (o número) e para cima no "e" entre os tempos. Conte em voz alta: "1 e 2 e 3 e 4 e". Você cria levadas **errando de propósito** as cordas em alguns movimentos, nunca parando a mão.\n\nA levada **B B C B B C** parece natural, mas comece com algo mais simples: **B, B C, B, B C** (para baixo no 1, baixo e cima no 2, e assim por diante). Aqui B é para baixo e C é para cima.\n\nO **capotraste** prende as cordas numa casa e sobe todos os acordes. Ele deixa você tocar no tom do cantor com os desenhos que já conhece.',
    goal: 'Manter a mão sempre em movimento trocando entre Em e Am num andamento lento.',
    steps: [
      'Aprenda Em e Am. Trocas de Um Minuto Em ↔ Am e E ↔ Am.',
      'Conte "1 e 2 e 3 e 4 e" em voz alta, batendo para baixo nos números e para cima no "e".',
      'Toque a levada B, BC, B, BC num ciclo de Em para Am.'
    ],
    checks: [
      'Em e Am soam limpos',
      'Consigo contar em voz alta enquanto toco',
      'Minha mão da batida nunca para, nem quando erro as cordas de propósito'
    ],
    practice: [
      'Afinar',
      'Trocas de Um Minuto Em ↔ Am',
      'Trocas de Um Minuto A ↔ Am (antigo + novo)',
      'Batida em pêndulo, contando em voz alta',
      'Uma música com Em ou Am'
    ]
  };

  L['1-4'] = {
    title: 'Dm, o metrônomo e a levada mais comum',
    summary: 'O metrônomo diz a verdade sobre o seu tempo. Essa levada cobre um número enorme de músicas.',
    body: 'O **Dm** (Ré menor) é um desenho pequeno de quatro cordas, com o indicador na 1ª casa da corda Mi aguda.\n\n**Use metrônomo** (tem um na página Treino). Comece devagar o bastante para tocar perfeito. O metrônomo revela aquela pausinha antes das trocas de acorde que você não percebe sozinho. Velocidade é consequência da precisão, não um objetivo em si.\n\nA levada mais comum no pop, no rock e no folk: **B, B C, C B C**, contada "1, 2 e, e 4 e". A batida que falta no tempo 3 é o que dá o balanço. Mantenha o pêndulo e só erre as cordas no tempo 3.\n\nEsta lição também traz a **leitura de tablatura na prática**: tire uma melodia ou riff simples a partir da tab.',
    goal: 'Tocar B, BC, CBC no tempo do metrônomo a 70 bpm, passando por uma troca de acorde.',
    steps: [
      'Aprenda o Dm. Trocas de Um Minuto Dm ↔ Am e Dm ↔ Em.',
      'Ponha o metrônomo em 60. Toque a levada num acorde só até ficar automática.',
      'Toque a levada sobre Am, Dm, Em, Am, dois compassos cada.'
    ],
    checks: [
      'Dm soa limpo',
      'Consigo tocar a levada num acorde sem pensar',
      'Usei o metrônomo em pelo menos três treinos'
    ],
    practice: [
      'Afinar',
      'Trocas de Um Minuto Dm ↔ Am',
      'Trocas de Um Minuto D ↔ Dm',
      'B BC CBC com metrônomo, devagar',
      'Uma música com acorde menor'
    ]
  };

  L['1-5'] = {
    title: 'C maior e como evoluir qualquer levada',
    summary: 'O C abre um repertório enorme. Aprenda a montar levadas em vez de decorar.',
    body: 'O **C** (Dó) pede uma abertura de três casas. Deixe o punho descer um pouco e mantenha o anelar arqueado para a corda Sol solta soar.\n\nPara aprender **qualquer levada**: primeiro toque só as batidas para baixo dela num acorde, depois acrescente as de cima, depois a troca de acorde. Se desmontar, volte um passo. Funciona porque você muda uma coisa por vez.\n\nPara **evoluir** uma levada, treine nesta ordem: (1) num acorde só, sem metrônomo, (2) com metrônomo devagar, (3) com trocas, (4) com a música. A maioria dos iniciantes pula direto para a etapa 4 e trava.',
    goal: '35 trocas por minuto em C ↔ Am e uma música inteira com C, do começo ao fim.',
    steps: [
      'Aprenda o C. Trocas de Um Minuto C ↔ Am e C ↔ D.',
      'Pegue a levada da lição anterior e passe pelas quatro etapas sobre C, Am, Dm, Em.',
      'Aprenda uma música inteira que use C.'
    ],
    checks: [
      'C soa limpo, incluindo a corda Sol solta',
      'Consigo aprender uma levada nova usando as quatro etapas',
      'Consigo tocar uma música inteira com C'
    ],
    practice: [
      'Afinar',
      'Trocas de Um Minuto C ↔ Am',
      'Trocas de Um Minuto C ↔ D',
      'Etapas para evoluir a levada',
      'Música com C'
    ]
  };

  L['1-6'] = {
    title: 'G maior, palhetada alternada e compasso 6/8',
    summary: 'O G completa os acordes básicos. A palhetada alternada é a base de todo solo.',
    body: 'O **G** (Sol) usa as seis cordas. Use os dedos 2, 1 e 3 (e não 3, 2, 4). Isso deixa o mindinho livre para variações depois e facilita a troca para o C.\n\n**Palhetada alternada**: palhete para baixo, para cima, para baixo, para cima nas notas soltas. Mantenha o movimento pequeno, saindo do punho. Treine primeiro nas cordas soltas e depois em riffs simples.\n\n**O compasso 6/8** soa como dois tempos grandes, cada um dividido em três: "1 2 3 4 5 6". Uma boa levada é **B, B C, B, B C** contada 1, 2 3, 4, 5 6. Muitas baladas e músicas folk usam esse compasso.\n\nAproveite e aprenda o **nome das notas das cordas soltas**. Isso facilita a tablatura e a teoria mais para frente.\n\nSe você **para entre as trocas de acorde**, tente sair do acorde antigo um pouco antes: faça a última batida para cima nas cordas soltas enquanto os dedos se mexem. Quem ouve nunca percebe, e o seu ritmo nunca quebra.',
    goal: '35 trocas por minuto em G ↔ C e uma música com G, C e D sem quebrar o ritmo.',
    steps: [
      'Aprenda o G. Trocas de Um Minuto G ↔ C e G ↔ D.',
      'Faça palhetada alternada 8 vezes em cada corda solta com o metrônomo.',
      'Toque uma levada em 6/8 sobre G, Em, C, D.'
    ],
    checks: [
      'G soa limpo',
      'Faço palhetada alternada, baixo e cima, nas notas soltas',
      'Consigo tocar em 6/8',
      'Saio dos acordes um pouco antes em vez de parar'
    ],
    practice: [
      'Palhetada alternada nas cordas soltas',
      'Trocas de Um Minuto G ↔ C',
      'Trocas de Um Minuto G ↔ D',
      'Levada 6/8 em G Em C D',
      'Música com G, C e D'
    ]
  };

  L['1-7'] = {
    title: 'Os oito acordes: consolidar, decorar, ouvir',
    summary: 'Transforme oito acordes em música: trocas suaves, dinâmica, músicas de cor e ouvido treinado.',
    body: 'Agora você sabe os **oito acordes abertos essenciais**: A, C, D, E, G, Am, Dm, Em. Esta lição é sobre fazer eles soarem bem juntos.\n\n**Misture o treino a partir de agora.** Em vez de martelar um par por dez minutos, troque de par a cada um ou dois minutos. Pesquisas sobre prática intercalada (veja a página Método) mostram que isso parece mais difícil, mas fixa melhor.\n\n**Dinâmica**: toque uma estrofe baixinho e um refrão forte. É o jeito mais barato de soar mais musical.\n\n**Decore músicas.** Tocar sem a cifra libera os olhos e os ouvidos para escutar. Aprenda uma música parte por parte e depois toque com a cifra fechada.\n\n**O treino de ouvido começa agora**: cantarole a tônica do acorde que você está tocando. Tente diferenciar maior de menor de ouvido. Um minuto por dia basta.',
    goal: 'Trocar entre quaisquer dois dos oito acordes a 80 bpm e tocar duas músicas de cor.',
    steps: [
      'Faça uma lista embaralhada de pares de acordes e treine um minuto cada.',
      'Toque uma música com a estrofe baixinha e o refrão forte.',
      'Decore uma música inteira e toque sem nada na sua frente.'
    ],
    checks: [
      'Consigo tocar os oito acordes de cor',
      'Consigo tocar duas músicas sem olhar a cifra',
      'Consigo ouvir a diferença entre maior e menor',
      'Meu treino alterna os pares de acordes'
    ],
    practice: [
      'Afinar',
      'Trocas de Um Minuto misturadas (alternando pares)',
      'Dinâmica: estrofe baixinha, refrão forte',
      'Tocar uma música de cor',
      'Ouvido: cantarolar a tônica, maior ou menor?'
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);

(function (root) {
  var L = root.FP.pt.lessons;

  /* ── Nível 2 ─────────────────────────────────────────── */
  L['2-1'] = {
    title: 'Acordes de cor e sua primeira escala',
    summary: 'Pequenas mudanças de dedo que deixam seus acordes com som de disco, e a pentatônica de Mi menor.',
    body: 'Troque um único dedo e um acorde comum ganha som de disco: **G (pegada de rock), Cadd9, Em7, Dsus2, Dsus4, Asus2, Asus4**. Repare que G, Cadd9, Em7 e Dsus4 têm os dedos 3 e 4 no mesmo lugar nas duas cordas de cima. Deixar esses dedos parados deixa as trocas quase sem esforço.\n\nA **pentatônica de Mi menor** é a primeira escala que quase todo método de violão ensina, porque tem cinco notas, todas na posição aberta, e soa bem sobre quase tudo em Mi menor ou Sol maior. Toque subindo e descendo com palhetada alternada, devagar, falando as casas em voz alta.\n\n**Abafamento**: encoste de leve a lateral dos dedos da mão esquerda nas cordas que você não está tocando. Tocar limpo depende tanto das notas que você cala quanto das que você toca.',
    goal: 'Tocar o ciclo G-Cadd9-Em7-Dsus4 sem engasgar e a pentatônica de Mi menor a 80 bpm em colcheias.',
    steps: [
      'Aprenda G (de rock), Cadd9, Em7 e Dsus4. Toque em ciclo deixando os dedos 3 e 4 parados.',
      'Toque a pentatônica de Mi menor subindo e descendo, 8 vezes, a 60 bpm.',
      'Improvise: toque notas da pentatônica em qualquer ordem sobre um Mi grave contínuo.'
    ],
    checks: [
      'Sei os sete acordes de cor',
      'Consigo tocar a pentatônica de Mi menor subindo e descendo de cor',
      'Consigo abafar as cordas que não estou tocando'
    ],
    practice: [
      'Pentatônica de Mi menor subindo e descendo',
      'Trocas de Um Minuto G de rock ↔ Cadd9',
      'Ciclo de acordes de cor com dedos de apoio',
      'Música com acordes de cor',
      'Improviso livre sobre Em'
    ]
  };

  L['2-2'] = {
    title: 'Vença o acorde de F',
    summary: 'O famoso muro. Suba em três degraus em vez de bater de frente.',
    body: 'O F (Fá) é o acorde que faz muita gente desistir, então não comece pela pestana inteira. Suba em degraus:\n\n- **Fmaj7**: quatro cordas, sem pestana. Funciona em muitas músicas onde aparece o F.\n- **F pequeno**: o indicador deita só sobre as duas cordas de cima.\n- **F com pestana inteira** vem no Nível 3, quando a mão estiver mais forte.\n\nNa pestana pequena, gire o indicador um pouco para o lado mais ossudo, deixe ele perto do traste e puxe de leve com o braço em vez de apertar forte com o polegar. Posição importa mais que força.\n\nNesta lição aprenda também a **batida em semicolcheias**: conte "1 e e a 2 e e a" (ou "1 i e a"), com a mão indo duas vezes mais rápido que antes e o toque bem leve.\n\nEntenda os **acordes de um tom**: no tom de Dó, os acordes são C, Dm, Em, F, G e Am. É por isso que C, F, G e Am aparecem juntos em tantas músicas.',
    goal: '25 trocas por minuto em C ↔ F (pestana pequena), com as quatro cordas limpas.',
    steps: [
      'Aprenda o Fmaj7. Trocas de Um Minuto C ↔ Fmaj7.',
      'Aprenda o F pequeno. Aperte, toque, confira cada corda, solte. Repita 10 vezes.',
      'Toque C, G, Am, F em ciclo, um compasso cada.'
    ],
    checks: [
      'Consigo tocar o Fmaj7',
      'Consigo tocar o F pequeno sem trastejar',
      'Consigo tocar C G Am F no tempo',
      'Sei quais acordes pertencem ao tom de Dó'
    ],
    practice: [
      'Aquecimento de mindinho e abertura',
      'Trocas de Um Minuto C ↔ F',
      'Batida em semicolcheias num acorde só',
      'Música com C-G-Am-F'
    ]
  };

  L['2-3'] = {
    title: 'Ligados e a escala maior',
    summary: 'Notas tiradas pela mão esquerda: o começo de um solo fluido.',
    body: 'O **hammer-on** (ligado ascendente) faz uma nota soar batendo o dedo com firmeza na corda, sem palhetar. O **pull-off** (ligado descendente) faz o contrário: puxe o dedo da corda para o lado para a nota de baixo soar. Juntos, eles são chamados de ligados, e deixam o som mais fluido e rápido, palhetando menos.\n\nAprenda a **escala de Dó maior na posição aberta** com palhetada alternada. É a escala do "dó ré mi" que todo mundo conhece e o ponto de referência de quase toda a teoria musical.\n\n**Toque sem olhar.** Olhe para a mão esquerda só quando precisar. Dê uma olhada no destino e depois confie na mão. O A com mini pestana (um dedo deitado sobre três cordas) é um bom acorde para treinar isso.\n\n**Batida antecipada**: troque de acorde no "e" antes do tempo em vez de no tempo. A levada parece se inclinar para frente, e isso está por todo o pop.',
    goal: 'Tocar a escala de Dó maior a 80 bpm em colcheias, com ligados limpos em todas as cordas.',
    steps: [
      'Faça hammer-on da corda solta para a 2ª casa em cada corda e depois pull-off de volta para a solta.',
      'Toque a escala de Dó maior subindo e descendo a 60 bpm, depois a 70.',
      'Toque um ciclo de dois acordes trocando no "e do 4" (antecipação).'
    ],
    checks: [
      'Meus hammer-ons soam tão forte quanto as notas palhetadas',
      'Consigo tocar a escala de Dó maior de cor',
      'Consigo fazer uma antecipação numa levada',
      'Consigo trocar para o A (mini pestana) sem olhar'
    ],
    practice: [
      'Exercício de hammer-on e pull-off',
      'Escala de Dó maior com metrônomo',
      'Batida antecipada num ciclo de dois acordes',
      'Música ou riff com hammer-ons'
    ]
  };

  L['2-4'] = {
    title: 'Dedilhado básico e tocar de ouvido',
    summary: 'Dedos no lugar da palheta e tirar músicas sem a internet.',
    body: '**Dedilhado**: o polegar (p) toca as cordas 6, 5 e 4, o indicador (i) a corda Sol, o médio (m) a corda Si e o anelar (a) o Mi agudo. Comece com um padrão simples num acorde parado: **p i m a** (polegar e depois os três dedos em ordem). Não apoie nada, deixe a mão relaxada e o polegar um pouco à frente dos dedos.\n\n**Tocar de ouvido**: escolha uma melodia simples que você conhece bem (Parabéns pra Você é a clássica) e ache ela primeiro numa corda só. Depois ache o baixo de cada acorde de uma música que você gosta, deslizando pela corda Mi ou Lá grave até bater. No começo é lento, mas fica rápido logo.\n\n**Acordes suspensos** (Dsus2, Dsus4, Asus2, Asus4) são ótimos para enfeitar: toque D, passe rapidinho para Dsus4 e volte para D. Escute a tensão e o alívio.\n\n**Componha algo.** Pegue quatro acordes do tom de Dó, escolha uma levada e invente uma melodia. Não precisa ficar boa; serve para entender como as músicas são montadas.',
    goal: 'Dedilhar uma sequência de quatro acordes sem engasgar e tirar uma melodia simples de ouvido.',
    steps: [
      'Toque p-i-m-a em C, Am, F, G (um compasso cada) a 60 bpm.',
      'Ache Parabéns pra Você na corda Si, de ouvido.',
      'Enfeite um acorde de D com Dsus4 e Dsus2 numa levada.'
    ],
    checks: [
      'Meu polegar cuida das cordas 6 a 4 e os dedos das cordas 3 a 1',
      'Tirei uma melodia de ouvido',
      'Consigo enfeitar acordes com sus2 e sus4'
    ],
    practice: [
      'p-i-m-a nas cordas soltas',
      'Dedilhado em C Am F G',
      'Tirar uma melodia de ouvido',
      'Música dedilhada ou com acordes suspensos'
    ]
  };

  L['2-5'] = {
    title: 'Power chords e abafamento',
    summary: 'Duas ou três notas e muito barulho. A base da guitarra base no punk, no rock e no metal.',
    body: 'Um **power chord** é só a tônica e a 5ª (muitas vezes com a tônica dobrada uma oitava acima). Ele não é maior nem menor, e por isso funciona com distorção, onde acordes completos viram uma massa embolada.\n\nO desenho é **móvel**: tônica na 6ª corda (desenho do G5) ou na 5ª corda (desenho do C5), e a mesma pegada dá todos os power chords em qualquer lugar do braço. A nota debaixo do indicador dá o nome do acorde, então aprenda as notas das cordas Mi e Lá graves até a 5ª casa.\n\n**Abafamento com a palma (palm mute)**: encoste de leve a lateral da mão da palheta nas cordas, bem onde elas encontram o cavalete. Muito para frente e as notas morrem de vez; bem em cima do cavalete você tem aquele som seco e pesado clássico.\n\nSe você tem guitarra, experimente agora um pouco de **overdrive ou distorção**. O ganho não esconde nada: ele premia quem abafa bem.',
    goal: 'Tocar uma música de power chords com palhetadas para baixo abafadas e firmes a 100 bpm.',
    steps: [
      'Toque E5 e A5, depois os desenhos móveis do G5 e do C5.',
      'Deslize um power chord pela corda Mi grave, dizendo o nome de cada tônica.',
      'Palhete para baixo colcheias abafadas no E5 a 90 bpm e solte o abafamento no tempo 1 de cada compasso.'
    ],
    checks: [
      'Consigo tocar power chords na 6ª e na 5ª corda',
      'Sei as notas das cordas Mi e Lá graves até a 5ª casa',
      'Consigo abafar e soltar de propósito'
    ],
    practice: [
      'Palhetada para baixo abafada no E5',
      'Saltos de power chord, dizendo as tônicas',
      'Trocas de Um Minuto G5 ↔ C5',
      'Música de power chords'
    ]
  };

  L['2-6'] = {
    title: 'O blues de 12 compassos e seu primeiro solo',
    summary: 'A sequência de acordes mais importante da música moderna e a escala que combina com ela.',
    body: 'Os **acordes com sétima dominante** (A7, D7, E7, B7, G7, C7) têm um som de blues, sem resolver. Um **blues de 12 compassos** em Lá usa três deles: A7, D7 e E7, os acordes I, IV e V do tom.\n\nA forma clássica, um acorde por compasso:\n\n- A7 A7 A7 A7\n- D7 D7 A7 A7\n- E7 D7 A7 E7\n\nToque com **shuffle**: cada tempo dividido numa nota longa e numa curta, "LONGA-curta LONGA-curta". Quase todo blues e o rock and roll antigo são tocados em shuffle.\n\nDepois, o solo: o **desenho 1 da pentatônica de Lá menor**, na 5ª casa, é o mesmo desenho da pentatônica de Mi menor levado para cima no braço. Toque frases curtas, deixe espaços e repita ideias. Uma frase de três notas tocada com convicção vale mais que vinte notas jogadas.',
    goal: 'Tocar um blues de 12 compassos completo em Lá e em Mi com shuffle e improvisar um solo curto por cima.',
    steps: [
      'Aprenda A7, D7, E7 e depois B7, G7, C7.',
      'Toque o blues de 12 compassos em Lá com batida em shuffle a 80 bpm.',
      'Aprenda o desenho 1 da pentatônica de Lá menor. Toque sobre uma base de blues de 12 compassos.',
      'Invente uma frase de dois compassos e repita durante os 12 compassos inteiros.'
    ],
    checks: [
      'Consigo tocar os seis acordes com sétima dominante',
      'Sei a forma do blues de 12 compassos de cor',
      'Consigo tocar o desenho 1 da pentatônica de Lá menor',
      'Improvisei sobre uma base de blues'
    ],
    practice: [
      'Desenho 1 da pentatônica de Lá menor, subindo e descendo',
      'Trocas de Um Minuto E7 ↔ B7',
      'Blues de 12 compassos em shuffle em Lá',
      'Solo sobre uma base de blues',
      'Música de blues'
    ]
  };

  L['2-7'] = {
    title: 'Acordes com baixo invertido, tocar com outros e tocar em pé',
    summary: 'Linhas de baixo andando dentro dos acordes, tocar com outras pessoas e se preparar para um palco.',
    body: 'Um **acorde com baixo invertido** como **G/B** quer dizer "acorde de G com Si no baixo". Eles criam linhas de baixo que andam entre os acordes (G, G/B, C é um clássico). Normalmente é só um desenho conhecido com um dedo trocado nas cordas graves.\n\n**Abafar com o polegar**: passar o polegar por cima do braço para encostar na corda Mi grave abafa essa corda e libera um dedo. Muitos guitarristas de rock e blues vivem nessa posição.\n\n**Batida percussiva**: deixe a mão da batida estalar nas cordas nos tempos 2 e 4 para fazer um som de caixa. Essencial para quem toca violão sozinho.\n\n**Toque junto**: toque com bases e, se puder, com gente de verdade. Continue mesmo errando; a banda não para por sua causa.\n\n**Toque em pé** em parte de todo treino. Ajuste a correia para o violão ficar na mesma altura de quando você está sentado, senão tudo o que você aprendeu vai parecer diferente.\n\n**Grave a si mesmo** no celular. Você ouve muito mais na gravação do que enquanto toca.',
    goal: 'Gravar uma música inteira, em pé, sem parar.',
    steps: [
      'Toque G, G/B, C (passe o 2º dedo para a 2ª casa da corda Lá para fazer o G/B).',
      'Acrescente um estalo percussivo nos tempos 2 e 4 de uma levada.',
      'Toque uma música inteira em pé e grave.'
    ],
    checks: [
      'Entendo o que é um acorde com baixo invertido',
      'Consigo abafar o Mi grave com o polegar',
      'Treinei em pé',
      'Me gravei e ouvi depois'
    ],
    practice: [
      'Exercício de batida percussiva',
      'Baixos subindo com acordes invertidos',
      'Tocar com uma base, em pé',
      'Gravar uma música'
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);

(function (root) {
  var L = root.FP.pt.lessons;

  /* ── Nível 3 ─────────────────────────────────────────── */
  L['3-1'] = {
    title: 'Pestana inteira: desenhos de E e de A',
    summary: 'Quatro desenhos que dão todos os acordes maiores e menores em todos os tons.',
    body: 'Um **acorde com pestana** é um desenho de acorde aberto levado para cima no braço, com o indicador fazendo o papel de uma nova pestana do violão. Duas famílias cobrem quase tudo:\n\n- **Desenho de E** (tônica na 6ª corda): maior e menor. O F inteiro na 1ª casa, o G na 3ª, e assim por diante.\n- **Desenho de A** (tônica na 5ª corda): maior e menor. Bm na 2ª casa, Cm na 3ª.\n\nTécnica importa mais que força. Deixe o indicador reto e perto do traste, gire um pouco para o lado mais duro, mantenha o cotovelo perto do corpo e use o peso do braço para puxar para trás. Depois toque corda por corda e arrume a que estiver morta, normalmente mexendo a pestana só um pouquinho.\n\nGanhe resistência aos poucos: aperte para uma batida, solte, relaxe. Apertar por dez minutos seguidos só traz tensão e dor.',
    goal: '20 trocas por minuto entre dois acordes com pestana, com todas as cordas soando.',
    steps: [
      'Toque o F inteiro. Confira cada corda e ajuste até pelo menos cinco soarem.',
      'Leve o desenho para o G (3ª casa) e o A (5ª casa). Faça o mesmo com o desenho menor.',
      'Aprenda o desenho de A menor (Bm) e maior (B).',
      'Toque uma sequência só com pestanas: G, Em, C, D com pestana.'
    ],
    checks: [
      'F inteiro com todas as cordas soando',
      'Consigo achar qualquer acorde maior ou menor com pestana pela tônica',
      'Bm soa limpo',
      'Consigo tocar uma música inteira com pestanas'
    ],
    practice: [
      'Exercício de apertar e soltar a pestana',
      'Trocas de Um Minuto F ↔ Bm',
      'Trocas de Um Minuto G com pestana ↔ F#m',
      'Sequência só com pestanas',
      'Música com pestanas'
    ]
  };

  L['3-2'] = {
    title: 'Dedilhado Travis',
    summary: 'O polegar mantém um baixo firme enquanto os dedos tocam a melodia. O som do dedilhado folk e country.',
    body: 'No **dedilhado Travis**, o polegar alterna entre duas cordas graves em todo tempo, sem nunca parar, enquanto os dedos tocam cordas mais agudas no meio. O nome vem de Merle Travis.\n\nComece só com o polegar: num acorde de C, alterne entre a 5ª e a 4ª corda, "1 2 3 4", até ficar chato. Depois acrescente o indicador no "e" depois do tempo 2 e o médio no "e" depois do tempo 4. Monte um dedo de cada vez.\n\nO polegar precisa ficar automático antes de qualquer coisa ser acrescentada. Se o baixo tropeçar, tire os dedos e arrume o polegar primeiro.\n\nAbafar de leve as cordas graves com a lateral da mão separa o baixo da melodia e dá o som clássico.',
    goal: 'Fazer o dedilhado Travis em C, Am, G, F a 80 bpm com o polegar perfeitamente firme.',
    steps: [
      'Baixo alternado só com o polegar no C: cordas 5 e 4, semínimas firmes.',
      'Acrescente uma pinça com um dedo, depois com um segundo, devagar.',
      'Aplique o padrão ao G (polegar na 6 e na 4) e ao Am.'
    ],
    checks: [
      'Meu polegar continua enquanto os dedos mudam',
      'Consigo fazer o dedilhado Travis numa sequência inteira',
      'Consigo tocar uma música inteira com dedilhado Travis'
    ],
    practice: [
      'Baixo alternado só com o polegar',
      'Acrescentar os dedos um de cada vez',
      'Música dedilhada'
    ]
  };

  L['3-3'] = {
    title: 'Bends, vibrato e slides',
    summary: 'As técnicas que fazem a guitarra cantar como uma voz.',
    body: 'O **bend** sobe a afinação empurrando a corda pelo traste. Use três dedos juntos (o anelar, apoiado pelo médio e pelo indicador) e gire o punho como quem abre uma maçaneta. O bend precisa chegar **afinado**: primeiro toque a nota alvo duas casas acima e depois suba com o bend até ela.\n\nO **vibrato** é um bend pequeno e repetido que faz uma nota sustentada brilhar. Um vibrato regular e controlado é um dos sinais mais claros de quem toca há tempo. Treine devagar e regular antes de acelerar.\n\n**Slides** (deslizes): toque uma nota e deslize até outra sem tirar o dedo, mantendo a pressão para continuar soando.\n\nUse tudo isso no desenho 1 da pentatônica de Lá menor: o bend da 7ª para a 9ª casa na corda Sol e da 8ª para a 10ª na corda Si são clássicos.',
    goal: 'Bends de um tom que chegam afinados 9 em cada 10 vezes e vibrato regular.',
    steps: [
      'Toque a 9ª casa da corda Sol e depois faça bend na 7ª casa até chegar nela. Repita 10 vezes.',
      'Sustente uma nota e faça vibrato lento e regular por quatro tempos.',
      'Deslize entre notas do desenho da pentatônica.',
      'Toque uma frase que termine numa nota com bend e vibrato.'
    ],
    checks: [
      'Meus bends chegam afinados',
      'Consigo manter um vibrato regular',
      'Uso slides quando improviso'
    ],
    practice: [
      'Exercício de bend conferindo a nota',
      'Vibrato em notas sustentadas',
      'Improvisar com bends e slides',
      'Riff ou solo com bends'
    ]
  };

  L['3-4'] = {
    title: 'O braço inteiro na pentatônica',
    summary: 'Cinco desenhos que se encaixam e cobrem o braço inteiro.',
    body: 'A pentatônica menor tem **cinco posições** (desenhos). Cada um se sobrepõe ao seguinte: as notas do lado direito do desenho 1 são as notas do lado esquerdo do desenho 2, e assim por diante. Depois do desenho 5, o padrão recomeça uma oitava acima.\n\nAprenda um desenho de cada vez e ligue cada desenho novo ao anterior antes de seguir. Saiba sempre onde estão as **tônicas** (destacadas nos diagramas). As frases soam concluídas quando terminam na tônica.\n\nOs mesmos desenhos também são a **pentatônica maior relativa**: o desenho 1 da pentatônica de Lá menor tem exatamente as notas da pentatônica de Dó maior. O que muda é qual nota você trata como casa.\n\nAcrescente a **blue note** (a 5ª diminuta) para ter a escala blues.',
    goal: 'Tocar os cinco desenhos de cor a 90 bpm em colcheias e passar de um para o outro improvisando.',
    steps: [
      'Aprenda o desenho 2. Toque o desenho 1 e depois o 2 sem parar.',
      'Acrescente os desenhos 3, 4 e 5, um por semana.',
      'Improvise sobre uma base em Lá menor usando só dois desenhos vizinhos, depois os cinco.'
    ],
    checks: [
      'Desenho 2',
      'Desenho 3',
      'Desenho 4',
      'Desenho 5',
      'Sei dizer onde está a tônica em cada desenho',
      'Consigo tocar a escala blues de Lá'
    ],
    practice: [
      'Dois desenhos ligados, com metrônomo',
      'Desenho novo, devagar',
      'Improvisar passando pelos desenhos',
      'Solo de uma música'
    ]
  };

  L['3-5'] = {
    title: 'Notas no braço e a escala maior',
    summary: 'Saiba onde está cada nota e como os tons funcionam, para parar de decorar e começar a entender.',
    body: 'Aprenda primeiro as notas da **6ª e da 5ª corda** (você já usa elas nas pestanas e nos power chords). O alfabeto musical: A, A♯/B♭, B, C, C♯/D♭, D, D♯/E♭, E, F, F♯/G♭, G, G♯/A♭ (Lá, Lá sustenido, Si, Dó, e assim por diante). Não existe sustenido entre **Si e Dó** nem entre **Mi e Fá**. A 12ª casa é a corda solta de novo.\n\n**Desenhos de oitava** ajudam: uma nota na 6ª corda tem sua oitava duas cordas acima e duas casas para frente.\n\nA **escala maior** segue o padrão tom, tom, semitom, tom, tom, tom, semitom. Aprenda o desenho de Sol maior com tônica na 6ª corda; como ele é móvel, dá todas as escalas maiores.\n\n**Sistema de números**: em qualquer tom maior, os acordes são numerados de I a VII. Os acordes I, IV, V e vi sustentam a maior parte das músicas pop. Quando você pensa em números, consegue tocar uma música em qualquer tom.',
    goal: 'Achar qualquer nota na 6ª e na 5ª corda em menos de três segundos e tocar I-V-vi-IV em qualquer tom.',
    steps: [
      'Diga o nome de todas as notas da 6ª corda até a 12ª casa, depois da 5ª.',
      'Toque o desenho da escala de Sol maior e depois leve para Lá e Dó.',
      'Toque I-V-vi-IV em três tons diferentes usando pestanas.'
    ],
    checks: [
      'Notas da 6ª corda',
      'Notas da 5ª corda',
      'O desenho móvel da escala maior',
      'Consigo transpor uma sequência usando números'
    ],
    practice: [
      'Corrida para achar notas (6ª e 5ª corda)',
      'Escala maior em três tons',
      'I-V-vi-IV em tons diferentes',
      'Música num tom novo'
    ]
  };

  L['3-6'] = {
    title: 'Guitarra base: funk, semicolcheias e abafamento',
    summary: 'Uma boa base é o que os colegas de banda mais valorizam. O groove vem das cordas que você abafa.',
    body: 'No **funk**, a mão da batida se move em semicolcheias o tempo todo, e a mão esquerda decide o que soa. Afrouxe um pouco os dedos da mão esquerda e a batida vira um "tchk" percussivo. Aperte e ela vira acorde. A alternância rápida entre os dois é o groove.\n\nUse pedaços pequenos de acordes nas cordas agudas (3 ou 4 cordas) em vez de acordes completos. Eles se destacam no meio da banda.\n\n**Staccato**: solte a pressão logo depois da batida para cortar o acorde curto. As pausas fazem parte do ritmo.\n\nExperimente também a **afinação drop D**: abaixe a 6ª corda para Ré. Os power chords nas três cordas graves passam a ser um dedo só, e é por isso que tanto rock usa essa afinação.',
    goal: 'Manter um groove de funk abafado em semicolcheias por dois minutos a 95 bpm sem acelerar.',
    steps: [
      'Batida contínua em semicolcheias nas cordas abafadas com metrônomo a 80.',
      'Acentue os tempos 2 e 4 apertando o acorde só ali.',
      'Afine em drop D e toque power chords com um dedo só.'
    ],
    checks: [
      'Minha mão da batida mantém semicolcheias contínuas',
      'Consigo alternar entre batida abafada e batida soando quando quero',
      'Experimentei a afinação drop D'
    ],
    practice: [
      'Batida abafada em semicolcheias, com metrônomo',
      'Padrões de acentuação',
      'Música de funk ou em drop D'
    ]
  };

  L['3-7'] = {
    title: 'Aprenda músicas direito e ganhe velocidade',
    summary: 'Um método para aprender uma música inteira e ficar mais rápido sem ficar desleixado.',
    body: 'Para **aprender uma música inteira**: ouça várias vezes primeiro, mapeie as partes (introdução, estrofe, refrão, ponte), aprenda primeiro a parte mais difícil, repita pedaços pequenos em loop e só depois costure as partes. Treine as passagens entre as partes separado; é ali que as músicas desmontam.\n\nPara **ganhar velocidade**: ache o andamento mais rápido em que você toca um trecho perfeito três vezes seguidas. Treine ali e depois suba o metrônomo uns 4 ou 5 bpm. Se errar, volte. Em alguns dias você vai andar para trás, e no dia seguinte vai estar mais rápido.\n\nNuma pesquisa com pianistas aprendendo um trecho difícil, a quantidade de treino e o número de repetições não previram como eles tocariam no dia seguinte. O que fez diferença foi como lidavam com os erros: achar o ponto exato que deu errado e corrigir na hora. Treine o erro, não a música inteira.',
    goal: 'Aprender uma música inteira do Nível 3 no andamento da gravação.',
    steps: [
      'Escolha uma música do Nível 3. Mapeie as partes numa anotação.',
      'Aprenda primeiro a parte mais difícil, num andamento lento.',
      'Use a escada de 4 a 5 bpm no trecho mais difícil durante uma semana.'
    ],
    checks: [
      'Mapeei uma música em partes',
      'Aprendi primeiro a parte mais difícil',
      'Usei a escada de andamento',
      'Toquei uma música do Nível 3 na velocidade original'
    ],
    practice: [
      'Aquecimento com a escala que você está estudando',
      'Parte mais difícil, devagar, em loop',
      'Escada de andamento',
      'Tocar a música inteira'
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);

(function (root) {
  var L = root.FP.pt.lessons;

  /* ── Nível 4 ─────────────────────────────────────────── */
  L['4-1'] = {
    title: 'O sistema CAGED',
    summary: 'Cinco desenhos abertos levados pelo braço dão qualquer acorde de cinco jeitos e ligam acordes a escalas.',
    body: 'Os cinco desenhos maiores abertos, **C, A, G, E e D**, podem ser levados para cima no braço como desenhos de pestana. Nessa ordem, eles se encaixam: o topo de um desenho é a base do seguinte. Para um acorde de C (Dó), você tem o desenho de C na posição aberta, o desenho de A na 3ª casa, o de G por volta da 5ª, o de E na 8ª e o de D na 10ª.\n\nVocê já conhece dois deles como pestana (os desenhos de E e de A). Os outros três quase nunca são tocados inteiros, mas pedaços deles aparecem o tempo todo na base e no solo.\n\nO grande trunfo: cada desenho de acorde fica dentro de um desenho de escala. Seus desenhos da pentatônica são montados em volta desses mesmos cinco desenhos, então o CAGED é o mapa que liga acordes, arpejos e escalas.',
    goal: 'Tocar qualquer acorde maior nos cinco desenhos do CAGED pelo braço.',
    steps: [
      'Ache um acorde de C nas cinco posições do CAGED, subindo pelo braço.',
      'Faça o mesmo com G e A.',
      'Toque o desenho do acorde e depois o desenho da pentatônica em volta dele.'
    ],
    checks: [
      'C em cinco desenhos',
      'G em cinco desenhos',
      'Consigo ver o desenho do acorde dentro de cada desenho da pentatônica'
    ],
    practice: [
      'Subir pelo CAGED num acorde só',
      'Desenho do acorde e depois desenho da escala',
      'Improvisar mirando os desenhos de acorde',
      'Música com acordes pelo braço'
    ]
  };

  L['4-2'] = {
    title: 'Tríades e inversões',
    summary: 'Acordes de três notas nas cordas agudas. O segredo por trás de segundas guitarras de bom gosto.',
    body: 'Uma **tríade** são três notas: tônica, 3ª e 5ª. Nas três cordas agudas, cada tríade tem três **inversões**, dependendo de qual nota fica embaixo. Aprenda tríades maiores e menores nas três inversões num tom só (Dó é a escolha mais comum, como no programa do Grau 5 da Rockschool).\n\nTríades soam claras e leves, ficam por cima do baixo e da bateria, e são o jeito que músicos de estúdio usam para deixar sequências simples com cara sofisticada. Passar de uma inversão para a inversão mais próxima do acorde seguinte se chama **condução de vozes**: o menor movimento de dedo e o som mais suave.',
    goal: 'Tocar I-vi-IV-V em Dó com tríades em três regiões diferentes do braço.',
    steps: [
      'Toque as três inversões de Dó maior nas cordas 3, 2 e 1.',
      'Faça o mesmo com Lá menor.',
      'Toque C, Am, F, G só com tríades, escolhendo sempre a inversão mais próxima.'
    ],
    checks: [
      'Inversões de tríade maior nas cordas agudas',
      'Inversões de tríade menor nas cordas agudas',
      'Consigo conduzir as vozes numa sequência'
    ],
    practice: [
      'Inversões de tríade, maiores e menores',
      'Sequência com condução de vozes',
      'Tocar uma música só com tríades'
    ]
  };

  L['4-3'] = {
    title: 'Acordes com sétima e arpejos',
    summary: 'Desenhos de sétima maior, menor com sétima e sétima dominante, e tocar acordes uma nota de cada vez.',
    body: 'Três tipos de acorde com sétima fazem a maior parte do trabalho no jazz, no soul, no R&B e no neo-soul:\n\n- **maj7** (sétima maior): sonhador, relaxado (Cmaj7, Amaj7, Dmaj7).\n- **m7** (menor com sétima): suave, aveludado (Am7, Dm7).\n- **7** (sétima dominante): tenso, quer resolver. Você conhece esses do blues.\n\nAprenda desenhos móveis com tônica na 6ª e na 5ª corda. A sequência **ii-V-I** (por exemplo Dm7, G7, Cmaj7) é a espinha dorsal do jazz e um exercício perfeito.\n\nUm **arpejo** é um acorde tocado uma nota de cada vez. Treinar os arpejos dos acordes que você toca faz seus solos caírem nas notas certas, e você para de soar como alguém correndo escalas por cima da música.',
    goal: 'Acompanhar um ii-V-I em três tons com trocas suaves e tocar os arpejos correspondentes.',
    steps: [
      'Aprenda desenhos móveis de maj7, m7 e 7 na 6ª e na 5ª corda.',
      'Toque ii-V-I em Dó, Fá e Sol.',
      'Toque o arpejo de cada acorde de um ii-V-I, numa oitava.'
    ],
    checks: [
      'Desenhos de maj7',
      'Desenhos de m7',
      'Desenhos de sétima dominante',
      'ii-V-I em três tons',
      'Arpejos de cada tipo de acorde'
    ],
    practice: [
      'Aquecimento com arpejos',
      'Trocas de Um Minuto Dm7 ↔ G7',
      'ii-V-I em três tons',
      'Standard de jazz ou música soul'
    ]
  };

  L['4-4'] = {
    title: 'Modos: dórico e mixolídio',
    summary: 'Os dois modos que você vai usar de verdade, explicados pelo som e não por tabelas de teoria.',
    body: 'Um **modo** é uma escala maior tocada a partir de outra nota como casa, o que muda o clima dela. Para começar, você só precisa de dois:\n\n- O **dórico** é uma escala menor com a 6ª maior. Mais clara e esperançosa que a menor natural. Pense em Santana e em muito funk e jazz-rock.\n- O **mixolídio** é uma escala maior com a 7ª menor. Combina com acordes de sétima dominante, então é o som do rock clássico, do country e de boa parte do blues.\n\nO jeito prático de entrar: pegue sua pentatônica menor e acrescente duas notas. Sobre um groove menor, acrescente a 2ª e a 6ª maior e você está tocando dórico. Sobre um acorde dominante, toque a pentatônica maior e acrescente a 4ª e a 7ª menor para ter o mixolídio.\n\nTreine os modos sempre sobre uma **nota contínua ou uma base de um acorde só**, para ouvir a cor deles. Fora de contexto, todo modo soa como escala maior.',
    goal: 'Improvisar sobre uma base dórica e uma mixolídia de um jeito que quem ouve perceba a diferença.',
    steps: [
      'Sobre uma base de Am7, toque a pentatônica de Lá menor e depois acrescente F♯ e B (Lá dórico).',
      'Sobre uma base de A7, toque a pentatônica de Lá maior e depois acrescente D e G (Lá mixolídio).',
      'Improvise cinco minutos sobre cada base, focando na nota característica.'
    ],
    checks: [
      'Consigo ouvir a 6ª maior do dórico',
      'Consigo ouvir a 7ª menor do mixolídio',
      'Improvisei sobre as duas bases'
    ],
    practice: [
      'Escalas sobre uma nota contínua',
      'Improviso sobre base dórica',
      'Improviso sobre base mixolídia',
      'Música que use um dos modos'
    ]
  };

  L['4-5'] = {
    title: 'Fraseado e mirar nas notas do acorde',
    summary: 'Por que alguns guitarristas dizem mais com quatro notas do que outros com quarenta.',
    body: 'Bons solos soam como fala. Alguns princípios que todo grande guitarrista usa:\n\n- **Pergunta e resposta**: toque uma frase curta, deixe um espaço e responda a ela.\n- **Repetição com variação**: repita uma ideia e depois mude o final dela.\n- **Mire nas notas do acorde**: caia numa nota do acorde do momento (principalmente a 3ª) nos tempos fortes. O treino de arpejos rende aqui.\n- **Dinâmica e toque**: palhetada leve e forte, bends, vibrato e slides carregam expressão.\n\n**Tire de ouvido**: aprenda um solo curto de ouvido, frase por frase, usando um app que desacelera o áudio se precisar. É lento e frustrante no começo, e é o melhor treino de ouvido e de vocabulário que existe.',
    goal: 'Tirar de ouvido e tocar um solo de oito compassos.',
    steps: [
      'Sobre um blues de 12 compassos, toque só frases de pergunta e resposta durante uma volta.',
      'Caia na 3ª de cada acorde quando ele mudar (C♯ no A7, F♯ no D7, G♯ no E7).',
      'Tire de ouvido quatro compassos de um solo que você gosta.'
    ],
    checks: [
      'Uso espaço nos meus solos',
      'Consigo mirar na 3ª de cada acorde num blues',
      'Tirei um solo curto de ouvido'
    ],
    practice: [
      'Exercício de mirar nas notas do acorde',
      'Improviso de pergunta e resposta',
      'Tirar de ouvido',
      'Aprender um solo clássico'
    ]
  };

  L['4-6'] = {
    title: 'Legato e palhetada híbrida',
    summary: 'Duas técnicas de velocidade e fluidez que não dependem de palhetar cada nota.',
    body: '**Frases em legato** encadeiam hammer-ons e pull-offs em três ou quatro notas por corda, palhetando só a primeira nota de cada corda. Deixe todas as notas com o mesmo volume; o pull-off deve ser um puxão pequeno para o lado, não um levantar de dedo.\n\nA **palhetada híbrida** usa a palheta junto com os dedos médio e anelar. Ela torna viáveis os saltos de corda e as frases de country e deixa você tocar pedaços de acorde limpos.\n\nAs duas técnicas são mais sobre **regularidade** do que sobre velocidade. Grave a si mesmo e procure notas mais baixas ou atrasadas.',
    goal: 'Tocar uma frase em legato regular em três cordas a 100 bpm em semicolcheias.',
    steps: [
      'Legato com três notas por corda numa corda só, depois passando por duas.',
      'Palhete a 4ª corda enquanto puxa a 2ª com o dedo médio, alternando.',
      'Toque uma frase que junte as duas técnicas.'
    ],
    checks: [
      'Hammer-ons e pull-offs com volume igual',
      'Palhetada híbrida em duas cordas',
      'Consigo usar as duas numa frase'
    ],
    practice: [
      'Legato numa corda só',
      'Padrão de palhetada híbrida',
      'Frase com escada de andamento',
      'Música ou solo com legato'
    ]
  };

  L['4-7'] = {
    title: 'Menor harmônica e o jazz-blues',
    summary: 'Uma escala exótica e uma sequência sofisticada para esticar seus ouvidos.',
    body: 'A escala **menor harmônica** é a menor natural com a 7ª elevada. Essa única nota cria uma atração forte de volta para casa e o sabor clássico, espanhol ou de metal neoclássico que você conhece de muitos solos. Use ela principalmente sobre o acorde V num tom menor (E7 em Lá menor).\n\nUm **jazz-blues** pega o blues de 12 compassos e acrescenta acordes com sétima e movimentos de ii-V. É a ponte perfeita entre o seu blues e a harmonia do jazz, e usa tudo do Nível 4.',
    goal: 'Acompanhar e improvisar sobre um jazz-blues por duas voltas.',
    steps: [
      'Toque Lá menor harmônica numa posição.',
      'Sobre Am para E7, troque da pentatônica de Lá menor para Lá menor harmônica no E7.',
      'Acompanhe um jazz-blues em Fá ou Si bemol com desenhos de acordes com sétima.'
    ],
    checks: [
      'Consigo tocar a menor harmônica numa posição',
      'Consigo ouvir o som dela sobre um acorde V',
      'Consigo acompanhar um jazz-blues'
    ],
    practice: [
      'Aquecimento com menor harmônica',
      'Improviso de Am para E7',
      'Acompanhamento de jazz-blues',
      'Standard ou peça neoclássica'
    ]
  };

  /* ── Nível 5 ─────────────────────────────────────────── */
  L['5-1'] = {
    title: 'Velocidade e economia de movimento',
    summary: 'Palhetada alternada limpa em alta velocidade vem de movimentos pequenos e treino rigoroso.',
    body: 'Em andamentos altos, o limite passa a ser a tensão e o movimento desperdiçado, não a velocidade dos dedos. Mantenha a palheta perto das cordas, os dedos da mão esquerda pairando logo acima do braço e o corpo relaxado.\n\n**As trocas de corda** são onde a palhetada alternada quebra. Treine elas isoladas: padrões de duas notas em duas cordas, devagar, olhando para onde a palheta vai.\n\nA **palhetada econômica** passa a palheta na mesma direção quando você troca de corda naquela direção, o que elimina um movimento. Experimente os dois jeitos e use o que serve melhor para o trecho.\n\nContinue usando a escada de andamento do Nível 3 e pare no momento em que ficar tenso. Blocos curtos e focados valem mais que treinos longos.',
    goal: 'Tocar semicolcheias limpas a 120 bpm numa escala de três notas por corda.',
    steps: [
      'Palhetada alternada num padrão de duas cordas, devagar, depois com a escada de andamento.',
      'Toque uma escala corrida com palhetada econômica.',
      'Grave um trecho rápido e procure notas irregulares.'
    ],
    checks: [
      'Os dedos da mão esquerda ficam perto das cordas',
      'Consigo fazer palhetada alternada limpa passando pelas cordas',
      'Consigo usar palhetada econômica'
    ],
    practice: [
      'Exercício de troca de corda',
      'Escada de andamento numa frase corrida',
      'Peça avançada, compasso mais difícil'
    ]
  };

  L['5-2'] = {
    title: 'Sweep picking e tapping',
    summary: 'As técnicas vistosas, aprendidas do jeito certo: devagar e abafadas.',
    body: 'O **sweep picking** (palhetada varrida) toca um arpejo com um único movimento suave da palheta pelas cordas, como uma batida lenta em que cada nota soa sozinha. A mão esquerda precisa soltar cada nota assim que a próxima soa, senão tudo vira um acorde borrado. Comece com desenhos de três cordas, bem devagar, abafando bastante com as duas mãos.\n\nO **tapping** usa um dedo da mão da palheta para bater no braço e depois puxar para uma nota apertada pela outra mão. Ele aumenta o seu alcance pelo braço. Abafe as cordas que não estão em uso com a lateral da mão esquerda ou com um abafador de cordas.\n\nEssas técnicas só impressionam quando estão limpas. Devagar e limpo é o único caminho para rápido e limpo.',
    goal: 'Fazer sweep limpo num arpejo de cinco cordas a 90 bpm em tercinas e tocar uma frase de tapping.',
    steps: [
      'Sweep num arpejo menor de três cordas, uma nota por vez, a 60 bpm.',
      'Faça tapping num padrão de tercinas numa corda: tap, pull-off, pull-off.',
      'Junte uma frase de tapping com uma frase em legato.'
    ],
    checks: [
      'Sweeps limpos em três cordas',
      'Sweeps limpos em cinco cordas',
      'Uma frase de tapping numa corda',
      'Tapping passando pelas cordas'
    ],
    practice: [
      'Exercício de sweep abafado',
      'Tercinas de tapping',
      'Peça de técnica'
    ]
  };

  L['5-3'] = {
    title: 'Acordes estendidos e harmônicos',
    summary: 'Nonas, acordes alterados e harmônicos com som de sino para uma paleta mais rica.',
    body: 'Os **acordes estendidos** acrescentam notas além da 7ª: 9ª, 11ª e 13ª. A sétima com nona (C9) é presença certa no funk; o **E7♯9** é o "acorde do Hendrix". Os dominantes alterados (7♭9, 7♯9, 7♭5, 7♯5) criam tensão antes de resolver e são centrais no jazz.\n\n**Harmônicos naturais**: encoste de leve na corda bem em cima da 12ª, 7ª ou 5ª casa, palhete e solte. **Harmônicos artificiais de palheta (pinch)**: deixe a lateral do polegar raspar na corda logo depois da palheta, para o grito que se ouve no rock e no metal. **Harmônicos artificiais**: aperte uma nota e encoste 12 casas acima com a mão da palheta.\n\nEssas são técnicas dos graus mais altos da Rockschool (6 a 8).',
    goal: 'Usar acordes estendidos numa base e tocar harmônicos naturais e de palheta quando quiser.',
    steps: [
      'Toque C9 e E7♯9 e use os dois numa base de funk.',
      'Toque harmônicos naturais na 12ª, na 7ª e na 5ª casa.',
      'Ache um harmônico de palheta numa nota sustentada com distorção.'
    ],
    checks: [
      'Desenhos de sétima com nona e de 7♯9',
      'Desenhos de dominantes alterados',
      'Harmônicos naturais',
      'Harmônicos de palheta'
    ],
    practice: [
      'Aquecimento com harmônicos',
      'Base com acordes estendidos',
      'Peça com harmonia estendida'
    ]
  };

  L['5-4'] = {
    title: 'Improvisar seguindo os acordes',
    summary: 'Siga os acordes, não só o tom. O último grande passo da improvisação.',
    body: 'Tocar uma escala só por cima de uma música inteira funciona no blues e no rock. Para músicas que mudam de tom ou usam muitos acordes, você precisa **seguir cada acorde**.\n\nO caminho: saiba o arpejo de cada acorde, ligue um ao outro com notas da escala e busque uma **condução de vozes suave** nas suas frases, indo para a nota mais próxima do acorde seguinte. Comece com mínimas só em notas do acorde, depois semínimas, depois preencha com notas de passagem.\n\nUse **escalas alteradas e padrões diminutos** sobre os acordes dominantes para criar tensão. Aprenda algumas frases do vocabulário do jazz sobre o ii-V-I e leve para todos os tons.',
    goal: 'Improvisar sobre um standard de jazz inteiro de um jeito que as trocas de acorde se ouçam só pela sua linha.',
    steps: [
      'Mínimas só em notas do acorde durante a forma de um standard de jazz.',
      'Acrescente notas de aproximação meio tom abaixo de cada alvo.',
      'Aprenda duas frases de ii-V-I e toque nos 12 tons.'
    ],
    checks: [
      'Notas do acorde durante a forma inteira',
      'Notas de aproximação',
      'Duas frases de ii-V-I em todos os tons'
    ],
    practice: [
      'Arpejos durante a forma',
      'Linhas de notas-guia',
      'Improvisar sobre um standard'
    ]
  };

  L['5-5'] = {
    title: 'Chord melody e violão clássico',
    summary: 'Melodia, acordes e baixo ao mesmo tempo, num violão só.',
    body: 'O **chord melody** (melodia harmonizada) põe a melodia por cima dos desenhos de acorde, para um violão só tocar a música inteira. Pegue uma melodia simples, ache cada nota dela nas cordas agudas e encaixe um desenho de acorde por baixo.\n\nPeças de **técnica clássica** como Romance (Romance de Amor) ou Asturias desenvolvem a independência dos dedos, o trêmolo e o toque apoiado. Mesmo que você nunca toque violão clássico num palco, alguns meses de estudo clássico transformam o controle do dedilhado.',
    goal: 'Tocar um arranjo de chord melody inteiro ou uma peça clássica do começo ao fim.',
    steps: [
      'Faça um arranjo da melodia de uma música simples com acordes por baixo das notas principais.',
      'Aprenda a primeira parte de uma peça clássica com o dedilhado p-i-m-a correto.',
      'Treine o trêmolo (p-a-m-i) devagar numa corda só.'
    ],
    checks: [
      'Fiz um arranjo de chord melody',
      'Consigo tocar uma parte de uma peça clássica',
      'Consigo fazer um trêmolo regular'
    ],
    practice: [
      'Aquecimento com arpejos e trêmolo',
      'Arranjo de chord melody',
      'Peça clássica ou de chord melody'
    ]
  };

  L['5-6'] = {
    title: 'A sua própria voz',
    summary: 'Compor, gravar e desenvolver um estilo. O objetivo de tudo o que veio antes.',
    body: 'A esta altura, o treino mais importante é **fazer música**: compor músicas e riffs, gravar, tocar com outras pessoas e se apresentar.\n\nAlguns jeitos de desenvolver um estilo pessoal:\n\n- Tire de ouvido seus guitarristas favoritos e repare no que eles sempre fazem.\n- Imponha limites: um solo inteiro numa corda só, ou só três notas. Limites forçam a criatividade.\n- Grave ideias todo dia, nem que sejam dez segundos no celular, e revise toda semana.\n- Mantenha curta a rotina de manutenção (escalas, acordes, técnica) e passe a maior parte do tempo fazendo música.\n\nVolte sempre à página Método. Os princípios que te trouxeram do zero até aqui são os mesmos que fazem você continuar melhorando.',
    goal: 'Terminar e gravar uma peça autoral e tocar para alguém.',
    steps: [
      'Componha e grave uma peça completa: riff, acordes, solo.',
      'Tire de ouvido um solo inteiro do seu guitarrista favorito.',
      'Toque para outras pessoas, ao vivo ou pela internet.'
    ],
    checks: [
      'Compus e gravei uma peça autoral',
      'Tirei um solo inteiro de ouvido',
      'Toquei para outras pessoas'
    ],
    practice: [
      'Manutenção: escalas e técnica',
      'Compor ou gravar',
      'Repertório'
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);

(function (root) {
  var FP = root.FP;

  FP.pt.method = {
    daily: {
      title: 'Pouco todo dia vale mais que muito uma vez por semana',
      text: 'Habilidades motoras continuam melhorando depois que você para de tocar, principalmente enquanto você dorme. Num estudo conhecido, quem aprendeu uma sequência de toques com os dedos ficou cerca de 20% mais rápido depois de uma noite de sono, enquanto o mesmo tempo acordado deu só alguns por cento. Vinte minutos focados por dia dão ao cérebro sete chances por semana de fixar o que aprendeu; um treino de duas horas dá uma.',
      action: 'Treine quase todo dia, nem que seja 15 minutos. Acompanhe a sua sequência de dias, não as horas.'
    },
    'hard-bit': {
      title: 'Treine a parte difícil e corrija o erro na hora',
      text: 'Quando pianistas avançados aprenderam um trecho difícil, o tempo total de treino e o número de vezes que tocaram não previram como eles tocariam no dia seguinte. O que separou os melhores foi como lidaram com os erros: identificaram exatamente onde o erro acontecia e corrigiram na hora, em vez de tocar tudo de novo desde o começo.',
      action: 'Quando algo der errado, pare, ache as duas ou três notas exatas, diminua o andamento e repita só elas até ficarem certas.'
    },
    deliberate: {
      title: 'Todo treino tem um alvo claro',
      text: 'A prática deliberada, descrita pela primeira vez em estudos com estudantes de música, é trabalhar uma fraqueza específica com um objetivo claro e retorno imediato, ajustar e tentar de novo. É diferente de só tocar músicas que você já sabe. Uma grande meta-análise mostrou depois que o treino explica uma parte real, mas não toda, das diferenças de desempenho musical. Então não desanime se outras pessoas parecem mais rápidas: o que está nas suas mãos é como você treina.',
      action: 'Toda lição do FretPath tem um objetivo que dá para medir. Antes de tocar, diga o que você quer melhorar hoje.'
    },
    interleave: {
      title: 'Misture as coisas quando o básico já estiver funcionando',
      text: 'Treinar uma coisa só num bloco longo parece produtivo, mas alternar entre algumas coisas em blocos curtos costuma fixar melhor a longo prazo. Esse efeito de "interferência contextual" aparece em muitas habilidades motoras, e um estudo com clarinetistas avançados mostrou que a prática intercalada foi avaliada no mínimo tão boa, e muitas vezes melhor, um dia depois. Quem aprende costuma subestimar esse efeito, porque parece mais difícil na hora.',
      action: 'Quando você já consegue tocar algo, faça rodízio: um ou dois minutos em cada par de acordes, escala ou parte, e mais uma volta.'
    },
    measure: {
      title: 'Meça o que mais trava quem está começando',
      text: 'Para a maioria dos iniciantes, o gargalo não é saber acordes, é trocar entre eles no tempo. As Trocas de Um Minuto transformam isso num número: troque entre dois acordes por 60 segundos, conte e anote. O exercício é usado em todo o curso para iniciantes do JustinGuitar, e ver o número subir motiva muito.',
      action: 'Anote as Trocas de Um Minuto na página Treino. Veja o gráfico subir.'
    },
    slow: {
      title: 'Primeiro devagar e limpo, depois acelere em passos pequenos',
      text: 'A velocidade vem de repetições precisas. Treinar num andamento em que você erra treina o erro. Use o metrônomo num andamento em que você toca perfeito três vezes seguidas e depois suba alguns batimentos por minuto. As bancas de exames por graus definem metas de andamento pelo mesmo motivo: andamento é uma medida de controle.',
      action: 'Use o metrônomo da página Treino. Suba 4 ou 5 bpm só depois de três passadas limpas.'
    },
    songs: {
      title: 'Toque músicas de verdade desde a primeira semana',
      text: 'Todo curso para iniciantes bem avaliado põe músicas nas primeiras lições, porque é por causa delas que as pessoas pegam um violão, e são elas que mantêm você treinando. Elas também obrigam você a usar as habilidades em contexto: trocar acordes no tempo, uma levada que combine com a música, seguir tocando mesmo errando.',
      action: 'Termine todo treino com uma música do seu nível da página Músicas.'
    },
    record: {
      title: 'Grave a si mesmo e escute depois',
      text: 'Enquanto você toca, a atenção está nas mãos. Na gravação você ouve escorregões de tempo, cordas trastejando e notas irregulares que nunca tinha percebido. É o retorno imediato mais barato que existe para quem treina sozinho.',
      action: 'Grave uma vez no celular no fim de cada semana e compare com a semana anterior.'
    }
  };

  FP.pt.sessionTemplate = [
    { label: 'Aquecimento', note: 'Afine e depois toque algo fácil para as mãos.' },
    { label: 'Medir', note: 'Trocas de Um Minuto ou um teste de andamento.' },
    { label: 'Habilidade nova', note: 'O foco da lição atual. Devagar, com precisão, corrigindo o erro na hora.' },
    { label: 'Música', note: 'Aplique tudo numa música.' },
    { label: 'Diversão', note: 'Brinque, improvise, toque o que você gosta.' }
  ];

  FP.pt.chordNames = {
    D: 'Ré maior (D)', A: 'Lá maior (A)', E: 'Mi maior (E)', C: 'Dó maior (C)', G: 'Sol maior (G)',
    Em: 'Mi menor (Em)', Am: 'Lá menor (Am)', Dm: 'Ré menor (Dm)',
    Grock: 'G (pegada de rock)', Cadd9: 'Cadd9', Em7: 'Mi menor com sétima (Em7)',
    Dsus2: 'Dsus2', Dsus4: 'Dsus4', Asus2: 'Asus2', Asus4: 'Asus4',
    Fmaj7: 'Fmaj7 (F fácil)', Fsmall: 'F (pestana pequena)', Amini: 'A (mini pestana)',
    E5: 'E5 power chord', A5: 'A5 power chord', G5: 'G5 (móvel, 6ª corda)', C5: 'C5 (móvel, 5ª corda)',
    A7: 'A7', D7: 'D7', E7: 'E7', B7: 'B7', G7: 'G7', C7: 'C7',
    F: 'F (pestana inteira, desenho de E)', Gbarre: 'G (pestana desenho de E, 3ª casa)',
    Gmbarre: 'Gm (pestana desenho de Em, 3ª casa)', Bm: 'Si menor (pestana desenho de Am, 2ª casa)',
    Bbarre: 'B (pestana desenho de A, 2ª casa)', Fsm: 'F# menor (pestana desenho de Em, 2ª casa)',
    Amaj7: 'Amaj7', Cmaj7: 'Cmaj7', Dmaj7: 'Dmaj7', Am7: 'Lá menor com sétima (Am7)', Dm7: 'Ré menor com sétima (Dm7)',
    Bm7b5: 'Bm7♭5 (meio diminuto)', C9: 'C9', E7s9: 'E7♯9 ("acorde do Hendrix")'
  };

  FP.pt.chordGroups = {
    'Open major': 'Maiores abertos',
    'Open minor': 'Menores abertos',
    'Colour chords': 'Acordes de cor',
    'F chords': 'Acordes de F',
    'Power chords': 'Power chords',
    '7th chords': 'Acordes com sétima',
    'Barre chords': 'Acordes com pestana',
    'Jazz & extended': 'Jazz e estendidos'
  };

  FP.pt.scaleNames = {
    emPentOpen: 'Pentatônica de Mi menor (posição aberta)',
    cMajorOpen: 'Escala de Dó maior (posição aberta)',
    amPent1: 'Pentatônica de Lá menor, desenho 1 (5ª casa)',
    aBlues1: 'Escala blues de Lá, desenho 1 (com a ♭5)',
    amPent2: 'Pentatônica de Lá menor, desenho 2',
    amPent3: 'Pentatônica de Lá menor, desenho 3',
    amPent4: 'Pentatônica de Lá menor, desenho 4',
    amPent5: 'Pentatônica de Lá menor, desenho 5',
    gMajor6: 'Escala de Sol maior (tônica na 6ª corda, 3ª casa)'
  };
})(typeof window !== 'undefined' ? window : globalThis);
