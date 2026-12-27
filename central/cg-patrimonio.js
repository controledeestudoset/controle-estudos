/* Central de Estudos — Contabilidade Geral › Patrimônio e contas. Conteúdo autoral; ids FIXOS. */
(() => {
const LS = 'https://www.planalto.gov.br/ccivil_03/leis/l6404compilada.htm';
centralAdd({
  id: 'cg-patrimonio', revisado: '2026-12-26', conferido: '2026-12-26',
  fontes: 'Lei 6.404/1976, arts. 178 a 180 e 182 · Conceitos consagrados da contabilidade; exemplos e contas próprios',
  resumo: [
    { t: '⚖️ Equação do patrimônio', ini: 'patrimônio é tudo o que a empresa tem, menos tudo o que ela deve. O que sobra é dos sócios. Se você tem um carro de 50 e deve 20, sua parte é 30.', h: `
      <p><b>Ativo = Passivo + Patrimônio Líquido</b></p>
      <ul><li><b>Ativo:</b> bens e direitos. São as <b>aplicações</b> de recursos.</li>
      <li><b>Passivo:</b> obrigações com terceiros. Capital <b>de terceiros</b>.</li>
      <li><b>Patrimônio Líquido (PL):</b> o que sobra para os sócios. Capital <b>próprio</b>.</li></ul>
      <p>Passivo e PL, juntos, são as <b>origens</b> dos recursos.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Situação</th><th>Relação</th><th>PL</th></tr></thead><tbody>
      <tr><td>Favorável</td><td>Ativo &gt; Passivo</td><td>Positivo</td></tr><tr><td>Nula</td><td>Ativo = Passivo</td><td>Zero</td></tr>
      <tr><td><b>Passivo a descoberto</b></td><td>Ativo &lt; Passivo</td><td>Negativo</td></tr></tbody></table></div>` },
    { t: '🧾 Contas e natureza do saldo', ini: 'conta é uma gaveta com nome: Caixa, Estoques, Fornecedores. Cada gaveta aumenta de um lado, no débito ou no crédito, e isso depende do grupo a que pertence.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Grupo</th><th>Natureza</th><th>Aumenta com</th></tr></thead><tbody>
      <tr><td>Ativo e despesas</td><td><b>Devedora</b></td><td>Débito</td></tr>
      <tr><td>Passivo, PL e receitas</td><td><b>Credora</b></td><td>Crédito</td></tr></tbody></table></div>
      <p><b>Patrimoniais:</b> ativo, passivo e PL; o saldo passa para o ano seguinte. <b>De resultado:</b> receitas e despesas; zeram no fim do exercício.</p>` },
    { t: '🔄 Contas retificadoras', ini: 'são contas que diminuem o valor de outra. Ficam no mesmo grupo, mas com o sinal trocado, como um desconto escrito embaixo do preço.', h: `
      <ul><li><b>Do ativo</b> (saldo credor): depreciação acumulada, perdas estimadas com clientes.</li>
      <li><b>Do passivo</b> (saldo devedor): juros a transcorrer.</li>
      <li><b>Do PL</b> (saldo devedor): capital a realizar, ações em tesouraria, prejuízos acumulados.</li></ul>
      <p><b>Pegadinha:</b> depreciação <b>acumulada</b> é conta patrimonial; <b>despesa</b> de depreciação é conta de resultado.</p>` },
    { t: '🗂️ Grupos do balanço', ini: 'no balanço, as contas ficam separadas por prazo e por uso: o que vira dinheiro logo, o que demora e o que a empresa usa para trabalhar.', h: `
      <p><b>Ativo</b>, em ordem <b>decrescente de liquidez</b>:</p>
      <ul><li><b>Circulante:</b> disponibilidades, direitos realizáveis até o fim do exercício seguinte e despesas antecipadas.</li>
      <li><b>Não circulante:</b> realizável a longo prazo, investimentos, imobilizado e intangível.</li></ul>
      <p><b>Passivo:</b> circulante (vence no exercício seguinte), não circulante (prazo maior) e PL.</p>
      <p><b>Dois casos especiais:</b></p>
      <ul><li><b>Empréstimo a diretor, acionista, coligada ou controlada</b>, fora do negócio usual: <b>longo prazo, seja qual for o vencimento</b>.</li>
      <li><b>Ciclo operacional maior que um ano:</b> vale o prazo do <b>ciclo</b>.</li></ul>` },
    { t: '🪤 Contas que confundem', ini: 'algumas contas têm nome parecido, mas ficam em lados opostos. O segredo é perguntar: a empresa tem algo a receber ou a entregar?', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Conta</th><th>Grupo</th><th>Por quê</th></tr></thead><tbody>
      <tr><td>Adiantamento <b>a</b> fornecedores</td><td><b>Ativo</b></td><td>Tem mercadoria a receber</td></tr>
      <tr><td>Adiantamento <b>de</b> clientes</td><td><b>Passivo</b></td><td>Tem mercadoria a entregar</td></tr>
      <tr><td>Duplicatas a <b>receber</b></td><td><b>Ativo</b></td><td>Direito</td></tr>
      <tr><td>Duplicatas a <b>pagar</b></td><td><b>Passivo</b></td><td>Obrigação</td></tr>
      <tr><td>Seguros pagos antecipadamente</td><td><b>Ativo</b></td><td>Tem cobertura a usufruir</td></tr></tbody></table></div>` }
  ],
  bizus: ['Tenho = devo + sobra.', 'Ativo e despesa andam juntos no débito.', 'Retificadora mora no grupo, mas com o sinal trocado.', 'Emprestou ao diretor: longo prazo, mesmo que vença amanhã.', 'Adiantei, tenho a receber. Recebi adiantado, devo entregar.'],
  jogos: [
    { id: 'pc-j1', tipo: 'liga', t: 'Qual é o PL?', op: ['30', '0', '−20'], itens: [
      { q: 'Ativo 100 e passivo 70', r: 0, e: '100 − 70.' }, { q: 'Ativo 80 e passivo 100', r: 2, e: 'Passivo a descoberto.' }, { q: 'Ativo 50 e passivo 50', r: 1, e: 'Situação nula.' }] },
    { id: 'pc-j2', tipo: 'separa', t: 'Natureza devedora ou credora?', op: ['Devedora', 'Credora'], itens: [
      { q: 'Caixa', r: 0, e: 'Ativo.' }, { q: 'Fornecedores', r: 1, e: 'Passivo.' }, { q: 'Capital social', r: 1, e: 'PL.' }, { q: 'Despesa de salários', r: 0, e: 'Despesa aumenta a débito.' }, { q: 'Receita de vendas', r: 1, e: 'Receita aumenta a crédito.' }] },
    { id: 'pc-j3', tipo: 'liga', t: 'Retifica qual grupo?', op: ['Ativo', 'Passivo', 'PL'], itens: [
      { q: 'Depreciação acumulada', r: 0, e: 'Reduz o imobilizado.' }, { q: 'Ações em tesouraria', r: 2, e: 'Dedução do PL.' }, { q: 'Juros a transcorrer sobre empréstimo obtido', r: 1, e: 'Reduz a dívida registrada.' }, { q: 'Capital a realizar', r: 2, e: 'Parte ainda não entregue pelos sócios.' }] },
    { id: 'pc-j4', tipo: 'liga', t: 'Em que grupo do ativo não circulante fica?', op: ['Investimentos', 'Imobilizado', 'Intangível'], itens: [
      { q: 'Máquina usada na produção', r: 1, e: 'Bem corpóreo em uso.' }, { q: 'Marca adquirida', r: 2, e: 'Bem incorpóreo.' }, { q: 'Participação permanente em outra empresa', r: 0, e: 'Não se destina à atividade.' }] },
    { id: 'pc-j5', tipo: 'separa', t: 'Ativo ou passivo?', op: ['Ativo', 'Passivo'], itens: [
      { q: 'Adiantamento de clientes', r: 1, e: 'Falta entregar.' }, { q: 'Adiantamento a fornecedores', r: 0, e: 'Falta receber.' }, { q: 'Seguros a vencer', r: 0, e: 'Despesa antecipada.' }, { q: 'Duplicatas a pagar', r: 1, e: 'Obrigação.' }] }
  ],
  fonte: {
    a178: { r: 'Lei 6.404/1976, art. 178, §§ 1º e 2º', u: LS, t: '§ 1º No ativo, as contas serão dispostas em <b>ordem decrescente de grau de liquidez</b> […], nos seguintes grupos:<br>I – ativo circulante; e<br>II – ativo não circulante, composto por ativo <b>realizável a longo prazo, investimentos, imobilizado e intangível</b>.<br>§ 2º No passivo, as contas serão classificadas nos seguintes grupos:<br>I – passivo circulante;<br>II – passivo não circulante; e<br>III – patrimônio líquido, dividido em capital social, reservas de capital, ajustes de avaliação patrimonial, reservas de lucros, <b>ações em tesouraria e prejuízos acumulados</b>.' },
    a179: { r: 'Lei 6.404/1976, art. 179, I e II', u: LS, t: 'I - no ativo circulante: as disponibilidades, os direitos realizáveis no curso do <b>exercício social subseqüente</b> e as aplicações de recursos em <b>despesas do exercício seguinte</b>;<br>II - no ativo realizável a longo prazo: os direitos realizáveis após o término do exercício seguinte, assim como os derivados de vendas, adiantamentos ou <b>empréstimos a sociedades coligadas ou controladas</b> (artigo 243), <b>diretores, acionistas</b> ou participantes no lucro da companhia, que <b>não constituírem negócios usuais</b> na exploração do objeto da companhia;' },
    a179b: { r: 'Lei 6.404/1976, art. 179, III, IV e VI', u: LS, t: 'III - em investimentos: as <b>participações permanentes</b> em outras sociedades […];<br>IV – no ativo imobilizado: os direitos que tenham por objeto <b>bens corpóreos</b> destinados à manutenção das atividades da companhia […];<br>VI – no intangível: os direitos que tenham por objeto <b>bens incorpóreos</b> destinados à manutenção da companhia ou exercidos com essa finalidade […].' },
    a179p: { r: 'Lei 6.404/1976, art. 179, parágrafo único', u: LS, t: 'Na companhia em que o <b>ciclo operacional</b> da empresa tiver duração <b>maior que o exercício social</b>, a classificação no circulante ou longo prazo terá por base <b>o prazo desse ciclo</b>.' },
    a180: { r: 'Lei 6.404/1976, art. 180', u: LS, t: 'As obrigações da companhia, inclusive financiamentos para aquisição de direitos do ativo não circulante, serão classificadas no passivo circulante, quando se vencerem no <b>exercício seguinte</b>, e no passivo não circulante, se tiverem vencimento em prazo maior, observado o disposto no parágrafo único do art. 179 desta Lei.' },
    a182: { r: 'Lei 6.404/1976, art. 182, § 5º', u: LS, t: 'As ações em tesouraria deverão ser destacadas no balanço como <b>dedução</b> da conta do <b>patrimônio líquido</b> que registrar a origem dos recursos aplicados na sua aquisição.' }
  },
  lei: [[], [], ['a182'], ['a178', 'a179', 'a179b', 'a179p', 'a180'], []],
  subs: [['eq', 'Equação e situação líquida'], ['nat', 'Natureza e retificadoras'], ['grup', 'Grupos do balanço']],
  tec: [],
  cards: [
    { id: 'pc-c1', f: 'Equação fundamental do patrimônio?', v: '<b>Ativo = Passivo + PL</b>' },
    { id: 'pc-c2', f: 'O que é passivo a descoberto?', v: 'Passivo <b>maior</b> que o ativo: PL <b>negativo</b>.' },
    { id: 'pc-c3', f: 'Quais grupos têm natureza <b>devedora</b>?', v: '• <b>Ativo</b><br>• <b>Despesas</b>' },
    { id: 'pc-c4', f: 'Depreciação acumulada: grupo e natureza?', v: '• Retificadora do <b>ativo</b><br>• Saldo <b>credor</b>' },
    { id: 'pc-c5', f: 'Empréstimo a diretor, fora do negócio usual, vence em 60 dias. Onde fica?', v: 'Realizável a <b>longo prazo</b>.' },
    { id: 'pc-c6', f: 'Ciclo operacional maior que o exercício: qual prazo usar?', v: 'O prazo <b>do ciclo</b>.' },
    { id: 'pc-c7', f: 'Adiantamento: <b>de</b> clientes × <b>a</b> fornecedores?', v: '• De clientes: <b>passivo</b><br>• A fornecedores: <b>ativo</b>' },
    { id: 'pc-c8', f: 'Grupos do ativo não circulante?', v: '• Realizável a longo prazo<br>• Investimentos<br>• Imobilizado<br>• Intangível' },
    { id: 'pc-c9', f: 'Compra de mercadorias a prazo altera o PL?', v: '<b>Não.</b> Aumenta ativo e passivo.' },
    { id: 'pc-c10', f: 'Pagar uma dívida pelo valor exato altera o PL?', v: '<b>Não.</b> Ativo e passivo diminuem juntos.' },
    { id: 'pc-c11', f: 'Quais contas <b>diminuem</b> o PL?', v: '• Capital a realizar<br>• <b>Ações em tesouraria</b><br>• Prejuízos acumulados' },
    { id: 'pc-c12', f: 'Seguro pago antes, para o ano seguinte: onde fica?', v: '<b>Ativo circulante</b> (despesa antecipada).' },
    { id: 'pc-c13', f: 'Participação permanente em outra sociedade: qual grupo?', v: '<b>Investimentos.</b>' },
    { id: 'pc-c14', f: 'O que os sócios podem fazer que <b>aumenta</b> o PL?', v: '<b>Integralizar capital.</b> Ativo e PL sobem juntos.' },
    { id: 'pc-c15', f: 'Despesa de depreciação × depreciação acumulada?', v: '• Despesa: <b>resultado</b><br>• Acumulada: <b>patrimonial</b>' },
    { id: 'pc-c16', f: 'Origens × aplicações de recursos?', v: '• Origens: <b>passivo e PL</b><br>• Aplicações: <b>ativo</b>' },
    { id: 'pc-c17', f: 'Imobilizado × intangível?', v: '• Imobilizado: bem <b>corpóreo</b><br>• Intangível: bem <b>incorpóreo</b>' }
  ],
  questoes: [
    { id: 'pc-ce01', b: 'Cebraspe', tipo: 'CE', s: 'eq', d: 1, k: 'pc-c1', q: 'A entidade com ativo total de R$ 500 mil e obrigações com terceiros de R$ 320 mil tem patrimônio líquido de R$ 180 mil.', gab: 'C', com: 'PL = 500 − 320 = <b>R$ 180 mil</b>.' },
    { id: 'pc-ce02', b: 'Cebraspe', tipo: 'CE', s: 'nat', d: 2, k: 'pc-c4', pg: 'c', q: 'Por ter saldo credor, a conta depreciação acumulada é classificada no passivo.', gab: 'E', x: ['é classificada no passivo', 'é classificada no ativo, como retificadora'], com: '<b>O correto seria:</b> é <b>retificadora do ativo</b>. O saldo credor indica dedução, e não obrigação.' },
    { id: 'pc-ce03', b: 'Cebraspe', tipo: 'CE', s: 'grup', d: 1, k: 'pc-c8', l: ['a178'], q: 'No balanço patrimonial, as contas do ativo são dispostas em ordem decrescente de grau de liquidez.', gab: 'C', com: 'Primeiro vem o que se transforma em dinheiro mais rápido.' },
    { id: 'pc-ce04', b: 'Cebraspe', tipo: 'CE', s: 'grup', d: 2, k: 'pc-c7', pg: 'i', q: 'Os valores recebidos antecipadamente de clientes, referentes a mercadorias ainda não entregues, representam um direito e devem ser classificados no ativo.', gab: 'E', x: ['um direito e devem ser classificados no ativo', 'uma obrigação e devem ser classificados no passivo'], com: '<b>O correto seria:</b> é uma <b>obrigação</b>, no passivo: a empresa deve entregar a mercadoria.' },
    { id: 'pc-ce05', b: 'Cebraspe', tipo: 'CE', s: 'grup', d: 3, k: 'pc-c5', l: ['a179'], q: 'O empréstimo concedido a um diretor, que não constitui negócio usual da companhia, deve ser classificado no realizável a longo prazo ainda que vença em noventa dias.', gab: 'C', com: 'Nesse caso a lei olha para <b>quem deve</b> e para a natureza da operação, e não para o vencimento.' },
    { id: 'pc-ce06', b: 'Cebraspe', tipo: 'CE', s: 'eq', d: 1, k: 'pc-c9', pg: 'x', q: 'A compra de mercadorias a prazo reduz o patrimônio líquido da empresa.', gab: 'E', x: ['reduz o patrimônio líquido da empresa', 'aumenta o ativo e o passivo, sem alterar o patrimônio líquido'], com: '<b>O correto seria:</b> aumentam estoques e fornecedores pelo mesmo valor, e o PL <b>não muda</b>.' },
    { id: 'pc-fgv01', b: 'FGV', tipo: 'ME', s: 'nat', d: 2, k: 'pc-c4', pg: 'k-kkk', q: 'Uma empresa tem os saldos, em milhares de reais: caixa 10; estoques 40; veículos 60; depreciação acumulada 15; fornecedores 30; empréstimos a pagar 25. Seu patrimônio líquido é de:',
      alt: ['R$ 25 mil;', 'R$ 40 mil;', 'R$ 55 mil;', 'R$ 70 mil;', 'R$ 95 mil.'], gab: 1, com: 'Ativo: 10 + 40 + 60 − 15 = 95. Passivo: 30 + 25 = 55. PL: 95 − 55 = <b>R$ 40 mil</b>.', ex: ['Deduz a depreciação duas vezes.', '', 'Ignora a depreciação acumulada.', 'Esquece de deduzir fornecedores.', 'É o total do ativo.'] },
    { id: 'pc-fgv02', b: 'FGV', tipo: 'ME', s: 'grup', d: 3, k: 'pc-c6', l: ['a179p'], pg: 'xc-xx', q: 'Uma companhia que constrói embarcações tem ciclo operacional de 18 meses. Em 31/12/2026, ela tem um direito a receber de cliente, de sua atividade usual, com vencimento em 15 meses. Esse direito deve ser classificado no:',
      alt: ['realizável a longo prazo, pois vence após o exercício seguinte;', 'ativo imobilizado, por se referir a embarcações;', 'ativo circulante, pois o prazo é inferior ao do ciclo operacional;', 'ativo circulante, pois todo direito contra cliente é circulante;', 'realizável a longo prazo, pois o ciclo operacional não afeta a classificação.'], gab: 2, com: 'Se o ciclo operacional supera o exercício social, a classificação usa o <b>prazo do ciclo</b>: 15 meses é menos que 18.', ex: ['Essa é a regra quando o ciclo cabe no exercício.', 'É um direito a receber, e não um bem de uso.', '', 'O prazo importa; não basta ser cliente.', 'Afeta, conforme o art. 179, parágrafo único.'] },
    { id: 'pc-fgv03', b: 'FGV', tipo: 'ME', s: 'eq', d: 2, k: 'pc-c2', pg: 'ixx-c', q: 'Ao encerrar o exercício, uma empresa apurou bens e direitos de R$ 200 mil e obrigações com terceiros de R$ 230 mil. Essa situação é denominada:',
      alt: ['situação líquida favorável de R$ 30 mil;', 'situação líquida nula;', 'patrimônio líquido positivo de R$ 430 mil;', 'passivo a descoberto de R$ 30 mil;', 'prejuízo do exercício de R$ 30 mil.'], gab: 3, com: 'PL = 200 − 230 = <b>−30</b>. As dívidas superam o ativo: passivo a descoberto.', ex: ['Seria favorável se o ativo fosse maior.', 'Seria nula se fossem iguais.', 'Soma valores que devem ser subtraídos.', '', 'Prejuízo é o resultado de um período; aqui se mede a situação do patrimônio.'] },
    { id: 'pc-fcc01', b: 'FCC', tipo: 'ME', s: 'nat', d: 1, k: 'pc-c3', pg: 'cccc-', q: 'Tem natureza devedora a conta',
      alt: ['Fornecedores.', 'Capital Social.', 'Depreciação Acumulada.', 'Receita de Vendas.', 'Duplicatas a Receber.'], gab: 4, com: 'Duplicatas a receber é <b>ativo</b>, que aumenta a débito.', ex: ['Passivo: credora.', 'PL: credora.', 'Retificadora do ativo: credora.', 'Receita: credora.', ''] },
    { id: 'pc-fcc02', b: 'FCC', tipo: 'ME', s: 'grup', d: 1, k: 'pc-c8', l: ['a179b'], pg: '-cccc', q: 'Classifica-se no intangível',
      alt: ['a marca adquirida para uso nas atividades da empresa.', 'o terreno em que funciona a fábrica.', 'a participação permanente em outra sociedade.', 'a mercadoria destinada à venda.', 'o prêmio de seguro pago antecipadamente.'], gab: 0, com: 'O intangível reúne os <b>bens incorpóreos</b> destinados à manutenção da companhia.', ex: ['', 'Imobilizado.', 'Investimentos.', 'Estoques, no circulante.', 'Despesa antecipada, no circulante.'] },
    { id: 'pc-fcc03', b: 'FCC', tipo: 'ME', s: 'grup', d: 2, k: 'pc-c8', l: ['a180'], pg: 'xx-ik', q: 'Em 31/12/2026, uma empresa obteve financiamento a ser pago em 36 parcelas mensais de R$ 1.000,00, com a primeira em janeiro de 2027. Sem considerar encargos, no balanço dessa data são classificados no passivo circulante e no não circulante, respectivamente,',
      alt: ['R$ 36.000,00 e zero.', 'zero e R$ 36.000,00.', 'R$ 12.000,00 e R$ 24.000,00.', 'R$ 24.000,00 e R$ 12.000,00.', 'R$ 18.000,00 e R$ 18.000,00.'], gab: 2, com: 'Vencem no exercício seguinte <b>12</b> parcelas (circulante). As outras <b>24</b> ficam no não circulante.', ex: ['Só a parte de 2027 é circulante.', 'As parcelas de 2027 são circulantes.', '', 'Inverte os grupos.', 'A divisão segue o vencimento, e não a metade.'] },
    { id: 'pc-ce07', b: 'Cebraspe', tipo: 'CE', s: 'eq', d: 2, k: 'pc-c10', pg: 'r', q: 'O pagamento em dinheiro, sem juros nem desconto, de uma duplicata devida a fornecedor reduz o patrimônio líquido.', gab: 'E', x: ['reduz', 'não altera'], com: '<b>O correto seria:</b> o ativo e o passivo diminuem no mesmo valor, e o <b>patrimônio líquido não muda</b>.' },
    { id: 'pc-ce08', b: 'Cebraspe', tipo: 'CE', s: 'nat', d: 2, k: 'pc-c11', l: ['a182'], q: 'A conta ações em tesouraria tem saldo devedor e é apresentada como dedução do patrimônio líquido.', gab: 'C', com: 'É retificadora do patrimônio líquido (Lei 6.404, art. 182, § 5º).' },
    { id: 'pc-ce09', b: 'Cebraspe', tipo: 'CE', s: 'grup', d: 2, k: 'pc-c12', l: ['a179'], pg: 'c', q: 'O prêmio de seguro pago em dezembro, com cobertura de todo o exercício seguinte, deve ser classificado como despesa do mês do pagamento.', gab: 'E', x: ['como despesa do mês do pagamento', 'no ativo circulante'], com: '<b>O correto seria:</b> a empresa ainda tem cobertura a usufruir: é <b>despesa antecipada</b>, no ativo circulante.' },
    { id: 'pc-ce10', b: 'Cebraspe', tipo: 'CE', s: 'grup', d: 2, k: 'pc-c13', l: ['a179b'], q: 'As participações permanentes em outras sociedades são classificadas no grupo investimentos do ativo não circulante.', gab: 'C', com: 'É o art. 179, III, da Lei 6.404.' },
    { id: 'pc-fgv04', b: 'FGV', tipo: 'ME', s: 'eq', d: 3, k: 'pc-c14', pg: 'kk-kk', q: 'Uma empresa tinha ativo de R$ 300 mil e passivo de R$ 180 mil. No mês, ocorreu apenas o seguinte: compra de mercadorias a prazo, por R$ 40 mil; pagamento de R$ 30 mil a fornecedores; e integralização de R$ 50 mil em dinheiro pelos sócios. Ao final, o ativo e o patrimônio líquido são, respectivamente, de:',
      alt: ['R$ 310 mil e R$ 120 mil;', 'R$ 320 mil e R$ 170 mil;', 'R$ 360 mil e R$ 170 mil;', 'R$ 360 mil e R$ 210 mil;', 'R$ 390 mil e R$ 170 mil.'], gab: 2, com: 'Ativo: 300 + 40 − 30 + 50 = <b>360</b>. Passivo: 180 + 40 − 30 = <b>190</b>. PL: 360 − 190 = <b>170</b>.', ex: ['Faltou a integralização dos sócios.', 'Faltou a compra a prazo, que aumenta o ativo e o passivo.', '', 'O PL subiu só pela integralização, de 120 para 170.', 'Faltou o pagamento, que diminui o ativo e o passivo.'] },
    { id: 'pc-fgv05', b: 'FGV', tipo: 'ME', s: 'nat', d: 3, k: 'pc-c4', pg: 'kkk-k', q: 'Uma empresa tem estes saldos, em R$ mil: caixa 30; veículos 135; fornecedores 50; capital social 100; depreciação acumulada 20; e juros a transcorrer (retificadora do passivo) 5. A soma dos saldos <b>credores</b>, em R$ mil, é de:',
      alt: ['145;', '150;', '155;', '170;', '175.'], gab: 3, com: 'Credores: fornecedores 50 + capital 100 + depreciação acumulada 20 = <b>170</b>. Devedores: 30 + 135 + 5 = 170.', ex: ['Descontou os juros a transcorrer e esqueceu a depreciação acumulada.', 'Esqueceu a depreciação acumulada, que tem saldo credor.', 'Somou os juros a transcorrer, que têm saldo devedor, e esqueceu a depreciação.', '', 'Somou os juros a transcorrer, que têm saldo devedor.'] },
    { id: 'pc-fgv06', b: 'FGV', tipo: 'ME', s: 'grup', d: 2, k: 'pc-c7', pg: '-iicx', q: 'Uma loja recebeu R$ 8 mil adiantados de um cliente e pagou R$ 5 mil adiantados a um fornecedor. Nenhuma mercadoria foi entregue. Sem contar a movimentação do caixa, os registros correspondentes são:',
      alt: ['passivo de R$ 8 mil e ativo de R$ 5 mil;', 'ativo de R$ 13 mil;', 'ativo de R$ 8 mil e passivo de R$ 5 mil;', 'receita de R$ 8 mil e despesa de R$ 5 mil;', 'passivo de R$ 13 mil.'], gab: 0, com: 'Quem <b>recebeu</b> adiantado deve entregar; quem <b>pagou</b> adiantado tem algo a receber.', ex: ['', 'O adiantamento do cliente é obrigação.', 'As posições estão invertidas.', 'Nada foi entregue: ainda não há receita nem consumo.', 'O adiantamento ao fornecedor é direito.'] },
    { id: 'pc-fgv07', b: 'FGV', tipo: 'ME', s: 'grup', d: 3, k: 'pc-c5', l: ['a179'], pg: 'xx-xx', q: 'Em 31/12/2026, uma companhia de ciclo operacional anual tem, em R$ mil: duplicatas a receber que vencem em março de 2027, 100; duplicatas a receber que vencem em fevereiro de 2028, 40; e empréstimo a um diretor, fora do negócio usual, que vence em fevereiro de 2027, 60. Desses valores, pertencem ao ativo circulante, em R$ mil:',
      alt: ['40;', '60;', '100;', '160;', '200.'], gab: 2, com: 'Só entram as duplicatas de março de 2027. O empréstimo ao diretor é <b>longo prazo</b>, seja qual for o vencimento.', ex: ['Esse valor vence após o término do exercício seguinte.', 'O empréstimo a diretor vai para o longo prazo.', '', 'Incluiu o empréstimo ao diretor.', 'Incluiu tudo.'] },
    { id: 'pc-fcc04', b: 'FCC', tipo: 'ME', s: 'nat', d: 2, k: 'pc-c11', l: ['a178', 'a182'], pg: 'ccc-c', q: 'É conta retificadora do patrimônio líquido:',
      alt: ['depreciação acumulada.', 'juros a transcorrer.', 'perdas estimadas com clientes.', 'ações em tesouraria.', 'reserva legal.'], gab: 3, com: 'Ela tem saldo <b>devedor</b> e diminui o PL.', ex: ['Ela é retificadora do ativo.', 'Ela é retificadora do passivo.', 'Ela é retificadora do ativo.', '', 'Ela soma ao patrimônio líquido, com saldo credor.'] },
    { id: 'pc-fcc05', b: 'FCC', tipo: 'ME', s: 'nat', d: 2, k: 'pc-c15', pg: 'c-ccc', q: 'É conta de resultado:',
      alt: ['depreciação acumulada.', 'despesa de depreciação.', 'adiantamento de clientes.', 'seguros pagos antecipadamente.', 'capital a realizar.'], gab: 1, com: 'Receitas e despesas são contas de resultado e zeram no fim do exercício.', ex: ['É patrimonial, retificadora do ativo.', '', 'É patrimonial, do passivo.', 'É patrimonial, do ativo.', 'É patrimonial, retificadora do PL.'] },
    { id: 'pc-fcc06', b: 'FCC', tipo: 'ME', s: 'grup', d: 2, k: 'pc-c8', l: ['a178'], pg: 'cxcc-', q: 'Segundo a Lei nº 6.404/1976, o ativo não circulante é composto por',
      alt: ['disponibilidades, estoques e investimentos.', 'imobilizado e intangível, somente.', 'realizável a longo prazo, despesas antecipadas do exercício seguinte e imobilizado.', 'investimentos, imobilizado, reservas e intangível.', 'realizável a longo prazo, investimentos, imobilizado e intangível.'], gab: 4, com: 'É o art. 178, § 1º, II.', ex: ['Disponibilidades e estoques comuns são do circulante.', 'Faltam realizável a longo prazo e investimentos.', 'Essas despesas ficam no circulante.', 'Reservas são do patrimônio líquido.', ''] },
    { id: 'pc-fcc07', b: 'FCC', tipo: 'ME', s: 'eq', d: 2, k: 'pc-c16', pg: 'xc-ix', q: 'No balanço patrimonial, as origens dos recursos são representadas',
      alt: ['pelo ativo circulante, somente.', 'pelas receitas e despesas.', 'pelo passivo e pelo patrimônio líquido.', 'pelo ativo total.', 'pelo patrimônio líquido, somente.'], gab: 2, com: 'Origens: de terceiros (<b>passivo</b>) e próprias (<b>PL</b>). O ativo mostra as aplicações.', ex: ['O ativo mostra aplicações.', 'Elas são contas de resultado.', '', 'O ativo mostra as aplicações.', 'O capital de terceiros também é origem.'] },
    { id: 'pc-fcc08', b: 'FCC', tipo: 'ME', s: 'eq', d: 2, k: 'pc-c11', pg: '-kkkk', q: 'Uma empresa apresenta, em R$ mil: capital social 90; capital a realizar 20; reservas de lucros 30; ações em tesouraria 10; e fornecedores 60. O patrimônio líquido, em R$ mil, é de',
      alt: ['90.', '100.', '110.', '120.', '150.'], gab: 0, com: '90 − 20 + 30 − 10 = <b>90</b>. Fornecedores são passivo.', ex: ['', 'Esqueceu as ações em tesouraria.', 'Esqueceu o capital a realizar.', 'Não descontou nenhuma retificadora.', 'Somou os fornecedores, que são passivo.'] },
    { id: 'pc-fcc09', b: 'FCC', tipo: 'ME', s: 'grup', d: 2, k: 'pc-c17', l: ['a179b'], pg: '-cccc', q: 'Classifica-se no imobilizado',
      alt: ['o caminhão usado pela empresa em suas entregas.', 'o veículo comprado para revenda por uma concessionária.', 'a marca adquirida para uso nos produtos.', 'a participação permanente em outra sociedade.', 'o direito de uso de um software.'], gab: 0, com: 'Bem <b>corpóreo</b> usado na manutenção das atividades.', ex: ['', 'É estoque.', 'É bem incorpóreo: intangível.', 'É investimento.', 'É bem incorpóreo: intangível.'] }
  ]
});
})();
