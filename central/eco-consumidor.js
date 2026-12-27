/* Central de Estudos — Economia e Finanças Públicas › Teoria do consumidor. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'eco-consumidor', revisado: '2026-12-27',
  fontes: 'Teoria do consumidor em resumo nosso, conferida em material de estudo; situações e contas próprias',
  resumo: [
    { t: '💰 Restrição orçamentária', ini: 'o dinheiro é limitado. A restrição orçamentária mostra tudo o que dá para comprar com ele.', h: `
      <p><b>preço 1 × quantidade 1 + preço 2 × quantidade 2 = renda</b></p>
      <p><b>Exemplo:</b> renda 60, lanche a 10 e suco a 5. Só lanches: <b>6</b>. Só sucos: <b>12</b>. Ou uma mistura.</p>
      <p><b>Inclinação da reta</b>, sem o sinal: preço 1 ÷ preço 2, com o bem 1 no eixo horizontal. No exemplo, 10 ÷ 5 = <b>2</b>: um lanche custa 2 sucos.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>O que muda</th><th>A reta</th></tr></thead><tbody>
      <tr><td><b>Renda</b></td><td>Desloca-se <b>em paralelo</b></td></tr>
      <tr><td>Preço de <b>um</b> bem</td><td><b>Gira</b></td></tr>
      <tr><td>Preços e renda, na <b>mesma proporção</b></td><td><b>Não muda</b></td></tr></tbody></table></div>` },
    { t: '❤️ Preferências e curvas de indiferença', ini: 'uma curva de indiferença junta combinações que agradam do mesmo jeito. Para a pessoa, tanto faz.', h: `
      <p><b>Curva de indiferença:</b> cestas com a <b>mesma satisfação</b>.</p>
      <ul><li>Mais <b>longe da origem</b>: satisfação maior.</li><li>Elas <b>não se cruzam</b>.</li><li>Em geral, <b>descem</b> e são curvas para dentro (convexas).</li></ul>
      <p><b>Taxa marginal de substituição (TMS):</b> quanto a pessoa aceita <b>abrir mão</b> de um bem para ter mais uma unidade do outro, sem ganhar nem perder satisfação.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Bens</th><th>Curva</th></tr></thead><tbody>
      <tr><td><b>Substitutos</b> perfeitos</td><td><b>Reta</b>: a troca é constante</td></tr>
      <tr><td><b>Comple&shy;mentares</b> perfeitos</td><td>Forma de <b>L</b>, como pé direito e pé esquerdo do sapato</td></tr></tbody></table></div>
      <p><b>Premissas:</b> sabe comparar as cestas (completude), é coerente (transitividade) e prefere <b>mais a menos</b>.</p>` },
    { t: '😋 Utilidade', ini: 'utilidade é o nome da satisfação que o consumo traz.', h: `
      <ul><li><b>Total:</b> toda a satisfação somada.</li><li><b>Marginal:</b> o que a <b>última unidade</b> acrescentou.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Fatias de bolo</th><th>Total</th><th>Marginal</th></tr></thead><tbody>
      <tr><td>1</td><td>8</td><td>8</td></tr>
      <tr><td>2</td><td>13</td><td><b>5</b></td></tr>
      <tr><td>3</td><td>13</td><td><b>0</b></td></tr></tbody></table></div>
      <p><b>Utilidade marginal decrescente:</b> cada unidade a mais agrada <b>menos</b> que a anterior.</p>
      <p><b>Total máxima:</b> quando a marginal chega a <b>zero</b>.</p>
      <p><b>Cardinal × ordinal:</b> a cardinal dá um <b>número</b> à satisfação; a ordinal só a põe em <b>ordem</b>. As curvas de indiferença bastam-se com a ordem.</p>` },
    { t: '🎯 A melhor escolha', ini: 'a pessoa quer a maior satisfação possível, mas sem passar da renda.', h: `
      <p><b>No gráfico:</b> é o ponto em que a reta do orçamento <b>encosta</b> na curva de indiferença mais alta possível.</p>
      <p><b>Condição, na escolha comum, com os dois bens:</b></p>
      <ul><li>TMS = <b>preço 1 ÷ preço 2</b>;</li><li>utilidade marginal por real <b>igual</b> nos dois bens.</li></ul>
      <p><b>Se um bem rende mais por real,</b> compre <b>mais dele</b>.</p>
      <p><b>Cobb-Douglas:</b> utilidade como x<sup>a</sup> × y<sup>b</sup>. A fatia da renda gasta em x é <b>a ÷ (a + b)</b>.</p>
      <p><b>Exemplo:</b> utilidade x × y³ e renda 80. Em x: 1/4 de 80 = <b>20</b>. Em y: <b>60</b>.</p>
      <p><b>Exceção:</b> com substitutos perfeitos, pode valer a pena comprar <b>só um</b> dos bens. É a solução de canto.</p>` },
    { t: '🔀 Efeitos substituição e renda', ini: 'quando um preço cai, acontecem duas coisas: o bem fica barato perto dos outros, e o dinheiro rende mais.', h: `
      <ul><li><b>Efeito substituição:</b> troca pelo bem que ficou <b>relativamente mais barato</b>.</li><li><b>Efeito renda:</b> mudança do <b>poder de compra</b>.</li></ul>
      <p><b>Quando o preço cai, o consumo do bem:</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Bem</th><th>Substi&shy;tuição</th><th>Renda</th><th>Total</th></tr></thead><tbody>
      <tr><td><b>Normal</b></td><td>Sobe</td><td>Sobe</td><td><b>Sobe</b></td></tr>
      <tr><td><b>Inferior</b> comum</td><td>Sobe</td><td>Cai pouco</td><td><b>Sobe</b></td></tr>
      <tr><td><b>Giffen</b></td><td>Sobe</td><td>Cai <b>muito</b></td><td><b>Cai</b></td></tr></tbody></table></div>
      <p><b>Giffen:</b> é um bem inferior em que o efeito renda <b>vence</b>. Preço e consumo andam <b>juntos</b>. Todo Giffen é inferior, mas nem todo inferior é Giffen.</p>
      <p><b>Curva de Engel:</b> liga a <b>renda</b> à quantidade consumida. Sobe no bem normal e desce no inferior.</p>` }
  ],
  bizus: ['Renda desloca; preço de um bem gira.', 'Curvas de indiferença nunca se cruzam.', 'Total no máximo, marginal no zero.', 'No ótimo, cada real rende igual.', 'Giffen: preço e consumo andam juntos.'],
  jogos: [
    { id: 'ya-j1', tipo: 'liga', t: 'O que acontece com a reta do orçamento?', op: ['Desloca em paralelo', 'Gira', 'Não muda'], itens: [
      { q: 'A renda caiu', r: 0, e: 'Os preços são os mesmos.' }, { q: 'Só um bem ficou mais caro', r: 1, e: 'Muda um dos lados.' }, { q: 'Renda e preços dobraram', r: 2, e: 'O poder de compra é o mesmo.' }] },
    { id: 'ya-j2', tipo: 'liga', t: 'Qual é a forma da curva?', op: ['Reta', 'Forma de L'], itens: [
      { q: 'Duas marcas iguais para a pessoa', r: 0, e: 'São substitutos perfeitos.' }, { q: 'Parafuso e porca', r: 1, e: 'Um só serve com o outro.' }] },
    { id: 'ya-j3', tipo: 'liga', t: 'Total ou marginal?', op: ['Total', 'Marginal'], itens: [
      { q: 'Satisfação com o último copo de água', r: 1, e: 'Olha só a última unidade.' }, { q: 'Satisfação com todos os copos', r: 0, e: 'Soma tudo.' }] },
    { id: 'ya-j4', tipo: 'liga', t: 'O que fazer?', op: ['Comprar mais A', 'Manter'], itens: [
      { q: 'A rende 5 por real, e B rende 2', r: 0, e: 'O dinheiro rende mais em A.' }, { q: 'A e B rendem 3 por real', r: 1, e: 'É a melhor escolha.' }] },
    { id: 'ya-j5', tipo: 'liga', t: 'O preço caiu. O consumo:', op: ['Sobe', 'Cai'], itens: [
      { q: 'Bem normal', r: 0, e: 'Os dois efeitos ajudam.' }, { q: 'Bem de Giffen', r: 1, e: 'O efeito renda vence.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['orc', 'Restrição orçamentária'], ['pre', 'Preferências e curvas de indiferença'], ['uti', 'Utilidade'], ['esc', 'A melhor escolha'], ['efe', 'Efeitos substituição e renda']],
  tec: [],
  cards: [
    { id: 'ya-c1', f: 'O que é a restrição orçamentária?', v: 'O que a <b>renda</b> permite comprar<br>p₁q₁ + p₂q₂ = renda' },
    { id: 'ya-c2', f: 'Inclinação da reta do orçamento?', v: 'preço 1 <b>÷</b> preço 2' },
    { id: 'ya-c3', f: 'O que move a reta do orçamento?', v: '• Renda: <b>desloca</b> em paralelo<br>• Um preço: <b>gira</b>' },
    { id: 'ya-c4', f: 'O que é a curva de indiferença?', v: 'Cestas com a <b>mesma satisfação</b><br>Elas não se cruzam' },
    { id: 'ya-c5', f: 'O que é a TMS?', v: 'Quanto se aceita <b>trocar</b> de um bem por outro, com a mesma satisfação' },
    { id: 'ya-c6', f: 'Substitutos e complementares perfeitos?', v: '• Substitutos: <b>reta</b><br>• Complementares: <b>L</b>' },
    { id: 'ya-c7', f: 'O que é utilidade?', v: 'A <b>satisfação</b> com o consumo' },
    { id: 'ya-c8', f: 'O que é utilidade marginal?', v: 'O que a <b>última unidade</b> acrescenta<br>Em regra, <b>decresce</b>' },
    { id: 'ya-c9', f: 'Quando a utilidade total é máxima?', v: 'Quando a marginal é <b>zero</b>' },
    { id: 'ya-c10', f: 'Qual é a melhor escolha no gráfico?', v: 'Onde a reta <b>encosta</b> na curva mais alta<br>TMS = preço 1 ÷ preço 2' },
    { id: 'ya-c11', f: 'Um bem rende mais por real. E agora?', v: 'Compre <b>mais</b> dele' },
    { id: 'ya-c12', f: 'Cobb-Douglas: quanto se gasta em x?', v: 'a <b>÷</b> (a + b) da renda' },
    { id: 'ya-c13', f: 'Efeito substituição × efeito renda?', v: '• Substituição: preço <b>relativo</b><br>• Renda: <b>poder de compra</b>' },
    { id: 'ya-c14', f: 'O que é bem de Giffen?', v: 'Inferior em que o efeito renda <b>vence</b><br>Preço sobe, consumo <b>sobe</b>' },
    { id: 'ya-c15', f: 'O que mostra a curva de Engel?', v: '<b>Renda</b> × quantidade' }
  ],
  questoes: [
    { id: 'ya-ce01', b: 'Cebraspe', tipo: 'CE', s: 'orc', d: 3, k: 'ya-c3', pg: 'c', q: 'Se apenas a renda do consumidor aumenta, a sua reta orçamentária gira em torno de um dos eixos.', gab: 'E', x: ['gira em torno de um dos eixos', 'desloca-se em paralelo para fora'], com: '<b>O correto seria:</b> o giro ocorre quando muda o <b>preço</b> de um dos bens.' },
    { id: 'ya-ce02', b: 'Cebraspe', tipo: 'CE', s: 'orc', d: 2, k: 'ya-c1', q: 'Com renda de 100 e preços de 20 e 10, a cesta com 3 unidades do primeiro bem e 4 do segundo esgota a renda do consumidor.', gab: 'C', com: '3 × 20 + 4 × 10 = 60 + 40 = <b>100</b>.' },
    { id: 'ya-ce03', b: 'Cebraspe', tipo: 'CE', s: 'pre', d: 2, k: 'ya-c4', q: 'Pelas premissas usuais da teoria do consumidor, as curvas de indiferença não se cruzam.', gab: 'C', com: 'Se cruzassem, a mesma cesta teria <b>duas satisfações</b> diferentes.' },
    { id: 'ya-ce04', b: 'Cebraspe', tipo: 'CE', s: 'pre', d: 3, k: 'ya-c6', pg: 'c', q: 'Dois bens que são complementares perfeitos têm curvas de indiferença em linha reta.', gab: 'E', x: ['linha reta', 'forma de L'], com: '<b>O correto seria:</b> a linha reta é própria dos <b>substitutos</b> perfeitos.' },
    { id: 'ya-ce05', b: 'Cebraspe', tipo: 'CE', s: 'uti', d: 2, k: 'ya-c8', q: 'Pela utilidade marginal decrescente, cada unidade adicional de um bem acrescenta menos satisfação do que a anterior.', gab: 'C', com: 'O primeiro copo de água vale <b>mais</b> que o quinto.' },
    { id: 'ya-ce06', b: 'Cebraspe', tipo: 'CE', s: 'uti', d: 3, k: 'ya-c9', pg: 'i', q: 'A utilidade total atinge o seu máximo quando a utilidade marginal é também máxima.', gab: 'E', x: ['também máxima', 'igual a zero'], com: '<b>O correto seria:</b> enquanto a marginal é positiva, a total <b>ainda cresce</b>.' },
    { id: 'ya-ce07', b: 'Cebraspe', tipo: 'CE', s: 'esc', d: 3, k: 'ya-c10', q: 'Na escolha ótima com quantidades positivas dos dois bens e curvas de indiferença suaves e convexas, a taxa marginal de substituição é igual à razão entre os preços.', gab: 'C', com: 'É o ponto em que a reta <b>encosta</b> na curva.' },
    { id: 'ya-ce08', b: 'Cebraspe', tipo: 'CE', s: 'efe', d: 3, k: 'ya-c14', pg: 'x', q: 'Todo bem inferior é um bem de Giffen.', gab: 'E', x: ['Todo bem inferior é um bem de Giffen', 'Nem todo bem inferior é um bem de Giffen'], com: '<b>O correto seria:</b> só é de Giffen o bem inferior em que o efeito renda <b>supera</b> o efeito substituição.' },
    { id: 'ya-ce09', b: 'Cebraspe', tipo: 'CE', s: 'efe', d: 3, k: 'ya-c13', q: 'Quando o preço de um bem normal cai, o efeito substituição e o efeito renda aumentam o consumo desse bem.', gab: 'C', com: 'Os dois efeitos andam no <b>mesmo sentido</b>.' },
    { id: 'ya-fgv01', b: 'FGV', tipo: 'ME', s: 'orc', d: 3, k: 'ya-c1', pg: 'k-kkk', q: 'Um consumidor tem renda de 240. O bem A custa 30, e o bem B custa 20. Se ele comprar 4 unidades de A e gastar todo o restante em B, comprará, de B, a quantidade de:',
      alt: ['4;', '6;', '8;', '12;', '18.'], gab: 1, com: 'Sobram 240 − 4 × 30 = 120. Então, 120 ÷ 20 = <b>6</b>.', ex: ['Dividiu 120 por 30.', '', 'Dividiu a renda toda por 30.', 'Dividiu a renda toda por 20.', 'Somou 120, em vez de subtrair.'] },
    { id: 'ya-fgv02', b: 'FGV', tipo: 'ME', s: 'esc', d: 3, k: 'ya-c12', pg: 'k-kkk', q: 'Um consumidor tem utilidade igual a x × y e renda de 200. O preço de x é 10, e o de y é 5. A quantidade ótima de x é:',
      alt: ['5;', '10;', '13;', '20;', '40.'], gab: 1, com: 'Os expoentes são iguais: metade da renda em cada bem. 100 ÷ 10 = <b>10</b>.', ex: ['Gastou só um quarto da renda em x.', '', 'Dividiu a renda pela soma dos preços.', 'É a quantidade ótima de y.', 'Dividiu a renda toda por 5.'] },
    { id: 'ya-fgv03', b: 'FGV', tipo: 'ME', s: 'esc', d: 3, k: 'ya-c12', pg: 'kk-kk', q: 'Um consumidor tem utilidade igual a x² × y e renda de 90. O preço de x é 6. A quantidade ótima de x é:',
      alt: ['5;', '7,5;', '10;', '15;', '60.'], gab: 2, com: 'A fatia de x é 2/3 da renda: 60. Então, 60 ÷ 6 = <b>10</b>.', ex: ['Gastou 1/3 da renda, que é a fatia de y.', 'Gastou metade da renda.', '', 'Gastou toda a renda em x.', 'É o valor gasto em x, e não a quantidade.'] },
    { id: 'ya-fgv04', b: 'FGV', tipo: 'ME', s: 'esc', d: 3, k: 'ya-c11', pg: 'cc-cc', q: 'Na cesta atual, o bem A tem utilidade marginal 20 e preço 5. O bem B tem utilidade marginal 12 e preço 4. Para melhorar sua escolha sem gastar mais, o consumidor deve:',
      alt: ['manter a cesta;', 'comprar mais B e menos A;', 'comprar mais A e menos B;', 'comprar só B, por ser mais barato;', 'reduzir os dois bens.'], gab: 2, com: 'A rende 20 ÷ 5 = 4 por real. B rende 12 ÷ 4 = 3 por real.', ex: ['A utilidade por real ainda é diferente.', 'B rende menos por real.', '', 'O que importa é a utilidade por real.', 'Isso reduziria a satisfação.'] },
    { id: 'ya-fgv05', b: 'FGV', tipo: 'ME', s: 'pre', d: 3, k: 'ya-c6', pg: '-cccc', q: 'Para uma pessoa, uma garrafa de um litro de água vale sempre o mesmo que duas de meio litro, em qualquer quantidade. Para ela, esses bens são:',
      alt: ['substitutos perfeitos;', 'bens de Giffen;', 'complementares perfeitos;', 'bens inferiores;', 'bens sem utilidade.'], gab: 0, com: 'A troca é sempre de <b>uma por duas</b>.', ex: ['', 'O termo trata da reação ao preço.', 'Eles são usados juntos, em proporção fixa.', 'O termo trata da reação à renda.', 'Os dois trazem satisfação.'] },
    { id: 'ya-fgv06', b: 'FGV', tipo: 'ME', s: 'efe', d: 3, k: 'ya-c14', pg: 'rrr-r', q: 'O preço de um alimento básico subiu. Uma família pobre, com menos dinheiro para a carne, passou a comprar mais desse alimento. Para essa família, ele se comporta como:',
      alt: ['bem normal;', 'bem de luxo;', 'complementar perfeito da carne;', 'bem de Giffen;', 'bem público.'], gab: 3, com: 'Preço e consumo subiram <b>juntos</b>.', ex: ['O consumo cairia com a alta do preço.', 'Ele pesa mais quando a renda sobe.', 'O consumo dos dois cairia junto.', '', 'O termo trata de uso não rival e não excludente.'] },
    { id: 'ya-fgv07', b: 'FGV', tipo: 'ME', s: 'orc', d: 3, k: 'ya-c3', pg: 'c-ccc', q: 'O preço do bem X dobrou, enquanto a renda e o preço do bem Y não mudaram. A reta orçamentária:',
      alt: ['desloca-se em paralelo para dentro;', 'gira para dentro, e o máximo de X cai pela metade;', 'gira para dentro, e o máximo de Y cai pela metade;', 'não muda, pois a renda é a mesma;', 'gira para fora, e o máximo de X dobra.'], gab: 1, com: 'Só o limite de X muda: ele cai pela <b>metade</b>.', ex: ['Isso ocorre quando a renda cai.', '', 'O preço de Y não mudou.', 'O preço também define a reta.', 'Isso ocorreria com queda do preço.'] },
    { id: 'ya-fcc01', b: 'FCC', tipo: 'ME', s: 'orc', d: 2, k: 'ya-c2', pg: 'k-kkk', q: 'O bem 1, no eixo horizontal, custa 12, e o bem 2 custa 4. A inclinação da reta orçamentária, sem o sinal, é',
      alt: ['0,33.', '3.', '8.', '16.', '48.'], gab: 1, com: '12 ÷ 4 = <b>3</b>: uma unidade do bem 1 custa três do bem 2.', ex: ['Inverteu a divisão.', '', 'Subtraiu os preços.', 'Somou os preços.', 'Multiplicou os preços.'] },
    { id: 'ya-fcc02', b: 'FCC', tipo: 'ME', s: 'pre', d: 2, k: 'ya-c4', pg: 'cccc-', q: 'Uma curva de indiferença reúne as cestas que',
      alt: ['têm o mesmo preço.', 'esgotam a renda.', 'têm a mesma quantidade de cada bem.', 'estão fora do orçamento.', 'dão a mesma satisfação.'], gab: 4, com: 'Para o consumidor, <b>tanto faz</b> uma ou outra.', ex: ['Elas podem custar valores diferentes.', 'Essa é a reta orçamentária.', 'As quantidades mudam ao longo da curva.', 'A curva não depende da renda.', ''] },
    { id: 'ya-fcc03', b: 'FCC', tipo: 'ME', s: 'pre', d: 3, k: 'ya-c5', pg: 'kk-kk', q: 'Um consumidor fica igualmente satisfeito com 4 unidades de A e 10 de B, ou com 5 de A e 7 de B. Por essa unidade a mais de A, ele aceita abrir mão, em unidades de B, de',
      alt: ['0,33.', '1.', '3.', '7.', '17.'], gab: 2, com: '10 − 7 = <b>3</b> unidades.', ex: ['Inverteu a troca.', 'É o aumento de A.', '', 'É a quantidade final de B.', 'Somou as quantidades de B.'] },
    { id: 'ya-fcc04', b: 'FCC', tipo: 'ME', s: 'uti', d: 2, k: 'ya-c8', pg: '-kkkk', q: 'A utilidade total de um consumidor é 10 com uma unidade, 18 com duas e 24 com três. A utilidade marginal da terceira unidade é',
      alt: ['6.', '8.', '10.', '24.', '52.'], gab: 0, com: '24 − 18 = <b>6</b>.', ex: ['', 'É a marginal da segunda unidade.', 'É a marginal da primeira unidade.', 'É a utilidade total.', 'Somou os três totais.'] },
    { id: 'ya-fcc05', b: 'FCC', tipo: 'ME', s: 'esc', d: 2, k: 'ya-c10', pg: 'cc-cc', q: 'No gráfico com curvas de indiferença convexas, a melhor escolha do consumidor, com os dois bens, é o ponto em que a reta orçamentária',
      alt: ['corta o eixo horizontal.', 'corta o eixo vertical.', 'tangencia a curva de indiferença mais alta possível.', 'cruza duas vezes a mesma curva.', 'passa pela origem.'], gab: 2, com: 'É a maior satisfação que a renda <b>permite</b>.', ex: ['Nele, só há um dos bens.', 'Nele, só há um dos bens.', '', 'Ainda haveria uma curva mais alta ao alcance.', 'Nela, não há consumo.'] },
    { id: 'ya-fcc06', b: 'FCC', tipo: 'ME', s: 'efe', d: 2, k: 'ya-c15', pg: '-cccc', q: 'A curva de Engel relaciona a quantidade consumida de um bem com',
      alt: ['a renda do consumidor.', 'o preço do próprio bem.', 'o preço de um bem substituto.', 'o custo de produção.', 'a utilidade marginal.'], gab: 0, com: 'No bem normal, ela é <b>crescente</b>.', ex: ['', 'Essa é a curva de demanda.', 'Essa relação é a da elasticidade cruzada.', 'Ele pertence à teoria da firma.', 'A curva não trata dela.'] },
    { id: 'ya-fcc07', b: 'FCC', tipo: 'ME', s: 'efe', d: 2, k: 'ya-c13', pg: 'ccc-c', q: 'O preço de um bem subiu, e o consumidor o trocou por outro que ficou relativamente mais barato. Essa troca, separada da perda de poder de compra, é o efeito',
      alt: ['renda.', 'multiplicador.', 'carona.', 'substituição.', 'escala.'], gab: 3, com: 'Ele vem da mudança do <b>preço relativo</b>.', ex: ['Ele vem da mudança do poder de compra.', 'Ele é tema da macroeconomia.', 'Ele trata de quem usa sem pagar.', '', 'Ele trata do tamanho da produção.'] },
    { id: 'ya-fcc08', b: 'FCC', tipo: 'ME', s: 'uti', d: 1, k: 'ya-c7', pg: 'c-ccc', q: 'Em Economia, a satisfação que o consumidor obtém com um bem é chamada de',
      alt: ['renda.', 'utilidade.', 'demanda.', 'receita.', 'oferta.'], gab: 1, com: 'Ela pode ser <b>total</b> ou <b>marginal</b>.', ex: ['Ela é o dinheiro disponível.', '', 'Ela é a quantidade desejada a cada preço.', 'Ela é o que o vendedor recebe.', 'Ela é a quantidade posta à venda a cada preço.'] }
  ]
});
