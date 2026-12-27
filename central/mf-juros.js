/* Central de Estudos — Matemática Financeira › Juros simples e compostos. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'mf-juros', revisado: '2026-12-26',
  fontes: 'Fórmulas consagradas da matemática financeira; exemplos e contas próprios, conferidos por cálculo',
  resumo: [
    { t: '🧾 Juros simples', ini: 'é como um aluguel fixo do dinheiro: todo mês você paga o mesmo valor, calculado sempre sobre o que pegou no começo.', h: `
      <p><b>J = C × i × n</b> &nbsp; e &nbsp; <b>M = C × (1 + i × n)</b></p>
      <p>C = capital, i = taxa, n = prazo, J = juros, M = montante.</p>
      <ul><li>Os juros incidem <b>sempre sobre o capital inicial</b>.</li><li>Crescimento em <b>linha reta</b> (progressão aritmética).</li></ul>
      <p><b>Exemplo:</b> R$ 1.000 a 2% ao mês por 6 meses: J = 1.000 × 0,02 × 6 = <b>R$ 120</b>.</p>` },
    { t: '📈 Juros compostos', ini: 'são os juros sobre juros. A cada mês, o que rendeu entra na conta e passa a render também. Por isso cresce cada vez mais rápido.', h: `
      <p><b>M = C × (1 + i)<sup>n</sup></b> &nbsp; e &nbsp; <b>J = M − C</b></p>
      <ul><li>Os juros incidem sobre o <b>montante do período anterior</b>.</li><li>Crescimento <b>exponencial</b> (progressão geométrica).</li></ul>
      <p><b>Exemplo:</b> R$ 1.000 a 10% ao mês por 3 meses: M = 1.000 × 1,1³ = 1.000 × 1,331 = <b>R$ 1.331</b>.</p>
      <p><b>Potências úteis:</b> 1,1² = 1,21 · 1,1³ = 1,331 · 1,2² = 1,44 · 1,05² = 1,1025 · 1,02² = 1,0404.</p>` },
    { t: '🧮 Taxa e prazo na mesma unidade', ini: 'antes de qualquer conta, taxa e tempo precisam falar a mesma língua. Se a taxa é ao mês, o prazo vai em meses.', h: `
      <ul><li><b>Juros simples:</b> converta a taxa <b>dividindo ou multiplicando</b>. 24% ao ano = 2% ao mês.</li>
      <li><b>Juros compostos:</b> não divida. Use a <b>equivalência</b>: (1 + i ano) = (1 + i mês)<sup>12</sup>.</li></ul>
      <p><b>Contagem de dias nos juros simples:</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tipo</th><th>Dias do prazo</th><th>Ano</th></tr></thead><tbody>
      <tr><td><b>Exatos</b></td><td>Calendário</td><td><b>365</b> ou 366</td></tr>
      <tr><td><b>Ordinários ou comerciais</b></td><td>Meses de 30</td><td><b>360</b></td></tr>
      <tr><td><b>Bancários</b></td><td><b>Calendário</b></td><td><b>360</b></td></tr></tbody></table></div>` },
    { t: '⚖️ Simples × compostos', ini: 'em um período inteiro, os dois dão o mesmo. Antes disso, o simples rende mais. Depois, o composto passa na frente e não para mais.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Prazo</th><th>Montante maior</th></tr></thead><tbody>
      <tr><td><b>n &lt; 1</b></td><td>Simples</td></tr><tr><td><b>n = 1</b></td><td>Iguais</td></tr><tr><td><b>n &gt; 1</b></td><td>Compostos</td></tr></tbody></table></div>
      <p>Vale para mesmo capital, mesma taxa e prazo na unidade da taxa.</p>
      <p><b>Exemplo a 10% ao mês:</b> em meio mês, o simples dá fator 1,05; o composto, √1,1 ≈ 1,0488.</p>` },
    { t: '🔀 Prazo quebrado: linear × exponencial', ini: 'quando o prazo não é inteiro, como 2 meses e meio, há dois jeitos de tratar a sobra: juros simples na parte quebrada ou composto em tudo.', h: `
      <ul><li><b>Exponencial:</b> juros compostos em <b>todo</b> o prazo. M = C × (1 + i)<sup>2,5</sup>.</li>
      <li><b>Linear:</b> compostos na parte <b>inteira</b> e <b>simples na fração</b>. M = C × (1 + i)² × (1 + i × 0,5).</li></ul>
      <p>Na linear o montante é <b>maior</b>, porque em prazo menor que um período o simples rende mais.</p>` }
  ],
  bizus: ['Simples: sempre sobre o começo.', 'Se aparecer 1,331, pense em 10% por 3 períodos.', 'Bancário é misto: conta dias reais, mas ano de 360.', 'Menos de um período, o simples ganha.', 'Linear dá mais que exponencial.'],
  jogos: [
    { id: 'mj-j1', tipo: 'liga', t: 'Juros simples sobre R$ 1.000. Quanto rende?', op: ['R$ 60', 'R$ 100', 'R$ 120'], itens: [
      { q: '2% ao mês, 3 meses', r: 0, e: '1.000 × 0,02 × 3.' }, { q: '1% ao mês, 1 ano', r: 2, e: '1.000 × 0,01 × 12.' }, { q: '5% ao mês, 2 meses', r: 1, e: '1.000 × 0,05 × 2.' }] },
    { id: 'mj-j2', tipo: 'liga', t: 'Juros compostos sobre R$ 100. Qual o montante?', op: ['R$ 121', 'R$ 144', 'R$ 133,10'], itens: [
      { q: '10% ao mês, 2 meses', r: 0, e: '1,1² = 1,21.' }, { q: '20% ao mês, 2 meses', r: 1, e: '1,2² = 1,44.' }, { q: '10% ao mês, 3 meses', r: 2, e: '1,1³ = 1,331.' }] },
    { id: 'mj-j3', tipo: 'liga', t: 'Qual contagem de dias?', op: ['Exatos', 'Comerciais', 'Bancários'], itens: [
      { q: 'Dias do calendário e ano de 365', r: 0, e: 'Tudo real.' }, { q: 'Meses de 30 dias e ano de 360', r: 1, e: 'Tudo arredondado.' }, { q: 'Dias do calendário e ano de 360', r: 2, e: 'Mistura os dois.' }] },
    { id: 'mj-j4', tipo: 'liga', t: 'Mesma taxa mensal: qual rende mais?', op: ['Simples', 'Compostos', 'Iguais'], itens: [
      { q: '15 dias', r: 0, e: 'Prazo menor que um período.' }, { q: '1 mês', r: 2, e: 'Um período exato.' }, { q: '2 meses', r: 1, e: 'Prazo maior que um período.' }] },
    { id: 'mj-j5', tipo: 'caca', t: 'Ache a palavra que a banca trocou', itens: [
      { q: 'Na convenção linear, aplicam-se juros [compostos] à parte fracionária do prazo.', c: 'simples', e: 'Compostos só na parte inteira.' },
      { q: 'O montante pela convenção linear é [menor] que pela exponencial.', c: 'maior', e: 'Na fração de período, o simples rende mais.' }] }
  ],
  lei: [],
  subs: [['simples', 'Juros simples'], ['comp', 'Juros compostos'], ['prazo', 'Taxa, prazo e convenções'], ['compara', 'Simples × compostos']],
  tec: [],
  cards: [
    { id: 'mj-c1', f: 'Fórmulas dos juros <b>simples</b>?', v: '• J = <b>C × i × n</b><br>• M = <b>C × (1 + i × n)</b>' },
    { id: 'mj-c2', f: 'Fórmula do montante <b>composto</b>?', v: 'M = <b>C × (1 + i)<sup>n</sup></b>' },
    { id: 'mj-c3', f: 'Mesma taxa: quando o simples rende mais que o composto?', v: 'Quando o prazo é <b>menor que 1 período</b>.' },
    { id: 'mj-c4', f: 'Juros simples: 24% ao ano equivalem a quanto ao mês?', v: '<b>2%</b> (24 ÷ 12)' },
    { id: 'mj-c5', f: 'Convenção linear: como tratar 2,5 períodos?', v: '<b>Compostos</b> em 2 e <b>simples</b> em 0,5.' },
    { id: 'mj-c6', f: 'Juros exatos × bancários?', v: '• Exatos: dias reais, ano <b>365</b><br>• Bancários: dias reais, ano <b>360</b>' },
    { id: 'mj-c7', f: 'Capital dobra em juros simples: qual o prazo?', v: 'n = <b>1 ÷ i</b><br>(juros = capital)' }
  ],
  questoes: [
    { id: 'mj-ce01', b: 'Cebraspe', tipo: 'CE', s: 'simples', d: 1, k: 'mj-c1', q: 'O capital de R$ 2.000,00, aplicado a juros simples de 3% ao mês por 5 meses, produz montante de R$ 2.300,00.', gab: 'C', com: 'J = 2.000 × 0,03 × 5 = 300. M = 2.000 + 300 = <b>R$ 2.300,00</b>.' },
    { id: 'mj-ce02', b: 'Cebraspe', tipo: 'CE', s: 'comp', d: 2, k: 'mj-c2', pg: 'k', q: 'O capital de R$ 10.000,00, aplicado a juros compostos de 2% ao mês por 2 meses, produz montante de R$ 10.400,00.', gab: 'E', x: ['R$ 10.400,00', 'R$ 10.404,00'], com: '<b>O correto seria:</b> 10.000 × 1,02² = 10.000 × 1,0404 = <b>R$ 10.404,00</b>. O valor do item é o dos juros simples.' },
    { id: 'mj-ce03', b: 'Cebraspe', tipo: 'CE', s: 'compara', d: 2, k: 'mj-c3', q: 'Para o mesmo capital e a mesma taxa mensal, o montante a juros simples em 15 dias é maior que o montante a juros compostos.', gab: 'C', com: 'Quinze dias são menos de um período. Nesse intervalo, o regime <b>simples</b> rende mais.' },
    { id: 'mj-ce04', b: 'Cebraspe', tipo: 'CE', s: 'compara', d: 1, k: 'mj-c3', q: 'Aplicado por exatamente um período de capitalização, o mesmo capital gera montantes iguais nos regimes simples e composto, à mesma taxa.', gab: 'C', com: 'Com n = 1, os dois fatores são iguais a <b>1 + i</b>.' },
    { id: 'mj-ce05', b: 'Cebraspe', tipo: 'CE', s: 'prazo', d: 1, k: 'mj-c4', pg: 'k', q: 'No regime de juros simples, a taxa de 24% ao ano corresponde a 8% em um trimestre.', gab: 'E', x: ['8%', '6%'], com: '<b>O correto seria:</b> o ano tem 4 trimestres, então 24% ÷ 4 = <b>6%</b>.' },
    { id: 'mj-ce06', b: 'Cebraspe', tipo: 'CE', s: 'prazo', d: 3, k: 'mj-c5', pg: 'i', q: 'Para prazo não inteiro e superior a um período, o montante calculado pela convenção linear é menor que o calculado pela convenção exponencial.', gab: 'E', x: ['menor', 'maior'], com: '<b>O correto seria:</b> <b>maior</b>. A linear aplica juros simples à fração, e em prazo menor que um período o simples rende mais.' },
    { id: 'mj-fgv01', b: 'FGV', tipo: 'ME', s: 'simples', d: 2, k: 'mj-c7', pg: 'kkk-k', q: 'Um capital foi aplicado a juros simples de 4% ao mês. O tempo necessário para que o montante seja o dobro do capital é de:',
      alt: ['18 meses;', '20 meses;', '24 meses;', '25 meses;', '50 meses.'], gab: 3, com: 'Para dobrar, os juros devem ser iguais ao capital: 0,04 × n = 1, logo n = <b>25 meses</b>.', ex: ['É próximo do prazo nos juros compostos.', 'Corresponde a 5% ao mês.', 'Renderia 96%, e não 100%.', '', 'É o prazo para o montante triplicar.'] },
    { id: 'mj-fgv02', b: 'FGV', tipo: 'ME', s: 'comp', d: 2, k: 'mj-c2', pg: 'k-kkk', q: 'Lia aplicou R$ 5.000,00 a juros compostos de 10% ao mês por 3 meses. Os juros obtidos foram de:',
      alt: ['R$ 1.500,00;', 'R$ 1.655,00;', 'R$ 1.050,00;', 'R$ 6.655,00;', 'R$ 1.605,00.'], gab: 1, com: 'M = 5.000 × 1,331 = 6.655. J = 6.655 − 5.000 = <b>R$ 1.655,00</b>.', ex: ['São os juros simples.', '', 'São os juros compostos de 2 meses.', 'É o montante, e não os juros.', 'Não corresponde ao fator 1,331.'] },
    { id: 'mj-fgv03', b: 'FGV', tipo: 'ME', s: 'prazo', d: 3, k: 'mj-c5', pg: 'kkkk-', q: 'O capital de R$ 10.000,00 foi aplicado à taxa composta de 10% ao mês por 2 meses e 15 dias. Pela convenção linear, com mês de 30 dias, o montante é de:',
      alt: ['R$ 12.500,00;', 'R$ 12.600,00;', 'R$ 12.100,00;', 'R$ 13.310,00;', 'R$ 12.705,00.'], gab: 4, com: 'Parte inteira: 10.000 × 1,1² = 12.100. Fração: 12.100 × (1 + 0,10 × 0,5) = 12.100 × 1,05 = <b>R$ 12.705,00</b>.', ex: ['Usa juros simples em todo o prazo.', 'Soma 5% do capital inicial, e não do montante.', 'Ignora os 15 dias.', 'Arredonda o prazo para 3 meses.', ''] },
    { id: 'mj-fcc01', b: 'FCC', tipo: 'ME', s: 'simples', d: 1, k: 'mj-c1', pg: 'kk-kk', q: 'Um capital de R$ 8.000,00 aplicado a juros simples de 1,5% ao mês, durante 10 meses, rende juros de',
      alt: ['R$ 120,00.', 'R$ 800,00.', 'R$ 1.200,00.', 'R$ 1.284,00.', 'R$ 9.200,00.'], gab: 2, com: 'J = 8.000 × 0,015 × 10 = <b>R$ 1.200,00</b>.', ex: ['São os juros de um único mês.', 'Corresponde a 1% ao mês.', '', 'É próximo do resultado nos juros compostos.', 'É o montante.'] },
    { id: 'mj-fcc02', b: 'FCC', tipo: 'ME', s: 'prazo', d: 2, k: 'mj-c6', pg: '-kkkk', q: 'Um capital de R$ 7.300,00 foi aplicado a juros simples exatos, à taxa de 20% ao ano, por 90 dias de um ano não bissexto. Os juros foram de',
      alt: ['R$ 360,00.', 'R$ 365,00.', 'R$ 400,00.', 'R$ 1.460,00.', 'R$ 120,00.'], gab: 0, com: 'J = 7.300 × 0,20 × 90 ÷ 365 = 1.460 × 90 ÷ 365 = <b>R$ 360,00</b>.', ex: ['', 'Usa o ano comercial de 360 dias.', 'Não corresponde a 90 dias.', 'São os juros de um ano inteiro.', 'São os juros de 30 dias.'] },
    { id: 'mj-fcc03', b: 'FCC', tipo: 'ME', s: 'comp', d: 2, k: 'mj-c2', pg: 'kkk-k', q: 'Um capital de R$ 1.000,00 transformou-se em R$ 1.210,00 após 2 meses, em regime de juros compostos. A taxa mensal foi de',
      alt: ['21%.', '10,5%.', '11%.', '10%.', '12,1%.'], gab: 3, com: '(1 + i)² = 1.210 ÷ 1.000 = 1,21, logo 1 + i = 1,1 e i = <b>10%</b>.', ex: ['É a taxa dos dois meses juntos.', 'É a taxa no regime simples.', '1,11² = 1,2321.', '', 'Divide 1,21 por 10, sem extrair a raiz.'] },
    { id: 'mj-ce07', b: 'Cebraspe', tipo: 'CE', s: 'simples', d: 2, k: 'mj-c1', q: 'O capital de R$ 4.000,00, aplicado a juros simples, rendeu R$ 480,00 em 8 meses. A taxa mensal da aplicação foi de 1,5%.', gab: 'C', com: 'i = J ÷ (C × n) = 480 ÷ (4.000 × 8) = 480 ÷ 32.000 = 0,015 = <b>1,5%</b>.' },
    { id: 'mj-ce08', b: 'Cebraspe', tipo: 'CE', s: 'prazo', d: 3, k: 'mj-c6', pg: 'i', q: 'Para o mesmo capital, a mesma taxa anual e o mesmo número de dias, os juros simples bancários são menores que os juros simples exatos.', gab: 'E', x: ['menores', 'maiores'], com: '<b>O correto seria:</b> <b>maiores</b>. Os dois contam os mesmos dias, mas o bancário divide por 360, e o exato, por 365. Divisor menor, resultado maior.' },
    { id: 'mj-fgv04', b: 'FGV', tipo: 'ME', s: 'comp', d: 2, k: 'mj-c2', pg: 'kk-kk', q: 'O capital de R$ 8.000,00 foi aplicado a juros compostos de 5% ao ano por 2 anos. O montante é de:',
      alt: ['R$ 8.400,00;', 'R$ 8.800,00;', 'R$ 8.820,00;', 'R$ 9.261,00;', 'R$ 9.680,00.'], gab: 2, com: 'M = 8.000 × 1,05² = 8.000 × 1,1025 = <b>R$ 8.820,00</b>.', ex: ['É o montante de um único ano.', 'É o montante a juros simples.', '', 'É o montante de três anos.', 'Aplica 10% em cada ano.'] },
    { id: 'mj-fgv05', b: 'FGV', tipo: 'ME', s: 'simples', d: 3, k: 'mj-c1', pg: 'k-kkk', q: 'Dois capitais iguais foram aplicados a juros simples: o primeiro a 2% ao mês por 5 meses, e o segundo a 3% ao mês por 4 meses. Juntos, renderam R$ 1.100,00. O valor de cada capital é:',
      alt: ['R$ 2.500,00;', 'R$ 5.000,00;', 'R$ 5.500,00;', 'R$ 10.000,00;', 'R$ 11.000,00.'], gab: 1, com: 'O primeiro rende 10% e o segundo, 12%. Juntos, 22% de um capital: 1.100 ÷ 0,22 = <b>R$ 5.000,00</b>.', ex: ['Divide o capital por 2 sem necessidade.', '', 'Divide 1.100 por 0,20, em vez de 0,22.', 'É a soma dos dois capitais.', 'Considera só o rendimento de 10%.'] },
    { id: 'mj-fgv06', b: 'FGV', tipo: 'ME', s: 'compara', d: 2, k: 'mj-c3', pg: 'k-kkk', q: 'O capital de R$ 10.000,00 pode ser aplicado por 3 meses à taxa de 10% ao mês. A diferença entre o montante a juros compostos e o montante a juros simples é de:',
      alt: ['R$ 100,00;', 'R$ 310,00;', 'R$ 331,00;', 'R$ 3.000,00;', 'R$ 3.310,00.'], gab: 1, com: 'Compostos: 10.000 × 1,331 = 13.310. Simples: 10.000 × 1,3 = 13.000. Diferença: <b>R$ 310,00</b>.', ex: ['É a diferença depois de 2 meses.', '', 'Confunde a diferença com os algarismos do fator 1,331.', 'São os juros simples.', 'São os juros compostos.'] },
    { id: 'mj-fcc04', b: 'FCC', tipo: 'ME', s: 'prazo', d: 2, k: 'mj-c4', pg: 'k-kkk', q: 'Um capital de R$ 6.000,00 foi aplicado a juros simples de 18% ao ano por 5 meses. Os juros foram de',
      alt: ['R$ 90,00.', 'R$ 450,00.', 'R$ 540,00.', 'R$ 1.080,00.', 'R$ 5.400,00.'], gab: 1, com: '18% ÷ 12 = 1,5% ao mês. J = 6.000 × 0,015 × 5 = <b>R$ 450,00</b>.', ex: ['São os juros de um único mês.', '', 'São os juros de 6 meses.', 'São os juros de um ano inteiro.', 'Multiplica a taxa anual por 5.'] },
    { id: 'mj-fcc05', b: 'FCC', tipo: 'ME', s: 'comp', d: 3, k: 'mj-c2', pg: 'k-kkk', q: 'Um capital aplicado a juros compostos de 10% ao ano gerou montante de R$ 14.641,00 ao fim de 4 anos. O capital era de',
      alt: ['R$ 9.090,91.', 'R$ 10.000,00.', 'R$ 10.457,86.', 'R$ 11.000,00.', 'R$ 13.310,00.'], gab: 1, com: 'C = M ÷ 1,1<sup>4</sup> = 14.641 ÷ 1,4641 = <b>R$ 10.000,00</b>.', ex: ['Desconta 5 anos.', '', 'Divide por 1,4, como nos juros simples.', 'Desconta só 3 anos.', 'Desconta só 1 ano.'] },
    { id: 'mj-fcc06', b: 'FCC', tipo: 'ME', s: 'compara', d: 2, k: 'mj-c3', pg: 'xxxx-', q: 'Um mesmo capital pode ser aplicado a juros simples ou a juros compostos, sempre à taxa de 8% ao mês. O montante a juros simples será maior se a aplicação durar',
      alt: ['exatamente um mês.', 'um mês e meio.', 'um ano.', 'dois meses.', 'quinze dias.'], gab: 4, com: 'Só em prazo <b>menor que um período</b> (aqui, um mês) o simples rende mais.', ex: ['Em um período exato, os montantes são iguais.', 'Acima de um período, o composto rende mais.', 'Acima de um período, o composto rende mais.', 'Acima de um período, o composto rende mais.', ''] },
    { id: 'mj-fcc07', b: 'FCC', tipo: 'ME', s: 'simples', d: 3, k: 'mj-c7', pg: 'kkk-k', q: 'Um capital aplicado a juros simples de 5% ao mês triplica de valor em',
      alt: ['20 meses.', '23 meses.', '30 meses.', '40 meses.', '60 meses.'], gab: 3, com: 'Para triplicar, os juros devem ser o <b>dobro</b> do capital: 0,05 × n = 2, logo n = <b>40 meses</b>.', ex: ['É o prazo para dobrar.', 'É o prazo aproximado nos juros compostos.', 'Renderia 150%, e não 200%.', '', 'Considera juros iguais ao triplo do capital.'] }
  ]
});
