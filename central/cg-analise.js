/* Central de Estudos — Contabilidade Geral › Análise das demonstrações. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'cg-analise', revisado: '2026-12-27',
  fontes: 'Fórmulas usuais de análise das demonstrações contábeis, em resumo nosso; exemplos e questões próprios',
  resumo: [
    { t: '📏 Vertical e horizontal', ini: 'uma olha o peso de cada conta; a outra, a mudança no tempo.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Análise</th><th>Pergunta</th><th>Base</th></tr></thead><tbody>
      <tr><td><b>Vertical</b></td><td>Quanto <b>pesa</b>?</td><td>Ativo total ou receita líquida</td></tr>
      <tr><td><b>Hori&shy;zontal</b></td><td>Quanto <b>mudou</b>?</td><td>Um ano anterior</td></tr></tbody></table></div>
      <p><b>Na horizontal, há duas bases:</b></p>
      <ul><li><b>fixa</b>: compara sempre com o <b>primeiro</b> ano;</li><li><b>móvel</b>: compara com o ano <b>logo antes</b>.</li></ul>
      <p><b>Exemplo:</b> vendas de 100, 150 e 180. No terceiro ano, o índice é 180 na base fixa e <b>120</b> na móvel.</p>
      <p><b>Índice não é crescimento.</b> Índice 120 quer dizer alta de <b>20%</b>. Índice 90, queda de <b>10%</b>.</p>` },
    { t: '💧 Consegue pagar?', ini: 'os índices de liquidez comparam o que a empresa tem com o que deve.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Liquidez</th><th>Conta</th></tr></thead><tbody>
      <tr><td><b>Imediata</b></td><td><b>Dispo&shy;nível</b> ÷ PC</td></tr>
      <tr><td><b>Seca</b></td><td>(AC − <b>estoques</b>) ÷ PC</td></tr>
      <tr><td><b>Corrente</b></td><td><b>AC</b> ÷ PC</td></tr>
      <tr><td><b>Geral</b></td><td>(AC + <b>longo prazo</b>) ÷ (PC + PNC)</td></tr></tbody></table></div>
      <p><b>Siglas:</b> AC é ativo circulante; PC, passivo circulante; PNC, passivo não circulante.</p>
      <p><b>Corrente de 1,50:</b> há R$ 1,50 no curto prazo para cada R$ 1,00 de dívida de curto prazo.</p>
      <p><b>Pagou fornecedor com caixa?</b> AC e PC caem igual. Se a corrente era <b>maior que 1</b>, ela <b>sobe</b>. Se era menor, <b>desce</b>.</p>
      <p><b>Muito alta nem sempre é bom:</b> pode haver dinheiro parado ou estoque demais.</p>` },
    { t: '⚖️ Quem financia a empresa', ini: 'aqui se compara o dinheiro dos outros com o dinheiro dos sócios.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Índice</th><th>Conta</th></tr></thead><tbody>
      <tr><td>Endivida&shy;mento <b>geral</b></td><td>Dívidas ÷ <b>ativo</b></td></tr>
      <tr><td><b>Grau</b> de endivida&shy;mento</td><td>Dívidas ÷ <b>PL</b></td></tr>
      <tr><td><b>Compo&shy;sição</b></td><td><b>PC</b> ÷ dívidas</td></tr>
      <tr><td><b>Imobili&shy;zação</b> do PL</td><td>Ativo fixo ÷ <b>PL</b></td></tr></tbody></table></div>
      <p><b>Dívidas</b> são PC + PNC. <b>Ativo fixo</b> costuma ser investimentos + imobilizado + intangível.</p>
      <p><b>Exemplo:</b> PC 100, PNC 300 e PL 600.</p>
      <ul><li>Geral: 400 ÷ 1.000 = <b>40%</b>.</li><li>Grau: 400 ÷ 600 = <b>66,7%</b>.</li><li>Composição: 100 ÷ 400 = <b>25%</b>.</li></ul>
      <p><b>Composição alta</b> é aperto: muita dívida vence <b>logo</b>.</p>` },
    { t: '💰 Vale a pena?', ini: 'os índices de retorno comparam o lucro com o que foi usado para obtê-lo.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Índice</th><th>Conta</th></tr></thead><tbody>
      <tr><td><b>Margem</b></td><td>Lucro ÷ <b>vendas</b></td></tr>
      <tr><td><b>Giro</b></td><td>Vendas ÷ <b>ativo</b></td></tr>
      <tr><td><b>Retorno do ativo</b></td><td>Lucro ÷ <b>ativo</b></td></tr>
      <tr><td><b>Retorno do PL</b></td><td>Lucro ÷ <b>PL</b></td></tr></tbody></table></div>
      <p><b>Dica de conta:</b> margem × giro = retorno do <b>ativo</b>.</p>
      <p><b>Exemplo:</b> margem de 4% e giro de 2,5. Retorno do ativo: <b>10%</b>.</p>
      <p><b>Dívida ajuda?</b> Se o ativo rende <b>mais</b> do que a dívida custa, o retorno dos sócios <b>sobe</b>. Se rende menos, <b>cai</b>.</p>
      <p><b>EBITDA:</b> lucro antes de <b>juros</b>, <b>impostos</b> sobre o lucro, <b>depreciação</b> e amortização. <b>Não é</b> o caixa da empresa.</p>` },
    { t: '🔄 Quanto tempo o dinheiro fica fora', ini: 'conte os dias entre comprar, vender, receber e pagar.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Prazo médio</th><th>Conta × 360</th></tr></thead><tbody>
      <tr><td><b>Estoque</b></td><td>Estoque ÷ <b>custo das vendas</b></td></tr>
      <tr><td><b>Recebi&shy;mento</b></td><td>Clientes ÷ <b>vendas</b></td></tr>
      <tr><td><b>Paga&shy;mento</b></td><td>Fornece&shy;dores ÷ <b>compras</b></td></tr></tbody></table></div>
      <p><b>Ciclo operacional:</b> estoque + recebimento.</p>
      <p><b>Ciclo financeiro:</b> ciclo operacional <b>−</b> pagamento. São os dias que a empresa precisa <b>financiar</b>.</p>
      <p><b>Exemplo:</b> estoque de 40 dias, recebimento de 30 e pagamento de 25. Operacional: <b>70</b>. Financeiro: <b>45</b>.</p>
      <p><b>Giro do estoque:</b> 360 ÷ prazo. Com 40 dias, o estoque gira <b>9</b> vezes no ano.</p>
      <p><b>Capital circulante líquido:</b> AC <b>−</b> PC. É a folga de curto prazo.</p>` }
  ],
  bizus: ['Vertical pesa; horizontal compara anos.', 'Seca é sem estoque.', 'Composição: quanto da dívida vence logo.', 'Margem vezes giro dá o retorno do ativo.', 'Financeiro é o operacional menos o prazo do fornecedor.'],
  jogos: [
    { id: 'jx-j1', tipo: 'liga', t: 'Vertical ou horizontal?', op: ['Vertical', 'Horizontal'], itens: [
      { q: 'As vendas subiram 8% em um ano', r: 1, e: 'Compara dois períodos.' }, { q: 'O estoque é 30% do ativo', r: 0, e: 'Mostra o peso da conta.' }] },
    { id: 'jx-j2', tipo: 'liga', t: 'Qual liquidez?', op: ['Imediata', 'Seca', 'Geral'], itens: [
      { q: 'Tira os estoques', r: 1, e: 'Não depende de vender.' }, { q: 'Só usa o disponível', r: 0, e: 'É a mais exigente.' }, { q: 'Inclui o longo prazo', r: 2, e: 'Olha as dívidas todas.' }] },
    { id: 'jx-j3', tipo: 'liga', t: 'Divide por quê?', op: ['Ativo', 'Patrimônio líquido'], itens: [
      { q: 'Grau de endividamento', r: 1, e: 'Terceiros contra sócios.' }, { q: 'Endividamento geral', r: 0, e: 'Parte do ativo que é de terceiros.' }] },
    { id: 'jx-j4', tipo: 'liga', t: 'Margem ou giro?', op: ['Margem', 'Giro'], itens: [
      { q: 'Vende muito com poucos bens', r: 1, e: 'O ativo trabalha rápido.' }, { q: 'Ganha muito em cada venda', r: 0, e: 'Sobra mais lucro por real vendido.' }] },
    { id: 'jx-j5', tipo: 'liga', t: 'O ciclo financeiro sobe ou desce?', op: ['Sobe', 'Desce'], itens: [
      { q: 'O fornecedor deu mais prazo', r: 1, e: 'O dinheiro sai mais tarde.' }, { q: 'O cliente demora mais a pagar', r: 0, e: 'O dinheiro entra mais tarde.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['avh', 'Vertical e horizontal'], ['liq', 'Liquidez'], ['end', 'Endividamento'], ['ren', 'Rentabilidade'], ['pra', 'Prazos e ciclos']],
  tec: [],
  cards: [
    { id: 'jx-c1', f: 'Análise vertical × horizontal?', v: '• Vertical: <b>peso</b> da conta<br>• Horizontal: mudança no <b>tempo</b>' },
    { id: 'jx-c2', f: 'Base fixa × móvel?', v: '• Fixa: <b>primeiro</b> ano<br>• Móvel: ano <b>anterior</b>' },
    { id: 'jx-c3', f: 'Índice 115 quer dizer?', v: 'Alta de <b>15%</b>' },
    { id: 'jx-c4', f: 'Liquidez corrente?', v: 'AC <b>÷</b> PC' },
    { id: 'jx-c5', f: 'Liquidez seca?', v: '(AC <b>− estoques</b>) ÷ PC' },
    { id: 'jx-c6', f: 'Liquidez geral?', v: '(AC + realizável a <b>longo prazo</b>) ÷ (PC + PNC)' },
    { id: 'jx-c7', f: 'Pagar dívida de curto prazo com caixa: e a corrente?', v: '• Era maior que 1: <b>sobe</b><br>• Era menor: <b>desce</b>' },
    { id: 'jx-c8', f: 'Endividamento geral × grau?', v: '• Geral: dívidas ÷ <b>ativo</b><br>• Grau: dívidas ÷ <b>PL</b>' },
    { id: 'jx-c9', f: 'Composição do endividamento?', v: 'PC <b>÷</b> dívidas totais' },
    { id: 'jx-c10', f: 'Margem × giro?', v: '• Lucro ÷ <b>vendas</b><br>• Vendas ÷ <b>ativo</b>' },
    { id: 'jx-c11', f: 'Retorno do patrimônio líquido?', v: 'Lucro <b>÷</b> PL' },
    { id: 'jx-c12', f: 'Quando a dívida aumenta o retorno dos sócios?', v: 'Se o ativo rende <b>mais</b> do que ela custa' },
    { id: 'jx-c13', f: 'O que é EBITDA?', v: 'Lucro antes de juros, impostos, <b>depreciação</b> e amortização' },
    { id: 'jx-c14', f: 'Ciclo operacional × financeiro?', v: '• Operacional: estoque + recebimento<br>• Financeiro: <b>−</b> pagamento' },
    { id: 'jx-c15', f: 'Prazo médio do estoque?', v: 'Estoque ÷ <b>custo das vendas</b> × 360' },
    { id: 'jx-c16', f: 'Capital circulante líquido?', v: 'AC <b>−</b> PC' }
  ],
  questoes: [
    { id: 'jx-ce01', b: 'Cebraspe', tipo: 'CE', s: 'avh', d: 2, k: 'jx-c1', q: 'A análise vertical mostra quanto cada conta representa em relação a um total do mesmo período.', gab: 'C', com: 'A <b>horizontal</b> é que compara períodos.' },
    { id: 'jx-ce02', b: 'Cebraspe', tipo: 'CE', s: 'avh', d: 3, k: 'jx-c3', pg: 'i', q: 'Na análise horizontal, o índice 130 indica que a conta cresceu 130%.', gab: 'E', x: ['130%', '30%'], com: '<b>O correto seria:</b> é preciso <b>tirar 100</b> do índice.' },
    { id: 'jx-ce03', b: 'Cebraspe', tipo: 'CE', s: 'liq', d: 3, k: 'jx-c5', pg: 'x', q: 'A liquidez seca retira as contas a receber do ativo circulante.', gab: 'E', x: ['as contas a receber', 'os estoques'], com: '<b>O correto seria:</b> ela mostra se dá para pagar <b>sem vender</b> mercadoria.' },
    { id: 'jx-ce04', b: 'Cebraspe', tipo: 'CE', s: 'liq', d: 3, k: 'jx-c7', q: 'Se a liquidez corrente é maior que 1, pagar um fornecedor com dinheiro em caixa aumenta esse índice.', gab: 'C', com: 'Os dois lados caem pelo <b>mesmo valor</b>, e o menor sente mais.' },
    { id: 'jx-ce05', b: 'Cebraspe', tipo: 'CE', s: 'end', d: 3, k: 'jx-c9', q: 'A composição do endividamento mostra a parte das dívidas que vence no curto prazo.', gab: 'C', com: 'Quanto <b>maior</b>, mais apertado é o prazo.' },
    { id: 'jx-ce06', b: 'Cebraspe', tipo: 'CE', s: 'end', d: 3, k: 'jx-c8', pg: 't', q: 'O endividamento geral divide as dívidas totais pelo patrimônio líquido.', gab: 'E', x: ['patrimônio líquido', 'ativo total'], com: '<b>O correto seria:</b> dividir pelo patrimônio líquido dá o <b>grau</b> de endividamento.' },
    { id: 'jx-ce07', b: 'Cebraspe', tipo: 'CE', s: 'ren', d: 3, k: 'jx-c12', q: 'O endividamento pode aumentar o retorno dos sócios quando o ativo rende mais do que o custo da dívida.', gab: 'C', com: 'A <b>sobra</b> fica com eles.' },
    { id: 'jx-ce08', b: 'Cebraspe', tipo: 'CE', s: 'ren', d: 3, k: 'jx-c13', pg: 'c', q: 'O EBITDA é calculado depois de descontar a depreciação e a amortização.', gab: 'E', x: ['depois de descontar a depreciação', 'antes de descontar a depreciação'], com: '<b>O correto seria:</b> o nome já diz: lucro <b>antes</b> de juros, impostos, depreciação e amortização.' },
    { id: 'jx-ce09', b: 'Cebraspe', tipo: 'CE', s: 'pra', d: 3, k: 'jx-c14', q: 'Se o prazo dado pelos fornecedores aumenta e o resto não muda, o ciclo financeiro diminui.', gab: 'C', com: 'O fornecedor passa a <b>financiar</b> mais dias.' },
    { id: 'jx-fgv01', b: 'FGV', tipo: 'ME', s: 'liq', d: 3, k: 'jx-c5', pg: 'cc-cc', q: 'Uma empresa tem ativo circulante de R$ 300.000, dos quais R$ 120.000 são estoques, e passivo circulante de R$ 150.000. A liquidez seca é de:',
      alt: ['0,50;', '0,80;', '1,20;', '2,00;', '2,80.'], gab: 2, com: '180.000 ÷ <b>150.000</b>.', ex: ['Inverte a liquidez corrente.', 'Divide só os estoques.', '', 'É a liquidez corrente.', 'Soma os estoques em vez de tirar.'] },
    { id: 'jx-fgv02', b: 'FGV', tipo: 'ME', s: 'liq', d: 3, k: 'jx-c7', pg: 'c-ccc', q: 'Uma empresa tem ativo circulante de R$ 200.000 e passivo circulante de R$ 100.000. Ela paga R$ 50.000 a fornecedores com dinheiro do caixa. A liquidez corrente:',
      alt: ['não muda, pois os dois lados caem igual;', 'sobe de 2,00 para 3,00;', 'sobe de 2,00 para 4,00;', 'cai de 2,00 para 1,50;', 'cai de 2,00 para 1,00.'], gab: 1, com: 'De 200 ÷ 100 para <b>150 ÷ 50</b>.', ex: ['A queda igual muda a divisão.', '', 'Esquece a queda do ativo.', 'Esquece a queda do passivo.', 'Os novos valores são 150 e 50.'] },
    { id: 'jx-fgv03', b: 'FGV', tipo: 'ME', s: 'end', d: 3, k: 'jx-c8', pg: 'c-ccc', q: 'Uma empresa tem passivo circulante de R$ 200.000, passivo não circulante de R$ 100.000 e patrimônio líquido de R$ 500.000. O endividamento geral é de:',
      alt: ['25,0%;', '37,5%;', '60,0%;', '62,5%;', '66,7%.'], gab: 1, com: '300.000 ÷ <b>800.000</b>.', ex: ['Usa só o passivo circulante.', '', 'Divide pelo patrimônio líquido.', 'É a parte dos sócios.', 'É a composição do endividamento.'] },
    { id: 'jx-fgv04', b: 'FGV', tipo: 'ME', s: 'ren', d: 3, k: 'jx-c11', pg: 'ccc-c', q: 'Uma empresa lucrou R$ 60.000, com vendas de R$ 1.200.000, ativo médio de R$ 400.000 e patrimônio líquido médio de R$ 240.000. O retorno sobre o patrimônio líquido é de:',
      alt: ['5%;', '15%;', '20%;', '25%;', '60%.'], gab: 3, com: '60.000 ÷ <b>240.000</b>.', ex: ['É a margem líquida.', 'É o retorno sobre o ativo.', 'Divide o patrimônio pelas vendas.', '', 'Divide o patrimônio pelo ativo.'] },
    { id: 'jx-fgv05', b: 'FGV', tipo: 'ME', s: 'pra', d: 3, k: 'jx-c14', pg: 'cc-cc', q: 'Em uma empresa, o estoque fica 50 dias, os clientes pagam em 40 dias, e os fornecedores são pagos em 30 dias. O ciclo financeiro é de:',
      alt: ['10 dias;', '20 dias;', '60 dias;', '90 dias;', '120 dias.'], gab: 2, com: '50 + 40 − <b>30</b>.', ex: ['Esquece o estoque.', 'Esquece o prazo dos clientes.', '', 'É o ciclo operacional.', 'Soma o prazo dos fornecedores.'] },
    { id: 'jx-fgv06', b: 'FGV', tipo: 'ME', s: 'avh', d: 3, k: 'jx-c2', pg: '-cccc', q: 'As vendas de uma empresa foram de R$ 500.000, R$ 650.000 e R$ 780.000 em três anos seguidos. Na análise horizontal de base móvel, o crescimento no terceiro ano foi de:',
      alt: ['20%;', '30%;', '56%;', '120%;', '156%.'], gab: 0, com: '780.000 ÷ 650.000 = <b>1,20</b>.', ex: ['', 'É o crescimento do segundo ano.', 'Usa a base fixa.', 'É o índice, e não o crescimento.', 'É o índice de base fixa.'] },
    { id: 'jx-fgv07', b: 'FGV', tipo: 'ME', s: 'pra', d: 3, k: 'jx-c15', pg: 'cc-cc', q: 'Uma loja teve vendas de R$ 320.000, custo das vendas de R$ 240.000 e estoque médio de R$ 40.000. No ano de 360 dias, o prazo médio do estoque é de:',
      alt: ['6 dias;', '45 dias;', '60 dias;', '66 dias;', '180 dias.'], gab: 2, com: '40.000 ÷ <b>240.000</b> × 360.', ex: ['É o giro, que se mede em vezes.', 'Usa as vendas no lugar do custo.', '', 'Soma o giro ao prazo.', 'Usa o lucro bruto no lugar do custo.'] },
    { id: 'jx-fcc01', b: 'FCC', tipo: 'ME', s: 'liq', d: 2, k: 'jx-c4', pg: 'cccc-', q: 'O índice que compara o ativo circulante com o passivo circulante é a liquidez',
      alt: ['geral.', 'imediata.', 'seca.', 'real.', 'corrente.'], gab: 4, com: 'É o índice de curto prazo mais <b>usado</b>.', ex: ['Inclui o longo prazo.', 'Usa só o disponível.', 'Tira os estoques.', 'Não é um dos índices usuais.', ''] },
    { id: 'jx-fcc02', b: 'FCC', tipo: 'ME', s: 'liq', d: 3, k: 'jx-c6', pg: 'cc-cc', q: 'A liquidez geral difere da corrente porque inclui',
      alt: ['só os estoques.', 'o imobilizado e o intangível.', 'o realizável a longo prazo e o passivo não circulante.', 'o patrimônio líquido.', 'as vendas do período.'], gab: 2, com: 'Ela olha <b>todas</b> as dívidas.', ex: ['Eles já estão na corrente.', 'O ativo fixo fica de fora.', '', 'Ele não é dívida.', 'Ela usa só o balanço.'] },
    { id: 'jx-fcc03', b: 'FCC', tipo: 'ME', s: 'ren', d: 2, k: 'jx-c10', pg: '-cccc', q: 'O giro do ativo é obtido pela divisão',
      alt: ['das vendas pelo ativo.', 'do lucro pelo ativo.', 'do ativo pelo patrimônio líquido.', 'do passivo pelo ativo.', 'do lucro pelas vendas.'], gab: 0, com: 'Mostra quantas vezes o ativo <b>virou venda</b>.', ex: ['', 'É o retorno do ativo.', 'Mede o uso de dívida.', 'É o endividamento geral.', 'É a margem.'] },
    { id: 'jx-fcc04', b: 'FCC', tipo: 'ME', s: 'ren', d: 3, k: 'jx-c10', pg: 'ccc-c', q: 'Uma empresa com margem de 6% e giro do ativo de 2 vezes tem retorno sobre o ativo de',
      alt: ['3%.', '4%.', '8%.', '12%.', '36%.'], gab: 3, com: 'Margem <b>×</b> giro.', ex: ['Divide em vez de multiplicar.', 'Subtrai em vez de multiplicar.', 'Soma em vez de multiplicar.', '', 'Eleva a margem ao quadrado.'] },
    { id: 'jx-fcc05', b: 'FCC', tipo: 'ME', s: 'avh', d: 2, k: 'jx-c1', pg: 'ccc-c', q: 'Na análise vertical da demonstração do resultado, a base usual é',
      alt: ['o lucro líquido.', 'o ativo total.', 'o patrimônio líquido.', 'a receita líquida de vendas.', 'o custo das vendas.'], gab: 3, com: 'Ela vale <b>100%</b>.', ex: ['Ele é medido sobre a base.', 'É a base no balanço.', 'É conta do balanço.', '', 'Ele é medido sobre a base.'] },
    { id: 'jx-fcc06', b: 'FCC', tipo: 'ME', s: 'pra', d: 3, k: 'jx-c14', pg: 'c-ccc', q: 'O ciclo operacional é a soma dos prazos médios',
      alt: ['de recebimento e de pagamento.', 'do estoque e de recebimento.', 'do estoque e de pagamento.', 'do estoque, de recebimento e de pagamento.', 'de pagamento e de depreciação.'], gab: 1, com: 'Vai da <b>compra</b> até o dinheiro do cliente.', ex: ['O pagamento não entra na soma.', '', 'O pagamento não entra na soma.', 'O pagamento é tirado, no ciclo financeiro.', 'Nenhum dos dois entra.'] },
    { id: 'jx-fcc07', b: 'FCC', tipo: 'ME', s: 'end', d: 3, k: 'jx-c9', pg: 'c-ccc', q: 'Uma empresa deve R$ 90.000 no curto prazo e R$ 210.000 no longo prazo. A composição do endividamento é de',
      alt: ['21%.', '30%.', '43%.', '70%.', '90%.'], gab: 1, com: '90.000 ÷ <b>300.000</b>.', ex: ['Não resulta dos valores dados.', '', 'Divide o curto pelo longo prazo.', 'É a parte de longo prazo.', 'Não resulta dos valores dados.'] },
    { id: 'jx-fcc08', b: 'FCC', tipo: 'ME', s: 'pra', d: 1, k: 'jx-c16', pg: 'cccc-', q: 'O capital circulante líquido corresponde',
      alt: ['à soma do ativo e do passivo circulantes.', 'ao ativo total menos o passivo total.', 'ao capital social menos os prejuízos.', 'ao dinheiro em caixa.', 'ao ativo circulante menos o passivo circulante.'], gab: 4, com: 'É a <b>folga</b> de curto prazo.', ex: ['É uma diferença.', 'É o patrimônio líquido.', 'Trata do patrimônio líquido.', 'É só parte do ativo circulante.', ''] }
  ]
});
