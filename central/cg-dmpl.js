/* Central de Estudos — Contabilidade Geral › DLPA, DMPL e DVA. Conteúdo autoral; ids FIXOS. */
(() => {
const S = 'https://www.planalto.gov.br/ccivil_03/leis/l6404compilada.htm';
centralAdd({
  id: 'cg-dmpl', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Lei 6.404/1976, arts. 176, 186, 188 e 189, conferidos no Planalto; NBC TG 51 (CPC 51), itens 107 a 110, e CPC 09, em resumo nosso; exemplos e questões próprios',
  resumo: [
    { t: '📒 DLPA: o destino do lucro', ini: 'a DLPA mostra só uma conta: a de lucros ou prejuízos acumulados.', h: `
      <p><b>Exemplo de uma S.A.:</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Linha</th><th>Valor</th></tr></thead><tbody>
      <tr><td>Saldo no <b>início</b></td><td>0</td></tr>
      <tr><td>Lucro líquido do ano</td><td>+ 100.000</td></tr>
      <tr><td>Para a reserva legal</td><td>− 5.000</td></tr>
      <tr><td>Para outra reserva</td><td>− 55.000</td></tr>
      <tr><td>Dividendos</td><td>− 40.000</td></tr>
      <tr><td>Saldo no <b>fim</b></td><td><b>0</b></td></tr></tbody></table></div>
      <p><b>Por que termina em zero?</b> Na S.A., todo o lucro precisa ter um <b>destino</b>.</p>
      <p><b>Ajuste de exercícios anteriores</b> só cabe em dois casos: mudança de <b>critério</b> contábil ou correção de <b>erro</b> de ano anterior.</p>
      <p><b>A DLPA também informa</b> o dividendo <b>por ação</b>.</p>` },
    { t: '📊 DMPL: todas as contas do PL', ini: 'a DMPL mostra a mudança de cada conta do patrimônio líquido, uma por coluna.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>DLPA</th><th>DMPL</th></tr></thead><tbody>
      <tr><td><b>Mostra</b></td><td><b>Uma</b> conta</td><td><b>Todas</b> as contas do PL</td></tr>
      <tr><td><b>Lei 6.404</b></td><td><b>Exige</b></td><td>Só cita</td></tr>
      <tr><td><b>Norma contábil</b></td><td>Não exige</td><td><b>Exige</b></td></tr></tbody></table></div>
      <p><b>Uma cabe na outra:</b> a DLPA pode ser <b>incluída</b> na DMPL. A DMPL é mais <b>ampla</b>.</p>
      <p><b>A DMPL parte do saldo inicial</b> de cada conta e chega ao final. No caminho, separa:</p>
      <ul><li>o <b>lucro ou prejuízo</b>;</li><li>os <b>outros resultados abrangentes</b>;</li><li>as transações com os <b>sócios</b>, como aporte e dividendo.</li></ul>
      <p><b>A partir de 2027,</b> ela segue o <b>CPC 51</b>, e continua obrigatória.</p>` },
    { t: '🔁 O total do PL muda?', ini: 'esta é a parte que mais cai. Pergunte: entrou ou saiu riqueza?', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Fato</th><th>Total do PL</th></tr></thead><tbody>
      <tr><td><b>Lucro</b> do ano</td><td><b>Aumenta</b></td></tr>
      <tr><td>Sócio põe <b>dinheiro</b></td><td><b>Aumenta</b></td></tr>
      <tr><td><b>Dividendos</b> declarados</td><td><b>Diminui</b></td></tr>
      <tr><td>Compra das <b>próprias ações</b></td><td><b>Diminui</b></td></tr>
      <tr><td>Lucro vira <b>reserva</b></td><td><b>Não muda</b></td></tr>
      <tr><td>Reserva vira <b>capital</b></td><td><b>Não muda</b></td></tr>
      <tr><td>Reserva cobre <b>prejuízo</b></td><td><b>Não muda</b></td></tr></tbody></table></div>
      <p><b>Regra:</b> se a troca é entre duas contas <b>do próprio PL</b>, o total fica igual.</p>
      <p><b>Ordem para cobrir o prejuízo na S.A.:</b> lucros acumulados, reservas de lucros e, por último, a <b>reserva legal</b>.</p>` },
    { t: '🏗️ DVA: a riqueza criada', ini: 'a DVA mostra quanto a empresa criou de riqueza e com quem dividiu.', h: `
      <p><b>Quem faz:</b> pela Lei das S.A., a companhia <b>aberta</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Conta</th><th>Exemplo</th></tr></thead><tbody>
      <tr><td><b>Receitas</b></td><td>300.000</td></tr>
      <tr><td>− O que comprou de <b>terceiros</b></td><td>− 160.000</td></tr>
      <tr><td>= Valor adicionado <b>bruto</b></td><td>140.000</td></tr>
      <tr><td>− <b>Depre&shy;ciação</b></td><td>− 20.000</td></tr>
      <tr><td>= Valor adicionado <b>líquido</b></td><td>120.000</td></tr>
      <tr><td>+ Recebido em <b>trans&shy;ferência</b></td><td>+ 8.000</td></tr>
      <tr><td>= <b>Total</b> a distribuir</td><td><b>128.000</b></td></tr></tbody></table></div>
      <p><b>De terceiros:</b> mercadoria, material, energia, serviço de fora.</p>
      <p><b>Em transferência:</b> riqueza criada por <b>outros</b>, como receita financeira e resultado de equivalência patrimonial.</p>
      <p><b>Salário não entra aqui.</b> Ele aparece na <b>divisão</b>.</p>` },
    { t: '🍕 DVA: a divisão', ini: 'a segunda parte mostra quem ficou com cada fatia.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Quem recebe</th><th>O quê</th></tr></thead><tbody>
      <tr><td><b>Empregados</b></td><td>Salários, benefícios, FGTS</td></tr>
      <tr><td><b>Governo</b></td><td>Impostos, taxas, contri&shy;buições</td></tr>
      <tr><td><b>Terceiros</b> que financiam</td><td><b>Juros</b> e <b>aluguéis</b></td></tr>
      <tr><td><b>Sócios</b></td><td>Dividendos, juros sobre o capital próprio</td></tr>
      <tr><td><b>A empresa</b></td><td>Lucro <b>retido</b> ou prejuízo</td></tr></tbody></table></div>
      <p><b>As duas partes empatam:</b> o total criado é igual ao total dividido.</p>
      <p><b>Pegadinha dos juros:</b></p>
      <ul><li>juros <b>pagos</b> são distribuição a terceiros;</li><li>juros <b>recebidos</b> são riqueza vinda em transferência.</li></ul>
      <p><b>INSS da empresa:</b> na DVA, vai para o <b>governo</b>, e não para os empregados.</p>` }
  ],
  bizus: ['Na S.A., lucro acumulado termina em zero.', 'DLPA é uma coluna; DMPL é a tabela toda.', 'Trocou dentro do PL? O total não muda.', 'Receita, menos terceiros, menos depreciação, mais transferência.', 'Juro que pago, divido; juro que recebo, veio de fora.'],
  jogos: [
    { id: 'jh-j1', tipo: 'liga', t: 'É ajuste de exercício anterior?', op: ['É', 'Não é'], itens: [
      { q: 'Venda que aumentou neste ano', r: 1, e: 'É fato do ano atual.' }, { q: 'Erro descoberto no balanço do ano passado', r: 0, e: 'É correção de erro anterior.' }] },
    { id: 'jh-j2', tipo: 'liga', t: 'DLPA ou DMPL?', op: ['DLPA', 'DMPL'], itens: [
      { q: 'Mostra a mudança do capital social', r: 1, e: 'O capital tem coluna própria.' }, { q: 'Mostra só os lucros acumulados', r: 0, e: 'É uma conta só.' }] },
    { id: 'jh-j3', tipo: 'liga', t: 'O total do PL', op: ['Aumenta', 'Diminui', 'Não muda'], itens: [
      { q: 'Reserva vira capital', r: 2, e: 'As duas contas são do PL.' }, { q: 'Dividendos declarados', r: 1, e: 'A empresa passa a dever aos sócios.' }, { q: 'Sócio põe dinheiro', r: 0, e: 'Entrou riqueza.' }] },
    { id: 'jh-j4', tipo: 'liga', t: 'De onde vem na DVA?', op: ['Compra de terceiros', 'Transferência'], itens: [
      { q: 'Receita de aplicação financeira', r: 1, e: 'A riqueza foi criada por outros.' }, { q: 'Conta de energia', r: 0, e: 'É insumo comprado.' }] },
    { id: 'jh-j5', tipo: 'liga', t: 'Quem recebe a fatia?', op: ['Governo', 'Terceiros que financiam', 'Sócios'], itens: [
      { q: 'Aluguel pago', r: 1, e: 'Fica junto dos juros.' }, { q: 'ICMS', r: 0, e: 'É imposto.' }, { q: 'Dividendo', r: 2, e: 'É a parte dos donos.' }] }
  ],
  fonte: {
    h176: { r: 'Lei 6.404/1976, art. 176, II e V', u: S, t: 'Ao fim de cada exercício social, a diretoria fará elaborar, com base na escrituração mercantil da companhia, as seguintes demonstrações financeiras […]: II - demonstração dos <b>lucros ou prejuízos acumulados</b>; […] V – se <b>companhia aberta</b>, demonstração do <b>valor adicionado</b>.' },
    h186: { r: 'Lei 6.404/1976, art. 186', u: S, t: 'A demonstração de lucros ou prejuízos acumulados discriminará: I - o saldo do início do período, os ajustes de exercícios anteriores e a correção monetária do saldo inicial; II - as reversões de reservas e o lucro líquido do exercício; III - as transferências para reservas, os dividendos, a parcela dos lucros incorporada ao capital e o saldo ao fim do período. § 1º Como ajustes de exercícios anteriores serão considerados <b>apenas</b> os decorrentes de efeitos da <b>mudança de critério contábil</b>, ou da <b>retificação de erro</b> imputável a determinado exercício anterior, e que não possam ser atribuídos a fatos subseqüentes. § 2º A demonstração de lucros ou prejuízos acumulados deverá indicar o montante do <b>dividendo por ação</b> do capital social e <b>poderá ser incluída</b> na demonstração das mutações do patrimônio líquido, se elaborada e publicada pela companhia.' },
    h188: { r: 'Lei 6.404/1976, art. 188, II', u: S, t: 'II – demonstração do valor adicionado – o valor da <b>riqueza gerada</b> pela companhia, a sua <b>distribuição</b> entre os elementos que contribuíram para a geração dessa riqueza, tais como <b>empregados, financiadores, acionistas, governo</b> e outros, bem como a parcela da riqueza <b>não distribuída</b>.' },
    h189: { r: 'Lei 6.404/1976, art. 189, parágrafo único', u: S, t: 'o prejuízo do exercício será <b>obrigatoriamente</b> absorvido pelos <b>lucros acumulados</b>, pelas <b>reservas de lucros</b> e pela <b>reserva legal</b>, nessa ordem.' }
  },
  lei: [['h186'], ['h176', 'h186'], ['h189'], ['h176'], ['h188']],
  subs: [['dlp', 'DLPA'], ['dmp', 'DMPL'], ['mud', 'O total do PL muda?'], ['cri', 'DVA: riqueza criada'], ['dis', 'DVA: divisão']],
  tec: [],
  cards: [
    { id: 'jh-c1', f: 'O que a DLPA mostra?', v: 'Só <b>lucros ou prejuízos acumulados</b>' },
    { id: 'jh-c2', f: 'O que é ajuste de exercícios anteriores?', v: 'Mudança de <b>critério</b> ou correção de <b>erro</b>' },
    { id: 'jh-c3', f: 'A DLPA informa o dividendo como?', v: 'Por <b>ação</b>' },
    { id: 'jh-c4', f: 'DLPA × DMPL?', v: '• DLPA: <b>uma</b> conta<br>• DMPL: <b>todas</b> do PL' },
    { id: 'jh-c5', f: 'A DLPA pode ir dentro da DMPL?', v: '<b>Sim</b>' },
    { id: 'jh-c6', f: 'O que não muda o total do PL?', v: 'Troca entre contas do <b>próprio PL</b>' },
    { id: 'jh-c7', f: 'O que aumenta o total do PL?', v: '<b>Lucro</b> e aporte dos <b>sócios</b>' },
    { id: 'jh-c8', f: 'O que diminui o total do PL?', v: 'Prejuízo, <b>dividendos</b> e compra das <b>próprias ações</b>' },
    { id: 'jh-c9', f: 'Ordem para cobrir o prejuízo na S.A.?', v: 'Lucros acumulados, reservas de lucros, reserva <b>legal</b>' },
    { id: 'jh-c10', f: 'Quem faz a DVA pela lei?', v: 'Companhia <b>aberta</b>' },
    { id: 'jh-c11', f: 'Valor adicionado bruto?', v: 'Receitas − compras de <b>terceiros</b>' },
    { id: 'jh-c12', f: 'Valor adicionado total a distribuir?', v: 'Bruto − <b>depreciação</b> + <b>transferência</b>' },
    { id: 'jh-c13', f: 'O que vem em transferência na DVA?', v: 'Receita <b>financeira</b> e equivalência patrimonial' },
    { id: 'jh-c14', f: 'Juros e aluguéis pagos na DVA?', v: 'Remuneração de <b>terceiros</b>' },
    { id: 'jh-c15', f: 'Quem recebe a riqueza na DVA?', v: 'Empregados, governo, terceiros, sócios e a empresa' }
  ],
  questoes: [
    { id: 'jh-ce01', b: 'Cebraspe', tipo: 'CE', s: 'dlp', d: 3, k: 'jh-c2', l: ['h186'], q: 'A correção de um erro cometido em exercício anterior é tratada como ajuste de exercícios anteriores.', gab: 'C', com: 'O outro caso é a mudança de <b>critério</b> contábil.' },
    { id: 'jh-ce02', b: 'Cebraspe', tipo: 'CE', s: 'dmp', d: 3, k: 'jh-c5', l: ['h186'], pg: 'i', q: 'A Lei 6.404 proíbe que a DLPA seja incluída na demonstração das mutações do patrimônio líquido.', gab: 'E', x: ['proíbe', 'permite'], com: '<b>O correto seria:</b> a DMPL é mais <b>ampla</b> e pode conter a DLPA.' },
    { id: 'jh-ce03', b: 'Cebraspe', tipo: 'CE', s: 'dmp', d: 2, k: 'jh-c4', q: 'A demonstração das mutações do patrimônio líquido mostra também as mudanças do capital social e das reservas.', gab: 'C', com: 'Cada conta tem a sua <b>coluna</b>.' },
    { id: 'jh-ce04', b: 'Cebraspe', tipo: 'CE', s: 'mud', d: 3, k: 'jh-c6', pg: 'x', q: 'O aumento de capital feito com reservas de lucros aumenta o total do patrimônio líquido.', gab: 'E', x: ['aumenta', 'não altera'], com: '<b>O correto seria:</b> as duas contas são do <b>próprio PL</b>.' },
    { id: 'jh-ce05', b: 'Cebraspe', tipo: 'CE', s: 'mud', d: 3, k: 'jh-c9', l: ['h189'], pg: 'c', q: 'Na companhia, o prejuízo do exercício é absorvido primeiro pela reserva legal.', gab: 'E', x: ['pela reserva legal', 'pelos lucros acumulados'], com: '<b>O correto seria:</b> a reserva legal é a <b>última</b> da ordem.' },
    { id: 'jh-ce06', b: 'Cebraspe', tipo: 'CE', s: 'mud', d: 2, k: 'jh-c8', q: 'A compra das próprias ações, mantidas em tesouraria, reduz o patrimônio líquido da companhia.', gab: 'C', com: 'Sai dinheiro, e as ações entram com <b>sinal de menos</b>.' },
    { id: 'jh-ce07', b: 'Cebraspe', tipo: 'CE', s: 'cri', d: 2, k: 'jh-c10', l: ['h176'], q: 'Pela Lei 6.404, a demonstração do valor adicionado é exigida das companhias abertas.', gab: 'C', com: 'A exigência está no inciso <b>V</b> do artigo 176.' },
    { id: 'jh-ce08', b: 'Cebraspe', tipo: 'CE', s: 'cri', d: 3, k: 'jh-c13', pg: 't', q: 'Na DVA, a receita financeira faz parte do valor adicionado produzido pela própria entidade.', gab: 'E', x: ['produzido pela própria entidade', 'recebido em transferência'], com: '<b>O correto seria:</b> essa riqueza foi criada por <b>outros</b>.' },
    { id: 'jh-ce09', b: 'Cebraspe', tipo: 'CE', s: 'dis', d: 3, k: 'jh-c14', q: 'Na DVA, os aluguéis pagos pela empresa aparecem como remuneração de capitais de terceiros.', gab: 'C', com: 'Ficam ao lado dos <b>juros</b>.' },
    { id: 'jh-fgv01', b: 'FGV', tipo: 'ME', s: 'mud', d: 3, k: 'jh-c7', pg: 'cc-cc', q: 'O patrimônio líquido de uma companhia era de R$ 300.000. No ano, houve lucro de R$ 80.000, dividendos de R$ 25.000, aumento de capital em dinheiro de R$ 40.000 e aumento de capital com reservas de R$ 30.000. O patrimônio líquido final é de:',
      alt: ['R$ 355.000;', 'R$ 385.000;', 'R$ 395.000;', 'R$ 425.000;', 'R$ 445.000.'], gab: 2, com: '300.000 + 80.000 − 25.000 + 40.000.', ex: ['Esquece o capital pago em dinheiro.', 'Conta o aumento com reservas no lugar do dinheiro.', '', 'Conta também o aumento feito com reservas.', 'Soma os dividendos em vez de subtrair.'] },
    { id: 'jh-fgv02', b: 'FGV', tipo: 'ME', s: 'cri', d: 3, k: 'jh-c12', pg: 'cc-cc', q: 'Uma empresa teve receitas de R$ 500.000, comprou insumos de terceiros por R$ 280.000, registrou depreciação de R$ 30.000 e recebeu R$ 10.000 de juros de aplicações. O valor adicionado total a distribuir é de:',
      alt: ['R$ 180.000;', 'R$ 190.000;', 'R$ 200.000;', 'R$ 220.000;', 'R$ 230.000.'], gab: 2, com: '500.000 − 280.000 − 30.000 + 10.000.', ex: ['Subtrai os juros recebidos.', 'É o líquido, sem os juros recebidos.', '', 'É o valor adicionado bruto.', 'Esquece de tirar a depreciação.'] },
    { id: 'jh-fgv03', b: 'FGV', tipo: 'ME', s: 'dis', d: 3, k: 'jh-c15', l: ['h188'], pg: '-cccc', q: 'O valor adicionado a distribuir foi de R$ 120.000. Couberam R$ 45.000 aos empregados, R$ 28.000 ao governo, R$ 12.000 de juros aos bancos e R$ 5.000 de aluguéis. Para os sócios e para a própria empresa ficaram:',
      alt: ['R$ 30.000;', 'R$ 35.000;', 'R$ 42.000;', 'R$ 47.000;', 'R$ 58.000.'], gab: 0, com: '120.000 menos 45.000, 28.000, 12.000 e 5.000.', ex: ['', 'Esquece os aluguéis.', 'Esquece os juros.', 'Esquece os juros e os aluguéis.', 'Esquece o governo.'] },
    { id: 'jh-fgv04', b: 'FGV', tipo: 'ME', s: 'mud', d: 3, k: 'jh-c6', pg: 'c-ccc', q: 'Uma companhia destinou parte do lucro à reserva legal, usou outra reserva para aumentar o capital e declarou dividendos. Dos três fatos, reduziu o total do patrimônio líquido:',
      alt: ['apenas a destinação à reserva legal;', 'apenas a declaração dos dividendos;', 'apenas o aumento do capital com reserva;', 'a destinação à reserva e os dividendos;', 'os três fatos.'], gab: 1, com: 'Só ele cria uma dívida com quem é <b>dono</b>.', ex: ['O valor continua no patrimônio líquido.', '', 'É troca entre contas do PL.', 'A reserva é conta do PL.', 'Dois deles são trocas internas.'] },
    { id: 'jh-fgv05', b: 'FGV', tipo: 'ME', s: 'dlp', d: 3, k: 'jh-c1', l: ['h186'], pg: 'cccc-', q: 'Um estagiário montou a DLPA de uma companhia. Uma das linhas não pertence a essa demonstração. É a linha:',
      alt: ['lucro líquido do exercício;', 'transferência para reservas;', 'dividendos do período;', 'saldo no início do período;', 'ágio na emissão de ações.'], gab: 4, com: 'Essa mudança é de <b>outra conta</b> do PL.', ex: ['Está no artigo 186.', 'Está no artigo 186.', 'Está no artigo 186.', 'Está no artigo 186.', ''] },
    { id: 'jh-fgv06', b: 'FGV', tipo: 'ME', s: 'cri', d: 3, k: 'jh-c11', pg: 'cc-cc', q: 'Uma padaria industrial prepara a DVA. Entre os gastos abaixo, é insumo adquirido de terceiros, e reduz o valor adicionado bruto:',
      alt: ['o salário dos padeiros;', 'os juros pagos ao banco;', 'a energia elétrica usada nos fornos;', 'a depreciação dos fornos;', 'o imposto sobre o lucro.'], gab: 2, com: 'É algo comprado <b>de fora</b> para produzir.', ex: ['É distribuição aos empregados.', 'É distribuição a quem financia.', '', 'Sai depois do valor bruto.', 'É distribuição ao governo.'] },
    { id: 'jh-fgv07', b: 'FGV', tipo: 'ME', s: 'dmp', d: 3, k: 'jh-c7', pg: '-cccc', q: 'Na DMPL de uma companhia, a coluna do capital social subiu R$ 50.000, a coluna das reservas não mudou e o caixa subiu R$ 50.000. O fato que explica o movimento é:',
      alt: ['o aporte dos sócios em dinheiro;', 'a destinação do lucro à reserva legal;', 'a compra de ações em tesouraria;', 'o aumento de capital com reservas;', 'a declaração de dividendos.'], gab: 0, com: 'Entrou <b>dinheiro novo</b> na empresa.', ex: ['', 'A coluna das reservas teria subido.', 'O caixa teria caído.', 'As reservas teriam caído.', 'O capital não mudaria.'] },
    { id: 'jh-fcc01', b: 'FCC', tipo: 'ME', s: 'dlp', d: 3, k: 'jh-c2', l: ['h186'], pg: 'ccc-c', q: 'São ajustes de exercícios anteriores, segundo a Lei 6.404, os decorrentes de',
      alt: ['aumento de capital em dinheiro.', 'queda das vendas no exercício atual.', 'mudança da diretoria da companhia.', 'mudança de critério contábil ou correção de erro de exercício anterior.', 'distribuição de dividendos do ano.'], gab: 3, com: 'A lei diz <b>apenas</b> esses dois casos.', ex: ['É transação com os sócios.', 'É fato do próprio ano.', 'Não afeta os saldos.', '', 'É destino do lucro.'] },
    { id: 'jh-fcc02', b: 'FCC', tipo: 'ME', s: 'dmp', d: 2, k: 'jh-c4', pg: 'c-ccc', q: 'A demonstração que apresenta a movimentação de todas as contas do patrimônio líquido é a',
      alt: ['DRE.', 'DMPL.', 'DFC.', 'DVA.', 'DLPA.'], gab: 1, com: 'O nome já diz: <b>mutações</b> do patrimônio líquido.', ex: ['Mostra o resultado.', '', 'Mostra o caixa.', 'Mostra a riqueza criada.', 'Mostra uma conta só.'] },
    { id: 'jh-fcc03', b: 'FCC', tipo: 'ME', s: 'mud', d: 2, k: 'jh-c8', pg: 'cccc-', q: 'Diminui o total do patrimônio líquido',
      alt: ['a criação de reserva de lucros.', 'a absorção de prejuízo por reserva.', 'o aumento de capital com reservas.', 'o lucro do exercício.', 'a declaração de dividendos.'], gab: 4, com: 'A empresa passa a <b>dever</b> aos sócios.', ex: ['É troca dentro do PL.', 'É troca dentro do PL.', 'É troca dentro do PL.', 'Aumenta o PL.', ''] },
    { id: 'jh-fcc04', b: 'FCC', tipo: 'ME', s: 'cri', d: 2, k: 'jh-c11', pg: 'cc-cc', q: 'Na DVA, o valor adicionado bruto corresponde às receitas menos',
      alt: ['os salários.', 'os impostos.', 'os insumos adquiridos de terceiros.', 'os dividendos.', 'a depreciação.'], gab: 2, com: 'É o que a empresa <b>acrescentou</b> ao que comprou.', ex: ['São distribuição.', 'São distribuição.', '', 'São distribuição.', 'Sai depois, para chegar ao líquido.'] },
    { id: 'jh-fcc05', b: 'FCC', tipo: 'ME', s: 'dis', d: 3, k: 'jh-c14', pg: '-cccc', q: 'Na distribuição do valor adicionado, os juros pagos aos bancos são',
      alt: ['remuneração de capitais de terceiros.', 'impostos, taxas e contribuições.', 'remuneração de capitais próprios.', 'remuneração do trabalho.', 'valor recebido em transferência.'], gab: 0, com: 'O banco é um <b>terceiro</b> que financia.', ex: ['', 'Essa é do governo.', 'Essa é dos sócios.', 'Essa é dos empregados.', 'Seriam os juros recebidos.'] },
    { id: 'jh-fcc06', b: 'FCC', tipo: 'ME', s: 'mud', d: 3, k: 'jh-c9', l: ['h189'], pg: 'ccc-c', q: 'O prejuízo do exercício da companhia é absorvido, nesta ordem,',
      alt: ['pela reserva legal, pelas reservas de lucros e pelos lucros acumulados.', 'pelas reservas de lucros, pela reserva legal e pelos lucros acumulados.', 'pelo capital social, pela reserva legal e pelos lucros acumulados.', 'pelos lucros acumulados, pelas reservas de lucros e pela reserva legal.', 'pelos lucros acumulados, pela reserva legal e pelas reservas de lucros.'], gab: 3, com: 'A reserva legal protege o capital e fica por <b>último</b>.', ex: ['A ordem está invertida.', 'Os lucros acumulados vêm primeiro.', 'O capital não está nessa lista.', '', 'As duas últimas estão trocadas.'] },
    { id: 'jh-fcc07', b: 'FCC', tipo: 'ME', s: 'dlp', d: 2, k: 'jh-c3', l: ['h186'], pg: 'c-ccc', q: 'Segundo a Lei 6.404, a DLPA deve indicar o valor do dividendo',
      alt: ['por diretor da companhia.', 'por ação do capital social.', 'por ano dos últimos cinco.', 'pago pelas empresas concorrentes.', 'em moeda estrangeira.'], gab: 1, com: 'Assim cada sócio sabe <b>quanto lhe cabe</b>.', ex: ['O dividendo é dos sócios.', '', 'A lei não pede essa série.', 'Não faz parte da demonstração.', 'A lei não pede isso.'] },
    { id: 'jh-fcc08', b: 'FCC', tipo: 'ME', s: 'cri', d: 1, k: 'jh-c10', l: ['h176'], pg: 'cccc-', q: 'A Lei 6.404 exige a demonstração do valor adicionado',
      alt: ['de toda sociedade limitada.', 'da companhia fechada com patrimônio menor que R$ 2 milhões.', 'da companhia fechada, em qualquer caso.', 'do empresário individual.', 'da companhia aberta.'], gab: 4, com: 'A exigência é só para <b>um tipo</b> de companhia.', ex: ['A lei trata da companhia aberta.', 'Esse limite é da dispensa da DFC.', 'A lei não inclui a fechada.', 'A lei trata das sociedades por ações.', ''] }
  ]
});
})();
