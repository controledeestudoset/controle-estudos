/* Central de Estudos — Contabilidade Pública › Receita orçamentária no MCASP. Conteúdo autoral; ids FIXOS. */
(() => {
const L = 'https://www.planalto.gov.br/ccivil_03/leis/l4320.htm';
centralAdd({
  id: 'cp-receita', revisado: '2026-12-26', conferido: '2026-12-26',
  fontes: 'Lei 4.320/1964, arts. 3º, 6º, 11, 35, 39, 52, 53, 56 e 57, conferidos no Planalto; MCASP, em resumo nosso, conferido em material de estudo; situações próprias',
  resumo: [
    { t: '💰 Orçamentária ou extraorçamentária', ini: 'nem todo dinheiro que entra é do governo. A caução de uma empresa, por exemplo, terá de ser devolvida.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ponto</th><th>Receita orçamentária</th><th>Ingresso extraorçamentário</th></tr></thead><tbody>
      <tr><td><b>De quem é</b></td><td>Do <b>Estado</b></td><td>De <b>terceiros</b></td></tr>
      <tr><td><b>Serve para</b></td><td><b>Pagar despesas</b></td><td>Ser <b>devolvido</b> ou repassado</td></tr>
      <tr><td><b>Exemplos</b></td><td>Impostos, aluguéis, empréstimos</td><td>Caução, consignação, antecipação de receita (ARO)</td></tr></tbody></table></div>
      <p><b>Não estava no orçamento?</b> Se foi arrecadada, continua <b>orçamentária</b>. A exceção são as entradas do quadro da direita e a emissão de papel-moeda.</p>
      <p><b>Não são receita nova:</b> o <b>superávit financeiro</b> e o <b>cancelamento de restos a pagar</b>.</p>` },
    { t: '🗂️ Corrente ou de capital', ini: 'receita corrente é a do dia a dia. A de capital vem, por exemplo, de dívida nova ou da venda de um bem.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Correntes</th><th>De capital</th></tr></thead><tbody>
      <tr><td>Impostos, taxas e contribuições de melhoria</td><td><b>Operações de crédito</b></td></tr>
      <tr><td>Contribuições</td><td><b>Alienação de bens</b></td></tr>
      <tr><td>Patrimonial, agropecuária, industrial e de serviços</td><td><b>Amortização de empréstimos</b></td></tr>
      <tr><td>Transferências correntes</td><td>Transferências <b>de capital</b></td></tr>
      <tr><td>Outras correntes</td><td>Outras de capital</td></tr></tbody></table></div>
      <p><b>Três trocas comuns:</b></p>
      <ul><li><b>Juros</b> de empréstimo concedido: <b>corrente</b>. O <b>principal</b> que volta: <b>capital</b>.</li><li><b>Aluguel</b> do imóvel: <b>corrente</b>. <b>Venda</b> do imóvel: <b>capital</b>.</li><li><b>Contribuição de melhoria</b> é tributo. Não fica na origem “contribuições”.</li></ul>` },
    { t: '🔢 O código da receita', ini: 'o código é como um endereço de oito números. Cada parte diz algo sobre o dinheiro que entrou.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Dígito</th><th>Informa</th></tr></thead><tbody>
      <tr><td><b>1º</b></td><td><b>Categoria econômica</b></td></tr>
      <tr><td><b>2º</b></td><td><b>Origem</b></td></tr>
      <tr><td><b>3º</b></td><td><b>Espécie</b></td></tr>
      <tr><td><b>4º ao 7º</b></td><td>Desdobramentos</td></tr>
      <tr><td><b>8º</b></td><td><b>Tipo</b></td></tr></tbody></table></div>
      <p><b>Tipos mais cobrados:</b> <b>1</b> é o principal, <b>2</b> são multas e juros e <b>3</b> é a dívida ativa.</p>
      <p><b>Primeiro dígito:</b> 1 é corrente, 2 é capital, <b>7</b> é corrente intraorçamentária e <b>8</b> é capital intraorçamentária.</p>
      <p><b>Fonte de recursos:</b> agrupa receitas com as <b>mesmas regras de uso</b>. Liga a receita à despesa.</p>` },
    { t: '🪜 Etapas da receita', ini: 'primeiro o governo estima. Depois identifica quem deve, recebe pelo banco e junta tudo no caixa.', h: `
      <ol><li><b>Previsão:</b> estimativa que vai para o orçamento.</li><li><b>Lançamento:</b> verifica o crédito e <b>quem deve</b>.</li><li><b>Arrecadação:</b> o contribuinte entrega o dinheiro ao <b>agente</b> ou banco.</li><li><b>Recolhimento:</b> o valor vai para a conta do <b>Tesouro</b>.</li></ol>
      <ul><li>Nem toda receita passa por <b>todas</b> as etapas. Ex.: uma doação em dinheiro não tem lançamento.</li><li>A receita orçamentária é reconhecida na <b>arrecadação</b>.</li><li>No recolhimento, vale a <b>unidade de tesouraria</b>: sem caixas especiais.</li></ul>` },
    { t: '📈 Efeito no patrimônio', ini: 'receber um imposto deixa o governo mais rico. Pegar um empréstimo, não: entra dinheiro e nasce uma dívida.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Receita</th><th>Situação líquida</th><th>Exemplo</th></tr></thead><tbody>
      <tr><td><b>Efetiva</b></td><td><b>Aumenta</b></td><td>Aluguel recebido, sem direito registrado antes</td></tr>
      <tr><td><b>Não efetiva</b></td><td><b>Não muda</b></td><td>Operação de crédito</td></tr></tbody></table></div>
      <p><b>Não confunda:</b> a receita <b>patrimonial</b> aparece no <b>fato gerador</b> (competência). A <b>orçamentária</b>, na arrecadação.</p>
      <p><b>Registro orçamentário da arrecadação:</b></p>
      <ul><li>débito: <b>Receita a Realizar</b>;</li><li>crédito: <b>Receita Realizada</b>.</li></ul>
      <p><b>Orçamento bruto:</b> receita entra pelo <b>total</b>. A parte que o ente deve transferir a outro aparece como <b>despesa</b>.</p>` }
  ],
  bizus: ['Entrou para devolver? É extra.', 'Capital: opera, ali, amor, trans, ou.', 'Um, principal; dois, multa e juros; três, dívida ativa.', 'Pre-lan-ar-re: previsão, lançamento, arrecadação, recolhimento.', 'Empréstimo enche o caixa, não a riqueza.'],
  jogos: [
    { id: 'rc-j1', tipo: 'liga', t: 'Orçamentária ou extraorçamentária?', op: ['Orçamentária', 'Extraorçamentária'], itens: [
      { q: 'Imposto arrecadado', r: 0, e: 'O dinheiro é do Estado.' }, { q: 'Caução em dinheiro', r: 1, e: 'O valor poderá ser devolvido.' }] },
    { id: 'rc-j2', tipo: 'liga', t: 'Corrente ou de capital?', op: ['Corrente', 'De capital'], itens: [
      { q: 'Aluguel de um imóvel', r: 0, e: 'É receita patrimonial.' }, { q: 'Venda de um imóvel', r: 1, e: 'É alienação de bens.' }] },
    { id: 'rc-j3', tipo: 'liga', t: 'O que o dígito informa?', op: ['Categoria', 'Origem', 'Tipo'], itens: [
      { q: 'Primeiro dígito', r: 0, e: 'Separa corrente e capital.' }, { q: 'Segundo dígito', r: 1, e: 'Mostra a procedência.' }, { q: 'Oitavo dígito', r: 2, e: 'Diz se é principal, multa ou dívida ativa.' }] },
    { id: 'rc-j4', tipo: 'liga', t: 'Qual etapa?', op: ['Arrecadação', 'Recolhimento'], itens: [
      { q: 'O contribuinte paga no banco', r: 0, e: 'O agente recebe o dinheiro.' }, { q: 'O banco transfere ao Tesouro', r: 1, e: 'O valor chega à conta única.' }] },
    { id: 'rc-j5', tipo: 'liga', t: 'Muda a situação líquida?', op: ['Aumenta', 'Não muda'], itens: [
      { q: 'Aluguel recebido, sem registro anterior', r: 0, e: 'Entra dinheiro sem criar dívida.' }, { q: 'Empréstimo obtido', r: 1, e: 'Entra dinheiro e nasce uma dívida.' }] }
  ],
  fonte: {
    v57: { r: 'Lei 4.320/1964, arts. 3º e 57', u: L, t: 'Artigo 3º A Lei de Orçamento compreenderá <b>tôdas as receitas</b>, inclusive as de operações de crédito autorizadas em lei.<br>Parágrafo único. Não se consideram para os fins deste artigo as operações de crédito por <b>antecipação da receita</b>, as emissões de <b>papel-moeda</b> e outras <b>entradas compensatórias</b>, no ativo e passivo financeiros.<br>Artigo 57. Ressalvado o disposto no parágrafo único do artigo 3º desta lei serão classificadas como receita orçamentária, sob as rubricas próprias, <b>tôdas as receitas arrecadadas</b>, inclusive as provenientes de operações de crédito, <b>ainda que não previstas no Orçamento</b>.' },
    v11: { r: 'Lei 4.320/1964, art. 11, §§ 1º a 3º', u: L, t: 'Artigo 11. […] § 1º São <b>Receitas Correntes</b> as receitas tributária, de contribuições, patrimonial, agropecuária, industrial, de serviços e outras e, ainda, as provenientes de recursos financeiros recebidos de outras pessoas de direito público ou privado, quando destinadas a atender despesas classificáveis em <b>Despesas Correntes</b>.<br>§ 2º São <b>Receitas de Capital</b> as provenientes da realização de recursos financeiros oriundos de <b>constituição de dívidas</b>; da <b>conversão, em espécie, de bens e direitos</b>; os recursos recebidos de outras pessoas de direito público ou privado, destinados a atender despesas classificáveis em <b>Despesas de Capital</b> e, ainda, o <b>superavit do Orçamento Corrente</b>.<br>§ 3º O superavit do Orçamento Corrente […] <b>não constituirá item de receita orçamentária</b>.' },
    v53: { r: 'Lei 4.320/1964, arts. 52, 53 e 56', u: L, t: 'Artigo 52. São objeto de lançamento os <b>impostos diretos</b> e quaisquer outras rendas com <b>vencimento determinado</b> em lei, regulamento ou contrato.<br>Artigo 53. O <b>lançamento</b> da receita é ato da repartição competente, que verifica a <b>procedência do crédito fiscal</b> e a <b>pessoa que lhe é devedora</b> e inscreve o débito desta.<br>Artigo 56. O <b>recolhimento</b> de tôdas as receitas far-se-á em estrita observância ao princípio de <b>unidade de tesouraria</b>, vedada qualquer fragmentação para criação de caixas especiais.' },
    v35: { r: 'Lei 4.320/1964, arts. 35, I, e 39 (caput)', u: L, t: 'Artigo 35. Pertencem ao exercício financeiro: I - as receitas nêle <b>arrecadadas</b> […].<br>Artigo 39. Os créditos da Fazenda Pública, de natureza tributária ou não tributária, serão escriturados como receita do exercício em que forem <b>arrecadados</b>, nas respectivas rubricas orçamentárias.' },
    v6: { r: 'Lei 4.320/1964, art. 6º, caput e § 1º', u: L, t: 'Artigo 6º Tôdas as receitas e despesas constarão da Lei de Orçamento <b>pelos seus totais, vedadas quaisquer deduções</b>.<br>§ 1º As cotas de receitas que uma entidade pública deva transferir a outra incluir-se-ão, <b>como despesa</b>, no orçamento da entidade obrigada à transferência e, <b>como receita</b>, no orçamento da que as deva receber.' }
  },
  lei: [['v57'], ['v11'], [], ['v53', 'v35'], ['v6']],
  subs: [['ing', 'Orçamentária e extraorçamentária'], ['cat', 'Categorias e origens'], ['cod', 'Código e fonte de recursos'], ['eta', 'Etapas'], ['pat', 'Efeito patrimonial e registro']],
  tec: [],
  cards: [
    { id: 'rc-c1', f: 'Receita arrecadada, mas não prevista?', v: 'Em regra, é <b>orçamentária</b>' },
    { id: 'rc-c2', f: 'Exemplos de ingresso extraorçamentário?', v: '• <b>Caução</b><br>• <b>Consignação</b><br>• <b>ARO</b>' },
    { id: 'rc-c3', f: 'Superávit financeiro é receita nova?', v: '<b>Não</b><br>É saldo que já existia' },
    { id: 'rc-c4', f: 'Origens da receita de capital?', v: '• Operações de crédito<br>• Alienação de bens<br>• Amortização de empréstimos<br>• Transferências<br>• Outras' },
    { id: 'rc-c5', f: 'Empréstimo concedido: juros × principal?', v: '• Juros: <b>corrente</b><br>• Principal: <b>capital</b>' },
    { id: 'rc-c6', f: 'O que informam os três primeiros dígitos?', v: '<b>Categoria</b>, <b>origem</b> e <b>espécie</b>' },
    { id: 'rc-c7', f: 'Tipos 1, 2 e 3 da receita?', v: '• 1: <b>principal</b><br>• 2: <b>multas e juros</b><br>• 3: <b>dívida ativa</b>' },
    { id: 'rc-c8', f: 'Para que serve a fonte de recursos?', v: 'Agrupar receitas com as <b>mesmas regras de uso</b>' },
    { id: 'rc-c9', f: 'Quais são as etapas da receita?', v: '<b>Previsão → lançamento → arrecadação → recolhimento</b>' },
    { id: 'rc-c10', f: 'Quando se reconhece a receita orçamentária?', v: 'Na <b>arrecadação</b>' },
    { id: 'rc-c11', f: 'Operação de crédito é receita efetiva?', v: '<b>Não</b><br>A situação líquida não muda' },
    { id: 'rc-c12', f: 'Lançamento orçamentário da arrecadação?', v: '• D: <b>Receita a Realizar</b><br>• C: <b>Receita Realizada</b>' },
    { id: 'rc-c13', f: 'Arrecadação × recolhimento?', v: '• Arrecadação: ao <b>agente ou banco</b><br>• Recolhimento: ao <b>Tesouro</b>' },
    { id: 'rc-c14', f: 'Cota que o ente transfere a outro?', v: 'Entra como <b>despesa</b>, sem deduzir a receita' },
    { id: 'rc-c15', f: 'O que é o lançamento da receita?', v: 'Verificar o crédito e <b>quem deve</b>' }
  ],
  questoes: [
    { id: 'rc-ce01', b: 'Cebraspe', tipo: 'CE', s: 'ing', d: 2, k: 'rc-c1', l: ['v57'], q: 'O imposto arrecadado em valor superior ao previsto na lei orçamentária é classificado como receita orçamentária, inclusive na parte excedente.', gab: 'C', com: 'A falta de <b>previsão</b> não tira da receita arrecadada o caráter orçamentário.' },
    { id: 'rc-ce02', b: 'Cebraspe', tipo: 'CE', s: 'ing', d: 3, k: 'rc-c3', pg: 'x', q: 'O superávit financeiro do exercício anterior, usado para abrir crédito adicional, deve ser registrado como nova receita orçamentária.', gab: 'E', x: ['deve', 'não deve'], com: '<b>O correto seria:</b> trata-se de <b>saldo</b> de recursos que já entraram em exercícios anteriores.' },
    { id: 'rc-ce03', b: 'Cebraspe', tipo: 'CE', s: 'cat', d: 2, k: 'rc-c4', l: ['v11'], q: 'A alienação de bens é uma das origens das receitas de capital.', gab: 'C', com: 'Ela <b>converte em dinheiro</b> um bem que o ente já possuía.' },
    { id: 'rc-ce04', b: 'Cebraspe', tipo: 'CE', s: 'cat', d: 3, k: 'rc-c5', pg: 'c', q: 'Os juros recebidos por empréstimos que o ente concedeu são classificados como receita de capital.', gab: 'E', x: ['de capital', 'corrente'], com: '<b>O correto seria:</b> os juros remuneram o capital. É a <b>amortização</b>, volta do principal, que é receita de capital.' },
    { id: 'rc-ce05', b: 'Cebraspe', tipo: 'CE', s: 'cod', d: 2, k: 'rc-c7', pg: 't', q: 'Na natureza da receita, o tipo “3” identifica a arrecadação do principal da respectiva receita.', gab: 'E', x: ['do principal', 'da dívida ativa'], com: '<b>O correto seria:</b> o principal é identificado pelo tipo <b>“1”</b>.' },
    { id: 'rc-ce06', b: 'Cebraspe', tipo: 'CE', s: 'cod', d: 3, k: 'rc-c8', q: 'A classificação por fonte de recursos agrupa receitas que têm as mesmas normas de aplicação na despesa.', gab: 'C', com: 'Na receita, ela mostra o <b>destino</b>. Na despesa, a <b>origem</b> do dinheiro.' },
    { id: 'rc-ce07', b: 'Cebraspe', tipo: 'CE', s: 'eta', d: 2, k: 'rc-c13', l: ['v53'], pg: 'i', q: 'A transferência dos valores pelos agentes arrecadadores à conta do Tesouro corresponde à etapa da arrecadação.', gab: 'E', x: ['da arrecadação', 'do recolhimento'], com: '<b>O correto seria:</b> na arrecadação, o contribuinte entrega o dinheiro ao <b>agente</b> ou ao banco.' },
    { id: 'rc-ce08', b: 'Cebraspe', tipo: 'CE', s: 'pat', d: 3, k: 'rc-c14', l: ['v6'], pg: 'x', q: 'A cota de receita que o estado deve transferir aos municípios deve ser deduzida da receita no orçamento do estado.', gab: 'E', x: ['deve ser deduzida da receita', 'deve figurar como despesa'], com: '<b>O correto seria:</b> pelo <b>orçamento bruto</b>, receitas e despesas aparecem pelos seus totais.' },
    { id: 'rc-ce09', b: 'Cebraspe', tipo: 'CE', s: 'eta', d: 3, k: 'rc-c10', l: ['v35'], q: 'Uma receita com fato gerador em dezembro de um ano e arrecadada em janeiro do ano seguinte pertence, sob o enfoque orçamentário, ao exercício da arrecadação.', gab: 'C', com: 'No enfoque <b>patrimonial</b>, conta o fato gerador, em dezembro.' },
    { id: 'rc-fgv01', b: 'FGV', tipo: 'ME', s: 'cat', d: 3, k: 'rc-c5', l: ['v11'], pg: 'kkk-k', q: 'Um município arrecadou, em um ano: impostos, R$ 500.000,00; empréstimo tomado, R$ 200.000,00; aluguel de imóveis, R$ 50.000,00; venda de terreno, R$ 80.000,00; e juros de empréstimos que concedeu, R$ 20.000,00. As receitas correntes somaram:',
      alt: ['R$ 500.000,00;', 'R$ 520.000,00;', 'R$ 550.000,00;', 'R$ 570.000,00;', 'R$ 650.000,00.'], gab: 3, com: '500 + 50 + 20 = <b>570 mil</b>. Empréstimo tomado e venda de terreno são de capital.', ex: ['Contou só os impostos.', 'Esqueceu os aluguéis.', 'Esqueceu os juros.', '', 'Incluiu a venda do terreno.'] },
    { id: 'rc-fgv02', b: 'FGV', tipo: 'ME', s: 'ing', d: 3, k: 'rc-c2', l: ['v57'], pg: '-xxxx', q: 'Para garantir a execução de um contrato, uma construtora depositou R$ 30.000,00 em dinheiro no caixa do estado. O valor será devolvido se ela cumprir o contrato. Na entrada, esse dinheiro é:',
      alt: ['ingresso extraorçamentário;', 'receita de capital, por vir de contrato;', 'receita corrente, por reforçar o caixa;', 'receita orçamentária, por não estar prevista;', 'operação de crédito.'], gab: 0, com: 'O estado é só <b>depositário</b> do valor.', ex: ['', 'O valor é apenas uma garantia.', 'O valor pertence a terceiro.', 'A regra não alcança as entradas compensatórias.', 'O estado não tomou empréstimo.'] },
    { id: 'rc-fgv03', b: 'FGV', tipo: 'ME', s: 'pat', d: 3, k: 'rc-c11', l: ['v11'], pg: 'xxx-x', q: 'Um estado recebeu R$ 1.000.000,00 de um empréstimo bancário de longo prazo, autorizado em lei. No momento do ingresso, a receita é:',
      alt: ['corrente e efetiva;', 'corrente e não efetiva;', 'de capital e efetiva;', 'de capital e não efetiva;', 'extraorçamentária e não efetiva.'], gab: 3, com: 'O caixa sobe, e a <b>dívida</b> sobe no mesmo valor.', ex: ['É de capital e não muda a situação líquida.', 'Constituição de dívida é receita de capital.', 'A situação líquida não aumenta.', '', 'Só a antecipação de receita é extraorçamentária.'] },
    { id: 'rc-fgv04', b: 'FGV', tipo: 'ME', s: 'eta', d: 2, k: 'rc-c15', l: ['v53'], pg: 'c-ccc', q: 'A prefeitura calculou o IPTU de cada imóvel, identificou os proprietários e enviou os carnês. Ninguém pagou ainda. A etapa da receita já realizada, depois da previsão, foi a de:',
      alt: ['arrecadação;', 'lançamento;', 'recolhimento;', 'liquidação;', 'empenho.'], gab: 1, com: 'Ela identifica <b>quem deve</b> e <b>quanto</b>.', ex: ['Exige a entrega do dinheiro.', '', 'Exige o envio do valor ao Tesouro.', 'É etapa da despesa.', 'É etapa da despesa.'] },
    { id: 'rc-fgv05', b: 'FGV', tipo: 'ME', s: 'pat', d: 3, k: 'rc-c12', pg: 'icci-', q: 'O ente arrecadou taxa que estava prevista no orçamento. No registro de natureza orçamentária, deve-se:',
      alt: ['debitar Receita Realizada e creditar Receita a Realizar;', 'debitar Caixa e creditar Tributos a Receber;', 'debitar Caixa e creditar Receita Realizada;', 'debitar Receita Realizada e creditar Caixa;', 'debitar Receita a Realizar e creditar Receita Realizada.'], gab: 4, com: 'As contas orçamentárias da <b>execução</b> ficam na classe 6.', ex: ['O débito e o crédito estão invertidos.', 'Esse registro é de natureza patrimonial.', 'Mistura naturezas de informação diferentes.', 'Mistura naturezas de informação e inverte o registro.', ''] },
    { id: 'rc-fgv06', b: 'FGV', tipo: 'ME', s: 'eta', d: 3, k: 'rc-c10', l: ['v35'], pg: 'kk-kk', q: 'Em dezembro, um município lançou R$ 90.000,00 de um imposto. Os contribuintes pagaram R$ 60.000,00 aos bancos em dezembro e R$ 30.000,00 em janeiro. Dos R$ 60.000,00, os bancos repassaram R$ 45.000,00 ao Tesouro ainda em dezembro. A receita orçamentária de dezembro foi de:',
      alt: ['R$ 30.000,00;', 'R$ 45.000,00;', 'R$ 60.000,00;', 'R$ 75.000,00;', 'R$ 90.000,00.'], gab: 2, com: 'Conta o que foi <b>arrecadado</b> pelos bancos, e não o que chegou ao Tesouro.', ex: ['É a parte arrecadada em janeiro.', 'É a parte recolhida em dezembro.', '', 'Soma o recolhido em dezembro com o arrecadado em janeiro.', 'É o valor lançado.'] },
    { id: 'rc-fgv07', b: 'FGV', tipo: 'ME', s: 'cod', d: 3, k: 'rc-c7', pg: 'xx-xx', q: 'Um contribuinte pagou, em atraso, o imposto que já estava inscrito em dívida ativa. O código da natureza da receita referente ao valor inscrito será:',
      alt: ['de outra origem, a das outras receitas correntes;', 'o mesmo do imposto, com o tipo 1;', 'o mesmo do imposto, com o tipo 3;', 'de receita de capital, com o tipo 3;', 'o mesmo do imposto, com o tipo 2.'], gab: 2, com: 'Muda só o <b>último dígito</b>.', ex: ['A dívida ativa segue a origem da receita.', 'O tipo 1 indica o principal.', '', 'A categoria do imposto não muda.', 'O tipo 2 indica multas e juros.'] },
    { id: 'rc-fcc01', b: 'FCC', tipo: 'ME', s: 'eta', d: 1, k: 'rc-c9', pg: '-iiic', q: 'As etapas da receita orçamentária, na ordem, são',
      alt: ['previsão, lançamento, arrecadação e recolhimento.', 'lançamento, previsão, arrecadação e recolhimento.', 'previsão, lançamento, recolhimento e arrecadação.', 'previsão, arrecadação, lançamento e recolhimento.', 'fixação, empenho, liquidação e pagamento.'], gab: 0, com: 'Algumas receitas <b>pulam</b> etapas, como a doação em dinheiro.', ex: ['', 'A previsão vem primeiro.', 'A arrecadação vem antes do recolhimento.', 'O lançamento vem antes da arrecadação.', 'São etapas da despesa.'] },
    { id: 'rc-fcc02', b: 'FCC', tipo: 'ME', s: 'cat', d: 2, k: 'rc-c4', l: ['v11'], pg: 'mmm-m', q: 'É receita de capital',
      alt: ['a receita de contribuições.', 'a receita patrimonial.', 'a receita de serviços.', 'a operação de crédito.', 'a receita agropecuária.'], gab: 3, com: 'Ela vem da <b>constituição de dívida</b>.', ex: ['É receita corrente.', 'É receita corrente.', 'É receita corrente.', '', 'É receita corrente.'] },
    { id: 'rc-fcc03', b: 'FCC', tipo: 'ME', s: 'cod', d: 2, k: 'rc-c6', pg: 'c-xcx', q: 'Na codificação da natureza da receita, o segundo dígito identifica a',
      alt: ['categoria econômica.', 'origem.', 'fonte de recursos.', 'espécie.', 'unidade orçamentária.'], gab: 1, com: 'A origem detalha a <b>categoria econômica</b>.', ex: ['É o primeiro dígito.', '', 'É outra classificação.', 'É o terceiro dígito.', 'É classificação da despesa.'] },
    { id: 'rc-fcc04', b: 'FCC', tipo: 'ME', s: 'ing', d: 2, k: 'rc-c2', l: ['v57'], pg: 'mmmm-', q: 'É ingresso extraorçamentário a',
      alt: ['multa de trânsito arrecadada.', 'transferência recebida para pagar pessoal.', 'taxa de coleta de lixo.', 'venda de um veículo oficial.', 'retenção em folha a repassar a terceiros.'], gab: 4, com: 'Na <b>consignação</b>, o ente retém um valor para repassar a terceiro.', ex: ['Pertence ao ente.', 'É receita corrente.', 'Pertence ao ente.', 'É receita de capital.', ''] },
    { id: 'rc-fcc05', b: 'FCC', tipo: 'ME', s: 'eta', d: 3, k: 'rc-c13', l: ['v53'], pg: 'cx-cc', q: 'A unidade de tesouraria, exigida na etapa do recolhimento, significa que',
      alt: ['só um imposto pode ser cobrado por ano.', 'cada órgão deve manter caixa próprio.', 'é vedada a fragmentação para criar caixas especiais.', 'toda receita deve ser lançada.', 'a receita deve ser igual à despesa.'], gab: 2, com: 'O caixa <b>único</b> facilita o controle do dinheiro.', ex: ['A regra trata do caixa.', 'A lei proíbe essa fragmentação.', '', 'A regra trata do recolhimento.', 'Essa é a ideia de equilíbrio.'] },
    { id: 'rc-fcc06', b: 'FCC', tipo: 'ME', s: 'pat', d: 2, k: 'rc-c11', pg: '-xxxx', q: 'Receita orçamentária não efetiva é aquela que, no momento do reconhecimento,',
      alt: ['não altera a situação líquida.', 'diminui a situação líquida.', 'aumenta a situação líquida.', 'não entra no caixa.', 'não consta do orçamento por ser de terceiros.'], gab: 0, com: 'Ex.: <b>operação de crédito</b>.', ex: ['', 'Receita não gera essa redução.', 'Essa é a efetiva.', 'Há entrada de dinheiro.', 'Essa é a extraorçamentária.'] },
    { id: 'rc-fcc07', b: 'FCC', tipo: 'ME', s: 'cat', d: 3, k: 'rc-c4', l: ['v11'], pg: 'xxx-c', q: 'O dinheiro recebido de outro ente, destinado à construção de uma escola, é',
      alt: ['receita tributária.', 'transferência corrente.', 'receita patrimonial.', 'transferência de capital.', 'operação de crédito.'], gab: 3, com: 'O que define a categoria é a <b>despesa</b> a ser atendida.', ex: ['Não vem de tributo cobrado pelo ente.', 'Obra é despesa de capital.', 'Não vem do uso de um bem do ente.', '', 'O ente não tomou empréstimo.'] },
    { id: 'rc-fcc08', b: 'FCC', tipo: 'ME', s: 'pat', d: 3, k: 'rc-c14', l: ['v6'], pg: 'c-xcc', q: 'A inclusão das receitas no orçamento pelos seus totais, vedadas quaisquer deduções, atende ao princípio',
      alt: ['da exclusividade.', 'do orçamento bruto.', 'da anualidade.', 'da unidade.', 'do equilíbrio.'], gab: 1, com: 'A parte a <b>transferir</b> a outro ente aparece como despesa.', ex: ['Trata do conteúdo da lei orçamentária.', '', 'Trata do período do orçamento.', 'Trata de haver um só orçamento por ente.', 'Trata da relação entre receitas e despesas.'] }
  ]
});
})();
