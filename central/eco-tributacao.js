/* Central de Estudos — Economia e Finanças Públicas › Tributação ótima e gasto público. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'eco-tributacao', revisado: '2026-12-27',
  fontes: 'Princípios teóricos da tributação, curva de Laffer e conceitos de deficit em resumo nosso, conferidos em material de estudo; situações e contas próprias',
  resumo: [
    { t: '⚖️ Princípios teóricos da tributação', ini: 'como seria um bom sistema de tributos? A teoria econômica dá algumas respostas.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Princípio</th><th>Ideia</th></tr></thead><tbody>
      <tr><td><b>Benefício</b></td><td>Paga mais quem <b>usa mais</b> o serviço</td></tr>
      <tr><td><b>Capacidade de pagamento</b></td><td>Paga mais quem <b>pode mais</b></td></tr>
      <tr><td><b>Neutralidade</b></td><td>O tributo deve <b>mudar pouco</b> as escolhas das pessoas</td></tr>
      <tr><td><b>Simplicidade</b></td><td>Fácil de entender e de cobrar</td></tr></tbody></table></div>
      <p><b>Equidade tem dois lados:</b></p>
      <ul><li><b>Horizontal:</b> iguais pagam <b>igual</b>.</li><li><b>Vertical:</b> desiguais pagam <b>diferente</b>.</li></ul>
      <p><b>Atenção:</b> são ideias da Economia, e não regras escritas na lei.</p>` },
    { t: '📊 Progressivo, proporcional e regressivo', ini: 'para saber se um tributo pesa mais no pobre ou no rico, compare o imposto com a renda.', h: `
      <p><b>Olhe a parte da renda que vai para o imposto:</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tributo</th><th>Se a renda sobe, a parte paga</th></tr></thead><tbody>
      <tr><td><b>Progressivo</b></td><td><b>Sobe</b></td></tr>
      <tr><td><b>Proporcional</b></td><td>Fica <b>igual</b></td></tr>
      <tr><td><b>Regressivo</b></td><td><b>Cai</b></td></tr></tbody></table></div>
      <p><b>Exemplo:</b> imposto de 10 na compra do gás. Para quem ganha 1.000, é 1% da renda. Para quem ganha 10.000, é 0,1%. É <b>regressivo</b>.</p>
      <ul><li><b>Direto:</b> sobre <b>renda e patrimônio</b>.</li><li><b>Indireto:</b> sobre <b>consumo</b>. Tende a ser regressivo.</li></ul>
      <p><b>Alíquota média:</b> imposto ÷ renda. <b>Marginal:</b> a que incide sobre o <b>último real</b> ganho.</p>` },
    { t: '🎯 Eficiência e tributação ótima', ini: 'com o imposto, algumas compras deixam de acontecer. Essa perda ninguém recebe, nem o governo.', h: `
      <p><b>Peso morto:</b> perda que <b>não vira arrecadação</b>.</p>
      <p><b>Conta, com linhas retas:</b> imposto por unidade × queda na quantidade ÷ 2.</p>
      <p><b>Exemplo:</b> imposto de 4 e venda de 50 para 40. Peso morto: 4 × 10 ÷ 2 = <b>20</b>. Arrecadação: 4 × 40 = <b>160</b>.</p>
      <p><b>Regra de Ramsey:</b> para perder menos eficiência, tribute mais os bens de demanda <b>menos elástica</b>.</p>
      <p><b>O problema:</b> esses bens costumam ser <b>essenciais</b>, como remédio. O que é eficiente pode ser <b>injusto</b>.</p>
      <p><b>Imposto de valor fixo por pessoa (lump-sum):</b> não muda as escolhas, mas é <b>regressivo</b>.</p>` },
    { t: '⛰️ Curva de Laffer e inflação', ini: 'com alíquota zero, nada se arrecada. Com alíquota de 100%, ninguém trabalha, e também nada se arrecada.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Alíquota</th><th>Se subir mais, a arrecadação</th></tr></thead><tbody>
      <tr><td><b>Antes</b> do ponto máximo</td><td><b>Sobe</b></td></tr>
      <tr><td><b>Depois</b> do ponto máximo</td><td><b>Cai</b></td></tr></tbody></table></div>
      <p><b>Por que cai?</b> Há menos produção e mais <b>sonegação</b>.</p>
      <p><b>Inflação e contas públicas:</b></p>
      <ul><li><b>Efeito Tanzi</b> (ou Olivera-Tanzi): o tributo é pago tempos depois do fato. Com inflação, ele chega valendo <b>menos</b>.</li><li><b>Efeito Patinkin:</b> o governo atrasa o gasto, e a inflação <b>reduz o seu valor real</b>.</li><li><b>Imposto inflacionário:</b> perda de valor do dinheiro <b>na mão das pessoas</b>.</li></ul>` },
    { t: '🧾 Gasto e deficit público', ini: 'quando o governo gasta mais do que arrecada, há deficit. Existem três formas de medi-lo.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Deficit</th><th>O que inclui</th></tr></thead><tbody>
      <tr><td><b>Primário</b></td><td>Despesas menos receitas, <b>sem juros</b></td></tr>
      <tr><td><b>Operacional</b></td><td>Primário <b>+ juros reais</b></td></tr>
      <tr><td><b>Nominal</b></td><td>Operacional <b>+ correção monetária</b> da dívida</td></tr></tbody></table></div>
      <p><b>Exemplo:</b> despesas sem juros 500, receitas 480, juros reais 30 e correção 10.</p>
      <ul><li>Primário: 500 − 480 = <b>20</b>.</li><li>Operacional: 20 + 30 = <b>50</b>.</li><li>Nominal: 50 + 10 = <b>60</b>.</li></ul>
      <p><b>Acima da linha:</b> receitas e despesas. <b>Abaixo da linha:</b> variação da <b>dívida</b>.</p>
      <p><b>Lei de Wagner:</b> quando o país enriquece, o gasto público tende a crescer <b>mais que a renda</b>.</p>` }
  ],
  bizus: ['Usa mais: benefício. Pode mais: capacidade.', 'Regressivo: pesa mais em quem ganha menos.', 'Ramsey: menos elástico, mais imposto.', 'Laffer: imposto demais arrecada menos.', 'Primário não tem juros; nominal tem tudo.'],
  jogos: [
    { id: 'yi-j1', tipo: 'liga', t: 'Benefício ou capacidade?', op: ['Benefício', 'Capacidade'], itens: [
      { q: 'Pedágio para quem usa a estrada', r: 0, e: 'Paga quem usa.' }, { q: 'Imposto maior para renda maior', r: 1, e: 'Paga mais quem pode mais.' }] },
    { id: 'yi-j2', tipo: 'liga', t: 'Qual é o tributo?', op: ['Progressivo', 'Proporcional', 'Regressivo'], itens: [
      { q: 'O pobre paga 8% da renda, e o rico, 2%', r: 2, e: 'A parte cai com a renda.' }, { q: 'Os dois pagam 5% da renda', r: 1, e: 'A parte não muda.' }, { q: 'O pobre paga 5% da renda, e o rico, 20%', r: 0, e: 'A parte sobe com a renda.' }] },
    { id: 'yi-j3', tipo: 'liga', t: 'Por Ramsey, qual imposto?', op: ['Maior', 'Menor'], itens: [
      { q: 'Remédio de uso contínuo', r: 0, e: 'A demanda reage pouco ao preço.' }, { q: 'Passeio de barco', r: 1, e: 'A demanda reage muito ao preço.' }] },
    { id: 'yi-j4', tipo: 'liga', t: 'A alíquota subiu. A arrecadação:', op: ['Sobe', 'Cai'], itens: [
      { q: 'Depois do ponto máximo', r: 1, e: 'A base encolhe mais do que a alíquota sobe.' }, { q: 'Antes do ponto máximo', r: 0, e: 'Ainda há espaço.' }] },
    { id: 'yi-j5', tipo: 'liga', t: 'Qual deficit?', op: ['Primário', 'Operacional', 'Nominal'], itens: [
      { q: 'Inclui juros reais e correção', r: 2, e: 'É o mais completo.' }, { q: 'Não inclui juros', r: 0, e: 'Só receitas e despesas não financeiras.' }, { q: 'Inclui só os juros reais', r: 1, e: 'Deixa de fora a correção.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['pri', 'Princípios teóricos da tributação'], ['tip', 'Progressivo, proporcional e regressivo'], ['efi', 'Eficiência e tributação ótima'], ['laf', 'Curva de Laffer e inflação'], ['def', 'Gasto e deficit público']],
  tec: [],
  cards: [
    { id: 'yi-c1', f: 'Benefício × capacidade de pagamento?', v: '• Benefício: paga quem <b>usa</b><br>• Capacidade: paga mais quem <b>pode</b>' },
    { id: 'yi-c2', f: 'Equidade horizontal × vertical?', v: '• Horizontal: iguais, <b>igual</b><br>• Vertical: desiguais, <b>diferente</b>' },
    { id: 'yi-c3', f: 'O que é neutralidade do tributo?', v: 'Mudar <b>pouco</b> as escolhas das pessoas' },
    { id: 'yi-c4', f: 'Progressivo, proporcional e regressivo?', v: 'Se a renda sobe, a parte paga:<br>• <b>sobe</b><br>• fica igual<br>• <b>cai</b>' },
    { id: 'yi-c5', f: 'Imposto direto × indireto?', v: '• Direto: <b>renda</b> e patrimônio<br>• Indireto: <b>consumo</b>' },
    { id: 'yi-c6', f: 'Alíquota média × marginal?', v: '• Média: imposto <b>÷</b> renda<br>• Marginal: a do <b>último real</b>' },
    { id: 'yi-c7', f: 'O que é o peso morto do tributo?', v: 'Perda que <b>não vira arrecadação</b><br>imposto × queda na quantidade <b>÷ 2</b>' },
    { id: 'yi-c8', f: 'O que diz a regra de Ramsey?', v: 'Mais imposto na demanda <b>menos elástica</b>' },
    { id: 'yi-c9', f: 'O que é imposto lump-sum?', v: 'Valor <b>fixo</b> por pessoa<br>Eficiente, mas <b>regressivo</b>' },
    { id: 'yi-c10', f: 'O que mostra a curva de Laffer?', v: 'Depois do máximo, alíquota maior <b>arrecada menos</b>' },
    { id: 'yi-c11', f: 'Efeito Tanzi × efeito Patinkin?', v: '• Tanzi: inflação corrói a <b>receita</b><br>• Patinkin: corrói o <b>gasto</b>' },
    { id: 'yi-c12', f: 'Primário, operacional e nominal?', v: '• Primário: <b>sem juros</b><br>• Operacional: + juros <b>reais</b><br>• Nominal: + <b>correção</b>' },
    { id: 'yi-c13', f: 'Acima × abaixo da linha?', v: '• Acima: <b>receitas e despesas</b><br>• Abaixo: variação da <b>dívida</b>' },
    { id: 'yi-c14', f: 'O que diz a lei de Wagner?', v: 'País mais rico, gasto público cresce <b>mais que a renda</b>' }
  ],
  questoes: [
    { id: 'yi-ce01', b: 'Cebraspe', tipo: 'CE', s: 'pri', d: 2, k: 'yi-c1', q: 'Pelo princípio do benefício, quem usa mais um serviço público deve contribuir mais para o seu custeio.', gab: 'C', com: 'O <b>pedágio</b> é um exemplo dessa ideia.' },
    { id: 'yi-ce02', b: 'Cebraspe', tipo: 'CE', s: 'pri', d: 2, k: 'yi-c2', pg: 'c', q: 'Cobrar o mesmo imposto de duas pessoas em igual situação econômica atende à equidade vertical.', gab: 'E', x: ['vertical', 'horizontal'], com: '<b>O correto seria:</b> a vertical trata de pessoas em situações <b>diferentes</b>.' },
    { id: 'yi-ce03', b: 'Cebraspe', tipo: 'CE', s: 'tip', d: 2, k: 'yi-c4', q: 'Um tributo é regressivo quando a parte da renda comprometida com ele diminui à medida que a renda aumenta.', gab: 'C', com: 'Ele pesa mais em quem <b>ganha menos</b>.' },
    { id: 'yi-ce04', b: 'Cebraspe', tipo: 'CE', s: 'tip', d: 3, k: 'yi-c5', pg: 'i', q: 'Os impostos sobre o consumo de bens essenciais tendem a ser progressivos em relação à renda.', gab: 'E', x: ['progressivos', 'regressivos'], com: '<b>O correto seria:</b> as famílias pobres gastam com esses bens uma parte <b>maior</b> da renda.' },
    { id: 'yi-ce05', b: 'Cebraspe', tipo: 'CE', s: 'efi', d: 3, k: 'yi-c8', pg: 'i', q: 'Pela regra de Ramsey, para reduzir a perda de eficiência, devem ser mais tributados os bens de demanda mais elástica.', gab: 'E', x: ['mais elástica', 'menos elástica'], com: '<b>O correto seria:</b> quando a demanda reage pouco, a quantidade <b>quase não cai</b>.' },
    { id: 'yi-ce06', b: 'Cebraspe', tipo: 'CE', s: 'efi', d: 2, k: 'yi-c7', q: 'O peso morto de um tributo é uma perda de bem-estar que não se converte em arrecadação para o governo.', gab: 'C', com: 'Ele vem das <b>trocas que deixam de ocorrer</b>.' },
    { id: 'yi-ce07', b: 'Cebraspe', tipo: 'CE', s: 'laf', d: 2, k: 'yi-c10', q: 'Segundo a curva de Laffer, a partir de certo ponto, o aumento da alíquota reduz a arrecadação.', gab: 'C', com: 'Há menos produção e mais <b>sonegação</b>.' },
    { id: 'yi-ce08', b: 'Cebraspe', tipo: 'CE', s: 'def', d: 3, k: 'yi-c12', pg: 'm', q: 'O deficit primário inclui os juros da dívida pública.', gab: 'E', x: ['inclui', 'exclui'], com: '<b>O correto seria:</b> os juros reais entram no deficit <b>operacional</b> e no nominal.' },
    { id: 'yi-ce09', b: 'Cebraspe', tipo: 'CE', s: 'def', d: 3, k: 'yi-c13', q: 'A apuração do resultado fiscal pelo método abaixo da linha parte da variação da dívida pública.', gab: 'C', com: 'O método <b>acima da linha</b> parte das receitas e despesas.' },
    { id: 'yi-fgv01', b: 'FGV', tipo: 'ME', s: 'def', d: 3, k: 'yi-c12', pg: 'kkk-k', q: 'Em um ano, um governo teve despesas não financeiras de 850 e receitas não financeiras de 800. Pagou 60 de juros reais e 40 de correção monetária da dívida. O deficit nominal foi:',
      alt: ['50;', '90;', '110;', '150;', '250.'], gab: 3, com: '850 − 800 = 50. Então, 50 + 60 + 40 = <b>150</b>.', ex: ['É o deficit primário.', 'Esqueceu os juros reais.', 'É o deficit operacional.', '', 'Somou os juros e a correção duas vezes.'] },
    { id: 'yi-fgv02', b: 'FGV', tipo: 'ME', s: 'tip', d: 3, k: 'yi-c6', pg: '-kkkk', q: 'Um imposto isenta a renda até 2.000 e cobra 10% sobre o que passar desse valor. Para quem ganha 4.000, a alíquota média é:',
      alt: ['5%;', '10%;', '15%;', '20%;', '50%.'], gab: 0, com: 'Imposto: 10% de 2.000 = 200. Então, 200 ÷ 4.000 = <b>5%</b>.', ex: ['', 'É a alíquota marginal.', 'Somou a alíquota média e a marginal.', 'Dividiu 10% da renda toda só pela parte tributada.', 'Dividiu a parte isenta pela renda.'] },
    { id: 'yi-fgv03', b: 'FGV', tipo: 'ME', s: 'efi', d: 3, k: 'yi-c7', pg: 'k-kkk', q: 'Um imposto de 6 por unidade fez a quantidade vendida cair de 100 para 80. Com oferta e demanda em linha reta, o peso morto é:',
      alt: ['20;', '60;', '120;', '480;', '600.'], gab: 1, com: '6 × 20 ÷ 2 = <b>60</b>.', ex: ['É só a queda na quantidade.', '', 'Esqueceu de dividir por 2.', 'É a arrecadação.', 'Usou a quantidade antes do imposto.'] },
    { id: 'yi-fgv04', b: 'FGV', tipo: 'ME', s: 'laf', d: 3, k: 'yi-c10', pg: 'kk-kk', q: 'A arrecadação de um tributo é dada por 120t − 2t², em que t é a alíquota, em pontos percentuais. A alíquota que gera a maior arrecadação é:',
      alt: ['15%;', '20%;', '30%;', '60%;', '100%.'], gab: 2, com: 'A curva é uma parábola: 120 ÷ (2 × 2) = <b>30</b>.', ex: ['Dividiu 120 por 8.', 'Dividiu 120 por 6.', '', 'Nela, a arrecadação volta a zero.', 'A arrecadação seria negativa, pela fórmula.'] },
    { id: 'yi-fgv05', b: 'FGV', tipo: 'ME', s: 'laf', d: 3, k: 'yi-c11', pg: 'c-ccc', q: 'Um tributo é pago dois meses depois do fato que o gera, sem correção. Com a disparada da inflação, o governo notou que o valor real recebido caiu. Esse fenômeno é chamado de:',
      alt: ['efeito Patinkin;', 'efeito Tanzi;', 'lei de Wagner;', 'regra de Ramsey;', 'peso morto.'], gab: 1, com: 'O tempo entre o fato e o pagamento <b>corrói</b> a receita.', ex: ['Nele, a inflação corrói o valor do gasto.', '', 'Ela trata do crescimento do gasto público.', 'Ela trata da escolha dos bens a tributar.', 'Ele trata das trocas que deixam de ocorrer.'] },
    { id: 'yi-fgv06', b: 'FGV', tipo: 'ME', s: 'pri', d: 3, k: 'yi-c1', pg: 'cccc-', q: 'Uma cidade cobra dos donos de casas valores maiores conforme a riqueza de cada um, sem relação com o uso dos serviços da prefeitura. O critério segue o princípio:',
      alt: ['do benefício;', 'da neutralidade;', 'da simplicidade;', 'da equidade horizontal;', 'da capacidade de pagamento.'], gab: 4, com: 'Paga mais quem <b>pode mais</b>.', ex: ['Ele olha para o uso do serviço.', 'Ele busca não mudar as escolhas.', 'Ele busca facilitar a cobrança.', 'Ela trata de pessoas em igual situação.', ''] },
    { id: 'yi-fgv07', b: 'FGV', tipo: 'ME', s: 'efi', d: 3, k: 'yi-c9', pg: 'cc-cc', q: 'Um governo propôs cobrar de cada adulto o mesmo valor fixo por ano, seja qual for a renda ou o consumo. Do ponto de vista econômico, esse tributo é:',
      alt: ['ineficiente e progressivo;', 'ineficiente e regressivo;', 'eficiente e regressivo;', 'eficiente e proporcional;', 'eficiente e progressivo.'], gab: 2, com: 'Nada do que a pessoa faça <b>muda o valor</b> a pagar.', ex: ['Ele não muda as escolhas e pesa mais no pobre.', 'Ele não muda as escolhas, e por isso é eficiente.', '', 'A parte da renda paga não é constante.', 'A parte da renda paga cai com a renda.'] },
    { id: 'yi-fcc01', b: 'FCC', tipo: 'ME', s: 'tip', d: 2, k: 'yi-c4', pg: '-cccc', q: 'Dois contribuintes pagam o mesmo percentual da renda, embora um ganhe o dobro do outro. O tributo é',
      alt: ['proporcional.', 'regressivo.', 'progressivo.', 'fixo por pessoa.', 'indireto.'], gab: 0, com: 'A parte da renda paga é <b>igual</b>.', ex: ['', 'O percentual cairia com a renda.', 'O percentual subiria com a renda.', 'O valor pago por um é o dobro do outro.', 'Isso depende da base, e não do percentual.'] },
    { id: 'yi-fcc02', b: 'FCC', tipo: 'ME', s: 'tip', d: 2, k: 'yi-c5', pg: 'ccc-c', q: 'É exemplo de imposto direto o que incide sobre',
      alt: ['a prestação de serviços.', 'a venda de mercadorias.', 'o consumo de energia.', 'a renda.', 'a compra de alimentos.'], gab: 3, com: 'Os diretos recaem sobre <b>renda e patrimônio</b>.', ex: ['Ela é base de imposto indireto.', 'Ela é base de imposto indireto.', 'Ele é base de imposto indireto.', '', 'Ela é base de imposto indireto.'] },
    { id: 'yi-fcc03', b: 'FCC', tipo: 'ME', s: 'pri', d: 2, k: 'yi-c3', pg: 'c-ccc', q: 'O tributo que interfere o mínimo possível nas decisões de quem produz e de quem consome atende ao princípio da',
      alt: ['capacidade de pagamento.', 'neutralidade.', 'equidade vertical.', 'progressividade.', 'simplicidade.'], gab: 1, com: 'A pessoa escolhe quase como se <b>não houvesse</b> tributo.', ex: ['Ela olha para a renda do contribuinte.', '', 'Ela trata desiguais de forma diferente.', 'Ela aumenta o percentual com a renda.', 'Ela busca a facilidade da cobrança.'] },
    { id: 'yi-fcc04', b: 'FCC', tipo: 'ME', s: 'def', d: 3, k: 'yi-c12', pg: 'kk-kk', q: 'As despesas não financeiras foram 620; as receitas não financeiras, 590; os juros reais, 45. O deficit operacional foi',
      alt: ['15.', '30.', '75.', '105.', '665.'], gab: 2, com: '620 − 590 = 30. Então, 30 + 45 = <b>75</b>.', ex: ['Subtraiu 30 de 45.', 'É o deficit primário.', '', 'Somou o primário duas vezes.', 'Somou as despesas e os juros.'] },
    { id: 'yi-fcc05', b: 'FCC', tipo: 'ME', s: 'def', d: 2, k: 'yi-c14', pg: 'cccc-', q: 'A tendência de o gasto público crescer mais que a renda, à medida que o país se desenvolve, é conhecida como',
      alt: ['curva de Laffer.', 'regra de Ramsey.', 'efeito Tanzi.', 'lei de Say.', 'lei de Wagner.'], gab: 4, com: 'Uma sociedade mais rica pede <b>mais serviços</b> ao governo.', ex: ['Ela liga alíquota e arrecadação.', 'Ela trata dos bens a tributar.', 'Ele trata da inflação e da receita.', 'Ela trata da oferta e da demanda.', ''] },
    { id: 'yi-fcc06', b: 'FCC', tipo: 'ME', s: 'laf', d: 2, k: 'yi-c10', pg: 'cc-cc', q: 'Um país está na parte decrescente da curva de Laffer. Para aumentar a arrecadação desse tributo, a alíquota deve ser',
      alt: ['elevada ao máximo.', 'mantida.', 'reduzida.', 'levada a zero.', 'elevada aos poucos.'], gab: 2, com: 'Ela já passou do <b>ponto máximo</b>.', ex: ['A arrecadação cairia ainda mais.', 'A arrecadação não mudaria.', '', 'A arrecadação seria zero.', 'A arrecadação cairia.'] },
    { id: 'yi-fcc07', b: 'FCC', tipo: 'ME', s: 'laf', d: 3, k: 'yi-c11', pg: '-cccc', q: 'Quando o governo adia pagamentos sem correção e a inflação reduz o valor real das suas despesas, ocorre o efeito',
      alt: ['Patinkin.', 'Tanzi.', 'renda.', 'substituição.', 'multiplicador.'], gab: 0, com: 'A inflação <b>ajuda</b> as contas do governo pelo lado do gasto.', ex: ['', 'Nele, a inflação corrói a receita.', 'Ele trata do poder de compra do consumidor.', 'Ele trata da troca entre bens.', 'Ele trata do impacto do gasto na renda.'] },
    { id: 'yi-fcc08', b: 'FCC', tipo: 'ME', s: 'efi', d: 1, k: 'yi-c8', pg: 'ccc-c', q: 'A regra que recomenda tributar mais os bens cuja procura reage pouco ao preço é a de',
      alt: ['Wagner.', 'Laffer.', 'Phillips.', 'Ramsey.', 'Taylor.'], gab: 3, com: 'Ela busca <b>perder menos</b> eficiência.', ex: ['O nome se liga ao crescimento do gasto público.', 'O nome se liga à alíquota e à arrecadação.', 'O nome se liga à inflação e ao desemprego.', '', 'O nome se liga à taxa de juros.'] }
  ]
});
