/* Central de Estudos — Contabilidade Geral › Consolidação e combinação de negócios. Conteúdo autoral; ids FIXOS. */
(() => {
const S = 'https://www.planalto.gov.br/ccivil_03/leis/l6404compilada.htm';
centralAdd({
  id: 'cg-consolidacao', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Lei 6.404/1976, arts. 249 e 250, conferidos no Planalto; CPC 36 e CPC 15 (NBC TG 36 e 15), em resumo nosso; exemplos e questões próprios',
  resumo: [
    { t: '🏢 Um grupo, um só balanço', ini: 'consolidar é mostrar a controladora e as controladas como se fossem uma empresa só.', h: `
      <p><b>Há controle quando os três aparecem juntos:</b></p>
      <ul><li><b>poder</b> de dirigir as atividades que importam;</li><li>direito a <b>retornos</b> que variam;</li><li>capacidade de <b>usar o poder</b> para mudar esses retornos.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Regra</th><th>Quem consolida</th></tr></thead><tbody>
      <tr><td><b>Lei 6.404</b></td><td>Companhia <b>aberta</b> com mais de <b>30%</b> do patrimônio líquido em contro&shy;ladas</td></tr>
      <tr><td><b>CPC 36</b></td><td>Em regra, <b>toda</b> contro&shy;ladora</td></tr></tbody></table></div>
      <p><b>Coligada não se consolida.</b> Ela aparece em uma linha só, pela <b>equivalência</b>.</p>
      <p><b>Exceção do CPC:</b> a <b>entidade de investimento</b>, em regra, mede as controladas a <b>valor justo</b>.</p>` },
    { t: '✂️ O que se elimina', ini: 'some tudo, linha por linha. Depois corte o que é só entre as empresas do grupo.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Elimina</th><th>Por quê</th></tr></thead><tbody>
      <tr><td><b>Investi&shy;mento</b> na contro&shy;lada</td><td>Os bens dela já foram somados</td></tr>
      <tr><td><b>Saldos</b> a pagar e a receber</td><td>O grupo não deve a si mesmo</td></tr>
      <tr><td><b>Vendas</b> internas</td><td>Não houve venda para fora</td></tr>
      <tr><td><b>Lucro</b> que está no estoque</td><td>Ainda não se <b>realizou</b></td></tr></tbody></table></div>
      <p><b>Exemplo:</b> a controladora vendeu por 30.000 o que custou 20.000. A controlada <b>ainda tem</b> metade em estoque.</p>
      <ul><li>Venda interna eliminada: <b>30.000</b>.</li><li>Lucro no estoque: metade de 10.000 = <b>5.000</b>.</li></ul>
      <p><b>Tudo já foi vendido para fora?</b> Não há lucro a tirar do estoque, mas a venda interna <b>continua</b> eliminada.</p>` },
    { t: '👥 Os sócios de fora', ini: 'se a controladora tem 80%, os outros 20% são dos não controladores.', h: `
      <p><b>Soma-se 100%</b> dos ativos e passivos da controlada, e não só 80%. A parte dos outros sócios é mostrada <b>à parte</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Onde</th><th>O que aparece</th></tr></thead><tbody>
      <tr><td><b>Balanço</b></td><td>Parte deles no <b>patrimônio líquido</b></td></tr>
      <tr><td><b>Resultado</b></td><td>Parte deles no <b>lucro</b></td></tr></tbody></table></div>
      <p><b>Exemplo:</b> participação de 70% e patrimônio líquido da controlada de 200.000. Não controladores: 30% = <b>60.000</b>.</p>
      <p><b>Não é dívida.</b> Fica dentro do <b>patrimônio líquido</b> do grupo.</p>
      <p><b>Comprou mais ações e já mandava?</b> É negócio entre sócios: muda o <b>patrimônio líquido</b>, sem ganho no resultado.</p>` },
    { t: '🤝 Comprar um negócio', ini: 'quando uma empresa passa a controlar um negócio, vale o método de aquisição.', h: `
      <p><b>Quatro passos:</b></p>
      <ol><li>Dizer quem é o <b>adquirente</b>.</li><li>Fixar a <b>data</b> da aquisição.</li><li>Medir ativos e passivos a <b>valor justo</b>, e a parte dos <b>não controladores</b>.</li><li>Achar o <b>ágio</b> ou o ganho da compra vantajosa.</li></ol>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Item</th><th>Tratamento</th></tr></thead><tbody>
      <tr><td><b>Marca</b> que a comprada criou</td><td>Vira <b>ativo</b> na compra</td></tr>
      <tr><td><b>Advogado</b> e consultor</td><td><b>Despesa</b></td></tr></tbody></table></div>
      <p><b>A data é a do controle</b>, que pode não ser a do pagamento.</p>
      <p><b>Ajustes nos valores:</b> até <b>1 ano</b>, se surgir informação nova sobre fatos que já existiam na data.</p>
      <p><b>Fora da regra:</b> negócios entre empresas do <b>mesmo controle</b>.</p>` },
    { t: '🧮 Ágio ou compra vantajosa', ini: 'compare o que foi pago com o que foi recebido a valor justo.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Conta</th><th>Valor</th></tr></thead><tbody>
      <tr><td><b>Pago</b> por 75%</td><td>400.000</td></tr>
      <tr><td>+ Parte dos <b>não contro&shy;ladores</b></td><td>100.000</td></tr>
      <tr><td>− Ativos <b>líquidos</b> a valor justo</td><td>− 400.000</td></tr>
      <tr><td>= <b>Ágio</b></td><td><b>100.000</b></td></tr></tbody></table></div>
      <p><b>Ativos líquidos:</b> ativos menos passivos.</p>
      <p><b>Parte dos não controladores:</b> pode ser pelo <b>valor justo</b> dela ou pela <b>proporção</b> nos ativos líquidos. No exemplo, 25% de 400.000.</p>
      <p><b>Resultado positivo:</b> ágio, no <b>ativo</b>.</p>
      <p><b>Resultado negativo:</b> compra vantajosa. Primeiro, <b>revise</b> as contas. Se confirmar, é <b>ganho</b> no resultado.</p>` }
  ],
  bizus: ['Poder, retorno e a ligação entre os dois.', 'O grupo não vende nem deve para si mesmo.', 'Soma 100% e destaca a parte dos outros.', 'Advogado da compra é despesa.', 'Pago, mais não controladores, menos valor justo.'],
  jogos: [
    { id: 'jr-j1', tipo: 'liga', t: 'Consolida ou não?', op: ['Consolida', 'Uma linha só'], itens: [
      { q: 'Coligada', r: 1, e: 'Usa a equivalência.' }, { q: 'Controlada', r: 0, e: 'Soma linha por linha.' }] },
    { id: 'jr-j2', tipo: 'liga', t: 'Elimina na consolidação?', op: ['Elimina', 'Mantém'], itens: [
      { q: 'Venda da controlada para um cliente de fora', r: 1, e: 'É venda do grupo.' }, { q: 'Empréstimo da controladora para a controlada', r: 0, e: 'O grupo não deve a si mesmo.' }] },
    { id: 'jr-j3', tipo: 'liga', t: 'Onde fica a parte dos não controladores?', op: ['Patrimônio líquido', 'Passivo'], itens: [
      { q: 'No balanço consolidado', r: 0, e: 'Eles são sócios, e não credores.' }, { q: 'Empréstimo bancário do grupo', r: 1, e: 'É dívida com alguém de fora.' }] },
    { id: 'jr-j4', tipo: 'liga', t: 'Na compra de um negócio', op: ['Ativo', 'Despesa'], itens: [
      { q: 'Honorários do consultor da compra', r: 1, e: 'Não fazem parte do preço.' }, { q: 'Marca criada pela empresa comprada', r: 0, e: 'Para quem compra, tem valor justo.' }] },
    { id: 'jr-j5', tipo: 'liga', t: 'O que surge?', op: ['Ágio', 'Compra vantajosa'], itens: [
      { q: 'Pagou menos que o valor justo', r: 1, e: 'O ganho vai para o resultado.' }, { q: 'Pagou mais que o valor justo', r: 0, e: 'Fica no ativo.' }] }
  ],
  fonte: {
    r249: { r: 'Lei 6.404/1976, art. 249', u: S, t: 'A companhia <b>aberta</b> que tiver mais de <b>30%</b> (trinta por cento) do valor do seu <b>patrimônio líquido</b> representado por investimentos em sociedades <b>controladas</b> deverá elaborar e divulgar, juntamente com suas demonstrações financeiras, <b>demonstrações consolidadas</b> nos termos do artigo 250.' },
    r250: { r: 'Lei 6.404/1976, art. 250, caput, I a III e § 1º', u: S, t: 'Das demonstrações financeiras consolidadas serão <b>excluídas</b>: I - as <b>participações</b> de uma sociedade em outra; II - os <b>saldos</b> de quaisquer contas entre as sociedades; III – as parcelas dos <b>resultados</b> do exercício, dos lucros ou prejuízos acumulados e do custo de estoques ou do ativo não circulante que corresponderem a resultados, <b>ainda não realizados</b>, de negócios entre as sociedades. § 1º A participação dos acionistas <b>não controladores</b> no patrimônio líquido e no lucro do exercício será <b>destacada</b>, respectivamente, no balanço patrimonial e na demonstração do resultado do exercício.' }
  },
  lei: [['r249'], ['r250'], ['r250'], [], []],
  subs: [['qua', 'Quando consolidar'], ['eli', 'O que se elimina'], ['nao', 'Não controladores'], ['com', 'Compra de um negócio'], ['agi', 'Ágio e compra vantajosa']],
  tec: [],
  cards: [
    { id: 'jr-c1', f: 'Três elementos do controle?', v: '<b>Poder</b>, <b>retornos</b> variáveis e ligação entre eles' },
    { id: 'jr-c2', f: 'Quem consolida, pela Lei 6.404?', v: 'Aberta com mais de <b>30%</b> do PL em controladas' },
    { id: 'jr-c3', f: 'Coligada entra na consolidação?', v: '<b>Não</b><br>Usa a equivalência' },
    { id: 'jr-c4', f: 'O que se elimina?', v: 'Participações, <b>saldos</b>, vendas internas e lucro não realizado' },
    { id: 'jr-c5', f: 'Quanto lucro interno se elimina do estoque?', v: 'Só o do que <b>ainda não</b> foi vendido para fora' },
    { id: 'jr-c6', f: 'Controlada de 80%: soma quanto?', v: '<b>100%</b><br>E destaca os 20%' },
    { id: 'jr-c7', f: 'Onde ficam os não controladores?', v: 'No <b>patrimônio líquido</b>, à parte' },
    { id: 'jr-c8', f: 'Compra de mais ações, já com controle?', v: 'Muda o <b>patrimônio líquido</b>, sem ganho' },
    { id: 'jr-c9', f: 'Quatro passos do método de aquisição?', v: 'Adquirente, <b>data</b>, medir itens, <b>ágio</b>' },
    { id: 'jr-c10', f: 'Custos com advogado e consultor na compra?', v: '<b>Despesa</b>' },
    { id: 'jr-c11', f: 'Marca criada pela empresa comprada?', v: 'Vira <b>ativo</b> para quem compra o negócio' },
    { id: 'jr-c12', f: 'Prazo para ajustar os valores da compra?', v: 'Até <b>1 ano</b>' },
    { id: 'jr-c13', f: 'Como achar o ágio?', v: 'Pago + não controladores − ativos líquidos a <b>valor justo</b>' },
    { id: 'jr-c14', f: 'Compra vantajosa?', v: '<b>Revisa</b> e leva o ganho ao resultado' },
    { id: 'jr-c15', f: 'Como medir os não controladores na compra?', v: '<b>Valor justo</b> ou <b>proporção</b> nos ativos líquidos' }
  ],
  questoes: [
    { id: 'jr-ce01', b: 'Cebraspe', tipo: 'CE', s: 'qua', d: 3, k: 'jr-c2', l: ['r249'], q: 'Pela Lei 6.404, a companhia aberta deve consolidar se mais de 30% do seu patrimônio líquido estiver em investimentos em controladas.', gab: 'C', com: 'A base é o <b>patrimônio líquido</b> da própria companhia.' },
    { id: 'jr-ce02', b: 'Cebraspe', tipo: 'CE', s: 'qua', d: 3, k: 'jr-c3', pg: 'i', q: 'As coligadas são somadas linha por linha nas demonstrações consolidadas.', gab: 'E', x: ['são somadas linha por linha', 'não são somadas linha por linha'], com: '<b>O correto seria:</b> elas aparecem em uma linha, pela <b>equivalência</b>.' },
    { id: 'jr-ce03', b: 'Cebraspe', tipo: 'CE', s: 'eli', d: 2, k: 'jr-c4', l: ['r250'], q: 'Os saldos a pagar e a receber entre empresas do mesmo grupo são eliminados na consolidação.', gab: 'C', com: 'O grupo não pode <b>dever a si mesmo</b>.' },
    { id: 'jr-ce04', b: 'Cebraspe', tipo: 'CE', s: 'eli', d: 3, k: 'jr-c5', l: ['r250'], pg: 'x', q: 'Se a controlada já revendeu a clientes de fora tudo o que comprou da controladora, ainda há lucro não realizado a tirar do estoque consolidado.', gab: 'E', x: ['ainda há lucro', 'não há lucro'], com: '<b>O correto seria:</b> o lucro se <b>realizou</b> na venda para fora.' },
    { id: 'jr-ce05', b: 'Cebraspe', tipo: 'CE', s: 'nao', d: 3, k: 'jr-c6', pg: 't', q: 'Com participação de 70% na controlada, a controladora soma ao balanço consolidado apenas 70% dos ativos dela.', gab: 'E', x: ['apenas 70%', '100%'], com: '<b>O correto seria:</b> a parte dos outros sócios é destacada no <b>patrimônio líquido</b>.' },
    { id: 'jr-ce06', b: 'Cebraspe', tipo: 'CE', s: 'nao', d: 3, k: 'jr-c8', q: 'A compra de mais ações de uma empresa que já era controlada não gera ganho no resultado consolidado.', gab: 'C', com: 'É negócio <b>entre sócios</b>.' },
    { id: 'jr-ce07', b: 'Cebraspe', tipo: 'CE', s: 'com', d: 3, k: 'jr-c11', q: 'A marca criada pela empresa comprada pode ser registrada como ativo por quem adquire o negócio.', gab: 'C', com: 'Na compra, ela tem <b>valor justo</b>, mesmo sem constar no balanço da vendida.' },
    { id: 'jr-ce08', b: 'Cebraspe', tipo: 'CE', s: 'com', d: 3, k: 'jr-c10', pg: 'c', q: 'Os honorários de advogados pagos para concluir a compra de um negócio aumentam o ágio.', gab: 'E', x: ['aumentam o ágio', 'são despesa do período'], com: '<b>O correto seria:</b> eles não fazem parte do que se pagou <b>pelo negócio</b>.' },
    { id: 'jr-ce09', b: 'Cebraspe', tipo: 'CE', s: 'agi', d: 3, k: 'jr-c15', q: 'Na compra de um negócio, a parte dos não controladores pode ser medida pelo valor justo ou pela proporção nos ativos líquidos identificáveis.', gab: 'C', com: 'A <b>escolha</b> muda o valor do ágio.' },
    { id: 'jr-fgv01', b: 'FGV', tipo: 'ME', s: 'eli', d: 3, k: 'jr-c4', l: ['r250'], pg: 'c-ccc', q: 'Uma controladora tem ativo de R$ 900.000, que inclui R$ 200.000 de investimento na controlada e R$ 50.000 a receber dela. A controlada, de que ela tem 100%, tem ativo de R$ 300.000. Sem ágio nem lucro não realizado, o ativo consolidado é de:',
      alt: ['R$ 900.000;', 'R$ 950.000;', 'R$ 1.000.000;', 'R$ 1.150.000;', 'R$ 1.200.000.'], gab: 1, com: '900.000 + 300.000 − 200.000 − <b>50.000</b>.', ex: ['Ignora o ativo da controlada.', '', 'Esquece o valor a receber.', 'Esquece o investimento.', 'Não elimina nada.'] },
    { id: 'jr-fgv02', b: 'FGV', tipo: 'ME', s: 'eli', d: 3, k: 'jr-c4', l: ['r250'], pg: 'cc-cc', q: 'Uma controladora vendeu à controlada, por R$ 80.000, mercadorias que custaram R$ 50.000. A controlada revendeu tudo a clientes de fora por R$ 100.000. Sem outras operações, a receita de vendas consolidada é de:',
      alt: ['R$ 50.000;', 'R$ 80.000;', 'R$ 100.000;', 'R$ 130.000;', 'R$ 180.000.'], gab: 2, com: 'Só a venda para <b>fora</b> conta.', ex: ['É o lucro bruto do grupo.', 'É a venda interna, que é eliminada.', '', 'Soma as duas vendas e tira o custo.', 'Não elimina a venda interna.'] },
    { id: 'jr-fgv03', b: 'FGV', tipo: 'ME', s: 'eli', d: 3, k: 'jr-c5', l: ['r250'], pg: '-cccc', q: 'Uma controladora vendeu à controlada, por R$ 60.000, mercadorias que custaram R$ 40.000. No fim do ano, 25% delas ainda estavam no estoque da controlada. O lucro não realizado a eliminar é de:',
      alt: ['R$ 5.000;', 'R$ 10.000;', 'R$ 15.000;', 'R$ 20.000;', 'R$ 60.000.'], gab: 0, com: '<b>25%</b> do lucro de 20.000.', ex: ['', 'É o custo do que ficou no estoque.', 'É o lucro do que já foi vendido.', 'É o lucro total da venda interna.', 'É a venda interna inteira.'] },
    { id: 'jr-fgv04', b: 'FGV', tipo: 'ME', s: 'nao', d: 3, k: 'jr-c7', l: ['r250'], pg: 'c-ccc', q: 'Uma companhia tem 80% de uma controlada, cujo patrimônio líquido é de R$ 500.000. No balanço consolidado, sem ágio nem mais-valia, a participação dos não controladores será de:',
      alt: ['R$ 100.000, no passivo;', 'R$ 100.000, no patrimônio líquido;', 'R$ 400.000, no patrimônio líquido;', 'R$ 400.000, no passivo;', 'R$ 500.000, no patrimônio líquido.'], gab: 1, com: '<b>20%</b> de 500.000, no patrimônio líquido.', ex: ['O valor confere, mas eles são sócios.', '', 'É a parte da controladora.', 'É a parte da controladora, e o grupo está errado.', 'É o patrimônio inteiro da controlada.'] },
    { id: 'jr-fgv05', b: 'FGV', tipo: 'ME', s: 'agi', d: 3, k: 'jr-c13', pg: '-cccc', q: 'Uma empresa pagou R$ 700.000 por 80% de um negócio com ativos identificáveis de R$ 1.200.000 e passivos de R$ 400.000, a valor justo. Os não controladores foram medidos pela proporção nos ativos líquidos. O ágio é de:',
      alt: ['R$ 60.000;', 'R$ 160.000;', 'R$ 300.000;', 'R$ 460.000;', 'R$ 540.000.'], gab: 0, com: '700.000 + 160.000 − <b>800.000</b>.', ex: ['', 'É a parte dos não controladores.', 'Só tira os passivos do preço.', 'Tira os passivos, e não os ativos líquidos.', 'Tira os não controladores do preço.'] },
    { id: 'jr-fgv06', b: 'FGV', tipo: 'ME', s: 'agi', d: 3, k: 'jr-c14', pg: 'ccc-c', q: 'Na compra de um negócio, a soma do preço pago com a parte dos não controladores ficou menor que o valor justo dos ativos líquidos. Antes de reconhecer o ganho, o adquirente deve:',
      alt: ['registrar um ágio negativo no ativo;', 'pedir autorização ao vendedor;', 'dividir o ganho em cinco anos;', 'revisar se identificou e mediu tudo corretamente;', 'reduzir todos os ativos até zerar a diferença.'], gab: 3, com: 'Compra barata assim é <b>rara</b>, e pode ser erro de conta.', ex: ['A norma não prevê isso.', 'A norma não exige isso.', 'O ganho é reconhecido na data da aquisição.', '', 'A norma não prevê isso.'] },
    { id: 'jr-fgv07', b: 'FGV', tipo: 'ME', s: 'com', d: 3, k: 'jr-c10', pg: 'c-ccc', q: 'Uma indústria comprou o controle de uma rival por R$ 2.000.000 e pagou R$ 90.000 a consultores que a ajudaram na compra. Os R$ 90.000 devem ser:',
      alt: ['somados ao ágio;', 'lançados como despesa;', 'somados ao valor dos ativos da rival;', 'lançados em reserva de capital;', 'descontados da parte dos não controladores.'], gab: 1, com: 'São serviços <b>já recebidos</b>, separados do preço do negócio.', ex: ['O ágio não inclui esses gastos.', '', 'Os ativos são medidos a valor justo.', 'Reserva não recebe esse gasto.', 'Ela tem medida própria.'] },
    { id: 'jr-fcc01', b: 'FCC', tipo: 'ME', s: 'eli', d: 2, k: 'jr-c4', l: ['r250'], pg: 'cccc-', q: 'Nas demonstrações consolidadas, devem ser excluídas',
      alt: ['as vendas da controlada a clientes de fora.', 'as dívidas da controlada com bancos.', 'as contas de caixa da controlada.', 'as despesas com salários da controlada.', 'as participações de uma sociedade do grupo em outra.'], gab: 4, com: 'Fica só o que envolve <b>terceiros</b>.', ex: ['São vendas do grupo.', 'São dívidas do grupo.', 'São do grupo.', 'São despesas do grupo.', ''] },
    { id: 'jr-fcc02', b: 'FCC', tipo: 'ME', s: 'nao', d: 2, k: 'jr-c7', l: ['r250'], pg: 'cc-cc', q: 'A participação dos não controladores aparece no balanço consolidado',
      alt: ['no passivo não circulante.', 'no passivo circulante.', 'no patrimônio líquido, em destaque.', 'no ativo não circulante.', 'só em nota explicativa.'], gab: 2, com: 'Eles são <b>sócios</b> da controlada.', ex: ['Não é dívida.', 'Não é dívida.', '', 'Não é bem nem direito do grupo.', 'A lei manda destacar no balanço.'] },
    { id: 'jr-fcc03', b: 'FCC', tipo: 'ME', s: 'qua', d: 3, k: 'jr-c1', pg: '-cccc', q: 'Um dos elementos necessários para haver controle, segundo o CPC 36, é',
      alt: ['o poder de dirigir as atividades relevantes da investida.', 'ter comprado as ações na bolsa.', 'vender a maior parte da sua produção à investida.', 'receber juros fixos da investida.', 'ter a mesma sede da investida.'], gab: 0, com: 'Junta-se a ele o direito a <b>retornos</b> variáveis.', ex: ['', 'A forma da compra não importa.', 'É relação comercial.', 'Isso é típico de credor.', 'A sede não importa.'] },
    { id: 'jr-fcc04', b: 'FCC', tipo: 'ME', s: 'com', d: 3, k: 'jr-c9', pg: 'ccc-c', q: 'A combinação de negócios é contabilizada pelo método',
      alt: ['do custo histórico.', 'da soma simples dos balanços.', 'da equivalência patrimonial.', 'de aquisição.', 'do valor de liquidação.'], gab: 3, com: 'Começa por dizer <b>quem comprou</b>.', ex: ['Não é o método da norma.', 'Os itens são medidos a valor justo.', 'Vale para coligadas.', '', 'Não é o método da norma.'] },
    { id: 'jr-fcc05', b: 'FCC', tipo: 'ME', s: 'com', d: 3, k: 'jr-c12', pg: 'c-ccc', q: 'Os valores provisórios da combinação de negócios podem ser ajustados pelo prazo máximo de',
      alt: ['três meses.', 'um ano.', 'dois anos.', 'cinco anos.', 'dez anos.'], gab: 1, com: 'O ajuste usa informação sobre fatos que <b>já existiam</b> na data.', ex: ['O prazo é maior.', '', 'O prazo é menor.', 'O prazo é menor.', 'O prazo é menor.'] },
    { id: 'jr-fcc06', b: 'FCC', tipo: 'ME', s: 'com', d: 3, k: 'jr-c9', pg: 'cccc-', q: 'Na data da aquisição, os ativos identificáveis e os passivos assumidos do negócio comprado são, em regra, medidos',
      alt: ['pelo valor usado no imposto de renda.', 'pelo valor contábil no balanço da vendida.', 'pelo custo original de cada bem.', 'pelo valor segurado.', 'pelo valor justo.'], gab: 4, com: 'O balanço da vendida <b>não</b> manda no comprador.', ex: ['Não é a base da norma.', 'Ele pode estar defasado.', 'A medida é a da data da compra.', 'Não é a base da norma.', ''] },
    { id: 'jr-fcc07', b: 'FCC', tipo: 'ME', s: 'agi', d: 3, k: 'jr-c14', pg: 'cc-cc', q: 'O ganho em compra vantajosa, depois de confirmado, é reconhecido',
      alt: ['no passivo, como receita futura.', 'em reserva de capital.', 'no resultado do período.', 'no ativo, como ágio.', 'em conta da empresa vendida.'], gab: 2, com: 'Quem fica com ele é o <b>adquirente</b>.', ex: ['O ganho é imediato.', 'Não veio de sócios.', '', 'O ágio é o caso contrário.', 'O registro é do adquirente.'] },
    { id: 'jr-fcc08', b: 'FCC', tipo: 'ME', s: 'agi', d: 1, k: 'jr-c13', pg: '-cccc', q: 'O ágio por rentabilidade futura surge quando o comprador',
      alt: ['paga mais que o valor justo dos ativos líquidos.', 'paga menos que o valor justo dos ativos líquidos.', 'paga em prestações.', 'paga exatamente o valor justo dos ativos líquidos.', 'recebe dividendos da empresa comprada.'], gab: 0, com: 'É o preço da <b>expectativa</b> de lucros.', ex: ['', 'É compra vantajosa.', 'A forma de pagar não define o ágio.', 'Não há diferença.', 'Não tem relação com o ágio.'] }
  ]
});
})();
