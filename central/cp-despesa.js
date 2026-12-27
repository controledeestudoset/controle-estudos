/* Central de Estudos — Contabilidade Pública › Despesa orçamentária no MCASP. Conteúdo autoral; ids FIXOS. */
(() => {
const L = 'https://www.planalto.gov.br/ccivil_03/leis/l4320.htm';
centralAdd({
  id: 'cp-despesa', revisado: '2026-12-26', conferido: '2026-12-26',
  fontes: 'Lei 4.320/1964, arts. 12, 35, 36, 58, 60 e 62 a 64, conferidos no Planalto; MCASP e Portaria Interministerial 163/2001, em resumo nosso, conferidos em material de estudo; situações próprias',
  resumo: [
    { t: '🗂️ Corrente ou de capital', ini: 'pintar a escola é manter. Construir a escola é investir. O tipo de gasto muda a classificação.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Categoria</th><th>Grupos</th></tr></thead><tbody>
      <tr><td><b>3 – Corrente</b></td><td><b>1</b> Pessoal e encargos<br><b>2</b> Juros e encargos da dívida<br><b>3</b> Outras correntes</td></tr>
      <tr><td><b>4 – Capital</b></td><td><b>4</b> Investimentos<br><b>5</b> Inversões financeiras<br><b>6</b> Amortização da dívida</td></tr></tbody></table></div>
      <p><b>Três trocas comuns:</b></p>
      <ul><li><b>Juros</b> da dívida: <b>corrente</b>. <b>Principal</b>: <b>capital</b>.</li><li>Prédio <b>novo, em obra</b>: <b>investimento</b>. Prédio <b>já em uso</b>: <b>inversão financeira</b>.</li><li>Comprar imóvel <b>necessário para uma obra</b>: <b>investimento</b>.</li></ul>` },
    { t: '🔢 O código da despesa', ini: 'o código conta uma história: que tipo de gasto é, como o dinheiro será aplicado e o que será comprado.', h: `
      <p>Exemplo: <b>3.3.90.30</b>, compra direta de material de consumo.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Parte</th><th>Informa</th><th>No exemplo</th></tr></thead><tbody>
      <tr><td><b>1º dígito</b></td><td><b>Categoria</b></td><td>3: corrente</td></tr>
      <tr><td><b>2º dígito</b></td><td><b>Grupo</b></td><td>3: outras correntes</td></tr>
      <tr><td><b>3º e 4º</b></td><td><b>Modalidade</b> de aplicação</td><td>90: aplicação direta</td></tr>
      <tr><td><b>5º e 6º</b></td><td><b>Elemento</b></td><td>30: material de consumo</td></tr></tbody></table></div>
      <ul><li><b>Modalidade:</b> diz se o ente gasta <b>direto</b> ou <b>transfere</b>. Evita contar o mesmo dinheiro duas vezes.</li><li><b>Elemento:</b> é o <b>objeto</b> do gasto.</li><li><b>Subelemento</b> (7º e 8º): facultativo.</li></ul>
      <p>Pela Portaria 163, a lei orçamentária detalha, no mínimo, até a <b>modalidade</b>.</p>` },
    { t: '🪜 Etapas da despesa', ini: 'primeiro se reserva o dinheiro. Depois se confere a entrega. Só então se paga.', h: `
      <ol><li><b>Fixação:</b> o limite de gasto entra no orçamento.</li><li><b>Empenho:</b> reserva o dinheiro para um fim.</li><li><b>Liquidação:</b> verifica o <b>direito do credor</b>.</li><li><b>Pagamento:</b> entrega o dinheiro.</li></ol>
      <p>Não se faz despesa <b>sem empenho prévio</b>. Em casos especiais, só a <b>nota</b> de empenho é dispensada.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Empenho</th><th>Uso</th><th>Exemplo</th></tr></thead><tbody>
      <tr><td><b>Ordinário</b></td><td>Valor certo, <b>pago de uma vez</b></td><td>Compra de uma mesa</td></tr>
      <tr><td><b>Estimativo</b></td><td>Valor <b>não conhecido</b> antes</td><td>Conta de luz</td></tr>
      <tr><td><b>Global</b></td><td>Valor certo, <b>parcelado</b></td><td>Aluguel</td></tr></tbody></table></div>` },
    { t: '📉 Efeito no patrimônio', ini: 'pagar salário diminui a riqueza do governo. Comprar um carro, não: sai dinheiro e entra um bem.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Despesa</th><th>Situação líquida</th><th>Exemplo</th></tr></thead><tbody>
      <tr><td><b>Efetiva</b></td><td><b>Diminui</b></td><td>Serviço de limpeza</td></tr>
      <tr><td><b>Não efetiva</b></td><td><b>Não muda</b></td><td>Compra de veículo</td></tr></tbody></table></div>
      <p><b>Fogem do comum:</b></p>
      <ul><li>material para <b>estoque</b>: corrente e <b>não efetiva</b>;</li><li>transferência de <b>capital</b>: de capital e <b>efetiva</b>.</li></ul>
      <p><b>Quando a riqueza diminui (VPD) em relação à liquidação?</b></p>
      <ul><li><b>Antes:</b> 13º salário, reconhecido mês a mês.</li><li><b>Junto:</b> serviço de limpeza.</li><li><b>Depois:</b> material de estoque, quando é usado.</li></ul>` },
    { t: '📅 Virada do ano', ini: 'chegou 31 de dezembro e a conta não foi paga. Ela passa para o ano seguinte com outro nome.', h: `
      <p><b>Restos a pagar:</b> despesa <b>empenhada e não paga</b> até 31 de dezembro.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tipo</th><th>Situação</th></tr></thead><tbody>
      <tr><td><b>Processados</b></td><td>Empenhada e <b>liquidada</b></td></tr>
      <tr><td><b>Não processados</b></td><td>Empenhada e <b>não liquidada</b></td></tr></tbody></table></div>
      <ul><li>Pagar restos a pagar no ano seguinte é saída <b>extraorçamentária</b>.</li><li><b>Despesa de exercícios anteriores</b> é outra coisa: precisa de <b>novo empenho</b>, com dotação do ano atual.</li><li>Devolver caução e repassar consignação também são saídas <b>extraorçamentárias</b>.</li></ul>` }
  ],
  bizus: ['Juro corre; principal é capital.', 'CGME: categoria, grupo, modalidade, elemento.', 'Empenha, confere, paga.', 'Troca de bem não empobrece.', 'Conferiu e não pagou: processado.'],
  jogos: [
    { id: 'dq-j1', tipo: 'liga', t: 'Corrente ou de capital?', op: ['Corrente', 'De capital'], itens: [
      { q: 'Juros da dívida', r: 0, e: 'É o grupo 2.' }, { q: 'Amortização da dívida', r: 1, e: 'É o grupo 6.' }] },
    { id: 'dq-j2', tipo: 'liga', t: 'O que cada parte informa?', op: ['Modalidade', 'Elemento'], itens: [
      { q: 'Se o gasto é direto ou por transferência', r: 0, e: 'Ex.: 90, aplicação direta.' }, { q: 'O objeto do gasto', r: 1, e: 'Ex.: 30, material de consumo.' }] },
    { id: 'dq-j3', tipo: 'liga', t: 'Qual tipo de empenho?', op: ['Estimativo', 'Global'], itens: [
      { q: 'Conta de luz', r: 0, e: 'O valor não é conhecido antes.' }, { q: 'Aluguel do ano', r: 1, e: 'O valor é certo e parcelado.' }] },
    { id: 'dq-j4', tipo: 'liga', t: 'A situação líquida muda?', op: ['Diminui', 'Não muda'], itens: [
      { q: 'Serviço de limpeza prestado', r: 0, e: 'O gasto é consumido.' }, { q: 'Compra de um veículo', r: 1, e: 'Um bem entra no lugar do dinheiro.' }] },
    { id: 'dq-j5', tipo: 'liga', t: 'Processado ou não processado?', op: ['Processado', 'Não processado'], itens: [
      { q: 'O material foi entregue e conferido, mas não pago', r: 0, e: 'Já houve liquidação.' }, { q: 'O material ainda não foi entregue', r: 1, e: 'Só houve o empenho.' }] }
  ],
  fonte: {
    w12: { r: 'Lei 4.320/1964, art. 12, §§ 1º, 4º e 5º (trechos)', u: L, t: 'Artigo 12. […] § 1º Classificam-se como Despesas de <b>Custeio</b> as dotações para manutenção de serviços anteriormente criados, inclusive as destinadas a atender a obras de <b>conservação e adaptação</b> de bens imóveis. […]<br>§ 4º Classificam-se como <b>investimentos</b> as dotações para o planejamento e a <b>execução de obras</b>, inclusive as destinadas à aquisição de imóveis considerados <b>necessários à realização destas últimas</b> […].<br>§ 5º Classificam-se como <b>Inversões Financeiras</b> as dotações destinadas a: I - aquisição de imóveis, ou de bens de capital <b>já em utilização</b> […].' },
    w58: { r: 'Lei 4.320/1964, arts. 58 e 60 (caput e § 1º)', u: L, t: 'Artigo 58. O empenho de despesa é o ato emanado de <b>autoridade competente</b> que cria para o Estado <b>obrigação de pagamento pendente ou não de implemento de condição</b>.<br>Artigo 60. É <b>vedada a realização de despesa sem prévio empenho</b>.<br>§ 1º Em casos especiais previstos na legislação específica será dispensada a emissão da <b>nota</b> de empenho.' },
    w63: { r: 'Lei 4.320/1964, arts. 62, 63 e 64 (caput)', u: L, t: 'Artigo 62. O pagamento da despesa só será efetuado quando ordenado <b>após sua regular liquidação</b>.<br>Artigo 63. A liquidação da despesa consiste na <b>verificação do direito adquirido pelo credor</b> tendo por base os títulos e documentos comprobatórios do respectivo crédito.<br>§ 1º Essa verificação tem por fim apurar: I - a <b>origem e o objeto</b> do que se deve pagar; II - a <b>importância exata</b> a pagar; III - <b>a quem</b> se deve pagar a importância, para extinguir a obrigação.<br>§ 2º A liquidação da despesa por fornecimentos feitos ou serviços prestados terá por base: I - o contrato, ajuste ou acôrdo respectivo; II - a nota de empenho; III - os comprovantes da entrega do material ou da prestação efetiva do serviço.<br>Artigo 64. A ordem de pagamento é o <b>despacho</b> exarado por autoridade competente, determinando que a despesa seja paga.' },
    w36: { r: 'Lei 4.320/1964, arts. 35, II, e 36 (caput)', u: L, t: 'Artigo 35. Pertencem ao exercício financeiro: […] II - as despesas nêle legalmente <b>empenhadas</b>.<br>Artigo 36. Consideram-se Restos a Pagar as despesas <b>empenhadas mas não pagas até o dia 31 de dezembro</b> distinguindo-se as processadas das não processadas.' }
  },
  lei: [['w12'], [], ['w58', 'w63'], [], ['w36']],
  subs: [['cat', 'Categorias e grupos'], ['cod', 'Código da despesa'], ['eta', 'Etapas e empenho'], ['pat', 'Efeito patrimonial'], ['ano', 'Restos a pagar']],
  tec: [],
  cards: [
    { id: 'dq-c1', f: 'Dívida: juros × principal?', v: '• Juros: <b>corrente</b><br>• Principal: <b>capital</b>' },
    { id: 'dq-c2', f: 'Prédio em obra × prédio já em uso?', v: '• Obra: <b>investimento</b><br>• Já em uso: <b>inversão financeira</b>' },
    { id: 'dq-c3', f: 'Ordem do código da despesa?', v: '<b>Categoria → grupo → modalidade → elemento</b>' },
    { id: 'dq-c4', f: 'Para que serve a modalidade de aplicação?', v: 'Dizer se o gasto é <b>direto</b> ou por <b>transferência</b>' },
    { id: 'dq-c5', f: 'O que é o elemento de despesa?', v: 'O <b>objeto</b> do gasto' },
    { id: 'dq-c6', f: 'Empenho ordinário, estimativo e global?', v: '• Ordinário: valor certo, <b>uma vez</b><br>• Estimativo: valor <b>incerto</b><br>• Global: valor certo, <b>parcelado</b>' },
    { id: 'dq-c7', f: 'O que é a liquidação?', v: 'Verificar o <b>direito do credor</b>' },
    { id: 'dq-c8', f: 'Pode haver despesa sem empenho?', v: '<b>Não</b><br>Só a <b>nota</b> pode ser dispensada' },
    { id: 'dq-c9', f: 'Despesa efetiva × não efetiva?', v: '• Efetiva: <b>diminui</b> a situação líquida<br>• Não efetiva: <b>não muda</b>' },
    { id: 'dq-c10', f: 'Material para estoque: qual classificação?', v: 'Corrente e <b>não efetiva</b>' },
    { id: 'dq-c11', f: 'Restos processados × não processados?', v: '• Processados: <b>liquidados</b><br>• Não processados: <b>só empenhados</b>' },
    { id: 'dq-c12', f: 'Pagar restos a pagar é despesa orçamentária do ano?', v: '<b>Não</b><br>É saída extraorçamentária' },
    { id: 'dq-c13', f: 'Despesa de exercícios anteriores exige novo empenho?', v: '<b>Sim</b>, com dotação do ano atual' },
    { id: 'dq-c14', f: 'Quando a despesa pertence ao exercício?', v: 'Quando é <b>empenhada</b> nele' },
    { id: 'dq-c15', f: 'Quando o estoque vira redução da riqueza?', v: 'Quando o material é <b>usado</b>' },
    { id: 'dq-c16', f: 'Obra de conservação de imóvel?', v: 'Despesa <b>corrente</b>' }
  ],
  questoes: [
    { id: 'dq-ce01', b: 'Cebraspe', tipo: 'CE', s: 'cat', d: 3, k: 'dq-c2', l: ['w12'], pg: 'c', q: 'A compra de um edifício já em uso, para instalar uma repartição, é classificada no grupo investimentos.', gab: 'E', x: ['investimentos', 'inversões financeiras'], com: '<b>O correto seria:</b> seria investimento a <b>construção</b> do prédio ou a compra de imóvel necessário a uma obra.' },
    { id: 'dq-ce02', b: 'Cebraspe', tipo: 'CE', s: 'cat', d: 2, k: 'dq-c1', q: 'O pagamento de juros da dívida é despesa corrente, e o pagamento do principal é despesa de capital.', gab: 'C', com: 'Os juros ficam no grupo <b>2</b>, e a amortização, no grupo <b>6</b>.' },
    { id: 'dq-ce03', b: 'Cebraspe', tipo: 'CE', s: 'cod', d: 2, k: 'dq-c4', pg: 't', q: 'A classificação que indica se o ente aplicará os recursos diretamente ou por transferência é o elemento de despesa.', gab: 'E', x: ['o elemento de despesa', 'a modalidade de aplicação'], com: '<b>O correto seria:</b> o elemento indica o <b>objeto</b> do gasto, como material de consumo.' },
    { id: 'dq-ce04', b: 'Cebraspe', tipo: 'CE', s: 'eta', d: 3, k: 'dq-c8', l: ['w58'], pg: 'x', q: 'Em casos especiais previstos na legislação específica, a despesa pode ser realizada sem prévio empenho.', gab: 'E', x: ['a despesa pode ser realizada sem prévio empenho', 'pode ser dispensada a emissão da nota de empenho, mas não o próprio empenho'], com: '<b>O correto seria:</b> a lei dispensa só a <b>nota</b>. O empenho continua obrigatório.' },
    { id: 'dq-ce05', b: 'Cebraspe', tipo: 'CE', s: 'eta', d: 2, k: 'dq-c7', l: ['w63'], q: 'A liquidação verifica o direito adquirido pelo credor, com base nos títulos e documentos comprobatórios do crédito.', gab: 'C', com: 'Ela apura <b>o que</b>, <b>quanto</b> e <b>a quem</b> pagar.' },
    { id: 'dq-ce06', b: 'Cebraspe', tipo: 'CE', s: 'eta', d: 3, k: 'dq-c6', q: 'O empenho global é adequado a despesa contratual de valor determinado, sujeita a parcelamento.', gab: 'C', com: 'Ex.: o <b>aluguel</b> de um imóvel durante o ano.' },
    { id: 'dq-ce07', b: 'Cebraspe', tipo: 'CE', s: 'pat', d: 3, k: 'dq-c10', pg: 'x', q: 'A compra de material de consumo para estoque é despesa corrente efetiva.', gab: 'E', x: ['efetiva', 'não efetiva'], com: '<b>O correto seria:</b> o dinheiro é trocado por um <b>bem</b>. A situação líquida só cai quando o material é usado.' },
    { id: 'dq-ce08', b: 'Cebraspe', tipo: 'CE', s: 'ano', d: 3, k: 'dq-c12', q: 'O pagamento, em determinado exercício, de restos a pagar inscritos no ano anterior é saída extraorçamentária.', gab: 'C', com: 'A despesa orçamentária já foi contada no ano do <b>empenho</b>.' },
    { id: 'dq-ce09', b: 'Cebraspe', tipo: 'CE', s: 'ano', d: 2, k: 'dq-c11', l: ['w36'], pg: 'i', q: 'Restos a pagar não processados são as despesas empenhadas e liquidadas, mas não pagas até 31 de dezembro.', gab: 'E', x: ['não processados', 'processados'], com: '<b>O correto seria:</b> nos <b>não processados</b>, falta a liquidação.' },
    { id: 'dq-fgv01', b: 'FGV', tipo: 'ME', s: 'cat', d: 3, k: 'dq-c1', l: ['w12'], pg: 'kkk-k', q: 'Um estado empenhou: construção de escola, R$ 300.000,00; material de consumo, R$ 50.000,00; amortização da dívida, R$ 100.000,00; juros da dívida, R$ 40.000,00; e compra de prédio já em uso, R$ 120.000,00. As despesas de capital somaram:',
      alt: ['R$ 300.000,00;', 'R$ 400.000,00;', 'R$ 420.000,00;', 'R$ 520.000,00;', 'R$ 560.000,00.'], gab: 3, com: '300 + 100 + 120 = <b>520 mil</b>. Material de consumo e juros são correntes.', ex: ['Contou só a obra.', 'Esqueceu o prédio já em uso.', 'Esqueceu a amortização.', '', 'Incluiu os juros.'] },
    { id: 'dq-fgv02', b: 'FGV', tipo: 'ME', s: 'cod', d: 3, k: 'dq-c3', pg: '-xxxx', q: 'Na despesa de código 3.3.90.30, em que 30 corresponde a material de consumo, o trecho “90” informa que:',
      alt: ['os recursos serão aplicados diretamente;', 'a despesa é de capital;', 'os recursos serão transferidos a municípios;', 'o objeto do gasto é um serviço;', 'a despesa é do grupo de pessoal.'], gab: 0, com: 'O segundo <b>3</b> é o grupo, e o primeiro, a categoria.', ex: ['', 'A categoria está no primeiro dígito.', 'A transferência a municípios tem outro código.', 'O objeto está no elemento 30.', 'O grupo está no segundo dígito.'] },
    { id: 'dq-fgv03', b: 'FGV', tipo: 'ME', s: 'eta', d: 3, k: 'dq-c6', pg: 'ccx-x', q: 'Uma escola precisa empenhar a conta de energia elétrica do ano. O valor de cada mês depende do consumo. O empenho adequado é o:',
      alt: ['ordinário, por ser despesa comum;', 'global, por haver várias contas;', 'ordinário, com nota dispensada;', 'estimativo, por não se conhecer o valor antes;', 'extraorçamentário, por ser imprevisível.'], gab: 3, com: 'O valor empenhado pode ser <b>reforçado</b> ou anulado em parte.', ex: ['O ordinário exige valor certo, pago de uma vez.', 'O global exige valor determinado.', 'A dispensa da nota não resolve o valor incerto.', '', 'A despesa é orçamentária.'] },
    { id: 'dq-fgv04', b: 'FGV', tipo: 'ME', s: 'eta', d: 3, k: 'dq-c7', l: ['w63'], pg: 'x-xxx', q: 'A prefeitura empenhou a compra de computadores. A empresa os entregou, e um servidor conferiu o contrato, a nota de empenho e o comprovante de entrega, confirmando o valor devido. Nada foi pago. A última etapa concluída foi:',
      alt: ['a fixação;', 'a liquidação;', 'o empenho;', 'o pagamento;', 'o recolhimento.'], gab: 1, com: 'Só depois dela o pagamento pode ser <b>ordenado</b>.', ex: ['Ela ocorre no orçamento.', '', 'Ele veio antes da entrega.', 'Nada foi pago.', 'É etapa da receita.'] },
    { id: 'dq-fgv05', b: 'FGV', tipo: 'ME', s: 'pat', d: 3, k: 'dq-c15', pg: 'xxxx-', q: 'Em março, um hospital liquidou a compra de luvas e as guardou no almoxarifado. Em abril, pagou. Em maio, usou as luvas. A diminuição da situação líquida ocorreu:',
      alt: ['em março, na liquidação;', 'em abril, no pagamento;', 'no empenho, antes de março;', 'em nenhum momento;', 'em maio, no uso do material.'], gab: 4, com: 'Em março, houve só troca: entrou o <b>estoque</b> e nasceu a dívida.', ex: ['O bem entrou no estoque.', 'O pagamento apenas quitou a dívida.', 'O empenho não diminui a situação líquida.', 'O consumo diminui a situação líquida.', ''] },
    { id: 'dq-fgv06', b: 'FGV', tipo: 'ME', s: 'ano', d: 3, k: 'dq-c11', l: ['w36'], pg: 'kk-kk', q: 'Em 31 de dezembro, um município tinha R$ 200.000,00 empenhados no ano. Desse total, R$ 150.000,00 foram liquidados, e R$ 110.000,00, pagos. Sem anulação de empenhos, os restos a pagar processados e não processados serão, na ordem:',
      alt: ['R$ 0,00 e R$ 90.000,00;', 'R$ 40.000,00 e R$ 90.000,00;', 'R$ 40.000,00 e R$ 50.000,00;', 'R$ 50.000,00 e R$ 40.000,00;', 'R$ 90.000,00 e R$ 0,00.'], gab: 2, com: 'Processados: 150 − 110 = <b>40 mil</b>. Não processados: 200 − 150 = <b>50 mil</b>.', ex: ['Tratou tudo como não liquidado.', 'Contou os processados duas vezes.', '', 'Inverteu os tipos.', 'Tratou tudo como liquidado.'] },
    { id: 'dq-fgv07', b: 'FGV', tipo: 'ME', s: 'cat', d: 3, k: 'dq-c16', l: ['w12'], pg: 'xx-xx', q: 'Um órgão contratou a pintura e pequenos reparos em um prédio que já usa, só para conservá-lo. Segundo a Lei 4.320/1964, a despesa é:',
      alt: ['de capital, por envolver obra;', 'de capital, por envolver imóvel;', 'corrente, de custeio;', 'de capital, como inversão financeira;', 'extraorçamentária, por ser de pequeno valor.'], gab: 2, com: 'A obra de <b>conservação</b> mantém o que já existe.', ex: ['A obra de conservação é custeio.', 'O imóvel não foi comprado nem construído.', '', 'Não houve compra de imóvel já em uso.', 'O valor não muda a classificação.'] },
    { id: 'dq-fcc01', b: 'FCC', tipo: 'ME', s: 'cat', d: 2, k: 'dq-c1', pg: '-mmmm', q: 'Pertence à categoria das despesas correntes o grupo',
      alt: ['juros e encargos da dívida.', 'inversões financeiras.', 'amortização da dívida.', 'investimentos.', 'reserva de contingência.'], gab: 0, com: 'Seu código é <b>2</b>.', ex: ['', 'É despesa de capital.', 'É despesa de capital.', 'É despesa de capital.', 'Tem código próprio, 9.'] },
    { id: 'dq-fcc02', b: 'FCC', tipo: 'ME', s: 'cod', d: 2, k: 'dq-c5', pg: 'ccc-x', q: 'A classificação que identifica o objeto do gasto, como diárias e material de consumo, é',
      alt: ['a categoria econômica.', 'o grupo de natureza.', 'a modalidade de aplicação.', 'o elemento de despesa.', 'a unidade orçamentária.'], gab: 3, com: 'É a parte mais <b>detalhada</b> do código obrigatório.', ex: ['Separa corrente e capital.', 'Reúne elementos parecidos.', 'Mostra se o gasto é direto ou por transferência.', '', 'Mostra quem tem a dotação.'] },
    { id: 'dq-fcc03', b: 'FCC', tipo: 'ME', s: 'eta', d: 1, k: 'dq-c7', l: ['w63'], pg: 'i-cix', q: 'Os estágios da execução da despesa, previstos na Lei 4.320/1964, são, na ordem,',
      alt: ['liquidação, empenho e pagamento.', 'empenho, liquidação e pagamento.', 'previsão, arrecadação e recolhimento.', 'empenho, pagamento e liquidação.', 'fixação, licitação e contrato.'], gab: 1, com: 'O pagamento só vem <b>depois</b> da liquidação.', ex: ['O empenho vem primeiro.', '', 'São etapas da receita.', 'A liquidação vem antes do pagamento.', 'Fazem parte do planejamento.'] },
    { id: 'dq-fcc04', b: 'FCC', tipo: 'ME', s: 'pat', d: 2, k: 'dq-c9', pg: 'mmmm-', q: 'É despesa orçamentária não efetiva',
      alt: ['o serviço de vigilância já prestado.', 'o salário do mês, já trabalhado e ainda não reconhecido.', 'a conta de água do mês.', 'a transferência de capital a outro ente, sem contraprestação.', 'a compra de um veículo.'], gab: 4, com: 'O dinheiro sai, e um <b>bem</b> entra.', ex: ['Diminui a situação líquida.', 'Diminui a situação líquida.', 'Diminui a situação líquida.', 'Diminui a situação líquida.', ''] },
    { id: 'dq-fcc05', b: 'FCC', tipo: 'ME', s: 'ano', d: 3, k: 'dq-c13', pg: 'xx-cx', q: 'A despesa de exercícios anteriores distingue-se dos restos a pagar porque',
      alt: ['dispensa o empenho.', 'só se aplica a despesas de capital.', 'exige empenho no exercício atual, com dotação própria.', 'corresponde à despesa empenhada e não paga no ano.', 'é sempre extraorçamentária.'], gab: 2, com: 'Nos restos a pagar, o empenho é do ano <b>anterior</b>.', ex: ['Ela exige empenho.', 'A lei não faz essa limitação.', '', 'Esses são os restos a pagar.', 'Ela usa dotação do orçamento atual.'] },
    { id: 'dq-fcc06', b: 'FCC', tipo: 'ME', s: 'eta', d: 2, k: 'dq-c8', l: ['w58'], pg: '-xxxc', q: 'O empenho, nos termos da Lei 4.320/1964,',
      alt: ['é ato de autoridade competente que cria obrigação de pagamento, pendente ou não de condição.', 'pode ser feito depois da realização da despesa.', 'é a entrega do dinheiro ao credor.', 'é facultativo nas compras de pequeno valor.', 'é a verificação do direito do credor.'], gab: 0, com: 'Ele <b>reserva</b> parte da dotação para um fim.', ex: ['', 'Ele deve ser prévio.', 'Essa é a ideia de pagamento.', 'A lei veda despesa sem prévio empenho.', 'Essa é a liquidação.'] },
    { id: 'dq-fcc07', b: 'FCC', tipo: 'ME', s: 'cod', d: 3, k: 'dq-c4', pg: 'xxx-x', q: 'A modalidade de aplicação tem, entre seus objetivos,',
      alt: ['fixar o valor do empenho.', 'indicar o credor da despesa.', 'separar despesas correntes e de capital.', 'eliminar a dupla contagem dos recursos transferidos.', 'definir a função de governo atendida.'], gab: 3, com: 'O dinheiro <b>transferido</b> poderia aparecer duas vezes nas contas.', ex: ['Isso não cabe à classificação.', 'O credor aparece no empenho.', 'Isso cabe à categoria econômica.', '', 'Isso cabe à classificação funcional.'] },
    { id: 'dq-fcc08', b: 'FCC', tipo: 'ME', s: 'ano', d: 2, k: 'dq-c14', l: ['w36'], pg: 'x-xxx', q: 'Sob o enfoque orçamentário, a despesa pertence ao exercício em que foi',
      alt: ['paga.', 'legalmente empenhada.', 'planejada.', 'liquidada.', 'licitada.'], gab: 1, com: 'Mesmo que o pagamento fique para o <b>ano seguinte</b>.', ex: ['O pagamento pode ocorrer depois.', '', 'O planejamento é anterior.', 'A lei não usa esse marco.', 'A licitação é anterior ao empenho.'] }
  ]
});
})();
