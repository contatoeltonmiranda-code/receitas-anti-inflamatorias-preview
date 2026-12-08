# Analise da referencia: Renata Brugnera, "Receitas Sem Pensar" (anuncio de 228 dias)

Data: 08/12/2026. Fonte: `8. trafego-pago/Projetos/criativos-receitas-anti-inflamatorias-20261208/referencia/` (somente leitura).
Metodo: ffmpeg scene detection (limiar 0,25, cortes < 0,8 s fundidos), 1 frame por plano, Whisper `small` (faster-whisper, pt), ebur128, phaseCorrelate para estabilidade de camera, leitura visual de todos os planos.
Artefatos: `frames/_sheets/` (folhas de contato), `frames/v1|v2|v3/` (1 frame por plano, nome = numero do plano + segundo de inicio), `frames/chave/` (18 frames-chave), `transcricoes/` (Whisper com tempo por palavra, cortes, planos).
Limite: o audio foi analisado por transcricao, espectrograma e loudness. Eu nao ouvi o arquivo; o que digo sobre trilha e ASMR e inferencia do espectro.

## 1. Veredito em 8 linhas

- Formato: meal prep em primeira pessoa, 111 a 130 s, com 3 a 5 receitas por video e demo do app no meio e no fim.
- Camera 720x1280, 30 fps, H.264 High. Camera quase sempre fixa (celular em suporte, top-down a 45 graus); quem se mexe sao as maos.
- Ritmo: planos de 1,7 s (v1) e 2,1 s (v2) em media; mediana 1,45 s e 1,78 s. Primeiros 15 s: 1,5 s por plano (mais rapido que o resto).
- Gancho dos 3 s e VISUAL (resultado pronto + apresentadora entrando em quadro). Na fala o v1 so convida ("vem comigo preparar os lanches da semana"); o v2 abre com dor ("Chega de ficar sem ideia do que lanchar").
- Texto na tela: UM titulo so, "LANCHES SAUDAVEIS para a semana" + 4 emojis de comida, centro do quadro, de 3 a 10 s (v1) e de 4 a 7,3 s (v2). Sem legenda de fala em nenhum ponto.
- Locucao continua, 205 a 220 palavras/min (3,4 a 3,7 p/s), tom de amiga, 1a pessoa, termina com "beijos". Loudness -14 LUFS, sem pausas.
- Prova = demonstracao + app na tela (10% a 13% do tempo) + corpo da apresentadora. Nao ha depoimento nem numero de vendas.
- CTA falado 2 vezes (meio, no demo do app; fim) e o v2 acrescenta reversao de risco ("7 dias para testar sem nenhum compromisso").

## 2. Ficha tecnica

| Item | video-1 | video-2 | video-3 |
|---|---|---|---|
| Ad ID / inicio | 1625420495397050 / 24/04/2026 | 2097644007841960 / 28/05/2026 | 1937299310263267 / 08/05/2026 |
| Duracao | 111,2 s | 129,8 s | 111,6 s |
| Resolucao / fps | 720x1280 / 30 | 720x1280 / 30 | 720x1280 / 30 |
| Planos (>= 0,8 s) | 64 | 62 | 64 (mesmos do v1) |
| Duracao media do plano | 1,74 s | 2,09 s | igual v1 |
| Planos <= 1,5 s / >= 3 s | 36 / 8 | 26 / 13 | igual v1 |
| Audio | AAC 44,1 kHz estereo ~55 kbps | idem ~58 kbps | idem |
| Loudness integrado | -14,2 LUFS | -14,1 LUFS | -14,2 LUFS |
| Palavras (Whisper) / ritmo | 376 / 3,4 p/s (205 ppm) | 472 / 3,7 p/s (220 ppm) | 387 / 3,5 p/s |
| Receitas mostradas | 3 (rondelli de lasanha, esfirra de batata com 3 recheios, bombom de uva) | 5 (yakisoba, torrada recheada, hamburguer de frango, muffin de banana, pudim) | iguais ao v1 |
| Demo do app | 36,5 a 48,2 s e 101,3 a 106,7 s (17,1 s, 15%) | 67,0 a 80,3 s e 111,8 a 120,1 s (21,6 s, 17%) | iguais ao v1 |

## 3. Estrutura (hook / problema / demonstracao / prova / CTA)

### video-1 (111 s)

