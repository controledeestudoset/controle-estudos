/* Central de Estudos — Contabilidade Pública › Procedimentos patrimoniais. Conteúdo autoral; ids FIXOS. */
(() => {
const L = 'https://www.planalto.gov.br/ccivil_03/leis/l4320.htm';
centralAdd({
  id: 'cp-patrimonial', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Lei 4.320/1964, arts. 94 a 96, 100 e 106, conferidos no Planalto; MCASP e NBC TSP 01, 03, 04, 07 e 08, em resumo nosso, conferidos em material de estudo; situações próprias',
  resumo: [
    { t: '🔄 Variações patrimoniais', ini: 'comprar um carro à vista só troca dinheiro por carro. Gastar com luz deixa o governo com menos riqueza.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Variação</th><th>Patrimônio líquido</th><th>Exemplo</th></tr></thead><tbody>
      <tr><td><b>Qualitativa</b></td><td><b>Não muda</b></td><td>Compra de veículo à vista</td></tr>
      <tr><td><b>Aumentativa (VPA)</b></td><td><b>Aumenta</b></td><td>Lançamento do IPTU</td></tr>
      <tr><td><b>Diminutiva (VPD)</b></td><td><b>Diminui</b></td><td>Depreciação</td></tr></tbody></table></div>
      <p>VPA e VPD são as variações <b>quantitativas</b>.</p>
      <p><b>Nem toda variação passa pelo orçamento.</b> Depreciação e doação de um bem são <b>independentes</b> da execução orçamentária.</p>` },
    { t: '📦 Caixa, créditos e estoques', ini: 'a ideia é não mostrar um bem por valor maior do que ele pode render ou custar hoje.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Item</th><th>Como se mede</th></tr></thead><tbody>
      <tr><td><b>Moeda estrangeira</b></td><td>Câmbio da <b>data do balanço</b></td></tr>
      <tr><td><b>Estoques em geral</b></td><td>Custo ou <b>valor realizável líquido</b>, o menor</td></tr>
      <tr><td><b>Para distribuição gratuita</b></td><td>Custo ou <b>custo corrente de reposição</b>, o menor</td></tr>
      <tr><td><b>Almoxarifado</b></td><td><b>Preço médio ponderado</b> das compras</td></tr></tbody></table></div>
      <p><b>Valor realizável líquido:</b> preço estimado de venda <b>menos</b> os custos para concluir e vender.</p>` },
    { t: '🏛️ Imobilizado', ini: 'o bem entra pelo que custou para ficar pronto para uso. O conserto de rotina não aumenta esse valor.', h: `
      <p><b>Entra no custo:</b> preço sem os descontos, tributos não recuperáveis, frete, preparo do local e instalação.</p>
      <p><b>Fica fora:</b> custos administrativos.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Situação</th><th>Valor ou registro</th></tr></thead><tbody>
      <tr><td><b>Recebido em doação</b></td><td><b>Valor justo</b> na data da aquisição</td></tr>
      <tr><td><b>Transferido por outro órgão</b></td><td><b>Valor contábil líquido</b> da origem</td></tr>
      <tr><td><b>Manutenção periódica</b></td><td><b>VPD</b></td></tr>
      <tr><td><b>Melhoria significativa</b></td><td>Soma ao <b>ativo</b></td></tr></tbody></table></div>` },
    { t: '💡 Intangível', ini: 'intangível é o que não se pode tocar, mas tem valor. Um software é o exemplo mais comum.', h: `
      <p>É ativo <b>não monetário</b>, <b>sem substância física</b>, <b>identificável</b> e controlado pela entidade.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Projeto interno</th><th>Registro</th></tr></thead><tbody>
      <tr><td><b>Pesquisa</b></td><td><b>VPD</b>, sempre</td></tr>
      <tr><td><b>Desenvolvimento</b></td><td><b>Ativo</b>, se cumprir todos os critérios</td></tr></tbody></table></div>
      <p><b>O que já virou VPD não volta</b> para o ativo.</p>
      <p><b>Software:</b> se for parte integrante da máquina, é <b>imobilizado</b>. Se não for, é <b>intangível</b>.</p>` },
    { t: '⚖️ Tributos e provisões', ini: 'provisão é uma dívida que o ente já tem, mas ainda sem saber bem quanto ou quando vai pagar.', h: `
      <p><b>Tributo</b> é transação <b>sem contraprestação</b>. A VPA nasce no <b>fato gerador</b>, não no pagamento.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Saída de recursos</th><th>Balanço</th><th>Nota explicativa</th></tr></thead><tbody>
      <tr><td><b>Provável</b>, com valor estimável</td><td><b>Provisão</b></td><td>Sim</td></tr>
      <tr><td><b>Possível</b></td><td>Não</td><td><b>Sim</b></td></tr>
      <tr><td><b>Remota</b></td><td>Não</td><td>Não</td></tr></tbody></table></div>
      <p><b>Ativo contingente:</b> não vai para o balanço. Se a entrada for <b>provável</b>, vai para a nota explicativa.</p>` }
  ],
  bizus: ['Quali troca, quanti toca o PL.', 'Estoque: fica sempre o menor.', 'Doou? Valor justo. Transferiu? Valor da origem.', 'Pesquisa é VPD e não volta.', 'Provável, registra. Possível, anota. Remota, ignora.'],
  jogos: [
    { id: 'pv-j1', tipo: 'liga', t: 'Muda o patrimônio líquido?', op: ['Muda', 'Não muda'], itens: [
      { q: 'Depreciação de um prédio', r: 0, e: 'É VPD: o patrimônio líquido diminui.' }, { q: 'Compra de veículo à vista', r: 1, e: 'Sai dinheiro e entra um veículo.' }] },
    { id: 'pv-j2', tipo: 'liga', t: 'Qual valor se compara ao custo?', op: ['Valor realizável líquido', 'Custo corrente de reposição'], itens: [
      { q: 'Estoque para venda', r: 0, e: 'Vale o que a venda pode render.' }, { q: 'Alimentos para doação', r: 1, e: 'Não há venda: olha-se o custo de repor.' }] },
    { id: 'pv-j3', tipo: 'liga', t: 'Por qual valor o bem entra?', op: ['Valor justo', 'Valor contábil líquido'], itens: [
      { q: 'Terreno doado por empresa', r: 0, e: 'É aquisição sem contraprestação.' }, { q: 'Veículo transferido por outro órgão', r: 1, e: 'Vale o registro da origem.' }] },
    { id: 'pv-j4', tipo: 'liga', t: 'VPD ou ativo?', op: ['VPD', 'Ativo'], itens: [
      { q: 'Gasto com pesquisa', r: 0, e: 'Ainda não há ativo demonstrável.' }, { q: 'Desenvolvimento com todos os critérios cumpridos', r: 1, e: 'O benefício futuro já pode ser demonstrado.' }] },
    { id: 'pv-j5', tipo: 'liga', t: 'O que fazer com a ação judicial?', op: ['Provisão', 'Só nota explicativa', 'Nada'], itens: [
      { q: 'Perda provável e estimável', r: 0, e: 'É reconhecida no passivo.' }, { q: 'Perda possível', r: 1, e: 'É passivo contingente.' }, { q: 'Perda remota', r: 2, e: 'Não exige registro nem nota.' }] }
  ],
  fonte: {
    v100: { r: 'Lei 4.320/1964, art. 100', u: L, t: 'Artigo 100 As alterações da <b>situação líquida patrimonial</b>, que abrangem os <b>resultados da execução orçamentária</b>, bem como as <b>variações independentes dessa execução</b> e as <b>superveniências e insubsistências</b> ativas e passivas, constituirão elementos da conta patrimonial.' },
    v106: { r: 'Lei 4.320/1964, art. 106, caput e § 3º', u: L, t: 'Artigo 106. A avaliação dos elementos patrimoniais obedecerá as normas seguintes:<br>I) os débitos e créditos, bem como os títulos de renda, pelo seu <b>valor nominal</b>, feita a conversão, quando em moeda estrangeira, à taxa de câmbio vigente na <b>data do balanço</b>;<br>II) os bens móveis e imóveis, pelo <b>valor de aquisição</b> ou pelo <b>custo de produção ou de construção</b>;<br>III) os bens de almoxarifado, pelo <b>preço médio ponderado das compras</b>.<br>§ 3º Poderão ser feitas <b>reavaliações</b> dos bens móveis e imóveis.' },
    v94: { r: 'Lei 4.320/1964, arts. 94 a 96', u: L, t: 'Artigo 94. Haverá <b>registros analíticos</b> de todos os bens de <b>caráter permanente</b>, com indicação dos elementos necessários para a perfeita caracterização de cada um dêles e dos <b>agentes responsáveis</b> pela sua guarda e administração.<br>Artigo 95 A contabilidade manterá <b>registros sintéticos</b> dos bens móveis e imóveis.<br>Artigo 96. O levantamento geral dos bens móveis e imóveis terá por base o <b>inventário analítico</b> de cada unidade administrativa e os elementos da escrituração sintética na contabilidade.' }
  },
  lei: [['v100'], ['v106'], ['v94'], [], []],
  subs: [['var', 'Variações patrimoniais'], ['est', 'Caixa, créditos e estoques'], ['imo', 'Imobilizado'], ['int', 'Intangível'], ['pro', 'Tributos e provisões']],
  tec: [],
  cards: [
    { id: 'pv-c1', f: 'Variação qualitativa × quantitativa?', v: '• Qualitativa: <b>não muda</b> o PL<br>• Quantitativa: <b>muda</b> o PL' },
    { id: 'pv-c2', f: 'VPA × VPD?', v: '• VPA: <b>aumenta</b> o PL<br>• VPD: <b>diminui</b> o PL' },
    { id: 'pv-c3', f: 'Variações independentes do orçamento?', v: '• <b>Depreciação</b><br>• <b>Doação</b> de um bem' },
    { id: 'pv-c4', f: 'Como se medem os estoques em geral?', v: 'Custo ou <b>valor realizável líquido</b><br>O menor' },
    { id: 'pv-c5', f: 'Estoque para distribuição gratuita?', v: 'Custo ou <b>custo corrente de reposição</b><br>O menor' },
    { id: 'pv-c6', f: 'Bens de almoxarifado, na Lei 4.320?', v: '<b>Preço médio ponderado</b> das compras' },
    { id: 'pv-c7', f: 'Moeda estrangeira: qual câmbio?', v: 'O da <b>data do balanço</b>' },
    { id: 'pv-c8', f: 'O que entra no custo do imobilizado?', v: '• Preço <b>sem descontos</b><br>• Tributos não recuperáveis<br>• Frete e instalação' },
    { id: 'pv-c9', f: 'Bem recebido em doação?', v: '<b>Valor justo</b> na data da aquisição' },
    { id: 'pv-c10', f: 'Bem transferido por outro órgão?', v: '<b>Valor contábil líquido</b> da origem' },
    { id: 'pv-c11', f: 'Manutenção × melhoria?', v: '• Manutenção: <b>VPD</b><br>• Melhoria significativa: <b>ativo</b>' },
    { id: 'pv-c12', f: 'Pesquisa × desenvolvimento?', v: '• Pesquisa: <b>VPD</b><br>• Desenvolvimento: <b>ativo</b>, se cumprir os critérios' },
    { id: 'pv-c13', f: 'Software: imobilizado ou intangível?', v: '• Parte da máquina: <b>imobilizado</b><br>• Separado: <b>intangível</b>' },
    { id: 'pv-c14', f: 'Imposto: quando nasce a VPA?', v: 'No <b>fato gerador</b>' },
    { id: 'pv-c15', f: 'O que é provisão?', v: 'Passivo de <b>prazo ou valor incerto</b>' },
    { id: 'pv-c16', f: 'Perda provável, possível e remota?', v: '• Provável: <b>provisão</b><br>• Possível: só <b>nota</b><br>• Remota: <b>nada</b>' },
    { id: 'pv-c17', f: 'Ativo contingente provável?', v: 'Só em <b>nota explicativa</b>' }
  ],
  questoes: [
    { id: 'pv-ce01', b: 'Cebraspe', tipo: 'CE', s: 'var', d: 2, k: 'pv-c1', pg: 't', q: 'A compra à vista de um veículo para uso do órgão é uma variação patrimonial quantitativa.', gab: 'E', x: ['quantitativa', 'qualitativa'], com: '<b>O correto seria:</b> sai dinheiro e entra um bem de <b>mesmo valor</b>. O patrimônio líquido não muda.' },
    { id: 'pv-ce02', b: 'Cebraspe', tipo: 'CE', s: 'est', d: 3, k: 'pv-c5', q: 'Os alimentos estocados para distribuição gratuita à população são medidos pelo custo histórico ou pelo custo corrente de reposição, dos dois o menor.', gab: 'C', com: 'Como não haverá <b>venda</b>, não faz sentido usar o valor realizável líquido.' },
    { id: 'pv-ce03', b: 'Cebraspe', tipo: 'CE', s: 'imo', d: 3, k: 'pv-c10', pg: 'c', q: 'O bem que um órgão recebe por transferência de outro é registrado, em regra, pelo valor justo na data da transferência.', gab: 'E', x: ['justo na data da transferência', 'contábil líquido do órgão de origem'], com: '<b>O correto seria:</b> o valor justo é usado nas aquisições <b>sem contraprestação</b>, como a doação de um particular.' },
    { id: 'pv-ce04', b: 'Cebraspe', tipo: 'CE', s: 'int', d: 3, k: 'pv-c12', pg: 'r', q: 'Quando um projeto interno chega à fase de desenvolvimento, os gastos já registrados na fase de pesquisa podem ser incorporados ao ativo intangível.', gab: 'E', x: ['podem', 'não podem'], com: '<b>O correto seria:</b> o que virou <b>VPD</b> na pesquisa não volta para o ativo.' },
    { id: 'pv-ce05', b: 'Cebraspe', tipo: 'CE', s: 'pro', d: 2, k: 'pv-c15', q: 'Provisão é um passivo de prazo ou de valor incerto.', gab: 'C', com: 'A obrigação já <b>existe</b>. A dúvida está só em quando ou quanto pagar.' },
    { id: 'pv-ce06', b: 'Cebraspe', tipo: 'CE', s: 'var', d: 3, k: 'pv-c3', l: ['v100'], q: 'A depreciação dos bens de um órgão é uma variação patrimonial diminutiva independente da execução orçamentária.', gab: 'C', com: 'O registro ocorre <b>sem empenho</b> e sem saída de dinheiro.' },
    { id: 'pv-ce07', b: 'Cebraspe', tipo: 'CE', s: 'est', d: 2, k: 'pv-c7', l: ['v106'], pg: 't', q: 'No balanço, os créditos em moeda estrangeira são convertidos pela taxa de câmbio vigente na data da operação que os originou.', gab: 'E', x: ['da operação que os originou', 'do próprio balanço'], com: '<b>O correto seria:</b> o câmbio é <b>atualizado</b> a cada balanço, e a diferença muda o patrimônio.' },
    { id: 'pv-ce08', b: 'Cebraspe', tipo: 'CE', s: 'int', d: 2, k: 'pv-c13', q: 'O software que é parte integrante de uma máquina, a qual não funciona sem ele, é registrado com ela no ativo imobilizado.', gab: 'C', com: 'Aqui, o elemento <b>físico</b> é o mais significativo do conjunto.' },
    { id: 'pv-ce09', b: 'Cebraspe', tipo: 'CE', s: 'pro', d: 3, k: 'pv-c17', pg: 'i', q: 'O ativo contingente cuja entrada de recursos é provável deve ser reconhecido no balanço patrimonial.', gab: 'E', x: ['deve', 'não deve'], com: '<b>O correto seria:</b> ele é divulgado em <b>nota explicativa</b>, pois a receita ainda pode não se realizar.' },
    { id: 'pv-fgv01', b: 'FGV', tipo: 'ME', s: 'var', d: 3, k: 'pv-c2', pg: 'kk-kk', q: 'No mês, um município registrou: depreciação, R$ 40.000,00; compra de veículo à vista, R$ 90.000,00; juros da dívida apropriados, R$ 15.000,00; consumo de material do estoque, R$ 25.000,00; e amortização do principal de um empréstimo, R$ 60.000,00. As variações patrimoniais diminutivas somaram:',
      alt: ['R$ 55.000,00;', 'R$ 65.000,00;', 'R$ 80.000,00;', 'R$ 140.000,00;', 'R$ 170.000,00.'], gab: 2, com: '40 + 15 + 25 = <b>80 mil</b>. Compra de veículo e amortização são variações qualitativas.', ex: ['Esqueceu o consumo de material.', 'Esqueceu os juros.', '', 'Incluiu a amortização do empréstimo.', 'Incluiu a compra do veículo.'] },
    { id: 'pv-fgv02', b: 'FGV', tipo: 'ME', s: 'est', d: 3, k: 'pv-c4', pg: 'k-kkk', q: 'Uma empresa pública tem 100 unidades de um produto para revenda. Cada uma custou R$ 20,00. O preço estimado de venda é R$ 19,00, com despesa de venda de R$ 2,00 por unidade. O estoque deve aparecer no balanço por:',
      alt: ['R$ 1.500,00;', 'R$ 1.700,00;', 'R$ 1.800,00;', 'R$ 1.900,00;', 'R$ 2.000,00.'], gab: 1, com: 'O valor realizável líquido é 19 − 2 = <b>17</b> por unidade, menor que o custo de 20.', ex: ['Descontou duas vezes a despesa de venda.', '', 'Tirou a despesa de venda do custo.', 'Não descontou a despesa de venda.', 'É o custo, que supera o valor realizável líquido.'] },
    { id: 'pv-fgv03', b: 'FGV', tipo: 'ME', s: 'imo', d: 3, k: 'pv-c8', pg: 'kk-kk', q: 'Na compra de um equipamento, um órgão teve: preço de R$ 100.000,00; desconto comercial de R$ 5.000,00; tributo não recuperável de R$ 8.000,00; frete de R$ 2.000,00; instalação de R$ 3.000,00; e custos administrativos gerais de R$ 4.000,00. O equipamento deve ser registrado por:',
      alt: ['R$ 100.000,00;', 'R$ 105.000,00;', 'R$ 108.000,00;', 'R$ 112.000,00;', 'R$ 113.000,00.'], gab: 2, com: '100 − 5 + 8 + 2 + 3 = <b>108 mil</b>. Os custos administrativos ficam fora.', ex: ['Esqueceu o tributo não recuperável.', 'Esqueceu a instalação.', '', 'Incluiu os custos administrativos.', 'Não tirou o desconto comercial.'] },
    { id: 'pv-fgv04', b: 'FGV', tipo: 'ME', s: 'int', d: 3, k: 'pv-c12', pg: 'k-kkk', q: 'Para criar um software de uso próprio, uma autarquia gastou R$ 200.000,00 na fase de pesquisa. No desenvolvimento, gastou R$ 50.000,00 antes de cumprir os critérios de reconhecimento e R$ 120.000,00 depois de cumprir todos. O ativo intangível deve ser registrado por:',
      alt: ['R$ 50.000,00;', 'R$ 120.000,00;', 'R$ 170.000,00;', 'R$ 320.000,00;', 'R$ 370.000,00.'], gab: 1, com: 'Só entram os gastos feitos <b>a partir</b> do cumprimento dos critérios.', ex: ['Usou justamente a parte que virou VPD.', '', 'Incluiu o desenvolvimento anterior aos critérios.', 'Incluiu a pesquisa.', 'Somou todos os gastos.'] },
    { id: 'pv-fgv05', b: 'FGV', tipo: 'ME', s: 'pro', d: 3, k: 'pv-c16', pg: 'k-kkk', q: 'Um estado responde a três ações judiciais, todas com valor estimado de forma confiável. A perda é provável na primeira, de R$ 300.000,00; possível na segunda, de R$ 150.000,00; e remota na terceira, de R$ 80.000,00. O valor da provisão a reconhecer é de:',
      alt: ['R$ 150.000,00;', 'R$ 300.000,00;', 'R$ 380.000,00;', 'R$ 450.000,00;', 'R$ 530.000,00.'], gab: 1, com: 'Só a perda <b>provável</b> vira provisão. A possível vai para a nota explicativa.', ex: ['É a perda possível, que vai só para a nota.', '', 'Incluiu a perda remota.', 'Incluiu a perda possível.', 'Somou as três ações.'] },
    { id: 'pv-fgv06', b: 'FGV', tipo: 'ME', s: 'imo', d: 3, k: 'pv-c10', pg: 'kk-kk', q: 'Uma secretaria transferiu um veículo a outra do mesmo estado. Nos registros de origem, o custo era de R$ 80.000,00 e a depreciação acumulada, de R$ 30.000,00. O valor justo era de R$ 65.000,00. O termo de transferência não fixou valor. A secretaria que recebeu o bem deve registrá-lo por:',
      alt: ['R$ 30.000,00;', 'R$ 35.000,00;', 'R$ 50.000,00;', 'R$ 65.000,00;', 'R$ 80.000,00.'], gab: 2, com: '80 − 30 = <b>50 mil</b>, o valor contábil líquido da origem.', ex: ['É a depreciação acumulada.', 'Tirou a depreciação do valor justo.', '', 'O valor justo serve para doações, não para esta transferência.', 'Não tirou a depreciação acumulada.'] },
    { id: 'pv-fgv07', b: 'FGV', tipo: 'ME', s: 'est', d: 3, k: 'pv-c7', l: ['v106'], pg: 'kkk-k', q: 'Um ente tinha US$ 10.000,00 em conta no encerramento do exercício. O dólar valia R$ 5,00 no dia do depósito, R$ 5,10 na média do ano, R$ 5,20 na data do balanço e R$ 5,30 um mês depois. No balanço, o saldo deve aparecer por:',
      alt: ['R$ 2.000,00;', 'R$ 50.000,00;', 'R$ 51.000,00;', 'R$ 52.000,00;', 'R$ 53.000,00.'], gab: 3, com: '10.000 × 5,20 = <b>52 mil</b>.', ex: ['É só a variação cambial.', 'Usou o câmbio do depósito.', 'Usou o câmbio médio.', '', 'Usou o câmbio posterior ao balanço.'] },
    { id: 'pv-fcc01', b: 'FCC', tipo: 'ME', s: 'var', d: 1, k: 'pv-c1', pg: 'm-mmm', q: 'É exemplo de variação patrimonial qualitativa',
      alt: ['a depreciação de um prédio.', 'a obtenção de um empréstimo bancário.', 'o recebimento de um imóvel em doação.', 'o consumo de material de escritório.', 'a apropriação de juros da dívida.'], gab: 1, com: 'O empréstimo aumenta o caixa e a <b>dívida</b> no mesmo valor.', ex: ['É VPD.', '', 'É VPA.', 'É VPD.', 'É VPD.'] },
    { id: 'pv-fcc02', b: 'FCC', tipo: 'ME', s: 'est', d: 2, k: 'pv-c6', l: ['v106'], pg: 'cccc-', q: 'De acordo com a Lei nº 4.320/1964, os bens de almoxarifado são avaliados pelo',
      alt: ['valor justo na data do balanço.', 'preço da última compra.', 'valor nominal.', 'custo de produção ou de construção.', 'preço médio ponderado das compras.'], gab: 4, com: 'É a regra literal da lei.', ex: ['A lei não usa esse critério para o almoxarifado.', 'A lei usa a média das compras.', 'É o critério dos débitos e créditos.', 'É critério dos bens móveis e imóveis.', ''] },
    { id: 'pv-fcc03', b: 'FCC', tipo: 'ME', s: 'imo', d: 2, k: 'pv-c11', pg: 'cc-cc', q: 'O gasto com a manutenção periódica de um veículo oficial deve ser registrado como',
      alt: ['ativo intangível.', 'aumento do valor do veículo.', 'variação patrimonial diminutiva do período.', 'redução da depreciação acumulada.', 'ajuste de exercícios anteriores.'], gab: 2, com: 'Ele só <b>conserva</b> o bem. Não acrescenta capacidade a ele.', ex: ['O gasto não gera um intangível.', 'Isso vale para melhoria significativa.', '', 'A depreciação não é revertida pelo conserto.', 'O gasto pertence ao período atual.'] },
    { id: 'pv-fcc04', b: 'FCC', tipo: 'ME', s: 'imo', d: 3, k: 'pv-c9', pg: '-cccc', q: 'Um particular doou um terreno a um município, sem qualquer pagamento. No reconhecimento inicial, o terreno é medido',
      alt: ['pelo valor justo na data da aquisição.', 'por valor simbólico.', 'pelo valor contábil nos registros do doador.', 'pelo custo que teve para o município, igual a zero.', 'pelo valor de uma futura venda.'], gab: 0, com: 'A doação é transação <b>sem contraprestação</b>.', ex: ['', 'O bem tem valor a ser medido.', 'Esse critério é o das transferências entre órgãos.', 'O custo zero não mostraria o bem recebido.', 'O valor é o da data da aquisição.'] },
    { id: 'pv-fcc05', b: 'FCC', tipo: 'ME', s: 'int', d: 2, k: 'pv-c12', pg: 'xxx-x', q: 'Os gastos com a fase de pesquisa de um projeto interno são reconhecidos',
      alt: ['como ativo intangível.', 'somente quando o projeto termina.', 'como ativo imobilizado.', 'como variação patrimonial diminutiva, quando incorridos.', 'como estoque.'], gab: 3, com: 'Nessa fase, ainda não se pode demonstrar o <b>benefício futuro</b>.', ex: ['Só o desenvolvimento pode gerar ativo.', 'O registro ocorre quando o gasto é incorrido.', 'Não há bem corpóreo formado.', '', 'Não há material para venda ou consumo.'] },
    { id: 'pv-fcc06', b: 'FCC', tipo: 'ME', s: 'pro', d: 3, k: 'pv-c17', pg: 'x-xxx', q: 'Um estado cobra na Justiça uma indenização. A vitória é provável, mas não praticamente certa. No fim do exercício, a entidade deve',
      alt: ['reconhecer o crédito no ativo.', 'divulgar o ativo contingente em nota explicativa.', 'reconhecer a receita pela metade.', 'ignorar o fato, sem registro nem nota.', 'reconhecer uma provisão.'], gab: 1, com: 'O balanço espera uma entrada <b>praticamente certa</b>.', ex: ['A entrada ainda não é praticamente certa.', '', 'Não existe reconhecimento parcial por chance de êxito.', 'A entrada provável exige divulgação.', 'Provisão é passivo.'] },
    { id: 'pv-fcc07', b: 'FCC', tipo: 'ME', s: 'pro', d: 3, k: 'pv-c14', pg: 'tttt-', q: 'Na visão patrimonial, a variação aumentativa de um imposto é reconhecida',
      alt: ['na inscrição em dívida ativa.', 'na arrecadação pelo banco.', 'no recolhimento ao Tesouro.', 'na publicação da lei orçamentária.', 'na ocorrência do fato gerador.'], gab: 4, com: 'É o regime de <b>competência</b>.', ex: ['A inscrição vem depois, se não houver pagamento.', 'É o momento da receita orçamentária.', 'É etapa posterior da receita orçamentária.', 'A lei só prevê a receita.', ''] },
    { id: 'pv-fcc08', b: 'FCC', tipo: 'ME', s: 'var', d: 3, k: 'pv-c3', l: ['v100'], pg: 'mm-mm', q: 'É variação patrimonial aumentativa independente da execução orçamentária',
      alt: ['a venda à vista de um imóvel pelo valor contábil.', 'a depreciação de um equipamento.', 'o recebimento de um veículo em doação.', 'a obtenção de um empréstimo.', 'a compra de um terreno à vista.'], gab: 2, com: 'O bem entra no patrimônio <b>sem receita orçamentária</b>.', ex: ['Há receita orçamentária, e o patrimônio líquido não muda.', 'É diminutiva.', '', 'Há receita orçamentária, e o patrimônio líquido não muda.', 'É qualitativa e passa pela despesa orçamentária.'] }
  ]
});
})();
