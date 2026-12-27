/* Central de Estudos — Direito Tributário › Reforma tributária. Conteúdo autoral; ids FIXOS. */
(() => {
const F = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm';
const L = 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm';
centralAdd({
  id: 'trib-reforma', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, arts. 149-B, 156-A e 156-B, ADCT, arts. 125 a 129, e LC 214/2025, conferidos no Planalto; exemplos e questões próprios',
  resumo: [
    { t: '🔀 O que muda', ini: 'cinco tributos sobre o consumo dão lugar a dois, mais o Imposto Seletivo.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Sai</th><th>Entra</th><th>De quem</th></tr></thead><tbody>
      <tr><td>PIS e Cofins</td><td><b>CBS</b></td><td><b>União</b></td></tr>
      <tr><td>ICMS e ISS</td><td><b>IBS</b></td><td>Estados, DF e <b>Municí&shy;pios</b></td></tr>
      <tr><td>IPI, em regra a zero</td><td><b>Imposto Seletivo</b></td><td>União</td></tr></tbody></table></div>
      <p><b>IBS e CBS são gêmeos:</b> têm as mesmas regras de fato gerador, base, imunidade e crédito.</p>
      <p><b>Alcançam quase tudo:</b> bens, <b>direitos</b> e serviços, inclusive na <b>importação</b>. Não alcançam a <b>exportação</b>.</p>` },
    { t: '⚙️ Como o IBS funciona', ini: 'a ideia é cobrar só sobre o que cada um acrescenta.', h: `
      <ul><li><b>Não cumulativo:</b> o imposto das compras vira crédito. Fica fora o que é de uso <b>pessoal</b>.</li>
      <li><b>Por fora:</b> não entra na própria base.</li>
      <li><b>Destino:</b> o imposto vai para o lugar do <b>consumo</b>.</li>
      <li><b>Lei única</b> no país, mas cada ente fixa a <b>sua alíquota</b>.</li></ul>
      <p><b>Exemplo:</b> a loja deve R$ 200 pela venda e tem R$ 120 de crédito das compras. Ela paga <b>R$ 80</b>.</p>
      <p><b>A alíquota do ente é a mesma</b> para todos os bens e serviços, salvo exceções da Constituição.</p>
      <p><b>Total cobrado:</b> a soma da alíquota do Estado com a do Município de destino.</p>` },
    { t: '🏛️ Comitê Gestor', ini: 'é ele que administra o IBS em nome de Estados, DF e Municípios.', h: `
      <p><b>Faz três coisas:</b></p>
      <ul><li>edita o <b>regulamento</b> único;</li><li><b>arrecada</b>, compensa e <b>distribui</b>;</li><li>decide as disputas <b>administrativas</b>.</li></ul>
      <p><b>Estados e Municípios têm peso igual</b> na instância máxima. A presidência se <b>alterna</b>.</p>
      <p><b>A União não participa.</b> A CBS fica com a Receita Federal.</p>
      <p><b>Quem fiscaliza e cobra o IBS?</b> Os próprios Estados, o DF e os Municípios. O Comitê <b>coordena</b>.</p>` },
    { t: '🧺 Alíquotas menores e devolução', ini: 'a regra é tributar tudo igual. As exceções estão na lei.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Caso</th><th>Redução</th></tr></thead><tbody>
      <tr><td><b>Cesta básica</b> nacional</td><td><b>100%</b>: alíquota zero</td></tr>
      <tr><td><b>Saúde</b>, educação e outros</td><td><b>60%</b></td></tr>
      <tr><td><b>Profissões</b> com conselho, como advogado</td><td><b>30%</b></td></tr></tbody></table></div>
      <p><b>Devolução a famílias de baixa renda</b> (<i>cashback</i>): exige CadÚnico e renda de até <b>meio salário mínimo</b> por pessoa.</p>
      <p><b>Recolhimento no pagamento</b> (<i>split payment</i>): quem processa o pagamento separa o imposto e o envia direto ao Fisco.</p>` },
    { t: '🗓️ Calendário', ini: 'a troca é aos poucos. Estas datas são muito cobradas.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ano</th><th>O que ocorre</th></tr></thead><tbody>
      <tr><td><b>2026</b></td><td>Teste: CBS 0,9% e IBS 0,1%</td></tr>
      <tr><td><b>2027</b></td><td>CBS plena. <b>Fim</b> do PIS e da Cofins. IPI a zero, em regra</td></tr>
      <tr><td><b>2027 e 2028</b></td><td>IBS ainda em <b>0,1%</b></td></tr>
      <tr><td><b>2029 a 2032</b></td><td>ICMS e ISS <b>caem</b>: 90%, 80%, 70% e 60%</td></tr>
      <tr><td><b>2033</b></td><td><b>Fim</b> do ICMS e do ISS</td></tr></tbody></table></div>
      <p><b>Atenção:</b> os percentuais de 2029 a 2032 são o que <b>resta</b> da alíquota antiga.</p>
      <p><b>Em 2027 e 2028</b>, o 0,1% do IBS se divide: 0,05% estadual e 0,05% municipal.</p>` }
  ],
  bizus: ['CBS da União; IBS dos outros três.', 'Crédito do que comprou, imposto só no que acrescentou.', 'Comitê: a União fica fora da mesa.', 'Cesta zero, saúde 60, advogado 30.', '26 testa, 27 a CBS vale, 33 acaba o ICMS.'],
  jogos: [
    { id: 'hk-j1', tipo: 'liga', t: 'O que substitui?', op: ['CBS', 'IBS'], itens: [
      { q: 'ICMS e ISS', r: 1, e: 'É dos Estados, DF e Municípios.' }, { q: 'PIS e Cofins', r: 0, e: 'É da União.' }] },
    { id: 'hk-j2', tipo: 'liga', t: 'Sobre o IBS', op: ['Certo', 'Errado'], itens: [
      { q: 'Ele fica com o lugar de destino', r: 0, e: 'É o lugar do consumo.' }, { q: 'Ele entra na própria base', r: 1, e: 'Ele é cobrado por fora.' }] },
    { id: 'hk-j3', tipo: 'liga', t: 'É tarefa do Comitê Gestor?', op: ['É', 'Não é'], itens: [
      { q: 'Editar o regulamento único do IBS', r: 0, e: 'Está no artigo 156-B.' }, { q: 'Administrar a CBS', r: 1, e: 'A CBS fica com a União.' }] },
    { id: 'hk-j4', tipo: 'liga', t: 'Qual é a redução?', op: ['30%', '60%', '100%'], itens: [
      { q: 'Serviço de saúde', r: 1, e: 'Está na lista dos 60%.' }, { q: 'Arroz da cesta básica nacional', r: 2, e: 'A alíquota é zero.' }, { q: 'Honorários de advogado', r: 0, e: 'Profissão com conselho.' }] },
    { id: 'hk-j5', tipo: 'liga', t: 'Em que ano?', op: ['2027', '2033'], itens: [
      { q: 'Fim do ICMS e do ISS', r: 1, e: 'É o fim da transição.' }, { q: 'Fim do PIS e da Cofins', r: 0, e: 'A CBS assume o lugar.' }] }
  ],
  fonte: {
    h149: { r: 'CF, art. 149-B, caput', u: F, t: 'Os tributos previstos nos artigos <b>156-A e 195, V</b>, observarão as <b>mesmas regras</b> em relação a: I - fatos geradores, bases de cálculo, hipóteses de não incidência e sujeitos passivos; II - imunidades; III - regimes específicos, diferenciados ou favorecidos de tributação; IV - regras de não cumulatividade e de creditamento.' },
    h156: { r: 'CF, art. 156-A, caput e § 1º, I a VI', u: F, t: '[…] imposto sobre bens e serviços de <b>competência compartilhada</b> entre Estados, Distrito Federal e Municípios. § 1º […] I - incidirá sobre operações com bens materiais ou <b>imateriais, inclusive direitos</b>, ou com serviços; II - incidirá também sobre a <b>importação</b> […]; III - <b>não incidirá sobre as exportações</b> […]; IV - terá <b>legislação única</b> e uniforme em todo o território nacional, ressalvado o disposto no inciso V; V - <b>cada ente</b> federativo fixará sua <b>alíquota própria</b> por lei específica; VI - a alíquota fixada pelo ente federativo […] será a <b>mesma para todas as operações</b> […], ressalvadas as hipóteses previstas nesta Constituição;' },
    h1567: { r: 'CF, art. 156-A, § 1º, VII a IX', u: F, t: 'VII - será cobrado pelo <b>somatório das alíquotas</b> do Estado e do Município de <b>destino</b> da operação; VIII - será <b>não cumulativo</b>, compensando-se o imposto devido pelo contribuinte com o montante cobrado sobre todas as operações nas quais seja adquirente […], excetuadas exclusivamente as consideradas de <b>uso ou consumo pessoal</b> […]; IX - <b>não integrará sua própria base</b> de cálculo […];' },
    h156b: { r: 'CF, art. 156-B, caput e § 2º, I, II e V', u: F, t: 'Os Estados, o Distrito Federal e os Municípios exercerão de forma integrada, exclusivamente por meio do <b>Comitê Gestor</b> do Imposto sobre Bens e Serviços, […] as seguintes competências […]: I - editar <b>regulamento único</b> e uniformizar a interpretação […]; II - <b>arrecadar</b> o imposto, efetuar as compensações e <b>distribuir</b> o produto da arrecadação […]; III - decidir o <b>contencioso administrativo</b>. […] § 2º […] I - […] serão representados, de forma <b>paritária</b>, na instância máxima de deliberação […]; II - será assegurada a <b>alternância na presidência</b> […]; V - a <b>fiscalização, o lançamento, a cobrança</b> […] serão realizados […] pelas administrações tributárias e procuradorias dos <b>Estados, do Distrito Federal e dos Municípios</b> […].' },
    h125: { r: 'LC 214/2025, arts. 125, 127 e 128', u: L, t: 'Artigo 125. Ficam reduzidas a <b>zero</b> as alíquotas do IBS e da CBS incidentes sobre as vendas de produtos […] que compõem a <b>Cesta Básica Nacional de Alimentos</b> […]. Artigo 127. Ficam reduzidas em <b>30%</b> (trinta por cento) as alíquotas […] incidentes sobre a prestação de serviços pelos seguintes <b>profissionais</b> […] submetidas à fiscalização por conselho profissional: […] II - <b>advogados</b>; […] Artigo 128. […] ficam reduzidas em <b>60%</b> (sessenta por cento) as alíquotas […] incidentes sobre operações com: I - serviços de <b>educação</b>; II - serviços de <b>saúde</b>; […] V - <b>medicamentos</b>; […]' },
    h112: { r: 'LC 214/2025, arts. 112 e 113', u: L, t: 'Artigo 112. Serão <b>devolvidos</b> […], para pessoas físicas que forem integrantes de <b>famílias de baixa renda</b>: I - a <b>CBS</b>, pela União; e II - o <b>IBS</b>, pelos Estados, pelo Distrito Federal e pelos Municípios. Artigo 113. […] <b>CadÚnico</b> […] requisitos: I - possuir renda familiar mensal per capita de até <b>meio salário-mínimo</b> nacional; […]' },
    h31: { r: 'LC 214/2025, art. 31', u: L, t: 'Nas transações de pagamento relativas a operações com bens ou com serviços, os <b>prestadores de serviços de pagamento</b> eletrônico e as instituições operadoras de sistemas de pagamentos deverão <b>segregar e recolher</b> ao Comitê Gestor do IBS e à RFB, no momento da <b>liquidação financeira</b> da transação (split payment), os valores do IBS e da CBS […].' },
    h126: { r: 'ADCT, arts. 125 a 127', u: F, t: 'Artigo 125. Em <b>2026</b>, o imposto previsto no artigo 156-A será cobrado à alíquota estadual de <b>0,1%</b> […], e a contribuição prevista no artigo 195, V, […] à alíquota de <b>0,9%</b> […]. Artigo 126. A partir de <b>2027</b>: I – <b>será cobrada</b> a contribuição prevista no inciso V do caput do artigo 195 […]; II – serão <b>extintas</b> as contribuições previstas na alínea ‘b’ do inciso I e no inciso IV do caput do artigo 195 e a contribuição para o <b>Programa de Integração Social</b> […]. Artigo 127. Em <b>2027 e 2028</b>, o imposto previsto no artigo 156-A […] será cobrado à alíquota estadual de <b>0,05%</b> […] e à alíquota municipal de <b>0,05%</b> […].' },
    h128: { r: 'ADCT, arts. 128 e 129', u: F, t: 'Artigo 128. De 2029 a 2032, as alíquotas dos impostos previstos nos artigos 155, II, e 156, III, […] serão fixadas nas seguintes proporções das alíquotas fixadas nas respectivas legislações: I - <b>9/10</b> (nove décimos), em 2029; II - <b>8/10</b> (oito décimos), em 2030; III - <b>7/10</b> (sete décimos), em 2031; IV - <b>6/10</b> (seis décimos), em 2032. […] Artigo 129. Ficam <b>extintos, a partir de 2033</b>, os impostos previstos nos artigos 155, II, e 156, III, da Constituição Federal.' }
  },
  lei: [['h149', 'h156'], ['h1567'], ['h156b'], ['h125', 'h112', 'h31'], ['h126', 'h128']],
  subs: [['mud', 'O que muda'], ['fun', 'Como funciona o IBS'], ['com', 'Comitê Gestor'], ['red', 'Reduções e devolução'], ['cal', 'Calendário']],
  tec: [],
  cards: [
    { id: 'hk-c1', f: 'CBS × IBS: de quem?', v: '• CBS: <b>União</b><br>• IBS: Estados, DF e <b>Municípios</b>' },
    { id: 'hk-c2', f: 'O que CBS e IBS substituem?', v: '• CBS: PIS e Cofins<br>• IBS: <b>ICMS e ISS</b>' },
    { id: 'hk-c3', f: 'IBS e CBS têm regras iguais?', v: '<b>Sim</b>: fato gerador, base, imunidade e crédito' },
    { id: 'hk-c4', f: 'O IBS incide na importação e na exportação?', v: '• Importação: <b>sim</b><br>• Exportação: <b>não</b>' },
    { id: 'hk-c5', f: 'O que não gera crédito de IBS?', v: 'Compra de uso ou consumo <b>pessoal</b>' },
    { id: 'hk-c6', f: 'O IBS entra na própria base?', v: '<b>Não</b>: é por fora' },
    { id: 'hk-c7', f: 'Quem fixa a alíquota do IBS?', v: '<b>Cada ente</b>, por lei própria<br>Soma-se Estado e Município de destino' },
    { id: 'hk-c8', f: 'O que faz o Comitê Gestor?', v: 'Regulamento, <b>arrecadação</b> e distribuição, disputa administrativa' },
    { id: 'hk-c9', f: 'Quem fiscaliza o IBS?', v: '<b>Estados, DF e Municípios</b><br>O Comitê coordena' },
    { id: 'hk-c10', f: 'Quem decide no Comitê Gestor?', v: 'Estados, DF e Municípios, com <b>peso igual</b><br>A União, não' },
    { id: 'hk-c11', f: 'Cesta básica, saúde e advogado?', v: 'Redução de <b>100%</b>, <b>60%</b> e <b>30%</b>' },
    { id: 'hk-c12', f: 'Quem recebe a devolução do imposto?', v: 'Família de <b>baixa renda</b> no CadÚnico' },
    { id: 'hk-c13', f: 'O que é split payment?', v: 'O imposto é <b>separado no pagamento</b> e vai direto ao Fisco' },
    { id: 'hk-c14', f: 'O que ocorre em 2026?', v: '<b>Teste</b>: CBS 0,9% e IBS 0,1%' },
    { id: 'hk-c15', f: 'O que ocorre em 2027?', v: '<b>CBS</b> plena<br>Fim do PIS e da Cofins' },
    { id: 'hk-c16', f: 'O que resta do ICMS de 2029 a 2032?', v: '<b>90, 80, 70 e 60%</b><br>Fim em <b>2033</b>' }
  ],
  questoes: [
    { id: 'hk-ce01', b: 'Cebraspe', tipo: 'CE', s: 'mud', d: 3, k: 'hk-c3', l: ['h149'], q: 'O IBS e a CBS devem seguir as mesmas regras de não cumulatividade e de crédito.', gab: 'C', com: 'A regra vale também para as <b>imunidades</b> e a base de cálculo.' },
    { id: 'hk-ce02', b: 'Cebraspe', tipo: 'CE', s: 'mud', d: 3, k: 'hk-c4', l: ['h156'], pg: 'x', q: 'O IBS incide sobre as exportações.', gab: 'E', x: ['incide', 'não incide'], com: '<b>O correto seria:</b> já a <b>importação</b> é tributada.' },
    { id: 'hk-ce03', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 3, k: 'hk-c6', l: ['h1567'], pg: 'i', q: 'O IBS integra a sua própria base de cálculo.', gab: 'E', x: ['integra', 'não integra'], com: '<b>O correto seria:</b> ele é cobrado <b>por fora</b>, o que deixa o valor mais claro.' },
    { id: 'hk-ce04', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 3, k: 'hk-c5', l: ['h1567'], q: 'A compra de bem para uso pessoal não gera crédito de IBS.', gab: 'C', com: 'É uma <b>exceção</b> ao crédito amplo.' },
    { id: 'hk-ce05', b: 'Cebraspe', tipo: 'CE', s: 'com', d: 3, k: 'hk-c10', l: ['h156b'], pg: 'c', q: 'A instância máxima do Comitê Gestor do IBS é formada por representantes da União e dos Estados.', gab: 'E', x: ['da União e dos Estados', 'dos Estados, do Distrito Federal e dos Municípios'], com: '<b>O correto seria:</b> a <b>União</b> não faz parte dela.' },
    { id: 'hk-ce06', b: 'Cebraspe', tipo: 'CE', s: 'com', d: 3, k: 'hk-c8', l: ['h156b'], q: 'Compete ao Comitê Gestor decidir as disputas administrativas sobre o IBS.', gab: 'C', com: 'Ele também edita o <b>regulamento</b> único.' },
    { id: 'hk-ce07', b: 'Cebraspe', tipo: 'CE', s: 'red', d: 3, k: 'hk-c11', l: ['h125'], q: 'As alíquotas do IBS e da CBS são zero para os alimentos da Cesta Básica Nacional.', gab: 'C', com: 'A lista está em um <b>anexo</b> da lei complementar.' },
    { id: 'hk-ce08', b: 'Cebraspe', tipo: 'CE', s: 'cal', d: 3, k: 'hk-c16', l: ['h128'], pg: 't', q: 'Em 2029, as alíquotas do ICMS serão reduzidas a 10% do valor previsto na legislação do Estado.', gab: 'E', x: ['reduzidas a 10%', 'reduzidas a 90%'], com: '<b>O correto seria:</b> elas caem <b>aos poucos</b>, até o fim do imposto em 2033.' },
    { id: 'hk-ce09', b: 'Cebraspe', tipo: 'CE', s: 'cal', d: 3, k: 'hk-c15', l: ['h126'], pg: 'c', q: 'A CBS toma o lugar do ICMS e do ISS a partir de 2027.', gab: 'E', x: ['do ICMS e do ISS', 'do PIS e da Cofins'], com: '<b>O correto seria:</b> quem substitui os outros dois é o <b>IBS</b>.' },
    { id: 'hk-fgv01', b: 'FGV', tipo: 'ME', s: 'fun', d: 3, k: 'hk-c5', l: ['h1567'], pg: 'c-ccc', q: 'Uma empresa sujeita ao regime comum apurou R$ 900 de IBS sobre as suas vendas. As compras do mesmo período, todas ligadas à atividade, geraram R$ 650 de crédito. Ela deve recolher:',
      alt: ['R$ 0;', 'R$ 250;', 'R$ 650;', 'R$ 900;', 'R$ 1.550.'], gab: 1, com: 'A conta é <b>R$ 900 menos R$ 650</b>.', ex: ['O crédito não cobre todo o débito.', '', 'Esse é o valor do crédito.', 'Falta descontar o crédito.', 'O crédito se subtrai.'] },
    { id: 'hk-fgv02', b: 'FGV', tipo: 'ME', s: 'fun', d: 3, k: 'hk-c7', l: ['h1567'], pg: 'c-ccc', q: 'Uma fábrica de Goiás vende um móvel a um consumidor de Natal, no Rio Grande do Norte, onde o móvel é entregue. Com o IBS em pleno funcionamento, usam-se as alíquotas:',
      alt: ['só do Estado de Goiás;', 'do Rio Grande do Norte e de Natal, somadas;', 'só da União;', 'de Goiás e de Natal, somadas;', 'do Rio Grande do Norte, sem a do Município.'], gab: 1, com: 'Vale o lugar de <b>destino</b>.', ex: ['Goiás é a origem.', '', 'O IBS não é da União.', 'A origem não entra na soma.', 'O Município também tem alíquota.'] },
    { id: 'hk-fgv03', b: 'FGV', tipo: 'ME', s: 'red', d: 3, k: 'hk-c12', l: ['h112'], pg: 'cccc-', q: 'Uma família inscrita no CadÚnico, residente no país e com CPF regular, tem renda mensal de meio salário mínimo por pessoa. Quanto ao IBS e à CBS pagos no consumo, a lei prevê para ela:',
      alt: ['nenhum benefício, pois a renda é alta;', 'a isenção total em qualquer compra;', 'o pagamento em dobro da CBS;', 'a devolução, só se ela tiver uma empresa;', 'a devolução de parte do valor, nos termos da lei.'], gab: 4, com: 'O nome usual é <b>cashback</b>.', ex: ['A renda está dentro do limite.', 'A lei prevê devolução, e não isenção geral.', 'Não há essa regra.', 'O benefício é da pessoa física.', ''] },
    { id: 'hk-fgv04', b: 'FGV', tipo: 'ME', s: 'red', d: 3, k: 'hk-c13', l: ['h31'], pg: 'cc-cc', q: 'Um cliente paga por meio eletrônico. No momento em que o dinheiro é repassado, o sistema de pagamento separa o IBS e a CBS e os envia ao Fisco. O vendedor recebe só o restante. Isso é:',
      alt: ['substituição tributária para trás;', 'anistia;', 'recolhimento na liquidação financeira;', 'imunidade;', 'parcelamento.'], gab: 2, com: 'O imposto <b>não passa</b> pela conta do vendedor.', ex: ['Não há vendas anteriores em jogo.', 'Não há perdão de infração.', '', 'O imposto foi cobrado.', 'O valor foi pago de uma vez.'] },
    { id: 'hk-fgv05', b: 'FGV', tipo: 'ME', s: 'com', d: 3, k: 'hk-c9', l: ['h156b'], pg: '-cccc', q: 'Uma loja deixou de emitir notas e será fiscalizada em relação ao IBS. Pela Constituição, fazem a fiscalização e o lançamento desse imposto:',
      alt: ['as administrações tributárias dos Estados, do DF e dos Municípios;', 'o Senado Federal;', 'o Banco Central;', 'os sistemas de pagamento;', 'a Receita Federal, sozinha.'], gab: 0, com: 'O Comitê Gestor <b>coordena</b> o trabalho.', ex: ['', 'Ele fixa alíquotas de referência.', 'Ele não fiscaliza tributos.', 'Eles só separam e recolhem.', 'Ela cuida da CBS.'] },
    { id: 'hk-fgv06', b: 'FGV', tipo: 'ME', s: 'cal', d: 3, k: 'hk-c14', l: ['h126'], pg: 'ccc-c', q: 'Em 2026, uma empresa quis saber o que muda para o consumo com a reforma. A resposta correta é que, nesse ano:',
      alt: ['o ICMS já está extinto;', 'a Cofins já está extinta;', 'o IBS já vale com alíquota cheia;', 'há um teste, com CBS de 0,9% e IBS de 0,1%;', 'nada existe, pois a reforma começa em 2033.'], gab: 3, com: 'O valor pago pode ser <b>compensado</b>.', ex: ['Ele acaba em 2033.', 'Ela acaba em 2027.', 'Ele só sobe a partir de 2029.', '', 'A transição começa em 2026.'] },
    { id: 'hk-fgv07', b: 'FGV', tipo: 'ME', s: 'cal', d: 3, k: 'hk-c16', l: ['h128'], pg: 'cc-cc', q: 'Em um Estado, a alíquota de ICMS prevista em lei para certo produto é de 20%. Aplicada só a regra de redução da transição, a alíquota desse produto em 2031 será de:',
      alt: ['6%;', '12%;', '14%;', '18%;', '20%.'], gab: 2, com: 'Em 2031, aplica-se <b>7/10</b> da alíquota.', ex: ['Essa é a parte retirada.', 'Esse é o valor de 2032.', '', 'Esse é o valor de 2029.', 'Já haverá redução.'] },
    { id: 'hk-fcc01', b: 'FCC', tipo: 'ME', s: 'mud', d: 2, k: 'hk-c1', l: ['h156'], pg: 'c-ccc', q: 'O imposto sobre bens e serviços é de competência',
      alt: ['exclusiva da União.', 'compartilhada entre Estados, Distrito Federal e Municípios.', 'exclusiva dos Estados.', 'do Mercosul.', 'do Senado Federal.'], gab: 1, com: 'Quem tem a <b>CBS</b> é a União.', ex: ['Ela tem a CBS.', '', 'O DF e os Municípios também a têm.', 'O imposto é brasileiro.', 'Ele não institui tributo.'] },
    { id: 'hk-fcc02', b: 'FCC', tipo: 'ME', s: 'mud', d: 1, k: 'hk-c2', l: ['h128'], pg: 'cccc-', q: 'Serão extintos a partir de 2033 os impostos conhecidos como',
      alt: ['IPTU e ITBI.', 'IPVA e ITCMD.', 'IR e ITR.', 'II e IE.', 'ICMS e ISS.'], gab: 4, com: 'Eles dão lugar ao <b>IBS</b>.', ex: ['Eles continuam.', 'Eles continuam.', 'Eles continuam.', 'Eles continuam.', ''] },
    { id: 'hk-fcc03', b: 'FCC', tipo: 'ME', s: 'fun', d: 2, k: 'hk-c7', l: ['h156'], pg: 'cc-cc', q: 'A alíquota própria do IBS é fixada',
      alt: ['pelo Comitê Gestor, por portaria.', 'pela União, por decreto.', 'por cada ente federativo, em lei específica.', 'por contrato entre as partes.', 'pelo contribuinte.'], gab: 2, com: 'A <b>legislação</b> do imposto é única, mas a alíquota, não.', ex: ['Ele não fixa essa alíquota.', 'O imposto não é da União.', '', 'A lei define a alíquota.', 'A lei define a alíquota.'] },
    { id: 'hk-fcc04', b: 'FCC', tipo: 'ME', s: 'com', d: 2, k: 'hk-c8', l: ['h156b'], pg: '-cccc', q: 'É competência do Comitê Gestor do IBS',
      alt: ['arrecadar o imposto.', 'criar novos impostos.', 'julgar crimes tributários.', 'administrar o imposto de renda.', 'aprovar o orçamento da União.'], gab: 0, com: 'Ele também <b>distribui</b> o valor entre os entes.', ex: ['', 'Isso depende da Constituição e de lei.', 'Isso cabe ao Judiciário.', 'Isso cabe à União.', 'Isso cabe ao Congresso.'] },
    { id: 'hk-fcc05', b: 'FCC', tipo: 'ME', s: 'red', d: 2, k: 'hk-c11', l: ['h125'], pg: 'ccc-c', q: 'As alíquotas do IBS e da CBS são reduzidas em 60% para operações com',
      alt: ['joias.', 'bebidas alcoólicas.', 'serviços de advogado.', 'serviços de saúde.', 'produtos da cesta básica nacional.'], gab: 3, com: 'A lista inclui <b>educação</b> e medicamentos.', ex: ['Elas não têm essa redução.', 'Elas podem até pagar o Seletivo.', 'A redução é de 30%.', '', 'A redução é total.'] },
    { id: 'hk-fcc06', b: 'FCC', tipo: 'ME', s: 'red', d: 2, k: 'hk-c12', l: ['h112'], pg: 'c-ccc', q: 'A devolução do IBS e da CBS destina-se a pessoas físicas',
      alt: ['com mais de um imóvel.', 'integrantes de famílias de baixa renda.', 'sócias de empresas.', 'residentes no exterior.', 'com curso superior.'], gab: 1, com: 'O limite é de <b>meio salário mínimo</b> por pessoa da família.', ex: ['Não é esse o critério.', '', 'Não é esse o critério.', 'É preciso residir no país.', 'Não é esse o critério.'] },
    { id: 'hk-fcc07', b: 'FCC', tipo: 'ME', s: 'cal', d: 2, k: 'hk-c15', l: ['h126'], pg: 'cccc-', q: 'Com a cobrança plena da CBS, em 2027, extinguem-se',
      alt: ['as taxas municipais.', 'o ICMS e o ISS.', 'o IPVA e o IPTU.', 'o imposto de renda e a CSLL.', 'a contribuição para o PIS e a Cofins.'], gab: 4, com: 'É uma troca entre tributos <b>federais</b>.', ex: ['Elas continuam.', 'Eles acabam em 2033.', 'Eles continuam.', 'Eles não são sobre o consumo.', ''] },
    { id: 'hk-fcc08', b: 'FCC', tipo: 'ME', s: 'mud', d: 2, k: 'hk-c4', l: ['h156'], pg: 'cc-cc', q: 'O IBS incide também sobre',
      alt: ['a exportação de serviços.', 'os salários dos empregados.', 'a importação de bens e serviços.', 'a herança.', 'a exportação de bens.'], gab: 2, com: 'Vale até para quem <b>não</b> é contribuinte habitual.', ex: ['Ela não é tributada.', 'Eles não são o alvo do imposto.', '', 'Ela paga ITCMD.', 'Ela não é tributada.'] }
  ]
});
})();
