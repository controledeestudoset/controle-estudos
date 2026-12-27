/* Central de Estudos — Contabilidade Geral › Regime de competência e apuração. Conteúdo autoral; ids FIXOS. */
(() => {
const S = 'https://www.planalto.gov.br/ccivil_03/leis/l6404compilada.htm';
centralAdd({
  id: 'cg-competencia', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Lei 6.404/1976, arts. 175, 177 e 187, § 1º, conferidos no Planalto; ajustes e encerramento em resumo nosso, conferidos em material de estudo; exemplos e questões próprios',
  resumo: [
    { t: '📅 Competência e caixa', ini: 'há dois jeitos de dizer a que mês pertence uma receita ou uma despesa.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Competência</th><th>Caixa</th></tr></thead><tbody>
      <tr><td><b>Conta quando</b></td><td>O fato <b>acontece</b></td><td>O dinheiro <b>entra ou sai</b></td></tr>
      <tr><td><b>Receita</b></td><td>Foi <b>ganha</b></td><td>Foi <b>recebida</b></td></tr>
      <tr><td><b>Despesa</b></td><td>Foi <b>gerada</b></td><td>Foi <b>paga</b></td></tr></tbody></table></div>
      <p><b>A Lei das S.A. manda usar a competência.</b></p>
      <p><b>Exemplo:</b> a oficina consertou um carro em março, por R$ 800. O cliente pagou em abril.</p>
      <ul><li>competência: receita de <b>março</b>;</li><li>caixa: receita de <b>abril</b>.</li></ul>
      <p><b>Receita e despesa andam juntas:</b> a despesa que ajudou a gerar a receita entra no <b>mesmo período</b>.</p>` },
    { t: '⏩ Pago ou recebido antes', ini: 'o dinheiro pode andar antes do fato. Nesse caso, ainda não há despesa nem receita.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Situação</th><th>Conta</th><th>Grupo</th></tr></thead><tbody>
      <tr><td><b>Paguei</b> antes</td><td>Despesa <b>antecipada</b></td><td><b>Ativo</b></td></tr>
      <tr><td><b>Recebi</b> antes</td><td><b>Adian&shy;tamento</b> de cliente</td><td><b>Passivo</b></td></tr></tbody></table></div>
      <p><b>Com o passar do tempo,</b> uma parte vira despesa ou receita a cada mês.</p>
      <p><b>Exemplo:</b> seguro de um ano, de R$ 2.400, pago e iniciado em 1º de outubro.</p>
      <ul><li>por mês: 2.400 ÷ 12 = <b>200</b>;</li><li>despesa até 31 de dezembro: 3 × 200 = <b>600</b>;</li><li>sobra no ativo: <b>1.800</b>.</li></ul>` },
    { t: '⏪ Aconteceu e ainda não foi pago', ini: 'agora é o contrário: o fato aconteceu, e o dinheiro vem depois.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Situação</th><th>Débito</th><th>Crédito</th></tr></thead><tbody>
      <tr><td><b>Devo</b> o salário do mês</td><td><b>Despesa</b> de salários</td><td>Salários a <b>pagar</b></td></tr>
      <tr><td><b>Ganhei</b> juros e não recebi</td><td>Juros a <b>receber</b></td><td><b>Receita</b> de juros</td></tr></tbody></table></div>
      <p><b>No mês seguinte,</b> o pagamento só baixa a <b>obrigação</b>. Não há nova despesa.</p>
      <p><b>13º salário e férias:</b> a despesa é lançada <b>um pouco por mês</b>, e não só no pagamento.</p>
      <p><b>Despesa sem saída de dinheiro:</b> a <b>depreciação</b> entra na competência e nunca aparece no caixa.</p>` },
    { t: '🏁 Encerramento do resultado', ini: 'no fim do período, receitas e despesas são zeradas. Assim, o próximo começa limpo.', h: `
      <p><b>O exercício social</b> dura <b>1 ano</b>, e o estatuto diz quando termina. Na <b>criação</b> da empresa ou na mudança do <b>estatuto</b>, pode ter outra duração.</p>
      <p><b>O caminho:</b></p>
      <ol><li>zerar as <b>receitas</b>: débito na receita, crédito no resultado;</li><li>zerar as <b>despesas</b>: débito no resultado, crédito na despesa;</li><li>ver a <b>diferença</b>;</li><li>levar para o <b>patrimônio líquido</b>.</li></ol>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Saldo do resultado</th><th>Significa</th></tr></thead><tbody>
      <tr><td><b>Credor</b></td><td><b>Lucro</b></td></tr>
      <tr><td><b>Devedor</b></td><td><b>Prejuízo</b></td></tr></tbody></table></div>
      <p><b>As contas do balanço</b> (caixa, estoque, fornecedores) <b>não</b> são zeradas.</p>
      <p><b>Antes de zerar,</b> é preciso fazer os <b>ajustes</b>: depreciação, seguros, salários e juros.</p>` },
    { t: '🧮 A conta da prova', ini: 'a banca mistura datas para confundir. Separe antes de somar.', h: `
      <p><b>Faça três perguntas para cada item:</b></p>
      <ol><li>é receita ou despesa, ou só <b>troca</b> no balanço?</li><li><b>quando</b> o fato aconteceu?</li><li>quanto pertence a <b>este</b> período?</li></ol>
      <p><b>Exemplo, em maio:</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Fato</th><th>Compe&shy;tência</th><th>Caixa</th></tr></thead><tbody>
      <tr><td>Serviço feito, recebe em junho: 5.000</td><td>+5.000</td><td>0</td></tr>
      <tr><td>Recebeu serviço de abril: 3.000</td><td>0</td><td>+3.000</td></tr>
      <tr><td>Aluguel de maio, paga em junho: 1.200</td><td>−1.200</td><td>0</td></tr>
      <tr><td>Pagou a luz de maio: 300</td><td>−300</td><td>−300</td></tr>
      <tr><td><b>Resultado</b></td><td><b>3.500</b></td><td><b>2.700</b></td></tr></tbody></table></div>
      <p><b>Não são receita:</b> empréstimo recebido e capital dos sócios. <b>Não são despesa:</b> compra de máquina e pagamento de dívida.</p>` }
  ],
  bizus: ['Competência olha o fato; caixa olha o dinheiro.', 'Paguei antes, ativo; recebi antes, passivo.', 'Pagar no mês seguinte não é nova despesa.', 'Resultado credor é lucro.', 'Empréstimo não é receita.'],
  jogos: [
    { id: 'jc-j1', tipo: 'liga', t: 'Aula dada em maio e paga em junho', op: ['Maio', 'Junho'], itens: [
      { q: 'Receita pelo caixa', r: 1, e: 'O dinheiro entrou em junho.' }, { q: 'Receita pela competência', r: 0, e: 'O serviço foi feito em maio.' }] },
    { id: 'jc-j2', tipo: 'liga', t: 'Ativo ou passivo?', op: ['Ativo', 'Passivo'], itens: [
      { q: 'Cliente pagou antes da entrega', r: 1, e: 'A empresa deve a entrega.' }, { q: 'Empresa pagou o seguro do ano', r: 0, e: 'Tem direito à cobertura.' }] },
    { id: 'jc-j3', tipo: 'liga', t: 'O que ocorre em julho, com o salário de junho?', op: ['Nova despesa', 'Baixa da obrigação'], itens: [
      { q: 'Pagar o salário de junho', r: 1, e: 'A despesa ficou em junho.' }, { q: 'Lançar o salário de julho', r: 0, e: 'É outro mês de trabalho.' }] },
    { id: 'jc-j4', tipo: 'liga', t: 'É zerada no encerramento?', op: ['É', 'Não é'], itens: [
      { q: 'Estoques', r: 1, e: 'É conta do balanço.' }, { q: 'Receita de vendas', r: 0, e: 'É conta de resultado.' }] },
    { id: 'jc-j5', tipo: 'liga', t: 'É receita ou despesa do período?', op: ['Sim', 'Não'], itens: [
      { q: 'Empréstimo recebido do banco', r: 1, e: 'Sobe o caixa e surge a dívida.' }, { q: 'Depreciação do mês', r: 0, e: 'É despesa sem saída de dinheiro.' }] }
  ],
  fonte: {
    s177: { r: 'Lei 6.404/1976, art. 177, caput', u: S, t: 'Artigo 177. A escrituração da companhia será mantida em registros permanentes […], devendo observar métodos ou critérios contábeis uniformes no tempo e registrar as mutações patrimoniais segundo o <b>regime de competência</b>.' },
    s187: { r: 'Lei 6.404/1976, art. 187, § 1º', u: S, t: '§ 1º Na determinação do resultado do exercício serão computados: a) as receitas e os rendimentos <b>ganhos</b> no período, <b>independentemente da sua realização em moeda</b>; e b) os custos, despesas, encargos e perdas, <b>pagos ou incorridos</b>, correspondentes a essas receitas e rendimentos.' },
    s175: { r: 'Lei 6.404/1976, art. 175', u: S, t: 'Artigo 175. O exercício social terá duração de <b>1 (um) ano</b> e a data do término será fixada no <b>estatuto</b>. Parágrafo único. Na <b>constituição</b> da companhia e nos casos de <b>alteração estatutária</b> o exercício social poderá ter <b>duração diversa</b>.' }
  },
  lei: [['s177', 's187'], [], [], ['s175'], []],
  subs: [['reg', 'Competência e caixa'], ['ant', 'Pago ou recebido antes'], ['pro', 'Ainda não pago'], ['enc', 'Encerramento'], ['cal', 'A conta da prova']],
  tec: [],
  cards: [
    { id: 'jc-c1', f: 'Competência × caixa?', v: '• Competência: quando o <b>fato</b> ocorre<br>• Caixa: quando o <b>dinheiro</b> anda' },
    { id: 'jc-c2', f: 'Qual regime a Lei das S.A. manda usar?', v: '<b>Competência</b>' },
    { id: 'jc-c3', f: 'Despesa paga antes: onde fica?', v: 'No <b>ativo</b>' },
    { id: 'jc-c4', f: 'Valor recebido antes: onde fica?', v: 'No <b>passivo</b>' },
    { id: 'jc-c5', f: 'Como achar a despesa do seguro no período?', v: 'Total ÷ meses × <b>meses que passaram</b>' },
    { id: 'jc-c6', f: 'Despesa do mês ainda não paga?', v: 'Débito em <b>despesa</b><br>Crédito em <b>a pagar</b>' },
    { id: 'jc-c7', f: 'Pagar em julho o salário de junho?', v: 'Só <b>baixa</b> a obrigação' },
    { id: 'jc-c8', f: 'Depreciação: competência ou caixa?', v: 'Só na <b>competência</b>' },
    { id: 'jc-c9', f: 'Duração do exercício social?', v: '<b>1 ano</b><br>Pode mudar na criação ou no estatuto' },
    { id: 'jc-c10', f: 'Como zerar uma receita?', v: '<b>Débito</b> na receita<br>Crédito no resultado' },
    { id: 'jc-c11', f: 'Resultado com saldo credor?', v: '<b>Lucro</b>' },
    { id: 'jc-c12', f: 'Quais contas não são zeradas?', v: 'As do <b>balanço</b>' },
    { id: 'jc-c13', f: 'Empréstimo recebido é receita?', v: '<b>Não</b>' },
    { id: 'jc-c14', f: 'Conta do resultado por competência?', v: 'Receitas <b>ganhas</b> − despesas <b>geradas</b>' }
  ],
  questoes: [
    { id: 'jc-ce01', b: 'Cebraspe', tipo: 'CE', s: 'reg', d: 2, k: 'jc-c1', l: ['s187'], q: 'No regime de competência, a receita é reconhecida no período em que é ganha, mesmo que ainda não tenha sido recebida.', gab: 'C', com: 'O <b>recebimento</b> só importa no regime de caixa.' },
    { id: 'jc-ce02', b: 'Cebraspe', tipo: 'CE', s: 'reg', d: 3, k: 'jc-c2', l: ['s177'], pg: 't', q: 'A Lei das S.A. determina que as companhias registrem as mutações patrimoniais pelo regime de caixa.', gab: 'E', x: ['caixa', 'competência'], com: '<b>O correto seria:</b> o caixa aparece na demonstração dos <b>fluxos de caixa</b>.' },
    { id: 'jc-ce03', b: 'Cebraspe', tipo: 'CE', s: 'ant', d: 3, k: 'jc-c4', q: 'O valor recebido de um cliente antes da entrega do produto é registrado no passivo.', gab: 'C', com: 'A empresa ainda <b>deve</b> a entrega.' },
    { id: 'jc-ce04', b: 'Cebraspe', tipo: 'CE', s: 'ant', d: 3, k: 'jc-c3', pg: 'r', q: 'O seguro pago hoje para cobrir os próximos doze meses é, no momento do pagamento, uma despesa do mês.', gab: 'E', x: ['despesa do mês', 'despesa antecipada, registrada no ativo'], com: '<b>O correto seria:</b> a despesa surge <b>mês a mês</b>.' },
    { id: 'jc-ce05', b: 'Cebraspe', tipo: 'CE', s: 'pro', d: 3, k: 'jc-c7', pg: 'c', q: 'O pagamento, em julho, da conta de luz de junho já registrada gera despesa em julho.', gab: 'E', x: ['gera despesa em', 'não gera despesa em'], com: '<b>O correto seria:</b> a despesa pertence a <b>junho</b>.' },
    { id: 'jc-ce06', b: 'Cebraspe', tipo: 'CE', s: 'pro', d: 3, k: 'jc-c8', q: 'A depreciação reduz o resultado pelo regime de competência, embora não provoque saída de caixa.', gab: 'C', com: 'O dinheiro saiu na <b>compra</b> do bem.' },
    { id: 'jc-ce07', b: 'Cebraspe', tipo: 'CE', s: 'enc', d: 3, k: 'jc-c10', pg: 'x', q: 'No encerramento, as contas de receita são zeradas com lançamento a crédito nelas.', gab: 'E', x: ['crédito', 'débito'], com: '<b>O correto seria:</b> a receita tem saldo credor, e o lançamento deve ser <b>contrário</b>.' },
    { id: 'jc-ce08', b: 'Cebraspe', tipo: 'CE', s: 'enc', d: 3, k: 'jc-c9', l: ['s175'], q: 'No ano em que a companhia é criada, o exercício social pode durar menos de um ano.', gab: 'C', com: 'A <b>alteração</b> do estatuto também permite outra duração.' },
    { id: 'jc-ce09', b: 'Cebraspe', tipo: 'CE', s: 'cal', d: 3, k: 'jc-c13', pg: 'i', q: 'O empréstimo recebido do banco aumenta o resultado do período em que o dinheiro entrou.', gab: 'E', x: ['aumenta', 'não altera'], com: '<b>O correto seria:</b> sobem o caixa e a <b>dívida</b>.' },
    { id: 'jc-fgv01', b: 'FGV', tipo: 'ME', s: 'ant', d: 3, k: 'jc-c5', pg: 'cc-cc', q: 'Em 1º de agosto, uma escola pagou R$ 3.600 por um seguro de 12 meses, que começou no mesmo dia. A despesa com o seguro no ano que termina em 31 de dezembro é:',
      alt: ['300;', '1.200;', '1.500;', '2.100;', '3.600.'], gab: 2, com: 'São <b>5 meses</b>: 5 × 300.', ex: ['É a despesa de um mês.', 'São cinco meses, e não quatro.', '', 'É o que sobra no ativo.', 'É o valor do seguro inteiro.'] },
    { id: 'jc-fgv02', b: 'FGV', tipo: 'ME', s: 'cal', d: 3, k: 'jc-c14', l: ['s187'], pg: 'ccc-c', q: 'Em março, uma oficina fez serviços de R$ 9.000, dos quais recebeu R$ 4.000. As despesas do mês foram de R$ 5.500, e só R$ 2.000 foram pagos. O resultado de março, por competência, é:',
      alt: ['prejuízo de 1.500;', 'lucro de 2.000;', 'lucro de 5.000;', 'lucro de 3.500;', 'lucro de 7.000.'], gab: 3, com: '9.000 − 5.500 = <b>3.500</b>.', ex: ['Misturou receita recebida com despesa gerada.', 'É o resultado pelo caixa.', 'É a receita que falta receber.', '', 'Falta a despesa ainda não paga.'] },
    { id: 'jc-fgv03', b: 'FGV', tipo: 'ME', s: 'reg', d: 3, k: 'jc-c1', pg: 'c-ccc', q: 'Uma dentista atendeu um paciente em novembro. O paciente pagou em janeiro. A receita pertence:',
      alt: ['a janeiro, nos dois regimes;', 'a novembro, na competência, e a janeiro, no caixa;', 'a novembro, nos dois regimes;', 'a janeiro, na competência, e a novembro, no caixa;', 'a dezembro, por ser o fim do ano.'], gab: 1, com: 'O mês do <b>serviço</b> define a competência.', ex: ['Na competência, vale o serviço.', '', 'No caixa, vale o recebimento.', 'Está trocado.', 'O fim do ano não muda a regra.'] },
    { id: 'jc-fgv04', b: 'FGV', tipo: 'ME', s: 'pro', d: 3, k: 'jc-c6', pg: 'cccc-', q: 'Os salários de dezembro, de R$ 12.000, serão pagos em 5 de janeiro. Em 31 de dezembro, a empresa deve:',
      alt: ['não fazer nada, pois não houve pagamento;', 'debitar Despesa antecipada e creditar Salários a pagar;', 'debitar Salários a pagar e creditar Caixa;', 'debitar Despesa de salários e creditar Caixa;', 'debitar Despesa de salários e creditar Salários a pagar.'], gab: 4, com: 'A despesa é de <b>dezembro</b>.', ex: ['A despesa já aconteceu.', 'O trabalho já foi feito.', 'É o lançamento do pagamento.', 'O dinheiro ainda não saiu.', ''] },
    { id: 'jc-fgv05', b: 'FGV', tipo: 'ME', s: 'enc', d: 3, k: 'jc-c11', pg: 'cc-cc', q: 'Depois do encerramento de todas as receitas e despesas do ano, a conta de resultado ficou com saldo devedor de R$ 6.000. Isso quer dizer que a empresa teve:',
      alt: ['lucro de 6.000;', 'caixa de 6.000;', 'prejuízo de 6.000;', 'receita de 6.000;', 'dívida de 6.000 com bancos.'], gab: 2, com: 'As <b>despesas</b> entram a débito nessa conta.', ex: ['O lucro aparece com saldo credor.', 'A conta não mostra dinheiro.', '', 'O saldo é a diferença, e não a receita.', 'A conta não mostra dívidas.'] },
    { id: 'jc-fgv06', b: 'FGV', tipo: 'ME', s: 'cal', d: 3, k: 'jc-c13', pg: '-cccc', q: 'Em junho, uma loja recebeu R$ 20.000 de empréstimo, R$ 10.000 de capital dos sócios e fez vendas a prazo de R$ 7.000. A receita de junho, por competência, é:',
      alt: ['7.000;', '17.000;', '27.000;', 'zero;', '37.000.'], gab: 0, com: 'Só a <b>venda</b> é receita.', ex: ['', 'O capital não é receita.', 'O empréstimo não é receita.', 'A venda a prazo já é receita.', 'O empréstimo e o capital não são receita.'] },
    { id: 'jc-fgv07', b: 'FGV', tipo: 'ME', s: 'ant', d: 3, k: 'jc-c4', pg: 'ccc-c', q: 'Um curso recebeu, em 1º de novembro, R$ 6.000 por aulas que serão dadas de novembro a abril, em partes iguais. Em 31 de dezembro, o saldo do passivo e a receita do ano são:',
      alt: ['2.000 e 4.000;', '6.000 e zero;', 'zero e 6.000;', '4.000 e 2.000;', '5.000 e 1.000.'], gab: 3, com: 'São <b>6 meses</b> de 1.000, e 2 já passaram.', ex: ['Está trocado.', 'Duas partes já foram ganhas.', 'Faltam quatro meses de aula.', '', 'Já passaram dois meses.'] },
    { id: 'jc-fcc01', b: 'FCC', tipo: 'ME', s: 'reg', d: 2, k: 'jc-c2', l: ['s177'], pg: 'c-ccc', q: 'A escrituração das companhias deve registrar as mutações patrimoniais segundo o regime',
      alt: ['de caixa.', 'de competência.', 'misto.', 'orçamentário.', 'de estimativa.'], gab: 1, com: 'Está no <b>art. 177</b> da Lei das S.A.', ex: ['Ele segue o dinheiro.', '', 'Ele não é o da lei.', 'Ele trata do orçamento público.', 'Ele não é o da lei.'] },
    { id: 'jc-fcc02', b: 'FCC', tipo: 'ME', s: 'ant', d: 2, k: 'jc-c3', pg: 'cccc-', q: 'O aluguel pago antes do período de uso é registrado, no pagamento, como',
      alt: ['despesa do mês do pagamento.', 'passivo.', 'receita.', 'patrimônio líquido.', 'ativo.'], gab: 4, com: 'A empresa tem o <b>direito</b> de usar o imóvel.', ex: ['O uso ainda não ocorreu.', 'Nada ficou a pagar.', 'Houve saída de dinheiro.', 'Os sócios não participaram.', ''] },
    { id: 'jc-fcc03', b: 'FCC', tipo: 'ME', s: 'enc', d: 3, k: 'jc-c12', pg: 'cc-cc', q: 'No encerramento do exercício, não é zerada a conta',
      alt: ['Despesa de aluguel.', 'Receita de serviços.', 'Fornecedores.', 'Despesa de juros.', 'Custo das mercadorias vendidas.'], gab: 2, com: 'Ela é do <b>balanço</b>.', ex: ['É conta de resultado.', 'É conta de resultado.', '', 'É conta de resultado.', 'É conta de resultado.'] },
    { id: 'jc-fcc04', b: 'FCC', tipo: 'ME', s: 'enc', d: 3, k: 'jc-c11', pg: '-cccc', q: 'As receitas do ano somaram R$ 80.000, e as despesas, R$ 65.000. Após o encerramento, a conta de resultado tem saldo',
      alt: ['credor de R$ 15.000.', 'devedor de R$ 15.000.', 'credor de R$ 65.000.', 'credor de R$ 80.000.', 'devedor de R$ 145.000.'], gab: 0, com: '80.000 − 65.000 = <b>15.000</b>.', ex: ['', 'As receitas são maiores.', 'É o total das despesas.', 'É o total das receitas.', 'A conta é uma subtração.'] },
    { id: 'jc-fcc05', b: 'FCC', tipo: 'ME', s: 'cal', d: 3, k: 'jc-c14', pg: 'ccc-c', q: 'Uma empresa prestou serviços de R$ 15.000 em maio, para receber em junho. Pagou em maio R$ 4.000 de aluguel de abril e registrou R$ 6.000 de despesas de maio a pagar. O resultado de maio, por competência, é',
      alt: ['prejuízo de R$ 4.000.', 'lucro de R$ 5.000.', 'lucro de R$ 6.000.', 'lucro de R$ 9.000.', 'lucro de R$ 11.000.'], gab: 3, com: '15.000 − 6.000 = <b>9.000</b>.', ex: ['É o resultado pelo caixa.', 'Descontou também o aluguel de abril.', 'É o total das despesas de maio.', '', 'O aluguel é de abril, e faltam as despesas de maio.'] },
    { id: 'jc-fcc06', b: 'FCC', tipo: 'ME', s: 'pro', d: 2, k: 'jc-c6', pg: 'c-ccc', q: 'Os juros ganhos em dezembro, que serão recebidos em janeiro, devem ser registrados em dezembro com',
      alt: ['débito em Caixa e crédito em Receita de juros.', 'débito em Juros a receber e crédito em Receita de juros.', 'débito em Despesa de juros e crédito em Juros a pagar.', 'débito em Receita de juros e crédito em Caixa.', 'débito em Caixa e crédito em Juros a receber.'], gab: 1, com: 'A receita foi <b>ganha</b> em dezembro.', ex: ['O dinheiro ainda não entrou.', '', 'A empresa ganhou juros.', 'Os lados estão trocados.', 'É o registro do recebimento.'] },
    { id: 'jc-fcc07', b: 'FCC', tipo: 'ME', s: 'ant', d: 3, k: 'jc-c5', pg: 'ccc-c', q: 'Um seguro de R$ 4.800, com 24 meses de cobertura, foi pago e começou em 1º de outubro. Em 31 de dezembro, o valor que resta no ativo é',
      alt: ['R$ 600.', 'R$ 2.400.', 'R$ 3.600.', 'R$ 4.200.', 'R$ 4.800.'], gab: 3, com: 'São 200 por mês, e <b>3</b> meses já passaram.', ex: ['É a despesa do período.', 'É a metade do seguro.', 'Passaram três meses, e não seis.', '', 'Três meses já viraram despesa.'] },
    { id: 'jc-fcc08', b: 'FCC', tipo: 'ME', s: 'enc', d: 1, k: 'jc-c9', l: ['s175'], pg: 'cccc-', q: 'O exercício social da companhia tem duração, em regra, de',
      alt: ['três meses.', 'seis meses.', 'dois anos.', 'cinco anos.', 'um ano.'], gab: 4, com: 'A data final está no <b>estatuto</b>.', ex: ['A duração é maior.', 'A duração é maior.', 'A duração é menor.', 'A duração é menor.', ''] }
  ]
});
})();
