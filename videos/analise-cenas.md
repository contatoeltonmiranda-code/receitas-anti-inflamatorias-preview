# Analise das cenas Veo (08/12/2026)

Metodo: frames a cada 0,5 s (folhas rotuladas em `frames/`), varredura a 24 fps de verde de chroma e de saltos de imagem (`frames/scan.json`, `scripts/scan_clip.py`), e frames a cada 0,15-0,25 s nos trechos duvidosos (`frames/f/`). Fontes: 720x1280, 24 fps, 7,9 s cada. Nenhuma tela verde foi substituida: os trechos com verde foram so removidos.

Legenda da decisão: **USADO** = entrou na montagem; **CORTADO** = fora; tempos em segundos do clipe original.

## Criativo B - Galette de sarrasin (pasta `cenas/B`)

| Clipe | Intervalo | Problema | Decisão |
|---|---|---|---|
| Woman_scrolling_on_tablet (35644021) | 0-7,9 | Tablet com tela verde chroma o clipe inteiro; xicara surge do nada em 4,5 s e a galette muda de lugar | CORTADO (clipe inteiro) |
| Woman_eating_galette_with_coffee (211ffc77) | 0-0,4 | Rosto inteiro da cozinheira (roteiro v2 pede sem rosto; exigiria tag "Images virtuelles") | CORTADO |
| | 0,4-0,9 | Pedaco da galette levanta como aba e some no quadro seguinte (objeto aparece/some) | CORTADO |
| | 1,0-4,9 | Rosto: boca e mastigação com formato estranho (2,5-4,5 s); a galette nunca diminui | CORTADO |
| | 5,0-7,3 | Prato em close, sem rosto, sem erro | USADO |
| | 7,4-7,9 | Manga entra no canto direito | CORTADO |
| Woman_cooking_galette_in_kitchen (cdeb13b6) | 0-0,9 | Quebra do ovo ok, mas salta para gema ja na frigideira (0,9-1,2 s morph) | CORTADO |
| | 1,2-2,3 | Fio de clara pendurado sem mao (1,4-2,2 s) | CORTADO |
| | 2,3-5,7 | Frigideira, espatula, dobra da galette; maos ok | USADO |
| | 5,8 | Mao borrada saindo | CORTADO |
| | 5,9-6,7 | Galette dobrada parada | USADO (so como "respiro") |
| | 6,75-7,9 | Faca fura a gema, gema escorre (gancho) | USADO |
| Woman_cooking_galette_in_kitchen (2960ef91) | 0-2,0 | Tampa surge do nada, maos seguram casca em cima do botao da tampa, ovo ja frito enquanto quebra outro | CORTADO |
| | 2,0-2,4 | Tampa saindo com vapor | CORTADO |
| | 2,5-4,6 | Galette na frigideira com vapor | USADO |
| | 4,75-5,9 | Galette no prato, espatula sai | USADO |
| | 6,0-7,9 | Moedor de pimenta sobre a gema | USADO |
| Woman_cooking_galette_in_kitchen (fdb78eab) | 0-2,9 | Concha de massa na frigideira | USADO (0-2,1) |
| | 3,0-3,6 | Fusão fantasma massa crua / crepe cozido (dupla exposição) | CORTADO |
| | 3,65-4,3 | Crepe rendado dourado | USADO |
| | 4,4-4,9 | Sobreposição translucida do pote e da tabua | CORTADO |
| | 5,0-7,3 | Espatula, espinafre sobre o crepe (vista de cima) | USADO |
| | 7,35-7,9 | Maos translucidas/borradas | CORTADO |
| Woman_cooking_in_kitchen (ab59c016) | 0-2,3 | Pegar farinha com a concha | USADO |
| | 2,4-3,7 | Agua na farinha | USADO |
| | 3,8-4,8 | Duas aliancas na mesma mao (continuidade da cozinheira) | CORTADO |
| | 4,9-7,9 | Batedor, massa em fita | USADO |

## Criativo 3 - Ancoragem de custo (pasta `cenas/3`)

| Clipe | Intervalo | Problema | Decisão |
|---|---|---|---|
| Woman_clearing_counter (98c7cdda) | 0-7,9 | Celular verde (0-2 s) e tablet verde (2-7,9 s) | CORTADO (clipe inteiro) |
| Woman_preparing_food (f1c27703) | 0-2,4 | Prato de frango e cenoura em close, sem erro | USADO (gancho e reprise final) |
| | 2,5-7,9 | Celular com tela verde (tom oliva, no canto inferior direito) em todo o trecho | CORTADO |
| Woman_cooking_chicken (b4b35737) | 0-1,9 | Rotulos dos potes com texto ficticio ilegivel e logo vermelho | CORTADO |
| | 2,5-4,5 | Frango na frigideira; ralador aparece cortado no topo do quadro (2,5-3,6 s) | USADO (2,6-4,5; falha so na borda) |
| | 4,6-7,9 | Ralando cenoura, suco de limao; maos ok | USADO |
| Woman_plating_salad (ce9526ac) | 0-1,3 | Queixo/boca da cozinheira no topo do quadro | USADO com recorte de topo (sem rosto) |
| | 1,5-2,3 | Mao toca o celular no tripe (gesto sem sentido) | CORTADO |
| | 2,45-3,75 | Maos montam a salada | USADO |
| | 3,8-4,7 | Maos borradas saindo | CORTADO |
| | 4,71-7,9 | Celular com tela verde | CORTADO |
| Woman_preparing_food (29e10db7) | 0-4,33 | Tablet com tela verde | CORTADO |
| | 4,38-4,45 | Corte duro | CORTADO |
| | 4,45-7,9 | Garfo levanta meio ovo da salada de batata (batata inteira parece tangerina; leve) | USADO |
| Woman_unpacking_food (1f5369eb) | 0-1,8 | Desembalando refeição pronta (papel duplicado, leve) | USADO |
| | 1,85-2,1 | Dissolve fantasma para o prato | CORTADO |
| | 2,2-4,3 | Prato caseiro e bandeja saindo | USADO |
| | 4,4-7,9 | Tablet com tela verde | CORTADO |

