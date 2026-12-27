/* Central de Estudos — Contabilidade de Custos › Produção por ordem, processo e conjunta. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'cc-producao', revisado: '2026-12-26',
  fontes: 'Doutrina consagrada de custos; exemplos e contas próprios, conferidos por cálculo',
  resumo: [
    { t: '🏗️ Por ordem ou por processo', ini: 'um navio é feito por encomenda. Cimento sai sem parar, sempre igual. O jeito de juntar os custos muda.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Por ordem</th><th>Por processo</th></tr></thead><tbody>
      <tr><td><b>Produto</b></td><td>Sob <b>encomenda</b> ou em lote próprio</td><td><b>Padronizado</b>, contínuo</td></tr>
      <tr><td><b>Custo reunido por</b></td><td><b>Ordem</b></td><td><b>Período</b> e etapa</td></tr>
      <tr><td><b>Encerra</b></td><td>Quando a ordem <b>termina</b></td><td>No <b>fim do período</b></td></tr>
      <tr><td><b>Exemplo</b></td><td>Navio, gráfica</td><td>Cimento, refinaria</td></tr></tbody></table></div>
      <p>Ordem não terminada no fim do mês: o custo fica em <b>produtos em elaboração</b>.</p>` },
    { t: '🥧 Equivalente de produção', ini: 'duas meias pizzas valem uma inteira. Dois produtos pela metade equivalem, em custo, a um pronto.', h: `
      <p><b>Equivalente</b> = unidades <b>×</b> percentual pronto.</p>
      <p><b>Exemplo, sem estoque inicial:</b> 800 prontas e 200 com 50% feito. Custo: R$ 45.000.</p>
      <ul><li>Equivalente: 800 + 200 × 50% = <b>900</b>.</li><li>Custo unitário: 45.000 ÷ 900 = <b>R$ 50</b>.</li><li>Prontas: 800 × 50 = <b>40.000</b>.</li><li>Em elaboração: 100 × 50 = <b>5.000</b>.</li></ul>` },
    { t: '🔄 Quando já havia estoque inicial', ini: 'parte do trabalho foi feita no mês passado. O PEPS separa esse trabalho; a média mistura tudo.', h: `
      <p><b>Dados:</b> 100 iniciais com 40% feito. Entraram 500. Ficaram prontas 500. Restaram 100 com 50% feito.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Critério</th><th>Conta</th><th>Equivalente</th></tr></thead><tbody>
      <tr><td><b>Média</b></td><td>500 + 50</td><td><b>550</b></td></tr>
      <tr><td><b>PEPS</b></td><td>100 × 60% + 400 + 50</td><td><b>510</b></td></tr></tbody></table></div>
      <ul><li><b>Média:</b> prontas + final. Divide o custo <b>inicial + do período</b>.</li>
      <li><b>PEPS:</b> só o trabalho <b>do período</b>. Divide só o custo <b>do período</b>.</li></ul>
      <p><b>Conferência:</b> 550 − 100 × 40% = 510.</p>` },
    { t: '🌳 Coproduto, subproduto e sucata', ini: 'da mesma tora saem tábuas, serragem e restos. O que é importante recebe custo; o resto, não.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Venda</th><th>Tratamento</th></tr></thead><tbody>
      <tr><td><b>Coproduto</b></td><td>É produto <b>principal</b></td><td><b>Recebe</b> custo conjunto</td></tr>
      <tr><td><b>Subproduto</b></td><td>Pouco relevante, mas <b>regular</b></td><td>Valor líquido de venda <b>reduz</b> o custo</td></tr>
      <tr><td><b>Sucata</b></td><td><b>Incerta</b></td><td>Sem estoque; receita só <b>na venda</b></td></tr></tbody></table></div>
      <p><b>Valor líquido</b> = preço de venda − despesas para vender.</p>
      <p><b>Exemplo:</b> custo de 50.000 e subproduto de 1.200 líquidos. Custo dos principais: <b>48.800</b>.</p>` },
    { t: '⚖️ Dividir o custo conjunto', ini: 'até certo ponto, tudo é um material só. O gasto feito até ali é de todos e precisa ser dividido.', h: `
      <p><b>Ponto de separação:</b> onde os produtos passam a ser identificados. O custo <b>até ali</b> é <b>conjunto</b>.</p>
      <p><b>Exemplo:</b> custo conjunto de R$ 60.000. A: 400 kg a R$ 150. B: 600 kg a R$ 100.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Critério</th><th>A</th><th>B</th></tr></thead><tbody>
      <tr><td><b>Volume</b></td><td>40%: 24.000</td><td>60%: 36.000</td></tr>
      <tr><td><b>Valor de mercado</b></td><td>50%: 30.000</td><td>50%: 30.000</td></tr></tbody></table></div>
      <p><b>Vender já ou continuar processando?</b> Compare só a receita <b>a mais</b> com o custo <b>a mais</b>. O custo conjunto <b>já ocorreu</b> e não muda a decisão.</p>` }
  ],
  bizus: ['Encomenda é ordem; contínuo é processo.', 'Unidades vezes o percentual pronto.', 'PEPS conta só o trabalho do período.', 'Co recebe custo, sub reduz, sucata espera.', 'Custo conjunto não decide o futuro.'],
  jogos: [
    { id: 'pq-j1', tipo: 'liga', t: 'Ordem ou processo?', op: ['Por ordem', 'Por processo'], itens: [
      { q: 'Móveis planejados para um cliente', r: 0, e: 'É encomenda.' }, { q: 'Produção contínua de açúcar', r: 1, e: 'Produto padronizado, sem parar.' }] },
    { id: 'pq-j2', tipo: 'separa', t: 'Certo ou errado?', op: ['Certo', 'Errado'], itens: [
      { q: '40 unidades com 25% feito equivalem a 10 prontas', r: 0, e: '40 × 25%.' }, { q: '100 unidades com 80% feito equivalem a 100 prontas', r: 1, e: 'Equivalem a 80.' }] },
    { id: 'pq-j3', tipo: 'liga', t: 'PEPS ou média?', op: ['PEPS', 'Média'], itens: [
      { q: 'Soma o custo do estoque inicial ao do período', r: 1, e: 'Mistura os dois custos.' }, { q: 'Conta só o trabalho feito no período', r: 0, e: 'Separa o que já vinha pronto.' }] },
    { id: 'pq-j4', tipo: 'liga', t: 'O que é?', op: ['Coproduto', 'Subproduto', 'Sucata'], itens: [
      { q: 'Venda incerta, sem preço previsível', r: 2, e: 'Só vira receita na venda.' }, { q: 'Um dos produtos principais', r: 0, e: 'Recebe custo conjunto.' }, { q: 'Venda regular, de pouco valor', r: 1, e: 'Reduz o custo dos principais.' }] },
    { id: 'pq-j5', tipo: 'separa', t: 'Custo conjunto de R$ 90. A: 1 kg. B: 2 kg. Pelo volume, certo ou errado?', op: ['Certo', 'Errado'], itens: [
      { q: 'B recebe R$ 60', r: 0, e: 'Tem 2 dos 3 kg.' }, { q: 'A recebe R$ 45', r: 1, e: 'Recebe R$ 30.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['sis', 'Ordem e processo'], ['equ', 'Equivalente de produção'], ['ini', 'Com estoque inicial'], ['con', 'Coproduto, subproduto e sucata'], ['rat', 'Rateio do custo conjunto']],
  tec: [],
  cards: [
    { id: 'pq-c1', f: 'Ordem × processo?', v: '• Ordem: <b>encomenda</b><br>• Processo: <b>contínuo</b> e padronizado' },
    { id: 'pq-c2', f: 'Ordem não terminada no fim do mês?', v: 'Custo em <b>produtos em elaboração</b>' },
    { id: 'pq-c3', f: 'Equivalente de produção?', v: 'Unidades <b>× percentual pronto</b>' },
    { id: 'pq-c4', f: 'Equivalente pela média?', v: 'Prontas + equivalente do <b>estoque final</b>' },
    { id: 'pq-c5', f: 'O que o PEPS conta no equivalente?', v: 'Só o trabalho feito <b>no período</b>' },
    { id: 'pq-c6', f: 'Coproduto recebe custo conjunto?', v: '<b>Sim.</b><br>É produto principal.' },
    { id: 'pq-c7', f: 'O que fazer com o subproduto?', v: 'O valor líquido de venda <b>reduz</b> o custo dos principais' },
    { id: 'pq-c8', f: 'Sucata fica no estoque?', v: '<b>Não.</b><br>Vira receita só na venda.' },
    { id: 'pq-c9', f: 'Critérios para dividir o custo conjunto?', v: '• <b>Volume</b><br>• <b>Valor de mercado</b>' },
    { id: 'pq-c10', f: 'O custo conjunto decide se vale processar mais?', v: '<b>Não.</b><br>Compare só receita e custo a mais.' }
  ],
  questoes: [
    { id: 'pq-ce01', b: 'Cebraspe', tipo: 'CE', s: 'sis', d: 2, k: 'pq-c1', pg: 'c', q: 'Um estaleiro que constrói navios sob encomenda deve acumular os custos por processo.', gab: 'E', x: ['por processo', 'por ordem'], com: '<b>O correto seria:</b> cada navio é uma <b>encomenda</b> própria. O custo é reunido por ordem de produção.' },
    { id: 'pq-ce02', b: 'Cebraspe', tipo: 'CE', s: 'sis', d: 2, k: 'pq-c1', q: 'Na produção contínua de um produto padronizado, como o cimento, os custos são acumulados por período.', gab: 'C', com: 'É a acumulação <b>por processo</b>. O custo do período é dividido pelas unidades produzidas.' },
    { id: 'pq-ce03', b: 'Cebraspe', tipo: 'CE', s: 'equ', d: 2, k: 'pq-c3', q: 'Duzentas unidades com 50% do processo concluído equivalem, em custo, a cem unidades acabadas.', gab: 'C', com: '200 × 50% = <b>100</b>.' },
    { id: 'pq-ce04', b: 'Cebraspe', tipo: 'CE', s: 'equ', d: 3, k: 'pq-c3', pg: 'k', q: 'Em um mês sem estoque inicial, uma fábrica acabou 800 unidades e deixou 200 com 50% de execução. Se o custo foi de R$ 45.000,00, o custo por unidade equivalente é de R$ 45,00.', gab: 'E', x: ['R$ 45,00', 'R$ 50,00'], com: '<b>O correto seria:</b> divide-se por 800 + 100 = <b>900</b> equivalentes, e não pelas 1.000 unidades iniciadas.' },
    { id: 'pq-ce05', b: 'Cebraspe', tipo: 'CE', s: 'ini', d: 3, k: 'pq-c4', q: 'Pela média ponderada, o equivalente de produção é a soma das unidades acabadas com o equivalente do estoque final em elaboração.', gab: 'C', com: 'O grau de execução do estoque inicial <b>não entra</b>, pois o custo dele é somado ao do período.' },
    { id: 'pq-ce06', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 2, k: 'pq-c6', pg: 'x', q: 'Os coprodutos não recebem parcela dos custos conjuntos.', gab: 'E', x: ['não recebem', 'recebem'], com: '<b>O correto seria:</b> eles são produtos <b>principais</b>. Quem não recebe custo são os subprodutos e as sucatas.' },
    { id: 'pq-ce07', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'pq-c7', q: 'O valor líquido esperado da venda do subproduto é deduzido do custo dos produtos principais.', gab: 'C', com: 'Valor líquido é o preço de venda <b>menos</b> as despesas para vender.' },
    { id: 'pq-ce08', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 2, k: 'pq-c8', pg: 'r', q: 'A sucata deve ser registrada no estoque pelo valor estimado de venda.', gab: 'E', x: ['deve ser registrada no estoque pelo valor estimado de venda', 'não é registrada no estoque e gera receita apenas quando é vendida'], com: '<b>O correto seria:</b> como a venda é <b>incerta</b>, não há registro em estoque. A receita surge na venda.' },
    { id: 'pq-ce09', b: 'Cebraspe', tipo: 'CE', s: 'rat', d: 3, k: 'pq-c9', q: 'Pelo critério do valor de mercado, o coproduto com maior receita potencial recebe a maior parcela dos custos conjuntos.', gab: 'C', com: 'A divisão é <b>proporcional</b> ao valor de venda da produção de cada um.' },
    { id: 'pq-fgv01', b: 'FGV', tipo: 'ME', s: 'equ', d: 2, k: 'pq-c3', pg: 'kk-kk', q: 'Uma fábrica, sem estoque inicial, iniciou 1.000 unidades no mês. Acabou 700, e as outras 300 ficaram com 40% de execução. O custo do mês foi de R$ 98.400,00. O custo por unidade equivalente é de:',
      alt: ['R$ 98,40;', 'R$ 111,82;', 'R$ 120,00;', 'R$ 140,57;', 'R$ 328,00.'], gab: 2, com: '700 + 300 × 40% = 820. 98.400 ÷ 820 = <b>120</b>.', ex: ['Dividiu pelas 1.000 unidades iniciadas.', 'Usou 60%, que é o que falta fazer.', '', 'Dividiu só pelas 700 acabadas.', 'Dividiu só pelas 300 não acabadas.'] },
    { id: 'pq-fgv02', b: 'FGV', tipo: 'ME', s: 'equ', d: 3, k: 'pq-c3', pg: 'k-kkk', q: 'Uma indústria, sem estoque inicial, iniciou 500 unidades. Acabou 400, e 100 ficaram com 30% de execução. O custo do período foi de R$ 64.500,00. O custo dos produtos em elaboração, no fim do período, é de:',
      alt: ['R$ 3.870,00;', 'R$ 4.500,00;', 'R$ 12.900,00;', 'R$ 15.000,00;', 'R$ 60.000,00.'], gab: 1, com: '400 + 30 = 430. 64.500 ÷ 430 = 150. 30 × 150 = <b>4.500</b>.', ex: ['Dividiu o custo por 500 unidades.', '', 'Dividiu o custo por 500 e tratou as 100 como acabadas.', 'Tratou as 100 unidades como acabadas.', 'É o custo das unidades acabadas.'] },
    { id: 'pq-fgv03', b: 'FGV', tipo: 'ME', s: 'ini', d: 3, k: 'pq-c5', pg: 'kk-kk', q: 'No início do mês, havia 200 unidades com 25% de execução. Foram iniciadas 800, e 900 ficaram prontas. No fim, restaram 100 com 60% de execução. Pelo PEPS, o equivalente de produção do mês é de:',
      alt: ['810 unidades;', '900 unidades;', '910 unidades;', '960 unidades;', '1.000 unidades.'], gab: 2, com: 'Terminar as iniciais: 200 × 75% = 150. Iniciadas e acabadas: 700. Final: 60. Total: <b>910</b>.', ex: ['Usou 25% nas iniciais, em vez dos 75% que faltavam.', 'Contou só as acabadas.', '', 'É o equivalente pela média.', 'Ignorou o grau de execução.'] },
    { id: 'pq-fgv04', b: 'FGV', tipo: 'ME', s: 'rat', d: 3, k: 'pq-c9', pg: 'kkk-k', q: 'O processamento de soja custou R$ 120.000,00 até o ponto de separação. Saíram 1.000 litros de óleo, vendidos a R$ 120,00 cada, e 4.000 kg de farelo, vendidos a R$ 20,00 o quilo. Pelo valor de mercado, o custo conjunto atribuído ao óleo é de:',
      alt: ['R$ 24.000,00;', 'R$ 48.000,00;', 'R$ 60.000,00;', 'R$ 72.000,00;', 'R$ 96.000,00.'], gab: 3, com: 'Óleo: 120.000. Farelo: 80.000. O óleo tem 60% do valor. 60% de 120.000 = <b>72.000</b>.', ex: ['Usou a quantidade, em vez do valor de mercado.', 'É a parcela do farelo.', 'Dividiu o custo ao meio.', '', 'É a parcela do farelo pela quantidade.'] },
    { id: 'pq-fgv05', b: 'FGV', tipo: 'ME', s: 'con', d: 3, k: 'pq-c7', pg: 'kk-ck', q: 'O custo conjunto de uma serraria foi de R$ 200.000,00. O processo gera um subproduto, de venda regular, que será vendido por R$ 9.000,00, com despesas de venda de R$ 1.000,00. O custo a atribuir aos produtos principais é de:',
      alt: ['R$ 190.000,00;', 'R$ 191.000,00;', 'R$ 192.000,00;', 'R$ 200.000,00;', 'R$ 208.000,00.'], gab: 2, com: 'Valor líquido: 9.000 − 1.000 = 8.000. 200.000 − 8.000 = <b>192.000</b>.', ex: ['Subtraiu também as despesas de venda.', 'Esqueceu as despesas de venda.', '', 'Tratou o subproduto como sucata.', 'Somou o valor do subproduto.'] },
    { id: 'pq-fgv06', b: 'FGV', tipo: 'ME', s: 'sis', d: 2, k: 'pq-c1', pg: '-cxxx', q: 'Uma gráfica só imprime convites encomendados, cada um com papel e acabamento próprios. O sistema de acumulação de custos mais adequado é:',
      alt: ['por ordem, com custo reunido em cada encomenda;', 'por processo, com custo médio do mês;', 'por processo, com equivalente de produção;', 'por ordem, com encerramento só no fim do ano;', 'por período, sem separar as encomendas.'], gab: 0, com: 'Cada encomenda é <b>diferente</b>. É preciso saber quanto custou cada uma.', ex: ['', 'Serve a produto padronizado e contínuo.', 'As encomendas não são unidades iguais.', 'A ordem se encerra quando fica pronta.', 'Não mostraria o custo de cada uma.'] },
    { id: 'pq-fgv07', b: 'FGV', tipo: 'ME', s: 'sis', d: 3, k: 'pq-c2', pg: 'xxx-x', q: 'Uma metalúrgica trabalha por encomenda. No fim do mês, uma ordem está com metade do trabalho feito e já consumiu R$ 70.000,00. Esse valor deve:',
      alt: ['ir para o resultado do mês, como despesa;', 'ser dividido entre as ordens já terminadas;', 'ficar registrado só quando a ordem terminar;', 'permanecer no ativo, como produtos em elaboração;', 'ir para o estoque de produtos acabados.'], gab: 3, com: 'O custo só sai do ativo quando a ordem termina e o produto é <b>vendido</b>.', ex: ['O produto ainda não foi vendido.', 'Cada ordem tem seu próprio custo.', 'O custo já ocorreu e deve ser registrado.', '', 'A ordem ainda não terminou.'] },
    { id: 'pq-fcc01', b: 'FCC', tipo: 'ME', s: 'sis', d: 1, k: 'pq-c1', pg: 'c-cxx', q: 'O sistema de acumulação de custos adequado à produção contínua de bens padronizados é o',
      alt: ['por ordem.', 'por processo.', 'por encomenda.', 'do custo de oportunidade.', 'do valor de mercado.'], gab: 1, com: 'O custo do período é dividido pela produção do período.', ex: ['Serve à produção por encomenda.', '', 'É outro nome para o sistema por ordem.', 'Não é sistema de acumulação.', 'É critério para dividir custos conjuntos.'] },
    { id: 'pq-fcc02', b: 'FCC', tipo: 'ME', s: 'equ', d: 2, k: 'pq-c3', pg: 'k-kkk', q: 'Um lote de 1.500 unidades está com 60% de execução. Em termos de custo, ele equivale a',
      alt: ['600 unidades acabadas.', '900 unidades acabadas.', '960 unidades acabadas.', '1.500 unidades acabadas.', '2.500 unidades acabadas.'], gab: 1, com: '1.500 × 60% = <b>900</b>.', ex: ['É o que falta fazer.', '', 'Usou 64%.', 'Ignorou o grau de execução.', 'Dividiu por 60%, em vez de multiplicar.'] },
    { id: 'pq-fcc03', b: 'FCC', tipo: 'ME', s: 'ini', d: 3, k: 'pq-c4', pg: 'kkk-k', q: 'O estoque inicial em elaboração tinha custo de R$ 6.000,00. No mês, os custos foram de R$ 84.000,00. Ficaram prontas 850 unidades, e restaram 100 com 50% de execução. Pela média ponderada, o custo por unidade equivalente é de',
      alt: ['R$ 93,33.', 'R$ 94,74.', 'R$ 98,82.', 'R$ 100,00.', 'R$ 105,88.'], gab: 3, com: '850 + 50 = 900. 6.000 + 84.000 = 90.000. 90.000 ÷ 900 = <b>100</b>.', ex: ['Esqueceu o custo do estoque inicial.', 'Contou as 100 não acabadas por inteiro.', 'Esqueceu o custo inicial e o equivalente final.', '', 'Dividiu só pelas acabadas.'] },
    { id: 'pq-fcc04', b: 'FCC', tipo: 'ME', s: 'ini', d: 2, k: 'pq-c5', pg: 'xcxx-', q: 'No cálculo do equivalente de produção pelo PEPS, considera-se',
      alt: ['só o estoque final em elaboração.', 'todo o trabalho contido nas unidades acabadas.', 'só as unidades vendidas.', 'a quantidade de unidades iniciadas, sem ajuste.', 'só o trabalho feito no próprio período.'], gab: 4, com: 'O trabalho do período <b>anterior</b> fica separado, com o seu próprio custo.', ex: ['Falta o que foi terminado no período.', 'É o que faz a média ponderada.', 'A venda não interfere no cálculo.', 'É preciso considerar o grau de execução.', ''] },
    { id: 'pq-fcc05', b: 'FCC', tipo: 'ME', s: 'con', d: 2, k: 'pq-c6', pg: 'cc-cx', q: 'Os produtos principais que surgem do mesmo processo e da mesma matéria-prima, com valor de venda relevante, são chamados de',
      alt: ['subprodutos.', 'sucatas.', 'coprodutos.', 'perdas anormais.', 'insumos.'], gab: 2, com: 'Eles <b>recebem</b> custos conjuntos e ficam no estoque como os demais produtos.', ex: ['Têm venda regular, mas pouco relevante.', 'Têm venda incerta.', '', 'São consumos fora do normal do processo.', 'São os recursos usados na produção.'] },
    { id: 'pq-fcc06', b: 'FCC', tipo: 'ME', s: 'con', d: 3, k: 'pq-c8', pg: '-cxxc', q: 'Os restos de produção sem mercado garantido, vendidos só de vez em quando e por preço incerto, devem ser',
      alt: ['reconhecidos como receita apenas quando vendidos.', 'registrados no estoque, pelo valor líquido de venda.', 'somados ao custo dos produtos acabados.', 'registrados como investimento.', 'registrados no estoque, com parcela do custo conjunto.'], gab: 0, com: 'São <b>sucatas</b>. O valor da venda aparece como outras receitas.', ex: ['', 'É o tratamento dos subprodutos.', 'Eles não têm custo próprio a somar.', 'Não há benefício futuro garantido.', 'É o tratamento dos coprodutos.'] },
    { id: 'pq-fcc07', b: 'FCC', tipo: 'ME', s: 'rat', d: 2, k: 'pq-c9', pg: 'kk-kk', q: 'Um processo gera 200 kg do produto P e 300 kg do produto Q, com custo conjunto de R$ 75.000,00. Pelo critério do volume, o custo atribuído a Q é de',
      alt: ['R$ 30.000,00.', 'R$ 37.500,00.', 'R$ 45.000,00.', 'R$ 50.000,00.', 'R$ 75.000,00.'], gab: 2, com: '300 ÷ 500 = 60%. 60% de 75.000 = <b>45.000</b>.', ex: ['É a parcela de P.', 'Dividiu o custo ao meio.', '', 'Usou dois terços, em vez de 60%.', 'Atribuiu todo o custo a Q.'] },
    { id: 'pq-fcc08', b: 'FCC', tipo: 'ME', s: 'rat', d: 3, k: 'pq-c10', pg: 'kkk-x', q: 'Um coproduto pode ser vendido no ponto de separação por R$ 40.000,00. Com mais R$ 10.000,00 de processamento, seria vendido por R$ 56.000,00. O custo conjunto atribuído a ele é de R$ 30.000,00. Continuar o processamento',
      alt: ['reduz o lucro em R$ 24.000,00.', 'aumenta o lucro em R$ 16.000,00.', 'aumenta o lucro em R$ 46.000,00.', 'aumenta o lucro em R$ 6.000,00.', 'não altera o lucro.'], gab: 3, com: 'Receita a mais: 16.000. Custo a mais: 10.000. Ganho: <b>6.000</b>. O custo conjunto já ocorreu.', ex: ['Descontou o custo conjunto, que não muda.', 'Esqueceu o custo do processamento.', 'Não comparou com a venda imediata.', '', 'A receita a mais supera o custo a mais.'] }
  ]
});
