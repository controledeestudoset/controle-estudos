/* Central de Estudos — Contabilidade de Custos › Apuração do custo de produção. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'cc-apuracao', revisado: '2026-12-26',
  fontes: 'Conceitos consagrados da contabilidade de custos; exemplos e contas próprios, conferidos por cálculo',
  resumo: [
    { t: '🧱 Os três ingredientes do custo', ini: 'todo produto junta três coisas: o material, o trabalho de quem faz e os gastos gerais da fábrica, como energia e aluguel.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Componente</th><th>Exemplo</th></tr></thead><tbody>
      <tr><td><b>MD</b> material direto</td><td>Madeira da mesa</td></tr>
      <tr><td><b>MOD</b> mão de obra direta</td><td>Marceneiro</td></tr>
      <tr><td><b>CIF</b> custos indiretos</td><td>Aluguel da fábrica, supervisor</td></tr></tbody></table></div>
      <p><b>Dois agrupamentos que caem:</b></p>
      <ul><li><b>Custo primário</b> = MD + MOD.</li><li><b>Custo de transformação</b> = MOD + CIF.</li></ul>
      <p>A <b>MOD aparece nos dois</b>. Por isso, somar os dois conta a MOD <b>duas vezes</b>.</p>` },
    { t: '🪵 Material consumido', ini: 'comprar não é gastar. Só entra no custo o material que saiu do estoque e foi para a produção.', h: `
      <p><b>Consumo = estoque inicial + compras − estoque final</b></p>
      <p><b>Exemplo que usaremos em tudo:</b> estoque inicial R$ 10.000, compras R$ 50.000 e estoque final R$ 8.000.</p>
      <p>10.000 + 50.000 − 8.000 = <b>R$ 52.000</b>.</p>
      <p>As compras entram <b>líquidas</b>: sem tributos recuperáveis e sem devoluções, e com o frete da compra.</p>` },
    { t: '🏭 CPP: custo de produção do período', ini: 'é tudo o que a fábrica gastou no mês para produzir, tenha terminado o produto ou não.', h: `
      <p><b>CPP = MD consumido + MOD + CIF</b></p>
      <p>Com MOD de R$ 30.000 e CIF de R$ 18.000:</p>
      <p>52.000 + 30.000 + 18.000 = <b>R$ 100.000</b>.</p>
      <ul><li>Custo primário: 52.000 + 30.000 = <b>82.000</b>.</li><li>Custo de transformação: 30.000 + 18.000 = <b>48.000</b>.</li></ul>
      <p><b>Confira:</b> 82.000 + 48.000 − 30.000 de MOD repetida = 100.000.</p>` },
    { t: '✅ CPA: custo da produção acabada', ini: 'é o custo do que ficou pronto no mês. Inclui o que já estava pela metade antes e deixa de fora o que não terminou.', h: `
      <p><b>CPA = estoque inicial em elaboração + CPP − estoque final em elaboração</b></p>
      <p>Com estoque inicial de R$ 12.000 e final de R$ 22.000:</p>
      <p>12.000 + 100.000 − 22.000 = <b>R$ 90.000</b>.</p>
      <ul><li>Estoque em elaboração <b>cresceu</b>: CPA <b>menor</b> que o CPP.</li><li><b>Diminuiu</b>: CPA <b>maior</b> que o CPP.</li><li><b>Não mudou</b>: são <b>iguais</b>.</li></ul>` },
    { t: '🛒 CPV e lucro bruto', ini: 'por fim, só vira gasto do resultado o custo do que foi vendido. O que está pronto e não saiu continua no estoque.', h: `
      <p><b>CPV = estoque inicial de acabados + CPA − estoque final de acabados</b></p>
      <p>Com estoque inicial de R$ 20.000 e final de R$ 30.000:</p>
      <p>20.000 + 90.000 − 30.000 = <b>R$ 80.000</b>.</p>
      <div class="ce-tw"><table class="tbl"><tbody>
      <tr><td>Receita líquida de vendas</td><td>130.000</td></tr>
      <tr><td>(−) CPV</td><td>(80.000)</td></tr>
      <tr><td><b>Lucro bruto</b></td><td><b>50.000</b></td></tr></tbody></table></div>
      <p><b>O padrão é sempre o mesmo:</b> inicial + entrou − final.</p>
      <p>Comissões e despesas administrativas <b>não</b> entram: são descontadas <b>depois</b> do lucro bruto.</p>` }
  ],
  bizus: ['Primário: o que se vê no produto. Transformação: o que o faz.', 'Inicial mais compras menos final.', 'CPP é o que gastou, pronto ou não.', 'Sobrou mais produto pela metade? CPA cai.', 'Inicial + entrou − final, três vezes seguidas.'],
  jogos: [
    { id: 'ac-j1', tipo: 'liga', t: 'Em qual grupo entra?', op: ['Material direto', 'Mão de obra direta', 'Custo indireto'], itens: [
      { q: 'Tecido da camisa', r: 0, e: 'Compõe o produto.' }, { q: 'Costureira da linha de produção', r: 1, e: 'Trabalha no produto.' }, { q: 'Aluguel da fábrica', r: 2, e: 'Atende a todos os produtos.' }] },
    { id: 'ac-j2', tipo: 'liga', t: 'Qual é o consumo de material?', op: ['R$ 40', 'R$ 50', 'R$ 60'], itens: [
      { q: 'Inicial 10, compras 45, final 5', r: 1, e: '10 + 45 − 5.' }, { q: 'Inicial 20, compras 50, final 10', r: 2, e: '20 + 50 − 10.' }, { q: 'Inicial 0, compras 55, final 15', r: 0, e: '55 − 15.' }] },
    { id: 'ac-j3', tipo: 'liga', t: 'Com MD 40, MOD 30 e CIF 20, quanto dá?', op: ['50', '70', '90'], itens: [
      { q: 'Custo primário', r: 1, e: '40 + 30.' }, { q: 'Custo de transformação', r: 0, e: '30 + 20.' }, { q: 'Custo de produção do período', r: 2, e: '40 + 30 + 20.' }] },
    { id: 'ac-j4', tipo: 'liga', t: 'Comparado ao CPP, o CPA será…', op: ['Maior', 'Menor', 'Igual'], itens: [
      { q: 'Estoque em elaboração subiu de 10 para 25', r: 1, e: 'Parte do gasto ficou em processo.' }, { q: 'Estoque em elaboração caiu de 30 para 10', r: 0, e: 'Terminou produção anterior.' }, { q: 'Estoque em elaboração ficou em 15', r: 2, e: 'Sem variação.' }] },
    { id: 'ac-j5', tipo: 'liga', t: 'Qual é o CPV?', op: ['R$ 80', 'R$ 90', 'R$ 100'], itens: [
      { q: 'Acabados: inicial 10, CPA 100, final 20', r: 1, e: '10 + 100 − 20.' }, { q: 'Acabados: inicial 30, CPA 90, final 20', r: 2, e: '30 + 90 − 20.' }, { q: 'Acabados: inicial 0, CPA 95, final 15', r: 0, e: '95 − 15.' }] }
  ],
  lei: [],
  subs: [['comp', 'Componentes e agrupamentos'], ['cpp', 'Consumo e CPP'], ['cpa', 'CPA'], ['cpv', 'CPV e lucro bruto']],
  tec: [],
  cards: [
    { id: 'ac-c1', f: 'Custo primário?', v: '<b>MD + MOD</b>' },
    { id: 'ac-c2', f: 'Custo de transformação?', v: '<b>MOD + CIF</b>' },
    { id: 'ac-c3', f: 'Consumo de material?', v: 'Inicial + compras − <b>final</b>' },
    { id: 'ac-c4', f: 'Custo de produção do período (CPP)?', v: '<b>MD consumido + MOD + CIF</b>' },
    { id: 'ac-c5', f: 'Custo da produção acabada (CPA)?', v: 'Inicial <b>em elaboração</b> + CPP − final em elaboração' },
    { id: 'ac-c6', f: 'Custo dos produtos vendidos (CPV)?', v: 'Inicial <b>de acabados</b> + CPA − final de acabados' },
    { id: 'ac-c7', f: 'O estoque em elaboração cresceu: CPA × CPP?', v: 'CPA <b>menor</b> que o CPP.' },
    { id: 'ac-c8', f: 'Primário + transformação = CPP?', v: '<b>Não.</b> É preciso tirar uma MOD, contada duas vezes.' }
  ],
  questoes: [
    { id: 'ac-ce01', b: 'Cebraspe', tipo: 'CE', s: 'comp', d: 1, k: 'ac-c2', pg: 'c', q: 'O custo de transformação corresponde à soma do material direto com a mão de obra direta.', gab: 'E', x: ['do material direto com a mão de obra direta', 'da mão de obra direta com os custos indiretos de fabricação'], com: '<b>O correto seria:</b> <b>MOD + CIF</b>. Material direto mais mão de obra direta é o custo <b>primário</b>.' },
    { id: 'ac-ce02', b: 'Cebraspe', tipo: 'CE', s: 'cpa', d: 1, k: 'ac-c5', q: 'Se o estoque de produtos em elaboração não variar no período, o custo da produção acabada será igual ao custo de produção do período.', gab: 'C', com: 'O inicial e o final se anulam na conta.' },
    { id: 'ac-ce03', b: 'Cebraspe', tipo: 'CE', s: 'cpp', d: 2, k: 'ac-c3', q: 'Com estoque inicial de matéria-prima de R$ 5.000, compras líquidas de R$ 40.000 e estoque final de R$ 7.000, o consumo do período é de R$ 38.000.', gab: 'C', com: '5.000 + 40.000 − 7.000 = <b>38.000</b>.' },
    { id: 'ac-ce04', b: 'Cebraspe', tipo: 'CE', s: 'cpv', d: 2, k: 'ac-c6', pg: 'i', q: 'Mantidos os demais valores, quanto maior o estoque final de produtos acabados, maior o custo dos produtos vendidos.', gab: 'E', x: ['maior o custo dos produtos vendidos', 'menor o custo dos produtos vendidos'], com: '<b>O correto seria:</b> <b>menor</b>. O estoque final é subtraído: o que ficou não foi vendido.' },
    { id: 'ac-ce05', b: 'Cebraspe', tipo: 'CE', s: 'cpa', d: 3, k: 'ac-c5', pg: 'k', q: 'Se o custo da produção acabada foi de R$ 200 mil e os estoques inicial e final em elaboração foram de R$ 30 mil e R$ 50 mil, o custo de produção do período foi de R$ 180 mil.', gab: 'E', x: ['R$ 180 mil', 'R$ 220 mil'], com: '<b>O correto seria:</b> <b>R$ 220 mil</b>. 30 + CPP − 50 = 200, logo CPP = 220.' },
    { id: 'ac-ce06', b: 'Cebraspe', tipo: 'CE', s: 'comp', d: 3, k: 'ac-c8', q: 'Se o custo primário é de R$ 60 mil, o de transformação é de R$ 50 mil e a mão de obra direta é de R$ 20 mil, o custo de produção do período é de R$ 90 mil.', gab: 'C', com: '60 + 50 − 20 = <b>90</b>. A mão de obra direta está nos dois agrupamentos e deve ser descontada uma vez.' },
    { id: 'ac-fgv01', b: 'FGV', tipo: 'ME', s: 'cpv', d: 3, k: 'ac-c6', pg: 'kkk-k', q: 'Uma indústria tinha R$ 8.000 em matéria-prima, comprou R$ 62.000 e terminou com R$ 10.000. A mão de obra direta foi de R$ 45.000 e os custos indiretos, de R$ 25.000. Os produtos em elaboração passaram de R$ 15.000 para R$ 5.000 e os acabados, de R$ 12.000 para R$ 32.000. O custo dos produtos vendidos foi de:',
      alt: ['R$ 100.000;', 'R$ 130.000;', 'R$ 140.000;', 'R$ 120.000;', 'R$ 160.000.'], gab: 3, com: 'Consumo: 60.000. CPP: 60.000 + 45.000 + 25.000 = 130.000. CPA: 15.000 + 130.000 − 5.000 = 140.000. CPV: 12.000 + 140.000 − 32.000 = <b>120.000</b>.', ex: ['Inverte os estoques em elaboração.', 'É o custo de produção do período.', 'É o custo da produção acabada.', '', 'Inverte os estoques de acabados.'] },
    { id: 'ac-fgv02', b: 'FGV', tipo: 'ME', s: 'comp', d: 2, k: 'ac-c8', pg: '-ccck', q: 'Em um período, o custo primário foi de R$ 115.000, o custo de transformação, de R$ 80.000 e o custo de produção, de R$ 150.000. A mão de obra direta foi de:',
      alt: ['R$ 45.000;', 'R$ 35.000;', 'R$ 70.000;', 'R$ 150.000;', 'R$ 195.000.'], gab: 0, com: '115.000 + 80.000 − 150.000 = <b>45.000</b>. É a parte contada duas vezes.', ex: ['', 'São os custos indiretos: 150.000 − 115.000.', 'É o material direto: 150.000 − 80.000.', 'É o próprio custo de produção.', 'Soma os dois grupos sem tirar nada.'] },
    { id: 'ac-fgv03', b: 'FGV', tipo: 'ME', s: 'cpv', d: 2, k: 'ac-c6', pg: 'kckk-', q: 'No mês, a receita líquida foi de R$ 200.000 e o custo da produção acabada, de R$ 130.000. O estoque de produtos acabados passou de R$ 10.000 para R$ 25.000. As comissões sobre vendas somaram R$ 8.000. O lucro bruto foi de:',
      alt: ['R$ 70.000;', 'R$ 77.000;', 'R$ 55.000;', 'R$ 60.000;', 'R$ 85.000.'], gab: 4, com: 'CPV: 10.000 + 130.000 − 25.000 = 115.000. Lucro bruto: 200.000 − 115.000 = <b>85.000</b>.', ex: ['Usa o custo da produção acabada como CPV.', 'Desconta a comissão, que é despesa e vem depois.', 'Inverte os estoques de acabados.', 'Esquece de subtrair o estoque final.', ''] },
    { id: 'ac-fcc01', b: 'FCC', tipo: 'ME', s: 'comp', d: 1, k: 'ac-c1', pg: 'c-ccc', q: 'O custo primário é formado por',
      alt: ['mão de obra direta e custos indiretos.', 'material direto e mão de obra direta.', 'material direto e custos indiretos.', 'custos fixos e despesas fixas.', 'todos os custos de produção do período.'], gab: 1, com: 'Primário = <b>MD + MOD</b>.', ex: ['Isso é o custo de transformação.', '', 'Falta a mão de obra direta e sobram os indiretos.', 'Despesas não são custo.', 'Isso é o CPP, que inclui também os indiretos.'] },
    { id: 'ac-fcc02', b: 'FCC', tipo: 'ME', s: 'cpa', d: 2, k: 'ac-c5', pg: 'kk-kk', q: 'O custo de produção do período foi de R$ 90.000, e os estoques inicial e final de produtos em elaboração, de R$ 14.000 e R$ 9.000. O custo da produção acabada foi de',
      alt: ['R$ 85.000.', 'R$ 90.000.', 'R$ 95.000.', 'R$ 104.000.', 'R$ 113.000.'], gab: 2, com: '14.000 + 90.000 − 9.000 = <b>95.000</b>.', ex: ['Inverte os estoques.', 'Ignora a variação do estoque em elaboração.', '', 'Esquece de subtrair o estoque final.', 'Soma os dois estoques.'] },
    { id: 'ac-fcc03', b: 'FCC', tipo: 'ME', s: 'cpa', d: 1, k: 'ac-c7', pg: '-iccx', q: 'Mantidos os demais valores, o aumento do estoque final de produtos em elaboração',
      alt: ['reduz o custo da produção acabada.', 'aumenta o custo da produção acabada.', 'aumenta o consumo de matéria-prima.', 'reduz o custo de produção do período.', 'não afeta o custo da produção acabada.'], gab: 0, com: 'O estoque final em elaboração é <b>subtraído</b> do CPA.', ex: ['', 'O efeito é o contrário.', 'O consumo depende do estoque de matéria-prima.', 'O CPP não depende do estoque em elaboração.', 'Ele entra na conta, com sinal negativo.'] },
    { id: 'ac-ce07', b: 'Cebraspe', tipo: 'CE', s: 'cpp', d: 3, k: 'ac-c3', pg: 'k', q: 'Se o consumo de matéria-prima foi de R$ 70 mil, o estoque inicial, de R$ 12 mil e o final, de R$ 9 mil, as compras líquidas do período foram de R$ 73 mil.', gab: 'E', x: ['R$ 73 mil', 'R$ 67 mil'], com: '<b>O correto seria:</b> 12 + compras − 9 = 70. Logo, compras = <b>R$ 67 mil</b>.' },
    { id: 'ac-ce08', b: 'Cebraspe', tipo: 'CE', s: 'cpa', d: 2, k: 'ac-c7', q: 'Se o estoque final de produtos em elaboração supera o inicial, o custo da produção acabada é menor que o custo de produção do período.', gab: 'C', com: 'Parte do gasto do período ficou nos produtos ainda não terminados.' },
    { id: 'ac-ce09', b: 'Cebraspe', tipo: 'CE', s: 'cpv', d: 2, k: 'ac-c6', pg: 'c', q: 'A comissão paga aos vendedores integra o custo dos produtos vendidos, por variar com as vendas.', gab: 'E', x: ['integra o custo dos produtos vendidos, por variar com as vendas', 'é despesa e não integra o custo dos produtos vendidos'], com: '<b>O correto seria:</b> a comissão é <b>despesa</b> de venda. Variar com as vendas não a transforma em custo.' },
    { id: 'ac-fgv04', b: 'FGV', tipo: 'ME', s: 'cpp', d: 2, k: 'ac-c4', pg: 'k-ccc', q: 'No mês, uma fábrica consumiu R$ 48.000 de material direto e teve os seguintes gastos: mão de obra direta, R$ 22.000; aluguel da fábrica, R$ 9.000; energia da fábrica, R$ 5.000; salários administrativos, R$ 6.000; propaganda, R$ 4.000. O custo de produção do período foi de:',
      alt: ['R$ 70.000;', 'R$ 84.000;', 'R$ 88.000;', 'R$ 90.000;', 'R$ 94.000.'], gab: 1, com: '48.000 + 22.000 + 9.000 + 5.000 = <b>84.000</b>. Salários administrativos e propaganda são despesas.', ex: ['Esquece os custos indiretos.', '', 'Inclui a propaganda, que é despesa.', 'Inclui os salários administrativos, que são despesa.', 'Inclui as duas despesas.'] },
    { id: 'ac-fgv05', b: 'FGV', tipo: 'ME', s: 'cpa', d: 3, k: 'ac-c5', pg: 'kk-kk', q: 'O custo de produção do período foi de R$ 160.000, e o da produção acabada, de R$ 150.000. O estoque inicial de produtos em elaboração era de R$ 20.000. O estoque final de produtos em elaboração é de:',
      alt: ['R$ 10.000;', 'R$ 20.000;', 'R$ 30.000;', 'R$ 170.000;', 'R$ 330.000.'], gab: 2, com: '20.000 + 160.000 − final = 150.000. Logo, final = <b>30.000</b>.', ex: ['Diminui do estoque inicial os R$ 10.000 que deveriam ser somados.', 'Supõe que o estoque não variou.', '', 'Soma o estoque inicial ao custo da produção acabada.', 'Soma todos os valores.'] },
    { id: 'ac-fgv06', b: 'FGV', tipo: 'ME', s: 'cpv', d: 3, k: 'ac-c6', pg: '-kkkc', q: 'Uma indústria teve receita líquida de R$ 90.000 e lucro bruto de R$ 30.000. O estoque de produtos acabados passou de R$ 8.000 para R$ 14.000. O custo da produção acabada foi de:',
      alt: ['R$ 66.000;', 'R$ 68.000;', 'R$ 74.000;', 'R$ 82.000;', 'R$ 96.000.'], gab: 0, com: 'CPV: 90.000 − 30.000 = 60.000. Então 8.000 + CPA − 14.000 = 60.000, e CPA = <b>66.000</b>.', ex: ['', 'Soma o estoque inicial ao CPV e ignora o final.', 'Soma o estoque final e ignora o inicial.', 'Soma os dois estoques ao CPV.', 'Parte da receita, e não do CPV.'] },
    { id: 'ac-fcc04', b: 'FCC', tipo: 'ME', s: 'cpp', d: 2, k: 'ac-c3', pg: 'k-kkk', q: 'O estoque inicial de matéria-prima era de R$ 15.000, as compras líquidas foram de R$ 60.000 e o consumo, de R$ 63.000. O estoque final é de',
      alt: ['R$ 3.000.', 'R$ 12.000.', 'R$ 18.000.', 'R$ 48.000.', 'R$ 138.000.'], gab: 1, com: '15.000 + 60.000 − 63.000 = <b>12.000</b>.', ex: ['É só a diferença entre consumo e compras.', '', 'Soma a diferença, quando deveria subtrair.', 'Ignora as compras.', 'Soma todos os valores.'] },
    { id: 'ac-fcc05', b: 'FCC', tipo: 'ME', s: 'comp', d: 2, k: 'ac-c2', pg: 'ccc-c', q: 'Em um período, houve consumo de material direto de R$ 50.000, mão de obra direta de R$ 20.000 e custos indiretos de R$ 35.000. O custo de transformação foi de',
      alt: ['R$ 105.000.', 'R$ 85.000.', 'R$ 70.000.', 'R$ 55.000.', 'R$ 35.000.'], gab: 3, com: '20.000 + 35.000 = <b>55.000</b>.', ex: ['É o custo de produção do período.', 'Soma o material direto aos indiretos.', 'É o custo primário.', '', 'São só os custos indiretos.'] },
    { id: 'ac-fcc06', b: 'FCC', tipo: 'ME', s: 'cpv', d: 2, k: 'ac-c6', pg: '-kkkk', q: 'O estoque inicial de produtos acabados era de R$ 18.000, o custo da produção acabada foi de R$ 120.000 e o estoque final, de R$ 25.000. O custo dos produtos vendidos foi de',
      alt: ['R$ 113.000.', 'R$ 120.000.', 'R$ 127.000.', 'R$ 138.000.', 'R$ 163.000.'], gab: 0, com: '18.000 + 120.000 − 25.000 = <b>113.000</b>.', ex: ['', 'Ignora a variação do estoque.', 'Inverte os estoques.', 'Esquece de subtrair o estoque final.', 'Soma os dois estoques.'] },
    { id: 'ac-fcc07', b: 'FCC', tipo: 'ME', s: 'cpv', d: 2, k: 'ac-c6', pg: 'iiii-', q: 'Na apuração do resultado industrial, os valores são obtidos na seguinte ordem:',
      alt: ['custo dos produtos vendidos, custo da produção acabada, custo de produção do período e consumo de materiais.', 'custo de produção do período, consumo de materiais, custo dos produtos vendidos e custo da produção acabada.', 'consumo de materiais, custo da produção acabada, custo de produção do período e custo dos produtos vendidos.', 'consumo de materiais, custo de produção do período, custo dos produtos vendidos e custo da produção acabada.', 'consumo de materiais, custo de produção do período, custo da produção acabada e custo dos produtos vendidos.'], gab: 4, com: 'Cada etapa usa o resultado da anterior.', ex: ['É a ordem inversa.', 'O consumo de materiais vem primeiro.', 'O custo do período vem antes da produção acabada.', 'A produção acabada vem antes da vendida.', ''] },
    { id: 'ac-fcc08', b: 'FCC', tipo: 'ME', s: 'cpp', d: 2, k: 'ac-c4', pg: 'cc-cc', q: 'Integra o custo de produção do período',
      alt: ['a comissão dos vendedores.', 'o frete de entrega ao cliente.', 'a depreciação das máquinas da fábrica.', 'o juro de empréstimo para capital de giro.', 'o salário do diretor financeiro.'], gab: 2, com: 'É custo <b>indireto</b> de fabricação.', ex: ['É despesa de venda.', 'É despesa de venda.', '', 'É despesa financeira.', 'É despesa administrativa.'] }
  ]
});
