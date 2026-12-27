/* Central de Estudos — Economia e Finanças Públicas › Produção e custos. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'eco-producao', revisado: '2026-12-27',
  fontes: 'Teoria da produção e dos custos em resumo nosso, conferida em material de estudo; situações e contas próprias',
  resumo: [
    { t: '👷 Produção no curto prazo', ini: 'para produzir, a empresa junta fatores, como trabalhadores e máquinas. Alguns não mudam de um dia para o outro.', h: `
      <ul><li><b>Curto prazo:</b> pelo menos <b>um</b> fator é fixo.</li><li><b>Longo prazo:</b> <b>todos</b> os fatores podem mudar.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Pessoas</th><th>Total</th><th>Marginal</th><th>Médio</th></tr></thead><tbody>
      <tr><td>1</td><td>10</td><td>10</td><td>10</td></tr>
      <tr><td>2</td><td>24</td><td><b>14</b></td><td>12</td></tr>
      <tr><td>3</td><td>30</td><td><b>6</b></td><td>10</td></tr></tbody></table></div>
      <ul><li><b>Produto marginal:</b> o que a <b>última pessoa</b> acrescentou.</li><li><b>Produto médio:</b> total ÷ número de pessoas.</li></ul>
      <p><b>Rendimentos marginais decrescentes:</b> com os outros fatores fixos, a partir de certo ponto cada pessoa a mais acrescenta <b>menos</b>.</p>
      <p><b>Produto total máximo:</b> quando o marginal chega a <b>zero</b>.</p>` },
    { t: '🏗️ Produção no longo prazo', ini: 'com tempo, a empresa pode mudar tudo: contratar gente, comprar máquinas e ampliar o prédio.', h: `
      <p><b>Isoquanta:</b> combinações de fatores que geram a <b>mesma produção</b>.</p>
      <p><b>Rendimentos de escala</b>, ao dobrar <b>todos</b> os fatores:</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Escala</th><th>Produção</th><th>Expoentes</th></tr></thead><tbody>
      <tr><td><b>Crescente</b></td><td><b>Mais</b> que dobra</td><td>Somam mais de 1</td></tr>
      <tr><td><b>Constante</b></td><td>Dobra</td><td>Somam <b>1</b></td></tr>
      <tr><td><b>Decrescente</b></td><td><b>Menos</b> que dobra</td><td>Somam menos de 1</td></tr></tbody></table></div>
      <p>Os expoentes são os da função <b>Cobb-Douglas</b>, como L<sup>0,3</sup> × K<sup>0,7</sup>, que tem escala constante. L é trabalho, e K é capital.</p>
      <p><b>Melhor combinação:</b> o último real gasto rende <b>o mesmo</b> em cada fator. Se um rende mais por real, use <b>mais dele</b>.</p>` },
    { t: '🧾 Custo fixo e variável', ini: 'há contas que chegam mesmo com a fábrica parada. Outras só aumentam quando se produz mais.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Custo</th><th>Quando a produção sobe</th><th>Exemplo</th></tr></thead><tbody>
      <tr><td><b>Fixo</b></td><td><b>Não muda</b></td><td>Seguro do prédio</td></tr>
      <tr><td><b>Variável</b></td><td><b>Sobe</b></td><td>Matéria-prima</td></tr></tbody></table></div>
      <p><b>Custo total = fixo + variável</b></p>
      <p><b>Cuidado:</b> o custo fixo <b>total</b> não muda. Já o custo fixo <b>por unidade</b> cai, porque é dividido por mais unidades.</p>
      <p>No <b>longo prazo</b>, não há custo fixo: tudo pode mudar.</p>` },
    { t: '📉 Custo médio e custo marginal', ini: 'o médio diz quanto custa cada unidade. O marginal diz quanto custa fazer mais uma.', h: `
      <ul><li><b>Custo médio:</b> custo total ÷ quantidade.</li><li><b>Custo marginal:</b> aumento do custo total com <b>uma unidade a mais</b>.</li></ul>
      <p><b>Exemplo:</b> custo fixo 60 e variável de 8 por unidade. Com 20 unidades: 60 + 160 = 220. Médio: 220 ÷ 20 = <b>11</b>. Marginal: <b>8</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Se o marginal é</th><th>O médio</th></tr></thead><tbody>
      <tr><td><b>Menor</b> que o médio</td><td><b>Cai</b></td></tr>
      <tr><td><b>Maior</b> que o médio</td><td><b>Sobe</b></td></tr>
      <tr><td><b>Igual</b> ao médio</td><td>Está no <b>mínimo</b></td></tr></tbody></table></div>
      <p><b>Pense em notas:</b> uma nota abaixo da sua média puxa a média para baixo.</p>` },
    { t: '🤔 Custo de oportunidade e escala', ini: 'escolher uma coisa é abrir mão de outra. O economista também conta esse valor como custo.', h: `
      <p><b>Custo de oportunidade:</b> valor da <b>melhor alternativa</b> deixada de lado.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Lucro</th><th>Receita menos</th></tr></thead><tbody>
      <tr><td><b>Contábil</b></td><td>Os gastos <b>pagos ou registrados</b></td></tr>
      <tr><td><b>Econômico</b></td><td>Esses gastos <b>e</b> o custo de oportunidade</td></tr></tbody></table></div>
      <p><b>Lucro econômico zero não é prejuízo:</b> o negócio rende tanto quanto a melhor alternativa. É o lucro <b>normal</b>.</p>
      <p><b>No longo prazo, quando a produção cresce:</b></p>
      <ul><li><b>Economia de escala:</b> o custo médio <b>cai</b>.</li><li><b>Deseconomia de escala:</b> o custo médio <b>sobe</b>.</li></ul>` }
  ],
  bizus: ['Curto prazo: algo está fixo.', 'Dobrou tudo e mais que dobrou: escala crescente.', 'Fixo total não muda; fixo médio cai.', 'O marginal corta o médio no mínimo.', 'Lucro econômico zero ainda é lucro normal.'],
  jogos: [
    { id: 'yb-j1', tipo: 'liga', t: 'Curto ou longo prazo?', op: ['Curto', 'Longo'], itens: [
      { q: 'O tamanho da fábrica não pode mudar', r: 0, e: 'Há um fator fixo.' }, { q: 'Dá para construir outra fábrica', r: 1, e: 'Todos os fatores mudam.' }] },
    { id: 'yb-j2', tipo: 'liga', t: 'Os fatores dobraram. Qual é a escala?', op: ['Crescente', 'Constante', 'Decrescente'], itens: [
      { q: 'A produção foi de 10 para 25', r: 0, e: 'Mais que dobrou.' }, { q: 'A produção foi de 10 para 20', r: 1, e: 'Dobrou.' }, { q: 'A produção foi de 10 para 15', r: 2, e: 'Menos que dobrou.' }] },
    { id: 'yb-j3', tipo: 'liga', t: 'Fixo ou variável?', op: ['Fixo', 'Variável'], itens: [
      { q: 'Tecido usado nas camisas', r: 1, e: 'Mais camisas, mais tecido.' }, { q: 'Mensalidade do alarme', r: 0, e: 'Não depende da produção.' }] },
    { id: 'yb-j4', tipo: 'liga', t: 'O custo médio é 10. O que acontece com ele?', op: ['Sobe', 'Cai'], itens: [
      { q: 'A próxima unidade custa 14', r: 0, e: 'O marginal está acima.' }, { q: 'A próxima unidade custa 7', r: 1, e: 'O marginal está abaixo.' }] },
    { id: 'yb-j5', tipo: 'liga', t: 'Entra em qual conta de lucro?', op: ['Contábil e econômico', 'Só no econômico'], itens: [
      { q: 'Salário pago aos empregados', r: 0, e: 'Foi pago e registrado.' }, { q: 'Aluguel que o dono deixou de receber', r: 1, e: 'É custo de oportunidade.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['fun', 'Produção no curto prazo'], ['lon', 'Produção no longo prazo'], ['cus', 'Custo fixo e variável'], ['med', 'Custo médio e marginal'], ['ese', 'Custo de oportunidade e escala']],
  tec: [],
  cards: [
    { id: 'yb-c1', f: 'Curto × longo prazo?', v: '• Curto: <b>algum</b> fator fixo<br>• Longo: <b>todos</b> mudam' },
    { id: 'yb-c2', f: 'Produto marginal × médio?', v: '• Marginal: a <b>última</b> pessoa<br>• Médio: total <b>÷</b> pessoas' },
    { id: 'yb-c3', f: 'O que diz a lei dos rendimentos decrescentes?', v: 'A partir de certo ponto, o produto <b>marginal cai</b>' },
    { id: 'yb-c4', f: 'Quando o produto total é máximo?', v: 'Quando o marginal é <b>zero</b>' },
    { id: 'yb-c5', f: 'O que é isoquanta?', v: 'Fatores que geram a <b>mesma produção</b>' },
    { id: 'yb-c6', f: 'Escala crescente, constante e decrescente?', v: 'Dobrou tudo, a produção:<br>• <b>mais</b> que dobra<br>• dobra<br>• <b>menos</b> que dobra' },
    { id: 'yb-c7', f: 'Cobb-Douglas: como ver a escala?', v: 'Some os <b>expoentes</b> e compare com 1' },
    { id: 'yb-c8', f: 'Um fator rende mais por real. E agora?', v: 'Use <b>mais</b> dele' },
    { id: 'yb-c9', f: 'Custo fixo × variável?', v: '• Fixo: <b>não muda</b> com a produção<br>• Variável: <b>muda</b><br>• Total: soma dos dois' },
    { id: 'yb-c10', f: 'Custo fixo médio, com mais produção?', v: '<b>Cai</b>' },
    { id: 'yb-c11', f: 'Como calcular o custo médio?', v: 'Custo total <b>÷</b> quantidade' },
    { id: 'yb-c12', f: 'O que é custo marginal?', v: 'Custo de <b>mais uma</b> unidade' },
    { id: 'yb-c13', f: 'Onde o marginal corta o médio?', v: 'No <b>mínimo</b> do custo médio' },
    { id: 'yb-c14', f: 'O que é custo de oportunidade?', v: 'A <b>melhor alternativa</b> deixada de lado' },
    { id: 'yb-c15', f: 'Lucro contábil × econômico?', v: 'O econômico também desconta o <b>custo de oportunidade</b>' },
    { id: 'yb-c16', f: 'O que é economia de escala?', v: 'Produz mais, e o custo médio <b>cai</b>' }
  ],
  questoes: [
    { id: 'yb-ce01', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 2, k: 'yb-c1', q: 'Na teoria da produção, o curto prazo é o período em que pelo menos um dos fatores de produção é fixo.', gab: 'C', com: 'No <b>longo prazo</b>, todos podem mudar.' },
    { id: 'yb-ce02', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 3, k: 'yb-c3', pg: 't', q: 'A lei dos rendimentos marginais decrescentes afirma que, com os demais fatores fixos, o acréscimo de um fator faz cair, a partir de certo ponto, o seu produto total.', gab: 'E', x: ['total', 'marginal'], com: '<b>O correto seria:</b> cada unidade a mais acrescenta <b>menos</b>, mas o total ainda pode crescer.' },
    { id: 'yb-ce03', b: 'Cebraspe', tipo: 'CE', s: 'lon', d: 2, k: 'yb-c6', pg: 'x', q: 'Há rendimentos crescentes de escala quando, dobrados todos os fatores, a produção exatamente dobra.', gab: 'E', x: ['exatamente dobra', 'mais que dobra'], com: '<b>O correto seria:</b> se ela exatamente dobra, os rendimentos são <b>constantes</b>.' },
    { id: 'yb-ce04', b: 'Cebraspe', tipo: 'CE', s: 'lon', d: 3, k: 'yb-c7', q: 'Uma função Cobb-Douglas em que o trabalho e o capital têm expoente 0,5 cada um apresenta rendimentos constantes de escala.', gab: 'C', com: '0,5 + 0,5 = <b>1</b>.' },
    { id: 'yb-ce05', b: 'Cebraspe', tipo: 'CE', s: 'cus', d: 3, k: 'yb-c10', pg: 'i', q: 'Quando a produção aumenta, o custo fixo médio permanece constante.', gab: 'E', x: ['permanece constante', 'diminui'], com: '<b>O correto seria:</b> o que não muda é o custo fixo <b>total</b>.' },
    { id: 'yb-ce06', b: 'Cebraspe', tipo: 'CE', s: 'med', d: 3, k: 'yb-c13', q: 'A curva de custo marginal corta a curva de custo médio no ponto em que o custo médio é mínimo.', gab: 'C', com: 'Antes dele, o médio <b>cai</b>; depois, <b>sobe</b>.' },
    { id: 'yb-ce07', b: 'Cebraspe', tipo: 'CE', s: 'med', d: 2, k: 'yb-c13', pg: 'i', q: 'Enquanto o custo marginal é menor que o custo médio, o custo médio sobe.', gab: 'E', x: ['sobe', 'cai'], com: '<b>O correto seria:</b> uma unidade <b>mais barata</b> que a média puxa a média para baixo.' },
    { id: 'yb-ce08', b: 'Cebraspe', tipo: 'CE', s: 'ese', d: 2, k: 'yb-c15', q: 'O lucro econômico desconta da receita também o custo de oportunidade.', gab: 'C', com: 'Por isso, ele costuma ser <b>menor</b> que o contábil.' },
    { id: 'yb-ce09', b: 'Cebraspe', tipo: 'CE', s: 'ese', d: 2, k: 'yb-c16', q: 'Há economia de escala quando o custo médio de longo prazo cai à medida que a produção aumenta.', gab: 'C', com: 'Produzir <b>mais</b> deixa cada unidade mais barata.' },
    { id: 'yb-fgv01', b: 'FGV', tipo: 'ME', s: 'fun', d: 3, k: 'yb-c2', pg: '-kkkk', q: 'Com 4 trabalhadores, uma oficina faz 60 peças por dia. Com 5 trabalhadores, faz 70. O produto marginal do quinto trabalhador é:',
      alt: ['10;', '14;', '15;', '65;', '130.'], gab: 0, com: '70 − 60 = <b>10</b>.', ex: ['', 'É o produto médio com 5 trabalhadores.', 'É o produto médio com 4 trabalhadores.', 'Fez a média dos totais.', 'Somou os totais.'] },
    { id: 'yb-fgv02', b: 'FGV', tipo: 'ME', s: 'cus', d: 3, k: 'yb-c11', pg: 'kk-kk', q: 'Uma empresa tem custo fixo de 200 e custo variável de 15 por unidade. Ao produzir 40 unidades, o seu custo médio é:',
      alt: ['5;', '15;', '20;', '215;', '800.'], gab: 2, com: 'Total: 200 + 15 × 40 = 800. Médio: 800 ÷ 40 = <b>20</b>.', ex: ['É só o custo fixo médio.', 'É só o custo variável médio.', '', 'Somou 200 e 15.', 'É o custo total.'] },
    { id: 'yb-fgv03', b: 'FGV', tipo: 'ME', s: 'med', d: 3, k: 'yb-c12', pg: '-kkkk', q: 'O custo total de uma empresa é 500 para 10 unidades e 540 para 11 unidades. O custo marginal da 11ª unidade é:',
      alt: ['40;', '49;', '50;', '104;', '1.040.'], gab: 0, com: '540 − 500 = <b>40</b>.', ex: ['', 'É, aproximadamente, o custo médio de 11 unidades.', 'É o custo médio de 10 unidades.', 'Somou os totais e dividiu por 10.', 'Somou os custos totais.'] },
    { id: 'yb-fgv04', b: 'FGV', tipo: 'ME', s: 'lon', d: 3, k: 'yb-c6', pg: 'k-kkk', q: 'Em uma empresa, a produção é igual ao produto das quantidades de trabalho e de capital, ou seja, L × K. Se ela dobrar o trabalho e o capital, a produção:',
      alt: ['não mudará;', 'ficará 4 vezes maior;', 'triplicará;', 'dobrará;', 'ficará 8 vezes maior.'], gab: 1, com: '2L × 2K = 4 × L × K. Os rendimentos de escala são <b>crescentes</b>.', ex: ['Os dois fatores aumentaram.', '', 'O efeito é de 2 × 2, e não de 2 + 1.', 'Isso ocorreria com um só fator dobrado.', 'Seriam três fatores dobrados.'] },
    { id: 'yb-fgv05', b: 'FGV', tipo: 'ME', s: 'ese', d: 3, k: 'yb-c15', pg: 'cccc-', q: 'Uma pessoa largou um emprego em que ganhava 40 mil por ano para abrir uma loja. No primeiro ano, a loja teve receita de 100 mil e gastos pagos de 70 mil. O lucro contábil e o econômico foram, em mil:',
      alt: ['30 e 30;', '30 e 70;', '60 e 30;', '−10 e 30;', '30 e −10.'], gab: 4, com: 'Contábil: 100 − 70 = 30. Econômico: 30 − 40 = <b>−10</b>.', ex: ['Esqueceu o salário de que a pessoa abriu mão.', 'Somou os 40, em vez de subtrair.', 'O lucro contábil desconta os gastos pagos.', 'Trocou os dois lucros.', ''] },
    { id: 'yb-fgv06', b: 'FGV', tipo: 'ME', s: 'lon', d: 3, k: 'yb-c8', pg: 'cc-cc', q: 'Em uma fábrica, a última hora de trabalho rende 30 peças e custa 10. A última hora de máquina rende 40 peças e custa 20. Para produzir o mesmo com custo menor, a fábrica deve:',
      alt: ['manter a combinação;', 'usar mais máquina e menos trabalho;', 'usar mais trabalho e menos máquina;', 'usar só máquina, que rende mais peças por hora;', 'aumentar os dois fatores.'], gab: 2, com: 'Trabalho: 30 ÷ 10 = 3 por real. Máquina: 40 ÷ 20 = 2 por real.', ex: ['O rendimento por real ainda é diferente.', 'A máquina rende menos por real.', '', 'É preciso considerar o preço.', 'A produção aumentaria, e o custo também.'] },
    { id: 'yb-fgv07', b: 'FGV', tipo: 'ME', s: 'med', d: 3, k: 'yb-c11', pg: 'kk-kk', q: 'O custo total de uma empresa é dado por 100 + 10q + q². Quando ela produz 10 unidades, o custo médio é:',
      alt: ['10;', '20;', '30;', '40;', '300.'], gab: 2, com: 'Total: 100 + 100 + 100 = 300. Médio: 300 ÷ 10 = <b>30</b>.', ex: ['É só o custo fixo médio.', 'É só o custo variável médio.', '', 'Contou o custo fixo médio duas vezes.', 'É o custo total.'] },
    { id: 'yb-fcc01', b: 'FCC', tipo: 'ME', s: 'cus', d: 2, k: 'yb-c9', pg: '-cccc', q: 'O aluguel mensal de um galpão, que não depende da quantidade produzida, é um custo',
      alt: ['fixo.', 'variável.', 'marginal.', 'de oportunidade.', 'implícito.'], gab: 0, com: 'Ele é pago mesmo com a produção <b>parada</b>.', ex: ['', 'Ele mudaria com a produção.', 'Ele é o custo de mais uma unidade.', 'Ele é o valor da alternativa deixada de lado.', 'O aluguel é pago de fato.'] },
    { id: 'yb-fcc02', b: 'FCC', tipo: 'ME', s: 'cus', d: 3, k: 'yb-c9', pg: 'k-kkk', q: 'Com 50 unidades, uma empresa tem custo total de 900 e custo fixo de 300. O seu custo variável médio é',
      alt: ['6.', '12.', '18.', '24.', '600.'], gab: 1, com: '(900 − 300) ÷ 50 = 600 ÷ 50 = <b>12</b>.', ex: ['É o custo fixo médio.', '', 'É o custo médio total.', 'Somou o fixo médio e o total médio.', 'É o custo variável total.'] },
    { id: 'yb-fcc03', b: 'FCC', tipo: 'ME', s: 'lon', d: 2, k: 'yb-c5', pg: 'ccc-c', q: 'A isoquanta reúne as combinações de fatores que',
      alt: ['têm o mesmo custo.', 'dão o mesmo lucro.', 'usam a mesma quantidade de trabalho.', 'geram a mesma quantidade de produto.', 'têm o mesmo preço.'], gab: 3, com: 'Ela lembra a curva de <b>indiferença</b>, mas para a produção.', ex: ['Essa é a linha de isocusto.', 'O lucro depende também dos preços.', 'As quantidades mudam ao longo da curva.', '', 'Os preços não definem a curva.'] },
    { id: 'yb-fcc04', b: 'FCC', tipo: 'ME', s: 'fun', d: 3, k: 'yb-c4', pg: 'c-ccc', q: 'O produto total atinge o seu máximo quando o produto marginal é',
      alt: ['máximo.', 'zero.', 'igual ao produto médio.', 'crescente.', 'igual ao custo fixo.'], gab: 1, com: 'Enquanto o marginal é <b>positivo</b>, o total ainda cresce.', ex: ['O total ainda está crescendo.', '', 'Nesse ponto, é o médio que está no máximo.', 'O total ainda está crescendo.', 'São medidas diferentes.'] },
    { id: 'yb-fcc05', b: 'FCC', tipo: 'ME', s: 'fun', d: 2, k: 'yb-c2', pg: 'k-kkk', q: 'Uma equipe de 8 pessoas produz 120 peças por dia. O produto médio do trabalho é',
      alt: ['8.', '15.', '112.', '128.', '960.'], gab: 1, com: '120 ÷ 8 = <b>15</b>.', ex: ['É o número de pessoas.', '', 'Subtraiu 8 de 120.', 'Somou 120 e 8.', 'Multiplicou, em vez de dividir.'] },
    { id: 'yb-fcc06', b: 'FCC', tipo: 'ME', s: 'ese', d: 2, k: 'yb-c14', pg: 'cccc-', q: 'O valor da melhor alternativa de que se abre mão ao fazer uma escolha é o custo',
      alt: ['fixo.', 'contábil.', 'médio.', 'variável.', 'de oportunidade.'], gab: 4, com: 'Exemplo: o salário que se deixa de ganhar para <b>estudar</b>.', ex: ['Ele não depende da produção.', 'Ele registra os gastos.', 'Ele é o custo por unidade.', 'Ele muda com a produção.', ''] },
    { id: 'yb-fcc07', b: 'FCC', tipo: 'ME', s: 'med', d: 2, k: 'yb-c12', pg: 'cc-cc', q: 'O custo marginal é',
      alt: ['o custo total dividido pela quantidade.', 'o custo que não muda com a produção.', 'o aumento do custo total com uma unidade a mais.', 'a receita menos o custo.', 'a soma do custo fixo e do variável.'], gab: 2, com: 'Ele olha só para a <b>próxima</b> unidade.', ex: ['Esse é o custo médio.', 'Esse é o custo fixo.', '', 'Esse é o lucro.', 'Esse é o custo total.'] },
    { id: 'yb-fcc08', b: 'FCC', tipo: 'ME', s: 'cus', d: 1, k: 'yb-c9', pg: '-cccc', q: 'O custo total de uma empresa, no curto prazo, é a soma do custo',
      alt: ['fixo e do variável.', 'médio e do marginal.', 'fixo e do lucro.', 'marginal e da receita.', 'médio e do fixo.'], gab: 0, com: 'São as <b>duas partes</b> do custo no curto prazo.', ex: ['', 'Eles são custos por unidade.', 'O lucro não é custo contábil.', 'A receita não é custo.', 'O médio já é calculado a partir do total.'] }
  ]
});
