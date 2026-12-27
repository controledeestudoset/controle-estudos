/* Central de Estudos — Contabilidade Geral › Imobilizado e depreciação. Conteúdo autoral; ids FIXOS. */
(() => {
const S = 'https://www.planalto.gov.br/ccivil_03/leis/l6404compilada.htm';
centralAdd({
  id: 'cg-imobilizado', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Lei 6.404/1976, arts. 179 e 183, conferidos no Planalto; CPC 27, em resumo nosso, conferido em material de estudo; exemplos e questões próprios',
  resumo: [
    { t: '🏭 Quanto custa o bem', ini: 'o custo é tudo o que foi preciso para deixar o bem pronto para funcionar.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Entra no custo</th><th>Não entra</th></tr></thead><tbody>
      <tr><td><b>Preço</b>, menos descontos</td><td>Imposto que se <b>recupera</b></td></tr>
      <tr><td><b>Frete</b> e montagem</td><td><b>Treina&shy;mento</b></td></tr>
      <tr><td>Preparo do <b>local</b></td><td><b>Propa&shy;ganda</b> e inauguração</td></tr>
      <tr><td><b>Testes</b></td><td>Gastos <b>admi&shy;nistrativos</b></td></tr>
      <tr><td><b>Desmon&shy;tagem</b> futura obrigatória</td><td><b>Mudar</b> a máquina de lugar depois</td></tr></tbody></table></div>
      <p><b>Imposto:</b> se a empresa <b>não recupera</b>, ele entra no custo.</p>
      <p><b>Compra a prazo:</b> vale o preço <b>à vista</b>. A diferença é <b>juro</b>.</p>
      <p><b>É imobilizado</b> o bem que se toca, usado na atividade e por <b>mais de um período</b>.</p>` },
    { t: '🔧 Gastos depois da compra', ini: 'nem todo gasto com o bem aumenta o valor dele no balanço.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Gasto</th><th>Vai para</th></tr></thead><tbody>
      <tr><td>Óleo, limpeza, conserto <b>do dia a dia</b></td><td><b>Despesa</b></td></tr>
      <tr><td>Troca de peça <b>importante</b> que traz benefício futuro</td><td><b>Imobi&shy;lizado</b></td></tr>
      <tr><td>Reforma que <b>aumenta</b> a vida útil ou a capacidade</td><td><b>Imobi&shy;lizado</b></td></tr></tbody></table></div>
      <p><b>Trocou a peça?</b> A nova <b>entra</b> e a velha <b>sai</b> do balanço.</p>
      <p><b>Partes diferentes, prazos diferentes:</b> uma parte de custo <b>significativo</b> é depreciada <b>separada</b>. É o caso do motor e da estrutura de um avião.</p>
      <p><b>Reavaliar para cima</b> por vontade própria é <b>proibido</b> no Brasil desde a Lei 11.638/2007.</p>` },
    { t: '📉 Como funciona a depreciação', ini: 'depreciar é dividir o custo do bem pelo tempo em que ele será usado.', h: `
      <p><b>Valor depreciável</b> = custo − valor <b>residual</b>.</p>
      <p><b>Valor residual</b> é o que se espera receber pelo bem no <b>fim</b> da vida útil.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Quando</th><th>O que ocorre</th></tr></thead><tbody>
      <tr><td><b>Pronto</b> para usar</td><td><b>Começa</b></td></tr>
      <tr><td>Bem <b>parado</b></td><td><b>Continua</b></td></tr>
      <tr><td><b>Mantido para venda</b> ou baixado</td><td><b>Para</b></td></tr></tbody></table></div>
      <p><b>Terreno não se deprecia,</b> em regra. O <b>prédio</b> em cima dele, sim.</p>
      <p><b>Três palavras da lei:</b></p>
      <ul><li><b>depreciação</b>: bens físicos;</li><li><b>amortização</b>: direitos com prazo;</li><li><b>exaustão</b>: minas e florestas.</li></ul>` },
    { t: '🧮 Os três métodos', ini: 'o método deve mostrar como o bem é consumido. Veja o mesmo bem nos dois primeiros.', h: `
      <p><b>Dados:</b> custo de 50.000, residual de 2.000 e 4 anos. Valor depreciável: <b>48.000</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ano</th><th>Linear</th><th>Soma dos dígitos</th></tr></thead><tbody>
      <tr><td>1</td><td>12.000</td><td>4/10 = 19.200</td></tr>
      <tr><td>2</td><td>12.000</td><td>3/10 = 14.400</td></tr>
      <tr><td>3</td><td>12.000</td><td>2/10 = 9.600</td></tr>
      <tr><td>4</td><td>12.000</td><td>1/10 = 4.800</td></tr></tbody></table></div>
      <p><b>Linear:</b> o mesmo valor todo ano.</p>
      <p><b>Soma dos dígitos:</b> some os anos (1 + 2 + 3 + 4 = 10). No decrescente, o primeiro ano leva a <b>maior</b> fração.</p>
      <p><b>Unidades produzidas:</b> depende do <b>uso</b>. Se nada foi produzido, pode ser <b>zero</b>.</p>
      <p><b>Menos de um ano:</b> conte só os <b>meses</b>.</p>` },
    { t: '🔄 Revisar e dar baixa', ini: 'as estimativas podem mudar, e o bem um dia sai da empresa.', h: `
      <p><b>Todo ano,</b> pelo menos no fim do exercício, a empresa <b>revisa</b> a vida útil e o valor residual.</p>
      <p><b>Mudou a estimativa?</b> Vale <b>daqui para a frente</b>. Não se refaz o passado.</p>
      <p><b>Exemplo:</b> bem de 24.000, sem residual, para 6 anos. Após 2 anos, sobram 16.000. Se a nova previsão é de mais <b>8 anos</b>, a depreciação passa a <b>2.000</b> por ano.</p>
      <p><b>Valor contábil</b> = custo − depreciação acumulada − perdas.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Na venda</th><th>Resultado</th></tr></thead><tbody>
      <tr><td>Preço <b>maior</b> que o valor contábil</td><td><b>Ganho</b></td></tr>
      <tr><td>Preço <b>menor</b></td><td><b>Perda</b></td></tr></tbody></table></div>
      <p><b>Bem totalmente depreciado</b> e em uso <b>continua</b> no balanço, com o custo e a depreciação acumulada.</p>` }
  ],
  bizus: ['Pronto para usar? Até aí é custo.', 'Rotina é despesa; melhoria é ativo.', 'Parado também deprecia.', 'Soma dos dígitos: o primeiro ano leva mais.', 'Mudou a estimativa? Só daqui para a frente.'],
  jogos: [
    { id: 'ji-j1', tipo: 'liga', t: 'Entra no custo da máquina?', op: ['Entra', 'Não entra'], itens: [
      { q: 'Treinamento de quem vai usar', r: 1, e: 'É despesa.' }, { q: 'Frete até a fábrica', r: 0, e: 'Sem ele, a máquina não chega.' }] },
    { id: 'ji-j2', tipo: 'liga', t: 'Despesa ou imobilizado?', op: ['Despesa', 'Imobilizado'], itens: [
      { q: 'Motor novo que dobra a vida útil', r: 1, e: 'Traz benefício futuro.' }, { q: 'Troca de óleo', r: 0, e: 'É rotina.' }] },
    { id: 'ji-j3', tipo: 'liga', t: 'Deprecia?', op: ['Deprecia', 'Não deprecia'], itens: [
      { q: 'Terreno', r: 1, e: 'Em regra, não tem fim de vida útil.' }, { q: 'Máquina parada', r: 0, e: 'Parar de usar não interrompe.' }] },
    { id: 'ji-j4', tipo: 'liga', t: 'Qual método?', op: ['Linear', 'Soma dos dígitos', 'Unidades produzidas'], itens: [
      { q: 'O primeiro ano leva a maior parte', r: 1, e: 'No modo decrescente.' }, { q: 'Valor igual todo ano', r: 0, e: 'É constante.' }, { q: 'Pode ser zero se nada foi feito', r: 2, e: 'Depende do uso.' }] },
    { id: 'ji-j5', tipo: 'liga', t: 'Valor contábil de 10.000: ganho ou perda?', op: ['Ganho', 'Perda'], itens: [
      { q: 'Vendido por 8.000', r: 1, e: 'Recebeu menos que o valor contábil.' }, { q: 'Vendido por 13.000', r: 0, e: 'Recebeu 3.000 a mais.' }] }
  ],
  fonte: {
    i179: { r: 'Lei 6.404/1976, art. 179, IV', u: S, t: 'IV – no ativo <b>imobilizado</b>: os direitos que tenham por objeto <b>bens corpóreos</b> destinados à <b>manutenção das atividades</b> da companhia ou da empresa ou exercidos com essa finalidade, inclusive os decorrentes de operações que transfiram à companhia os <b>benefícios, riscos e controle</b> desses bens;' },
    i183: { r: 'Lei 6.404/1976, art. 183, V e § 2º', u: S, t: 'V - os direitos classificados no imobilizado, pelo <b>custo de aquisição, deduzido</b> do saldo da respectiva conta de depreciação, amortização ou exaustão; […] § 2º A diminuição do valor dos elementos dos ativos imobilizado e intangível será registrada periodicamente nas contas de: a) <b>depreciação</b>, quando corresponder à perda do valor dos direitos que têm por objeto <b>bens físicos</b> sujeitos a desgaste ou perda de utilidade por <b>uso, ação da natureza ou obsolescência</b>; b) <b>amortização</b>, quando corresponder à perda do valor do capital aplicado na aquisição de <b>direitos</b> da propriedade industrial ou comercial e quaisquer outros com existência ou exercício de <b>duração limitada</b> […]; c) <b>exaustão</b>, quando corresponder à perda do valor, decorrente da sua <b>exploração</b>, de direitos cujo objeto sejam recursos <b>minerais ou florestais</b> […]' },
    i183r: { r: 'Lei 6.404/1976, art. 183, § 3º, II', u: S, t: '§ 3º A companhia deverá efetuar, <b>periodicamente</b>, análise sobre a recuperação dos valores registrados no imobilizado e no intangível, a fim de que sejam: […] II – <b>revisados e ajustados</b> os critérios utilizados para determinação da <b>vida útil</b> econômica estimada e para cálculo da depreciação, exaustão e amortização.' }
  },
  lei: [['i179'], [], ['i183'], [], ['i183r']],
  subs: [['cus', 'Custo do bem'], ['dep', 'Gastos depois da compra'], ['fun', 'Depreciação'], ['met', 'Métodos'], ['bai', 'Revisão e baixa']],
  tec: [],
  cards: [
    { id: 'ji-c1', f: 'O que entra no custo do imobilizado?', v: 'Tudo para deixá-lo <b>pronto para funcionar</b>' },
    { id: 'ji-c2', f: 'Imposto na compra do bem?', v: '• Recuperável: <b>fora</b><br>• Não recuperável: <b>entra</b>' },
    { id: 'ji-c3', f: 'Treinamento e propaganda?', v: '<b>Despesa</b>' },
    { id: 'ji-c4', f: 'Manutenção do dia a dia?', v: '<b>Despesa</b>' },
    { id: 'ji-c5', f: 'Troca de peça importante?', v: 'A nova <b>entra</b><br>A velha <b>sai</b>' },
    { id: 'ji-c6', f: 'Reavaliação espontânea?', v: '<b>Proibida</b> no Brasil' },
    { id: 'ji-c7', f: 'Valor depreciável?', v: 'Custo − valor <b>residual</b>' },
    { id: 'ji-c8', f: 'Quando começa a depreciação?', v: 'Quando o bem está <b>pronto para uso</b>' },
    { id: 'ji-c9', f: 'Bem parado deprecia?', v: '<b>Sim</b>' },
    { id: 'ji-c10', f: 'Terreno deprecia?', v: 'Em regra, <b>não</b>' },
    { id: 'ji-c11', f: 'Depreciação, amortização e exaustão?', v: '• Bens físicos<br>• Direitos com prazo<br>• Minas e florestas' },
    { id: 'ji-c12', f: 'Método linear?', v: 'Valor depreciável ÷ <b>vida útil</b>' },
    { id: 'ji-c13', f: 'Soma dos dígitos decrescente?', v: 'O 1º ano leva a <b>maior</b> fração' },
    { id: 'ji-c14', f: 'Unidades produzidas?', v: 'Depende do <b>uso</b>' },
    { id: 'ji-c15', f: 'Mudou a vida útil estimada?', v: 'Vale <b>daqui para a frente</b>' },
    { id: 'ji-c16', f: 'Ganho ou perda na venda?', v: 'Preço − valor <b>contábil</b>' }
  ],
  questoes: [
    { id: 'ji-ce01', b: 'Cebraspe', tipo: 'CE', s: 'cus', d: 3, k: 'ji-c3', pg: 'i', q: 'O gasto para treinar os funcionários que vão operar a máquina nova faz parte do custo do imobilizado.', gab: 'E', x: ['faz parte do custo do imobilizado', 'é despesa do período'], com: '<b>O correto seria:</b> o custo para no que deixa o <b>bem</b> pronto para funcionar.' },
    { id: 'ji-ce02', b: 'Cebraspe', tipo: 'CE', s: 'cus', d: 3, k: 'ji-c2', q: 'O imposto não recuperável pago na compra de um veículo de uso integra o custo desse veículo.', gab: 'C', com: 'Se fosse <b>recuperável</b>, ficaria fora.' },
    { id: 'ji-ce03', b: 'Cebraspe', tipo: 'CE', s: 'dep', d: 3, k: 'ji-c6', pg: 'x', q: 'Se o valor de mercado de um prédio de uso subir, a empresa pode aumentar o valor dele no balanço por reavaliação espontânea.', gab: 'E', x: ['pode aumentar', 'não pode aumentar'], com: '<b>O correto seria:</b> a reavaliação foi <b>proibida</b> no Brasil.' },
    { id: 'ji-ce04', b: 'Cebraspe', tipo: 'CE', s: 'dep', d: 3, k: 'ji-c5', q: 'Quando uma peça importante é trocada e o gasto vai para o imobilizado, o valor da peça antiga deve sair do balanço.', gab: 'C', com: 'Do contrário, haveria <b>duas</b> peças registradas.' },
    { id: 'ji-ce05', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 3, k: 'ji-c8', q: 'Uma máquina comprada em janeiro, mas só instalada e pronta para uso em março, começa a ser depreciada em março.', gab: 'C', com: 'O que conta é estar <b>disponível</b> para uso.' },
    { id: 'ji-ce06', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 3, k: 'ji-c9', pg: 't', q: 'A depreciação linear é interrompida nos meses em que a máquina fica parada por falta de pedidos.', gab: 'E', x: ['é interrompida', 'continua'], com: '<b>O correto seria:</b> o bem parado também <b>envelhece</b>.' },
    { id: 'ji-ce07', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 2, k: 'ji-c11', l: ['i183'], pg: 'c', q: 'A perda de valor de uma mina, causada pela extração do minério, é registrada como amortização.', gab: 'E', x: ['amortização', 'exaustão'], com: '<b>O correto seria:</b> a palavra da lei para minas e florestas é <b>exaustão</b>.' },
    { id: 'ji-ce08', b: 'Cebraspe', tipo: 'CE', s: 'met', d: 3, k: 'ji-c14', q: 'No método das unidades produzidas, a depreciação do período pode ser zero se não houver produção.', gab: 'C', com: 'O cálculo segue o <b>uso</b> do bem.' },
    { id: 'ji-ce09', b: 'Cebraspe', tipo: 'CE', s: 'bai', d: 3, k: 'ji-c15', q: 'A mudança na vida útil estimada de um bem altera a depreciação dos períodos atual e futuros, sem refazer os anteriores.', gab: 'C', com: 'É mudança de <b>estimativa</b>, e não erro.' },
    { id: 'ji-fgv01', b: 'FGV', tipo: 'ME', s: 'cus', d: 3, k: 'ji-c1', pg: 'c-ccc', q: 'Uma fábrica comprou uma máquina por R$ 80.000, valor que inclui R$ 9.000 de ICMS recuperável. Pagou ainda R$ 3.000 de frete, R$ 4.000 de instalação e R$ 2.500 de treinamento. O custo da máquina é de:',
      alt: ['R$ 71.000;', 'R$ 78.000;', 'R$ 80.500;', 'R$ 87.000;', 'R$ 89.500.'], gab: 1, com: '80.000 − 9.000 + 3.000 + 4.000.', ex: ['Esquece o frete e a instalação.', '', 'Inclui o treinamento.', 'Inclui o imposto recuperável.', 'Inclui tudo.'] },
    { id: 'ji-fgv02', b: 'FGV', tipo: 'ME', s: 'met', d: 3, k: 'ji-c12', pg: '-cccc', q: 'Um equipamento de R$ 66.000 foi comprado em 1º de abril e ficou pronto para uso em 1º de julho do mesmo ano. O valor residual é de R$ 6.000, e a vida útil, de 5 anos. Pelo método linear, a depreciação desse primeiro ano é de:',
      alt: ['R$ 6.000;', 'R$ 6.600;', 'R$ 9.000;', 'R$ 12.000;', 'R$ 13.200.'], gab: 0, com: '12.000 por ano, vezes <b>6 meses</b> de 12.', ex: ['', 'Esquece o valor residual.', 'Conta desde a compra.', 'Conta o ano inteiro.', 'Conta o ano inteiro e esquece o residual.'] },
    { id: 'ji-fgv03', b: 'FGV', tipo: 'ME', s: 'met', d: 3, k: 'ji-c13', pg: 'cc-cc', q: 'Um bem custou R$ 48.000, tem valor residual de R$ 3.000 e vida útil de 5 anos. Pela soma dos dígitos, em ordem decrescente, a depreciação do segundo ano é de:',
      alt: ['R$ 6.000;', 'R$ 9.000;', 'R$ 12.000;', 'R$ 12.800;', 'R$ 15.000.'], gab: 2, com: '45.000 vezes <b>4/15</b>.', ex: ['Usa a fração 2/15, da ordem crescente.', 'Usa o método linear.', '', 'Esquece o valor residual.', 'É a depreciação do primeiro ano.'] },
    { id: 'ji-fgv04', b: 'FGV', tipo: 'ME', s: 'bai', d: 3, k: 'ji-c15', pg: 'ccc-c', q: 'Uma máquina de R$ 60.000, sem valor residual, tinha vida útil de 10 anos. Após 4 anos de depreciação linear, a empresa concluiu que ela só vai durar mais 3 anos. A nova depreciação anual é de:',
      alt: ['R$ 3.600;', 'R$ 6.000;', 'R$ 9.000;', 'R$ 12.000;', 'R$ 20.000.'], gab: 3, com: 'Sobram 36.000, divididos por <b>3</b>.', ex: ['Divide o saldo pelos 10 anos iniciais.', 'Mantém a depreciação antiga.', 'Divide o saldo pelos 4 anos que passaram.', '', 'Divide o custo inteiro por 3.'] },
    { id: 'ji-fgv05', b: 'FGV', tipo: 'ME', s: 'dep', d: 3, k: 'ji-c4', pg: '-cccc', q: 'Uma transportadora trocou o óleo e lavou um caminhão. No mesmo mês, pôs nele um motor novo, que prolonga em seis anos a vida útil. Os gastos devem ser registrados assim:',
      alt: ['óleo e lavagem como despesa, motor no imobilizado;', 'tudo no imobilizado;', 'óleo e lavagem no imobilizado, motor como despesa;', 'tudo como despesa do mês;', 'óleo, lavagem e motor no estoque.'], gab: 0, com: 'Rotina é despesa, e <b>melhoria</b> é ativo.', ex: ['', 'Óleo e lavagem são rotina.', 'Está invertido.', 'O motor traz benefício por anos.', 'Nada disso é para vender.'] },
    { id: 'ji-fgv06', b: 'FGV', tipo: 'ME', s: 'fun', d: 3, k: 'ji-c10', pg: 'c-ccc', q: 'Uma loja comprou um imóvel por R$ 500.000, dos quais R$ 200.000 se referem ao terreno. Não há valor residual, e o prédio dura 25 anos. Pelo método linear, a depreciação anual é de:',
      alt: ['R$ 8.000;', 'R$ 12.000;', 'R$ 15.000;', 'R$ 20.000;', 'R$ 25.000.'], gab: 1, com: 'Só o <b>prédio</b> de 300.000 se deprecia.', ex: ['Deprecia o terreno, e não o prédio.', '', 'Usa 20 anos para o prédio.', 'Deprecia o imóvel inteiro.', 'Usa 20 anos e o imóvel inteiro.'] },
    { id: 'ji-fgv07', b: 'FGV', tipo: 'ME', s: 'cus', d: 3, k: 'ji-c1', pg: 'ccc-c', q: 'Uma mineradora é obrigada por contrato a desmontar uma torre e recuperar o terreno no fim do uso. A estimativa inicial desse gasto, a valor presente, deve ser:',
      alt: ['ignorada, por ser só uma estimativa;', 'lançada como despesa só no fim do uso;', 'descontada do custo da torre;', 'somada ao custo da torre, com registro de uma obrigação;', 'registrada como receita futura.'], gab: 3, com: 'A obrigação nasce ao <b>instalar</b> o bem.', ex: ['A estimativa confiável é registrada.', 'A obrigação já existe.', 'O gasto aumenta o custo.', '', 'É gasto, e não receita.'] },
    { id: 'ji-fcc01', b: 'FCC', tipo: 'ME', s: 'fun', d: 2, k: 'ji-c7', pg: 'c-ccc', q: 'O valor depreciável de um ativo é o custo menos',
      alt: ['o preço de mercado.', 'o valor residual.', 'o lucro esperado.', 'o frete pago na compra.', 'a despesa de manutenção.'], gab: 1, com: 'O residual <b>volta</b> para a empresa no fim.', ex: ['Ele não entra nessa conta.', '', 'Não faz parte do cálculo.', 'O frete integra o custo.', 'É despesa do período.'] },
    { id: 'ji-fcc02', b: 'FCC', tipo: 'ME', s: 'met', d: 3, k: 'ji-c14', pg: 'cc-cc', q: 'Uma máquina de R$ 90.000, com valor residual de R$ 10.000, pode produzir 40.000 peças em toda a vida útil. No ano, produziu 6.000 peças. A depreciação pelas unidades produzidas é de',
      alt: ['R$ 1.500.', 'R$ 2.000.', 'R$ 12.000.', 'R$ 13.500.', 'R$ 15.000.'], gab: 2, com: '80.000 ÷ 40.000 dá <b>R$ 2</b> por peça.', ex: ['Usa só o valor residual.', 'É o valor de mil peças.', '', 'Esquece o valor residual.', 'Soma o valor residual ao custo.'] },
    { id: 'ji-fcc03', b: 'FCC', tipo: 'ME', s: 'bai', d: 3, k: 'ji-c16', pg: 'cccc-', q: 'Um veículo que custou R$ 70.000 tem depreciação acumulada de R$ 42.000. Foi vendido à vista por R$ 31.000. O resultado da venda é',
      alt: ['perda de R$ 39.000.', 'perda de R$ 11.000.', 'perda de R$ 3.000.', 'ganho de R$ 31.000.', 'ganho de R$ 3.000.'], gab: 4, com: 'O valor contábil era de <b>28.000</b>.', ex: ['Compara com o custo original.', 'Compara com a depreciação acumulada.', 'O preço passou do valor contábil.', 'Esquece de tirar o valor contábil.', ''] },
    { id: 'ji-fcc04', b: 'FCC', tipo: 'ME', s: 'fun', d: 3, k: 'ji-c11', l: ['i183'], pg: 'cc-cc', q: 'A diminuição de valor de um direito com prazo limitado, como uma patente, é registrada na conta de',
      alt: ['exaustão.', 'depreciação.', 'amortização.', 'reavaliação.', 'provisão.'], gab: 2, com: 'É a palavra para <b>direitos</b>.', ex: ['É para minas e florestas.', 'É para bens físicos.', '', 'É proibida por vontade própria.', 'Trata de obrigação incerta.'] },
    { id: 'ji-fcc05', b: 'FCC', tipo: 'ME', s: 'cus', d: 2, k: 'ji-c3', pg: '-cccc', q: 'Não faz parte do custo de uma máquina industrial',
      alt: ['a inauguração da nova linha.', 'a montagem no local.', 'o teste antes do uso.', 'o frete até a fábrica.', 'o preparo do piso para recebê-la.'], gab: 0, com: 'A <b>festa</b> não deixa a máquina pronta.', ex: ['', 'Entra no custo.', 'Entra no custo.', 'Entra no custo.', 'Entra no custo.'] },
    { id: 'ji-fcc06', b: 'FCC', tipo: 'ME', s: 'fun', d: 3, k: 'ji-c8', pg: 'ccc-c', q: 'A depreciação de um item do imobilizado começa quando ele',
      alt: ['é pago por inteiro.', 'é encomendado ao fornecedor.', 'gera a primeira receita.', 'está disponível para uso.', 'é usado pela primeira vez, em qualquer caso.'], gab: 3, com: 'O bem está no <b>local</b> e em <b>condição</b> de funcionar.', ex: ['O pagamento não define o início.', 'O bem ainda nem chegou.', 'Pode começar antes.', '', 'Basta estar pronto.'] },
    { id: 'ji-fcc07', b: 'FCC', tipo: 'ME', s: 'dep', d: 2, k: 'ji-c4', pg: 'c-ccc', q: 'Os gastos com a manutenção diária dos equipamentos são registrados como',
      alt: ['custo do imobilizado.', 'despesa do período.', 'valor residual.', 'reserva de lucros.', 'ativo intangível.'], gab: 1, com: 'Eles só <b>mantêm</b> o bem funcionando.', ex: ['Só entra o que traz novo benefício futuro.', '', 'É o que se espera receber no fim.', 'É conta do patrimônio líquido.', 'Não há bem incorpóreo.'] },
    { id: 'ji-fcc08', b: 'FCC', tipo: 'ME', s: 'met', d: 1, k: 'ji-c12', pg: 'cccc-', q: 'No método linear, sem mudança nas estimativas, a depreciação anual é',
      alt: ['maior no primeiro ano.', 'maior no último ano.', 'sempre zero nos meses sem uso.', 'igual ao número de peças feitas.', 'constante.'], gab: 4, com: 'É a divisão <b>igual</b> pelo tempo.', ex: ['É o caso da soma dos dígitos decrescente.', 'É o caso da ordem crescente.', 'No linear, ela continua.', 'É ligada às unidades produzidas.', ''] }
  ]
});
})();
