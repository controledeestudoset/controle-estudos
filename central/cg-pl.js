/* Central de Estudos — Contabilidade Geral › Patrimônio líquido, reservas e dividendos. Conteúdo autoral; ids FIXOS. */
(() => {
const S = 'https://www.planalto.gov.br/ccivil_03/leis/l6404compilada.htm';
centralAdd({
  id: 'cg-pl', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Lei 6.404/1976, arts. 182 e 193 a 202, conferidos no Planalto; exemplos e questões próprios',
  resumo: [
    { t: '🏛️ De onde veio o dinheiro', ini: 'as reservas têm duas origens: os sócios ou o lucro.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Reserva de capital</th><th>Reserva de lucros</th></tr></thead><tbody>
      <tr><td><b>Origem</b></td><td>Paga&shy;mento de <b>inves&shy;tidores</b></td><td><b>Lucro</b> da empresa</td></tr>
      <tr><td><b>Passou pelo resultado?</b></td><td><b>Não</b></td><td><b>Sim</b></td></tr></tbody></table></div>
      <p><b>São reservas de capital:</b></p>
      <ul><li><b>ágio</b> na emissão de ações: o que se pagou <b>acima</b> do valor nominal;</li><li>venda de <b>partes beneficiárias</b>;</li><li>venda de <b>bônus de subscrição</b>.</li></ul>
      <p><b>Exemplo:</b> a ação de R$ 1 foi vendida por R$ 3. Vai R$ 1 para o <b>capital</b> e R$ 2 para a <b>reserva de capital</b>.</p>` },
    { t: '⚖️ Reserva legal', ini: 'é a única reserva de lucros que a lei obriga a formar.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Número</th><th>Para quê</th></tr></thead><tbody>
      <tr><td><b>5%</b> do lucro líquido</td><td>Vai para a reserva, <b>antes</b> de tudo</td></tr>
      <tr><td><b>20%</b> do capital</td><td><b>Limite</b> obrigatório</td></tr>
      <tr><td><b>30%</b> do capital</td><td>Limite <b>opcional</b>: soma com as reservas de capital</td></tr></tbody></table></div>
      <p><b>Exemplo:</b> capital de 100.000, reserva legal já em 19.000 e lucro de 40.000. Seriam 2.000, mas o limite é 20.000. Entram só <b>1.000</b>.</p>
      <p><b>Para que serve:</b> só para cobrir <b>prejuízo</b> ou aumentar o <b>capital</b>. <b>Nunca</b> paga dividendo.</p>` },
    { t: '🗃️ As outras reservas de lucros', ini: 'cada uma tem um motivo. Todas saem do lucro.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Reserva</th><th>Motivo</th></tr></thead><tbody>
      <tr><td><b>Estatu&shy;tária</b></td><td>O <b>estatuto</b> diz a finalidade, o critério e o limite</td></tr>
      <tr><td><b>Contin&shy;gências</b></td><td>Perda <b>futura</b> provável, de valor estimável</td></tr>
      <tr><td><b>Incentivos fiscais</b></td><td>Doação ou subvenção do <b>governo</b> para investir</td></tr>
      <tr><td><b>Retenção</b> de lucros</td><td>Investir, com <b>orçamento</b> aprovado</td></tr>
      <tr><td><b>Lucros a realizar</b></td><td>O lucro ainda <b>não virou dinheiro</b></td></tr></tbody></table></div>
      <p><b>Quem não pode prejudicar o dividendo obrigatório:</b> a <b>estatutária</b> e a <b>retenção</b>.</p>
      <p><b>Lucros a realizar:</b> só servem para pagar o <b>dividendo obrigatório</b> depois.</p>` },
    { t: '💸 Dividendo obrigatório', ini: 'todo ano, uma parte do lucro é dos sócios. Quem define é o estatuto.', h: `
      <p><b>E se o estatuto não disser nada?</b> Vale <b>metade</b> do lucro ajustado.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Lucro ajustado</th><th>Exemplo</th></tr></thead><tbody>
      <tr><td>Lucro líquido</td><td>100.000</td></tr>
      <tr><td>− Reserva <b>legal</b></td><td>− 5.000</td></tr>
      <tr><td>− Reserva de <b>contin&shy;gências</b></td><td>− 15.000</td></tr>
      <tr><td>= <b>Base</b></td><td>80.000</td></tr>
      <tr><td>Dividendo: <b>50%</b></td><td><b>40.000</b></td></tr></tbody></table></div>
      <p><b>Reverteu contingência antiga?</b> O valor é <b>somado</b> à base.</p>
      <p><b>25%:</b> é o mínimo se o estatuto era <b>omisso</b> e a assembleia resolve criar a regra.</p>
      <p><b>Lucro sem destino</b> deve ser <b>distribuído</b> como dividendo.</p>` },
    { t: '🚧 Limites e usos', ini: 'a lei não deixa guardar lucro sem fim nem usar a reserva para qualquer coisa.', h: `
      <p><b>Teto geral:</b> as reservas de lucros não podem passar do <b>capital social</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Entram na conta</th><th>Ficam fora</th></tr></thead><tbody>
      <tr><td><b>Legal</b></td><td><b>Contin&shy;gências</b></td></tr>
      <tr><td><b>Estatu&shy;tária</b></td><td><b>Incentivos</b> fiscais</td></tr>
      <tr><td><b>Retenção</b></td><td><b>Lucros a realizar</b></td></tr></tbody></table></div>
      <p><b>Passou do teto?</b> O excesso vai para o <b>capital</b> ou para <b>dividendos</b>.</p>
      <p><b>A reserva de capital só pode:</b></p>
      <ul><li>cobrir prejuízo que <b>passou</b> dos lucros e das reservas de lucros;</li><li>virar <b>capital</b>;</li><li>comprar, resgatar ou reembolsar <b>ações</b>;</li><li>resgatar <b>partes beneficiárias</b>;</li><li>pagar dividendo de ação <b>preferencial</b> que tenha essa vantagem.</li></ul>` }
  ],
  bizus: ['Veio de investidor: capital. Veio do lucro: lucros.', 'Legal: 5% do lucro, até 20% do capital.', 'Contingência é perda futura; lucro a realizar é dinheiro futuro.', 'Estatuto calado: metade do lucro ajustado.', 'Fora do teto: contingências, incentivos e a realizar.'],
  jogos: [
    { id: 'jp-j1', tipo: 'liga', t: 'Qual reserva?', op: ['De capital', 'De lucros'], itens: [
      { q: 'Reserva legal', r: 1, e: 'Sai do lucro líquido.' }, { q: 'Ágio na emissão de ações', r: 0, e: 'Foi pago por investidores.' }] },
    { id: 'jp-j2', tipo: 'liga', t: 'A reserva legal pode ser usada?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Para pagar dividendos', r: 1, e: 'A lei só permite dois usos.' }, { q: 'Para cobrir prejuízo', r: 0, e: 'É um dos dois usos.' }] },
    { id: 'jp-j3', tipo: 'liga', t: 'Qual reserva de lucros?', op: ['Contingências', 'Lucros a realizar', 'Retenção'], itens: [
      { q: 'Lucro que ainda não virou dinheiro', r: 1, e: 'Fica para o dividendo futuro.' }, { q: 'Perda futura provável', r: 0, e: 'Protege o lucro de outro ano.' }, { q: 'Investimento previsto em orçamento', r: 2, e: 'A assembleia aprova o orçamento.' }] },
    { id: 'jp-j4', tipo: 'liga', t: 'Na base do dividendo, soma ou subtrai?', op: ['Soma', 'Subtrai'], itens: [
      { q: 'Reserva legal formada no ano', r: 1, e: 'Sai antes do dividendo.' }, { q: 'Reversão de contingência antiga', r: 0, e: 'O lucro volta para a conta.' }] },
    { id: 'jp-j5', tipo: 'liga', t: 'Entra no teto do capital social?', op: ['Entra', 'Fica fora'], itens: [
      { q: 'Reserva de incentivos fiscais', r: 1, e: 'É uma das três exceções.' }, { q: 'Reserva estatutária', r: 0, e: 'Conta para o limite.' }] }
  ],
  fonte: {
    p182: { r: 'Lei 6.404/1976, art. 182, §§ 1º e 4º', u: S, t: '§ 1º Serão classificadas como <b>reservas de capital</b> as contas que registrarem: a) a contribuição do subscritor de ações que <b>ultrapassar o valor nominal</b> […]; b) o produto da alienação de <b>partes beneficiárias</b> e <b>bônus de subscrição</b>; […] § 4º Serão classificados como <b>reservas de lucros</b> as contas constituídas pela <b>apropriação de lucros</b> da companhia.' },
    p193: { r: 'Lei 6.404/1976, art. 193', u: S, t: 'Do lucro líquido do exercício, <b>5%</b> (cinco por cento) serão aplicados, <b>antes de qualquer outra destinação</b>, na constituição da reserva legal, que não excederá de <b>20%</b> (vinte por cento) do capital social. § 1º A companhia <b>poderá deixar</b> de constituir a reserva legal no exercício em que o saldo dessa reserva, acrescido do montante das reservas de capital […], exceder de <b>30%</b> (trinta por cento) do capital social. § 2º A reserva legal tem por fim assegurar a integridade do capital social e <b>somente</b> poderá ser utilizada para <b>compensar prejuízos ou aumentar o capital</b>.' },
    p195: { r: 'Lei 6.404/1976, arts. 195-A, 196 e 197', u: S, t: 'Artigo 195-A. A assembleia geral poderá […] destinar para a reserva de <b>incentivos fiscais</b> a parcela do lucro líquido decorrente de doações ou subvenções governamentais para investimentos […]. Artigo 196. A assembléia-geral poderá […] deliberar <b>reter</b> parcela do lucro líquido do exercício prevista em <b>orçamento de capital</b> por ela previamente aprovado. Artigo 197. No exercício em que o montante do dividendo obrigatório […] <b>ultrapassar a parcela realizada</b> do lucro líquido do exercício, a assembléia-geral poderá […] destinar o excesso à constituição de reserva de <b>lucros a realizar</b>. […] § 2º A reserva de lucros a realizar <b>somente</b> poderá ser utilizada para pagamento do <b>dividendo obrigatório</b> […]' },
    p199: { r: 'Lei 6.404/1976, arts. 198 e 199', u: S, t: 'Artigo 198. A destinação dos lucros para constituição das reservas de que trata o artigo 194 e a retenção nos termos do artigo 196 não poderão ser aprovadas, em cada exercício, <b>em prejuízo da distribuição do dividendo obrigatório</b> (artigo 202). Artigo 199. O saldo das reservas de lucros, <b>exceto</b> as para <b>contingências</b>, de <b>incentivos fiscais</b> e de <b>lucros a realizar</b>, não poderá ultrapassar o <b>capital social</b>. Atingindo esse limite, a assembléia deliberará sobre aplicação do excesso na integralização ou no aumento do capital social ou na distribuição de dividendos.' },
    p200: { r: 'Lei 6.404/1976, art. 200', u: S, t: 'As reservas de capital <b>somente</b> poderão ser utilizadas para: I - absorção de <b>prejuízos que ultrapassarem</b> os lucros acumulados e as reservas de lucros […]; II - resgate, reembolso ou compra de <b>ações</b>; III - resgate de <b>partes beneficiárias</b>; IV - incorporação ao <b>capital social</b>; V - pagamento de dividendo a <b>ações preferenciais</b>, quando essa vantagem lhes for assegurada […]' },
    p202: { r: 'Lei 6.404/1976, art. 202, I e §§ 2º e 6º', u: S, t: 'Os acionistas têm direito de receber como dividendo obrigatório, em cada exercício, a parcela dos lucros <b>estabelecida no estatuto</b> ou, se este for <b>omisso</b> […]: I - <b>metade</b> do lucro líquido do exercício diminuído ou acrescido dos seguintes valores: a) importância destinada à constituição da <b>reserva legal</b> […]; e b) importância destinada à formação da <b>reserva para contingências</b> […] e <b>reversão</b> da mesma reserva formada em exercícios anteriores; […] § 2º Quando o estatuto for omisso e a assembléia-geral deliberar alterá-lo para introduzir norma sobre a matéria, o dividendo obrigatório não poderá ser inferior a <b>25%</b> […] do lucro líquido ajustado […]. § 6º Os lucros <b>não destinados</b> nos termos dos arts. 193 a 197 deverão ser <b>distribuídos</b> como dividendos.' }
  },
  lei: [['p182'], ['p193'], ['p195'], ['p202'], ['p199', 'p200']],
  subs: [['ori', 'Reservas: de onde vêm'], ['leg', 'Reserva legal'], ['out', 'Outras reservas de lucros'], ['div', 'Dividendo obrigatório'], ['lim', 'Limites e usos']],
  tec: [],
  cards: [
    { id: 'jp-c1', f: 'Reserva de capital × de lucros?', v: '• Capital: veio de <b>investidores</b><br>• Lucros: veio do <b>resultado</b>' },
    { id: 'jp-c2', f: 'Três reservas de capital?', v: '<b>Ágio</b> na emissão, partes beneficiárias, bônus de subscrição' },
    { id: 'jp-c3', f: 'Quanto vai para a reserva legal?', v: '<b>5%</b> do lucro líquido' },
    { id: 'jp-c4', f: 'Limites da reserva legal?', v: '• <b>20%</b> do capital: obrigatório<br>• <b>30%</b>, com reservas de capital: opcional' },
    { id: 'jp-c5', f: 'Para que serve a reserva legal?', v: 'Cobrir <b>prejuízo</b> ou aumentar o <b>capital</b>' },
    { id: 'jp-c6', f: 'Reserva para contingências?', v: 'Perda <b>futura</b> provável e estimável' },
    { id: 'jp-c7', f: 'Reserva de lucros a realizar?', v: 'Dividendo maior que o lucro <b>realizado</b>' },
    { id: 'jp-c8', f: 'Retenção de lucros exige o quê?', v: '<b>Orçamento</b> de capital aprovado' },
    { id: 'jp-c9', f: 'Reserva de incentivos fiscais?', v: 'Subvenção do <b>governo</b> para investir' },
    { id: 'jp-c10', f: 'Estatuto omisso: qual dividendo?', v: '<b>Metade</b> do lucro ajustado' },
    { id: 'jp-c11', f: 'Como ajustar o lucro para o dividendo?', v: '− legal − contingências + <b>reversão</b>' },
    { id: 'jp-c12', f: 'Para que serve o mínimo de 25%?', v: 'Estatuto <b>omisso</b> que passa a ter regra' },
    { id: 'jp-c13', f: 'Teto das reservas de lucros?', v: 'O <b>capital social</b>' },
    { id: 'jp-c14', f: 'O que fica fora do teto?', v: 'Contingências, incentivos e lucros <b>a realizar</b>' },
    { id: 'jp-c15', f: 'Usos da reserva de capital?', v: 'Prejuízo que <b>sobrou</b>, ações, partes beneficiárias e capital' }
  ],
  questoes: [
    { id: 'jp-ce01', b: 'Cebraspe', tipo: 'CE', s: 'ori', d: 3, k: 'jp-c2', l: ['p182'], q: 'O valor que o investidor paga pela ação acima do valor nominal é registrado em reserva de capital.', gab: 'C', com: 'É o <b>ágio</b> na emissão, que não passa pelo resultado.' },
    { id: 'jp-ce02', b: 'Cebraspe', tipo: 'CE', s: 'leg', d: 2, k: 'jp-c3', l: ['p193'], pg: 'i', q: 'A reserva legal recebe 5% do lucro líquido, depois de qualquer outra destinação.', gab: 'E', x: ['depois', 'antes'], com: '<b>O correto seria:</b> ela é a <b>primeira</b> da fila.' },
    { id: 'jp-ce03', b: 'Cebraspe', tipo: 'CE', s: 'leg', d: 3, k: 'jp-c5', l: ['p193'], pg: 'x', q: 'A reserva legal pode ser usada para pagar dividendos.', gab: 'E', x: ['pode ser usada para pagar dividendos', 'não pode ser usada para pagar dividendos'], com: '<b>O correto seria:</b> ela só cobre <b>prejuízo</b> ou aumenta o capital.' },
    { id: 'jp-ce04', b: 'Cebraspe', tipo: 'CE', s: 'leg', d: 3, k: 'jp-c4', l: ['p193'], q: 'A companhia pode deixar de formar a reserva legal quando o saldo dela, somado às reservas de capital, passar de 30% do capital social.', gab: 'C', com: 'Aqui a lei dá uma <b>opção</b>.' },
    { id: 'jp-ce05', b: 'Cebraspe', tipo: 'CE', s: 'out', d: 3, k: 'jp-c7', l: ['p195'], q: 'A reserva de lucros a realizar só pode ser usada para pagar o dividendo obrigatório.', gab: 'C', com: 'A regra está no § 2º do artigo <b>197</b>.' },
    { id: 'jp-ce06', b: 'Cebraspe', tipo: 'CE', s: 'out', d: 3, k: 'jp-c8', l: ['p195'], q: 'A retenção de lucros para investimento depende de orçamento de capital aprovado pela assembleia geral.', gab: 'C', com: 'O orçamento pode durar até <b>cinco</b> exercícios, salvo projeto mais longo.' },
    { id: 'jp-ce07', b: 'Cebraspe', tipo: 'CE', s: 'div', d: 3, k: 'jp-c10', l: ['p202'], pg: 't', q: 'Se o estatuto for omisso, o dividendo obrigatório é de 25% do lucro líquido ajustado.', gab: 'E', x: ['25%', '50%'], com: '<b>O correto seria:</b> os 25% são o <b>mínimo</b> para quem vai criar a regra no estatuto.' },
    { id: 'jp-ce08', b: 'Cebraspe', tipo: 'CE', s: 'lim', d: 3, k: 'jp-c14', l: ['p199'], pg: 'c', q: 'A reserva para contingências entra no limite que compara as reservas de lucros com o capital social.', gab: 'E', x: ['entra no', 'fica fora do'], com: '<b>O correto seria:</b> são três exceções: contingências, incentivos fiscais e lucros <b>a realizar</b>.' },
    { id: 'jp-ce09', b: 'Cebraspe', tipo: 'CE', s: 'lim', d: 3, k: 'jp-c15', l: ['p200'], q: 'A reserva de capital pode ser usada para comprar ações da própria companhia.', gab: 'C', com: 'O artigo <b>200</b> também permite resgate e reembolso.' },
    { id: 'jp-fgv01', b: 'FGV', tipo: 'ME', s: 'leg', d: 3, k: 'jp-c4', l: ['p193'], pg: 'c-ccc', q: 'Uma companhia tem capital social de R$ 500.000 e reserva legal de R$ 94.000. Não há reservas de capital. No ano, o lucro líquido foi de R$ 200.000. O valor a destinar à reserva legal é de:',
      alt: ['R$ 4.000;', 'R$ 6.000;', 'R$ 10.000;', 'R$ 40.000;', 'R$ 100.000.'], gab: 1, com: 'Seriam 10.000, mas faltam só <b>6.000</b> para o limite de 100.000.', ex: ['É a parte que não cabe no limite.', '', 'Esquece o limite de 20% do capital.', 'Aplica 20% sobre o lucro.', 'É o limite, e não o valor do ano.'] },
    { id: 'jp-fgv02', b: 'FGV', tipo: 'ME', s: 'div', d: 3, k: 'jp-c11', l: ['p202'], pg: 'c-ccc', q: 'O estatuto de uma companhia não trata do dividendo. O lucro líquido foi de R$ 200.000. Foram destinados R$ 10.000 à reserva legal e R$ 30.000 à reserva para contingências. O dividendo obrigatório é de:',
      alt: ['R$ 40.000;', 'R$ 80.000;', 'R$ 95.000;', 'R$ 100.000;', 'R$ 160.000.'], gab: 1, com: '<b>Metade</b> de 160.000.', ex: ['Aplica 25% no lugar de 50%.', '', 'Esquece a reserva para contingências.', 'Esquece os dois ajustes.', 'Esquece de dividir ao meio.'] },
    { id: 'jp-fgv03', b: 'FGV', tipo: 'ME', s: 'div', d: 3, k: 'jp-c12', l: ['p202'], pg: 'ccc-c', q: 'O estatuto era omisso, e a assembleia criou a regra do dividendo no percentual mínimo permitido. O lucro foi de R$ 120.000, com R$ 6.000 para a reserva legal e reversão de R$ 16.000 de reserva para contingências antiga. O dividendo é de:',
      alt: ['R$ 24.500;', 'R$ 28.500;', 'R$ 30.000;', 'R$ 32.500;', 'R$ 65.000.'], gab: 3, com: '<b>25%</b> de 130.000.', ex: ['Subtrai a reversão em vez de somar.', 'Esquece a reversão.', 'Aplica 25% sobre o lucro sem ajustes.', '', 'Aplica 50%.'] },
    { id: 'jp-fgv04', b: 'FGV', tipo: 'ME', s: 'lim', d: 3, k: 'jp-c14', l: ['p199'], pg: '-cccc', q: 'O capital social é de R$ 400.000. As reservas são: legal, R$ 70.000; estatutária, R$ 210.000; retenção de lucros, R$ 150.000; contingências, R$ 60.000; e incentivos fiscais, R$ 40.000. O excesso sobre o limite da Lei 6.404 é de:',
      alt: ['R$ 30.000;', 'R$ 40.000;', 'R$ 70.000;', 'R$ 90.000;', 'R$ 130.000.'], gab: 0, com: 'Contam 430.000; <b>contingências e incentivos</b> ficam fora.', ex: ['', 'É só o valor dos incentivos fiscais.', 'Inclui os incentivos fiscais.', 'Inclui as contingências.', 'Inclui todas as reservas.'] },
    { id: 'jp-fgv05', b: 'FGV', tipo: 'ME', s: 'ori', d: 3, k: 'jp-c2', l: ['p182'], pg: 'c-ccc', q: 'Uma companhia emitiu 10.000 ações com valor nominal de R$ 1 e vendeu cada uma por R$ 3, à vista. O registro no patrimônio líquido é de:',
      alt: ['R$ 10.000 em capital social e R$ 20.000 em receita;', 'R$ 10.000 em capital social e R$ 20.000 em reserva de capital;', 'R$ 20.000 em capital social e R$ 10.000 em reserva de capital;', 'R$ 30.000 em capital social;', 'R$ 30.000 em reserva de capital.'], gab: 1, com: 'R$ 1 por ação é <b>capital</b>; os outros R$ 2 são ágio.', ex: ['O ágio não é receita.', '', 'Os valores estão trocados.', 'Esquece o ágio.', 'Esquece o valor nominal.'] },
    { id: 'jp-fgv06', b: 'FGV', tipo: 'ME', s: 'out', d: 3, k: 'jp-c6', pg: 'cc-cc', q: 'Uma vinícola prevê que a geada do próximo inverno vai causar perda provável, de valor estimável. Para proteger o lucro futuro, a assembleia pode destinar parte do lucro deste ano à reserva:',
      alt: ['legal;', 'de lucros a realizar;', 'para contingências;', 'de incentivos fiscais;', 'de capital.'], gab: 2, com: 'A perda é <b>futura</b>, então ainda não há passivo.', ex: ['É obrigatória e tem outro fim.', 'Trata de lucro sem dinheiro.', '', 'Trata de subvenção do governo.', 'Não vem do lucro.'] },
    { id: 'jp-fgv07', b: 'FGV', tipo: 'ME', s: 'out', d: 3, k: 'jp-c7', l: ['p195'], pg: '-cccc', q: 'O lucro de uma holding veio quase todo da equivalência patrimonial, sem entrada de dinheiro. O dividendo obrigatório calculado passou da parte já realizada do lucro. A lei permite destinar esse excesso à reserva:',
      alt: ['de lucros a realizar;', 'para contingências;', 'estatutária;', 'legal;', 'de capital.'], gab: 0, com: 'O lucro existe, mas ainda <b>não virou caixa</b>.', ex: ['', 'Não há perda futura prevista.', 'Depende de regra no estatuto.', 'Tem percentual e limite próprios.', 'Não vem do lucro.'] },
    { id: 'jp-fcc01', b: 'FCC', tipo: 'ME', s: 'ori', d: 2, k: 'jp-c1', l: ['p182'], pg: 'ccc-c', q: 'É classificado como reserva de capital',
      alt: ['o lucro retido para investir.', 'o ganho na venda de um terreno.', 'a parcela de 5% do lucro líquido.', 'o produto da venda de bônus de subscrição.', 'a subvenção do governo para investimento.'], gab: 3, com: 'Vem de <b>investidores</b>, e não do lucro.', ex: ['É reserva de lucros.', 'Passa pelo resultado.', 'É a reserva legal.', '', 'Vai para a reserva de incentivos fiscais.'] },
    { id: 'jp-fcc02', b: 'FCC', tipo: 'ME', s: 'leg', d: 2, k: 'jp-c4', l: ['p193'], pg: 'cc-cc', q: 'A reserva legal não pode passar de',
      alt: ['5% do capital social.', '20% do lucro líquido.', '20% do capital social.', '25% do capital social.', '50% do lucro líquido.'], gab: 2, com: 'É o limite <b>obrigatório</b>.', ex: ['Os 5% são sobre o lucro.', 'A base do limite é o capital.', '', 'Esse percentual não é da reserva legal.', 'Lembra o dividendo de estatuto omisso.'] },
    { id: 'jp-fcc03', b: 'FCC', tipo: 'ME', s: 'out', d: 3, k: 'jp-c9', l: ['p195'], pg: 'c-ccc', q: 'A parcela do lucro que vem de subvenção governamental para investimento pode ser destinada à reserva',
      alt: ['legal.', 'de incentivos fiscais.', 'de capital.', 'para contingências.', 'de lucros a realizar.'], gab: 1, com: 'Ela pode ainda ficar fora da <b>base do dividendo</b>.', ex: ['Vem de 5% do lucro líquido.', '', 'A subvenção passa pelo resultado.', 'Trata de perda futura.', 'Trata de lucro sem dinheiro.'] },
    { id: 'jp-fcc04', b: 'FCC', tipo: 'ME', s: 'lim', d: 3, k: 'jp-c13', l: ['p199'], pg: 'cccc-', q: 'O saldo das reservas de lucros, ressalvadas as exceções da lei, não pode ultrapassar',
      alt: ['as reservas de capital.', 'o ativo circulante.', 'metade do lucro líquido.', '20% do capital social.', 'o capital social.'], gab: 4, com: 'Quem passa disso deve <b>dar destino</b> ao excesso.', ex: ['A lei não usa essa base.', 'A lei não usa essa base.', 'Lembra o dividendo.', 'É o limite da reserva legal.', ''] },
    { id: 'jp-fcc05', b: 'FCC', tipo: 'ME', s: 'div', d: 3, k: 'jp-c11', l: ['p202'], pg: 'cc-cc', q: 'No cálculo do dividendo obrigatório de estatuto omisso, soma-se ao lucro líquido',
      alt: ['a reserva legal formada no ano.', 'a reserva para contingências formada no ano.', 'a reversão da reserva para contingências de anos anteriores.', 'o capital social.', 'a reserva de capital.'], gab: 2, com: 'O lucro guardado antes <b>volta</b> para a base.', ex: ['É subtraída.', 'É subtraída.', '', 'Não entra na conta.', 'Não entra na conta.'] },
    { id: 'jp-fcc06', b: 'FCC', tipo: 'ME', s: 'lim', d: 3, k: 'jp-c15', l: ['p200'], pg: '-cccc', q: 'As reservas de capital podem ser usadas para absorver prejuízos',
      alt: ['que ultrapassarem os lucros acumulados e as reservas de lucros.', 'em qualquer ordem, à escolha da diretoria.', 'antes dos lucros acumulados.', 'só com autorização judicial.', 'da empresa controladora.'], gab: 0, com: 'Antes delas, vêm os recursos que nasceram do <b>lucro</b>.', ex: ['', 'A lei fixa a ordem.', 'Elas ficam por último.', 'A lei não exige isso.', 'A lei trata da própria companhia.'] },
    { id: 'jp-fcc07', b: 'FCC', tipo: 'ME', s: 'leg', d: 3, k: 'jp-c5', l: ['p193'], pg: 'ccc-c', q: 'A finalidade da reserva legal é',
      alt: ['financiar a compra de máquinas.', 'garantir o pagamento de dividendos.', 'pagar tributos atrasados.', 'assegurar a integridade do capital social.', 'remunerar os administradores.'], gab: 3, com: 'Por isso os seus <b>usos</b> são tão restritos.', ex: ['Para isso existe a retenção de lucros.', 'Ela não paga dividendos.', 'Não é uso previsto.', '', 'Não é uso previsto.'] },
    { id: 'jp-fcc08', b: 'FCC', tipo: 'ME', s: 'div', d: 1, k: 'jp-c10', l: ['p202'], pg: 'c-ccc', q: 'O percentual do dividendo obrigatório é definido, em primeiro lugar,',
      alt: ['pela diretoria, a cada ano.', 'pelo estatuto.', 'pela Receita Federal.', 'pelo conselho fiscal.', 'pelo maior acionista.'], gab: 1, com: 'A regra da lei só entra no <b>silêncio</b> dele.', ex: ['A diretoria não define a regra.', '', 'Ela não define dividendos.', 'Ele fiscaliza.', 'A regra vale para todos.'] }
  ]
});
})();
