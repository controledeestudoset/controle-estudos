/* Central de Estudos — Direito Constitucional › Teoria da Constituição. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';
centralAdd({
  id: 'const-teoria', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, arts. 5º, § 1º, e 60, conferidos no Planalto; sentidos, classificações, eficácia, poder constituinte e recepção em resumo nosso, conferidos em material de estudo; casos e questões próprios',
  resumo: [
    { t: '📖 Sentidos de Constituição', ini: 'a Constituição é a lei mais importante do país. Autores a explicam de jeitos diferentes.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Sentido</th><th>Autor</th><th>Ideia</th></tr></thead><tbody>
      <tr><td><b>Sociológico</b></td><td><b>Lassalle</b></td><td>Soma dos <b>fatores reais de poder</b></td></tr>
      <tr><td><b>Político</b></td><td><b>Schmitt</b></td><td><b>Decisão</b> política fundamental</td></tr>
      <tr><td><b>Jurídico</b></td><td><b>Kelsen</b></td><td><b>Norma</b> superior às outras</td></tr></tbody></table></div>
      <p><b>Lassalle:</b> se o papel não combina com o poder real, vira só uma <b>folha de papel</b>.</p>
      <p><b>Schmitt</b> separa <b>Constituição</b> (o que é fundamental) de <b>lei constitucional</b> (o resto que está no texto).</p>
      <p><b>Supremacia:</b> a Constituição está no <b>topo</b>. Toda lei precisa respeitá-la.</p>` },
    { t: '🏷️ Classificações', ini: 'dá para classificar uma Constituição por origem, forma e facilidade de mudar.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Critério</th><th>A de 1988 é</th><th>O oposto</th></tr></thead><tbody>
      <tr><td><b>Origem</b></td><td><b>Promul&shy;gada</b> (popular)</td><td>Outorgada (imposta)</td></tr>
      <tr><td><b>Forma</b></td><td><b>Escrita</b></td><td>Não escrita</td></tr>
      <tr><td><b>Elaboração</b></td><td><b>Dogmática</b></td><td>Histórica</td></tr>
      <tr><td><b>Mudança</b></td><td><b>Rígida</b></td><td>Flexível</td></tr>
      <tr><td><b>Extensão</b></td><td><b>Analítica</b> (longa)</td><td>Sintética (curta)</td></tr>
      <tr><td><b>Conteúdo</b></td><td><b>Formal</b></td><td>Material</td></tr></tbody></table></div>
      <p><b>Rígida</b> não é <b>imutável</b>: ela muda, mas por um caminho <b>mais difícil</b> que o da lei comum.</p>
      <p><b>Formal:</b> é constitucional tudo o que <b>está no texto</b>, qualquer que seja o assunto.</p>
      <p><b>Semirrígida:</b> uma parte muda fácil e outra, difícil. Exemplo: a de <b>1824</b>.</p>
      <p><b>Dirigente:</b> a de 1988 também traça <b>metas</b> para o Estado.</p>` },
    { t: '⚡ Eficácia das normas', ini: 'algumas normas funcionam na hora. Outras precisam de uma lei para funcionar por completo.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Eficácia</th><th>Aplica já?</th><th>A lei pode</th></tr></thead><tbody>
      <tr><td><b>Plena</b></td><td><b>Sim</b></td><td><b>Não</b> reduz</td></tr>
      <tr><td><b>Contida</b></td><td><b>Sim</b></td><td><b>Reduzir</b></td></tr>
      <tr><td><b>Limitada</b></td><td><b>Não</b> por inteiro</td><td><b>Completar</b></td></tr></tbody></table></div>
      <p><b>Exemplo de contida:</b> a liberdade de profissão. Todos podem trabalhar, mas a lei pode exigir <b>qualificação</b>.</p>
      <p><b>Exemplo de limitada:</b> o direito de greve do <b>servidor</b>, que depende de lei.</p>
      <p><b>A limitada se divide em duas:</b></p>
      <ul><li><b>organizativa:</b> manda criar um órgão ou uma estrutura;</li><li><b>programática:</b> traça uma <b>meta</b> do Estado.</li></ul>
      <p><b>Cuidado:</b> a limitada já produz <b>algum efeito</b>. Ela <b>revoga</b> lei antiga contrária e <b>impede</b> lei nova contrária.</p>` },
    { t: '🛠️ Poder constituinte', ini: 'alguém precisa ter o poder de fazer a Constituição. Outro poder só faz reformas nela.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Originário</th><th>Derivado</th></tr></thead><tbody>
      <tr><td><b>Faz</b></td><td>Uma <b>nova</b> Cons&shy;tituição</td><td><b>Muda</b> ou completa</td></tr>
      <tr><td><b>Limites</b></td><td><b>Sem</b> limite jurídico</td><td><b>Com</b> limites</td></tr>
      <tr><td><b>Natureza</b></td><td><b>Inicial</b> e político</td><td><b>Subor&shy;dinado</b> e jurídico</td></tr></tbody></table></div>
      <p><b>Quem é o dono do poder?</b> O <b>povo</b>.</p>
      <p><b>Derivado reformador:</b> faz as <b>emendas</b>.</p>
      <p><b>Derivado decorrente:</b> os <b>estados</b> fazem as suas Constituições.</p>
      <p><b>Mutação constitucional:</b> muda o <b>sentido</b>, sem mudar o <b>texto</b>. É o poder constituinte <b>difuso</b>.</p>
      <p><b>Limites da emenda:</b></p>
      <ul><li><b>votação:</b> 2 turnos em cada Casa, com <b>3/5</b> dos votos;</li><li><b>momento:</b> não pode haver emenda durante <b>intervenção federal</b>, estado de <b>defesa</b> ou de <b>sítio</b>;</li><li><b>assunto:</b> as <b>cláusulas pétreas</b>.</li></ul>
      <p><b>Cláusulas pétreas:</b> federação; voto direto, secreto, universal e periódico; separação dos Poderes; direitos e garantias individuais.</p>` },
    { t: '🔄 Nova Constituição e interpretação', ini: 'quando nasce uma Constituição, o que acontece com as leis antigas?', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Norma antiga</th><th>O que ocorre</th></tr></thead><tbody>
      <tr><td><b>Constituição</b> anterior</td><td><b>Revogada</b> por inteiro</td></tr>
      <tr><td>Lei <b>compatível</b></td><td><b>Recep&shy;cionada</b>: continua</td></tr>
      <tr><td>Lei <b>incompatível</b></td><td><b>Revogada</b></td></tr></tbody></table></div>
      <p><b>Só importa o conteúdo.</b> O tipo de norma pode ser outro. Exemplo: o <b>Código Tributário</b> nasceu como lei ordinária e hoje vale como <b>lei complementar</b> nas normas gerais.</p>
      <p><b>Repristinação:</b> lei já revogada <b>não volta sozinha</b>. Só volta se houver previsão <b>expressa</b>.</p>
      <p><b>Princípios para interpretar:</b></p>
      <ul><li><b>Unidade:</b> ler a Constituição como um <b>todo</b>.</li><li><b>Concordância prática:</b> no conflito, <b>harmonizar</b>, sem anular um dos direitos.</li><li><b>Máxima efetividade:</b> dar à norma o <b>maior efeito</b>.</li><li><b>Interpretação conforme:</b> a <b>lei</b> tem vários sentidos; escolhe-se o que <b>combina</b> com a Constituição.</li></ul>` }
  ],
  bizus: ['Lassalle, poder real; Schmitt, decisão; Kelsen, norma.', 'A de 1988: promulgada, escrita, dogmática, rígida, analítica e formal.', 'Contida: a lei reduz. Limitada: a lei completa.', 'Originário cria sem limite; derivado reforma com limite.', 'Recepção olha o conteúdo, e não a forma.'],
  jogos: [
    { id: 'zi-j1', tipo: 'liga', t: 'De quem é a ideia?', op: ['Lassalle', 'Schmitt', 'Kelsen'], itens: [
      { q: 'Decisão política fundamental', r: 1, e: 'É o sentido político.' }, { q: 'Norma superior às outras', r: 2, e: 'É o sentido jurídico.' }, { q: 'Fatores reais de poder', r: 0, e: 'É o sentido sociológico.' }] },
    { id: 'zi-j2', tipo: 'liga', t: 'A Constituição de 1988 é assim?', op: ['É', 'Não é'], itens: [
      { q: 'Outorgada', r: 1, e: 'Ela foi promulgada.' }, { q: 'Rígida', r: 0, e: 'A emenda é mais difícil que a lei.' }] },
    { id: 'zi-j3', tipo: 'liga', t: 'Contida ou limitada?', op: ['Contida', 'Limitada'], itens: [
      { q: 'Precisa de lei para funcionar por completo', r: 1, e: 'A lei completa.' }, { q: 'Vale já, mas a lei pode reduzir', r: 0, e: 'A lei restringe.' }] },
    { id: 'zi-j4', tipo: 'liga', t: 'Originário ou derivado?', op: ['Originário', 'Derivado'], itens: [
      { q: 'Aprovar uma emenda', r: 1, e: 'É o reformador.' }, { q: 'Fazer uma nova Constituição', r: 0, e: 'Inaugura a ordem jurídica.' }] },
    { id: 'zi-j5', tipo: 'liga', t: 'O que ocorre com a norma antiga?', op: ['Continua', 'É revogada'], itens: [
      { q: 'Lei com conteúdo contrário', r: 1, e: 'Não foi recepcionada.' }, { q: 'Lei com conteúdo compatível', r: 0, e: 'Foi recepcionada.' }] }
  ],
  fonte: {
    p1: { r: 'CF, art. 5º, § 1º', u: C, t: '§ 1º As normas definidoras dos direitos e garantias fundamentais têm <b>aplicação imediata</b>.' },
    p60: { r: 'CF, art. 60, §§ 1º, 2º e 4º', u: C, t: '§ 1º A Constituição não poderá ser emendada na vigência de <b>intervenção federal, de estado de defesa ou de estado de sítio</b>. § 2º A proposta será discutida e votada em <b>cada Casa</b> do Congresso Nacional, em <b>dois turnos</b>, considerando-se aprovada se obtiver, em ambos, <b>três quintos</b> dos votos dos respectivos membros. […] § 4º Não será objeto de deliberação a proposta de emenda <b>tendente a abolir</b>: I - a forma federativa de Estado; II - o voto direto, secreto, universal e periódico; III - a separação dos Poderes; IV - os direitos e garantias individuais.' }
  },
  lei: [[], [], ['p1'], ['p60'], []],
  subs: [['sen', 'Sentidos'], ['cla', 'Classificações'], ['efi', 'Eficácia das normas'], ['pod', 'Poder constituinte'], ['nov', 'Nova Constituição e interpretação']],
  tec: [],
  cards: [
    { id: 'zi-c1', f: 'Lassalle, Schmitt e Kelsen: qual sentido?', v: '• Lassalle: <b>sociológico</b><br>• Schmitt: <b>político</b><br>• Kelsen: <b>jurídico</b>' },
    { id: 'zi-c2', f: 'Constituição de 1988: origem?', v: '<b>Promulgada</b><br>Com participação popular' },
    { id: 'zi-c3', f: 'O que é Constituição rígida?', v: 'Muda por processo <b>mais difícil</b> que o da lei' },
    { id: 'zi-c4', f: 'Constituição formal × material?', v: '• Formal: o que está no <b>texto</b><br>• Material: importa o <b>assunto</b>' },
    { id: 'zi-c5', f: 'Analítica × sintética?', v: '• Analítica: <b>longa</b><br>• Sintética: <b>curta</b>' },
    { id: 'zi-c6', f: 'Eficácia plena × contida?', v: 'As duas valem já<br>• Contida: a lei pode <b>reduzir</b>' },
    { id: 'zi-c7', f: 'O que é eficácia limitada?', v: 'Depende de lei para o efeito <b>completo</b>' },
    { id: 'zi-c8', f: 'Norma limitada já produz efeito?', v: '<b>Sim</b><br>Revoga e impede lei <b>contrária</b>' },
    { id: 'zi-c9', f: 'O que é norma programática?', v: 'Traça uma <b>meta</b> para o Estado' },
    { id: 'zi-c10', f: 'Originário × derivado?', v: '• Originário: <b>sem</b> limite jurídico<br>• Derivado: <b>com</b> limites' },
    { id: 'zi-c11', f: 'O que é o poder derivado decorrente?', v: 'Os <b>estados</b> fazem as suas Constituições' },
    { id: 'zi-c12', f: 'O que é mutação constitucional?', v: 'Muda o <b>sentido</b>, sem mudar o <b>texto</b>' },
    { id: 'zi-c13', f: 'Quais são as cláusulas pétreas?', v: '• Federação<br>• Voto direto, secreto, universal e periódico<br>• Separação dos Poderes<br>• Direitos individuais' },
    { id: 'zi-c14', f: 'Quando não pode haver emenda?', v: '• Intervenção federal<br>• Estado de defesa<br>• Estado de sítio' },
    { id: 'zi-c15', f: 'O que é recepção?', v: 'Lei antiga com <b>conteúdo</b> compatível continua' },
    { id: 'zi-c16', f: 'Lei revogada volta sozinha?', v: '<b>Não</b><br>Precisa de previsão <b>expressa</b>' },
    { id: 'zi-c17', f: 'O que é interpretação conforme?', v: 'Escolher o sentido da <b>lei</b> que combina com a Constituição' },
    { id: 'zi-c18', f: 'O que é concordância prática?', v: '<b>Harmonizar</b> direitos em conflito' }
  ],
  questoes: [
    { id: 'zi-ce01', b: 'Cebraspe', tipo: 'CE', s: 'sen', d: 3, k: 'zi-c1', pg: 'c', q: 'Para Kelsen, a Constituição é a soma dos fatores reais de poder que existem na sociedade.', gab: 'E', x: ['Kelsen', 'Lassalle'], com: '<b>O correto seria:</b> é o sentido <b>sociológico</b>.' },
    { id: 'zi-ce02', b: 'Cebraspe', tipo: 'CE', s: 'cla', d: 2, k: 'zi-c3', pg: 'x', q: 'A Constituição de 1988 é rígida e, por isso, não pode ser alterada.', gab: 'E', x: ['não pode ser alterada', 'só pode ser alterada por processo mais difícil que o das leis'], com: '<b>O correto seria:</b> rígida não quer dizer <b>imutável</b>.' },
    { id: 'zi-ce03', b: 'Cebraspe', tipo: 'CE', s: 'cla', d: 3, k: 'zi-c4', q: 'Em uma Constituição formal, são constitucionais todas as normas do seu texto, qualquer que seja o assunto.', gab: 'C', com: 'Na <b>material</b>, importa o conteúdo.' },
    { id: 'zi-ce04', b: 'Cebraspe', tipo: 'CE', s: 'efi', d: 3, k: 'zi-c6', q: 'A norma de eficácia contida produz todos os efeitos desde logo, mas pode ser restringida por lei.', gab: 'C', com: 'Exemplo: a liberdade de <b>profissão</b>.' },
    { id: 'zi-ce05', b: 'Cebraspe', tipo: 'CE', s: 'efi', d: 3, k: 'zi-c8', pg: 'i', q: 'A norma de eficácia limitada não produz nenhum efeito antes da lei que a completa.', gab: 'E', x: ['não produz nenhum efeito', 'já produz algum efeito'], com: '<b>O correto seria:</b> ela <b>revoga</b> a lei antiga contrária e impede lei nova contrária.' },
    { id: 'zi-ce06', b: 'Cebraspe', tipo: 'CE', s: 'pod', d: 3, k: 'zi-c12', q: 'Na mutação constitucional, o sentido da norma muda sem alteração do texto.', gab: 'C', com: 'Já a <b>emenda</b> altera o texto.' },
    { id: 'zi-ce07', b: 'Cebraspe', tipo: 'CE', s: 'pod', d: 3, k: 'zi-c14', l: ['p60'], q: 'A Constituição não pode ser emendada durante o estado de sítio.', gab: 'C', com: 'O mesmo vale para o estado de <b>defesa</b> e a <b>intervenção federal</b>.' },
    { id: 'zi-ce08', b: 'Cebraspe', tipo: 'CE', s: 'nov', d: 3, k: 'zi-c15', pg: 'r', q: 'A recepção de uma lei antiga pela nova Constituição exige compatibilidade de forma e de conteúdo.', gab: 'E', x: ['de forma e de conteúdo', 'apenas de conteúdo'], com: '<b>O correto seria:</b> o <b>tipo</b> da norma pode ser outro na nova ordem.' },
    { id: 'zi-ce09', b: 'Cebraspe', tipo: 'CE', s: 'nov', d: 3, k: 'zi-c16', q: 'A lei revogada por uma Constituição não volta a valer sozinha com a chegada de outra Constituição.', gab: 'C', com: 'A <b>repristinação</b> exige previsão expressa.' },
    { id: 'zi-fgv01', b: 'FGV', tipo: 'ME', s: 'efi', d: 3, k: 'zi-c7', pg: 'cc-cc', q: 'A Constituição manda que a lei crie um novo conselho e defina as suas regras. Sem essa lei, o conselho não funciona. A norma tem eficácia:',
      alt: ['plena;', 'contida;', 'limitada;', 'exaurida;', 'absoluta.'], gab: 2, com: 'Ela depende de lei para o efeito <b>completo</b>.', ex: ['A plena não depende de lei.', 'A contida vale já, e a lei pode reduzi-la.', '', 'A exaurida já cumpriu o seu papel.', 'A absoluta não depende de lei.'] },
    { id: 'zi-fgv02', b: 'FGV', tipo: 'ME', s: 'pod', d: 3, k: 'zi-c13', l: ['p60'], pg: '-cccc', q: 'Uma proposta de emenda pretende tornar o voto indireto nas eleições para governador. Essa proposta:',
      alt: ['não pode ser objeto de deliberação;', 'pode ser aprovada por três quintos dos votos;', 'pode ser aprovada, se houver plebiscito;', 'pode ser aprovada por maioria absoluta;', 'só pode ser proposta pelo presidente.'], gab: 0, com: 'O voto <b>direto</b> é cláusula pétrea.', ex: ['', 'O assunto está proibido para emendas.', 'O plebiscito não afasta a proibição.', 'O assunto está proibido para emendas.', 'A autoria não muda a proibição.'] },
    { id: 'zi-fgv03', b: 'FGV', tipo: 'ME', s: 'pod', d: 3, k: 'zi-c10', pg: 'ccc-c', q: 'Depois de uma revolução, uma assembleia eleita pelo povo escreveu uma nova Constituição, que mudou a forma de governo. Esse poder constituinte é:',
      alt: ['derivado reformador;', 'derivado decorrente;', 'difuso;', 'originário;', 'subordinado.'], gab: 3, com: 'Ele <b>inaugura</b> uma nova ordem jurídica.', ex: ['O reformador faz emendas.', 'O decorrente é o dos estados.', 'O difuso muda o sentido, e não o texto.', '', 'O originário não se subordina à ordem anterior.'] },
    { id: 'zi-fgv04', b: 'FGV', tipo: 'ME', s: 'nov', d: 3, k: 'zi-c17', pg: 'c-ccc', q: 'Uma lei permite duas leituras. Uma delas contraria a Constituição, e a outra não. O tribunal manteve a lei e fixou a leitura compatível. A técnica usada foi a:',
      alt: ['repristinação;', 'interpretação conforme a Constituição;', 'mutação constitucional;', 'recepção;', 'emenda.'], gab: 1, com: 'O objetivo é <b>preservar</b> a lei.', ex: ['Ela trata da volta de lei revogada.', '', 'Ela muda o sentido da própria Constituição.', 'Ela trata de lei anterior à Constituição.', 'Ela muda o texto constitucional.'] },
    { id: 'zi-fgv05', b: 'FGV', tipo: 'ME', s: 'nov', d: 3, k: 'zi-c18', pg: 'cccc-', q: 'Um jornal quer publicar uma notícia, e uma pessoa citada pede proteção à sua intimidade. O juiz buscou uma solução que preservasse parte dos dois direitos. Ele aplicou o princípio da:',
      alt: ['rigidez;', 'supremacia do direito mais antigo;', 'hierarquia entre direitos fundamentais;', 'anterioridade;', 'concordância prática.'], gab: 4, com: 'Nenhum dos direitos foi <b>anulado</b>.', ex: ['Ela trata da forma de mudar a Constituição.', 'Esse princípio não existe.', 'Não há hierarquia fixa entre eles.', 'Ela não resolve conflito entre direitos.', ''] },
    { id: 'zi-fgv06', b: 'FGV', tipo: 'ME', s: 'pod', d: 3, k: 'zi-c11', pg: 'cc-cc', q: 'Um estado da Federação aprovou a sua própria Constituição, seguindo os princípios da Constituição Federal. Ele exerceu o poder constituinte:',
      alt: ['originário;', 'difuso;', 'derivado decorrente;', 'derivado reformador;', 'inicial.'], gab: 2, com: 'O estado tem limites na Constituição <b>Federal</b>.', ex: ['Esse poder não teria limites jurídicos.', 'O difuso muda o sentido sem mudar o texto.', '', 'O reformador altera a Constituição Federal.', 'Inicial é o originário.'] },
    { id: 'zi-fgv07', b: 'FGV', tipo: 'ME', s: 'cla', d: 3, k: 'zi-c2', pg: '-cccc', q: 'Um governante escreveu sozinho uma Constituição e a impôs ao país, sem participação do povo. Quanto à origem, ela é:',
      alt: ['outorgada;', 'promulgada;', 'rígida;', 'dogmática;', 'analítica.'], gab: 0, com: 'A de 1988 é o <b>oposto</b>.', ex: ['', 'A promulgada tem participação popular.', 'Rigidez trata da forma de mudar o texto.', 'Esse critério é o modo de elaboração.', 'Esse critério é a extensão.'] },
    { id: 'zi-fcc01', b: 'FCC', tipo: 'ME', s: 'cla', d: 2, k: 'zi-c5', pg: 'ccc-c', q: 'Quanto à extensão, a Constituição de 1988, que trata de muitos assuntos em detalhes, é',
      alt: ['sintética.', 'outorgada.', 'flexível.', 'analítica.', 'histórica.'], gab: 3, com: 'Ela é <b>longa</b> e detalhada.', ex: ['A sintética é curta.', 'Esse critério é a origem.', 'Esse critério é a forma de mudar.', '', 'Esse critério é o modo de elaboração.'] },
    { id: 'zi-fcc02', b: 'FCC', tipo: 'ME', s: 'sen', d: 2, k: 'zi-c1', pg: 'c-ccc', q: 'A ideia de Constituição como decisão política fundamental é de',
      alt: ['Hans Kelsen.', 'Carl Schmitt.', 'Montesquieu.', 'Ferdinand Lassalle.', 'John Locke.'], gab: 1, com: 'É o sentido <b>político</b>.', ex: ['Ele defende o sentido jurídico.', '', 'Ele é lembrado pela separação dos Poderes.', 'Ele defende o sentido sociológico.', 'Ele é lembrado pelos direitos naturais.'] },
    { id: 'zi-fcc03', b: 'FCC', tipo: 'ME', s: 'efi', d: 2, k: 'zi-c9', pg: 'cccc-', q: 'As normas que traçam metas para a atuação do Estado são chamadas de',
      alt: ['transitórias.', 'organizativas.', 'plenas.', 'contidas.', 'programáticas.'], gab: 4, com: 'São um tipo de norma de eficácia <b>limitada</b>.', ex: ['Elas regulam a passagem de um regime a outro.', 'Elas tratam de órgãos e estruturas.', 'Elas não dependem de lei.', 'Elas valem já e podem ser reduzidas.', ''] },
    { id: 'zi-fcc04', b: 'FCC', tipo: 'ME', s: 'pod', d: 2, k: 'zi-c13', l: ['p60'], pg: 'cc-cc', q: 'É cláusula pétrea',
      alt: ['a forma republicana de governo.', 'o sistema presidencialista.', 'a forma federativa de Estado.', 'o número de deputados.', 'o voto obrigatório.'], gab: 2, com: 'A lista está no <b>art. 60, § 4º</b>.', ex: ['Ela não está nessa lista.', 'Ele não está nessa lista.', '', 'Ele não está nessa lista.', 'A obrigação de votar não está nessa lista.'] },
    { id: 'zi-fcc05', b: 'FCC', tipo: 'ME', s: 'pod', d: 3, k: 'zi-c10', pg: '-cccc', q: 'É característica do poder constituinte originário ser',
      alt: ['juridicamente ilimitado.', 'condicionado.', 'subordinado.', 'exercido só por emendas.', 'próprio dos estados.'], gab: 0, com: 'Ele <b>não se prende</b> ao direito anterior.', ex: ['', 'Essa é a característica do derivado.', 'Essa é a característica do derivado.', 'As emendas são do derivado.', 'O dos estados é o decorrente.'] },
    { id: 'zi-fcc06', b: 'FCC', tipo: 'ME', s: 'efi', d: 3, k: 'zi-c6', pg: 'ccc-c', q: 'Uma norma constitucional garante um direito desde já e permite que a lei imponha condições. Sua eficácia é',
      alt: ['limitada.', 'programática.', 'organizativa.', 'contida.', 'nula.'], gab: 3, com: 'A lei pode <b>reduzir</b> o alcance.', ex: ['A limitada precisa de lei para se completar.', 'Ela traça metas.', 'Ela trata de órgãos.', '', 'A norma já produz efeitos.'] },
    { id: 'zi-fcc07', b: 'FCC', tipo: 'ME', s: 'nov', d: 3, k: 'zi-c15', pg: 'c-ccc', q: 'O Código Tributário Nacional, criado como lei ordinária, vale hoje, nas normas gerais, como lei complementar. Isso se explica pela',
      alt: ['repristinação.', 'recepção.', 'mutação.', 'emenda.', 'outorga.'], gab: 1, com: 'O <b>conteúdo</b> era compatível com a nova ordem.', ex: ['Ela trata da volta de lei revogada.', '', 'Ela muda o sentido da Constituição.', 'Ela altera o texto constitucional.', 'Ela trata da origem da Constituição.'] },
    { id: 'zi-fcc08', b: 'FCC', tipo: 'ME', s: 'cla', d: 1, k: 'zi-c3', pg: 'cccc-', q: 'A Constituição que exige, para ser alterada, processo mais difícil que o das leis comuns é',
      alt: ['costumeira.', 'flexível.', 'outorgada.', 'sintética.', 'rígida.'], gab: 4, com: 'É o caso da Constituição de <b>1988</b>.', ex: ['Esse critério é a forma.', 'A flexível muda como uma lei comum.', 'Esse critério é a origem.', 'Esse critério é a extensão.', ''] }
  ]
});
})();