## Criativo 5 - Curiosidade (pasta `cenas/5`)

| Clipe | Intervalo | Problema | Decisão |
|---|---|---|---|
| Woman_cooking_ratatouille (25969992) | 0-1,9 | Cortando legumes | USADO |
| | 2,0-2,4 | Transição | CORTADO |
| | 2,5-4,7 | Panela de ratatouille | USADO |
| | 5,0-6,6 | Quebrando ovos na panela | USADO |
| | 6,7-7,9 | Fios de clara no ar sem mao, tampa preta surge na direita | CORTADO |
| Woman_cooking_ratatouille (6072ac5d) | 0-2,7 | Duas colheres se fundem em formato de coração, fio de liquido cai do nada | CORTADO |
| | 2,85-4,95 | Geladeira aberta, mao pega ingrediente (itens mudam de prateleira de 3,5 para 4,0 s; leve) | USADO |
| | 5,1-7,6 | Berinjela, abobrinha e tomate na tabua | USADO |
| Woman_preparing_food (5d20baf1) | 0-2,6 | Amassando batata-doce com garfo | USADO |
| | 3,0-4,7 | Cobrindo as lentilhas com o pure | USADO |
| | 4,8-7,9 | Painel do forno com texto gerado ("5:16 / de Provence") e troca do prato | CORTADO |
| Woman_removing_dish_from_oven (fb929610) | 0-1,4 | Forno vazio, prato entra | CORTADO |
| | 1,5-3,85 | Parmentier dourado saindo do forno, vapor | USADO (gancho e final) |
| | 3,9-4,3 | Dissolve fantasma | CORTADO |
| | 4,33-7,9 | Tablet com tela verde | CORTADO |
| Woman_scooping_sweet_potato_parmentier (7ccacd9b) | 0-0,95 | Prato dourado; relevo com letras no prato | CORTADO |
| | 0,96-3,8 | Celular com tela verde | CORTADO |
| | 3,5-3,9 | Fusão fantasma | CORTADO |
| | 4,0-7,7 | Colher serve o parmentier | USADO com recorte inferior (esconde o relevo com letras do prato) |
| | 7,7-7,9 | Mao entra no canto | CORTADO |
| Woman_stacking_ready-meal_trays (fc95475e) | 0-1,0 | Pilha de bandejas com etiqueta/codigo de barras com texto | CORTADO |
| | 1,0-1,3 | Bandeja borrada entrando | CORTADO |
| | 1,3-3,9 | Descascando o filme da bandeja | USADO |
| | 4,0-4,6 | Bandeja aberta, mao | CORTADO (sobra) |
| | 4,71-7,9 | Celular com tela verde sobre a sacola | CORTADO |

Observações: microtextos ilegiveis de fundo (marca na porta da geladeira, "28 cm" na tabua da frigideira) ficaram, por serem pequenos e inevitaveis sem zoom pesado. O Veo entregou pouco material limpo (cerca de 25 s por criativo); por isso os cortes rodam a 0,7-0,9x (câmera lenta suave com mistura de frames) e a última cena reutiliza o gancho.

## Ajustes de roteiro (para casar com as cenas que sobraram e com a oferta atual)

- **B (v1):** a cena do tablet saiu, então "j'ouvre mon recueil sur la tablette" virou "Cette recette est dans mon recueil, avec plus de 500 autres". "Quand les bords se décollent, on retourne" virou "Quand les bords dorent" (não ha virada nos clipes). "On couvre trois minutes" saiu (a tampa era erro). Oferta nova no fim: 19,90 €, paiement unique, accès immédiat, 6 bonus, 14 jours de garantie. Conferido: o roteiro v1 do B não tinha preço nem garantia antigos (so "sans sucre ajouté, sans gluten").
- **3:** o cartão de preço no tablet saiu (tela verde); o preço 19,90 € fica na fala e na legenda em destaque. Cortado "Faites le calcul de tête" e a frase de abonnement foi encurtada para caber nas cenas. Final: "et quatorze jours de garantie" no lugar de "pour demander le remboursement" (o Gemini pronunciou mal "quatorze jours pour" na 1a tentativa).
- **5:** cortado "Vous payez cher une nourriture qui ne cale pas, puis vous retournez à la livraison du jeudi" (não ha cenas de entrega) e "avec des options sans gluten et sans lactose".
