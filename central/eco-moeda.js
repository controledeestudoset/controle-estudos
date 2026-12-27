/* Central de Estudos — Economia e Finanças Públicas › Moeda e política monetária. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'eco-moeda', revisado: '2026-12-27',
  fontes: 'Moeda, agregados e política monetária em resumo nosso, conferidos em material de estudo; situações e contas próprias',
  resumo: [
    { t: '🪙 Para que serve a moeda', ini: 'antes da moeda, era preciso trocar um produto por outro. Quem tinha peixe precisava achar alguém que quisesse peixe.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Função</th><th>Exemplo</th></tr></thead><tbody>
      <tr><td><b>Meio de troca</b></td><td>Pagar o almoço</td></tr>
      <tr><td><b>Unidade de conta</b></td><td>Ver o preço na etiqueta</td></tr>
      <tr><td><b>Reserva de valor</b></td><td>Guardar para o mês que vem</td></tr></tbody></table></div>
      <p><b>A inflação</b> prejudica sobretudo a <b>reserva de valor</b>.</p>
      <p><b>Moeda fiduciária:</b> vale pela <b>confiança</b>, e não por ouro guardado. É o caso do real.</p>
      <p><b>Por que as pessoas querem moeda?</b></p>
      <ul><li><b>Transação:</b> pagar as compras. Cresce com a <b>renda</b>.</li><li><b>Precaução:</b> cobrir imprevistos. Também cresce com a renda.</li><li><b>Especulação:</b> esperar a hora de aplicar. Cai quando os <b>juros</b> sobem.</li></ul>` },
    { t: '📚 Agregados monetários', ini: 'nem todo dinheiro está na carteira. Os agregados somam o dinheiro em grupos, do mais fácil de usar ao mais difícil.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Grupo</th><th>O que entra</th></tr></thead><tbody>
      <tr><td><b>M1</b></td><td>Papel-moeda com o público + <b>depósitos à vista</b></td></tr>
      <tr><td><b>M2</b></td><td>M1 + <b>poupança</b> + títulos de bancos + depósitos especiais remunerados</td></tr>
      <tr><td><b>M3</b></td><td>M2 + <b>cotas de fundos</b> + operações compromissadas</td></tr>
      <tr><td><b>M4</b></td><td>M3 + <b>títulos públicos</b> de alta liquidez</td></tr></tbody></table></div>
      <p><b>Cada grupo contém o anterior.</b> O M1 é chamado de <b>meios de pagamento</b>.</p>
      <p><b>Base monetária:</b> papel-moeda com o público + <b>reservas dos bancos</b>.</p>
      <p><b>Cuidado:</b> depósito à vista entra no M1, mas <b>não</b> na base.</p>` },
    { t: '✖️ Multiplicador monetário', ini: 'você deposita 100, o banco guarda uma parte e empresta o resto. Quem recebe deposita de novo, e o dinheiro se multiplica.', h: `
      <p><b>Multiplicador = M1 ÷ base monetária</b></p>
      <p>Também: <b>1 ÷ [1 − d × (1 − r)]</b></p>
      <ul><li><b>d:</b> parte do M1 que está em depósitos à vista;</li><li><b>r:</b> parte dos depósitos que o banco guarda como reserva.</li></ul>
      <p><b>Exemplo:</b> d = 0,8 e r = 0,25. 1 − 0,8 × 0,75 = 0,4. Multiplicador: 1 ÷ 0,4 = <b>2,5</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Se sobe</th><th>O multiplicador</th></tr></thead><tbody>
      <tr><td><b>Reserva</b> dos bancos (r)</td><td><b>Cai</b></td></tr>
      <tr><td><b>Depósito</b> à vista (d)</td><td><b>Sobe</b></td></tr></tbody></table></div>
      <p><b>Quem cria moeda?</b> O Banco Central cria a base. Os <b>bancos comerciais</b> também criam moeda, ao emprestar.</p>` },
    { t: '🎛️ Instrumentos do Banco Central', ini: 'o Banco Central tem três ferramentas principais para pôr ou tirar dinheiro da economia.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Instrumento</th><th>Mais moeda</th><th>Menos moeda</th></tr></thead><tbody>
      <tr><td><b>Mercado aberto</b></td><td><b>Compra</b> títulos</td><td><b>Vende</b> títulos</td></tr>
      <tr><td><b>Depósito compulsório</b></td><td>Reduz</td><td>Aumenta</td></tr>
      <tr><td><b>Taxa de redesconto</b></td><td>Reduz</td><td>Aumenta</td></tr></tbody></table></div>
      <ul><li><b>Compulsório:</b> parte dos depósitos que o banco é <b>obrigado</b> a recolher.</li><li><b>Redesconto:</b> empréstimo do Banco Central <b>aos bancos</b>.</li></ul>
      <p><b>Pense no caminho do dinheiro:</b> quando o Banco Central compra um título, ele <b>paga</b>, e a moeda entra na economia.</p>` },
    { t: '📉 Expandir ou contrair', ini: 'com mais dinheiro na praça, o crédito fica mais barato. Com menos, fica mais caro.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Política</th><th>Juros</th><th>Demanda</th></tr></thead><tbody>
      <tr><td><b>Expansionista</b></td><td><b>Caem</b></td><td><b>Sobe</b></td></tr>
      <tr><td><b>Contracionista</b></td><td><b>Sobem</b></td><td><b>Cai</b></td></tr></tbody></table></div>
      <ul><li><b>Contra a inflação de demanda:</b> contracionista.</li><li><b>Contra a recessão:</b> expansionista.</li></ul>
      <p><b>Como age:</b> juros mais altos desanimam o <b>investimento</b> e o <b>consumo</b> a prazo.</p>
      <p><b>Monetária × fiscal:</b> a monetária mexe com moeda e juros, pelo Banco Central. A fiscal mexe com <b>gastos e tributos</b>, pelo governo.</p>` }
  ],
  bizus: ['Troca, conta e reserva.', 'M1 é o dinheiro pronto para uso.', 'Mais reserva, menos multiplicador.', 'Comprou título, pagou: entrou moeda.', 'Contrair a moeda sobe os juros.'],
  jogos: [
    { id: 'yf-j1', tipo: 'liga', t: 'Qual função da moeda?', op: ['Meio de troca', 'Unidade de conta', 'Reserva de valor'], itens: [
      { q: 'Comparar preços de dois carros', r: 1, e: 'A moeda serve de medida.' }, { q: 'Guardar dinheiro para as férias', r: 2, e: 'O poder de compra vai para o futuro.' }, { q: 'Pagar o ônibus', r: 0, e: 'A moeda é entregue em troca.' }] },
    { id: 'yf-j2', tipo: 'liga', t: 'Em qual grupo entra primeiro?', op: ['M1', 'M2', 'M4'], itens: [
      { q: 'Saldo na conta-corrente', r: 0, e: 'É depósito à vista.' }, { q: 'Saldo na poupança', r: 1, e: 'Entra a partir do M2.' }, { q: 'Título do governo com alta liquidez', r: 2, e: 'Entra só no M4.' }] },
    { id: 'yf-j3', tipo: 'liga', t: 'O que ocorre com o multiplicador?', op: ['Sobe', 'Cai'], itens: [
      { q: 'Os bancos guardam mais reservas', r: 1, e: 'Sobra menos para emprestar.' }, { q: 'As pessoas usam mais a conta do banco', r: 0, e: 'O banco tem mais para emprestar.' }] },
    { id: 'yf-j4', tipo: 'liga', t: 'A moeda aumenta ou diminui?', op: ['Aumenta', 'Diminui'], itens: [
      { q: 'O Banco Central vende títulos', r: 1, e: 'Ele recebe o dinheiro.' }, { q: 'O compulsório cai', r: 0, e: 'Os bancos podem emprestar mais.' }, { q: 'A taxa de redesconto sobe', r: 1, e: 'O empréstimo aos bancos fica caro.' }] },
    { id: 'yf-j5', tipo: 'liga', t: 'Qual política?', op: ['Expansionista', 'Contracionista'], itens: [
      { q: 'Subir os juros para conter preços', r: 1, e: 'Ela esfria a demanda.' }, { q: 'Baixar os juros para animar as vendas', r: 0, e: 'Ela aquece a demanda.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['fun', 'Para que serve a moeda'], ['agr', 'Agregados monetários'], ['mul', 'Multiplicador monetário'], ['ins', 'Instrumentos do Banco Central'], ['pol', 'Expandir ou contrair']],
  tec: [],
  cards: [
    { id: 'yf-c1', f: 'Quais são as funções da moeda?', v: '• Meio de <b>troca</b><br>• Unidade de <b>conta</b><br>• Reserva de <b>valor</b>' },
    { id: 'yf-c2', f: 'O que é moeda fiduciária?', v: 'A que vale pela <b>confiança</b>, sem lastro em ouro' },
    { id: 'yf-c3', f: 'Motivos para querer moeda?', v: '• Transação e precaução: <b>renda</b><br>• Especulação: <b>juros</b>' },
    { id: 'yf-c4', f: 'O que é M1?', v: 'Papel-moeda com o público <b>+ depósitos à vista</b>' },
    { id: 'yf-c5', f: 'O que M2, M3 e M4 acrescentam?', v: '• M2: <b>poupança</b> e títulos de bancos<br>• M3: <b>fundos</b><br>• M4: <b>títulos públicos</b>' },
    { id: 'yf-c6', f: 'O que é base monetária?', v: 'Papel-moeda com o público <b>+ reservas dos bancos</b>' },
    { id: 'yf-c7', f: 'O que é o multiplicador monetário?', v: '<b>M1 ÷ base</b>' },
    { id: 'yf-c8', f: 'Fórmula do multiplicador?', v: '1 ÷ [1 − <b>d × (1 − r)</b>]' },
    { id: 'yf-c9', f: 'O que reduz o multiplicador?', v: '• Mais <b>reservas</b><br>• Menos <b>depósitos</b>' },
    { id: 'yf-c10', f: 'Mercado aberto: comprar ou vender títulos?', v: '• Comprar: <b>mais</b> moeda<br>• Vender: <b>menos</b> moeda' },
    { id: 'yf-c11', f: 'O que é depósito compulsório?', v: 'Parte dos depósitos que o banco <b>deve recolher</b><br>Se sobe, há <b>menos</b> moeda' },
    { id: 'yf-c12', f: 'O que é redesconto?', v: 'Empréstimo do Banco Central <b>aos bancos</b>' },
    { id: 'yf-c13', f: 'Política monetária expansionista?', v: 'Mais moeda, juros <b>menores</b>, demanda <b>maior</b>' },
    { id: 'yf-c14', f: 'Política monetária contra a inflação?', v: '<b>Contracionista</b><br>Juros sobem, demanda cai' },
    { id: 'yf-c15', f: 'Política monetária × fiscal?', v: '• Monetária: <b>moeda e juros</b><br>• Fiscal: <b>gastos e tributos</b>' }
  ],
  questoes: [
    { id: 'yf-ce01', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 2, k: 'yf-c1', q: 'Quando os preços dos produtos são expressos em reais, a moeda cumpre a função de unidade de conta.', gab: 'C', com: 'Ela serve de <b>medida comum</b> de valor.' },
    { id: 'yf-ce02', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 3, k: 'yf-c3', pg: 'i', q: 'A demanda por moeda pelo motivo especulação aumenta quando a taxa de juros sobe.', gab: 'E', x: ['aumenta', 'diminui'], com: '<b>O correto seria:</b> com juros maiores, fica <b>mais caro</b> deixar o dinheiro parado.' },
    { id: 'yf-ce03', b: 'Cebraspe', tipo: 'CE', s: 'agr', d: 2, k: 'yf-c4', q: 'Os depósitos à vista fazem parte do agregado monetário M1.', gab: 'C', com: 'Eles podem ser usados <b>na hora</b> para pagar.' },
    { id: 'yf-ce04', b: 'Cebraspe', tipo: 'CE', s: 'agr', d: 3, k: 'yf-c6', pg: 'c', q: 'A base monetária é formada pelo papel-moeda em poder do público e pelos depósitos à vista.', gab: 'E', x: ['pelos depósitos à vista', 'pelas reservas dos bancos'], com: '<b>O correto seria:</b> papel-moeda com o público mais depósitos à vista formam o <b>M1</b>.' },
    { id: 'yf-ce05', b: 'Cebraspe', tipo: 'CE', s: 'mul', d: 3, k: 'yf-c9', pg: 'i', q: 'Um aumento das reservas mantidas pelos bancos eleva o multiplicador monetário.', gab: 'E', x: ['eleva', 'reduz'], com: '<b>O correto seria:</b> com mais reservas, sobra <b>menos</b> para emprestar.' },
    { id: 'yf-ce06', b: 'Cebraspe', tipo: 'CE', s: 'mul', d: 3, k: 'yf-c7', q: 'Se os meios de pagamento somam 900 e a base monetária é 300, o multiplicador monetário é igual a 3.', gab: 'C', com: '900 ÷ 300 = <b>3</b>.' },
    { id: 'yf-ce07', b: 'Cebraspe', tipo: 'CE', s: 'ins', d: 2, k: 'yf-c10', pg: 'i', q: 'Ao vender títulos públicos no mercado aberto, o Banco Central aumenta a quantidade de moeda na economia.', gab: 'E', x: ['aumenta', 'reduz'], com: '<b>O correto seria:</b> quem compra o título <b>entrega dinheiro</b> ao Banco Central.' },
    { id: 'yf-ce08', b: 'Cebraspe', tipo: 'CE', s: 'ins', d: 2, k: 'yf-c11', q: 'A redução do depósito compulsório permite que os bancos emprestem mais.', gab: 'C', com: 'É uma medida <b>expansionista</b>.' },
    { id: 'yf-ce09', b: 'Cebraspe', tipo: 'CE', s: 'pol', d: 2, k: 'yf-c14', q: 'Para combater uma inflação de demanda, a política monetária indicada é a contracionista.', gab: 'C', com: 'Ela <b>sobe os juros</b> e esfria as compras.' },
    { id: 'yf-fgv01', b: 'FGV', tipo: 'ME', s: 'mul', d: 3, k: 'yf-c8', pg: 'kk-kk', q: 'Em uma economia, 75% dos meios de pagamento são mantidos em depósitos à vista, e os bancos guardam 20% desses depósitos como reserva. O multiplicador monetário é:',
      alt: ['1,18;', '1,33;', '2,5;', '4;', '5.'], gab: 2, com: '1 − 0,75 × 0,8 = 0,4. Então, 1 ÷ 0,4 = <b>2,5</b>.', ex: ['Trocou a parte emprestada pela reserva: 1 ÷ (1 − 0,75 × 0,2).', 'Dividiu 1 por 0,75.', '', 'Ignorou a reserva: 1 ÷ 0,25.', 'Ignorou o papel-moeda: 1 ÷ 0,2.'] },
    { id: 'yf-fgv02', b: 'FGV', tipo: 'ME', s: 'mul', d: 3, k: 'yf-c7', pg: 'k-kkk', q: 'O público tem 100 em papel-moeda e 300 em depósitos à vista. Os bancos mantêm reservas de 60. O multiplicador monetário é:',
      alt: ['1,9;', '2,5;', '4;', '5;', '6,7.'], gab: 1, com: 'M1: 100 + 300 = 400. Base: 100 + 60 = 160. Então, 400 ÷ 160 = <b>2,5</b>.', ex: ['Usou só os depósitos no lugar do M1: 300 ÷ 160.', '', 'Dividiu o M1 só pelo papel-moeda.', 'Dividiu os depósitos pelas reservas.', 'Dividiu o M1 só pelas reservas.'] },
    { id: 'yf-fgv03', b: 'FGV', tipo: 'ME', s: 'ins', d: 3, k: 'yf-c10', pg: 'c-ccc', q: 'O Banco Central quer aumentar a quantidade de moeda na economia. Uma medida adequada é:',
      alt: ['vender títulos públicos;', 'comprar títulos públicos;', 'elevar a taxa de redesconto;', 'vender dólares das reservas;', 'elevar o depósito compulsório.'], gab: 1, com: 'Ele <b>paga</b> pelos títulos, e a moeda entra na economia.', ex: ['A venda retira moeda.', '', 'O empréstimo aos bancos ficaria mais caro.', 'O comprador entregaria reais ao Banco Central.', 'Os bancos emprestariam menos.'] },
    { id: 'yf-fgv04', b: 'FGV', tipo: 'ME', s: 'agr', d: 3, k: 'yf-c5', pg: 'cccc-', q: 'Uma pessoa resgatou 500 da conta-corrente e aplicou o valor na caderneta de poupança. Considerado só esse ato, o efeito imediato é que:',
      alt: ['o M1 e o M2 caem;', 'o M1 e o M2 sobem;', 'o M1 fica igual, e o M2 sobe;', 'o M1 sobe, e o M2 cai;', 'o M1 cai, e o M2 fica igual.'], gab: 4, com: 'O valor sai dos depósitos à vista, mas o M2 <b>inclui</b> a poupança.', ex: ['O valor continua dentro do M2.', 'O M1 perde os depósitos à vista.', 'A poupança não entra no M1.', 'O valor saiu do M1 e ficou no M2.', ''] },
    { id: 'yf-fgv05', b: 'FGV', tipo: 'ME', s: 'pol', d: 3, k: 'yf-c13', pg: 'cc-cc', q: 'Diante de uma recessão, o Banco Central adotou uma política monetária expansionista. O caminho esperado é:',
      alt: ['juros maiores e investimento maior;', 'juros maiores e investimento menor;', 'juros menores e investimento maior;', 'juros menores e investimento menor;', 'juros iguais e tributos menores.'], gab: 2, com: 'Crédito mais <b>barato</b> anima o investimento e o consumo.', ex: ['A expansão tende a baixar os juros.', 'Esse é o efeito da contração.', '', 'Juros menores animam o investimento.', 'Tributo é tema da política fiscal.'] },
    { id: 'yf-fgv06', b: 'FGV', tipo: 'ME', s: 'fun', d: 3, k: 'yf-c1', pg: '-cccc', q: 'Com a inflação muito alta, as pessoas passaram a trocar o salário por dólares no dia em que o recebiam, para não perder poder de compra. Isso mostra que a moeda local perdeu, sobretudo, a função de:',
      alt: ['reserva de valor;', 'meio de troca;', 'unidade de conta;', 'moeda fiduciária;', 'depósito compulsório.'], gab: 0, com: 'Ela não <b>guarda</b> mais o poder de compra.', ex: ['', 'O salário ainda era pago e trocado com ela.', 'O problema descrito é guardar valor.', 'Isso é um tipo de moeda, e não uma função.', 'Isso é um instrumento do Banco Central.'] },
    { id: 'yf-fgv07', b: 'FGV', tipo: 'ME', s: 'ins', d: 3, k: 'yf-c12', pg: 'ccc-c', q: 'Um banco comercial com falta de caixa tomou um empréstimo diretamente do Banco Central. Essa operação é chamada de:',
      alt: ['depósito compulsório;', 'depósito à vista;', 'mercado aberto;', 'redesconto;', 'política fiscal.'], gab: 3, com: 'O Banco Central age como <b>emprestador de última instância</b>.', ex: ['Nele, o banco recolhe valores ao Banco Central.', 'Ele é o saldo do cliente no banco.', 'Nele, há compra e venda de títulos.', '', 'Ela trata de gastos e tributos.'] },
    { id: 'yf-fcc01', b: 'FCC', tipo: 'ME', s: 'fun', d: 2, k: 'yf-c2', pg: 'c-ccc', q: 'A moeda que não tem lastro em ouro e é aceita pela confiança em quem a emite é chamada de',
      alt: ['moeda-mercadoria.', 'fiduciária.', 'padrão-ouro.', 'quase moeda.', 'compulsória.'], gab: 1, com: 'O <b>real</b> é um exemplo.', ex: ['Ela tem valor próprio, como o sal.', '', 'Nele, há lastro no metal.', 'São ativos de alta liquidez fora do M1.', 'O termo se usa para depósitos dos bancos.'] },
    { id: 'yf-fcc02', b: 'FCC', tipo: 'ME', s: 'agr', d: 2, k: 'yf-c4', pg: 'cccc-', q: 'O agregado monetário M1 é composto de papel-moeda em poder do público e',
      alt: ['depósitos de poupança.', 'cotas de fundos de investimento.', 'títulos públicos.', 'reservas dos bancos.', 'depósitos à vista.'], gab: 4, com: 'São os recursos de <b>uso imediato</b>.', ex: ['Eles entram no M2.', 'Elas entram no M3.', 'Eles entram no M4.', 'Elas entram na base monetária.', ''] },
    { id: 'yf-fcc03', b: 'FCC', tipo: 'ME', s: 'mul', d: 3, k: 'yf-c9', pg: 'cc-cc', q: 'O multiplicador monetário tende a aumentar quando',
      alt: ['o Banco Central eleva o compulsório.', 'os bancos aumentam as reservas voluntárias.', 'o público passa a manter mais depósitos à vista e menos papel-moeda.', 'o público troca depósitos por papel-moeda.', 'os bancos deixam de emprestar.'], gab: 2, com: 'Os bancos têm <b>mais recursos</b> para emprestar.', ex: ['Sobra menos para emprestar.', 'Sobra menos para emprestar.', '', 'O dinheiro sai dos bancos.', 'Sem empréstimo, não há multiplicação.'] },
    { id: 'yf-fcc04', b: 'FCC', tipo: 'ME', s: 'ins', d: 2, k: 'yf-c11', pg: '-cccc', q: 'A parcela dos depósitos que os bancos são obrigados a recolher ao Banco Central é o',
      alt: ['depósito compulsório.', 'mercado aberto.', 'redesconto.', 'multiplicador monetário.', 'papel-moeda em poder do público.'], gab: 0, com: 'Ele <b>limita</b> os empréstimos dos bancos.', ex: ['', 'Ele é a compra e venda de títulos.', 'Ele é o empréstimo do Banco Central aos bancos.', 'Ele é a razão entre o M1 e a base.', 'Ele está fora dos bancos.'] },
    { id: 'yf-fcc05', b: 'FCC', tipo: 'ME', s: 'pol', d: 2, k: 'yf-c15', pg: 'ccc-c', q: 'É medida de política monetária',
      alt: ['a redução do imposto de renda.', 'o aumento de obras públicas.', 'a criação de um tributo.', 'a venda de títulos pelo Banco Central para retirar moeda.', 'o corte de gastos do governo.'], gab: 3, com: 'Ela atua sobre a <b>moeda</b>.', ex: ['Ela é política fiscal.', 'Ele é política fiscal.', 'Ela é política fiscal.', '', 'Ele é política fiscal.'] },
    { id: 'yf-fcc06', b: 'FCC', tipo: 'ME', s: 'pol', d: 3, k: 'yf-c13', pg: 'k-kkk', q: 'Uma política monetária contracionista tende a produzir',
      alt: ['juros menores e demanda maior.', 'juros maiores e demanda menor.', 'juros maiores e demanda maior.', 'juros menores e demanda menor.', 'juros e demanda sem mudança.'], gab: 1, com: 'Com <b>menos moeda</b>, o crédito encarece.', ex: ['Esse é o efeito da expansão.', '', 'O crédito caro reduz a demanda.', 'Com menos moeda, os juros sobem.', 'A moeda afeta os dois no curto prazo.'] },
    { id: 'yf-fcc07', b: 'FCC', tipo: 'ME', s: 'agr', d: 3, k: 'yf-c6', pg: 'kk-kk', q: 'Em uma economia, há 200 de papel-moeda em poder do público, 500 em depósitos à vista e 100 em reservas dos bancos. A base monetária é',
      alt: ['100.', '200.', '300.', '700.', '800.'], gab: 2, com: '200 + 100 = <b>300</b>.', ex: ['Usou só as reservas.', 'Esqueceu as reservas.', '', 'É o M1.', 'Somou tudo.'] },
    { id: 'yf-fcc08', b: 'FCC', tipo: 'ME', s: 'fun', d: 1, k: 'yf-c1', pg: 'cccc-', q: 'Ao pagar uma conta com dinheiro, a pessoa usa a moeda como',
      alt: ['reserva de valor.', 'unidade de conta.', 'redesconto.', 'base monetária.', 'meio de troca.'], gab: 4, com: 'A moeda evita a troca de um <b>produto por outro</b>.', ex: ['Isso é guardar para o futuro.', 'Isso é medir o preço.', 'Ele é um empréstimo a bancos.', 'Ela é um agregado.', ''] }
  ]
});
