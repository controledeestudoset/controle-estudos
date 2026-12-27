/* Central de Estudos — Contabilidade Geral › Atos e fatos contábeis. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'cg-fatos', revisado: '2026-12-27',
  fontes: 'Classificação consagrada da contabilidade, em resumo nosso, conferida em material de estudo; exemplos e questões próprios',
  resumo: [
    { t: '🚦 Ato ou fato?', ini: 'nem tudo o que a empresa faz vai para o balanço.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Ato</th><th>Fato</th></tr></thead><tbody>
      <tr><td><b>Muda o patrimônio?</b></td><td><b>Não</b></td><td><b>Sim</b></td></tr>
      <tr><td><b>É lançado?</b></td><td>Não nas contas patri&shy;moniais</td><td><b>Sim</b></td></tr>
      <tr><td><b>Exemplo</b></td><td><b>Assinar</b> contrato, contratar empregado</td><td><b>Comprar</b>, pagar, vender</td></tr></tbody></table></div>
      <p><b>Ato relevante:</b> pode afetar o patrimônio <b>no futuro</b>. Exemplo: dar um <b>aval</b>. Ele pode ser controlado em <b>contas de compensação</b>.</p>
      <p><b>Nem todo fato vem da vontade da empresa.</b> Um <b>incêndio</b> também é fato contábil, pois muda o patrimônio.</p>
      <p><b>A pergunta-chave:</b> mudou algum <b>bem</b>, <b>direito</b>, <b>obrigação</b> ou o patrimônio líquido? Então é <b>fato</b>.</p>` },
    { t: '🔄 Fato permutativo', ini: 'é uma troca. O patrimônio líquido continua com o mesmo valor.', h: `
      <p><b>Também se chama</b> qualitativo ou compensativo.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Troca</th><th>Exemplo</th></tr></thead><tbody>
      <tr><td><b>Ativo</b> por ativo</td><td>Comprar estoque <b>à vista</b></td></tr>
      <tr><td><b>Sobem</b> ativo e passivo</td><td>Comprar estoque <b>a prazo</b></td></tr>
      <tr><td><b>Caem</b> ativo e passivo</td><td><b>Pagar</b> fornecedor</td></tr>
      <tr><td><b>Passivo</b> por passivo</td><td>Descontar o <b>INSS</b> do empregado no salário a pagar</td></tr>
      <tr><td><b>PL</b> por PL</td><td>Aumentar o capital com <b>reservas</b></td></tr></tbody></table></div>
      <p><b>Cuidado:</b> o <b>total do ativo</b> pode mudar. O que não muda é o <b>patrimônio líquido</b>.</p>` },
    { t: '📈 Fato modificativo', ini: 'muda o valor do patrimônio líquido, sem troca.', h: `
      <p><b>Também se chama</b> quantitativo.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tipo</th><th>Efeito no PL</th><th>Exemplo</th></tr></thead><tbody>
      <tr><td><b>Aumen&shy;tativo</b></td><td><b>Sobe</b></td><td>Receber um <b>aluguel</b> do mês</td></tr>
      <tr><td><b>Diminu&shy;tivo</b></td><td><b>Cai</b></td><td>Registrar o <b>salário</b> do mês</td></tr></tbody></table></div>
      <p><b>Onde aparece:</b> em geral, há uma <b>receita</b> ou uma <b>despesa</b>.</p>
      <p><b>Os sócios também mudam o PL:</b></p>
      <ul><li><b>integralizar</b> capital em dinheiro: <b>aumentativo</b>, sem receita;</li><li><b>declarar</b> dividendo: <b>diminutivo</b>, sem despesa.</li></ul>
      <p><b>Perdão de dívida</b> a favor da empresa é aumentativo: o passivo cai, e nada sai do ativo.</p>` },
    { t: '🧩 Fato misto', ini: 'é a troca e a mudança juntas, no mesmo fato.', h: `
      <p><b>Também se chama</b> composto. Há <b>duas</b> partes: uma troca e uma receita ou despesa.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Fato</th><th>PL</th><th>Tipo</th></tr></thead><tbody>
      <tr><td><b>Receber</b> com juros</td><td>Sobe</td><td>Aumentativo</td></tr>
      <tr><td><b>Pagar</b> com desconto</td><td>Sobe</td><td>Aumentativo</td></tr>
      <tr><td><b>Pagar</b> com juros</td><td>Cai</td><td>Diminutivo</td></tr>
      <tr><td><b>Receber</b> dando desconto</td><td>Cai</td><td>Diminutivo</td></tr></tbody></table></div>
      <p><b>Venda com lucro</b> é mista aumentativa. <b>Venda com prejuízo</b> é mista diminutiva.</p>
      <p><b>Exemplo:</b> a loja paga uma dívida de R$ 1.000 com R$ 950.</p>
      <ul><li>passivo: menos 1.000;</li><li>caixa: menos 950;</li><li>PL: <b>mais 50</b>.</li></ul>` },
    { t: '🧮 Como classificar sem errar', ini: 'três perguntas resolvem qualquer questão.', h: `
      <ol><li><b>Mudou o patrimônio?</b> Se não, é <b>ato</b>.</li><li><b>O PL mudou de valor?</b> Se não, é <b>permutativo</b>.</li><li><b>Houve troca junto?</b> Se não, é <b>modificativo</b>. Se sim, é <b>misto</b>.</li></ol>
      <p><b>Três casos que confundem:</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Caso</th><th>É</th><th>Por quê</th></tr></thead><tbody>
      <tr><td><b>Pagar</b> o salário do mês passado</td><td>Permu&shy;tativo</td><td>A despesa já foi lançada</td></tr>
      <tr><td><b>Pagar</b> dividendo já declarado</td><td>Permu&shy;tativo</td><td>O PL caiu na declaração</td></tr>
      <tr><td>Receber <b>adian&shy;tamento</b> de cliente</td><td>Permu&shy;tativo</td><td>Surge uma obrigação</td></tr></tbody></table></div>
      <p><b>Dica:</b> escreva a equação <b>A = P + PL</b> e anote o que sobe e o que cai.</p>` }
  ],
  bizus: ['Mudou o patrimônio? É fato.', 'Permutativo: o PL fica parado.', 'Só receita ou só despesa: modificativo.', 'Juro ou desconto no pagamento: misto.', 'Pagar o que já foi lançado é permuta.'],
  jogos: [
    { id: 'jb-j1', tipo: 'liga', t: 'Ato ou fato?', op: ['Ato', 'Fato'], itens: [
      { q: 'Incêndio no estoque', r: 1, e: 'O patrimônio diminuiu.' }, { q: 'Assinar a contratação de um vendedor', r: 0, e: 'Ainda não há salário a pagar.' }] },
    { id: 'jb-j2', tipo: 'liga', t: 'O PL muda?', op: ['Muda', 'Não muda'], itens: [
      { q: 'Comprar mercadoria a prazo', r: 1, e: 'Sobem ativo e passivo.' }, { q: 'Registrar a conta de luz do mês', r: 0, e: 'É despesa.' }] },
    { id: 'jb-j3', tipo: 'liga', t: 'Aumentativo ou diminutivo?', op: ['Aumentativo', 'Diminutivo'], itens: [
      { q: 'Declarar dividendo', r: 1, e: 'O PL cai.' }, { q: 'Sócio integraliza capital', r: 0, e: 'O PL sobe.' }] },
    { id: 'jb-j4', tipo: 'liga', t: 'Qual misto?', op: ['Aumentativo', 'Diminutivo'], itens: [
      { q: 'Pagar conta com juros', r: 1, e: 'Os juros são despesa.' }, { q: 'Pagar conta com desconto', r: 0, e: 'O desconto obtido é receita.' }] },
    { id: 'jb-j5', tipo: 'liga', t: 'Classifique', op: ['Permutativo', 'Modificativo', 'Misto'], itens: [
      { q: 'Pagar salário do mês passado', r: 0, e: 'A despesa já estava lançada.' }, { q: 'Vender carro com lucro', r: 2, e: 'Há troca e ganho.' }, { q: 'Lançar o salário do mês', r: 1, e: 'Só despesa e obrigação.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['ato', 'Ato ou fato'], ['per', 'Fato permutativo'], ['mod', 'Fato modificativo'], ['mis', 'Fato misto'], ['cla', 'Como classificar']],
  tec: [],
  cards: [
    { id: 'jb-c1', f: 'Ato × fato contábil?', v: '• Ato: <b>não</b> muda o patrimônio<br>• Fato: <b>muda</b>' },
    { id: 'jb-c2', f: 'Onde controlar um ato relevante?', v: 'Em <b>contas de compensação</b>' },
    { id: 'jb-c3', f: 'Incêndio é fato contábil?', v: '<b>Sim</b>, muda o patrimônio' },
    { id: 'jb-c4', f: 'O que é fato permutativo?', v: 'Uma <b>troca</b><br>O PL não muda' },
    { id: 'jb-c5', f: 'No permutativo, o total do ativo pode mudar?', v: '<b>Pode</b><br>Só o PL fica igual' },
    { id: 'jb-c6', f: 'Aumento de capital com reservas?', v: '<b>Permutativo</b>' },
    { id: 'jb-c7', f: 'O que é fato modificativo?', v: 'Muda o <b>PL</b>, sem troca' },
    { id: 'jb-c8', f: 'Integralização de capital em dinheiro?', v: 'Modificativo <b>aumentativo</b>' },
    { id: 'jb-c9', f: 'Declarar × pagar dividendo?', v: '• Declarar: <b>diminutivo</b><br>• Pagar: <b>permutativo</b>' },
    { id: 'jb-c10', f: 'O que é fato misto?', v: '<b>Troca</b> e mudança do PL juntas' },
    { id: 'jb-c11', f: 'Pagar com desconto?', v: 'Misto <b>aumentativo</b>' },
    { id: 'jb-c12', f: 'Pagar com juros?', v: 'Misto <b>diminutivo</b>' },
    { id: 'jb-c13', f: 'Venda com lucro?', v: 'Misto <b>aumentativo</b>' },
    { id: 'jb-c14', f: 'Pagar salário já lançado?', v: '<b>Permutativo</b>' },
    { id: 'jb-c15', f: 'Receber adiantamento de cliente?', v: '<b>Permutativo</b><br>Surge uma obrigação' }
  ],
  questoes: [
    { id: 'jb-ce01', b: 'Cebraspe', tipo: 'CE', s: 'ato', d: 2, k: 'jb-c1', pg: 'x', q: 'A assinatura do contrato de trabalho de um novo empregado é um fato contábil.', gab: 'E', x: ['fato contábil', 'ato que não altera o patrimônio'], com: '<b>O correto seria:</b> a despesa só surge quando ele <b>trabalha</b>.' },
    { id: 'jb-ce02', b: 'Cebraspe', tipo: 'CE', s: 'ato', d: 3, k: 'jb-c3', q: 'A perda de mercadorias em uma enchente é fato contábil, mesmo sem depender da vontade da empresa.', gab: 'C', com: 'O que importa é a <b>mudança</b> no patrimônio.' },
    { id: 'jb-ce03', b: 'Cebraspe', tipo: 'CE', s: 'per', d: 3, k: 'jb-c5', q: 'Um fato permutativo pode aumentar o total do ativo.', gab: 'C', com: 'É o caso da compra <b>a prazo</b>: sobem ativo e passivo.' },
    { id: 'jb-ce04', b: 'Cebraspe', tipo: 'CE', s: 'per', d: 3, k: 'jb-c6', pg: 'c', q: 'O aumento de capital com reservas de lucros aumenta o valor do patrimônio líquido.', gab: 'E', x: ['aumenta', 'não altera'], com: '<b>O correto seria:</b> é uma troca <b>dentro</b> do patrimônio líquido.' },
    { id: 'jb-ce05', b: 'Cebraspe', tipo: 'CE', s: 'mod', d: 3, k: 'jb-c8', q: 'A integralização de capital em dinheiro aumenta o patrimônio líquido sem gerar receita.', gab: 'C', com: 'O recurso vem dos <b>sócios</b>.' },
    { id: 'jb-ce06', b: 'Cebraspe', tipo: 'CE', s: 'mod', d: 3, k: 'jb-c9', pg: 't', q: 'A declaração de dividendos é fato permutativo.', gab: 'E', x: ['permutativo', 'modificativo diminutivo'], com: '<b>O correto seria:</b> permutativo é o <b>pagamento</b> do dividendo já declarado.' },
    { id: 'jb-ce07', b: 'Cebraspe', tipo: 'CE', s: 'mis', d: 3, k: 'jb-c12', pg: 'r', q: 'O pagamento de uma dívida com juros é fato modificativo diminutivo.', gab: 'E', x: ['modificativo', 'misto'], com: '<b>O correto seria:</b> há também a <b>troca</b>: a saída do dinheiro baixa a dívida.' },
    { id: 'jb-ce08', b: 'Cebraspe', tipo: 'CE', s: 'mis', d: 3, k: 'jb-c13', q: 'A venda de um terreno por valor acima do contábil é fato misto aumentativo.', gab: 'C', com: 'Há a <b>troca</b> do terreno por dinheiro e um ganho.' },
    { id: 'jb-ce09', b: 'Cebraspe', tipo: 'CE', s: 'cla', d: 3, k: 'jb-c15', pg: 'x', q: 'O recebimento de adiantamento de cliente aumenta o patrimônio líquido da empresa.', gab: 'E', x: ['aumenta', 'não altera'], com: '<b>O correto seria:</b> surge a <b>obrigação</b> de entregar o produto.' },
    { id: 'jb-fgv01', b: 'FGV', tipo: 'ME', s: 'mis', d: 3, k: 'jb-c11', pg: 'cccc-', q: 'Uma loja devia R$ 5.000 a um fornecedor. Pagou antes do prazo e teve desconto de R$ 200. O fato é:',
      alt: ['permutativo;', 'modificativo aumentativo;', 'misto diminutivo;', 'modificativo diminutivo;', 'misto aumentativo.'], gab: 4, com: 'O passivo cai 5.000, e o caixa cai <b>4.800</b>.', ex: ['O patrimônio líquido subiu 200.', 'Houve também a baixa da dívida com dinheiro.', 'O desconto obtido é ganho.', 'O patrimônio líquido subiu.', ''] },
    { id: 'jb-fgv02', b: 'FGV', tipo: 'ME', s: 'cla', d: 3, k: 'jb-c14', pg: 'cc-cc', q: 'Em 5 de julho, a empresa pagou os salários de junho, que já estavam registrados como despesa e como obrigação. O pagamento é um fato:',
      alt: ['misto diminutivo;', 'modificativo diminutivo;', 'permutativo;', 'modificativo aumentativo;', 'misto aumentativo.'], gab: 2, com: 'A despesa ficou em <b>junho</b>.', ex: ['Não há despesa em julho.', 'A despesa não é lançada de novo.', '', 'O patrimônio líquido não muda.', 'O patrimônio líquido não muda.'] },
    { id: 'jb-fgv03', b: 'FGV', tipo: 'ME', s: 'mis', d: 3, k: 'jb-c10', pg: '-cccc', q: 'Uma empresa recebeu R$ 3.150 por uma duplicata de R$ 3.000, pois o cliente pagou com atraso. O efeito no patrimônio líquido é:',
      alt: ['aumento de 150;', 'nenhum;', 'aumento de 3.000;', 'aumento de 3.150;', 'redução de 150.'], gab: 0, com: 'Os <b>juros</b> são receita.', ex: ['', 'Há a receita de juros.', 'A duplicata só virou dinheiro.', 'Só os juros são ganho.', 'Quem recebe juros ganha.'] },
    { id: 'jb-fgv04', b: 'FGV', tipo: 'ME', s: 'per', d: 3, k: 'jb-c4', pg: 'ccc-c', q: 'Entre os fatos abaixo, o que não altera o patrimônio líquido é:',
      alt: ['a despesa de energia do mês;', 'a venda de mercadoria com lucro;', 'o perdão de uma dívida da empresa;', 'a compra de um computador à vista;', 'a perda de estoque em um roubo.'], gab: 3, com: 'É uma <b>troca</b> de ativo por ativo.', ex: ['Reduz o patrimônio líquido.', 'Aumenta o patrimônio líquido.', 'Aumenta o patrimônio líquido.', '', 'Reduz o patrimônio líquido.'] },
    { id: 'jb-fgv05', b: 'FGV', tipo: 'ME', s: 'mod', d: 3, k: 'jb-c7', pg: 'c-ccc', q: 'Um banco perdoou uma dívida de R$ 8.000 de uma empresa, sem pedir nada em troca. Para a empresa, o fato é:',
      alt: ['um ato, sem registro;', 'modificativo aumentativo;', 'misto aumentativo;', 'modificativo diminutivo;', 'permutativo.'], gab: 1, com: 'O passivo cai, e <b>nada</b> sai do ativo.', ex: ['O passivo mudou.', '', 'Não houve troca.', 'O patrimônio líquido subiu.', 'O patrimônio líquido subiu.'] },
    { id: 'jb-fgv06', b: 'FGV', tipo: 'ME', s: 'ato', d: 3, k: 'jb-c2', pg: 'cccc-', q: 'Uma empresa deu aval em um empréstimo de outra companhia. Ainda não há perda provável. Para controlar esse ato relevante, ela pode usar:',
      alt: ['a conta de despesas financeiras;', 'a conta Fornecedores;', 'a conta Capital social;', 'a conta Caixa;', 'as contas de compensação.'], gab: 4, com: 'O aval pode afetar o patrimônio <b>no futuro</b>.', ex: ['Ainda não há despesa.', 'Não houve compra.', 'Os sócios não investiram.', 'Não houve saída de dinheiro.', ''] },
    { id: 'jb-fgv07', b: 'FGV', tipo: 'ME', s: 'cla', d: 3, k: 'jb-c9', pg: 'cc-cc', q: 'Uma companhia declarou dividendos em abril e pagou em maio. Quanto ao patrimônio líquido, ele:',
      alt: ['cai em abril e cai de novo em maio;', 'não muda em abril e cai em maio;', 'cai em abril e não muda em maio;', 'não muda em nenhum dos meses;', 'sobe em abril e cai em maio.'], gab: 2, com: 'O <b>pagamento</b> só baixa a obrigação.', ex: ['A queda ocorre uma vez.', 'A queda ocorre na declaração.', '', 'A declaração cria uma obrigação.', 'Não há aumento.'] },
    { id: 'jb-fcc01', b: 'FCC', tipo: 'ME', s: 'per', d: 2, k: 'jb-c4', pg: '-cccc', q: 'A compra de mercadorias a prazo é fato',
      alt: ['permutativo.', 'modificativo diminutivo.', 'modificativo aumentativo.', 'misto aumentativo.', 'misto diminutivo.'], gab: 0, com: 'Sobem o <b>ativo</b> e o <b>passivo</b>.', ex: ['', 'O patrimônio líquido não muda.', 'O patrimônio líquido não muda.', 'O patrimônio líquido não muda.', 'O patrimônio líquido não muda.'] },
    { id: 'jb-fcc02', b: 'FCC', tipo: 'ME', s: 'mod', d: 2, k: 'jb-c7', pg: 'ccc-c', q: 'O registro da despesa de salários do mês, para pagamento no mês seguinte, é fato',
      alt: ['permutativo.', 'misto diminutivo.', 'modificativo aumentativo.', 'modificativo diminutivo.', 'misto aumentativo.'], gab: 3, com: 'Sobe o passivo, e <b>cai</b> o patrimônio líquido.', ex: ['Há despesa.', 'Não há troca.', 'O patrimônio líquido cai.', '', 'O patrimônio líquido cai.'] },
    { id: 'jb-fcc03', b: 'FCC', tipo: 'ME', s: 'mis', d: 3, k: 'jb-c12', pg: 'c-ccc', q: 'O pagamento de uma duplicata de R$ 700 com juros de R$ 30 provoca',
      alt: ['aumento do patrimônio líquido de 30.', 'redução do patrimônio líquido de 30.', 'aumento do passivo de 700.', 'redução do ativo de 700.', 'redução do patrimônio líquido de 730.'], gab: 1, com: 'O caixa cai <b>730</b>.', ex: ['Os juros pagos são despesa.', '', 'O passivo cai.', 'Os juros também saem do caixa.', 'A dívida de 700 já existia.'] },
    { id: 'jb-fcc04', b: 'FCC', tipo: 'ME', s: 'per', d: 3, k: 'jb-c6', pg: 'cccc-', q: 'É exemplo de troca dentro do patrimônio líquido',
      alt: ['o aumento de capital em dinheiro.', 'o pagamento de um empréstimo.', 'a declaração de dividendos.', 'a compra de um veículo.', 'o aumento de capital com reservas.'], gab: 4, com: 'O valor <b>total</b> dele não muda.', ex: ['O ativo também sobe.', 'Caem ativo e passivo.', 'O passivo sobe.', 'A troca é no ativo.', ''] },
    { id: 'jb-fcc05', b: 'FCC', tipo: 'ME', s: 'mod', d: 3, k: 'jb-c8', pg: 'cc-cc', q: 'É fato modificativo aumentativo',
      alt: ['a compra de um imóvel à vista.', 'a obtenção de um empréstimo.', 'a integralização de capital em dinheiro.', 'o recebimento de uma duplicata sem juros.', 'o pagamento de impostos já registrados.'], gab: 2, com: 'O ativo sobe, e a origem é dos <b>sócios</b>.', ex: ['É troca no ativo.', 'O passivo também sobe.', '', 'É troca no ativo.', 'Caem ativo e passivo.'] },
    { id: 'jb-fcc06', b: 'FCC', tipo: 'ME', s: 'mis', d: 3, k: 'jb-c10', pg: '-cccc', q: 'O fato que combina uma troca com a mudança do valor do patrimônio líquido chama-se',
      alt: ['misto.', 'modificativo aumentativo.', 'qualitativo.', 'permutativo.', 'modificativo diminutivo.'], gab: 0, com: 'Também é chamado de <b>composto</b>.', ex: ['', 'Nele, não há troca.', 'É outro nome do permutativo.', 'Nele, o patrimônio líquido não muda.', 'Nele, não há troca.'] },
    { id: 'jb-fcc07', b: 'FCC', tipo: 'ME', s: 'cla', d: 3, k: 'jb-c13', pg: 'ccc-c', q: 'Um carro registrado por R$ 20.000 foi vendido à vista por R$ 17.000. O fato é',
      alt: ['permutativo.', 'misto aumentativo.', 'modificativo aumentativo.', 'misto diminutivo.', 'modificativo diminutivo.'], gab: 3, com: 'O patrimônio líquido cai <b>3.000</b>.', ex: ['Houve perda.', 'Houve perda.', 'Houve troca e perda.', '', 'Houve também a troca.'] },
    { id: 'jb-fcc08', b: 'FCC', tipo: 'ME', s: 'ato', d: 1, k: 'jb-c1', pg: 'c-ccc', q: 'É exemplo de ato que não altera o patrimônio',
      alt: ['a compra de mercadoria a prazo.', 'a assinatura de um contrato de prestação de serviços futuros.', 'o pagamento de um fornecedor.', 'o recebimento de um aluguel do mês.', 'o saque de dinheiro no banco.'], gab: 1, com: 'O fato só surge na <b>execução</b>.', ex: ['Sobem ativo e passivo.', '', 'Caem ativo e passivo.', 'Sobem ativo e patrimônio líquido.', 'É troca no ativo.'] }
  ]
});
