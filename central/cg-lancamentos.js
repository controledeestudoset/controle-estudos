/* Central de Estudos — Contabilidade Geral › Escrituração e lançamentos. Conteúdo autoral; ids FIXOS. */
(() => {
const V = 'https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm';
const S = 'https://www.planalto.gov.br/ccivil_03/leis/l6404compilada.htm';
centralAdd({
  id: 'cg-lancamentos', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Código Civil, arts. 1.179 a 1.184, e Lei 6.404/1976, art. 177, conferidos no Planalto; formas de correção da ITG 2000 em resumo nosso, conferidas em material de estudo; exemplos e questões próprios',
  resumo: [
    { t: '⚖️ Débito e crédito', ini: 'cada operação é registrada em pelo menos duas contas. É o método das partidas dobradas.', h: `
      <p><b>A regra de ouro:</b> total de <b>débitos</b> = total de <b>créditos</b>. Sempre.</p>
      <p><b>Débito não é ruim, e crédito não é bom.</b> São só os dois lados do registro.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Conta</th><th>Aumenta com</th><th>Diminui com</th></tr></thead><tbody>
      <tr><td><b>Ativo</b></td><td><b>Débito</b></td><td>Crédito</td></tr>
      <tr><td><b>Despesa</b></td><td><b>Débito</b></td><td>Crédito</td></tr>
      <tr><td><b>Passivo</b></td><td><b>Crédito</b></td><td>Débito</td></tr>
      <tr><td><b>Patrimônio líquido</b></td><td><b>Crédito</b></td><td>Débito</td></tr>
      <tr><td><b>Receita</b></td><td><b>Crédito</b></td><td>Débito</td></tr></tbody></table></div>
      <p><b>Pense assim:</b> o crédito mostra <b>de onde veio</b> o recurso. O débito mostra <b>para onde foi</b>.</p>
      <p><b>Exemplo:</b> a loja compra uma mesa à vista por R$ 500. Débito em <b>Móveis</b>, crédito em <b>Caixa</b>.</p>` },
    { t: '🧾 O lançamento e as fórmulas', ini: 'lançamento é o registro de uma operação no livro.', h: `
      <p><b>O que ele traz:</b> data, conta <b>debitada</b>, conta <b>creditada</b>, histórico e valor.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Fórmula</th><th>Débitos</th><th>Créditos</th></tr></thead><tbody>
      <tr><td><b>1ª</b></td><td>1</td><td>1</td></tr>
      <tr><td><b>2ª</b></td><td>1</td><td><b>Vários</b></td></tr>
      <tr><td><b>3ª</b></td><td><b>Vários</b></td><td>1</td></tr>
      <tr><td><b>4ª</b></td><td>Vários</td><td>Vários</td></tr></tbody></table></div>
      <p><b>Exemplo de 2ª fórmula:</b> compra de um carro por R$ 40.000, com R$ 10.000 em dinheiro e o resto a prazo.</p>
      <ul><li>débito: <b>Veículos</b>, 40.000;</li><li>crédito: <b>Caixa</b>, 10.000;</li><li>crédito: <b>Contas a pagar</b>, 30.000.</li></ul>` },
    { t: '📚 Livros e formalidades', ini: 'a lei diz como a escrituração deve ser feita.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Livro</th><th>Organiza por</th><th>No Código Civil</th></tr></thead><tbody>
      <tr><td><b>Diário</b></td><td><b>Data</b></td><td><b>Indis&shy;pensável</b></td></tr>
      <tr><td><b>Razão</b></td><td><b>Conta</b></td><td>Não é citado como indis&shy;pensável</td></tr></tbody></table></div>
      <p><b>A escrituração deve ser feita:</b></p>
      <ul><li>em <b>português</b> e em <b>real</b>;</li><li>por ordem de <b>data</b>;</li><li>sem espaço em branco, rasura ou emenda.</li></ul>
      <p><b>Pode usar código ou abreviatura,</b> se o significado estiver em livro próprio.</p>
      <p><b>Diário resumido:</b> aceita totais de até <b>30 dias</b>, com livros auxiliares.</p>
      <p><b>Quem faz:</b> o <b>contabilista</b> habilitado, salvo se não houver nenhum na localidade.</p>
      <p><b>Dispensado:</b> o <b>pequeno empresário</b>.</p>` },
    { t: '🔍 Razonete e balancete', ini: 'o razonete mostra uma conta em forma de T. O balancete reúne os saldos de todas.', h: `
      <p><b>Razonete:</b> débitos do lado <b>esquerdo</b>, créditos do lado <b>direito</b>. A diferença é o <b>saldo</b>.</p>
      <p><b>Exemplo:</b> no Caixa, entraram 900 (débito) e saíram 350 (crédito). O saldo é <b>devedor</b> de <b>550</b>.</p>
      <p><b>Balancete de verificação:</b> a soma dos saldos devedores deve ser igual à dos credores.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>O balancete mostra o erro?</th><th></th></tr></thead><tbody>
      <tr><td>Débito de 100 e crédito de <b>10</b></td><td><b>Sim</b></td></tr>
      <tr><td>Só o débito foi registrado</td><td><b>Sim</b></td></tr>
      <tr><td>Conta <b>errada</b>, valor certo</td><td><b>Não</b></td></tr>
      <tr><td>Lançamento <b>esquecido</b></td><td><b>Não</b></td></tr>
      <tr><td>Débito e crédito <b>trocados</b></td><td><b>Não</b></td></tr></tbody></table></div>
      <p><b>Cuidado:</b> balancete fechado <b>não prova</b> que está tudo certo.</p>` },
    { t: '🩹 Como corrigir um erro', ini: 'não se apaga um lançamento. Corrige-se com outro.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Forma</th><th>Quando usar</th><th>O que faz</th></tr></thead><tbody>
      <tr><td><b>Estorno</b></td><td>Lançamento todo errado ou repetido</td><td>Faz o <b>inverso</b> e anula</td></tr>
      <tr><td><b>Trans&shy;ferência</b></td><td><b>Conta</b> errada</td><td>Passa o valor para a conta <b>certa</b></td></tr>
      <tr><td><b>Comple&shy;mentação</b></td><td><b>Valor</b> errado</td><td><b>Aumenta</b> ou <b>reduz</b> o valor</td></tr></tbody></table></div>
      <p><b>Exemplo:</b> a conta de luz de R$ 300 foi lançada como despesa de água.</p>
      <ul><li>débito: <b>Despesa de energia</b>, 300;</li><li>crédito: <b>Despesa de água</b>, 300.</li></ul>
      <p>É uma <b>transferência</b>: o Caixa estava certo e não muda.</p>
      <p><b>O histórico</b> deve dizer o motivo e indicar o lançamento de origem.</p>` }
  ],
  bizus: ['Ativo e despesa crescem no débito.', 'Fórmulas: 11, 1V, V1, VV.', 'Diário por data, Razão por conta.', 'Balancete fechado não prova que está certo.', 'Conta errada, transfere; valor errado, complementa.'],
  jogos: [
    { id: 'ja-j1', tipo: 'liga', t: 'Aumenta com débito ou crédito?', op: ['Débito', 'Crédito'], itens: [
      { q: 'Fornecedores', r: 1, e: 'É passivo.' }, { q: 'Estoques', r: 0, e: 'É ativo.' }] },
    { id: 'ja-j2', tipo: 'liga', t: 'Qual fórmula?', op: ['1ª', '2ª', '3ª'], itens: [
      { q: 'Um débito e dois créditos', r: 1, e: 'Vários no crédito.' }, { q: 'Dois débitos e um crédito', r: 2, e: 'Vários no débito.' }, { q: 'Um débito e um crédito', r: 0, e: 'É a mais simples.' }] },
    { id: 'ja-j3', tipo: 'liga', t: 'Qual livro?', op: ['Diário', 'Razão'], itens: [
      { q: 'Mostra o movimento de cada conta', r: 1, e: 'Organiza por conta.' }, { q: 'Mostra as operações dia a dia', r: 0, e: 'Organiza por data.' }] },
    { id: 'ja-j4', tipo: 'liga', t: 'O balancete mostra?', op: ['Mostra', 'Não mostra'], itens: [
      { q: 'Venda que ninguém registrou', r: 1, e: 'Débito e crédito continuam iguais.' }, { q: 'Débito de 80 com crédito de 800', r: 0, e: 'Os totais ficam diferentes.' }] },
    { id: 'ja-j5', tipo: 'liga', t: 'Como corrigir?', op: ['Transferência', 'Complementação'], itens: [
      { q: 'Lançou 70 em vez de 700', r: 1, e: 'Falta valor na conta certa.' }, { q: 'Debitou Móveis em vez de Veículos', r: 0, e: 'A conta estava errada.' }] }
  ],
  fonte: {
    v1179: { r: 'Código Civil, arts. 1.179, caput e § 2º, 1.180, caput, e 1.182', u: V, t: 'Artigo 1.179. O empresário e a sociedade empresária são <b>obrigados a seguir um sistema de contabilidade</b>, mecanizado ou não, com base na escrituração uniforme de seus livros […], e a levantar anualmente o balanço patrimonial e o de resultado econômico. […] § 2º É <b>dispensado</b> das exigências deste artigo o <b>pequeno empresário</b> […]. Artigo 1.180. Além dos demais livros exigidos por lei, é <b>indispensável o Diário</b>, que pode ser substituído por fichas no caso de escrituração mecanizada ou eletrônica. […] Artigo 1.182. […] a escrituração ficará sob a responsabilidade de <b>contabilista legalmente habilitado</b>, salvo se nenhum houver na localidade.' },
    v1183: { r: 'Código Civil, arts. 1.183 e 1.184, caput e § 1º', u: V, t: 'Artigo 1.183. A escrituração será feita em <b>idioma e moeda corrente nacionais</b> e em forma contábil, por <b>ordem cronológica</b> de dia, mês e ano, <b>sem</b> intervalos em branco, nem entrelinhas, borrões, <b>rasuras</b>, emendas ou transportes para as margens. Parágrafo único. É <b>permitido o uso de código</b> de números ou de abreviaturas, que constem de livro próprio, regularmente autenticado. Artigo 1.184. No Diário serão lançadas, com individuação, clareza e caracterização do documento respectivo, <b>dia a dia</b> […], todas as operações relativas ao exercício da empresa. § 1º Admite-se a escrituração <b>resumida</b> do Diário, com totais que não excedam o período de <b>trinta dias</b> […], desde que utilizados livros auxiliares […]' },
    s177: { r: 'Lei 6.404/1976, art. 177, caput', u: S, t: 'Artigo 177. A escrituração da companhia será mantida em <b>registros permanentes</b>, com obediência aos preceitos da legislação comercial e desta Lei e aos princípios de contabilidade geralmente aceitos, devendo observar métodos ou critérios contábeis <b>uniformes no tempo</b> e registrar as mutações patrimoniais segundo o <b>regime de competência</b>.' }
  },
  lei: [[], [], ['v1179', 'v1183', 's177'], [], []],
  subs: [['deb', 'Débito e crédito'], ['lan', 'Lançamento e fórmulas'], ['liv', 'Livros e formalidades'], ['bal', 'Razonete e balancete'], ['cor', 'Correção de erros']],
  tec: [],
  cards: [
    { id: 'ja-c1', f: 'Regra das partidas dobradas?', v: 'Débitos = <b>créditos</b>' },
    { id: 'ja-c2', f: 'O que aumenta com débito?', v: '<b>Ativo</b> e <b>despesa</b>' },
    { id: 'ja-c3', f: 'O que aumenta com crédito?', v: '<b>Passivo</b>, <b>PL</b> e <b>receita</b>' },
    { id: 'ja-c4', f: 'Lançamento de 2ª fórmula?', v: '<b>1</b> débito e <b>vários</b> créditos' },
    { id: 'ja-c5', f: 'Lançamento de 3ª fórmula?', v: '<b>Vários</b> débitos e <b>1</b> crédito' },
    { id: 'ja-c6', f: 'Diário × Razão?', v: '• Diário: por <b>data</b><br>• Razão: por <b>conta</b>' },
    { id: 'ja-c7', f: 'Livro indispensável no Código Civil?', v: 'O <b>Diário</b>' },
    { id: 'ja-c8', f: 'Forma da escrituração?', v: 'Português, real, ordem de data, <b>sem rasura</b>' },
    { id: 'ja-c9', f: 'Diário resumido: qual o limite?', v: 'Totais de até <b>30 dias</b>' },
    { id: 'ja-c10', f: 'Saldo de uma conta?', v: 'Débitos <b>menos</b> créditos<br>O lado maior dá o nome' },
    { id: 'ja-c11', f: 'Que erro o balancete não mostra?', v: 'Conta errada, esquecimento e troca de lados' },
    { id: 'ja-c12', f: 'Quando usar o estorno?', v: 'Para <b>anular</b> o lançamento todo' },
    { id: 'ja-c13', f: 'Quando usar a transferência?', v: 'Quando a <b>conta</b> está errada' },
    { id: 'ja-c14', f: 'Quando usar a complementação?', v: 'Quando o <b>valor</b> está errado' }
  ],
  questoes: [
    { id: 'ja-ce01', b: 'Cebraspe', tipo: 'CE', s: 'deb', d: 2, k: 'ja-c3', q: 'As contas do passivo aumentam com lançamentos a crédito.', gab: 'C', com: 'O mesmo vale para o <b>patrimônio líquido</b> e as receitas.' },
    { id: 'ja-ce02', b: 'Cebraspe', tipo: 'CE', s: 'deb', d: 3, k: 'ja-c2', pg: 'r', q: 'Um crédito em conta de despesa aumenta o saldo dessa conta.', gab: 'E', x: ['aumenta', 'diminui'], com: '<b>O correto seria:</b> a despesa cresce com <b>débito</b>.' },
    { id: 'ja-ce03', b: 'Cebraspe', tipo: 'CE', s: 'lan', d: 3, k: 'ja-c4', pg: 'x', q: 'O lançamento de segunda fórmula tem mais de uma conta debitada e uma creditada.', gab: 'E', x: ['mais de uma conta debitada e uma creditada', 'uma conta debitada e mais de uma creditada'], com: '<b>O correto seria:</b> vários débitos com um crédito formam a <b>terceira</b> fórmula.' },
    { id: 'ja-ce04', b: 'Cebraspe', tipo: 'CE', s: 'liv', d: 3, k: 'ja-c7', l: ['v1179'], q: 'Segundo o Código Civil, o Diário é livro indispensável, e pode ser substituído por fichas na escrituração mecanizada ou eletrônica.', gab: 'C', com: 'Além dele, valem os <b>demais livros</b> exigidos por lei.' },
    { id: 'ja-ce05', b: 'Cebraspe', tipo: 'CE', s: 'liv', d: 3, k: 'ja-c8', l: ['v1183'], pg: 'c', q: 'O Código Civil proíbe o uso de códigos e abreviaturas na escrituração, desde que constem de livro próprio.', gab: 'E', x: ['proíbe', 'permite'], com: '<b>O correto seria:</b> a exigência é que o <b>significado</b> esteja registrado.' },
    { id: 'ja-ce06', b: 'Cebraspe', tipo: 'CE', s: 'liv', d: 3, k: 'ja-c9', l: ['v1183'], q: 'O Diário pode ser escriturado de forma resumida, com totais de até trinta dias, se houver livros auxiliares.', gab: 'C', com: 'A regra vale para contas com <b>muitas operações</b> ou fora da sede.' },
    { id: 'ja-ce07', b: 'Cebraspe', tipo: 'CE', s: 'bal', d: 3, k: 'ja-c11', pg: 't', q: 'O balancete com totais iguais garante que todas as operações foram lançadas nas contas certas.', gab: 'E', x: ['garante', 'não garante'], com: '<b>O correto seria:</b> a troca de uma conta por outra <b>não</b> muda os totais.' },
    { id: 'ja-ce08', b: 'Cebraspe', tipo: 'CE', s: 'cor', d: 3, k: 'ja-c14', q: 'A complementação pode aumentar ou reduzir um valor registrado antes.', gab: 'C', com: 'Ela corrige o <b>valor</b>, e não a conta.' },
    { id: 'ja-ce09', b: 'Cebraspe', tipo: 'CE', s: 'cor', d: 3, k: 'ja-c12', q: 'O estorno é um lançamento inverso ao que foi feito de forma errada, e o anula por completo.', gab: 'C', com: 'Serve também para lançamento <b>repetido</b>.' },
    { id: 'ja-fgv01', b: 'FGV', tipo: 'ME', s: 'lan', d: 3, k: 'ja-c4', pg: 'c-ccc', q: 'Uma padaria comprou um forno por R$ 9.000. Deu R$ 2.000 em dinheiro e vai pagar o resto em 60 dias. O registro completo, em um só lançamento, é:',
      alt: ['débito em Caixa de 9.000 e crédito em Fornos de 9.000;', 'débito em Fornos de 9.000, crédito em Caixa de 2.000 e em Contas a pagar de 7.000;', 'débito em Contas a pagar de 7.000 e crédito em Fornos de 7.000;', 'débito em Fornos de 2.000 e crédito em Caixa de 2.000;', 'débito em Fornos de 7.000, crédito em Caixa de 2.000 e em Contas a pagar de 5.000.'], gab: 1, com: 'O total do débito é igual à <b>soma</b> dos créditos.', ex: ['Os lados estão trocados.', '', 'O forno entrou, e a dívida nasceu.', 'Falta a parte a prazo.', 'O forno vale 9.000.'] },
    { id: 'ja-fgv02', b: 'FGV', tipo: 'ME', s: 'cor', d: 3, k: 'ja-c13', pg: 'cccc-', q: 'O contador pagou R$ 640 de internet, mas debitou a despesa de telefone. O crédito em Caixa estava certo. Para corrigir em um só lançamento, ele deve:',
      alt: ['debitar Caixa e creditar Despesa de internet;', 'debitar Despesa de telefone e creditar Despesa de internet;', 'debitar Despesa de internet e creditar Caixa;', 'debitar Caixa e creditar Despesa de telefone;', 'debitar Despesa de internet e creditar Despesa de telefone.'], gab: 4, com: 'É uma <b>transferência</b> entre contas.', ex: ['A despesa certa ficaria negativa.', 'Os lados estão trocados.', 'O dinheiro sairia duas vezes.', 'Isso só desfaz o pagamento.', ''] },
    { id: 'ja-fgv03', b: 'FGV', tipo: 'ME', s: 'cor', d: 3, k: 'ja-c14', pg: 'cc-cc', q: 'Uma compra de material de R$ 850 à vista foi lançada, nas contas certas, por R$ 580. A correção é:',
      alt: ['débito em Caixa de 270 e crédito em Material de 270;', 'débito em Material de 850 e crédito em Caixa de 850;', 'débito em Material de 270 e crédito em Caixa de 270;', 'débito em Material de 580 e crédito em Caixa de 580;', 'débito em Caixa de 850 e crédito em Material de 850.'], gab: 2, com: 'Faltaram <b>270</b>: 850 menos 580.', ex: ['Isso aumentaria o erro.', 'O total ficaria em 1.430.', '', 'O total ficaria em 1.160.', 'O sentido está trocado.'] },
    { id: 'ja-fgv04', b: 'FGV', tipo: 'ME', s: 'bal', d: 3, k: 'ja-c10', pg: '-cccc', q: 'Na conta Bancos, a loja tinha saldo devedor de R$ 1.200. No dia, houve depósito de R$ 700 e pagamento de R$ 950 por transferência. O saldo final é:',
      alt: ['devedor de 950;', 'devedor de 1.450;', 'credor de 950;', 'devedor de 250;', 'credor de 250.'], gab: 0, com: '1.200 + 700 − 950 = <b>950</b>.', ex: ['', 'O depósito soma, e o pagamento subtrai.', 'Os débitos ainda são maiores.', 'Falta considerar o saldo inicial.', 'Falta considerar o saldo inicial.'] },
    { id: 'ja-fgv05', b: 'FGV', tipo: 'ME', s: 'bal', d: 3, k: 'ja-c11', pg: 'ccc-c', q: 'Entre os erros abaixo, o que faz o balancete não fechar é:',
      alt: ['esquecer de lançar uma venda;', 'lançar duas vezes a mesma compra;', 'debitar Móveis no lugar de Veículos;', 'debitar 400 e creditar 40 na mesma operação;', 'trocar o débito com o crédito.'], gab: 3, com: 'O balancete compara os <b>totais</b> dos dois lados.', ex: ['Os dois lados faltam por igual.', 'Os dois lados sobem por igual.', 'O total do débito não muda.', '', 'Os totais continuam iguais.'] },
    { id: 'ja-fgv06', b: 'FGV', tipo: 'ME', s: 'deb', d: 3, k: 'ja-c2', pg: 'c-ccc', q: 'A loja recebeu em dinheiro R$ 2.000 de um cliente que havia comprado a prazo. O lançamento é:',
      alt: ['débito em Clientes e crédito em Caixa;', 'débito em Caixa e crédito em Clientes;', 'débito em Caixa e crédito em Receita de vendas;', 'débito em Caixa e crédito em Fornecedores;', 'débito em Receita de vendas e crédito em Clientes.'], gab: 1, com: 'Um ativo <b>sobe</b>, e outro <b>desce</b>.', ex: ['Os lados estão trocados.', '', 'A receita foi lançada na venda.', 'Não há relação com fornecedor.', 'A receita não foi cancelada.'] },
    { id: 'ja-fgv07', b: 'FGV', tipo: 'ME', s: 'liv', d: 3, k: 'ja-c6', pg: 'cccc-', q: 'A auditora quer ver todos os movimentos do ano só da conta Fornecedores. O livro que mostra isso já separado por conta é:',
      alt: ['o Diário;', 'o livro de atas;', 'o livro de balancetes;', 'o registro de empregados;', 'o Razão.'], gab: 4, com: 'Cada <b>conta</b> tem a sua página ou ficha.', ex: ['Ele segue a ordem das datas.', 'Ele registra reuniões.', 'Ele mostra os saldos, e não cada movimento.', 'Ele não traz contas.', ''] },
    { id: 'ja-fcc01', b: 'FCC', tipo: 'ME', s: 'deb', d: 2, k: 'ja-c1', pg: 'cc-cc', q: 'Pelo método das partidas dobradas,',
      alt: ['todo débito indica perda.', 'cada fato é registrado em uma só conta.', 'o total dos débitos é igual ao total dos créditos.', 'as receitas são iguais às despesas.', 'o ativo é sempre igual ao passivo.'], gab: 2, com: 'A igualdade vale em <b>cada</b> lançamento e no total.', ex: ['O débito é só um lado do registro.', 'São pelo menos duas.', '', 'Elas podem ser diferentes.', 'Falta o patrimônio líquido.'] },
    { id: 'ja-fcc02', b: 'FCC', tipo: 'ME', s: 'lan', d: 2, k: 'ja-c5', pg: '-cccc', q: 'O lançamento com duas contas debitadas e uma creditada é de',
      alt: ['terceira fórmula.', 'segunda fórmula.', 'primeira fórmula.', 'quarta fórmula.', 'quinta fórmula.'], gab: 0, com: 'A sequência é <b>11, 1V, V1, VV</b>.', ex: ['', 'Tem um débito e vários créditos.', 'Tem um débito e um crédito.', 'Tem vários dos dois lados.', 'Ela não existe.'] },
    { id: 'ja-fcc03', b: 'FCC', tipo: 'ME', s: 'liv', d: 2, k: 'ja-c6', pg: 'ccc-c', q: 'O livro que registra as operações em ordem de data é o',
      alt: ['de Atas.', 'Razão.', 'de Inventário.', 'Diário.', 'de Ponto.'], gab: 3, com: 'As operações entram <b>dia a dia</b>.', ex: ['Ele registra reuniões.', 'Ele organiza por conta.', 'Ele relaciona os estoques.', '', 'Ele registra horários.'] },
    { id: 'ja-fcc04', b: 'FCC', tipo: 'ME', s: 'liv', d: 3, k: 'ja-c8', l: ['v1183'], pg: 'c-ccc', q: 'A escrituração, segundo o Código Civil, deve ser feita',
      alt: ['em qualquer idioma.', 'em ordem cronológica de dia, mês e ano.', 'por ordem de valor.', 'em moeda estrangeira, se houver exportação.', 'por ordem alfabética das contas.'], gab: 1, com: 'Não pode ter <b>rasura</b> nem espaço em branco.', ex: ['O idioma é o nacional.', '', 'A ordem é a das datas.', 'A moeda é a nacional.', 'A ordem é a das datas.'] },
    { id: 'ja-fcc05', b: 'FCC', tipo: 'ME', s: 'bal', d: 2, k: 'ja-c10', pg: 'cccc-', q: 'Uma conta tem débitos de R$ 3.400 e créditos de R$ 1.900. O seu saldo é',
      alt: ['credor de R$ 1.500.', 'devedor de R$ 5.300.', 'devedor de R$ 1.900.', 'devedor de R$ 3.400.', 'devedor de R$ 1.500.'], gab: 4, com: '3.400 − 1.900 = <b>1.500</b>.', ex: ['Os débitos são maiores.', 'A conta é uma subtração.', 'É o total dos créditos.', 'É o total dos débitos.', ''] },
    { id: 'ja-fcc06', b: 'FCC', tipo: 'ME', s: 'deb', d: 3, k: 'ja-c3', pg: 'cc-cc', q: 'O pagamento de uma duplicata a fornecedor, em dinheiro, é registrado com',
      alt: ['débito em Caixa e crédito em Duplicatas a pagar.', 'débito em Duplicatas a receber e crédito em Caixa.', 'débito em Duplicatas a pagar e crédito em Caixa.', 'débito em Estoques e crédito em Caixa.', 'débito em Despesas e crédito em Caixa.'], gab: 2, com: 'O passivo <b>diminui</b> com débito.', ex: ['Os lados estão trocados.', 'A dívida é a pagar.', '', 'O estoque entrou na compra.', 'O pagamento da dívida não é despesa.'] },
    { id: 'ja-fcc07', b: 'FCC', tipo: 'ME', s: 'cor', d: 3, k: 'ja-c12', pg: '-cccc', q: 'Uma venda foi lançada duas vezes. Para anular a segunda, usa-se',
      alt: ['o estorno.', 'a complementação.', 'a rasura do livro.', 'a transferência.', 'o balancete.'], gab: 0, com: 'O lançamento é o <b>inverso</b> do repetido.', ex: ['', 'Ela corrige o valor.', 'A rasura é proibida.', 'Ela corrige a conta.', 'Ele não corrige lançamentos.'] },
    { id: 'ja-fcc08', b: 'FCC', tipo: 'ME', s: 'liv', d: 1, k: 'ja-c7', l: ['v1179'], pg: 'ccc-c', q: 'Está dispensado, pelo Código Civil, de seguir o sistema de contabilidade',
      alt: ['a empresa que só vende à vista.', 'a sociedade anônima.', 'a empresa com prejuízo.', 'o pequeno empresário.', 'a empresa com um só sócio.'], gab: 3, com: 'A regra geral é a <b>obrigação</b>.', ex: ['A forma de venda não dispensa.', 'Ela é obrigada.', 'O resultado não dispensa.', '', 'O número de sócios não dispensa.'] }
  ]
});
})();