| Bloco | Tempo | O que acontece | Fala |
|---|---|---|---|
| Hook visual | 0,0 a 3,7 | close do creme caindo no processador, plano geral com ela entrando e abrindo os bracos | "vem comigo preparar os lanches da semana" |
| Promessa + resultado | 3,7 a 15,2 | flash de 10 planos do resultado (esfirras, marmitas, copos) com o titulo na tela; remate com ela flexionando o biceps | "toda semana eu te mostro cardapios faceis e saudaveis... receitas doces e salgadas para agradar todos os gostos" |
| Problema | implicito | a dor ("o que cozinhar") fica no HEADLINE do anuncio, nao no video | n/a |
| Demonstracao 1 | 15,2 a 36,5 | rondelli de massa de lasanha, depois marmitas prontas | primeira receita, ingredientes, passos |
| Prova / produto | 36,5 a 48,2 | celular em POV: abre o app, categoria "Salgados", receita com ingredientes e modo de preparo | "so entrei no nosso aplicativo... ingredientes, modo de preparo e a informacao nutricional, tudo detalhado" |
| Demonstracao 2 e 3 | 48,2 a 101,3 | esfirra de batata (massa, empanar, 3 recheios), bombom de uva (creme, chocolate, copos) | passos rapidos |
| CTA | 99,8 a 111,2 | plano de 5,4 s do app na mao + ela com a pilha de marmitas, tchau | "o link do nosso aplicativo com mais de 150 receitas... e so clicar no botao aqui embaixo e eu te espero la dentro, beijos" |

### video-2 (130 s)

| Bloco | Tempo | O que acontece | Fala |
|---|---|---|---|
| Hook (dor + resultado) | 0,0 a 4,4 | forma de bolo de banana, garfo no yakisoba, vitrine da bancada, ela entra em quadro | "Chega de ficar sem ideia do que lanchar e vem comigo..." |
| Promessa (cardapio) | 4,4 a 21,3 | titulo na tela; rosto com marmita; torrada aberta; mordida no bolo; botao "Seguir" | enumera as 5 receitas da semana e "essa semana esta imperdivel" |
| Demonstracao | 21,3 a 67,0 | yakisoba passo a passo (frango, macarrao, legumes, molho, montagem na balanca) | "Eu comecei refogando... cozinhei o macarrao que eu ja peso cru..." |
| Prova / produto | 67,0 a 80,3 | app: login, home, sumario; receita de hamburguer | "e so acessar o nosso material super completo... lista de ingredientes, modo de preparo, como armazenar e informacao nutricional" |
| Demonstracao | 80,3 a 111,8 | hamburguer de frango (congelador) e torrada recheada de carne moida (o frame da thumb) | "pode ficar de 60 ate 90 dias... a melhor receita eu deixei para o final" |
| Prova + CTA | 111,8 a 129,8 | app de novo (pagina da receita, nutricional), ela fecha com a pilha de torradas | "7 dias para testar sem nenhum compromisso... e so clicar no botao aqui embaixo... te espero la. Beijos" |

### video-3 (diferencas em relacao ao video-1)

- Mesmo material de imagem: diferenca media de pixel < 1,3/255 em 15 pontos de 0,5 s a 100 s. So muda em 103 a 108 s (pequena diferenca de ~4/255 na tela do app do CTA) e no ultimo segundo (ela anda para fora do quadro, +0,44 s).
- A locucao foi REGRAVADA com palavras diferentes ("lanches" no inicio em vez de "o lanches", "receitas como essa" no fim). O CTA muda: v1 fecha com beneficio ("organizar de vez a sua alimentacao") e v3 fecha com afeto ("espero de todo coracao que tenham gostado e que eu tenha inspirado voces por ai").
- Leitura: a conta roda o MESMO video com locucoes/CTAs diferentes para testar so a voz. Para nos: um video-base, varias locucoes, e barato de produzir.

## 4. Gancho dos 3 primeiros segundos

| | video-1 | video-2 |
|---|---|---|
| 0,0 a 1,2 s | close top-down: colher de requeijao cai sobre ervas no mini processador (textura "satisfying") | forma de silicone vermelha com fatias de bolo de banana, mao segura (frame 0 = resultado) |
| 1,2 a 2,4 s | plano geral da cozinha, 6 marmitas na bancada | garfo gira o yakisoba (close de comida) |
| 2,4 a 3,6 s | ela entra no quadro e abre os bracos, sorrindo | plano geral "cardapio da semana" (marmitas, potes, hamburgueres, torradas, bolo) sem pessoa |
| Fala | "vem comigo preparar o lanches da semana" | "Chega de ficar sem ideia do que lanchar e vem comigo nesse video" |
| Tipo | convite + curiosidade visual | dor + convite + vitrine de resultados |
| Texto | entra em 3,0 s | entra em 4,0 s com blur-in |

