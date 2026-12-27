/* Central de Estudos — Direito Tributário › Impostos dos Estados. Conteúdo autoral; ids FIXOS. */
(() => {
const F = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm';
const K = 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp87.htm';
const D = 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp227.htm';
const T = 'https://portal.stf.jus.br/jurisprudenciaRepercussao/tema.asp?num=201';
const V = 'https://portal.stf.jus.br/jurisprudencia/sumariosumulas.asp?base=26&sumula=1184';
const N = 'https://noticias.stf.jus.br/postsnoticias/stf-confirma-nao-incidencia-de-icms-no-deslocamento-de-mercadorias-entre-estabelecimentos-do-mesmo-contribuinte/';
const J = 'https://processo.stj.jus.br/SCON/sumstj/toc.jsp?tipo=(SUMULA+OU+SU)&l=680&ordenacao=@NUM';
centralAdd({
  id: 'trib-estados', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, arts. 150, § 7º, e 155, LC 87/1996 e LC 227/2026, conferidas no Planalto; Súmula Vinculante 48 e Súmula 585 do STJ, conferidas nos portais; ADC 49 e Tema 201 do STF, em resumo nosso; exemplos e questões próprios',
  resumo: [
    { t: '📦 ICMS: onde incide', ini: 'é o imposto da mercadoria que muda de dono, e de dois serviços.', h: `
      <p><b>Incide sobre:</b></p>
      <ul><li><b>circulação</b> de mercadorias;</li><li>transporte <b>entre Municípios</b> ou entre Estados;</li><li><b>comunicação</b> paga;</li><li><b>importação</b>, mesmo por quem não é comerciante.</li></ul>
      <p><b>Não incide sobre:</b></p>
      <ul><li><b>exportação</b>. O crédito das compras é mantido;</li><li>rádio e TV <b>abertos</b>;</li><li>envio entre lojas do <b>mesmo dono</b>, pois não há venda.</li></ul>
      <p><b>Transporte dentro da mesma cidade</b> é serviço do <b>ISS</b>, municipal.</p>` },
    { t: '🔢 ICMS: crédito e alíquota', ini: 'desconta-se o que já foi cobrado antes. As alíquotas têm limites do Senado.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ponto</th><th>Regra</th></tr></thead><tbody>
      <tr><td><b>Seletivi&shy;dade</b></td><td><b>Poderá</b> ser. No IPI, deve</td></tr>
      <tr><td><b>Isenção</b> no meio</td><td>Em regra, <b>não gera</b> crédito e <b>anula</b> o anterior</td></tr>
      <tr><td><b>Alíquota</b> entre Estados</td><td>Resolução do <b>Senado</b></td></tr></tbody></table></div>
      <p><b>Venda a consumidor final de outro Estado:</b> aplica-se a alíquota interestadual. A <b>diferença</b> até a alíquota interna fica com o Estado de <b>destino</b>.</p>
      <p><b>Quem recolhe a diferença?</b></p>
      <ul><li>Comprador é contribuinte: <b>o comprador</b>.</li><li>Comprador não é contribuinte: <b>o vendedor</b>.</li></ul>
      <p><b>Exemplo:</b> interna 18%, interestadual 12%, preço R$ 1.000. O destino recebe 6%, ou <b>R$ 60</b>.</p>` },
    { t: '⏩ Substituição tributária', ini: 'um só recolhe o imposto no lugar dos outros.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tipo</th><th>De qual venda</th></tr></thead><tbody>
      <tr><td><b>Para trás</b></td><td>Das que <b>já</b> ocorreram</td></tr>
      <tr><td><b>Para a frente</b></td><td>Das que <b>ainda vão</b> ocorrer</td></tr></tbody></table></div>
      <p><b>Para a frente</b>, a fábrica paga o seu ICMS e o das vendas seguintes. A base é <b>presumida</b>.</p>
      <p><b>Exemplo:</b> a fábrica de bebidas recolhe também o imposto que seria do bar.</p>
      <p><b>Há direito a devolução</b> se:</p>
      <ul><li>a venda futura <b>não ocorreu</b>;</li><li>ela ocorreu por preço <b>menor</b> que o presumido. É a posição do STF.</li></ul>` },
    { t: '🚗 IPVA', ini: 'desde 2023, alcança também o que anda na água e no ar.', h: `
      <p><b>Alíquota mínima:</b> fixada pelo <b>Senado</b>.</p>
      <p><b>Pode variar</b> conforme tipo, <b>valor</b>, utilização e <b>impacto ambiental</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Paga</th><th>Não paga</th></tr></thead><tbody>
      <tr><td><b>Jatinho</b> particular</td><td>Avião <b>agrícola</b> ou de empresa aérea</td></tr>
      <tr><td><b>Lancha</b> de passeio</td><td>Barco de <b>pesca</b></td></tr>
      <tr><td>Carro novo</td><td>Carro com <b>20 anos</b> ou mais</td></tr>
      <tr><td>Ônibus, de qualquer idade</td><td><b>Trator</b></td></tr></tbody></table></div>
      <p><b>Vendeu o carro?</b> O antigo dono não responde pelo IPVA de período <b>posterior</b> à venda (Súmula 585 do STJ).</p>` },
    { t: '🎁 ITCMD', ini: 'recai sobre o que se recebe de graça: herança e doação.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Bem</th><th>Qual Estado cobra</th></tr></thead><tbody>
      <tr><td><b>Imóvel</b></td><td>Onde ele <b>fica</b></td></tr>
      <tr><td><b>Móvel</b>, na herança</td><td>Domicílio do <b>falecido</b></td></tr>
      <tr><td><b>Móvel</b>, na doação</td><td>Domicílio do <b>doador</b></td></tr></tbody></table></div>
      <p><b>É progressivo</b>, por obrigação. A alíquota <b>máxima</b> vem do Senado.</p>
      <p><b>A LC 227/2026 trouxe regras gerais:</b></p>
      <ul><li>base: <b>valor de mercado</b>;</li><li>paga quem <b>recebe</b>: o sucessor ou o donatário;</li><li>na herança, vale a alíquota da data da <b>morte</b>;</li><li>quem <b>renuncia</b> à herança a favor de todos, sem ter aceitado, não gera imposto.</li></ul>` }
  ],
  bizus: ['Mudou de dono, ICMS; só mudou de galpão, não.', 'Comprador contribuinte paga a diferença; se não é, paga o vendedor.', 'Vendeu por menos que o presumido? Peça de volta.', 'IPVA tem piso do Senado; ITCMD tem teto.', 'Imóvel, onde está; móvel, onde morava quem deu.'],
  jogos: [
    { id: 'hf-j1', tipo: 'liga', t: 'Há ICMS?', op: ['Há', 'Não há'], itens: [
      { q: 'Pessoa física importa um carro', r: 0, e: 'Não precisa ser comerciante.' }, { q: 'Loja envia estoque à sua filial', r: 1, e: 'O dono é o mesmo.' }] },
    { id: 'hf-j2', tipo: 'liga', t: 'Quem recolhe a diferença de alíquota?', op: ['Comprador', 'Vendedor'], itens: [
      { q: 'Comprador é pessoa física não contribuinte', r: 1, e: 'Cabe ao remetente.' }, { q: 'Comprador é empresa contribuinte', r: 0, e: 'Cabe ao destinatário.' }] },
    { id: 'hf-j3', tipo: 'liga', t: 'Para trás ou para a frente?', op: ['Para trás', 'Para a frente'], itens: [
      { q: 'A fábrica recolhe pelas vendas futuras', r: 1, e: 'O fato ainda vai ocorrer.' }, { q: 'O laticínio recolhe pelo leite já vendido pelos produtores', r: 0, e: 'O fato já ocorreu.' }] },
    { id: 'hf-j4', tipo: 'liga', t: 'Paga IPVA?', op: ['Paga', 'Não paga'], itens: [
      { q: 'Lancha de passeio', r: 0, e: 'O imposto alcança os aquáticos.' }, { q: 'Trator agrícola', r: 1, e: 'Está nas exceções.' }] },
    { id: 'hf-j5', tipo: 'liga', t: 'Qual Estado cobra o ITCMD?', op: ['Onde está o bem', 'Domicílio do doador'], itens: [
      { q: 'Doação de dinheiro', r: 1, e: 'É bem móvel.' }, { q: 'Doação de uma casa', r: 0, e: 'É bem imóvel.' }] }
  ],
  fonte: {
    f155: { r: 'CF, art. 155, caput e § 2º, IX, a, e X, a e d', u: F, t: 'Compete aos <b>Estados e ao Distrito Federal</b> instituir impostos sobre: I - transmissão <b>causa mortis e doação</b>, de quaisquer bens ou direitos; II - operações relativas à <b>circulação de mercadorias</b> e sobre prestações de serviços de transporte <b>interestadual e intermunicipal</b> e de <b>comunicação</b> […]; III - propriedade de <b>veículos automotores</b>. […] IX - incidirá também: a) sobre a entrada de bem ou mercadoria <b>importados</b> do exterior por pessoa física ou jurídica, <b>ainda que não seja contribuinte habitual</b> […]; X - não incidirá: a) sobre operações que destinem mercadorias para o <b>exterior</b> […], assegurada a <b>manutenção</b> e o aproveitamento do montante do imposto cobrado nas operações e prestações anteriores; […] d) nas prestações de serviço de comunicação nas modalidades de radiodifusão sonora e de sons e imagens de <b>recepção livre e gratuita</b>;' },
    f49: { r: 'STF, ADC 49, e LC 87/1996, art. 12, I', u: N, t: 'Em resumo nosso: o STF decidiu que <b>não há ICMS</b> no envio de mercadoria entre estabelecimentos do <b>mesmo titular</b>, porque o bem não muda de dono. A LC 87/1996 foi ajustada e hoje fala só em <b>saída de mercadoria de estabelecimento de contribuinte</b>.' },
    f48: { r: 'Súmula Vinculante 48', u: V, t: 'Na entrada de mercadoria <b>importada</b> do exterior, é legítima a cobrança do ICMS por ocasião do <b>desembaraço aduaneiro</b>.' },
    f1552: { r: 'CF, art. 155, § 2º, I a IV', u: F, t: 'I - será <b>não-cumulativo</b> […]; II - a <b>isenção ou não-incidência</b>, salvo determinação em contrário da legislação: a) <b>não implicará crédito</b> para compensação com o montante devido nas operações ou prestações seguintes; b) acarretará a <b>anulação</b> do crédito relativo às operações anteriores; III - <b>poderá ser seletivo</b>, em função da essencialidade das mercadorias e dos serviços; IV - resolução do <b>Senado Federal</b> […] estabelecerá as alíquotas aplicáveis às operações e prestações, <b>interestaduais</b> e de exportação;' },
    f1557: { r: 'CF, art. 155, § 2º, VII e VIII', u: F, t: 'VII - nas operações e prestações que destinem bens e serviços a <b>consumidor final, contribuinte ou não</b> do imposto, localizado em <b>outro Estado</b>, adotar-se-á a alíquota <b>interestadual</b> e caberá ao Estado de localização do <b>destinatário</b> o imposto correspondente à <b>diferença</b> […]; VIII - a responsabilidade pelo recolhimento […] será atribuída: a) ao <b>destinatário</b>, quando este for <b>contribuinte</b> do imposto; b) ao <b>remetente</b>, quando o destinatário <b>não for</b> contribuinte do imposto;' },
    f150: { r: 'CF, art. 150, § 7º', u: F, t: 'A lei poderá atribuir a sujeito passivo de obrigação tributária a condição de <b>responsável</b> pelo pagamento de imposto ou contribuição, cujo fato gerador deva ocorrer <b>posteriormente</b>, assegurada a <b>imediata e preferencial restituição</b> da quantia paga, caso <b>não se realize</b> o fato gerador presumido.' },
    f201: { r: 'STF, Tema 201', u: T, t: 'Em resumo nosso: é devida a <b>restituição</b> da diferença do ICMS pago a mais na substituição tributária <b>para a frente</b>, quando a base de cálculo <b>efetiva</b> é <b>menor</b> que a presumida.' },
    f6: { r: 'LC 87/1996, art. 6º, § 1º', u: K, t: 'A responsabilidade poderá ser atribuída em relação ao imposto incidente sobre uma ou mais operações ou prestações, sejam <b>antecedentes, concomitantes ou subseqüentes</b> […].' },
    f1556: { r: 'CF, art. 155, § 6º', u: F, t: 'O imposto previsto no inciso III: I - terá alíquotas <b>mínimas</b> fixadas pelo <b>Senado Federal</b>; II - poderá ter alíquotas diferenciadas em função do <b>tipo, do valor, da utilização e do impacto ambiental</b>; III - incidirá sobre a propriedade de veículos automotores <b>terrestres, aquáticos e aéreos</b>, excetuados: a) aeronaves <b>agrícolas</b> e de operador certificado para prestar serviços aéreos a terceiros; b) embarcações de pessoa jurídica que detenha outorga para prestar serviços de transporte aquaviário ou de pessoa física ou jurídica que pratique <b>pesca</b> […]; d) <b>tratores</b> e máquinas agrícolas. e) veículos terrestres de passageiros, caminhonetes e mistos com <b>20 (vinte) anos ou mais</b> de fabricação, excetuados os micro-ônibus, ônibus, reboques e semirreboques.' },
    f585: { r: 'STJ, Súmula 585', u: J, t: 'A responsabilidade solidária do <b>ex-proprietário</b>, prevista no artigo 134 do Código de Trânsito Brasileiro - CTB, <b>não abrange o IPVA</b> incidente sobre o veículo automotor, no que se refere ao período <b>posterior à sua alienação</b>.' },
    f1551: { r: 'CF, art. 155, § 1º, I, II, IV e VI', u: F, t: 'I - relativamente a bens <b>imóveis</b> e respectivos direitos, compete ao Estado da <b>situação do bem</b>, ou ao Distrito Federal; II - relativamente a bens <b>móveis</b>, títulos e créditos, compete ao Estado onde era <b>domiciliado o de cujus</b>, ou tiver domicílio o <b>doador</b>, ou ao Distrito Federal; […] IV - terá suas alíquotas <b>máximas</b> fixadas pelo <b>Senado Federal</b>; […] VI - <b>será progressivo</b> em razão do valor do quinhão, do legado ou da doação;' },
    f227: { r: 'LC 227/2026, arts. 150, I, 152, 156, § 1º, I, e 157', u: D, t: 'Artigo 150. O ITCMD <b>não incide</b>: I - sobre a <b>renúncia</b> à herança ou ao legado, desde que: a) seja feita sem ressalva ou condição, <b>em benefício do monte</b>; e b) não tenha o renunciante praticado qualquer ato que demonstre <b>aceitação</b> […]. Artigo 152. A base de cálculo do ITCMD é o <b>valor de mercado</b> do bem ou do direito transmitido. […] Artigo 156, § 1º A alíquota do imposto, relativamente à transmissão: I - causa mortis, é a vigente no momento da <b>abertura da sucessão</b>; […] Artigo 157. São contribuintes do ITCMD: I - na transmissão causa mortis, o <b>sucessor</b>; e II - na transmissão por doação, o <b>donatário</b>.' }
  },
  lei: [['f155', 'f49', 'f48'], ['f1552', 'f1557'], ['f6', 'f150', 'f201'], ['f1556', 'f585'], ['f1551', 'f227']],
  subs: [['icm', 'ICMS: onde incide'], ['alq', 'ICMS: crédito e alíquota'], ['stt', 'Substituição tributária'], ['ipv', 'IPVA'], ['itc', 'ITCMD']],
  tec: [],
  cards: [
    { id: 'hf-c1', f: 'Que transporte paga ICMS?', v: 'Entre <b>Municípios</b> ou entre <b>Estados</b><br>Dentro da cidade: ISS' },
    { id: 'hf-c2', f: 'Envio entre lojas do mesmo dono?', v: '<b>Sem</b> ICMS' },
    { id: 'hf-c3', f: 'Quem não é comerciante paga ICMS na importação?', v: '<b>Paga</b>' },
    { id: 'hf-c4', f: 'ICMS na exportação?', v: '<b>Não incide</b><br>O crédito é mantido' },
    { id: 'hf-c5', f: 'Seletividade: ICMS × IPI?', v: '• ICMS: <b>poderá</b><br>• IPI: <b>será</b>' },
    { id: 'hf-c6', f: 'Isenção de ICMS no meio da cadeia?', v: 'Em regra, <b>sem</b> crédito e <b>anula</b> o anterior' },
    { id: 'hf-c7', f: 'Quem fixa a alíquota entre Estados?', v: 'Resolução do <b>Senado</b>' },
    { id: 'hf-c8', f: 'Diferença de alíquota: qual Estado fica com ela?', v: 'O de <b>destino</b>' },
    { id: 'hf-c9', f: 'Quem recolhe a diferença de alíquota?', v: '• Comprador contribuinte: <b>ele</b><br>• Não contribuinte: o <b>vendedor</b>' },
    { id: 'hf-c10', f: 'Substituição para a frente?', v: 'Recolhe-se o imposto de vendas <b>futuras</b>' },
    { id: 'hf-c11', f: 'Quando se devolve o ICMS da substituição?', v: 'Venda <b>não ocorreu</b> ou saiu por <b>menos</b>' },
    { id: 'hf-c12', f: 'IPVA alcança barco e avião?', v: '<b>Sim</b>, com exceções<br>(agrícola, empresa aérea, pesca)' },
    { id: 'hf-c13', f: 'IPVA de carro com 20 anos ou mais?', v: '<b>Não paga</b><br>Ônibus não entra nessa regra' },
    { id: 'hf-c14', f: 'Papel do Senado: IPVA × ITCMD?', v: '• IPVA: alíquota <b>mínima</b><br>• ITCMD: <b>máxima</b>' },
    { id: 'hf-c15', f: 'ITCMD de imóvel e de móvel: qual Estado?', v: '• Imóvel: onde <b>está</b><br>• Móvel: domicílio do <b>falecido</b> ou doador' },
    { id: 'hf-c16', f: 'Quem paga o ITCMD e por qual alíquota?', v: 'Quem <b>recebe</b><br>Na herança: alíquota da data da <b>morte</b>' },
    { id: 'hf-c17', f: 'Vendeu o carro. E o IPVA posterior?', v: 'O antigo dono <b>não</b> responde' }
  ],
  questoes: [
    { id: 'hf-ce01', b: 'Cebraspe', tipo: 'CE', s: 'icm', d: 3, k: 'hf-c2', l: ['f49'], pg: 'x', q: 'Segundo o STF, incide ICMS no envio de mercadoria entre estabelecimentos do mesmo titular.', gab: 'E', x: ['incide', 'não incide'], com: '<b>O correto seria:</b> o bem <b>não muda de dono</b>.' },
    { id: 'hf-ce02', b: 'Cebraspe', tipo: 'CE', s: 'icm', d: 3, k: 'hf-c4', l: ['f155'], q: 'Na exportação de mercadorias, o contribuinte mantém o crédito do ICMS cobrado nas operações anteriores.', gab: 'C', com: 'Assim, o produto sai do país <b>sem</b> esse peso.' },
    { id: 'hf-ce03', b: 'Cebraspe', tipo: 'CE', s: 'alq', d: 3, k: 'hf-c5', l: ['f1552'], pg: 'i', q: 'A Constituição determina que o ICMS seja, obrigatoriamente, seletivo em função da essencialidade.', gab: 'E', x: ['ICMS', 'IPI'], com: '<b>O correto seria:</b> para o ICMS, o texto diz só que <b>poderá</b> ser seletivo.' },
    { id: 'hf-ce04', b: 'Cebraspe', tipo: 'CE', s: 'alq', d: 3, k: 'hf-c6', l: ['f1552'], q: 'Salvo regra diferente na legislação, a isenção do ICMS acarreta a anulação do crédito das operações anteriores.', gab: 'C', com: 'Ela também <b>não gera</b> crédito para a frente.' },
    { id: 'hf-ce05', b: 'Cebraspe', tipo: 'CE', s: 'stt', d: 3, k: 'hf-c10', l: ['f150'], q: 'A lei pode atribuir a uma empresa o dever de pagar imposto cujo fato gerador ainda vai ocorrer.', gab: 'C', com: 'É a substituição <b>para a frente</b>.' },
    { id: 'hf-ce06', b: 'Cebraspe', tipo: 'CE', s: 'stt', d: 3, k: 'hf-c11', l: ['f201'], pg: 'x', q: 'Na substituição tributária para a frente, não há direito a restituição quando a venda ocorre por valor menor que o presumido.', gab: 'E', x: ['não há', 'há'], com: '<b>O correto seria:</b> o STF garante a devolução da <b>diferença</b>.' },
    { id: 'hf-ce07', b: 'Cebraspe', tipo: 'CE', s: 'ipv', d: 3, k: 'hf-c12', l: ['f1556'], pg: 'x', q: 'O IPVA não alcança a lancha usada pelo dono para passeio.', gab: 'E', x: ['não alcança', 'alcança'], com: '<b>O correto seria:</b> hoje ele inclui veículos <b>aquáticos</b> e aéreos, com exceções.' },
    { id: 'hf-ce08', b: 'Cebraspe', tipo: 'CE', s: 'itc', d: 3, k: 'hf-c14', l: ['f1551'], pg: 't', q: 'Cabe ao Senado Federal fixar as alíquotas mínimas do ITCMD.', gab: 'E', x: ['mínimas', 'máximas'], com: '<b>O correto seria:</b> as mínimas são as do <b>IPVA</b>.' },
    { id: 'hf-ce09', b: 'Cebraspe', tipo: 'CE', s: 'itc', d: 3, k: 'hf-c16', l: ['f227'], q: 'Na herança, aplica-se a alíquota do ITCMD vigente no momento da abertura da sucessão.', gab: 'C', com: 'A sucessão se abre com a <b>morte</b>.' },
    { id: 'hf-fgv01', b: 'FGV', tipo: 'ME', s: 'alq', d: 3, k: 'hf-c9', l: ['f1557'], pg: 'c-ccc', q: 'Uma loja do Paraná vendeu, pela internet, uma televisão a uma pessoa física da Bahia, que não é contribuinte do ICMS. A diferença entre a alíquota interna da Bahia e a interestadual deve ser recolhida:',
      alt: ['pela compradora, à Bahia;', 'pela loja, à Bahia;', 'pela loja, ao Paraná;', 'pela transportadora, à União;', 'por ninguém, pois ela não é contribuinte.'], gab: 1, com: 'O comprador <b>não é</b> contribuinte.', ex: ['Isso valeria se ela fosse contribuinte.', '', 'A diferença é do destino.', 'O imposto é estadual.', 'A diferença é devida mesmo assim.'] },
    { id: 'hf-fgv02', b: 'FGV', tipo: 'ME', s: 'alq', d: 3, k: 'hf-c8', l: ['f1557'], pg: 'c-ccc', q: 'Uma mercadoria de R$ 2.000 foi vendida a consumidor final de outro Estado. A alíquota interestadual é de 12%, e a interna do destino é de 17%. Aplicando a diferença entre as alíquotas ao preço, cabe ao Estado de destino:',
      alt: ['R$ 50;', 'R$ 100;', 'R$ 240;', 'R$ 340;', 'R$ 580.'], gab: 1, com: 'A conta é 17% menos 12%, sobre <b>R$ 2.000</b>.', ex: ['A diferença foi aplicada só à metade.', '', 'São os 12%, que ficam na origem.', 'São os 17% inteiros.', 'É a soma dos dois valores.'] },
    { id: 'hf-fgv03', b: 'FGV', tipo: 'ME', s: 'icm', d: 3, k: 'hf-c3', l: ['f155'], pg: 'cccc-', q: 'Bento, que não é comerciante, importou um carro para uso próprio. Pela Constituição, quanto ao ICMS, a importação:',
      alt: ['só paga imposto federal;', 'não é tributada, pois o carro é para uso próprio;', 'não é tributada, pois só empresas pagam ICMS;', 'só é tributada se ele revender o carro;', 'é tributada, ainda que ele não seja contribuinte habitual.'], gab: 4, com: 'A <b>finalidade</b> não importa.', ex: ['Há também o ICMS.', 'O uso próprio não afasta o imposto.', 'A pessoa física também paga.', 'A revenda não é exigida.', ''] },
    { id: 'hf-fgv04', b: 'FGV', tipo: 'ME', s: 'icm', d: 3, k: 'hf-c1', l: ['f155'], pg: 'cc-cc', q: 'Uma empresa leva passageiros de Campinas a Santos, dois Municípios do mesmo Estado. Outra leva passageiros só dentro de Campinas. Os impostos sobre esses serviços são, nessa ordem:',
      alt: ['ISS e ICMS;', 'ICMS e ICMS;', 'ICMS e ISS;', 'ISS e ISS;', 'IPVA e ISS.'], gab: 2, com: 'O que decide é <b>cruzar</b> o limite do Município.', ex: ['A ordem está trocada.', 'O segundo não sai da cidade.', '', 'O primeiro cruza Municípios.', 'O IPVA é sobre a propriedade do veículo.'] },
    { id: 'hf-fgv05', b: 'FGV', tipo: 'ME', s: 'itc', d: 3, k: 'hf-c15', l: ['f1551'], pg: '-cccc', q: 'Dora mora em Goiás e doou ao neto, que mora no Ceará, um apartamento situado em Pernambuco. O ITCMD cabe a:',
      alt: ['Pernambuco, onde está o imóvel;', 'Ceará, domicílio do neto;', 'Goiás e Ceará, meio a meio;', 'União, por envolver três Estados;', 'Goiás, domicílio da doadora.'], gab: 0, com: 'O bem é <b>imóvel</b>.', ex: ['', 'O domicílio de quem recebe não decide.', 'Não há essa divisão.', 'O imposto é estadual.', 'Isso valeria para bem móvel.'] },
    { id: 'hf-fgv06', b: 'FGV', tipo: 'ME', s: 'ipv', d: 3, k: 'hf-c17', l: ['f585'], pg: 'ccc-c', q: 'Em março, Igor vendeu e entregou o seu carro, mas não avisou o órgão de trânsito. No ano seguinte, o Fisco cobrou dele o novo IPVA, com base apenas na regra do Código de Trânsito sobre a falta de aviso. Segundo o STJ, a cobrança é:',
      alt: ['correta, pois a falta de aviso gera a dívida;', 'correta, mas só pela metade;', 'correta, pois o carro ainda está em nome dele;', 'incorreta, pois o período é posterior à venda;', 'incorreta, pois carro usado não paga IPVA.'], gab: 3, com: 'A regra do Código de Trânsito <b>não inclui</b> esse imposto.', ex: ['A regra trata de penalidades de trânsito.', 'Não existe essa divisão.', 'O imposto é sobre a propriedade, que passou.', '', 'Paga, em regra.'] },
    { id: 'hf-fgv07', b: 'FGV', tipo: 'ME', s: 'ipv', d: 3, k: 'hf-c13', l: ['f1556'], pg: 'c-ccc', q: 'Um carro de passeio, um ônibus e um reboque têm, todos, 25 anos de fabricação. Pela regra constitucional dos 20 anos, fica livre do IPVA:',
      alt: ['o ônibus, apenas;', 'o carro de passeio;', 'o reboque, apenas;', 'nenhum deles;', 'os três veículos.'], gab: 1, com: 'Ônibus e <b>reboques</b> foram deixados de fora do benefício.', ex: ['Ele é uma exceção à regra.', '', 'Ele é uma exceção à regra.', 'O carro é beneficiado.', 'Dois deles são exceções.'] },
    { id: 'hf-fcc01', b: 'FCC', tipo: 'ME', s: 'icm', d: 1, k: 'hf-c1', l: ['f155'], pg: 'cccc-', q: 'O ICMS incide sobre a prestação de serviços de',
      alt: ['hotelaria.', 'ensino.', 'saúde.', 'transporte dentro do Município.', 'transporte interestadual e intermunicipal.'], gab: 4, com: 'Esse serviço sai dos <b>limites</b> da cidade.', ex: ['É serviço do ISS.', 'É serviço do ISS.', 'É serviço do ISS.', 'É serviço do ISS.', ''] },
    { id: 'hf-fcc02', b: 'FCC', tipo: 'ME', s: 'alq', d: 2, k: 'hf-c7', l: ['f1552'], pg: 'cc-cc', q: 'As alíquotas do ICMS nas operações interestaduais são estabelecidas por',
      alt: ['decreto do presidente.', 'lei municipal.', 'resolução do Senado Federal.', 'portaria da Receita Federal.', 'acordo entre empresas.'], gab: 2, com: 'A resolução passa pela <b>maioria absoluta</b> dos senadores.', ex: ['Ele só pode propor a resolução.', 'O imposto é estadual.', '', 'O imposto não é federal.', 'Alíquota não se fixa por contrato.'] },
    { id: 'hf-fcc03', b: 'FCC', tipo: 'ME', s: 'ipv', d: 2, k: 'hf-c12', l: ['f1556'], pg: '-cccc', q: 'O IPVA não incide sobre a propriedade de',
      alt: ['tratores e máquinas agrícolas.', 'helicópteros particulares.', 'automóveis novos.', 'lanchas de passeio.', 'motocicletas.'], gab: 0, com: 'É uma das <b>exceções</b> do texto constitucional.', ex: ['', 'Os aéreos são alcançados.', 'Eles são alcançados.', 'Os aquáticos são alcançados.', 'Elas são veículos terrestres.'] },
    { id: 'hf-fcc04', b: 'FCC', tipo: 'ME', s: 'itc', d: 2, k: 'hf-c15', l: ['f1551'], pg: 'ccc-c', q: 'O ITCMD sobre a herança de bens móveis compete ao Estado',
      alt: ['em que mora o herdeiro.', 'em que o bem foi comprado.', 'escolhido pela família.', 'em que o falecido era domiciliado.', 'de maior alíquota.'], gab: 3, com: 'Para <b>imóveis</b>, a regra é outra.', ex: ['O domicílio dele não decide, em regra.', 'Isso não importa.', 'A Constituição já define.', '', 'Não é esse o critério.'] },
    { id: 'hf-fcc05', b: 'FCC', tipo: 'ME', s: 'itc', d: 2, k: 'hf-c16', l: ['f227'], pg: 'c-ccc', q: 'São contribuintes do ITCMD, na transmissão por morte e na doação, respectivamente,',
      alt: ['o falecido e o doador.', 'o sucessor e o donatário.', 'o cartório e o doador.', 'o juiz e o donatário.', 'o sucessor e o doador.'], gab: 1, com: 'Paga quem <b>recebe</b> o bem.', ex: ['Eles transmitem o bem.', '', 'Nenhum deles recebe o bem.', 'O juiz não é contribuinte.', 'O segundo está errado.'] },
    { id: 'hf-fcc06', b: 'FCC', tipo: 'ME', s: 'stt', d: 2, k: 'hf-c10', l: ['f6'], pg: 'cccc-', q: 'Na substituição tributária para a frente, recolhe-se antecipadamente o imposto relativo a operações',
      alt: ['de exportação.', 'isentas.', 'já realizadas.', 'anuladas.', 'subsequentes.'], gab: 4, com: 'A base de cálculo é <b>presumida</b>.', ex: ['O ICMS não incide sobre elas.', 'Não haveria imposto a antecipar.', 'Essa é a substituição para trás.', 'Elas não geram o imposto.', ''] },
    { id: 'hf-fcc07', b: 'FCC', tipo: 'ME', s: 'ipv', d: 2, k: 'hf-c14', l: ['f1556'], pg: 'cc-cc', q: 'As alíquotas mínimas do IPVA são fixadas',
      alt: ['por cada Município.', 'pelo Detran.', 'pelo Senado Federal.', 'pela Câmara dos Deputados.', 'pelo fabricante do veículo.'], gab: 2, com: 'O objetivo é evitar a <b>guerra fiscal</b>.', ex: ['O imposto é estadual.', 'Ele não fixa alíquota.', '', 'O texto indica o Senado.', 'Ele não fixa alíquota.'] },
    { id: 'hf-fcc08', b: 'FCC', tipo: 'ME', s: 'stt', d: 2, k: 'hf-c11', l: ['f150'], pg: '-cccc', q: 'Se o fato gerador presumido não se realizar, a quantia paga por substituição será',
      alt: ['restituída de forma imediata e preferencial.', 'convertida em multa.', 'perdida pelo contribuinte.', 'cobrada novamente.', 'doada ao Município.'], gab: 0, com: 'A Constituição <b>garante</b> a devolução.', ex: ['', 'Não há infração.', 'É o contrário.', 'Nada mais é devido.', 'Não há essa regra.'] }
  ]
});
})();
