/* Central de Estudos — Direito Tributário › Administração tributária. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm';
const J = 'https://processo.stj.jus.br/SCON/sumstj/toc.jsp?tipo=(SUMULA+OU+SU)&l=680&ordenacao=@NUM';
centralAdd({
  id: 'trib-administracao', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'CTN, arts. 194 a 208-H e 211-B, já com a LC 236/2026, conferidos no Planalto; Súmula 446, conferida no portal do STJ; exemplos e questões próprios',
  resumo: [
    { t: '🔎 Fiscalização', ini: 'todos podem ser fiscalizados, até quem não paga tributo.', h: `
      <p><b>Alcança</b> pessoas e empresas, contribuintes ou não, <b>inclusive</b> imunes e isentos.</p>
      <p><b>Novidade da LC 236/2026:</b> a fiscalização começa com um <b>documento</b>. Ele traz:</p>
      <ul><li><b>quem</b> fiscaliza e quem é fiscalizado;</li><li>o que será visto e o <b>período</b>;</li><li>como <b>confirmar</b> que ele é verdadeiro;</li><li>o <b>prazo</b> do procedimento.</li></ul>
      <p><b>Terceiros também informam</b>, se receberem intimação <b>escrita</b>: cartórios, <b>bancos</b>, corretores, inventariantes. Ficam fora os fatos cobertos por <b>segredo</b> profissional.</p>
      <p><b>Impediram o trabalho?</b> O fiscal pode requisitar a <b>força pública</b>, mesmo sem crime.</p>` },
    { t: '🤐 Sigilo fiscal', ini: 'o servidor não pode divulgar o que descobriu sobre a vida financeira de alguém.', h: `
      <p><b>O sigilo cede</b> a pedido do <b>juiz</b> e a pedido de autoridade que tenha <b>processo aberto</b> para investigar aquela pessoa.</p>
      <p><b>Podem ser divulgados:</b></p>
      <ul><li>inscrição em <b>dívida ativa</b>;</li><li><b>parcelamento</b> ou moratória;</li><li>representação fiscal para fins <b>penais</b>;</li><li>benefício ou <b>imunidade</b> de <b>empresa</b>.</li></ul>
      <p><b>Entre os Fiscos:</b> União, Estados, DF e Municípios trocam informações, por <b>lei ou convênio</b>.</p>` },
    { t: '📕 Dívida ativa', ini: 'é a lista oficial de quem não pagou no prazo. Dela sai o título para executar.', h: `
      <p><b>Caminho:</b> acaba o prazo para pagar → <b>inscrição</b> → certidão → execução fiscal.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ponto</th><th>Regra</th></tr></thead><tbody>
      <tr><td><b>Presunção</b></td><td>Certeza e liquidez, mas <b>relativa</b></td></tr>
      <tr><td><b>Quem prova</b> o contrário</td><td>O <b>devedor</b> ou o terceiro interes&shy;sado</td></tr>
      <tr><td><b>Falta</b> de requisito</td><td><b>Nulidade</b>, que se corrige até a decisão de <b>1ª instância</b></td></tr></tbody></table></div>
      <p><b>Corrigiu a certidão?</b> O devedor ganha novo prazo para se defender, só sobre a parte <b>mudada</b>.</p>
      <p><b>Novidade de 2026:</b> em regra, o crédito vai para inscrição em até <b>90 dias úteis</b>. Podem ser 120 para o bom pagador e 60 para quem costuma não pagar.</p>` },
    { t: '📄 Certidões', ini: 'servem para provar que os tributos estão em dia.', h: `
      <p><b>Prazo:</b> a certidão sai em até <b>10 dias</b> do pedido.</p>
      <p><b>Há dívida, mas a certidão vale como negativa</b> quando o crédito:</p>
      <ul><li>ainda <b>não venceu</b>;</li><li>está em execução com <b>penhora</b> feita;</li><li>está com a exigibilidade <b>suspensa</b>.</li></ul>
      <p><b>Declarou e não pagou?</b> O Fisco pode <b>negar</b> a certidão (Súmula 446 do STJ).</p>
      <p><b>Funcionário que agiu com dolo ou fraude</b> ao expedir certidão errada responde <b>pessoalmente</b> pelo crédito e pelos juros.</p>` },
    { t: '⚖️ Processo novo', ini: 'em setembro de 2026, o CTN ganhou regras gerais para a discussão dentro do Fisco.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ponto</th><th>Regra</th></tr></thead><tbody>
      <tr><td><b>Impugnar</b> ou <b>recorrer</b></td><td><b>20 dias</b> úteis</td></tr>
      <tr><td><b>Embargos</b> de declaração</td><td><b>5 dias</b> úteis</td></tr>
      <tr><td><b>Pausa</b> nos prazos</td><td>De 20/12 a 20/01</td></tr></tbody></table></div>
      <p><b>Foi à Justiça com o mesmo pedido?</b> Desistiu da via administrativa.</p>
      <p><b>O contribuinte ganhou em definitivo?</b> O Fisco não pode recorrer ao secretário nem ao ministro.</p>
      <p><b>Duas instâncias:</b> são obrigatórias nos entes com mais de <b>100 mil</b> habitantes.</p>
      <p><b>Cuidado:</b> os entes têm <b>dois anos</b> para adaptar as suas leis. Confira a regra que o seu edital cobra.</p>` }
  ],
  bizus: ['Imune não paga, mas é fiscalizado.', 'Devedor inscrito pode aparecer na lista; a renda dele, não.', 'Dívida ativa: certeza que admite prova em contrário.', 'Não vencida, penhorada ou suspensa: certidão que salva.', 'Vinte dias úteis para impugnar e para recorrer.'],
  jogos: [
    { id: 'hb-j1', tipo: 'liga', t: 'Deve informar o Fisco, se intimado por escrito?', op: ['Deve', 'Não deve'], itens: [
      { q: 'Banco, sobre bens de um cliente', r: 0, e: 'Está no artigo 197.' }, { q: 'Advogado, sobre fato coberto por segredo', r: 1, e: 'O segredo profissional é a exceção.' }] },
    { id: 'hb-j2', tipo: 'liga', t: 'O Fisco pode divulgar?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Nome de quem está na dívida ativa', r: 0, e: 'Está no artigo 198, § 3º.' }, { q: 'O lucro de uma empresa', r: 1, e: 'É situação econômica protegida.' }] },
    { id: 'hb-j3', tipo: 'liga', t: 'Sobre a dívida ativa', op: ['Certo', 'Errado'], itens: [
      { q: 'A presunção não admite prova em contrário', r: 1, e: 'Ela é relativa.' }, { q: 'O erro na certidão pode ser corrigido', r: 0, e: 'Até a decisão de primeira instância.' }] },
    { id: 'hb-j4', tipo: 'liga', t: 'A certidão vale como negativa?', op: ['Vale', 'Não vale'], itens: [
      { q: 'Dívida parcelada em dia', r: 0, e: 'A exigibilidade está suspensa.' }, { q: 'Dívida declarada, vencida e não paga', r: 1, e: 'A recusa é legítima.' }] },
    { id: 'hb-j5', tipo: 'liga', t: 'Qual é o prazo, em dias úteis?', op: ['5', '20'], itens: [
      { q: 'Impugnar o auto de infração', r: 1, e: 'Está no artigo 208-D, I.' }, { q: 'Embargos de declaração', r: 0, e: 'Está no artigo 208-D, IV.' }] }
  ],
  fonte: {
    b194: { r: 'CTN, art. 194, § 1º', u: C, t: 'A legislação a que se refere êste artigo aplica-se às pessoas naturais ou jurídicas, <b>contribuintes ou não, inclusive</b> às que gozem de <b>imunidade</b> tributária ou de <b>isenção</b> de caráter pessoal.' },
    b196: { r: 'CTN, art. 196, § 2º (LC 236/2026)', u: C, t: 'O procedimento de fiscalização será <b>precedido de emissão de documento</b> que preveja o início da fiscalização, o qual deverá conter as seguintes informações: I – a <b>identificação</b> da autoridade […] e do contribuinte […]; II – os trabalhos a serem desenvolvidos […], com a identificação do <b>objeto</b> da fiscalização, o <b>período</b> a ser examinado e o rol de documentos fiscais […]; III – a forma de confirmação de sua <b>autenticidade</b> pelo contribuinte; e IV – o <b>prazo de duração</b> do procedimento.' },
    b197: { r: 'CTN, art. 197', u: C, t: 'Mediante <b>intimação escrita</b>, são obrigados a prestar à autoridade administrativa tôdas as informações de que disponham com relação aos bens, negócios ou atividades de <b>terceiros</b>: I - os <b>tabeliães</b> […]; II - os <b>bancos</b> […]; III - as emprêsas de administração de bens; IV - os <b>corretores</b>, leiloeiros e despachantes oficiais; V - os <b>inventariantes</b>; […] Parágrafo único. A obrigação prevista neste artigo <b>não abrange</b> a prestação de informações quanto a fatos sobre os quais o informante esteja legalmente obrigado a observar <b>segredo</b> em razão de cargo, ofício, função, ministério, atividade ou profissão.' },
    b200: { r: 'CTN, art. 200', u: C, t: 'As autoridades administrativas federais poderão requisitar o auxílio da <b>fôrça pública federal, estadual ou municipal</b>, e recìprocamente, quando vítimas de <b>embaraço ou desacato</b> no exercício de suas funções, ou quando necessário à efetivação de medida prevista na legislação tributária, <b>ainda que não se configure</b> fato definido em lei como <b>crime</b> ou contravenção.' },
    b198: { r: 'CTN, art. 198, caput e §§ 1º e 3º', u: C, t: '[…] é <b>vedada a divulgação</b>, por parte da Fazenda Pública ou de seus servidores, de informação obtida em razão do ofício sobre a <b>situação econômica ou financeira</b> do sujeito passivo ou de terceiros e sobre a natureza e o estado de seus negócios ou atividades. § 1º Excetuam-se […]: I – requisição de <b>autoridade judiciária</b> no interesse da justiça; II – solicitações de autoridade administrativa […], desde que seja comprovada a <b>instauração regular de processo administrativo</b> […]. § 3º <b>Não é vedada</b> a divulgação de informações relativas a: I – representações fiscais para fins <b>penais</b>; II – inscrições na <b>Dívida Ativa</b> da Fazenda Pública; III - <b>parcelamento ou moratória</b>; e IV - incentivo, renúncia, benefício ou <b>imunidade</b> de natureza tributária cujo beneficiário seja <b>pessoa jurídica</b>.' },
    b201: { r: 'CTN, art. 201, caput e § 3º (LC 236/2026)', u: C, t: 'Constitui dívida ativa tributária a proveniente de crédito dessa natureza, regularmente <b>inscrita</b> na repartição administrativa competente, <b>depois de esgotado o prazo</b> fixado, para pagamento, pela lei ou por decisão final proferida em processo regular. […] § 3º O órgão responsável pela constituição do crédito deve encaminhar todas as informações necessárias para a inscrição em dívida ativa […], no prazo máximo de <b>90 (noventa) dias úteis</b> a partir de sua exigibilidade, podendo ser ampliado a até <b>120</b> (cento e vinte) dias úteis para contribuintes de maior índice de conformidade, e devendo ser reduzido para <b>60</b> (sessenta) dias úteis para aqueles com histórico de baixo recolhimento espontâneo, <b>salvo disposição de lei</b> em sentido contrário.' },
    b203: { r: 'CTN, arts. 203 e 204', u: C, t: 'Artigo 203. A omissão de quaisquer dos requisitos previstos no artigo anterior, ou o erro a eles relativo, são causas de <b>nulidade da inscrição</b> e do processo de cobrança dela decorrente, mas a nulidade poderá ser <b>sanada até a decisão de primeira instância</b>, mediante substituição da certidão nula, devolvido ao sujeito passivo […] o prazo para <b>defesa</b>, que somente poderá versar sobre a <b>parte modificada</b>. Artigo 204. A dívida regularmente inscrita goza da <b>presunção de certeza e liquidez</b> e tem o efeito de prova pré-constituída. Parágrafo único. A presunção a que se refere este artigo é <b>relativa</b> e pode ser ilidida por <b>prova inequívoca</b>, a cargo do sujeito passivo ou do terceiro a que aproveite.' },
    b205: { r: 'CTN, arts. 205, parágrafo único, 206 e 208', u: C, t: 'Artigo 205, parágrafo único. A certidão negativa será sempre expedida nos termos em que tenha sido requerida e será fornecida dentro de <b>10 (dez) dias</b> da data da entrada do requerimento na repartição. […] Artigo 206. Tem os <b>mesmos efeitos</b> previstos no artigo anterior a certidão de que conste a existência de créditos <b>não vencidos</b>, em curso de cobrança executiva em que tenha sido <b>efetivada a penhora</b>, ou cuja exigibilidade esteja <b>suspensa</b>. […] Artigo 208. A certidão negativa expedida com <b>dolo ou fraude</b>, que contenha erro contra a Fazenda Pública, responsabiliza <b>pessoalmente o funcionário</b> que a expedir, pelo crédito tributário e juros de mora acrescidos.' },
    b446: { r: 'STJ, Súmula 446', u: J, t: '<b>Declarado e não pago</b> o débito tributário pelo contribuinte, é <b>legítima a recusa</b> de expedição de certidão negativa ou positiva com efeito de negativa.' },
    b208c: { r: 'CTN, arts. 208-C, § 2º, e 208-E, parágrafo único (LC 236/2026)', u: C, t: 'Artigo 208-C, § 2º <b>Não caberá</b> a interposição de <b>recurso hierárquico</b> a Secretário de Estado, a Ministro de Estado ou a qualquer outro integrante do Poder Executivo em face de decisão <b>definitiva favorável ao sujeito passivo</b> proferida em processo administrativo fiscal. Artigo 208-E, parágrafo único. A propositura de <b>ação judicial</b> pelo sujeito passivo com o <b>mesmo objeto</b> de processo administrativo fiscal importará em <b>renúncia</b> ao poder de recorrer na esfera administrativa e desistência do recurso acaso interposto.' },
    b208d: { r: 'CTN, art. 208-D, I, II e IV e §§ 3º e 5º (LC 236/2026)', u: C, t: 'I – apresentação de <b>impugnação</b>, em <b>20 (vinte) dias</b> contados da ciência da lavratura do auto de infração; II – interposição de <b>recurso voluntário</b>, em 20 (vinte) dias contados da ciência da decisão de primeira instância que lhes for desfavorável; […] IV – oposição de <b>embargos de declaração</b>, em <b>5 (cinco) dias</b> […]. § 3º Os prazos serão contados em <b>dias úteis</b> […]. § 5º Suspende-se o curso do prazo processual nos dias compreendidos entre <b>20 de dezembro e 20 de janeiro</b>, inclusive.' }
  },
  lei: [['b194', 'b196', 'b197', 'b200'], ['b198'], ['b201', 'b203'], ['b205', 'b446'], ['b208d', 'b208c']],
  subs: [['fis', 'Fiscalização'], ['sig', 'Sigilo fiscal'], ['div', 'Dívida ativa'], ['cer', 'Certidões'], ['pro', 'Processo administrativo fiscal']],
  tec: [],
  cards: [
    { id: 'hb-c1', f: 'Quem pode ser fiscalizado?', v: 'Todos, <b>inclusive</b> imunes e isentos' },
    { id: 'hb-c2', f: 'O que traz o documento que abre a fiscalização?', v: 'Quem, objeto, <b>período</b>, autenticidade e <b>prazo</b>' },
    { id: 'hb-c3', f: 'Terceiros devem informar o Fisco?', v: 'Sim, por <b>intimação escrita</b><br>Salvo <b>segredo</b> profissional' },
    { id: 'hb-c4', f: 'Quando o fiscal requisita a força pública?', v: 'Em caso de <b>embaraço</b> ou desacato, mesmo sem crime' },
    { id: 'hb-c5', f: 'O que o sigilo fiscal protege?', v: 'A <b>situação econômica</b> e os negócios<br>Cede à requisição do <b>juiz</b>' },
    { id: 'hb-c6', f: 'O que o Fisco pode divulgar?', v: '<b>Dívida ativa</b>, parcelamento, representação penal e benefício de empresa' },
    { id: 'hb-c7', f: 'Quando se inscreve em dívida ativa?', v: 'Depois de <b>esgotado o prazo</b> para pagar' },
    { id: 'hb-c8', f: 'Presunção da dívida inscrita?', v: 'Certeza e liquidez, <b>relativa</b>' },
    { id: 'hb-c9', f: 'Falta de requisito na inscrição?', v: '<b>Nulidade</b><br>Corrige-se até a decisão de 1ª instância' },
    { id: 'hb-c10', f: 'Prazo para enviar o crédito à inscrição?', v: 'Em regra, <b>90 dias úteis</b>' },
    { id: 'hb-c11', f: 'Prazo para sair a certidão?', v: '<b>10 dias</b>' },
    { id: 'hb-c12', f: 'Quando a certidão positiva vale como negativa?', v: 'Crédito <b>não vencido</b>, com <b>penhora</b> ou <b>suspenso</b>' },
    { id: 'hb-c13', f: 'Certidão errada, com dolo ou fraude?', v: 'O <b>funcionário</b> responde pessoalmente' },
    { id: 'hb-c14', f: 'Declarou e não pagou: tem certidão?', v: '<b>Não</b>: a recusa é legítima' },
    { id: 'hb-c15', f: 'Prazo para impugnar o auto, no CTN?', v: '<b>20 dias úteis</b>' },
    { id: 'hb-c16', f: 'Foi à Justiça com o mesmo pedido?', v: '<b>Renunciou</b> à via administrativa' },
    { id: 'hb-c17', f: 'Contribuinte venceu em definitivo no Fisco. Cabe recurso ao secretário?', v: '<b>Não</b>' }
  ],
  questoes: [
    { id: 'hb-ce01', b: 'Cebraspe', tipo: 'CE', s: 'fis', d: 2, k: 'hb-c3', l: ['b197'], q: 'Mediante intimação escrita, o banco é obrigado a informar ao Fisco o que sabe sobre bens de terceiros.', gab: 'C', com: 'A regra vale também para <b>cartórios</b> e corretores.' },
    { id: 'hb-ce02', b: 'Cebraspe', tipo: 'CE', s: 'fis', d: 3, k: 'hb-c2', l: ['b196'], pg: 'x', q: 'O documento que abre a fiscalização pode omitir o prazo de duração do procedimento.', gab: 'E', x: ['pode omitir', 'deve informar'], com: '<b>O correto seria:</b> essa exigência entrou no CTN com a <b>LC 236/2026</b>.' },
    { id: 'hb-ce03', b: 'Cebraspe', tipo: 'CE', s: 'sig', d: 3, k: 'hb-c6', l: ['b198'], q: 'Não é vedado ao Fisco divulgar informação sobre parcelamento concedido a contribuinte.', gab: 'C', com: 'O mesmo vale para a inscrição em <b>dívida ativa</b>.' },
    { id: 'hb-ce04', b: 'Cebraspe', tipo: 'CE', s: 'sig', d: 3, k: 'hb-c5', l: ['b198'], pg: 'x', q: 'A requisição de juiz, no interesse da justiça, não afasta o sigilo fiscal.', gab: 'E', x: ['não afasta', 'afasta'], com: '<b>O correto seria:</b> ela é uma das <b>exceções</b> do artigo 198.' },
    { id: 'hb-ce05', b: 'Cebraspe', tipo: 'CE', s: 'div', d: 3, k: 'hb-c9', l: ['b203'], pg: 'x', q: 'O erro na certidão de dívida ativa não pode ser corrigido antes da decisão de primeira instância.', gab: 'E', x: ['não pode', 'pode'], com: '<b>O correto seria:</b> troca-se a certidão e se <b>devolve</b> o prazo de defesa.' },
    { id: 'hb-ce06', b: 'Cebraspe', tipo: 'CE', s: 'div', d: 3, k: 'hb-c7', l: ['b201'], q: 'O crédito tributário só é inscrito em dívida ativa depois de esgotado o prazo para o pagamento.', gab: 'C', com: 'O prazo vem da <b>lei</b> ou de decisão final.' },
    { id: 'hb-ce07', b: 'Cebraspe', tipo: 'CE', s: 'cer', d: 3, k: 'hb-c12', l: ['b205'], q: 'Tem efeito de negativa a certidão que indica crédito em execução com penhora já efetivada.', gab: 'C', com: 'A dívida já está <b>garantida</b>.' },
    { id: 'hb-ce08', b: 'Cebraspe', tipo: 'CE', s: 'cer', d: 3, k: 'hb-c13', l: ['b205'], pg: 't', q: 'Pela certidão negativa errada, expedida com fraude, só o contribuinte responde.', gab: 'E', x: ['só o contribuinte responde', 'o funcionário que a expediu responde pessoalmente'], com: '<b>O correto seria:</b> ele responde pelo <b>crédito</b> e pelos juros de mora.' },
    { id: 'hb-ce09', b: 'Cebraspe', tipo: 'CE', s: 'pro', d: 3, k: 'hb-c16', l: ['b208c'], q: 'O contribuinte que leva à Justiça o mesmo objeto do processo administrativo fiscal renuncia ao recurso administrativo.', gab: 'C', com: 'A regra está no CTN desde a <b>LC 236/2026</b>.' },
    { id: 'hb-fgv01', b: 'FGV', tipo: 'ME', s: 'cer', d: 3, k: 'hb-c14', l: ['b446'], pg: 'cc-cc', q: 'Uma empresa declarou o tributo, mas não o pagou no vencimento. Não há parcelamento, penhora nem decisão que suspenda a cobrança. Ela pede certidão com efeito de negativa. Segundo o STJ, o Fisco:',
      alt: ['deve dar a certidão, pois não houve lançamento de ofício;', 'deve dar a certidão, pois a dívida foi confessada;', 'pode recusar a certidão;', 'pode recusar só depois da penhora;', 'deve esperar a execução fiscal para recusar.'], gab: 2, com: 'A <b>declaração</b> já mostra a dívida.', ex: ['A declaração já basta.', 'Confessar não é pagar.', '', 'Com penhora, a certidão seria devida.', 'A recusa já é legítima.'] },
    { id: 'hb-fgv02', b: 'FGV', tipo: 'ME', s: 'fis', d: 3, k: 'hb-c3', l: ['b197'], pg: '-cccc', q: 'O Fisco intimou por escrito um advogado para contar o que um cliente lhe disse sob segredo profissional. O advogado:',
      alt: ['não é obrigado a contar;', 'é obrigado a contar, mas só ao juiz;', 'é obrigado a contar, pois a intimação foi escrita;', 'só não é obrigado se a dívida for pequena;', 'não é obrigado, pois terceiros nunca informam.'], gab: 0, com: 'O CTN <b>respeita</b> o segredo previsto em lei.', ex: ['', 'O segredo continua protegido.', 'O segredo é uma exceção.', 'O valor não importa.', 'Em regra, os citados na lei informam.'] },
    { id: 'hb-fgv03', b: 'FGV', tipo: 'ME', s: 'div', d: 3, k: 'hb-c8', l: ['b203'], pg: 'ccc-c', q: 'Uma pessoa foi cobrada por dívida ativa regularmente inscrita. Ela apresentou prova inequívoca de que já havia pago o tributo. A presunção de certeza e liquidez da dívida:',
      alt: ['impede qualquer prova;', 'só pode ser questionada pelo próprio Fisco;', 'só cai por lei nova;', 'fica afastada por essa prova;', 'não existe em dívida tributária.'], gab: 3, com: 'Ela admite <b>prova em contrário</b>.', ex: ['Ela não é absoluta.', 'O devedor também pode.', 'A prova inequívoca basta.', '', 'O CTN a prevê.'] },
    { id: 'hb-fgv04', b: 'FGV', tipo: 'ME', s: 'sig', d: 3, k: 'hb-c6', l: ['b198'], pg: 'c-ccc', q: 'Um Município publicou na internet a lista de devedores inscritos em sua dívida ativa. Um deles alegou violação do sigilo fiscal. Pelo CTN, a publicação:',
      alt: ['é proibida, pois todo dado fiscal é secreto;', 'é permitida, pois a inscrição pode ser divulgada;', 'só é permitida com ordem do juiz;', 'só é permitida para empresas;', 'é permitida, e pode incluir a renda de cada um.'], gab: 1, com: 'É uma das informações <b>liberadas</b>.', ex: ['Há exceções no artigo 198.', '', 'A ordem não é exigida nesse caso.', 'A regra vale para qualquer devedor inscrito.', 'A situação financeira é protegida.'] },
    { id: 'hb-fgv05', b: 'FGV', tipo: 'ME', s: 'pro', d: 3, k: 'hb-c17', l: ['b208c'], pg: 'cccc-', q: 'Uma empresa venceu, em decisão definitiva, um processo administrativo fiscal. O Fisco quer levar o caso ao Secretário da Fazenda, para mudar o resultado. Pelo CTN atual, esse recurso:',
      alt: ['cabe, pois o Secretário é o chefe do Fisco;', 'cabe, em 20 dias úteis;', 'cabe, se o valor for alto;', 'cabe, mas só ao Ministro;', 'não cabe.'], gab: 4, com: 'A vitória do contribuinte fica <b>estável</b>.', ex: ['A lei proíbe justamente isso.', 'Esse prazo é de outros recursos.', 'O valor não abre exceção.', 'O ministro também está na proibição.', ''] },
    { id: 'hb-fgv06', b: 'FGV', tipo: 'ME', s: 'fis', d: 3, k: 'hb-c4', l: ['b200'], pg: 'cc-cc', q: 'Auditores federais foram impedidos de entrar em um depósito para uma verificação legal. Não ficou claro se houve crime. Eles:',
      alt: ['não podem fazer nada sem prova de crime;', 'só podem chamar a força federal;', 'podem requisitar força pública federal, estadual ou municipal;', 'devem encerrar a fiscalização;', 'podem aplicar pena de prisão.'], gab: 2, com: 'Basta o <b>embaraço</b> ao trabalho.', ex: ['O CTN dispensa o crime.', 'A estadual e a municipal também servem.', '', 'O embaraço não a encerra.', 'Fiscal não aplica pena criminal.'] },
    { id: 'hb-fgv07', b: 'FGV', tipo: 'ME', s: 'pro', d: 3, k: 'hb-c15', l: ['b208d'], pg: 'c-ccc', q: 'Uma empresa tomou ciência de um auto de infração e quer se defender no próprio Fisco. Pela regra geral que a LC 236/2026 pôs no CTN, o prazo para a impugnação é de:',
      alt: ['5 dias úteis;', '20 dias úteis;', '20 dias corridos;', '30 dias corridos;', '90 dias úteis.'], gab: 1, com: 'A contagem é só em dias <b>úteis</b>.', ex: ['Esse é o prazo dos embargos de declaração.', '', 'A contagem é em dias úteis.', 'Não é o prazo do CTN atual.', 'Esse prazo é o de envio para inscrição.'] },
    { id: 'hb-fcc01', b: 'FCC', tipo: 'ME', s: 'cer', d: 2, k: 'hb-c11', l: ['b205'], pg: 'c-ccc', q: 'A certidão negativa será fornecida, contados da entrada do requerimento, dentro de',
      alt: ['5 dias.', '10 dias.', '24 horas.', '30 dias.', '60 dias.'], gab: 1, com: 'O prazo está no <b>artigo 205</b>.', ex: ['O CTN dá um prazo maior.', '', 'O CTN dá um prazo maior.', 'O CTN dá um prazo menor.', 'O CTN dá um prazo menor.'] },
    { id: 'hb-fcc02', b: 'FCC', tipo: 'ME', s: 'cer', d: 2, k: 'hb-c12', l: ['b205'], pg: '-cccc', q: 'Tem os mesmos efeitos da certidão negativa aquela em que conste crédito',
      alt: ['com a exigibilidade suspensa.', 'vencido e sem garantia.', 'declarado e não pago.', 'inscrito e sem penhora.', 'já executado, sem bens.'], gab: 0, com: 'Há mais dois casos: com <b>penhora</b> e não vencido.', ex: ['', 'Falta um dos três casos.', 'A recusa da certidão é legítima.', 'Falta a garantia.', 'Falta a penhora.'] },
    { id: 'hb-fcc03', b: 'FCC', tipo: 'ME', s: 'div', d: 1, k: 'hb-c8', l: ['b203'], pg: 'ccc-c', q: 'A dívida regularmente inscrita goza da presunção de',
      alt: ['inocência.', 'fraude.', 'quitação.', 'certeza e liquidez.', 'extinção.'], gab: 3, com: 'Ela é <b>relativa</b>.', ex: ['Isso é do processo penal.', 'A fraude se liga à venda de bens.', 'A dívida está em aberto.', '', 'A dívida existe.'] },
    { id: 'hb-fcc04', b: 'FCC', tipo: 'ME', s: 'div', d: 2, k: 'hb-c10', l: ['b201'], pg: 'cccc-', q: 'Salvo disposição de lei em contrário, o crédito deve ser encaminhado para inscrição em dívida ativa no prazo máximo, em regra, de',
      alt: ['1 ano.', '5 anos.', '10 dias corridos.', '20 dias úteis.', '90 dias úteis.'], gab: 4, com: 'O prazo <b>muda</b> conforme o histórico do contribuinte.', ex: ['O CTN não traz esse prazo aqui.', 'Esse é o prazo de prescrição.', 'Esse número é o da certidão.', 'Esse é o prazo para recorrer.', ''] },
    { id: 'hb-fcc05', b: 'FCC', tipo: 'ME', s: 'fis', d: 2, k: 'hb-c1', l: ['b194'], pg: 'c-ccc', q: 'As regras de fiscalização tributária aplicam-se às pessoas naturais ou jurídicas,',
      alt: ['desde que sejam contribuintes.', 'contribuintes ou não, inclusive às imunes.', 'exceto às isentas.', 'desde que tenham empregados.', 'exceto às entidades religiosas.'], gab: 1, com: 'O imune também tem <b>deveres</b>.', ex: ['Vale também para quem não é.', '', 'Elas também são alcançadas.', 'O CTN não exige isso.', 'Elas também são alcançadas.'] },
    { id: 'hb-fcc06', b: 'FCC', tipo: 'ME', s: 'sig', d: 2, k: 'hb-c5', l: ['b198'], pg: 'cccc-', q: 'É vedada à Fazenda Pública a divulgação de informação, obtida em razão do ofício, sobre',
      alt: ['inscrição em dívida ativa.', 'parcelamento.', 'representação fiscal para fins penais.', 'imunidade de pessoa jurídica.', 'a situação financeira do sujeito passivo.'], gab: 4, com: 'As outras informações da lista são <b>liberadas</b>.', ex: ['Ela pode ser divulgada.', 'Ele pode ser divulgado.', 'Ela pode ser divulgada.', 'Ela pode ser divulgada.', ''] },
    { id: 'hb-fcc07', b: 'FCC', tipo: 'ME', s: 'div', d: 2, k: 'hb-c9', l: ['b203'], pg: 'cc-cc', q: 'A omissão de requisito obrigatório no termo de inscrição em dívida ativa é causa de',
      alt: ['isenção do devedor.', 'extinção do tributo.', 'nulidade da inscrição.', 'prisão do servidor.', 'aumento da multa.'], gab: 2, com: 'Ela pode ser <b>corrigida</b> até a decisão de primeira instância.', ex: ['Isenção depende de lei.', 'O defeito é da inscrição.', '', 'O CTN não prevê isso.', 'O CTN não prevê isso.'] },
    { id: 'hb-fcc08', b: 'FCC', tipo: 'ME', s: 'fis', d: 2, k: 'hb-c2', l: ['b196'], pg: '-cccc', q: 'O documento que precede a fiscalização deve indicar, entre outras informações,',
      alt: ['o período a ser examinado.', 'o nome do denunciante.', 'o valor da multa já decidida.', 'a pena criminal cabível.', 'a lista de outros devedores.'], gab: 0, com: 'Assim, o contribuinte sabe o <b>alcance</b> do trabalho.', ex: ['', 'O CTN não exige isso.', 'A fiscalização ainda vai começar.', 'O CTN não exige isso.', 'O CTN não exige isso.'] }
  ]
});
})();
