/* Central de Estudos — Contabilidade de Custos › Custeio ABC e departamentalização. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'cc-abc', revisado: '2026-12-26',
  fontes: 'Doutrina consagrada de custos; exemplos e contas próprios, conferidos por cálculo',
  resumo: [
    { t: '➗ Rateio: dividir o indireto', ini: 'o aluguel da fábrica serve a todos os produtos. Para dar um pedaço a cada um, é preciso escolher uma regra de divisão.', h: `
      <p><b>Rateio</b> = distribuir o custo indireto por um <b>critério</b>: horas-máquina, área, mão de obra.</p>
      <p><b>Exemplo:</b> custos indiretos de R$ 60.000. O produto A usou 200 horas-máquina; o B, 100.</p>
      <p>60.000 ÷ 300 = <b>R$ 200 por hora</b>. A: <b>40.000</b>. B: <b>20.000</b>.</p>
      <p><b>Fraqueza:</b> mudou o critério, mudou o custo do produto. Há certa <b>arbitrariedade</b>.</p>` },
    { t: '🏢 Departamentalização', ini: 'antes de ir para o produto, o custo passa pelos setores da fábrica. Assim, a divisão fica mais justa.', h: `
      <ul><li><b>De produção:</b> atuam <b>no produto</b>. Ex.: corte, pintura.</li><li><b>De serviços:</b> <b>apoiam</b> os outros. Ex.: manutenção, almoxarifado.</li></ul>
      <p>O custo dos departamentos de <b>serviços</b> vai para os de <b>produção</b>, e daí para os produtos.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Método</th><th>Entre os de serviços</th></tr></thead><tbody>
      <tr><td><b>Direto</b></td><td><b>Não</b> há repasse</td></tr>
      <tr><td><b>Sequencial</b></td><td>Há repasse, em <b>uma ordem</b>, sem volta</td></tr>
      <tr><td><b>Recíproco</b></td><td>Há <b>troca</b> nos dois sentidos</td></tr></tbody></table></div>` },
    { t: '🧩 A ideia do ABC', ini: 'o produto não gasta aluguel. Ele gasta atividades: comprar, preparar, inspecionar. E são as atividades que gastam os recursos.', h: `
      <p><b>ABC</b> = custeio baseado em <b>atividades</b>.</p>
      <p><b>Recursos → atividades → produtos</b></p>
      <ul><li>As <b>atividades</b> consomem <b>recursos</b>.</li><li>Os <b>produtos</b> consomem <b>atividades</b>.</li></ul>
      <p><b>Quando ajuda mais:</b> custos indiretos <b>altos</b> e produtos <b>muito diferentes</b> entre si.</p>
      <p><b>Uso gerencial:</b> pode levar também <b>despesas</b> aos produtos.</p>` },
    { t: '🎛️ Direcionadores', ini: 'direcionador é o que faz o custo acontecer. Mais pedidos de compra, mais trabalho para comprar.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Direcionador</th><th>Liga</th></tr></thead><tbody>
      <tr><td>De <b>recursos</b> (1º estágio)</td><td>Recursos → atividades</td></tr>
      <tr><td>De <b>atividades</b> (2º estágio)</td><td>Atividades → produtos</td></tr></tbody></table></div>
      <p><b>Exemplos de direcionadores de atividades:</b></p>
      <ul><li>comprar: número de <b>pedidos</b>;</li><li>preparar máquinas: número de <b>preparações</b>;</li><li>inspecionar: número de <b>lotes inspecionados</b>.</li></ul>
      <p>Busca-se uma relação de <b>causa e efeito</b>, e não uma divisão qualquer.</p>` },
    { t: '🧮 A conta e os limites', ini: 'ache o preço de cada vez que a atividade acontece. Depois, multiplique por quantas vezes o produto a usou.', h: `
      <ol><li><b>Custo da atividade ÷ total do direcionador</b> = custo por ocorrência.</li><li><b>× uso do produto</b> = custo do produto.</li></ol>
      <p><b>Exemplo:</b> preparar máquinas custa R$ 40.000, em 100 preparações: <b>R$ 400 cada</b>. O produto especial usou 80: <b>R$ 32.000</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Vantagem</th><th>Limite</th></tr></thead><tbody>
      <tr><td>Reduz a arbitrariedade</td><td>É <b>caro</b> e trabalhoso</td></tr>
      <tr><td>Mostra atividades que <b>não agregam valor</b></td><td>Exige muitos dados e <b>revisão</b></td></tr></tbody></table></div>` }
  ],
  bizus: ['Mudou o critério, mudou o custo.', 'Método direto: serviço não manda para serviço.', 'Produto gasta atividade; atividade gasta recurso.', 'Direcionador é a causa do custo.', 'Preço de cada vez, vezes o número de vezes.'],
  jogos: [
    { id: 'dp-j1', tipo: 'separa', t: 'Indiretos de R$ 100. A usou 3 horas; B, 1 hora. Certo ou errado?', op: ['Certo', 'Errado'], itens: [
      { q: 'A recebe R$ 75', r: 0, e: '100 ÷ 4 = 25 por hora. 25 × 3.' }, { q: 'A e B recebem R$ 50 cada', r: 1, e: 'A usou mais horas.' }] },
    { id: 'dp-j2', tipo: 'liga', t: 'Departamento de produção ou de serviços?', op: ['Produção', 'Serviços'], itens: [
      { q: 'Montagem', r: 0, e: 'Atua no produto.' }, { q: 'Manutenção', r: 1, e: 'Apoia os outros.' }] },
    { id: 'dp-j3', tipo: 'separa', t: 'Sobre o ABC, certo ou errado?', op: ['Certo', 'Errado'], itens: [
      { q: 'Os produtos consomem atividades', r: 0, e: 'É a base do método.' }, { q: 'Ele é mais útil quando quase não há custo indireto', r: 1, e: 'É mais útil com indiretos altos.' }] },
    { id: 'dp-j4', tipo: 'liga', t: 'Qual direcionador combina?', op: ['Nº de pedidos', 'Nº de preparações', 'Nº de lotes inspecionados'], itens: [
      { q: 'Inspecionar', r: 2, e: 'Mais lotes, mais inspeção.' }, { q: 'Comprar materiais', r: 0, e: 'Mais pedidos, mais compras.' }, { q: 'Preparar máquinas', r: 1, e: 'Cada preparação gera custo.' }] },
    { id: 'dp-j5', tipo: 'separa', t: 'Atividade de R$ 1.000, com 10 pedidos. Certo ou errado?', op: ['Certo', 'Errado'], itens: [
      { q: 'Cada pedido custa R$ 100', r: 0, e: '1.000 ÷ 10.' }, { q: 'Um produto com 4 pedidos recebe R$ 250', r: 1, e: 'Recebe R$ 400: 100 × 4.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['rat', 'Rateio'], ['dep', 'Departamentalização'], ['abc', 'Lógica do ABC'], ['dir', 'Direcionadores'], ['cal', 'Cálculo e limites']],
  tec: [],
  cards: [
    { id: 'dp-c1', f: 'O que é rateio?', v: 'Distribuir custo <b>indireto</b> por um critério' },
    { id: 'dp-c2', f: 'Departamento de produção × de serviços?', v: '• Produção: atua <b>no produto</b><br>• Serviços: <b>apoia</b> os outros' },
    { id: 'dp-c3', f: 'Método direto?', v: 'Serviços mandam custo <b>só</b> para a produção' },
    { id: 'dp-c4', f: 'Sequencial × recíproco?', v: '• Sequencial: repasse <b>sem volta</b><br>• Recíproco: <b>troca</b> entre si' },
    { id: 'dp-c5', f: 'Caminho do custo no ABC?', v: 'Recursos → <b>atividades</b> → produtos' },
    { id: 'dp-c6', f: 'Direcionador de recursos?', v: 'Mostra como as <b>atividades</b> consomem recursos' },
    { id: 'dp-c7', f: 'Direcionador de atividades?', v: 'Mostra como os <b>produtos</b> consomem atividades' },
    { id: 'dp-c8', f: 'Como calcular no ABC?', v: 'Custo da atividade ÷ direcionador<br><b>× uso do produto</b>' },
    { id: 'dp-c9', f: 'Quando o ABC ajuda mais?', v: 'Indiretos <b>altos</b> e produtos <b>diferentes</b>' },
    { id: 'dp-c10', f: 'Limite do ABC?', v: 'É <b>caro</b> e exige muitos dados' }
  ],
  questoes: [
    { id: 'dp-ce01', b: 'Cebraspe', tipo: 'CE', s: 'rat', d: 2, k: 'dp-c1', q: 'A distribuição de custos indiretos por rateio depende da escolha de um critério, o que pode trazer certa arbitrariedade ao custo dos produtos.', gab: 'C', com: 'Mudar o critério, como de horas-máquina para área, <b>muda</b> o custo de cada produto.' },
    { id: 'dp-ce02', b: 'Cebraspe', tipo: 'CE', s: 'dep', d: 2, k: 'dp-c2', pg: 'c', q: 'Na departamentalização, a manutenção e o almoxarifado da fábrica são departamentos de produção.', gab: 'E', x: ['produção', 'serviços'], com: '<b>O correto seria:</b> eles <b>apoiam</b> os outros e não atuam diretamente no produto.' },
    { id: 'dp-ce03', b: 'Cebraspe', tipo: 'CE', s: 'dep', d: 3, k: 'dp-c3', pg: 'x', q: 'Pelo método direto, o custo de um departamento de serviços é distribuído também aos demais departamentos de serviços.', gab: 'E', x: ['também aos demais departamentos', 'apenas aos departamentos de produção, e não aos demais'], com: '<b>O correto seria:</b> no método <b>direto</b>, não há repasse entre departamentos de serviços. Isso ocorre no sequencial e no recíproco.' },
    { id: 'dp-ce04', b: 'Cebraspe', tipo: 'CE', s: 'abc', d: 2, k: 'dp-c5', q: 'No custeio baseado em atividades, as atividades consomem recursos, e os produtos consomem atividades.', gab: 'C', com: 'É a base do <b>ABC</b>: recursos → atividades → produtos.' },
    { id: 'dp-ce05', b: 'Cebraspe', tipo: 'CE', s: 'dir', d: 3, k: 'dp-c6', pg: 'c', q: 'Os direcionadores de recursos indicam como os produtos consomem as atividades.', gab: 'E', x: ['os produtos consomem as atividades', 'as atividades consomem os recursos'], com: '<b>O correto seria:</b> o que liga atividades a produtos é o direcionador de <b>atividades</b>.' },
    { id: 'dp-ce06', b: 'Cebraspe', tipo: 'CE', s: 'dir', d: 2, k: 'dp-c7', q: 'O número de pedidos de compra pode ser usado como direcionador da atividade de comprar materiais.', gab: 'C', com: 'Quanto mais pedidos, <b>mais trabalho</b> para o setor de compras.' },
    { id: 'dp-ce07', b: 'Cebraspe', tipo: 'CE', s: 'cal', d: 3, k: 'dp-c8', q: 'Se a atividade de preparar máquinas custou R$ 40.000,00, em 100 preparações, o produto que exigiu 80 delas recebe R$ 32.000,00 dessa atividade.', gab: 'C', com: '40.000 ÷ 100 = 400. 400 × 80 = <b>32.000</b>.' },
    { id: 'dp-ce08', b: 'Cebraspe', tipo: 'CE', s: 'cal', d: 2, k: 'dp-c9', pg: 'i', q: 'O custeio baseado em atividades tende a ser mais útil quando os custos indiretos são baixos em relação ao custo total.', gab: 'E', x: ['baixos', 'altos'], com: '<b>O correto seria:</b> quanto <b>maiores</b> os indiretos, mais o critério de distribuição pesa no custo do produto.' },
    { id: 'dp-ce09', b: 'Cebraspe', tipo: 'CE', s: 'abc', d: 3, k: 'dp-c5', q: 'Para fins gerenciais, o custeio baseado em atividades pode atribuir aos produtos também despesas, e não só custos de produção.', gab: 'C', com: 'Vender e atender clientes também são <b>atividades</b>. O uso, nesse caso, é gerencial.' },
    { id: 'dp-fgv01', b: 'FGV', tipo: 'ME', s: 'rat', d: 2, k: 'dp-c1', pg: 'kk-kk', q: 'Uma fábrica teve custos indiretos de R$ 90.000,00. O critério de rateio são as horas de mão de obra direta. O produto A usou 1.200 horas, e o B, 800. A parcela atribuída ao produto A é de:',
      alt: ['R$ 36.000,00;', 'R$ 45.000,00;', 'R$ 54.000,00;', 'R$ 60.000,00;', 'R$ 90.000,00.'], gab: 2, com: '90.000 ÷ 2.000 = 45 por hora. 45 × 1.200 = <b>54.000</b>.', ex: ['É a parcela do produto B.', 'Dividiu o custo ao meio.', '', 'Usou dois terços, em vez de 60%.', 'Atribuiu todo o custo ao A.'] },
    { id: 'dp-fgv02', b: 'FGV', tipo: 'ME', s: 'dep', d: 3, k: 'dp-c3', pg: 'kkk-k', q: 'O setor de Manutenção custou R$ 60.000,00. Ele prestou 100 horas à Limpeza, que também é de serviços, 300 à Usinagem e 200 à Pintura, que são de produção. Pelo método direto, a Usinagem recebe:',
      alt: ['R$ 20.000,00;', 'R$ 24.000,00;', 'R$ 30.000,00;', 'R$ 36.000,00;', 'R$ 60.000,00.'], gab: 3, com: 'A Limpeza fica fora: 300 ÷ (300 + 200) = 60%. 60% de 60.000 = <b>36.000</b>.', ex: ['É a parcela da Pintura com a Limpeza incluída.', 'É a parcela da Pintura.', 'Incluiu as horas da Limpeza na divisão.', '', 'Esqueceu a Pintura.'] },
    { id: 'dp-fgv03', b: 'FGV', tipo: 'ME', s: 'dep', d: 3, k: 'dp-c4', pg: 'kkkk-', q: 'Uma confecção usa o método sequencial. A Administração da fábrica, com R$ 50.000,00, é distribuída primeiro: 20% para a Manutenção, 50% para o Corte e 30% para a Costura. Depois, a Manutenção, que tinha R$ 30.000,00 próprios, vai 60% para o Corte e 40% para a Costura. O Corte tinha R$ 100.000,00 próprios. O custo final do Corte é de:',
      alt: ['R$ 124.000,00;', 'R$ 125.000,00;', 'R$ 139.000,00;', 'R$ 143.000,00;', 'R$ 149.000,00.'], gab: 4, com: 'Da Administração: 25.000. Manutenção: 30.000 + 10.000 = 40.000, e 60% são 24.000. 100.000 + 25.000 + 24.000 = <b>149.000</b>.', ex: ['Esqueceu a parcela direta da Administração.', 'Esqueceu a parcela da Manutenção.', 'Usou 30% da Administração, que são da Costura.', 'Esqueceu os R$ 10.000,00 que a Manutenção recebeu.', ''] },
    { id: 'dp-fgv04', b: 'FGV', tipo: 'ME', s: 'dir', d: 2, k: 'dp-c7', pg: 'x-xxx', q: 'Uma fábrica de remédios quer distribuir o custo da atividade “inspecionar lotes” pelo custeio baseado em atividades. O direcionador mais adequado é:',
      alt: ['o faturamento de cada produto;', 'o número de lotes inspecionados de cada produto;', 'a área ocupada pelo escritório;', 'o salário da diretoria;', 'o preço de venda de cada produto.'], gab: 1, com: 'Deve haver <b>causa e efeito</b>: mais lotes, mais inspeção.', ex: ['Não causa o custo da inspeção.', '', 'Não tem relação com a inspeção.', 'É um recurso de outra área.', 'Não causa o custo da inspeção.'] },
    { id: 'dp-fgv05', b: 'FGV', tipo: 'ME', s: 'cal', d: 3, k: 'dp-c8', pg: 'kk-kk', q: 'Uma indústria usa o custeio baseado em atividades. Comprar custou R$ 24.000,00, em 120 pedidos. Preparar máquinas custou R$ 36.000,00, em 90 preparações. O produto X exigiu 30 pedidos e 45 preparações, para 1.000 unidades. O custo indireto por unidade de X é de:',
      alt: ['R$ 6,00;', 'R$ 18,00;', 'R$ 24,00;', 'R$ 30,00;', 'R$ 60,00.'], gab: 2, com: 'Comprar: 200 × 30 = 6.000. Preparar: 400 × 45 = 18.000. 24.000 ÷ 1.000 = <b>24</b>.', ex: ['Contou só a atividade de comprar.', 'Contou só a atividade de preparar máquinas.', '', 'Atribuiu a X metade de todos os custos.', 'Atribuiu a X todos os custos.'] },
    { id: 'dp-fgv06', b: 'FGV', tipo: 'ME', s: 'abc', d: 3, k: 'dp-c9', pg: 'ixxx-', q: 'Uma fábrica faz um produto comum, em grande volume, e um especial, em lotes pequenos, que exige muitas preparações de máquina. Todos os custos indiretos são rateados pelo volume produzido. O efeito provável é:',
      alt: ['custo do especial maior do que deveria ser;', 'custo correto dos dois, pois o total não muda;', 'custo indireto total maior;', 'custo do comum menor do que deveria ser;', 'custo do especial menor do que deveria ser.'], gab: 4, com: 'O volume é do produto comum. As preparações são do especial, mas <b>o rateio não mostra isso</b>.', ex: ['O volume dele é pequeno: ele recebe pouco custo.', 'O total é o mesmo, mas a divisão fica distorcida.', 'O rateio só divide o custo.', 'Ele recebe parte do custo causado pelo especial.', ''] },
    { id: 'dp-fgv07', b: 'FGV', tipo: 'ME', s: 'cal', d: 2, k: 'dp-c10', pg: 'xx-xx', q: 'Ao mapear as atividades, uma indústria descobriu que gasta muito para mover materiais entre dois galpões. O cliente não percebe benefício nenhum nisso. A informação serve, sobretudo, para:',
      alt: ['aumentar o rateio aos produtos mais baratos;', 'classificar o gasto como investimento;', 'reduzir ou eliminar uma atividade que não agrega valor;', 'excluir o gasto da contabilidade;', 'provar que o custeio por atividades é barato.'], gab: 2, com: 'O ABC mostra atividades que <b>não agregam valor</b> ao cliente. Elas são alvo de redução.', ex: ['Mudar o rateio não reduz o gasto.', 'Mover materiais não gera ativo.', '', 'O gasto existe e deve ser registrado.', 'O método é caro e trabalhoso.'] },
    { id: 'dp-fcc01', b: 'FCC', tipo: 'ME', s: 'rat', d: 1, k: 'dp-c1', pg: '-cccc', q: 'A distribuição de custos indiretos aos produtos, por meio de um critério escolhido, denomina-se',
      alt: ['rateio.', 'depreciação.', 'desembolso.', 'apropriação direta.', 'capitalização.'], gab: 0, com: 'Exemplos de critério: horas-máquina, área e mão de obra.', ex: ['', 'É a perda de valor de um bem pelo uso.', 'É o pagamento.', 'É a dos custos diretos, medidos por produto.', 'É o registro do gasto no ativo.'] },
    { id: 'dp-fcc02', b: 'FCC', tipo: 'ME', s: 'dep', d: 2, k: 'dp-c2', pg: 'xxx-x', q: 'Em uma fábrica de carros, é departamento de produção',
      alt: ['a manutenção.', 'o almoxarifado.', 'o controle de qualidade.', 'a pintura.', 'a administração da fábrica.'], gab: 3, com: 'Ele <b>atua diretamente</b> no produto.', ex: ['Apoia os outros: é de serviços.', 'Apoia os outros: é de serviços.', 'Em geral, é tratado como de serviços.', '', 'Apoia os outros: é de serviços.'] },
    { id: 'dp-fcc03', b: 'FCC', tipo: 'ME', s: 'dep', d: 3, k: 'dp-c4', pg: 'c-ccx', q: 'O método de distribuição que reconhece a troca de serviços, nos dois sentidos, entre os departamentos de serviços é o',
      alt: ['direto.', 'recíproco.', 'sequencial.', 'do custeio variável.', 'do custo-padrão.'], gab: 1, com: 'É o mais completo e o mais trabalhoso dos três.', ex: ['Não há repasse entre departamentos de serviços.', '', 'Há repasse, mas sem volta.', 'É método de custeio, e não de distribuição entre departamentos.', 'É ferramenta de controle.'] },
    { id: 'dp-fcc04', b: 'FCC', tipo: 'ME', s: 'abc', d: 2, k: 'dp-c5', pg: 'iixi-', q: 'No custeio baseado em atividades, a atribuição dos custos segue a ordem',
      alt: ['produtos, atividades e recursos.', 'atividades, recursos e produtos.', 'produtos, recursos e departamentos.', 'recursos, produtos e atividades.', 'recursos, atividades e produtos.'], gab: 4, com: 'Primeiro, vê-se o que cada <b>atividade</b> consome. Depois, quem usa cada atividade.', ex: ['A ordem está invertida.', 'Os recursos vêm antes das atividades.', 'Faltam as atividades.', 'Os produtos vêm por último.', ''] },
    { id: 'dp-fcc05', b: 'FCC', tipo: 'ME', s: 'dir', d: 2, k: 'dp-c7', pg: 'cc-xx', q: 'O direcionador de atividades tem a função de indicar',
      alt: ['como as atividades consomem os recursos.', 'como os recursos são comprados.', 'como os produtos consomem as atividades.', 'o preço de venda de cada produto.', 'o lucro de cada produto.'], gab: 2, com: 'É o do <b>segundo estágio</b>: leva o custo da atividade ao produto.', ex: ['É a função do direcionador de recursos.', 'Não é função de direcionador.', '', 'O direcionador trata de custo.', 'O lucro depende também da receita.'] },
    { id: 'dp-fcc06', b: 'FCC', tipo: 'ME', s: 'cal', d: 2, k: 'dp-c8', pg: 'kk-kk', q: 'A atividade de inspeção custou R$ 18.000,00 no mês, com 60 inspeções. Um produto passou por 25 delas. O custo de inspeção atribuído a ele é de',
      alt: ['R$ 300,00.', 'R$ 720,00.', 'R$ 7.500,00.', 'R$ 9.000,00.', 'R$ 10.500,00.'], gab: 2, com: '18.000 ÷ 60 = 300. 300 × 25 = <b>7.500</b>.', ex: ['É o custo de uma inspeção.', 'Dividiu o custo por 25.', '', 'Atribuiu metade do custo.', 'É a parcela dos outros produtos.'] },
    { id: 'dp-fcc07', b: 'FCC', tipo: 'ME', s: 'cal', d: 3, k: 'dp-c8', pg: 'ki-kk', q: 'Os custos indiretos de uma fábrica somam R$ 80.000,00. Pelo rateio por horas, o produto Y recebe 25% do total. Pelo custeio baseado em atividades, recebe 45% da atividade 1, de R$ 50.000,00, e 30% da atividade 2, de R$ 30.000,00. Em relação ao rateio, o custo atribuído a Y, no segundo método, é',
      alt: ['R$ 2.500,00 maior.', 'R$ 11.500,00 menor.', 'R$ 11.500,00 maior.', 'R$ 20.000,00 maior.', 'R$ 31.500,00 maior.'], gab: 2, com: 'Rateio: 20.000. ABC: 22.500 + 9.000 = 31.500. Diferença: <b>11.500</b> a mais.', ex: ['Esqueceu a atividade 2.', 'O sinal está invertido.', '', 'É o valor atribuído pelo rateio.', 'É o valor atribuído, e não a diferença.'] },
    { id: 'dp-fcc08', b: 'FCC', tipo: 'ME', s: 'abc', d: 3, k: 'dp-c10', pg: '-xxxx', q: 'É limitação do custeio baseado em atividades',
      alt: ['ter implantação cara e exigir muitos dados.', 'impedir a análise de atividades.', 'só servir a empresas com um único produto.', 'ignorar os custos indiretos.', 'usar critérios sem relação de causa.'], gab: 0, com: 'É preciso mapear atividades, medir direcionadores e <b>revisar</b> tudo.', ex: ['', 'Essa análise é a base do método.', 'Ele ajuda mais quando os produtos são diferentes.', 'O foco dele são os indiretos.', 'Ele busca a relação de causa e efeito.'] }
  ]
});
