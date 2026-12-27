/* Central de Estudos — Estatística › Assimetria, curtose e box plot. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'est-forma', revisado: '2026-12-27',
  fontes: 'Fórmulas de assimetria, curtose e box plot em resumo nosso, conferidas em material de estudo; dados e contas próprios',
  resumo: [
    { t: '⛰️ Assimetria: para onde vai a cauda', ini: 'imagine o gráfico dos dados como uma montanha. Se um lado desce devagar, formando uma cauda, ela é assimétrica.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Forma</th><th>Cauda</th><th>Ordem</th></tr></thead><tbody>
      <tr><td><b>Simétrica</b></td><td>Lados iguais</td><td>média = mediana = moda</td></tr>
      <tr><td><b>Positiva</b></td><td>À <b>direita</b></td><td><b>média</b> > mediana > moda</td></tr>
      <tr><td><b>Negativa</b></td><td>À <b>esquerda</b></td><td><b>média</b> &lt; mediana &lt; moda</td></tr></tbody></table></div>
      <p><b>Por quê?</b> Os valores extremos <b>puxam a média</b> para o lado da cauda.</p>
      <p><b>Exemplo:</b> salários. Muitos ganham pouco, e poucos ganham muito. A cauda fica à <b>direita</b>.</p>
      <p><b>Essa ordem</b> vale para a curva típica, com <b>uma só</b> moda.</p>` },
    { t: '📏 Coeficientes de assimetria', ini: 'o coeficiente é um número que diz o lado e a força da assimetria.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Coeficiente</th><th>Conta</th></tr></thead><tbody>
      <tr><td><b>1º de Pearson</b></td><td>(média − moda) ÷ desvio padrão</td></tr>
      <tr><td><b>2º de Pearson</b></td><td><b>3</b> × (média − mediana) ÷ desvio padrão</td></tr>
      <tr><td><b>Quartílico</b> (Bowley)</td><td>(Q3 + Q1 − 2 × mediana) ÷ (Q3 − Q1)</td></tr></tbody></table></div>
      <p><b>O sinal diz o lado:</b> positivo, direita; negativo, esquerda; zero, sem assimetria por essa medida.</p>
      <p><b>Exemplo:</b> média 30, mediana 28 e desvio 10. 2º de Pearson: 3 × 2 ÷ 10 = <b>0,6</b>. A assimetria é positiva.</p>` },
    { t: '🏔️ Curtose: pico e achatamento', ini: 'a curtose compara a curva com a normal, que é a curva em forma de sino.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Curva</th><th>Forma</th><th>Percentílico</th></tr></thead><tbody>
      <tr><td><b>Leptocúrtica</b></td><td>Mais <b>afilada</b></td><td>menor que 0,263</td></tr>
      <tr><td><b>Mesocúrtica</b></td><td>Como a <b>normal</b></td><td>igual a 0,263</td></tr>
      <tr><td><b>Platicúrtica</b></td><td>Mais <b>achatada</b></td><td>maior que 0,263</td></tr></tbody></table></div>
      <p><b>Coeficiente percentílico:</b> (Q3 − Q1) ÷ [2 × (P90 − P10)].</p>
      <p><b>Coeficiente por momentos:</b> na normal, vale <b>3</b>. <b>Maior</b> que 3: leptocúrtica. <b>Menor</b>: platicúrtica.</p>
      <p><b>Cuidado:</b> os dois andam em sentidos <b>opostos</b>. Se o enunciado falar em <b>excesso</b> de curtose, a normal vale <b>zero</b>.</p>` },
    { t: '📦 Box plot', ini: 'é um desenho que resume os dados em cinco números, com uma caixa no meio.', h: `
      <p><b>Os cinco números:</b> mínimo, <b>Q1</b>, <b>mediana</b>, <b>Q3</b> e máximo.</p>
      <ul><li><b>Caixa:</b> vai de Q1 a Q3 e tem os <b>50% centrais</b> dos dados.</li><li><b>Traço dentro da caixa:</b> a <b>mediana</b>, e não a média.</li><li><b>Tamanho da caixa:</b> Q3 − Q1, a amplitude interquartílica (<b>AIQ</b>).</li><li><b>Hastes:</b> as linhas que saem da caixa.</li></ul>
      <p><b>Lendo a forma:</b></p>
      <ul><li>mediana <b>perto de Q1</b>: indica assimetria <b>positiva</b>;</li><li>mediana <b>perto de Q3</b>: indica assimetria <b>negativa</b>.</li></ul>
      <p><b>Cada parte tem 25%:</b> parte comprida não tem mais dados, e sim dados mais <b>espalhados</b>.</p>` },
    { t: '🚨 Valores discrepantes', ini: 'discrepante é o valor muito distante dos outros, também chamado de outlier.', h: `
      <p><b>Limites:</b></p>
      <ul><li><b>Inferior:</b> Q1 − <b>1,5</b> × AIQ.</li><li><b>Superior:</b> Q3 + <b>1,5</b> × AIQ.</li></ul>
      <p>Fora deles, o valor é <b>discrepante</b> e aparece como um <b>ponto</b> separado.</p>
      <p><b>Exemplo:</b> Q1 = 40 e Q3 = 60.</p>
      <ul><li>AIQ = 60 − 40 = 20.</li><li>1,5 × 20 = 30.</li><li>Limites: 40 − 30 = <b>10</b> e 60 + 30 = <b>90</b>.</li></ul>
      <p>O valor 95 é discrepante. O 85 não é.</p>
      <p><b>Com discrepantes, a haste para no último dado dentro do limite</b>, e não no limite.</p>` }
  ],
  bizus: ['A média vai para o lado da cauda.', 'Segundo de Pearson: tem o 3 e a mediana.', 'Lepto é afilada; plati é achatada.', 'Na caixa, o traço é a mediana.', 'Uma vez e meia a caixa, para cada lado.'],
  jogos: [
    { id: 'wj-j1', tipo: 'liga', t: 'Qual é a assimetria?', op: ['Positiva', 'Negativa', 'Simétrica'], itens: [
      { q: 'Média 12, mediana 10, moda 8', r: 0, e: 'A média é a maior.' }, { q: 'Média 6, mediana 7, moda 9', r: 1, e: 'A média é a menor.' }, { q: 'Média, mediana e moda iguais a 5', r: 2, e: 'As três são iguais.' }] },
    { id: 'wj-j2', tipo: 'liga', t: 'O coeficiente deu isto. Para onde vai a cauda?', op: ['Direita', 'Esquerda'], itens: [
      { q: '+0,8', r: 0, e: 'O sinal é positivo.' }, { q: '−0,3', r: 1, e: 'O sinal é negativo.' }] },
    { id: 'wj-j3', tipo: 'liga', t: 'Qual é a curva?', op: ['Leptocúrtica', 'Platicúrtica'], itens: [
      { q: 'Mais achatada que a normal', r: 1, e: 'Pense em prato, que é chato.' }, { q: 'Mais afilada que a normal', r: 0, e: 'Tem o pico mais alto.' }] },
    { id: 'wj-j4', tipo: 'liga', t: 'O que é, no box plot?', op: ['Q1', 'Mediana', 'AIQ'], itens: [
      { q: 'O traço dentro da caixa', r: 1, e: 'Divide os dados ao meio.' }, { q: 'O começo da caixa', r: 0, e: 'É o primeiro quartil.' }, { q: 'O tamanho da caixa', r: 2, e: 'É Q3 menos Q1.' }] },
    { id: 'wj-j5', tipo: 'liga', t: 'Os limites são 10 e 50. É discrepante?', op: ['É', 'Não é'], itens: [
      { q: '55', r: 0, e: 'Passou do limite superior.' }, { q: '12', r: 1, e: 'Está entre os limites.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['ass', 'Assimetria e cauda'], ['coe', 'Coeficientes de assimetria'], ['cur', 'Curtose'], ['box', 'Box plot'], ['dis', 'Valores discrepantes']],
  tec: [],
  cards: [
    { id: 'wj-c1', f: 'Assimetria positiva: qual é a ordem?', v: 'média > mediana > moda<br>Cauda à <b>direita</b>' },
    { id: 'wj-c2', f: 'Assimetria negativa: qual é a ordem?', v: 'média &lt; mediana &lt; moda<br>Cauda à <b>esquerda</b>' },
    { id: 'wj-c3', f: 'Como é o 1º coeficiente de Pearson?', v: '(média − <b>moda</b>) ÷ desvio' },
    { id: 'wj-c4', f: 'Como é o 2º coeficiente de Pearson?', v: '<b>3</b> × (média − <b>mediana</b>) ÷ desvio' },
    { id: 'wj-c5', f: 'Como é o coeficiente quartílico?', v: '(Q3 + Q1 − 2 × mediana) ÷ (Q3 − Q1)' },
    { id: 'wj-c6', f: 'Lepto, meso e platicúrtica?', v: '• Lepto: <b>afilada</b><br>• Meso: normal<br>• Plati: <b>achatada</b>' },
    { id: 'wj-c7', f: 'Coeficiente percentílico de curtose?', v: '(Q3 − Q1) ÷ [2 × (P90 − P10)]<br>Normal: <b>0,263</b>' },
    { id: 'wj-c8', f: 'Curtose por momentos na normal?', v: 'Vale <b>3</b><br>No excesso, vale <b>0</b>' },
    { id: 'wj-c9', f: 'Quais são os cinco números do box plot?', v: 'Mínimo, Q1, <b>mediana</b>, Q3 e máximo' },
    { id: 'wj-c10', f: 'Quantos dados ficam na caixa?', v: 'Os <b>50%</b> centrais' },
    { id: 'wj-c11', f: 'O que é AIQ?', v: '<b>Q3 − Q1</b>' },
    { id: 'wj-c12', f: 'Quais são os limites do box plot?', v: '• Q1 − <b>1,5</b> × AIQ<br>• Q3 + <b>1,5</b> × AIQ' },
    { id: 'wj-c13', f: 'Mediana perto de Q1 indica o quê?', v: 'Assimetria <b>positiva</b>' },
    { id: 'wj-c14', f: 'Até onde vai a haste?', v: 'Até o último dado <b>dentro</b> do limite' }
  ],
  questoes: [
    { id: 'wj-ce01', b: 'Cebraspe', tipo: 'CE', s: 'ass', d: 2, k: 'wj-c1', q: 'Em uma curva de uma só moda, com cauda longa à direita, a média tende a ser maior do que a mediana.', gab: 'C', com: 'Os valores altos <b>puxam a média</b>.' },
    { id: 'wj-ce02', b: 'Cebraspe', tipo: 'CE', s: 'ass', d: 3, k: 'wj-c2', pg: 'i', q: 'Se a média é 40, a mediana é 45 e a moda é 50, a assimetria é positiva.', gab: 'E', x: ['positiva', 'negativa'], com: '<b>O correto seria:</b> a média é a <b>menor</b> das três, e a cauda fica à esquerda.' },
    { id: 'wj-ce03', b: 'Cebraspe', tipo: 'CE', s: 'coe', d: 3, k: 'wj-c4', pg: 'c', q: 'O segundo coeficiente de assimetria de Pearson usa a média, o desvio padrão e a moda.', gab: 'E', x: ['moda', 'mediana'], com: '<b>O correto seria:</b> a moda aparece no <b>primeiro</b> coeficiente.' },
    { id: 'wj-ce04', b: 'Cebraspe', tipo: 'CE', s: 'coe', d: 2, k: 'wj-c3', q: 'Se a média é igual à moda, o primeiro coeficiente de assimetria de Pearson é igual a zero.', gab: 'C', com: 'A conta começa pela diferença <b>média − moda</b>.' },
    { id: 'wj-ce05', b: 'Cebraspe', tipo: 'CE', s: 'cur', d: 2, k: 'wj-c6', q: 'A curva platicúrtica é mais achatada do que a curva normal.', gab: 'C', com: 'Pense em <b>prato</b>, que é chato.' },
    { id: 'wj-ce06', b: 'Cebraspe', tipo: 'CE', s: 'cur', d: 3, k: 'wj-c8', pg: 'c', q: 'Pelo coeficiente de momentos, a curva com curtose igual a 5 é platicúrtica.', gab: 'E', x: ['platicúrtica', 'leptocúrtica'], com: '<b>O correto seria:</b> na normal, o coeficiente vale 3; <b>acima</b> disso, a curva é mais afilada.' },
    { id: 'wj-ce07', b: 'Cebraspe', tipo: 'CE', s: 'box', d: 3, k: 'wj-c9', pg: 't', q: 'No box plot, o traço dentro da caixa representa a média dos dados.', gab: 'E', x: ['média', 'mediana'], com: '<b>O correto seria:</b> a caixa é feita com <b>quartis</b>, e a mediana é o segundo deles.' },
    { id: 'wj-ce08', b: 'Cebraspe', tipo: 'CE', s: 'box', d: 2, k: 'wj-c10', q: 'No box plot, a caixa contém os 50% centrais dos dados.', gab: 'C', com: 'Vão <b>25%</b> de Q1 à mediana e <b>25%</b> da mediana a Q3.' },
    { id: 'wj-ce09', b: 'Cebraspe', tipo: 'CE', s: 'dis', d: 3, k: 'wj-c12', q: 'Se Q1 = 10 e Q3 = 18, o valor 31 é discrepante pelo critério do box plot.', gab: 'C', com: 'AIQ = 8 e 1,5 × 8 = 12. O limite superior é 18 + 12 = <b>30</b>.' },
    { id: 'wj-fgv01', b: 'FGV', tipo: 'ME', s: 'dis', d: 3, k: 'wj-c12', pg: 'kk-kk', q: 'Em um conjunto de dados, Q1 = 20 e Q3 = 32. Pelo critério usual do box plot, o limite superior para identificar valores discrepantes é:',
      alt: ['38;', '44;', '50;', '56;', '68.'], gab: 2, com: 'AIQ = 12; 1,5 × 12 = 18; 32 + 18 = <b>50</b>.', ex: ['Somou metade da AIQ.', 'Somou uma vez a AIQ.', '', 'Somou duas vezes a AIQ.', 'Somou três vezes a AIQ.'] },
    { id: 'wj-fgv02', b: 'FGV', tipo: 'ME', s: 'dis', d: 3, k: 'wj-c12', pg: 'k-kkk', q: 'Em um conjunto de dados, Q1 = 50, a mediana é 58 e Q3 = 70. O limite inferior para identificar valores discrepantes, no box plot, é:',
      alt: ['10;', '20;', '28;', '30;', '40.'], gab: 1, com: 'AIQ = 20; 1,5 × 20 = 30; 50 − 30 = <b>20</b>.', ex: ['Tirou duas vezes a AIQ.', '', 'Partiu da mediana: 58 − 30.', 'Tirou uma vez a AIQ.', 'Partiu de Q3: 70 − 30.'] },
    { id: 'wj-fgv03', b: 'FGV', tipo: 'ME', s: 'coe', d: 3, k: 'wj-c4', pg: '-kkkk', q: 'Um conjunto tem média 62, mediana 60 e desvio padrão 8. O segundo coeficiente de assimetria de Pearson é:',
      alt: ['0,75;', '0,25;', '0,50;', '−0,75;', '1,33.'], gab: 0, com: '3 × (62 − 60) ÷ 8 = 6 ÷ 8 = <b>0,75</b>.', ex: ['', 'Esqueceu de multiplicar por 3.', 'Multiplicou por 2, e não por 3.', 'Inverteu a ordem da subtração.', 'Dividiu 8 por 6.'] },
    { id: 'wj-fgv04', b: 'FGV', tipo: 'ME', s: 'coe', d: 3, k: 'wj-c5', pg: '-kkkk', q: 'Em uma distribuição, Q1 = 10, a mediana é 16 e Q3 = 30. O coeficiente quartílico de assimetria é:',
      alt: ['0,4;', '0,8;', '1,2;', '2,0;', '2,5.'], gab: 0, com: '(30 + 10 − 32) ÷ (30 − 10) = 8 ÷ 20 = <b>0,4</b>.', ex: ['', 'Dividiu 16 por 20.', 'Subtraiu a mediana uma só vez: 24 ÷ 20.', 'Não subtraiu a mediana: 40 ÷ 20.', 'Dividiu 20 por 8.'] },
    { id: 'wj-fgv05', b: 'FGV', tipo: 'ME', s: 'cur', d: 3, k: 'wj-c7', pg: 'ccc-c', q: 'Em uma distribuição, Q3 − Q1 = 10 e P90 − P10 = 25. Pelo coeficiente percentílico, em que a normal vale 0,263, a curva é:',
      alt: ['platicúrtica, com coeficiente 0,20;', 'mesocúrtica, com coeficiente 0,263;', 'platicúrtica, com coeficiente 0,40;', 'leptocúrtica, com coeficiente 0,20;', 'leptocúrtica, com coeficiente 0,40.'], gab: 3, com: '10 ÷ (2 × 25) = <b>0,20</b>, menor que 0,263.', ex: ['Abaixo de 0,263, a curva é mais afilada.', 'A conta não dá esse valor.', 'Esqueceu o 2 do denominador.', '', 'Esqueceu o 2, e 0,40 indicaria platicúrtica.'] },
    { id: 'wj-fgv06', b: 'FGV', tipo: 'ME', s: 'box', d: 3, k: 'wj-c13', pg: 'c-ccc', q: 'Em um box plot de salários, a mediana está bem perto de Q1, e a haste do lado dos valores altos é muito mais longa. O desenho sugere:',
      alt: ['distribuição simétrica;', 'assimetria positiva;', 'média igual à mediana;', 'ausência de dispersão;', 'assimetria negativa.'], gab: 1, com: 'Os valores altos estão mais <b>espalhados</b>.', ex: ['As partes seriam parecidas.', '', 'A cauda puxa a média.', 'Há caixa e hastes.', 'A mediana ficaria perto de Q3.'] },
    { id: 'wj-fgv07', b: 'FGV', tipo: 'ME', s: 'ass', d: 3, k: 'wj-c1', pg: 'cccc-', q: 'Em uma cidade, a maioria das famílias tem renda baixa, e poucas têm renda muito alta. Para uma curva típica de uma só moda, espera-se que:',
      alt: ['a média seja menor do que a moda;', 'a mediana seja maior do que a média;', 'a moda seja a maior das três;', 'as três medidas sejam iguais;', 'a média seja maior do que a mediana.'], gab: 4, com: 'As rendas muito altas <b>puxam a média</b> para a direita.', ex: ['Isso ocorre com cauda à esquerda.', 'Isso ocorre com cauda à esquerda.', 'Isso ocorre com cauda à esquerda.', 'Isso ocorre na curva simétrica.', ''] },
    { id: 'wj-fcc01', b: 'FCC', tipo: 'ME', s: 'ass', d: 2, k: 'wj-c2', pg: 'cc-cc', q: 'Em uma distribuição com média menor do que a mediana, e mediana menor do que a moda, a assimetria é',
      alt: ['nula.', 'positiva.', 'negativa.', 'à direita.', 'indefinida.'], gab: 2, com: 'A cauda está à <b>esquerda</b>.', ex: ['As três medidas seriam iguais.', 'A média seria a maior.', '', 'É o mesmo que positiva.', 'A ordem das medidas já indica o lado.'] },
    { id: 'wj-fcc02', b: 'FCC', tipo: 'ME', s: 'cur', d: 2, k: 'wj-c6', pg: '-cccc', q: 'A curva mais afilada do que a normal é chamada de',
      alt: ['leptocúrtica.', 'mesocúrtica.', 'platicúrtica.', 'simétrica.', 'amodal.'], gab: 0, com: 'O pico é mais <b>alto e estreito</b>.', ex: ['', 'Tem o achatamento da normal.', 'É a mais achatada.', 'O termo trata dos lados, e não do pico.', 'O termo indica falta de moda.'] },
    { id: 'wj-fcc03', b: 'FCC', tipo: 'ME', s: 'box', d: 2, k: 'wj-c11', pg: 'ccc-c', q: 'No box plot, o comprimento da caixa corresponde à',
      alt: ['mediana.', 'amplitude total.', 'média.', 'amplitude interquartílica.', 'moda.'], gab: 3, com: 'Mede a <b>dispersão</b> da parte central.', ex: ['Ela é o traço dentro da caixa.', 'Ela é o máximo menos o mínimo.', 'Ela não aparece no desenho básico.', '', 'Ela não aparece no desenho básico.'] },
    { id: 'wj-fcc04', b: 'FCC', tipo: 'ME', s: 'box', d: 2, k: 'wj-c9', pg: 'c-ccc', q: 'Os cinco números que formam o box plot são o mínimo, o máximo,',
      alt: ['a média, a moda e a mediana.', 'Q1, a mediana e Q3.', 'Q1, a média e Q3.', 'P10, P50 e P90.', 'a média, a variância e o desvio padrão.'], gab: 1, com: 'São os três <b>quartis</b> e os dois extremos.', ex: ['Média e moda não entram.', '', 'No lugar da média, entra a mediana.', 'A caixa usa quartis.', 'Nenhum deles entra.'] },
    { id: 'wj-fcc05', b: 'FCC', tipo: 'ME', s: 'coe', d: 3, k: 'wj-c3', pg: 'kkkk-', q: 'Se a média é 50, a moda é 44 e o desvio padrão é 12, o primeiro coeficiente de assimetria de Pearson é',
      alt: ['−0,5.', '6,0.', '1,5.', '2,0.', '0,5.'], gab: 4, com: '(50 − 44) ÷ 12 = <b>0,5</b>.', ex: ['Inverteu a ordem da subtração.', 'Não dividiu pelo desvio padrão.', 'Multiplicou por 3, como no segundo coeficiente.', 'Dividiu 12 por 6.', ''] },
    { id: 'wj-fcc06', b: 'FCC', tipo: 'ME', s: 'dis', d: 2, k: 'wj-c12', pg: 'kk-kk', q: 'No critério usual do box plot, multiplica-se a amplitude interquartílica por',
      alt: ['0,5.', '1,0.', '1,5.', '2,5.', '4,0.'], gab: 2, com: 'O resultado sai de <b>Q1</b> para baixo e de <b>Q3</b> para cima.', ex: ['O critério usual é maior.', 'O critério usual é maior.', '', 'O critério usual é menor.', 'O critério usual é menor.'] },
    { id: 'wj-fcc07', b: 'FCC', tipo: 'ME', s: 'dis', d: 3, k: 'wj-c14', pg: 'rr-rr', q: 'Em um box plot com valores discrepantes marcados, os limites são 10 e 90. O maior dado que não passa de 90 é 82. A haste superior termina em',
      alt: ['10, que é o limite inferior.', '50, que é o meio dos limites.', '82.', '90, que é o limite.', '95, que é um discrepante.'], gab: 2, com: 'A haste vai até um <b>dado</b> que existe.', ex: ['Ele fica do outro lado.', 'O meio não define a haste.', '', 'O limite só separa os discrepantes.', 'O discrepante aparece como ponto.'] },
    { id: 'wj-fcc08', b: 'FCC', tipo: 'ME', s: 'ass', d: 1, k: 'wj-c1', pg: 'cc-cc', q: 'Quando a cauda mais longa da curva está à direita, a assimetria é',
      alt: ['negativa.', 'nula.', 'positiva.', 'mesocúrtica.', 'platicúrtica.'], gab: 2, com: 'O nome segue o lado da <b>cauda</b>.', ex: ['A cauda estaria à esquerda.', 'Os lados seriam iguais.', '', 'O termo é da curtose.', 'O termo é da curtose.'] }
  ]
});