Padrao: o PRIMEIRO frame ja e comida pronta ou textura de comida (nunca ingrediente cru nem rosto). O rosto so entra entre 2,5 e 4 s. Zero logo, zero explicacao antes do resultado.

## 5. Texto na tela e legenda

- Titulo unico: "LANCHES SAUDAVEIS" em caixa alta, fonte sans fina desenhada a mao (tracos de giz, condensada), branca, com sombra suave; segunda linha "para a semana" em letra cursiva espacada, bem menor; linha de 4 a 5 emojis de comida logo acima ou abaixo (v1: uva, prato de massa, pizza, folha; v2: brocolis, cenoura, queijo/pao, carne).
- Posicao: centro horizontal, entre 43% e 50% da altura (por cima do prato/maos, sem caixa nem fundo). Largura ~85% do quadro.
- Duracao: v1 de 3,0 a 10,0 s (7 s, sobre 6 planos); v2 de 4,0 a 7,3 s (3,3 s). Depois some e nao volta.
- Overlay de UI falso: botao azul "Seguir" (estilo Instagram, branco bold sobre azul, centro, 47% da altura) de 19,2 a 21,3 s no v2, junto do gesto de "vem aqui" com a mao.
- Legenda de fala: NAO existe em nenhum ponto. Locucao sem legenda (lacuna: perde quem assiste mudo; nossa versao deve ter legenda).
- Texto dentro do app (telas do celular) e a unica outra escrita legivel; serve de prova.

## 6. Audio

- Locucao feminina, gravada limpa, nenhum ruido de cozinha distinguivel por cima (espectrograma: so voz, formantes 200 a 3 kHz, piso baixo continuo). Sem pausas: tempo de fala ativa 110 s em 111 s (v1) e 123 s em 130 s (v2).
- Trilha musical: nao identificada no espectro (pode existir um colchao muito baixo; nao confirmado ao ouvido).
- ASMR: nao e recurso deste anuncio (a voz cobre o som ambiente). Os planos "satisfying" sao so visuais (swirl do creme, queijo esticando).
- Tom: amiga animada, 1a pessoa ("eu coloquei", "por aqui"), vocabulario simples, muito "super", sorriso na voz; mais rapido que o padrao de 2,5 p/s (3,4 a 3,7 p/s).
- Mix: -14 LUFS, pico em 0 dB (limitado, "alto" no feed), AAC baixo bitrate.

## 7. Camera, luz, cenario, figurino

- Camera: 100% dos planos de bancada com camera apoiada (deslocamento medido entre inicio e fim do plano ate 2 px em 46 dos 63 planos de 1,6 s ou mais medidos; os outros 17 sao rostos, telas de celular e trocas de assadeira). Sem zoom, sem pan, sem slow motion, sem transicao (corte seco). Handheld so nos rostos e na tela do celular.
- Enquadramento: 3 familias. (a) top-down a 45 graus na bancada (maioria); (b) close de comida a 20 a 30 cm; (c) plano medio frontal da apresentadora, na altura do peito, com a cozinha atras.
- Maos: sempre 1 ou 2 maos em acao, unhas verde-oliva (v1) e nude (v2), pulseira/relogio no pulso. O rosto aparece em 3 momentos no v1 e 5 no v2 (4 deles nos primeiros 21 s).
- Luz: luz natural de janela, high-key, contraste baixo, brancos levemente estourados; v2 com grade mais quente e saturada (laranja). Pele e comida bem saturadas.
- Cenario: cozinha real, bancada de granito preto, frente branca, pastilhas de vidro bege, utensilios de silicone vermelhos, vasos de planta, geladeira preta com imas. Nao e estudio.
- Figurino: top esportivo (lilas, preto, magenta) + legging; apresentadora jovem, ruiva, fitness. Ganchos de publico: emagrecer e ganhar massa (texto principal).

## 8. Lista de planos com tempo

Numeracao = planos fundidos (cortes < 0,8 s agrupados). Frame de cada plano: `frames/v1/sNN_*.jpg`, `frames/v2/sNN_*.jpg`.

### video-1

