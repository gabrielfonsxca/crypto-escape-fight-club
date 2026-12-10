const objetosRecepcao = [
    {
        tipo: "mesa",
        x: 80,
        y: 70,
        largura: 160,
        altura: 70,
        mensagem: "Você encontrou um documento. A chave secreta é LUZ.",
        item: "Documento — Chave: LUZ"
    },
    {
        tipo: "computador",
        x: 460,
        y: 70,
        largura: 160,
        altura: 80,
        mensagem: "Terminal de segurança. Mensagem criptografada: QOFL."
    },
    {
        tipo: "armario",
        x: 650,
        y: 60,
        largura: 90,
        altura: 150,
        mensagem: "O armário está vazio."
    },
    {
        tipo: "balcao",
        x: 80,
        y: 300,
        largura: 200,
        altura: 60
    },
    {
        tipo: "planta",
        x: 680,
        y: 370,
        largura: 45,
        altura: 45,
        mensagem: "É só uma planta, nada aqui..."
    }
];

const desafioRecepcao = {
    mensagem: "FUGA",
    chave: "LUZ",

    itensNecessarios: [
        "Documento — Chave: LUZ"
    ]
};

const objetosArena = [
    {
        tipo: "octogono",
        x: 245,
        y: 110,
        largura: 310,
        altura: 290
    },
    {
        tipo: "mesa",
        x: 15,
        y: 215,
        largura: 35,
        altura: 120
    },
    {
        tipo: "cinturao",
        x: 20,
        y: 235,
        largura: 25,
        altura: 80,
        mensagem: 'Você encontrou um cinturão de campeão, passado de lutador a lutador através de grandes combates. Ao segurá-lo, é como se a determinação e o esforço humano estivessem materializados em suas mãos. Há uma escrita gravada: "N".',
        item: "Fragmento: N"
    },
    {
        tipo: "armario",
        x: 0,
        y: 440,
        largura: 120,
        altura: 40,
        mensagem: "Você abriu o armário, mas ele está vazio."
    },
    {
        tipo: "armario",
        x: 680,
        y: 440,
        largura: 120,
        altura: 40,
        mensagem: "Há uma letra A gravada no fundo deste armário.",
        item: "Fragmento: A"
    },
    {
        tipo: "computador",
        x: 600,
        y: 23,
        largura: 160,
        altura: 80,
        mensagem: "Terminal de segurança. Mensagem criptografada: PVCRFXW QC DRIGB."
    },
    {
        tipo: "saco",
        x: 740,
        y: 190,
        largura: 28,
        altura: 70,
        mensagem: 'Quando você golpeia o saco, um som seco ecoa pela arena. Por um instante, o barulho parece formar algo estranho: "OC".',
        item: "Fragmento: OC"
    },
    {
        tipo: "saco",
        x: 740,
        y: 280,
        largura: 28,
        altura: 70,
        mensagem: "Você golpeia o saco, mas ele apenas balança de um lado para o outro."
    },
    {
        tipo: "televisao",
        x: 40,
        y: 24,
        largura: 150,
        altura: 60,
        mensagem: 'A televisão exibe uma transmissão misteriosa. Na tela aparecem as letras "CEM" e, logo abaixo, a palavra "ILIA". Talvez essa palavra seja a chave para decifrar as letras. No rodapé da transmissão aparece a ordem das pistas: cinturão, saco de pancadas, armário direito e televisão.',
        item: "Mensagem: CEM | Chave: ILIA"
    }



];

const desafioArena = {
    mensagem: "CHARLES DO BRONX",
    chave: "NOCAUTE",

    itensNecessarios: [
        "Mensagem: CEM | Chave: ILIA",
        "Fragmento: OC",
        "Fragmento: A",
        "Fragmento: N"
    ]
};

const objetosAcademia = [
    {
        tipo: "esteira",
        x: 40,
        y: 65,
        largura: 75,
        altura: 140,
        mensagem: "O painel da esteira indica 12 minutos de corrida."
    },
    {
        tipo: "supino",
        x: 165,
        y: 65,
        largura: 145,
        altura: 140,
        mensagem: "Há uma anotação no banco: 15 repetições.",
        item: "Supino: 15 repetições"
    },
    {
        tipo: "agachamento",
        x: 505,
        y: 65,
        largura: 140,
        altura: 140,
        mensagem: "Uma etiqueta indica 4 repetições.",
        item: "Agachamento: 4 repetições"
    },
    {
        tipo: "computador",
        x: 700,
        y: 65,
        largura: 95,
        altura: 80,
        mensagem: "Terminal da academia."
    },
    {
        tipo: "halteres",
        x: 50,
        y: 315,
        largura: 240,
        altura: 90,
        mensagem: "Uma anotação de rosca direta indica 18 repetições.",
        item: "Rosca direta: 18 repetições"
    },
    {
        tipo: "polia",
        x: 495,
        y: 290,
        largura: 140,
        altura: 125,
        mensagem: "O registro de elevação lateral indica 14 repetições.",
        item: "Elevação lateral: 14 repetições"
    },
    {
        tipo: "ficha",
        x: 665,
        y: 250,
        largura: 110,
        altura: 65,
        mensagem: "A ficha indica a ordem: Supino, Agachamento, Rosca direta e Elevação lateral. Cada número de repetições corresponde a uma letra do alfabeto, começando em A = 0.",
        item: "Ficha: Supino → Agachamento → Rosca direta → Elevação lateral"
    },
    {
        tipo: "planta",
        x: 710,
        y: 390,
        largura: 45,
        altura: 45,
        mensagem: "É só uma planta, nada aqui..."
    }
];

