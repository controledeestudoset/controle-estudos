/* Central de Estudos — Contabilidade de Custos › Conceitos e classificações. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'cc-conceitos', revisado: '2026-12-26',
  fontes: 'Terminologia consagrada da contabilidade de custos; exemplos e contas próprios, conferidos por cálculo',
  resumo: [
    { t: '🧾 Gasto e os seus destinos', ini: 'gasto é tudo o que a empresa se compromete a pagar. O nome muda conforme o uso.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Nome</th><th>Quando</th><th>Exemplo</th></tr></thead><tbody>
      <tr><td><b>Investimento</b></td><td>Fica no <b>ativo</b>, para uso futuro</td><td>Comprar máquina ou matéria-prima</td></tr>
      <tr><td><b>Custo</b></td><td>Usado para <b>produzir</b></td><td>Matéria-prima consumida</td></tr>
      <tr><td><b>Despesa</b></td><td>Usado para <b>administrar e vender</b></td><td>Comissão de vendedor</td></tr>
      <tr><td><b>Perda</b></td><td>Consumo <b>anormal</b> ou involuntário</td><td>Incêndio no estoque</td></tr></tbody></table></div>
      <p><b>Desembolso</b> é o <b>pagamento</b>. Pode vir antes, junto ou depois do gasto.</p>` },
    { t: '🏭 Custo ou despesa?', ini: 'pergunte: isso foi usado para fabricar? Se sim, é custo. Se foi para vender ou administrar, é despesa.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Custo</th><th>Despesa</th></tr></thead><tbody>
      <tr><td>Aluguel da <b>fábrica</b></td><td>Aluguel do <b>escritório</b></td></tr>
      <tr><td>Salário do <b>operário</b></td><td>Salário do <b>vendedor</b></td></tr>
      <tr><td>Frete na <b>compra</b> de matéria-prima</td><td>Frete na <b>entrega</b> ao cliente</td></tr>
      <tr><td>Depreciação da <b>máquina</b></td><td>Depreciação do carro de <b>vendas</b></td></tr></tbody></table></div>
      <p><b>O caminho da matéria-prima:</b> comprou, é <b>investimento</b>. Consumiu na produção, é <b>custo</b>. Vendeu o produto, vira <b>despesa</b> (CPV).</p>
      <p><b>Perda normal</b>, própria do processo, <b>entra no custo</b>. A <b>anormal</b> vai direto ao <b>resultado</b>.</p>` },
    { t: '🔗 Direto ou indireto', ini: 'direto: dá para medir quanto cada produto usou. Indireto: é preciso dividir por algum critério.', h: `
      <ul><li><b>Direto:</b> ligado ao produto por <b>medida objetiva</b>. Ex.: a madeira de cada mesa.</li>
      <li><b>Indireto:</b> precisa de <b>rateio</b>. Ex.: aluguel da fábrica, salário do supervisor geral.</li></ul>
      <p><b>Só um produto na fábrica?</b> Todos os custos de produção são <b>diretos</b> em relação a ele.</p>
      <p>Essa classificação olha o <b>produto</b>. A de fixo e variável olha o <b>volume</b>. São independentes.</p>` },
    { t: '📏 Fixo ou variável', ini: 'se produzir mais, o total muda? Mudou, é variável. Ficou igual, é fixo.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Se a produção aumenta…</th><th>Total</th><th>Por unidade</th></tr></thead><tbody>
      <tr><td><b>Fixo</b></td><td><b>Igual</b></td><td><b>Cai</b></td></tr>
      <tr><td><b>Variável</b></td><td><b>Sobe</b></td><td><b>Igual</b></td></tr></tbody></table></div>
      <p>Isso vale dentro da <b>capacidade</b> atual da fábrica.</p>
      <p><b>Semivariável:</b> tem parte fixa e parte variável. Ex.: conta de energia com valor mínimo.</p>
      <p><b>Separar as partes:</b> 100 unidades custam 900 e 150 custam 1.100. Variável: 200 ÷ 50 = <b>4</b> por unidade. Fixo: 900 − 400 = <b>500</b>.</p>` },
    { t: '🔨 Primário e de transformação', ini: 'primário é o básico: material e mão de obra diretos. Transformação é o esforço para mudar o material.', h: `
      <p><b>Primário</b> = material direto + mão de obra direta.</p>
      <p><b>Transformação</b> = mão de obra direta + custos indiretos.</p>
      <p>A <b>mão de obra direta está nos dois</b>. Por isso, <b>não some</b> um com o outro.</p>
      <p><b>Exemplo:</b> material 100, mão de obra 60, indiretos 40.</p>
      <ul><li>Primário: 100 + 60 = <b>160</b>.</li><li>Transformação: 60 + 40 = <b>100</b>.</li><li>Total: <b>200</b>, e não 260.</li></ul>` }
  ],
  bizus: ['Desembolso é pagar; gasto é se comprometer.', 'Na fábrica, custo; fora dela, despesa.', 'Mediu, é direto; rateou, é indireto.', 'Fixo cai por unidade; variável fica igual.', 'A mão de obra direta está nos dois.'],
  jogos: [
    { id: 'gt-j1', tipo: 'liga', t: 'Como se chama?', op: ['Investimento', 'Custo', 'Perda'], itens: [
      { q: 'Matéria-prima destruída por inundação', r: 2, e: 'Consumo anormal.' }, { q: 'Matéria-prima usada na produção', r: 1, e: 'Serviu para produzir.' }, { q: 'Matéria-prima comprada e guardada', r: 0, e: 'Está no ativo.' }] },
    { id: 'gt-j2', tipo: 'separa', t: 'É custo ou despesa?', op: ['Custo', 'Despesa'], itens: [
      { q: 'Seguro do prédio da fábrica', r: 0, e: 'Serve à produção.' }, { q: 'Propaganda', r: 1, e: 'Serve à venda.' }] },
    { id: 'gt-j3', tipo: 'separa', t: 'Fábrica com vários produtos. Direto ou indireto?', op: ['Direto', 'Indireto'], itens: [
      { q: 'Tecido medido para cada camisa', r: 0, e: 'Há medida objetiva.' }, { q: 'Vigilância da fábrica', r: 1, e: 'Precisa de rateio.' }] },
    { id: 'gt-j4', tipo: 'separa', t: 'A produção aumentou. O valor muda?', op: ['Muda', 'Não muda'], itens: [
      { q: 'Custo fixo total', r: 1, e: 'Não depende do volume.' }, { q: 'Custo variável total', r: 0, e: 'Sobe com o volume.' }, { q: 'Custo fixo por unidade', r: 0, e: 'Cai: divide-se por mais unidades.' }] },
    { id: 'gt-j5', tipo: 'separa', t: 'Material 50, mão de obra direta 30, indiretos 20. Certo ou errado?', op: ['Certo', 'Errado'], itens: [
      { q: 'O custo primário é 80', r: 0, e: '50 + 30.' }, { q: 'O custo de transformação é 70', r: 1, e: 'É 50: 30 + 20.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['gas', 'Gasto e destinos'], ['cus', 'Custo, despesa e perda'], ['dir', 'Direto e indireto'], ['fix', 'Fixo e variável'], ['tra', 'Primário e de transformação']],
  tec: [],
  cards: [
    { id: 'gt-c1', f: 'Gasto × desembolso?', v: '• Gasto: <b>compromisso</b> de pagar<br>• Desembolso: <b>pagamento</b>' },
    { id: 'gt-c2', f: 'Custo × despesa?', v: '• Custo: <b>produzir</b><br>• Despesa: <b>administrar e vender</b>' },
    { id: 'gt-c3', f: 'Caminho da matéria-prima?', v: 'Investimento → custo → <b>despesa</b>' },
    { id: 'gt-c4', f: 'Perda normal × anormal?', v: '• Normal: entra no <b>custo</b><br>• Anormal: vai ao <b>resultado</b>' },
    { id: 'gt-c5', f: 'Direto × indireto?', v: '• Direto: <b>medida</b> objetiva<br>• Indireto: <b>rateio</b>' },
    { id: 'gt-c6', f: 'Todo custo variável é direto?', v: '<b>Não.</b><br>São classificações independentes.' },
    { id: 'gt-c7', f: 'Produção sobe: e o custo fixo?', v: '• Total: <b>igual</b><br>• Por unidade: <b>cai</b>' },
    { id: 'gt-c8', f: 'Produção sobe: e o custo variável?', v: '• Total: <b>sobe</b><br>• Por unidade: <b>igual</b>' },
    { id: 'gt-c9', f: 'Custo primário?', v: 'Material direto + <b>mão de obra direta</b>' },
    { id: 'gt-c10', f: 'Custo de transformação?', v: 'Mão de obra direta + <b>indiretos</b>' }
  ],
  questoes: [
    { id: 'gt-ce01', b: 'Cebraspe', tipo: 'CE', s: 'gas', d: 2, k: 'gt-c1', q: 'A compra de matéria-prima a prazo constitui gasto na data da aquisição, ainda que o pagamento ocorra no mês seguinte.', gab: 'C', com: 'O <b>desembolso</b> é que ocorre no mês seguinte.' },
    { id: 'gt-ce02', b: 'Cebraspe', tipo: 'CE', s: 'gas', d: 3, k: 'gt-c3', pg: 'c', q: 'A compra de uma máquina para a fábrica é classificada, no momento da aquisição, como custo de produção.', gab: 'E', x: ['custo de produção', 'investimento'], com: '<b>O correto seria:</b> a máquina entra no <b>ativo</b>: é investimento. Ela vira custo aos poucos, pela depreciação.' },
    { id: 'gt-ce03', b: 'Cebraspe', tipo: 'CE', s: 'cus', d: 2, k: 'gt-c2', pg: 'c', q: 'O salário do vendedor de uma indústria é custo de produção do período.', gab: 'E', x: ['custo de produção', 'despesa'], com: '<b>O correto seria:</b> serve à <b>venda</b>, e não à fabricação: é despesa.' },
    { id: 'gt-ce04', b: 'Cebraspe', tipo: 'CE', s: 'dir', d: 2, k: 'gt-c5', q: 'O aluguel de uma fábrica que produz vários produtos é custo indireto em relação a cada um deles.', gab: 'C', com: 'Não há medida objetiva por produto: é preciso <b>ratear</b>.' },
    { id: 'gt-ce05', b: 'Cebraspe', tipo: 'CE', s: 'dir', d: 3, k: 'gt-c6', pg: 'x', q: 'Todo custo variável é direto em relação ao produto.', gab: 'E', x: ['Todo', 'Nem todo'], com: '<b>O correto seria:</b> a energia da fábrica, sem medidor por produto, pode ser <b>variável e indireta</b>. São classificações independentes.' },
    { id: 'gt-ce06', b: 'Cebraspe', tipo: 'CE', s: 'fix', d: 2, k: 'gt-c7', q: 'Dentro da capacidade instalada, o aumento da produção reduz o custo fixo por unidade.', gab: 'C', com: 'O mesmo total é dividido por <b>mais unidades</b>.' },
    { id: 'gt-ce07', b: 'Cebraspe', tipo: 'CE', s: 'fix', d: 3, k: 'gt-c8', pg: 'c', q: 'Se o custo variável total for proporcional à produção, o custo variável por unidade aumentará quando o volume crescer.', gab: 'E', x: ['aumentará', 'ficará constante'], com: '<b>O correto seria:</b> o que aumenta é o <b>total</b>. Por unidade, o valor não muda.' },
    { id: 'gt-ce08', b: 'Cebraspe', tipo: 'CE', s: 'tra', d: 2, k: 'gt-c9', q: 'A mão de obra direta integra tanto o custo primário quanto o custo de transformação.', gab: 'C', com: 'Por isso, a soma dos dois conta a mão de obra direta <b>duas vezes</b>.' },
    { id: 'gt-ce09', b: 'Cebraspe', tipo: 'CE', s: 'cus', d: 3, k: 'gt-c4', q: 'As aparas de tecido inevitáveis no corte das peças, sem valor de venda, compõem o custo dos produtos fabricados.', gab: 'C', com: 'É perda <b>normal</b>, própria do processo. A perda anormal vai direto ao resultado.' },
    { id: 'gt-fgv01', b: 'FGV', tipo: 'ME', s: 'gas', d: 3, k: 'gt-c2', pg: 'k-kkk', q: 'Em um mês, uma indústria teve: matéria-prima consumida, R$ 80.000,00; salários da produção, R$ 50.000,00; comissões de vendedores, R$ 12.000,00; depreciação das máquinas da fábrica, R$ 10.000,00; aluguel do escritório central, R$ 8.000,00; energia da fábrica, R$ 15.000,00. O custo de produção foi de:',
      alt: ['R$ 145.000,00;', 'R$ 155.000,00;', 'R$ 163.000,00;', 'R$ 167.000,00;', 'R$ 175.000,00.'], gab: 1, com: '80 + 50 + 10 + 15 = <b>155</b> mil. Comissões e aluguel do escritório são despesas.', ex: ['Esqueceu a depreciação das máquinas.', '', 'Incluiu o aluguel do escritório.', 'Incluiu as comissões.', 'Incluiu todos os gastos.'] },
    { id: 'gt-fgv02', b: 'FGV', tipo: 'ME', s: 'tra', d: 2, k: 'gt-c10', pg: 'ki-kk', q: 'Uma fábrica teve, no mês: material direto, R$ 90.000,00; mão de obra direta, R$ 60.000,00; custos indiretos de fabricação, R$ 45.000,00. O custo primário e o de transformação foram, respectivamente:',
      alt: ['R$ 90.000,00 e R$ 105.000,00;', 'R$ 105.000,00 e R$ 150.000,00;', 'R$ 150.000,00 e R$ 105.000,00;', 'R$ 150.000,00 e R$ 45.000,00;', 'R$ 195.000,00 e R$ 105.000,00.'], gab: 2, com: 'Primário: 90 + 60 = <b>150</b> mil. Transformação: 60 + 45 = <b>105</b> mil.', ex: ['O primário inclui a mão de obra direta.', 'Os conceitos estão trocados.', '', 'A transformação inclui a mão de obra direta.', 'O primeiro valor é o custo total.'] },
    { id: 'gt-fgv03', b: 'FGV', tipo: 'ME', s: 'fix', d: 3, k: 'gt-c8', pg: 'k-kkk', q: 'O custo total de uma fábrica foi de R$ 50.000,00 com 1.000 unidades e de R$ 65.000,00 com 1.500 unidades. Os custos são só fixos e variáveis proporcionais. O custo fixo é de:',
      alt: ['R$ 15.000,00;', 'R$ 20.000,00;', 'R$ 30.000,00;', 'R$ 35.000,00;', 'R$ 45.000,00.'], gab: 1, com: 'Variável: 15.000 ÷ 500 = 30 por unidade. Fixo: 50.000 − 30.000 = <b>20.000</b>.', ex: ['É a diferença entre os totais.', '', 'É o custo variável de 1.000 unidades.', 'Subtraiu a diferença do menor total.', 'É o custo variável de 1.500 unidades.'] },
    { id: 'gt-fgv04', b: 'FGV', tipo: 'ME', s: 'dir', d: 2, k: 'gt-c5', pg: 'x-xxx', q: 'Uma fábrica produz mesas e cadeiras no mesmo galpão. É custo indireto em relação a esses produtos:',
      alt: ['a madeira medida para cada peça;', 'o salário do supervisor geral da produção;', 'a hora do montador anotada por móvel;', 'o tampo de vidro usado só nas mesas;', 'o tecido usado só nas cadeiras.'], gab: 1, com: 'O supervisor acompanha <b>tudo</b>. Não há medida objetiva por produto.', ex: ['A medida é objetiva: é custo direto.', '', 'O tempo é medido: é custo direto.', 'Está ligado a um produto: é custo direto.', 'Está ligado a um produto: é custo direto.'] },
    { id: 'gt-fgv05', b: 'FGV', tipo: 'ME', s: 'gas', d: 2, k: 'gt-c3', pg: 'cccc-', q: 'Uma indústria comprou madeira e a guardou no estoque. Depois, usou-a na produção. Por fim, vendeu os móveis prontos. O valor da madeira foi, nessa ordem:',
      alt: ['custo, despesa e investimento;', 'despesa, custo e investimento;', 'investimento, despesa e custo;', 'custo, investimento e despesa;', 'investimento, custo e despesa.'], gab: 4, com: 'No estoque, é ativo. Na produção, custo. Na venda, sai do ativo e vai ao resultado como <b>CPV</b>.', ex: ['A ordem está trocada.', 'A ordem está invertida.', 'O consumo na produção é custo.', 'A compra para estoque é investimento.', ''] },
    { id: 'gt-fgv06', b: 'FGV', tipo: 'ME', s: 'fix', d: 2, k: 'gt-c7', pg: 'ix-xx', q: 'Uma fábrica tem custo fixo mensal de R$ 60.000,00. A produção passou de 2.000 para 3.000 unidades por mês, dentro da capacidade. O custo fixo por unidade:',
      alt: ['subiu de R$ 20,00 para R$ 30,00;', 'ficou em R$ 30,00;', 'caiu de R$ 30,00 para R$ 20,00;', 'caiu de R$ 30,00 para R$ 15,00;', 'subiu de R$ 30,00 para R$ 45,00.'], gab: 2, com: '60.000 ÷ 2.000 = 30. 60.000 ÷ 3.000 = <b>20</b>.', ex: ['O movimento está invertido.', 'O que não muda é o custo fixo total.', '', 'Seriam necessárias 4.000 unidades.', 'O custo fixo não cresce com o volume.'] },
    { id: 'gt-fgv07', b: 'FGV', tipo: 'ME', s: 'cus', d: 3, k: 'gt-c4', pg: '-ixxx', q: 'No mês, uma indústria perdeu R$ 2.000,00 de material em sobras normais do corte e R$ 5.000,00 em uma inundação. O tratamento correto é:',
      alt: ['R$ 2.000,00 no custo e R$ 5.000,00 no resultado;', 'R$ 5.000,00 no custo e R$ 2.000,00 no resultado;', 'os R$ 7.000,00 no custo dos produtos;', 'os R$ 7.000,00 no resultado;', 'os R$ 7.000,00 mantidos no estoque de materiais.'], gab: 0, com: 'A sobra é <b>própria do processo</b>. A inundação é fato <b>anormal</b>.', ex: ['', 'Os destinos estão trocados.', 'A perda anormal não entra no custo.', 'A perda normal integra o custo.', 'O material perdido não existe mais.'] },
    { id: 'gt-fcc01', b: 'FCC', tipo: 'ME', s: 'cus', d: 1, k: 'gt-c2', pg: 'ccc-c', q: 'O gasto com bem ou serviço utilizado na produção de outros bens ou serviços denomina-se',
      alt: ['despesa.', 'perda.', 'desembolso.', 'custo.', 'investimento.'], gab: 3, com: 'A palavra-chave é <b>produção</b>.', ex: ['Serve a administrar e vender.', 'É o consumo anormal ou involuntário.', 'É o pagamento.', '', 'Fica no ativo, para uso futuro.'] },
    { id: 'gt-fcc02', b: 'FCC', tipo: 'ME', s: 'cus', d: 2, k: 'gt-c2', pg: 'x-xxx', q: 'Em uma indústria, é despesa, e não custo de produção,',
      alt: ['a depreciação das máquinas da fábrica.', 'o frete de entrega do produto vendido.', 'o salário dos operários.', 'o seguro do prédio da fábrica.', 'a energia elétrica da fábrica.'], gab: 1, com: 'O frete de entrega ocorre <b>depois</b> da fabricação: serve à venda.', ex: ['É custo de produção.', '', 'É custo de produção.', 'É custo de produção.', 'É custo de produção.'] },
    { id: 'gt-fcc03', b: 'FCC', tipo: 'ME', s: 'dir', d: 3, k: 'gt-c6', pg: 'ccxx-', q: 'A depreciação, em valor mensal igual, de uma máquina usada somente na fabricação de um produto é, em relação a esse produto, custo',
      alt: ['indireto e variável.', 'indireto e fixo.', 'direto e variável.', 'primário e variável.', 'direto e fixo.'], gab: 4, com: 'É <b>direto</b>, pois só esse produto usa a máquina, e <b>fixo</b>, pois não muda com o volume.', ex: ['Não há rateio, e o valor não muda com o volume.', 'Só um produto usa a máquina: não há rateio.', 'O valor mensal é sempre igual.', 'O primário é material e mão de obra diretos.', ''] },
    { id: 'gt-fcc04', b: 'FCC', tipo: 'ME', s: 'fix', d: 2, k: 'gt-c8', pg: 'xx-xx', q: 'A conta de água de uma fábrica tem um valor mínimo mensal e um acréscimo conforme o consumo da produção. Esse custo é',
      alt: ['fixo.', 'variável.', 'semivariável.', 'de oportunidade.', 'primário.'], gab: 2, com: 'O mínimo é a parte <b>fixa</b>. O acréscimo é a parte <b>variável</b>.', ex: ['Há uma parte que muda com o volume.', 'Há uma parte que não muda.', '', 'É o ganho da alternativa não escolhida.', 'O primário é material e mão de obra diretos.'] },
    { id: 'gt-fcc05', b: 'FCC', tipo: 'ME', s: 'fix', d: 3, k: 'gt-c7', pg: 'kkk-k', q: 'Uma fábrica tem custo fixo mensal de R$ 24.000,00 e custo variável de R$ 8,00 por unidade. Com 4.000 unidades no mês, o custo unitário total é de',
      alt: ['R$ 2,00.', 'R$ 6,00.', 'R$ 8,00.', 'R$ 14,00.', 'R$ 48,00.'], gab: 3, com: 'Fixo por unidade: 24.000 ÷ 4.000 = 6. Total: 6 + 8 = <b>14</b>.', ex: ['Subtraiu, em vez de somar.', 'É só a parte fixa.', 'É só a parte variável.', '', 'Multiplicou a parte fixa pela variável.'] },
    { id: 'gt-fcc06', b: 'FCC', tipo: 'ME', s: 'tra', d: 2, k: 'gt-c10', pg: '-xxxx', q: 'O custo de transformação corresponde à soma',
      alt: ['da mão de obra direta com os custos indiretos de fabricação.', 'do material direto com a mão de obra direta.', 'do material direto com os custos indiretos.', 'do custo primário com as despesas.', 'dos custos fixos com os variáveis.'], gab: 0, com: 'É o esforço para <b>transformar</b> o material em produto.', ex: ['', 'É o custo primário.', 'O material não faz parte da transformação.', 'Despesa não é custo de produção.', 'É o custo total.'] },
    { id: 'gt-fcc07', b: 'FCC', tipo: 'ME', s: 'tra', d: 3, k: 'gt-c9', pg: 'kk-kk', q: 'Em um período, o custo de produção foi de R$ 200.000,00, o custo primário, de R$ 150.000,00, e o de transformação, de R$ 110.000,00. A mão de obra direta foi de',
      alt: ['R$ 40.000,00.', 'R$ 50.000,00.', 'R$ 60.000,00.', 'R$ 90.000,00.', 'R$ 260.000,00.'], gab: 2, com: 'Ela está nos dois: 150 + 110 − 200 = <b>60</b> mil.', ex: ['Subtraiu a transformação do primário.', 'São os custos indiretos: 200 − 150.', '', 'É o material direto: 200 − 110.', 'É a soma dos dois, com a mão de obra contada duas vezes.'] },
    { id: 'gt-fcc08', b: 'FCC', tipo: 'ME', s: 'gas', d: 2, k: 'gt-c1', pg: 'ccc-c', q: 'Uma indústria comprou matéria-prima em abril, pagou-a em maio e a consumiu em junho. Em maio, houve, em relação a essa matéria-prima,',
      alt: ['custo.', 'despesa.', 'investimento.', 'desembolso.', 'perda.'], gab: 3, com: 'Abril: <b>investimento</b>. Maio: <b>desembolso</b>. Junho: <b>custo</b>.', ex: ['Ocorreu em junho, com o consumo.', 'Ocorrerá na venda do produto.', 'Ocorreu em abril, com a compra.', '', 'Não houve consumo anormal.'] }
  ]
});