| Plano | Tempo (s) | Enquadramento e movimento | Maos / rosto | Close de comida / ASMR / nota |
|---|---|---|---|---|
| 1 | 0,0-1,1 | top-down 45 graus, fixo, mini processador | maos; colher de requeijao cai sobre ervas | close cremoso (gancho visual) |
| 2 | 1,1-3,7 | plano geral fixo, cozinha clara, 6 marmitas | ROSTO: entra e abre os bracos, sorri | fala: "vem comigo preparar..." |
| 3-9 | 3,7-13,6 | 7 flashes de 1 a 1,8 s: esfirras na assadeira, marmitas, massa na tabua, esfirras abertas, copos de sobremesa; fixos | maos | texto titulo 3,0-10,0 s |
| 10 | 13,6-15,2 | plano medio frontal fixo (mesma cozinha) | ROSTO: flexiona o biceps, boca aberta, olha a camera | fecha o gancho |
| 11-16 | 15,2-28,6 | tabua de madeira, 45 graus fixo: massa de lasanha, requeijao, molho, enrolar, faca corta (close), marmita | maos | close do corte do rolinho |
| 17-20 | 28,6-36,5 | marmitas prontas; batata e farinha de aveia na tigela de aco, garfo amassa | maos | planos de 1,9 a 3,2 s |
| 21-25 | 36,5-48,2 | DEMO DO APP: POV de cima, celular na mao sobre pufe cinza, polegar rola | so mao | tela: home, "Salgados", receita com ingredientes e modo de preparo |
| 26-37 | 48,2-65,0 | massa: amassar, porcionar 60 g, empanar em farinha de milho (tigela petroleo), abrir o disco | maos (unhas verde-oliva) | 12 planos em 17 s, o trecho mais rapido |
| 38-42 | 65,0-70,5 | carne moida crua com tomate e cebola, ervas + requeijao no processador (repete o plano 1), espalhar o creme verde | maos, torso | reaproveita o plano de abertura |
| 43-44 | 70,5-74,3 | zigue-zague de creme branco sobre esfirras; saquinho zip | maos | close "satisfying" |
| 45-55 | 74,3-96,3 | sobremesa: iogurte, leite em po, chocolate branco, bater, cacau, chocolate derretido; swirl marrom | maos | plano 55 (2,9 s fixo) e o ASMR visual do swirl; pote de iogurte COM marca visivel |
| 56-59 | 96,3-101,3 | copos alinhados, camadas de creme, uva verde e creme de chocolate; plano medio na altura da bancada | maos, torso | repeticao ritmica (4 copos) |
| 60 | 101,3-106,7 | DEMO DO APP 2, o plano mais longo (5,4 s) | so mao | fala o CTA com "mais de 150 receitas" |
| 61 | 106,7-108,5 | maos fecham potes de vidro com tampa de bambu | maos | |
| 62-64 | 108,5-111,2 | plano medio frontal: segura 6 marmitas empilhadas, sorri, acena e sai de quadro | ROSTO 3 s | "te espero la dentro, beijos" |

### video-2

| Plano | Tempo (s) | Enquadramento e movimento | Maos / rosto | Close de comida / ASMR / nota |
|---|---|---|---|---|
| 1 | 0,0-1,2 | top-down, fixo | maos seguram forma de silicone vermelha com bolo de banana | frame 0 ja e resultado |
| 2 | 1,2-2,4 | close, fixo | garfo gira o yakisoba | close de comida |
| 3 | 2,4-3,6 | plano geral fixo da bancada: 6 marmitas rosa, 4 potes de pudim, hamburgueres, torradas com queijo, bolo | sem pessoa | vitrine "cardapio da semana" |
| 4 | 3,6-4,4 | mesmo plano | ROSTO: entra, gesticula | texto entra em 4,0 s (blur-in) |
| 5-6 | 4,4-7,7 | macarrao cru na panela, molho sobre legumes, mao fecha marmita | maos | texto ativo ate 7,3 s |
| 7 | 7,7-10,1 | plano medio frontal | ROSTO: segura a marmita de yakisoba e olha a camera | 2,4 s |
| 8-9 | 10,1-12,8 | airfryer com torrada com queijo; torrada partida ao meio | maos | MONEY SHOT: queijo derretido e carne moida (frame da thumb) |
| 10 | 12,8-14,5 | colher espalha mistura em forma com filme | maos | |
| 11 | 14,5-16,0 | plano medio, handheld | ROSTO: morde o bolo de banana e mostra a camera | reacao |
| 12-13 | 16,0-19,2 | pudins em banho-maria; pudim com calda de caramelo e colher | maos | close |
| 14 | 19,2-21,3 | plano geral da bancada, de novo | ROSTO: gesto de "vem"; botao "Seguir" | CTA de seguir |
| 15-24 | 21,3-44,9 | yakisoba: abre o frango, tempero, frigideira (plano 17 tem 7,2 s, o mais longo), macarrao, cebola, brocolis | maos | sem rosto |
| 25-35 | 44,9-67,0 | cenoura, molho shoyu com amido, mexe; marmitas na balanca; macarrao com garra; frango por cima; abre o frango moido | maos | |
| 36-39 | 67,0-80,3 | DEMO DO APP: icone amarelo, home, "Lanches que parecem Delivery", sumario, pagina do hamburguer | so mao | 13 s seguidos de app |
| 40-46 | 80,3-92,6 | hamburguer de frango: tempero, mistura, forma na balanca, filme, pilha | maos | |
| 47-54 | 92,6-111,8 | torrada recheada: fatias de pao integral, afunda o centro, requeijao, carne moida (close), cebola caramelizada com pinca, cheddar | maos | trecho da thumb |
| 55-56 | 111,8-120,1 | DEMO DO APP 2: pagina da receita (ingredientes, modo de preparo, congelador/geladeira, informacao nutricional) | so mao | "7 dias para testar sem compromisso" |
| 57-61 | 120,1-127,9 | embala torradas com filme, airfryer, fecha marmita | maos | |
| 62 | 127,9-129,8 | plano medio frontal | ROSTO: pilha de torradas embaladas, sorri | "Te espero la. Beijos." |