const desafioAcademia = {
    mensagem: "FORCA",
    chave: "PESO",
    modo: "criptografar",

    itensNecessarios: [
        "Supino: 15 repetições",
        "Agachamento: 4 repetições",
        "Rosca direta: 18 repetições",
        "Elevação lateral: 14 repetições",
        
    ]
};

const objetosRingue = [
    {
        tipo: "cartaz",
        x: 35,
        y: 65,
        largura: 125,
        altura: 65,
        mensagem: "O cartaz diz: 'A honra de um campeão nasce em partes. Siga a ordem: banco, luvas, planta.'",
        item: "Ordem das pistas: banco → luvas → xxxxxx"
    },
    {
        tipo: "banco",
        x: 32,
        y: 190,
        largura: 135,
        altura: 48,
        mensagem: "Sobre o banco há uma toalha com as letras HO bordadas.",
        item: "Fragmento: HO"
    },
    {
        tipo: "luvas",
        x: 40,
        y: 325,
        largura: 125,
        altura: 70,
        mensagem: "Nas luvas está marcada a letra N.",
        item: "Fragmento: N"
    },
    {
        tipo: "armarioRingue",
        x: 660,
        y: 65,
        largura: 100,
        altura: 100,
        mensagem: "O armário está vazio."
    },
    {
        tipo: "sacoRingue",
        x: 692,
        y: 220,
        largura: 45,
        altura: 105,
        mensagem: "No saco de pancadas está escrito: 'A mente decide a vitória.'"
    },
    {
        tipo: "planta",
        x: 710,
        y: 390,
        largura: 45,
        altura: 45,
        mensagem: "Você encontra um papel escondido na planta. Nele está escrito: RA.",
        item: "Fragmento: RA"
    },
    {
        tipo: "rival",
        x: 365,
        y: 100,
        largura: 70,
        altura: 90,
        mensagem: "Seu rival está pronto para a luta final."
    },

    // Colisão da corda superior
    {
        tipo: "cordaRingue",
        x: 200,
        y: 60,
        largura: 400,
        altura: 24
    },

    // Colisão da corda esquerda
    {
        tipo: "cordaRingue",
        x: 200,
        y: 84,
        largura: 24,
        altura: 296
    },

    // Colisão da corda direita
    {
        tipo: "cordaRingue",
        x: 576,
        y: 84,
        largura: 24,
        altura: 296
    },

    // Colisão da corda inferior esquerda
    {
        tipo: "cordaRingue",
        x: 224,
        y: 358,
        largura: 128,
        altura: 22
    },

    // Colisão da corda inferior direita
    {
        tipo: "cordaRingue",
        x: 448,
        y: 358,
        largura: 128,
        altura: 22
    }
];

const desafioRingue = {
    chave: "HONRA",

    itensNecessarios: [
        
        "Fragmento: HO",
        "Fragmento: N",
        "Fragmento: RA"
    ],

    rodadas: [
        {
            modo: "criptografar",
            mensagem: "FINTAR JAB"
        },
        {
            modo: "descriptografar",
            mensagem: "CHUTE FRONTAL"
        },
        {
            modo: "descriptografar",
            mensagem: "GANCHO DIRETO"
        },
        {
            modo: "descriptografar",
            mensagem: "DIRETO GANCHO DIRETO"
        },
        {
            modo: "criptografar",
            mensagem: "COTOVELADA FRONTAL COTOVELADA CIMA PARA BAIXO"
        }
    ]
};

const fases = [
    {
        nome: "Recepção",
        objetos: objetosRecepcao,
        desafio: desafioRecepcao,
        posicaoInicial: {
            x: 389,
            y: 450
        }
    },
    {
        nome: "Arena de Combate",
        objetos: objetosArena,
        desafio: desafioArena,
        posicaoInicial: {
            x: 150,
            y: 400
        }
    },
    {
        nome: "Academia",
        objetos: objetosAcademia,
        desafio: desafioAcademia,
        posicaoInicial: {
            x: 388,
            y: 400
        }
    },
    {
        nome: "Ringue Final",
        objetos: objetosRingue,
        desafio: desafioRingue,
        posicaoInicial: {
            x: 388,
            y: 400
        }
    }
];