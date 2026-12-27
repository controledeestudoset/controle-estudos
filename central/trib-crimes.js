/* Central de Estudos — Direito Tributário › Crimes tributários. Conteúdo autoral; ids FIXOS. */
(() => {
const L = 'https://www.planalto.gov.br/ccivil_03/leis/l8137.htm';
const D = 'https://www.planalto.gov.br/ccivil_03/leis/l9430.htm';
const E = 'https://www.planalto.gov.br/ccivil_03/leis/2003/l10.684.htm';
const P = 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm';
const K = 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp225.htm';
const V = 'https://portal.stf.jus.br/jurisprudencia/sumariosumulas.asp?base=26&sumula=1184';
const N = 'https://portal.stf.jus.br/noticias/verNoticiaDetalhe.asp?idConteudo=433114&ori=1';
centralAdd({
  id: 'trib-crimes', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Lei 8.137/1990, Lei 9.430/1996, art. 83, Lei 10.684/2003, art. 9º, LC 225/2026 e Código Penal, conferidos no Planalto; Súmula Vinculante 24, conferida no portal do STF; julgamento do STF sobre ICMS declarado, em resumo nosso; exemplos e questões próprios',
  resumo: [
    { t: '💥 Crimes com resultado', ini: 'o artigo 1º pune quem engana o Fisco e, com isso, paga menos.', h: `
      <p><b>Dois elementos juntos:</b> a <b>fraude</b> e o tributo <b>reduzido</b> ou suprimido.</p>
      <p><b>As condutas:</b></p>
      <ul><li>omitir ou mentir ao Fisco;</li><li>fraudar <b>livro</b> ou documento fiscal;</li><li><b>falsificar</b> nota;</li><li>usar documento falso;</li><li><b>negar</b> nota obrigatória.</li></ul>
      <p><b>Pena:</b> reclusão de <b>2 a 5 anos</b> e multa.</p>
      <p><b>Só dever não é crime.</b> Quem declara tudo certo e não paga, em regra, é apenas <b>devedor</b>.</p>
      <p><b>Súmula Vinculante 24:</b> nas quatro primeiras condutas, não há crime <b>antes do lançamento definitivo</b>.</p>` },
    { t: '📝 Crimes do artigo 2º', ini: 'aqui, a pena é menor, e nem sempre é preciso ter havido prejuízo.', h: `
      <p><b>Os mais cobrados:</b></p>
      <ul><li><b>mentir</b> ou usar outra fraude <b>para</b> não pagar;</li><li><b>não repassar</b> tributo descontado ou cobrado de outra pessoa;</li><li>usar <b>programa</b> que gera contabilidade paralela.</li></ul>
      <p><b>Pena:</b> <b>detenção</b> de 6 meses a 2 anos e multa.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Artigo 1º</th><th>Artigo 2º, I</th></tr></thead><tbody>
      <tr><td>Exige o tributo <b>reduzido</b></td><td>Basta a fraude <b>com esse fim</b></td></tr></tbody></table></div>
      <p><b>ICMS declarado e não pago:</b> para o STF, é crime se houver <b>repetição constante</b> e <b>intenção</b> de ficar com o dinheiro. Um atraso isolado não basta.</p>` },
    { t: '👮 Crimes do servidor', ini: 'o artigo 3º pune o funcionário que trai a função.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Conduta</th><th>Pena</th></tr></thead><tbody>
      <tr><td><b>Sumir</b> com livro ou processo, com pagamento indevido ou inexato</td><td><b>3 a 8</b> anos</td></tr>
      <tr><td>Pedir ou aceitar <b>vantagem</b> para não cobrar</td><td><b>3 a 8</b> anos</td></tr>
      <tr><td><b>Defender</b> interesse privado no Fisco, usando o cargo</td><td><b>1 a 4</b> anos</td></tr></tbody></table></div>
      <p><b>Todas</b> são de reclusão e multa.</p>
      <p><b>Só o pedido já basta.</b> Não é preciso receber a vantagem.</p>
      <p><b>Parece corrupção, mas é outro crime:</b> se o objetivo é deixar de <b>lançar ou cobrar</b> tributo, vale esta lei, que é especial.</p>` },
    { t: '💳 Pagar ou parcelar', ini: 'o acerto com o Fisco muda o destino do processo penal.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Atitude</th><th>Efeito</th></tr></thead><tbody>
      <tr><td><b>Parcelar</b></td><td><b>Suspende</b> a punição e a prescri&shy;ção criminal</td></tr>
      <tr><td><b>Pagar tudo</b></td><td><b>Extingue</b> a punibi&shy;lidade</td></tr></tbody></table></div>
      <p><b>O parcelamento</b> deve ser pedido <b>antes</b> de o juiz receber a denúncia.</p>
      <p><b>Vale para</b> os artigos 1º e 2º e os crimes contra a Previdência. <b>Não vale</b> para os crimes do servidor.</p>
      <p><b>Mudou em 2026 (LC 225):</b> o <b>devedor contumaz</b>, assim declarado em decisão definitiva e inscrito no Cadin, <b>perdeu</b> esses benefícios.</p>
      <p><b>Contumaz</b> é quem deixa de pagar de forma <b>substancial, reiterada e injustificada</b>.</p>` },
    { t: '📨 Aviso ao Ministério Público', ini: 'o Fisco não denuncia. Ele envia os fatos a quem pode denunciar.', h: `
      <p><b>Quando enviar:</b> depois da <b>decisão final</b> no processo administrativo. Se houve parcelamento, só depois da <b>exclusão</b> dele.</p>
      <p><b>A ação penal é pública.</b> Qualquer pessoa pode levar informações, por escrito, ao Ministério Público.</p>
      <p><b>Quem ajudou também responde</b>, na medida da sua culpa, mesmo por meio de empresa.</p>
      <p><b>Crimes parecidos, no Código Penal:</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Crime</th><th>Conduta</th></tr></thead><tbody>
      <tr><td>Apropriação previden&shy;ciária</td><td><b>Descontou</b> e não repassou</td></tr>
      <tr><td>Sonegação previden&shy;ciária</td><td><b>Omitiu</b> para reduzir a contribui&shy;ção</td></tr>
      <tr><td>Descaminho</td><td>Iludiu imposto de <b>importação ou exporta&shy;ção</b></td></tr></tbody></table></div>` }
  ],
  bizus: ['Artigo 1º: fraude mais tributo menor.', 'Descontou e não repassou: artigo 2º.', 'Fiscal que pede para não lançar: 3 a 8 anos.', 'Parcelou, suspende; quitou, extingue; contumaz, nada.', 'Primeiro o fim do processo, depois o Ministério Público.'],
  jogos: [
    { id: 'hw-j1', tipo: 'liga', t: 'É crime do artigo 1º?', op: ['É', 'Não é'], itens: [
      { q: 'Falsificar nota e reduzir o imposto', r: 0, e: 'Há fraude e redução.' }, { q: 'Declarar tudo e atrasar uma vez o pagamento', r: 1, e: 'É só uma dívida.' }] },
    { id: 'hw-j2', tipo: 'liga', t: 'Qual é a pena?', op: ['2 a 5 anos', '6 meses a 2 anos'], itens: [
      { q: 'Não repassar tributo descontado de terceiro', r: 1, e: 'É o artigo 2º.' }, { q: 'Suprimir tributo com nota falsa', r: 0, e: 'É o artigo 1º.' }] },
    { id: 'hw-j3', tipo: 'liga', t: 'Qual é a pena do servidor?', op: ['1 a 4 anos', '3 a 8 anos'], itens: [
      { q: 'Pedir dinheiro para não lançar tributo', r: 1, e: 'É o artigo 3º, II.' }, { q: 'Defender interesse privado no Fisco', r: 0, e: 'É o artigo 3º, III.' }] },
    { id: 'hw-j4', tipo: 'liga', t: 'Qual é o efeito?', op: ['Suspende', 'Extingue'], itens: [
      { q: 'Pagamento de toda a dívida', r: 1, e: 'Acaba a punibilidade.' }, { q: 'Parcelamento em dia', r: 0, e: 'A punição fica parada.' }] },
    { id: 'hw-j5', tipo: 'liga', t: 'Qual é o crime do Código Penal?', op: ['Apropriação', 'Sonegação', 'Descaminho'], itens: [
      { q: 'Descontou o INSS do empregado e não repassou', r: 0, e: 'Ficou com o valor alheio.' }, { q: 'Omitiu empregado da folha para pagar menos', r: 1, e: 'Houve omissão.' }, { q: 'Entrou com mercadoria sem pagar o imposto', r: 2, e: 'Iludiu o imposto da entrada.' }] }
  ],
  fonte: {
    w1: { r: 'Lei 8.137/1990, art. 1º', u: L, t: 'Constitui crime contra a ordem tributária <b>suprimir ou reduzir tributo</b>, ou contribuição social e qualquer acessório, mediante as seguintes condutas: I - <b>omitir</b> informação, ou prestar declaração falsa às autoridades fazendárias; II - <b>fraudar</b> a fiscalização tributária […]; III - <b>falsificar</b> ou alterar nota fiscal […]; IV - elaborar, distribuir, fornecer, emitir ou <b>utilizar documento</b> que saiba ou deva saber falso ou inexato; V - <b>negar</b> ou deixar de fornecer, quando obrigatório, nota fiscal […]. Pena - <b>reclusão de 2 (dois) a 5 (cinco) anos</b>, e multa.' },
    w24: { r: 'Súmula Vinculante 24', u: V, t: 'Não se tipifica <b>crime material</b> contra a ordem tributária, previsto no artigo 1º, incisos <b>I a IV</b>, da Lei 8.137/1990, <b>antes do lançamento definitivo</b> do tributo.' },
    w2: { r: 'Lei 8.137/1990, art. 2º, I, II e V', u: L, t: 'Constitui crime da mesma natureza: I - fazer <b>declaração falsa</b> ou omitir declaração sobre rendas, bens ou fatos, ou empregar outra fraude, <b>para eximir-se</b>, total ou parcialmente, de pagamento de tributo; II - <b>deixar de recolher</b>, no prazo legal, valor de tributo ou de contribuição social, <b>descontado ou cobrado</b>, na qualidade de sujeito passivo de obrigação e que deveria recolher aos cofres públicos; […] V - utilizar ou divulgar <b>programa</b> de processamento de dados que permita ao sujeito passivo da obrigação tributária possuir informação contábil <b>diversa</b> daquela que é, por lei, fornecida à Fazenda Pública. Pena - <b>detenção, de 6 (seis) meses a 2 (dois) anos</b>, e multa.' },
    w163: { r: 'STF, RHC 163.334', u: N, t: 'Em resumo nosso: comete o crime do artigo 2º, II, da Lei 8.137/1990 o contribuinte que, de forma <b>contumaz</b> e com <b>dolo de apropriação</b>, deixa de recolher o <b>ICMS</b> cobrado do comprador.' },
    w3: { r: 'Lei 8.137/1990, art. 3º', u: L, t: 'Constitui <b>crime funcional</b> contra a ordem tributária […]: I - <b>extraviar</b> livro oficial, processo fiscal ou qualquer documento, de que tenha a guarda em razão da função; sonegá-lo, ou inutilizá-lo, total ou parcialmente, acarretando <b>pagamento indevido ou inexato</b> de tributo ou contribuição social; II - <b>exigir, solicitar ou receber</b>, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de iniciar seu exercício, mas em razão dela, <b>vantagem indevida</b>; ou aceitar promessa de tal vantagem, para <b>deixar de lançar ou cobrar</b> tributo ou contribuição social, ou cobrá-los parcialmente. Pena - <b>reclusão, de 3 (três) a 8 (oito) anos</b>, e multa. III - <b>patrocinar</b>, direta ou indiretamente, interesse privado perante a administração fazendária, valendo-se da qualidade de funcionário público. Pena - <b>reclusão, de 1 (um) a 4 (quatro) anos</b>, e multa.' },
    w83: { r: 'Lei 9.430/1996, art. 83, caput e §§ 1º a 4º', u: D, t: 'A <b>representação fiscal para fins penais</b> relativa aos crimes contra a ordem tributária previstos nos artigos 1º e 2º da Lei nº 8.137 […] será encaminhada ao Ministério Público <b>depois de proferida a decisão final, na esfera administrativa</b> […]. § 1º Na hipótese de concessão de parcelamento […] somente será encaminhada ao Ministério Público <b>após a exclusão</b> […] do parcelamento. § 2º É <b>suspensa a pretensão punitiva</b> […] durante o período em que a pessoa […] estiver incluída no <b>parcelamento</b>, desde que o pedido […] tenha sido formalizado <b>antes do recebimento da denúncia</b> criminal. § 3º A <b>prescrição criminal não corre</b> durante o período de suspensão […]. § 4º <b>Extingue-se a punibilidade</b> […] quando a pessoa […] efetuar o <b>pagamento integral</b> dos débitos […].' },
    w9: { r: 'Lei 10.684/2003, art. 9º, §§ 2º e 3º', u: E, t: '§ 2º <b>Extingue-se a punibilidade</b> dos crimes referidos neste artigo quando a pessoa jurídica relacionada com o agente efetuar o <b>pagamento integral</b> dos débitos oriundos de tributos e contribuições sociais, inclusive acessórios. § 3º O disposto neste artigo <b>não se aplica</b> ao agente declarado <b>devedor contumaz</b> em decisão administrativa <b>definitiva</b> e inscrito no […] <b>Cadin</b> […].' },
    w225: { r: 'LC 225/2026, art. 11', u: K, t: '[…] considera-se <b>devedor contumaz</b> o sujeito passivo cujo comportamento fiscal se caracteriza pela inadimplência <b>substancial, reiterada e injustificada</b> de tributos.' },
    w11: { r: 'Lei 8.137/1990, arts. 11, 15 e 16', u: L, t: 'Artigo 11. <b>Quem, de qualquer modo</b>, inclusive por meio de pessoa jurídica, concorre para os crimes definidos nesta lei, incide nas penas a estes cominadas, <b>na medida de sua culpabilidade</b>. […] Artigo 15. Os crimes previstos nesta lei são de <b>ação penal pública</b> […]. Artigo 16. <b>Qualquer pessoa</b> poderá provocar a iniciativa do Ministério Público nos crimes descritos nesta lei, fornecendo-lhe <b>por escrito</b> informações sobre o fato e a autoria […].' },
    w168: { r: 'Código Penal, arts. 168-A, 334 e 337-A', u: P, t: 'Artigo 168-A. <b>Deixar de repassar</b> à previdência social as contribuições recolhidas dos contribuintes, no prazo e forma legal ou convencional […]. Artigo 334. <b>Iludir</b>, no todo ou em parte, o pagamento de direito ou imposto devido pela <b>entrada, pela saída</b> ou pelo consumo de mercadoria […]. Artigo 337-A. <b>Suprimir ou reduzir</b> contribuição social previdenciária e qualquer acessório, mediante as seguintes condutas: I – <b>omitir</b> de folha de pagamento da empresa […] segurados empregado […].' }
  },
  lei: [['w1', 'w24'], ['w2', 'w163'], ['w3'], ['w83', 'w9', 'w225'], ['w11', 'w168']],
  subs: [['mat', 'Crimes do artigo 1º'], ['for', 'Crimes do artigo 2º'], ['ser', 'Crimes do servidor'], ['pag', 'Pagamento e parcelamento'], ['rep', 'Representação e outros crimes']],
  tec: [],
  cards: [
    { id: 'hw-c1', f: 'O que o crime do artigo 1º exige?', v: '<b>Fraude</b> e tributo <b>reduzido</b> ou suprimido' },
    { id: 'hw-c2', f: 'O que diz a Súmula Vinculante 24?', v: 'Sem crime material antes do <b>lançamento definitivo</b>' },
    { id: 'hw-c3', f: 'Penas dos artigos 1º e 2º?', v: '• 1º: reclusão, <b>2 a 5 anos</b><br>• 2º: detenção, <b>6 meses a 2 anos</b>' },
    { id: 'hw-c4', f: 'Só dever tributo é crime?', v: 'Em regra, <b>não</b>' },
    { id: 'hw-c5', f: 'Descontou tributo de outro e não repassou?', v: 'Crime do <b>artigo 2º, II</b>' },
    { id: 'hw-c6', f: 'ICMS declarado e não pago é crime?', v: 'Se houver <b>contumácia</b> e <b>dolo</b> de apropriação' },
    { id: 'hw-c7', f: 'O artigo 2º, I, exige tributo reduzido?', v: '<b>Não</b>: basta a fraude com esse fim' },
    { id: 'hw-c8', f: 'Servidor pede vantagem para não lançar?', v: '<b>3 a 8 anos</b><br>O pedido já basta' },
    { id: 'hw-c9', f: 'Servidor defende interesse privado no Fisco?', v: '<b>1 a 4 anos</b>' },
    { id: 'hw-c10', f: 'Efeito do parcelamento?', v: '<b>Suspende</b> a punição, se pedido antes de recebida a denúncia' },
    { id: 'hw-c11', f: 'Efeito do pagamento integral?', v: '<b>Extingue</b> a punibilidade' },
    { id: 'hw-c12', f: 'E se for devedor contumaz?', v: '<b>Perde</b> os benefícios<br>(decisão definitiva e Cadin)' },
    { id: 'hw-c13', f: 'Quando o Fisco avisa o Ministério Público?', v: 'Depois da <b>decisão final</b> administrativa' },
    { id: 'hw-c14', f: 'Tipo de ação penal?', v: '<b>Pública</b><br>Qualquer pessoa pode informar' },
    { id: 'hw-c15', f: 'Apropriação × sonegação previdenciária?', v: '• Apropriação: <b>descontou</b> e não repassou<br>• Sonegação: <b>omitiu</b> para reduzir' },
    { id: 'hw-c16', f: 'O que é descaminho?', v: 'Iludir imposto da <b>entrada ou saída</b> de mercadoria' }
  ],
  questoes: [
    { id: 'hw-ce01', b: 'Cebraspe', tipo: 'CE', s: 'mat', d: 3, k: 'hw-c4', l: ['w1'], pg: 'x', q: 'O contribuinte que declara corretamente o tributo e atrasa uma vez o pagamento comete crime do artigo 1º da Lei 8.137/1990.', gab: 'E', x: ['comete', 'não comete'], com: '<b>O correto seria:</b> esse crime exige <b>fraude</b>, além do prejuízo.' },
    { id: 'hw-ce02', b: 'Cebraspe', tipo: 'CE', s: 'for', d: 3, k: 'hw-c7', l: ['w2'], pg: 'i', q: 'Para o crime de declaração falsa do artigo 2º, I, da Lei 8.137/1990, é necessário que o tributo tenha sido de fato reduzido.', gab: 'E', x: ['é necessário', 'não é necessário'], com: '<b>O correto seria:</b> basta a fraude feita <b>para</b> não pagar.' },
    { id: 'hw-ce03', b: 'Cebraspe', tipo: 'CE', s: 'for', d: 3, k: 'hw-c5', l: ['w2'], q: 'Deixar de recolher, no prazo, tributo descontado de terceiro é crime contra a ordem tributária.', gab: 'C', com: 'O valor <b>não era</b> de quem descontou.' },
    { id: 'hw-ce04', b: 'Cebraspe', tipo: 'CE', s: 'ser', d: 3, k: 'hw-c8', l: ['w3'], q: 'O fiscal que solicita dinheiro para não lançar tributo comete crime funcional, ainda que nada receba.', gab: 'C', com: 'O verbo <b>solicitar</b> já consta da lei.' },
    { id: 'hw-ce05', b: 'Cebraspe', tipo: 'CE', s: 'ser', d: 3, k: 'hw-c9', l: ['w3'], pg: 't', q: 'O servidor que patrocina interesse privado no Fisco, usando o cargo, está sujeito a pena de 3 a 8 anos de reclusão.', gab: 'E', x: ['3 a 8 anos', '1 a 4 anos'], com: '<b>O correto seria:</b> a pena maior é a de quem pede <b>vantagem</b> ou some com processo.' },
    { id: 'hw-ce06', b: 'Cebraspe', tipo: 'CE', s: 'pag', d: 3, k: 'hw-c10', l: ['w83'], q: 'Durante o parcelamento que suspende a punição do crime tributário, não corre a prescrição criminal.', gab: 'C', com: 'Assim, o prazo <b>não</b> favorece quem parcelou.' },
    { id: 'hw-ce07', b: 'Cebraspe', tipo: 'CE', s: 'pag', d: 3, k: 'hw-c12', l: ['w9'], pg: 'x', q: 'O devedor contumaz, assim declarado em decisão definitiva e inscrito no Cadin, mantém o direito à extinção da punibilidade pelo pagamento.', gab: 'E', x: ['mantém', 'não tem'], com: '<b>O correto seria:</b> a exclusão veio com a <b>LC 225/2026</b>.' },
    { id: 'hw-ce08', b: 'Cebraspe', tipo: 'CE', s: 'rep', d: 3, k: 'hw-c13', l: ['w83'], pg: 'c', q: 'A representação fiscal para fins penais é enviada ao Ministério Público logo após a lavratura do auto de infração.', gab: 'E', x: ['logo após a lavratura do auto de infração', 'depois da decisão final na esfera administrativa'], com: '<b>O correto seria:</b> antes disso, a dívida ainda está em <b>discussão</b>.' },
    { id: 'hw-ce09', b: 'Cebraspe', tipo: 'CE', s: 'rep', d: 3, k: 'hw-c14', l: ['w11'], q: 'Qualquer pessoa pode levar ao Ministério Público, por escrito, informações sobre crime contra a ordem tributária.', gab: 'C', com: 'A ação penal é <b>pública</b>.' },
    { id: 'hw-fgv01', b: 'FGV', tipo: 'ME', s: 'mat', d: 3, k: 'hw-c2', l: ['w24'], pg: 'c-ccc', q: 'Um comerciante omitiu vendas para reduzir o ICMS. O auto de infração ainda está em julgamento no Fisco, com recurso pendente. Segundo o STF, quanto ao crime material do artigo 1º, I:',
      alt: ['já está consumado, pela omissão;', 'ainda não se tipifica, pois o lançamento não é definitivo;', 'já está consumado, pelo auto de infração;', 'nunca existirá, pois ICMS não gera crime;', 'só existirá depois do pagamento.'], gab: 1, com: 'Falta o <b>lançamento definitivo</b>.', ex: ['É preciso o lançamento definitivo.', '', 'O auto ainda pode mudar.', 'O ICMS também é protegido.', 'O pagamento extingue a punibilidade.'] },
    { id: 'hw-fgv02', b: 'FGV', tipo: 'ME', s: 'for', d: 3, k: 'hw-c6', l: ['w163'], pg: 'cccc-', q: 'Por três anos seguidos, um empresário declarou o ICMS embutido no preço e nunca o pagou. Ele usou o dinheiro para comprar carros, com a intenção de ficar com o valor. Segundo o STF, a conduta:',
      alt: ['não é crime, pois ele declarou o imposto;', 'não é crime, pois é só uma dívida;', 'é descaminho;', 'é crime só se houver nota falsa;', 'é crime do artigo 2º, II, da Lei 8.137/1990.'], gab: 4, com: 'Há <b>repetição</b> e intenção de se apropriar.', ex: ['A declaração não afasta o crime nesse caso.', 'A intenção e a repetição mudam o caso.', 'Não há importação nem exportação.', 'O artigo 2º, II, não exige isso.', ''] },
    { id: 'hw-fgv03', b: 'FGV', tipo: 'ME', s: 'ser', d: 3, k: 'hw-c8', l: ['w3'], pg: 'cc-cc', q: 'Um auditor aceitou a promessa de uma viagem para reduzir, de forma indevida, o tributo cobrado de uma empresa. A viagem não ocorreu. O auditor:',
      alt: ['cometeu só infração disciplinar;', 'não cometeu crime, pois nada recebeu;', 'cometeu crime funcional contra a ordem tributária;', 'cometeu descaminho;', 'só cometeria crime se fosse chefe.'], gab: 2, com: 'Aceitar a <b>promessa</b> já basta.', ex: ['Há também crime.', 'A lei pune a aceitação da promessa.', '', 'Não há imposto de entrada ou saída.', 'O cargo de chefia não é exigido.'] },
    { id: 'hw-fgv04', b: 'FGV', tipo: 'ME', s: 'pag', d: 3, k: 'hw-c11', l: ['w9'], pg: '-cccc', q: 'Uma empresa, que não é devedora contumaz, reduziu tributo com nota falsa. Depois, pagou toda a dívida, com multa e juros. Quanto ao crime do artigo 1º, o pagamento:',
      alt: ['extingue a punibilidade;', 'não tem efeito algum;', 'só reduz a pena pela metade;', 'transforma o crime em contravenção;', 'só suspende o processo por um ano.'], gab: 0, com: 'Deve incluir os <b>acessórios</b>.', ex: ['', 'A lei dá um efeito importante.', 'O efeito é maior.', 'Não há essa regra.', 'Quem suspende é o parcelamento, sem esse prazo.'] },
    { id: 'hw-fgv05', b: 'FGV', tipo: 'ME', s: 'rep', d: 3, k: 'hw-c15', l: ['w168'], pg: 'ccc-c', q: 'Uma empresa descontou a contribuição previdenciária do salário dos empregados e a declarou, mas não a repassou à Previdência. O crime é de:',
      alt: ['sonegação previdenciária;', 'descaminho;', 'falsificação de documento público;', 'apropriação indébita previdenciária;', 'crime funcional.'], gab: 3, com: 'O valor foi <b>descontado</b> de outra pessoa.', ex: ['Não houve omissão para reduzir.', 'Não há mercadoria importada.', 'Não houve documento falso.', '', 'O autor não é servidor.'] },
    { id: 'hw-fgv06', b: 'FGV', tipo: 'ME', s: 'pag', d: 3, k: 'hw-c10', l: ['w83'], pg: 'c-ccc', q: 'Um empresário só pediu o parcelamento da dívida depois que o juiz recebeu a denúncia pelo crime do artigo 1º. Quanto à suspensão da punição prevista na Lei 9.430/1996, o pedido:',
      alt: ['garante a suspensão, em qualquer fase;', 'não garante a suspensão, pois foi tardio;', 'garante a absolvição;', 'extingue a punibilidade na hora;', 'anula a denúncia.'], gab: 1, com: 'O marco é o <b>recebimento da denúncia</b>.', ex: ['A lei fixa um limite.', '', 'Parcelar não absolve.', 'Isso depende do pagamento integral.', 'A denúncia continua.'] },
    { id: 'hw-fgv07', b: 'FGV', tipo: 'ME', s: 'rep', d: 3, k: 'hw-c16', l: ['w168'], pg: 'cccc-', q: 'Um viajante voltou do exterior com mercadorias para vender. Os produtos são permitidos no país, mas ele os escondeu para não pagar o imposto de importação. O crime é de:',
      alt: ['apropriação previdenciária;', 'crime funcional;', 'sonegação previdenciária;', 'crime de responsabilidade;', 'descaminho.'], gab: 4, com: 'O produto é <b>permitido</b>; o imposto é que foi iludido.', ex: ['Não há contribuição à Previdência.', 'Ele não é servidor.', 'Não há contribuição à Previdência.', 'Esse é de certos agentes públicos.', ''] },
    { id: 'hw-fcc01', b: 'FCC', tipo: 'ME', s: 'mat', d: 1, k: 'hw-c1', l: ['w1'], pg: 'cc-cc', q: 'Constitui crime do artigo 1º da Lei 8.137/1990 suprimir ou reduzir tributo mediante',
      alt: ['recurso administrativo.', 'pedido de parcelamento.', 'falsificação de nota fiscal.', 'mudança de endereço comunicada.', 'atraso no pagamento de tributo declarado.'], gab: 2, com: 'É preciso haver <b>fraude</b>.', ex: ['Recorrer é um direito.', 'Parcelar é um direito.', '', 'Isso não é fraude.', 'Falta a fraude.'] },
    { id: 'hw-fcc02', b: 'FCC', tipo: 'ME', s: 'mat', d: 2, k: 'hw-c3', l: ['w1'], pg: '-cccc', q: 'A pena do crime do artigo 1º da Lei 8.137/1990 é de',
      alt: ['reclusão de 2 a 5 anos, e multa.', 'reclusão de 3 a 8 anos.', 'reclusão de 1 a 4 anos.', 'detenção de 6 meses a 2 anos.', 'multa, apenas.'], gab: 0, com: 'A do artigo 2º é de <b>detenção</b>, e menor.', ex: ['', 'Essa é a do servidor que pede vantagem.', 'Essa é a do servidor que defende interesse privado.', 'Essa é a do artigo 2º.', 'Há também prisão.'] },
    { id: 'hw-fcc03', b: 'FCC', tipo: 'ME', s: 'for', d: 2, k: 'hw-c5', l: ['w2'], pg: 'ccc-c', q: 'É crime do artigo 2º da Lei 8.137/1990 deixar de recolher, no prazo legal, tributo',
      alt: ['em discussão judicial com liminar.', 'já prescrito.', 'objeto de isenção.', 'descontado ou cobrado de terceiro.', 'pago por engano a outro ente.'], gab: 3, com: 'A pena é de <b>detenção</b>.', ex: ['A exigibilidade está suspensa.', 'Ele está extinto.', 'Ele não é devido.', '', 'Não é a conduta da lei.'] },
    { id: 'hw-fcc04', b: 'FCC', tipo: 'ME', s: 'ser', d: 2, k: 'hw-c8', l: ['w3'], pg: 'c-ccc', q: 'É crime funcional contra a ordem tributária exigir vantagem indevida para',
      alt: ['emitir passaporte.', 'deixar de lançar ou cobrar tributo.', 'liberar alvará de festa.', 'marcar consulta médica.', 'aprovar aluno.'], gab: 1, com: 'A lei fala em <b>lançar ou cobrar</b>.', ex: ['Não há relação com tributo.', '', 'Não há relação com tributo.', 'Não há relação com tributo.', 'Não há relação com tributo.'] },
    { id: 'hw-fcc05', b: 'FCC', tipo: 'ME', s: 'pag', d: 2, k: 'hw-c12', l: ['w225'], pg: 'cccc-', q: 'Considera-se devedor contumaz aquele cuja inadimplência é',
      alt: ['pequena, isolada e justificada.', 'de um só mês, em qualquer valor.', 'causada por calamidade.', 'suspensa por decisão judicial.', 'substancial, reiterada e injustificada.'], gab: 4, com: 'Ele é avisado antes, em <b>processo administrativo</b>.', ex: ['É o contrário.', 'É preciso reiteração.', 'Isso pode justificar a falta.', 'A dívida está suspensa.', ''] },
    { id: 'hw-fcc06', b: 'FCC', tipo: 'ME', s: 'rep', d: 2, k: 'hw-c13', l: ['w83'], pg: 'cc-cc', q: 'Se o crédito foi parcelado, a representação fiscal para fins penais só será enviada ao Ministério Público',
      alt: ['após a primeira parcela.', 'na data do pedido.', 'após a exclusão do parcelamento.', 'com ordem do contribuinte.', 'após dez anos.'], gab: 2, com: 'Em dia com as <b>parcelas</b>, não há envio.', ex: ['O parcelamento impede o envio.', 'O parcelamento impede o envio.', '', 'Ele não decide o envio.', 'Não há esse prazo.'] },
    { id: 'hw-fcc07', b: 'FCC', tipo: 'ME', s: 'rep', d: 2, k: 'hw-c14', l: ['w11'], pg: '-cccc', q: 'Os crimes previstos na Lei 8.137/1990 são de ação penal',
      alt: ['pública.', 'movida pela Receita Federal.', 'privada.', 'movida pelo advogado do contribuinte.', 'dispensada, se houver multa.'], gab: 0, com: 'Quem denuncia é o <b>Ministério Público</b>.', ex: ['', 'Ela só envia a representação.', 'Não depende de queixa.', 'Ele faz a defesa.', 'A multa fiscal não dispensa a ação.'] },
    { id: 'hw-fcc08', b: 'FCC', tipo: 'ME', s: 'mat', d: 2, k: 'hw-c2', l: ['w24'], pg: 'ccc-c', q: 'Segundo a Súmula Vinculante 24, o crime material do artigo 1º, I a IV, não se tipifica antes',
      alt: ['da sentença penal.', 'da inscrição no Cadin.', 'da falência da empresa.', 'do lançamento definitivo do tributo.', 'do aviso aos sócios.'], gab: 3, com: 'Até lá, não se sabe se o tributo é <b>devido</b>.', ex: ['A súmula trata de outro ato.', 'A súmula trata de outro ato.', 'A súmula trata de outro ato.', '', 'A súmula trata de outro ato.'] }
  ]
});
})();
