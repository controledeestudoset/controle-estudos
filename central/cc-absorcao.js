/* Central de Estudos — Contabilidade de Custos › Custeio por absorção e variável. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'cc-absorcao', revisado: '2026-12-26',
  fontes: 'Conceitos consagrados da contabilidade de custos; exemplos e contas próprios, conferidos por cálculo',
  resumo: [
    { t: '🧩 A diferença em uma frase', ini: 'os dois métodos discordam sobre um ponto só: o aluguel da fábrica entra no valor de cada produto ou vira gasto do mês?', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Gasto</th><th>Absorção</th><th>Variável</th></tr></thead><tbody>
      <tr><td>Custo <b>variável</b></td><td>Produto</td><td>Produto</td></tr>
      <tr><td>Custo <b>fixo</b> de produção</td><td><b>Produto</b></td><td><b>Resultado do período</b></td></tr>
      <tr><td><b>Despesas</b>, fixas ou variáveis</td><td>Resultado</td><td>Resultado</td></tr></tbody></table></div>
      <p><b>Atenção:</b> a <b>despesa variável</b>, como a comissão, <b>não</b> entra no estoque em nenhum dos dois.</p>
      <p><b>Exemplo que usaremos em tudo:</b></p>
      <ul><li>produziu <b>1.000</b> e vendeu <b>800</b>, sem estoque inicial;</li><li>preço R$ 100, custo variável R$ 40 e comissão R$ 5 por unidade;</li><li>custos fixos <b>R$ 30.000</b> e despesas fixas R$ 10.000.</li></ul>` },
    { t: '🧽 Custeio por absorção', ini: 'cada produto “absorve” um pedaço de todos os custos da fábrica. O que não foi vendido fica guardado no estoque com esse pedaço dentro.', h: `
      <p><b>Custo unitário = custo variável + (custos fixos ÷ quantidade produzida)</b></p>
      <p>40 + (30.000 ÷ <b>1.000</b>) = <b>R$ 70</b>.</p>
      <div class="ce-tw"><table class="tbl"><tbody>
      <tr><td>Vendas (800 × 100)</td><td>80.000</td></tr>
      <tr><td>(−) CPV (800 × 70)</td><td>(56.000)</td></tr>
      <tr><td><b>Lucro bruto</b></td><td><b>24.000</b></td></tr>
      <tr><td>(−) Comissões (800 × 5)</td><td>(4.000)</td></tr>
      <tr><td>(−) Despesas fixas</td><td>(10.000)</td></tr>
      <tr><td><b>Lucro</b></td><td><b>10.000</b></td></tr></tbody></table></div>
      <p>Estoque final: 200 × 70 = <b>R$ 14.000</b>.</p>
      <p><b>Divida pela produção</b>, e não pela venda.</p>` },
    { t: '📈 Custeio variável', ini: 'aqui o produto só carrega o que ele mesmo gastou. O aluguel da fábrica vai inteiro para o resultado do mês, vendendo muito ou pouco.', h: `
      <p><b>Custo unitário = só o custo variável</b> = R$ 40.</p>
      <div class="ce-tw"><table class="tbl"><tbody>
      <tr><td>Vendas (800 × 100)</td><td>80.000</td></tr>
      <tr><td>(−) Custos variáveis (800 × 40)</td><td>(32.000)</td></tr>
      <tr><td>(−) Comissões (800 × 5)</td><td>(4.000)</td></tr>
      <tr><td><b>Margem de contribuição</b></td><td><b>44.000</b></td></tr>
      <tr><td>(−) Custos fixos, inteiros</td><td>(30.000)</td></tr>
      <tr><td>(−) Despesas fixas</td><td>(10.000)</td></tr>
      <tr><td><b>Lucro</b></td><td><b>4.000</b></td></tr></tbody></table></div>
      <p>Estoque final: 200 × 40 = <b>R$ 8.000</b>.</p>
      <p>Também é chamado de custeio <b>direto</b>.</p>` },
    { t: '🔀 Por que os lucros diferem', ini: 'a diferença é o pedaço de custo fixo que ficou guardado no estoque. Sobrou produto, a absorção mostra lucro maior.', h: `
      <p><b>Diferença = custo fixo unitário × variação do estoque em unidades</b></p>
      <p>30 × 200 = <b>R$ 6.000</b>. Confere: 10.000 − 4.000.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Situação</th><th>Lucro maior</th></tr></thead><tbody>
      <tr><td>Produção <b>maior</b> que vendas</td><td><b>Absorção</b></td></tr>
      <tr><td>Produção <b>igual</b> às vendas</td><td><b>Iguais</b></td></tr>
      <tr><td>Produção <b>menor</b> que vendas</td><td><b>Variável</b></td></tr></tbody></table></div>
      <p>A tabela supõe custo fixo unitário <b>igual</b> entre os períodos.</p>` },
    { t: '🎯 Para que serve cada um', ini: 'um serve para mostrar as contas ao público e ao Fisco. O outro ajuda o dono a decidir.', h: `
      <ul><li><b>Absorção:</b> aceito nas demonstrações <b>externas</b>. Na norma contábil, o estoque inclui os custos fixos de produção.</li>
      <li><b>Variável:</b> uso <b>gerencial</b>. Mostra a margem de contribuição e evita o rateio de custos fixos.</li></ul>
      <p><b>Cuidado gerencial:</b> na absorção, <b>produzir mais</b> sem vender mais <b>aumenta o lucro</b>, porque parte do custo fixo vai para o estoque.</p>
      <p>No exemplo, se a fábrica produzisse 1.500 e vendesse os mesmos 800, o fixo unitário cairia de R$ 30 para <b>R$ 20</b>. O lucro por absorção subiria para <b>R$ 18.000</b>. No variável, continuaria em <b>R$ 4.000</b>.</p>` }
  ],
  bizus: ['Só o custo FIXO separa os métodos.', 'Absorve tudo da fábrica; divide pelo que PRODUZIU.', 'No variável, o fixo vai inteiro para o resultado.', 'Sobrou estoque, sobrou lucro na absorção.', 'Absorção para fora; variável para dentro.'],
  jogos: [
    { id: 'ab-j1', tipo: 'liga', t: 'O gasto entra no estoque em qual método?', op: ['Nos dois', 'Só na absorção', 'Em nenhum'], itens: [
      { q: 'Matéria-prima', r: 0, e: 'É custo variável.' }, { q: 'Aluguel da fábrica', r: 1, e: 'É custo fixo de produção.' }, { q: 'Comissão do vendedor', r: 2, e: 'É despesa, ainda que variável.' }] },
    { id: 'ab-j2', tipo: 'liga', t: 'Qual é o custo unitário por absorção?', op: ['R$ 15', 'R$ 20', 'R$ 25'], itens: [
      { q: 'Variável 10, fixos 5.000, produção 1.000', r: 0, e: '10 + 5.' }, { q: 'Variável 15, fixos 20.000, produção 2.000', r: 2, e: '15 + 10.' }, { q: 'Variável 12, fixos 4.000, produção 500', r: 1, e: '12 + 8.' }] },
    { id: 'ab-j3', tipo: 'liga', t: 'Qual é o estoque final pelo custeio variável?', op: ['R$ 1.000', 'R$ 2.000', 'R$ 3.000'], itens: [
      { q: 'Sobram 100 unidades; custo variável 20 e fixo unitário 10', r: 1, e: '100 × 20.' }, { q: 'Sobram 50 unidades; custo variável 20 e comissão 5', r: 0, e: '50 × 20. A comissão fica fora.' }, { q: 'Sobram 300 unidades; custo variável 10', r: 2, e: '300 × 10.' }] },
    { id: 'ab-j4', tipo: 'liga', t: 'Sem estoque inicial: qual lucro é maior?', op: ['Absorção', 'Variável', 'São iguais'], itens: [
      { q: 'Produziu 500 e vendeu 400', r: 0, e: 'Parte do fixo ficou no estoque.' }, { q: 'Produziu 500 e vendeu 500', r: 2, e: 'Não sobrou estoque.' }, { q: 'Produziu 900 e vendeu 100', r: 0, e: 'Sobrou muito estoque.' }] },
    { id: 'ab-j5', tipo: 'separa', t: 'De qual método se fala?', op: ['Absorção', 'Variável'], itens: [
      { q: 'É o aceito nas demonstrações externas', r: 0, e: 'O estoque inclui os fixos de produção.' }, { q: 'Destaca a margem de contribuição', r: 1, e: 'Separa variáveis e fixos.' }, { q: 'Exige ratear custos fixos entre os produtos', r: 0, e: 'O variável evita esse rateio.' }] }
  ],
  lei: [],
  subs: [['conc', 'Conceitos'], ['calc', 'Custo, estoque e lucro'], ['dif', 'Diferença entre os métodos']],
  tec: [],
  cards: [
    { id: 'ab-c1', f: 'O que separa a absorção do custeio variável?', v: 'O tratamento do <b>custo fixo de produção</b>.' },
    { id: 'ab-c2', f: 'Custo unitário por absorção?', v: 'Variável + <b>fixos ÷ produção</b>' },
    { id: 'ab-c3', f: 'No custeio variável, para onde vai o custo fixo?', v: 'Inteiro para o <b>resultado do período</b>.' },
    { id: 'ab-c4', f: 'Diferença entre os lucros?', v: '<b>Fixo unitário × variação do estoque</b>' },
    { id: 'ab-c5', f: 'Produziu mais do que vendeu: qual lucro é maior?', v: '<b>Absorção</b>' },
    { id: 'ab-c6', f: 'A comissão sobre vendas entra no estoque?', v: '<b>Não</b>, em nenhum dos métodos.' },
    { id: 'ab-c7', f: 'Qual método vale nas demonstrações externas?', v: '<b>Absorção</b>' },
    { id: 'ab-c8', f: 'Produção igual às vendas: e os lucros?', v: 'São <b>iguais</b>, com fixo unitário constante.' }
  ],
  questoes: [
    { id: 'ab-ce01', b: 'Cebraspe', tipo: 'CE', s: 'conc', d: 1, k: 'ab-c3', q: 'No custeio variável, os custos fixos de produção são reconhecidos integralmente no resultado do período em que ocorrem.', gab: 'C', com: 'Eles não passam pelo estoque.' },
    { id: 'ab-ce02', b: 'Cebraspe', tipo: 'CE', s: 'conc', d: 1, k: 'ab-c1', pg: 'x', q: 'No custeio por absorção, são apropriados aos produtos os custos de produção e as despesas administrativas.', gab: 'E', x: ['os custos de produção e as despesas administrativas', 'apenas os custos de produção, fixos e variáveis'], com: '<b>O correto seria:</b> só os <b>custos de produção</b>. As despesas vão para o resultado.' },
    { id: 'ab-ce03', b: 'Cebraspe', tipo: 'CE', s: 'dif', d: 2, k: 'ab-c4', q: 'Sem estoque inicial, a empresa que produz 5.000 unidades, vende 4.000 e tem custos fixos de R$ 100.000 apura, no custeio por absorção, lucro R$ 20.000 maior que no custeio variável.', gab: 'C', com: 'Fixo unitário: 100.000 ÷ 5.000 = 20. Sobraram 1.000 unidades: 20 × 1.000 = <b>R$ 20.000</b>.' },
    { id: 'ab-ce04', b: 'Cebraspe', tipo: 'CE', s: 'dif', d: 2, k: 'ab-c8', pg: 'x', q: 'Se não houver estoque inicial e toda a produção do período for vendida, o lucro apurado pelo custeio por absorção será maior que o apurado pelo custeio variável.', gab: 'E', x: ['maior que o apurado', 'igual ao apurado'], com: '<b>O correto seria:</b> os lucros são <b>iguais</b>. Sem estoque final, todo o custo fixo vai para o resultado nos dois métodos.' },
    { id: 'ab-ce05', b: 'Cebraspe', tipo: 'CE', s: 'conc', d: 3, k: 'ab-c6', pg: 'c', q: 'No custeio variável, a comissão sobre vendas, por ser gasto variável, compõe o custo dos produtos mantidos em estoque.', gab: 'E', x: ['compõe', 'não compõe'], com: '<b>O correto seria:</b> a comissão é <b>despesa</b>. Ela reduz a margem de contribuição do que foi vendido, mas <b>não</b> compõe o estoque.' },
    { id: 'ab-ce06', b: 'Cebraspe', tipo: 'CE', s: 'dif', d: 3, k: 'ab-c5', q: 'Mantido o custo fixo unitário entre os períodos, a empresa que vende mais do que produz, consumindo estoques anteriores, tende a apurar lucro maior no custeio variável.', gab: 'C', com: 'Na absorção, saem do estoque também custos fixos do período <b>anterior</b>, e isso reduz o lucro.' },
    { id: 'ab-fgv01', b: 'FGV', tipo: 'ME', s: 'calc', d: 2, k: 'ab-c2', pg: 'ckk-k', q: 'Sem estoque inicial, uma indústria produziu 2.000 unidades e vendeu 1.500, a R$ 60 cada. O custo variável é de R$ 20 e a despesa variável, de R$ 2 por unidade. Os custos fixos somam R$ 40.000 e as despesas fixas, R$ 15.000. Pelo custeio por absorção, o lucro do período é de:',
      alt: ['R$ 2.000;', 'R$ 15.000;', 'R$ 27.000;', 'R$ 12.000;', 'R$ 30.000.'], gab: 3, com: 'Custo unitário: 20 + 40.000 ÷ 2.000 = 40. Lucro bruto: 90.000 − 60.000 = 30.000. Menos 3.000 e 15.000 de despesas = <b>R$ 12.000</b>.', ex: ['É o lucro pelo custeio variável.', 'Esquece a despesa variável de 3.000.', 'Esquece as despesas fixas.', '', 'É o lucro bruto, antes das despesas.'] },
    { id: 'ab-fgv02', b: 'FGV', tipo: 'ME', s: 'calc', d: 2, k: 'ab-c3', pg: '-ckkk', q: 'Uma fábrica produziu 800 unidades e vendeu 600, sem estoque inicial. Por unidade, gastou R$ 10 de matéria-prima, R$ 8 de mão de obra variável, R$ 2 de outros custos variáveis e R$ 3 de comissão. Os custos fixos foram de R$ 8.000. Pelo custeio variável, o estoque final é de:',
      alt: ['R$ 4.000;', 'R$ 6.000;', 'R$ 4.600;', 'R$ 3.600;', 'R$ 12.000.'], gab: 0, com: 'Custo variável unitário: 10 + 8 + 2 = 20. Sobraram 200 unidades: 200 × 20 = <b>R$ 4.000</b>.', ex: ['', 'É o estoque pela absorção, com R$ 10 de fixo por unidade.', 'Inclui a comissão, que é despesa.', 'Esquece os outros custos variáveis.', 'Usa as unidades vendidas.'] },
    { id: 'ab-fgv03', b: 'FGV', tipo: 'ME', s: 'dif', d: 3, k: 'ab-c5', pg: 'icix-', q: 'O gestor de uma fábrica aumentou a produção, mas a quantidade vendida, o preço, os custos variáveis unitários e os gastos fixos totais não mudaram. Não havia estoque inicial. Nesse cenário:',
      alt: ['o lucro por absorção diminui, porque há mais estoque;', 'o lucro pelo custeio variável aumenta, porque o fixo unitário cai;', 'os dois lucros diminuem;', 'os dois lucros aumentam na mesma medida;', 'o lucro por absorção aumenta e o do custeio variável não muda.'], gab: 4, com: 'Mais produção <b>dilui</b> o custo fixo, e uma parte maior fica no estoque. No variável, o fixo vai inteiro para o resultado, e nada muda.', ex: ['Mais custo fixo no estoque aumenta o lucro.', 'No variável, o fixo não é dividido por unidade.', 'O da absorção aumenta e o do variável fica igual.', 'O do variável não muda.', ''] },
    { id: 'ab-fcc01', b: 'FCC', tipo: 'ME', s: 'dif', d: 2, k: 'ab-c4', pg: 'c-kck', q: 'Sem estoque inicial, uma empresa produziu 10.000 unidades e vendeu 9.000. Os custos fixos foram de R$ 50.000 e as despesas fixas, de R$ 20.000. A diferença entre os lucros apurados pelos custeios por absorção e variável é de',
      alt: ['R$ 7.000.', 'R$ 5.000.', 'R$ 45.000.', 'R$ 2.000.', 'R$ 5.556.'], gab: 1, com: 'Fixo unitário: 50.000 ÷ 10.000 = 5. Estoque final: 1.000 unidades. 5 × 1.000 = <b>R$ 5.000</b>.', ex: ['Inclui as despesas fixas no rateio.', '', 'É o custo fixo das unidades vendidas.', 'Usa as despesas fixas no lugar dos custos fixos.', 'Divide pelas unidades vendidas.'] },
    { id: 'ab-fcc02', b: 'FCC', tipo: 'ME', s: 'calc', d: 1, k: 'ab-c3', pg: 'kk-kk', q: 'Uma empresa vendeu 3.000 unidades a R$ 40. Os custos variáveis são de R$ 22 e as despesas variáveis, de R$ 3 por unidade. Os custos fixos somam R$ 20.000. No custeio variável, a margem de contribuição total é de',
      alt: ['R$ 54.000.', 'R$ 25.000.', 'R$ 45.000.', 'R$ 120.000.', 'R$ 34.000.'], gab: 2, com: '3.000 × (40 − 22 − 3) = <b>R$ 45.000</b>.', ex: ['Esquece as despesas variáveis.', 'Já deduz os custos fixos.', '', 'É a receita total.', 'Esquece as despesas variáveis e deduz os fixos.'] },
    { id: 'ab-fcc03', b: 'FCC', tipo: 'ME', s: 'conc', d: 1, k: 'ab-c7', pg: '-ccrr', q: 'Para avaliar os estoques nas demonstrações contábeis destinadas ao público externo, admite-se o custeio',
      alt: ['por absorção, que inclui os custos fixos de produção.', 'variável, que inclui apenas os custos variáveis.', 'pleno, que inclui também as despesas.', 'variável, desde que informado em nota explicativa.', 'por absorção, desde que não haja custos fixos.'], gab: 0, com: 'A norma de estoques manda incluir os custos de transformação, <b>fixos e variáveis</b>.', ex: ['', 'O variável é de uso gerencial.', 'As despesas não integram o estoque.', 'A nota explicativa não torna o método aceito.', 'A absorção existe justamente para incluir os fixos.'] },
    { id: 'ab-ce07', b: 'Cebraspe', tipo: 'CE', s: 'calc', d: 2, k: 'ab-c2', q: 'Com custo variável unitário de R$ 12, custos fixos de R$ 24.000 e produção de 3.000 unidades, o custo unitário pelo custeio por absorção é de R$ 20.', gab: 'C', com: '12 + (24.000 ÷ 3.000) = 12 + 8 = <b>20</b>.' },
    { id: 'ab-ce08', b: 'Cebraspe', tipo: 'CE', s: 'conc', d: 2, k: 'ab-c7', pg: 'c', q: 'Nas demonstrações contábeis destinadas ao público externo, os estoques de produtos devem ser avaliados pelo custeio variável.', gab: 'E', x: ['variável', 'por absorção'], com: '<b>O correto seria:</b> custeio <b>por absorção</b>. O variável tem uso gerencial.' },
    { id: 'ab-ce09', b: 'Cebraspe', tipo: 'CE', s: 'dif', d: 2, k: 'ab-c4', q: 'Sem estoque inicial, a diferença entre os valores do estoque final pelo custeio por absorção e pelo variável corresponde aos custos fixos de produção atribuídos às unidades não vendidas.', gab: 'C', com: 'É essa parcela que a absorção guarda no estoque e o variável lança no resultado.' },
    { id: 'ab-fgv04', b: 'FGV', tipo: 'ME', s: 'calc', d: 3, k: 'ab-c2', pg: 'kc-ck', q: 'Sem estoque inicial, uma indústria produziu 5.000 unidades e vendeu 4.200. Por unidade, gastou R$ 9 de material, R$ 6 de mão de obra variável, R$ 3 de outros custos variáveis e R$ 2 de comissão. Os custos fixos foram de R$ 60.000. Pelo custeio por absorção, o estoque final é de:',
      alt: ['R$ 9.600;', 'R$ 14.400;', 'R$ 24.000;', 'R$ 25.600;', 'R$ 126.000.'], gab: 2, com: 'Unitário: 9 + 6 + 3 + (60.000 ÷ 5.000) = 30. Estoque: 800 × 30 = <b>24.000</b>.', ex: ['Considera só a parcela dos custos fixos.', 'É o estoque pelo custeio variável.', '', 'Inclui a comissão, que é despesa.', 'É o custo das unidades vendidas.'] },
    { id: 'ab-fgv05', b: 'FGV', tipo: 'ME', s: 'calc', d: 2, k: 'ab-c3', pg: '-ckkk', q: 'Sem estoque inicial, uma empresa produziu 1.200 unidades e vendeu 1.000, a R$ 90 cada. O custo variável é de R$ 35 e a despesa variável, de R$ 5 por unidade. Os custos fixos somam R$ 24.000 e as despesas fixas, R$ 8.000. Pelo custeio variável, o lucro é de:',
      alt: ['R$ 18.000;', 'R$ 22.000;', 'R$ 23.000;', 'R$ 26.000;', 'R$ 50.000.'], gab: 0, com: 'Margem: 1.000 × (90 − 35 − 5) = 50.000. Lucro: 50.000 − 24.000 − 8.000 = <b>18.000</b>.', ex: ['', 'É o lucro pelo custeio por absorção.', 'Esquece a despesa variável.', 'Esquece as despesas fixas.', 'É a margem de contribuição total.'] },
    { id: 'ab-fgv06', b: 'FGV', tipo: 'ME', s: 'dif', d: 3, k: 'ab-c4', pg: 'kkkk-', q: 'Sem estoque inicial, uma fábrica produziu 10.000 unidades, com custos fixos de R$ 60.000. O lucro foi de R$ 52.000 pelo custeio por absorção e de R$ 40.000 pelo variável. A quantidade em estoque no fim do período é de:',
      alt: ['12.000 unidades;', '10.000 unidades;', '8.000 unidades;', '6.000 unidades;', '2.000 unidades.'], gab: 4, com: 'Fixo unitário: 60.000 ÷ 10.000 = 6. Unidades: 12.000 ÷ 6 = <b>2.000</b>.', ex: ['É a diferença dos lucros, em reais.', 'É a quantidade produzida.', 'É a quantidade vendida.', 'Confunde o custo fixo unitário de R$ 6 com a quantidade.', ''] },
    { id: 'ab-fgv07', b: 'FGV', tipo: 'ME', s: 'dif', d: 2, k: 'ab-c5', pg: 'i-xcr', q: 'No mês, uma fábrica vendeu mais unidades do que produziu, usando estoques anteriores. O custo fixo unitário foi o mesmo nos dois meses. Comparado ao apurado pelo custeio variável, o lucro pelo custeio por absorção será:',
      alt: ['maior, pois parte dos custos fixos ficou no estoque;', 'menor, pois custos fixos de estoques anteriores foram para o resultado;', 'igual, pois o custo fixo unitário não mudou;', 'menor, pois as despesas fixas entram no produto;', 'igual, pois o total vendido é o mesmo nos dois métodos.'], gab: 1, com: 'Os custos fixos guardados nos estoques antigos vão para o resultado junto com as vendas.', ex: ['Isso ocorre quando a produção supera as vendas.', '', 'A igualdade exige estoque sem variação.', 'Despesas não entram no produto.', 'Os métodos diferem no custo levado ao resultado.'] },
    { id: 'ab-fcc04', b: 'FCC', tipo: 'ME', s: 'calc', d: 2, k: 'ab-c3', pg: 'ccc-x', q: 'No custeio variável, o custo unitário do produto é formado',
      alt: ['pelos custos e pelas despesas variáveis.', 'pelos custos fixos e variáveis de produção.', 'por todos os gastos do período.', 'apenas pelos custos variáveis de produção.', 'apenas pelo material direto.'], gab: 3, com: 'Os custos fixos e todas as despesas ficam fora do produto.', ex: ['Despesa não compõe o custo do produto.', 'Isso é o custeio por absorção.', 'Despesas e custos fixos ficam fora.', '', 'Outros custos variáveis também entram.'] },
    { id: 'ab-fcc05', b: 'FCC', tipo: 'ME', s: 'calc', d: 2, k: 'ab-c2', pg: 'k-ckk', q: 'Uma empresa produziu 6.000 unidades e vendeu 5.000. Os custos fixos foram de R$ 90.000 e o custo variável unitário, de R$ 25. Pelo custeio por absorção, o custo unitário é de',
      alt: ['R$ 43.', 'R$ 40.', 'R$ 25.', 'R$ 15.', 'R$ 10.'], gab: 1, com: '25 + (90.000 ÷ 6.000) = 25 + 15 = <b>40</b>.', ex: ['Divide os custos fixos pelas unidades vendidas.', '', 'É o custo unitário pelo custeio variável.', 'É só a parcela fixa.', 'Subtrai a parcela fixa, em vez de somar.'] },
    { id: 'ab-fcc06', b: 'FCC', tipo: 'ME', s: 'dif', d: 2, k: 'ab-c8', pg: '-iirr', q: 'Com custo fixo unitário constante entre os períodos, os lucros apurados pelos custeios por absorção e variável são iguais quando',
      alt: ['a quantidade produzida é igual à vendida.', 'a produção supera as vendas.', 'as vendas superam a produção.', 'não há despesas fixas.', 'não há comissão sobre vendas.'], gab: 0, com: 'Sem variação de estoque, nenhum custo fixo fica guardado nem é liberado.', ex: ['', 'Nesse caso, o lucro por absorção é maior.', 'Nesse caso, o lucro pelo variável é maior.', 'As despesas têm o mesmo tratamento nos dois métodos.', 'A comissão tem o mesmo tratamento nos dois métodos.'] },
    { id: 'ab-fcc07', b: 'FCC', tipo: 'ME', s: 'conc', d: 2, k: 'ab-c1', pg: 'cccc-', q: 'A diferença entre os custeios por absorção e variável está no tratamento dado',
      alt: ['ao material direto.', 'às despesas fixas.', 'às despesas variáveis.', 'aos custos variáveis de produção.', 'aos custos fixos de produção.'], gab: 4, com: 'Na absorção, eles vão para o produto; no variável, para o resultado do período.', ex: ['Vai para o produto nos dois métodos.', 'Vão para o resultado nos dois métodos.', 'Ficam fora do estoque nos dois métodos.', 'Vão para o produto nos dois métodos.', ''] },
    { id: 'ab-fcc08', b: 'FCC', tipo: 'ME', s: 'dif', d: 2, k: 'ab-c4', pg: 'kk-kk', q: 'Sem estoque inicial, uma empresa produziu 4.000 unidades e vendeu 3.500, com custos fixos de R$ 32.000. O lucro pelo custeio por absorção supera o apurado pelo variável em',
      alt: ['R$ 32.000.', 'R$ 28.000.', 'R$ 4.000.', 'R$ 500.', 'R$ 8.'], gab: 2, com: '(32.000 ÷ 4.000) × 500 = 8 × 500 = <b>4.000</b>.', ex: ['É o total dos custos fixos.', 'É a parcela fixa das unidades vendidas.', '', 'É a quantidade em estoque.', 'É o custo fixo de uma unidade.'] },
    { id: 'ab-fcc09', b: 'FCC', tipo: 'ME', s: 'conc', d: 2, k: 'ab-c6', pg: 'c-ccc', q: 'A comissão sobre vendas é tratada',
      alt: ['como custo do produto, no custeio por absorção.', 'como despesa, nos dois métodos.', 'como custo do produto, no custeio variável.', 'como custo fixo de produção, nos dois métodos.', 'como parte do estoque final, nos dois métodos.'], gab: 1, com: 'Ela nasce da <b>venda</b>, e não da produção.', ex: ['A absorção inclui só custos de produção.', '', 'Ela reduz a margem, mas não entra no estoque.', 'Ela é variável e não é de produção.', 'Não entra no estoque em nenhum deles.'] }
  ]
});