## 9. Ritmo de cortes

| Faixa | v1 planos / media | v2 planos / media |
|---|---|---|
| 0 a 15 s | 10 / 1,5 s | 11 / 1,45 s |
| 15 a 35 s | 9 / 2,3 s | 9 / 2,1 s |
| 35 a 100 s | 40 / 1,6 s | 29 / 2,3 s |
| 100 s ao fim | 5 / 2,0 s | 13 / 2,2 s |

Leitura: abre rapido (flash de resultados), desacelera no "como se faz" e acelera de novo nas demonstracoes repetitivas (empanar, montar copos). O app recebe os planos mais longos (4 a 13 s) para dar tempo de ler a tela.

## 10. O que a referencia faz e a nossa versao deve copiar

1. Primeiro frame = comida pronta, em close (nunca ingrediente cru). Resultado antes do "como".
2. Titulo unico de 3 a 4 s no centro, branco, manuscrito, + emojis; depois silencio visual.
3. Vitrine de resultados (varios pratos) como plano geral de abertura.
4. Rosto so 3 vezes: entrada (2,5 a 4 s), reacao no meio, fecho com sorriso.
5. Demo do produto em POV (celular na mao) aos 30% a 35% e de novo no CTA.
6. CTA falado duas vezes, com "botao aqui embaixo", e despedida calorosa.
7. Locucao em 1a pessoa, tom de amiga, sem jargao.
8. Mesma imagem + locucoes diferentes = teste barato (video-3).

## 11. O que NAO copiar

- Duracao de 111 a 130 s e 3 a 5 receitas: nossa meta e 30 a 45 s e UMA receita por criativo (a variedade vira "mais de 500 receitas" na fala).
- Marca de terceiros visivel (iogurte). Nossos prompts proibem logo e marca.
- Dor/saude pessoal na fala. A referencia usa "emagrecer" no texto principal; para nos (Meta + UE) nada de atributo pessoal de saude nem promessa de resultado. Ver `riscos-compliance.md` do projeto de copy (R6, R8, R12).
- Ausencia de legenda: a nossa versao leva legenda (SRT, 2 linhas, 42 caracteres) porque o feed e assistido mudo.
- Locucao a 3,5 p/s: usamos ~2,5 p/s no roteiro (FR e mais denso em silabas e queremos clareza para o publico 45 a 65).
- Persona de IA sem aviso: obrigatorio "Images virtuelles" (R8).

## 12. Pos-producao sugerida (nossos 3 criativos)

1. Gerar os clipes no Veo 3 (9:16, 8 s, audio nativo ligado, so som ambiente), cortar cada um para a duracao da cena do roteiro.
2. Locucao FR separada (Voicebox/ElevenLabs a definir pelo Elton), mix a -14 LUFS, SFX do Veo em -12 dB abaixo da voz.
3. Titulo animado (blur-in) em 1,5 a 3 s, legenda SRT, tag "Images virtuelles" fixa em toda a duracao.
4. Telas verdes dos tablets/celulares trocadas por print real do espace membre (rastreio simples).
5. Export 1080x1920, 30 fps, H.264, AAC 192 kbps, `-movflags +faststart`.
