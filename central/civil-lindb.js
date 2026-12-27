/* Central de Estudos — Direito Civil › LINDB. Conteúdo autoral; ids FIXOS. */
(() => {
const N = 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del4657compilado.htm', L = 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp95.htm', C = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';
centralAdd({
  id: 'civil-lindb', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'LINDB (DL 4.657/1942), arts. 1º a 30, LC 95/1998, art. 8º, e Constituição, art. 105, I, “i”, conferidos no Planalto; doutrina conferida em material de estudo; situações próprias',
  resumo: [
    { t: '🗓️ Quando a lei começa a valer', ini: 'publicar não é o mesmo que valer. Quase sempre há um tempo para as pessoas conhecerem a lei.', h: `
      <p>O tempo entre publicar e valer se chama <b>vacatio legis</b>. Vale o prazo que a lei trouxer. Se ela <b>nada disser</b>:</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Lugar</th><th>Começa a valer</th></tr></thead><tbody>
      <tr><td><b>Brasil</b></td><td><b>45 dias</b> depois de publicada</td></tr>
      <tr><td><b>Exterior</b></td><td><b>3 meses</b> depois de publicada</td></tr></tbody></table></div>
      <p><b>Contagem da vacatio:</b> conte o dia da <b>publicação</b> e o <b>último dia</b>. A lei vale no dia <b>seguinte</b>.</p>
      <p><b>Correção do texto:</b></p>
      <ul><li>antes de valer: o prazo <b>recomeça</b>;</li><li>depois de valer: é <b>lei nova</b>.</li></ul>` },
    { t: '♻️ Quando a lei deixa de valer', ini: 'a lei vale até que outra a mude ou a revogue. A exceção é a lei com prazo marcado.', h: `
      <p><b>A lei nova revoga a antiga quando:</b></p>
      <ul><li><b>declara</b> isso;</li><li>é <b>incompatível</b> com ela;</li><li>regula a matéria <b>por inteiro</b>.</li></ul>
      <p><b>Disposições a par das já existentes:</b> a lei nova que só as acrescenta <b>não revoga nem modifica</b> a antiga.</p>
      <p><b>Repristinação</b> é a volta da lei revogada. Ela <b>não é automática</b>: só ocorre se a lei disser.</p>
      <p><b>Ex.:</b> a lei B revogou a A. Depois, a C revogou a B. A lei A <b>não volta</b>, salvo se a C mandar.</p>` },
    { t: '🧩 Aplicação e lacunas', ini: 'o juiz não pode deixar de decidir porque a lei não previu o caso.', h: `
      <p><b>Se a lei for omissa</b>, o juiz usa:</p>
      <ul><li><b>analogia</b>;</li><li><b>costumes</b>;</li><li><b>princípios gerais de direito</b>.</li></ul>
      <p><b>Equidade não está nessa lista.</b></p>
      <p><b>Ao aplicar a lei:</b> o juiz atende aos <b>fins sociais</b> e ao <b>bem comum</b>.</p>
      <p><b>Não conhecer a lei</b> não autoriza descumpri-la.</p>
      <p><b>Lei nova:</b> tem efeito imediato e geral, mas respeita:</p>
      <ul><li><b>ato jurídico perfeito</b>: já consumado pela lei da época;</li><li><b>direito adquirido</b>: o titular já pode exercer;</li><li><b>coisa julgada</b>: decisão de que <b>não cabe mais recurso</b>.</li></ul>` },
    { t: '🌍 Lei no espaço', ini: 'quando o caso envolve outro país, a LINDB diz qual lei usar.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Assunto</th><th>Lei aplicável</th></tr></thead><tbody>
      <tr><td><b>Personalidade, nome, capacidade e família</b></td><td>Do <b>domicílio</b> da pessoa</td></tr>
      <tr><td><b>Bens</b></td><td>De onde eles <b>estão</b></td></tr>
      <tr><td><b>Obrigações</b></td><td>De onde foram <b>constituídas</b></td></tr>
      <tr><td><b>Sucessão</b></td><td>Do <b>domicílio do falecido</b></td></tr></tbody></table></div>
      <p><b>Contrato:</b> considera-se feito onde <b>reside o proponente</b>.</p>
      <p><b>Imóvel no Brasil:</b> só a Justiça <b>brasileira</b> julga ações sobre ele.</p>
      <p><b>Sentença estrangeira:</b> quem homologa é o <b>STJ</b>, pela Constituição. O texto da LINDB ainda cita o STF.</p>` },
    { t: '🏛️ Regras para decisões públicas', ini: 'desde 2018, a LINDB também orienta quem decide sobre atos do governo.', h: `
      <ul><li><b>Consequências práticas:</b> não se decide só com base em <b>valores abstratos</b>.</li><li><b>Invalidou um ato?</b> A decisão indica de modo expresso as <b>consequências</b>.</li><li><b>Gestão pública:</b> consideram-se as <b>dificuldades reais</b> do gestor.</li><li><b>Interpretação nova</b> que cria dever: exige <b>transição</b>, quando indispensável.</li><li><b>Situação já concluída:</b> julga-se pelas orientações da <b>época</b>.</li></ul>
      <p><b>Agente público:</b> responde pessoalmente por decisão ou opinião técnica só com <b>dolo ou erro grosseiro</b>.</p>
      <p>Essas regras valem nas esferas <b>administrativa, controladora e judicial</b>.</p>` }
  ],
  bizus: ['Aqui, 45 dias; lá fora, 3 meses.', 'Lei morta não ressuscita sozinha.', 'Lacuna é ACP: analogia, costumes, princípios.', 'Pessoa, domicílio. Bem, onde está. Contrato, onde nasceu.', 'Agente responde por dolo ou erro grosseiro.'],
  jogos: [
    { id: 'xn-j1', tipo: 'liga', t: 'A lei nada disse sobre o prazo', op: ['45 dias', '3 meses'], itens: [
      { q: 'No Brasil', r: 0, e: 'É a regra geral.' }, { q: 'No exterior, quando admitida', r: 1, e: 'O prazo é maior lá fora.' }] },
    { id: 'xn-j2', tipo: 'liga', t: 'O que acontece com a lei antiga?', op: ['É revogada', 'Continua valendo'], itens: [
      { q: 'A nova regula tudo o que ela tratava', r: 0, e: 'É revogação sem precisar declarar.' }, { q: 'A nova só acrescenta regras a par dela', r: 1, e: 'As duas convivem.' }] },
    { id: 'xn-j3', tipo: 'liga', t: 'O que a lei nova respeita?', op: ['Ato jurídico perfeito', 'Coisa julgada'], itens: [
      { q: 'Negócio já consumado pela lei da época', r: 0, e: 'A lei nova não o desfaz.' }, { q: 'Decisão da qual não cabe mais recurso', r: 1, e: 'É a definição da LINDB.' }] },
    { id: 'xn-j4', tipo: 'liga', t: 'Qual lei se aplica?', op: ['Do domicílio', 'De onde está'], itens: [
      { q: 'Capacidade da pessoa', r: 0, e: 'Vale a lei do domicílio dela.' }, { q: 'Imóvel', r: 1, e: 'Vale a lei do lugar do bem.' }] },
    { id: 'xn-j5', tipo: 'liga', t: 'O agente responde pessoalmente?', op: ['Responde', 'Não responde'], itens: [
      { q: 'Parecer com erro grosseiro', r: 0, e: 'Erro grosseiro gera responsabilidade.' }, { q: 'Opinião técnica razoável, depois superada', r: 1, e: 'Faltam dolo e erro grosseiro.' }] }
  ],
  fonte: {
    n1: { r: 'LINDB, art. 1º', u: N, t: 'Artigo 1º <b>Salvo disposição contrária</b>, a lei começa a vigorar em todo o país <b>quarenta e cinco dias</b> depois de oficialmente publicada.<br>§ 1º Nos Estados <b>estrangeiros</b>, a obrigatoriedade da lei brasileira, quando admitida, se inicia <b>três meses</b> depois de oficialmente publicada.<br>§ 3º Se, <b>antes de entrar a lei em vigor</b>, ocorrer nova publicação de seu texto, destinada a correção, o prazo deste artigo e dos parágrafos anteriores <b>começará a correr da nova publicação</b>.<br>§ 4º As correções a texto de lei <b>já em vigor</b> consideram-se <b>lei nova</b>.' },
    l8: { r: 'LC 95/1998, art. 8º, § 1º', u: L, t: 'Artigo 8º […] § 1º A contagem do prazo para entrada em vigor das leis que estabeleçam período de vacância far-se-á com a <b>inclusão da data da publicação e do último dia</b> do prazo, entrando em vigor no <b>dia subseqüente</b> à sua consumação integral.' },
    n2: { r: 'LINDB, art. 2º', u: N, t: 'Artigo 2º Não se destinando à vigência temporária, a lei terá vigor até que outra a <b>modifique ou revogue</b>.<br>§ 1º A lei posterior revoga a anterior quando <b>expressamente o declare</b>, quando seja com ela <b>incompatível</b> ou quando <b>regule inteiramente</b> a matéria de que tratava a lei anterior.<br>§ 2º A lei nova, que estabeleça disposições gerais ou especiais <b>a par das já existentes</b>, não revoga nem modifica a lei anterior.<br>§ 3º Salvo disposição em contrário, a lei revogada <b>não se restaura</b> por ter a lei revogadora perdido a vigência.' },
    n4: { r: 'LINDB, arts. 3º, 4º e 5º', u: N, t: 'Artigo 3º <b>Ninguém se escusa</b> de cumprir a lei, alegando que não a conhece.<br>Artigo 4º Quando a lei for <b>omissa</b>, o juiz decidirá o caso de acordo com a <b>analogia, os costumes e os princípios gerais de direito</b>.<br>Artigo 5º Na aplicação da lei, o juiz atenderá aos <b>fins sociais</b> a que ela se dirige e às exigências do <b>bem comum</b>.' },
    n6: { r: 'LINDB, art. 6º, caput e §§ 1º e 3º', u: N, t: 'Artigo 6º A Lei em vigor terá <b>efeito imediato e geral</b>, respeitados o <b>ato jurídico perfeito, o direito adquirido e a coisa julgada</b>.<br>§ 1º Reputa-se ato jurídico perfeito o <b>já consumado</b> segundo a lei vigente ao tempo em que se efetuou.<br>§ 3º Chama-se coisa julgada ou caso julgado a decisão judicial de que <b>já não caiba recurso</b>.' },
    n7: { r: 'LINDB, arts. 7º a 10 (caputs), 9º, § 2º, e 12, § 1º', u: N, t: 'Artigo 7º A lei do país em que <b>domiciliada a pessoa</b> determina as regras sobre o começo e o fim da <b>personalidade, o nome, a capacidade e os direitos de família</b>.<br>Artigo 8º Para qualificar os <b>bens</b> e regular as relações a eles concernentes, aplicar-se-á a lei do país em que <b>estiverem situados</b>.<br>Artigo 9º Para qualificar e reger as <b>obrigações</b>, aplicar-se-á a lei do país em que se <b>constituirem</b>. […] § 2º A obrigação resultante do <b>contrato</b> reputa-se constituida no lugar em que <b>residir o proponente</b>.<br>Artigo 10. A <b>sucessão</b> por morte ou por ausência obedece à lei do país em que <b>domiciliado o defunto</b> ou o desaparecido, qualquer que seja a natureza e a situação dos bens.<br>Artigo 12 […] § 1º <b>Só à autoridade judiciária brasileira</b> compete conhecer das ações relativas a <b>imóveis situados no Brasil</b>.' },
    c105: { r: 'Constituição, art. 105, I, “i”', u: C, t: 'Artigo 105. Compete ao <b>Superior Tribunal de Justiça</b>:<br>I - processar e julgar, originariamente: […]<br>i) a <b>homologação de sentenças estrangeiras</b> e a concessão de exequatur às cartas rogatórias; (Incluída pela Emenda Constitucional nº 45, de 2004)' },
    n20: { r: 'LINDB, arts. 20 a 24 (caputs)', u: N, t: 'Artigo 20. Nas esferas <b>administrativa, controladora e judicial</b>, não se decidirá com base em <b>valores jurídicos abstratos</b> sem que sejam consideradas as <b>consequências práticas</b> da decisão.<br>Artigo 21. A decisão que […] decretar a <b>invalidação</b> de ato, contrato, ajuste, processo ou norma administrativa deverá indicar de modo expresso suas <b>consequências jurídicas e administrativas</b>.<br>Artigo 22. Na interpretação de normas sobre gestão pública, serão considerados os <b>obstáculos e as dificuldades reais do gestor</b> […].<br>Artigo 23. A decisão […] que estabelecer <b>interpretação ou orientação nova</b> sobre norma de conteúdo indeterminado, impondo novo dever […], deverá prever <b>regime de transição quando indispensável</b> […].<br>Artigo 24. A revisão […] quanto à validade de ato […] cuja produção já se houver completado levará em conta as <b>orientações gerais da época</b> […].' },
    n28: { r: 'LINDB, art. 28', u: N, t: 'Artigo 28. O agente público responderá <b>pessoalmente</b> por suas decisões ou opiniões técnicas em caso de <b>dolo ou erro grosseiro</b>.' }
  },
  lei: [['n1', 'l8'], ['n2'], ['n4', 'n6'], ['n7', 'c105'], ['n20', 'n28']],
  subs: [['vig', 'Início da vigência'], ['rev', 'Revogação e repristinação'], ['apl', 'Aplicação e lacunas'], ['esp', 'Lei no espaço'], ['pub', 'Decisões públicas']],
  tec: [],
  cards: [
    { id: 'xn-c1', f: 'A lei nada disse: quando vale no Brasil?', v: '<b>45 dias</b> depois de publicada' },
    { id: 'xn-c2', f: 'E no exterior, sem prazo na lei?', v: '<b>3 meses</b> depois de publicada' },
    { id: 'xn-c3', f: 'Como contar a vacatio legis?', v: 'Inclua a publicação e o último dia<br>Vale no <b>dia seguinte</b>' },
    { id: 'xn-c4', f: 'Correção do texto antes × depois da vigência?', v: '• Antes: prazo <b>recomeça</b><br>• Depois: <b>lei nova</b>' },
    { id: 'xn-c5', f: 'Quando a lei nova revoga a antiga?', v: '• Declara<br>• É incompatível<br>• Regula <b>tudo</b>' },
    { id: 'xn-c6', f: 'Lei nova com regras a par das antigas?', v: '<b>Não revoga</b> nem modifica' },
    { id: 'xn-c7', f: 'A repristinação é automática?', v: '<b>Não</b><br>A lei precisa dizer' },
    { id: 'xn-c8', f: 'Lei omissa: o que o juiz usa?', v: '• Analogia<br>• Costumes<br>• Princípios gerais de direito' },
    { id: 'xn-c9', f: 'O que a lei nova deve respeitar?', v: '• Ato jurídico perfeito<br>• Direito adquirido<br>• Coisa julgada' },
    { id: 'xn-c10', f: 'O que é ato jurídico perfeito?', v: 'O <b>já consumado</b> pela lei da época' },
    { id: 'xn-c11', f: 'O que é coisa julgada, na LINDB?', v: 'Decisão da qual <b>não cabe mais recurso</b>' },
    { id: 'xn-c12', f: 'Nome e capacidade: qual lei?', v: 'A do <b>domicílio</b> da pessoa' },
    { id: 'xn-c13', f: 'Bens: qual lei?', v: 'A do país onde <b>estão</b>' },
    { id: 'xn-c14', f: 'Contrato internacional entre ausentes: onde se considera feito?', v: 'Onde <b>reside o proponente</b>' },
    { id: 'xn-c15', f: 'Sucessão: qual lei?', v: 'A do <b>domicílio do falecido</b>' },
    { id: 'xn-c16', f: 'Quem homologa sentença estrangeira?', v: 'O <b>STJ</b>' },
    { id: 'xn-c17', f: 'Quando o agente público responde pessoalmente?', v: 'Com <b>dolo ou erro grosseiro</b>' },
    { id: 'xn-c18', f: 'Decisão com base em valores abstratos?', v: 'Deve considerar as <b>consequências práticas</b>' },
    { id: 'xn-c19', f: 'Revisão de ato já concluído: qual orientação?', v: 'A da <b>época</b> do ato' },
    { id: 'xn-c20', f: 'Interpretação nova que cria dever?', v: '<b>Transição</b>, quando indispensável' }
  ],
  questoes: [
    { id: 'xn-ce01', b: 'Cebraspe', tipo: 'CE', s: 'vig', d: 2, k: 'xn-c1', l: ['n1'], pg: 't', q: 'Se a lei nada disser, ela começa a vigorar no Brasil na data da publicação.', gab: 'E', x: ['na data da publicação', 'quarenta e cinco dias depois de publicada'], com: '<b>O correto seria:</b> para valer já na publicação, a lei precisa <b>dizer isso</b>.' },
    { id: 'xn-ce02', b: 'Cebraspe', tipo: 'CE', s: 'apl', d: 2, k: 'xn-c8', l: ['n4'], q: 'Quando a lei for omissa, o juiz decidirá de acordo com a analogia, os costumes e os princípios gerais de direito.', gab: 'C', com: 'O juiz <b>não pode deixar de julgar</b> por falta de lei.' },
    { id: 'xn-ce03', b: 'Cebraspe', tipo: 'CE', s: 'rev', d: 3, k: 'xn-c7', l: ['n2'], pg: 'x', q: 'Se a lei revogadora perde a vigência, a lei que ela revogou volta a valer automaticamente.', gab: 'E', x: ['volta a valer automaticamente', 'não volta a valer, salvo disposição em contrário'], com: '<b>O correto seria:</b> a volta se chama <b>repristinação</b> e precisa estar expressa.' },
    { id: 'xn-ce04', b: 'Cebraspe', tipo: 'CE', s: 'esp', d: 3, k: 'xn-c15', l: ['n7'], q: 'A sucessão por morte obedece à lei do país em que era domiciliado o falecido, qualquer que seja a situação dos bens.', gab: 'C', com: 'O que define a lei é o <b>domicílio</b>, e não o lugar dos bens.' },
    { id: 'xn-ce05', b: 'Cebraspe', tipo: 'CE', s: 'pub', d: 3, k: 'xn-c17', l: ['n28'], q: 'O agente público responde pessoalmente por suas opiniões técnicas em caso de erro grosseiro.', gab: 'C', com: 'Também responde em caso de <b>dolo</b>.' },
    { id: 'xn-ce06', b: 'Cebraspe', tipo: 'CE', s: 'vig', d: 3, k: 'xn-c4', l: ['n1'], pg: 'c', q: 'A correção de texto de lei já em vigor reinicia o prazo de vacância da mesma lei.', gab: 'E', x: ['reinicia o prazo de vacância da mesma lei', 'considera-se lei nova'], com: '<b>O correto seria:</b> o prazo só recomeça quando a correção vem <b>antes</b> da vigência.' },
    { id: 'xn-ce07', b: 'Cebraspe', tipo: 'CE', s: 'apl', d: 3, k: 'xn-c10', l: ['n6'], q: 'Considera-se ato jurídico perfeito o já consumado segundo a lei vigente ao tempo em que se efetuou.', gab: 'C', com: 'A lei nova deve <b>respeitá-lo</b>.' },
    { id: 'xn-ce08', b: 'Cebraspe', tipo: 'CE', s: 'pub', d: 3, k: 'xn-c18', l: ['n20'], q: 'Na esfera judicial, não se decide com base em valores jurídicos abstratos sem considerar as consequências práticas da decisão.', gab: 'C', com: 'A regra vale também para as esferas <b>administrativa</b> e <b>controladora</b>.' },
    { id: 'xn-ce09', b: 'Cebraspe', tipo: 'CE', s: 'esp', d: 2, k: 'xn-c12', l: ['n7'], pg: 't', q: 'A capacidade da pessoa é regida pela lei do país de sua nacionalidade.', gab: 'E', x: ['de sua nacionalidade', 'em que ela é domiciliada'], com: '<b>O correto seria:</b> a LINDB usa o <b>domicílio</b> como critério.' },
    { id: 'xn-fgv01', b: 'FGV', tipo: 'ME', s: 'vig', d: 3, k: 'xn-c3', l: ['l8'], pg: 'kk-kk', q: 'Uma lei foi publicada em 10 de março e fixou prazo de vacância de 10 dias. Ela entrou em vigor em:',
      alt: ['10 de abril;', '19 de março;', '20 de março;', '21 de março;', '24 de abril.'], gab: 2, com: 'Contam-se os dias <b>10 a 19</b>. A lei vale no dia seguinte.', ex: ['Contou um mês, e não dez dias.', 'É o último dia do prazo, e a lei vale no dia seguinte.', '', 'Deixou de contar o dia da publicação.', 'Aplicou os 45 dias, mas a lei fixou outro prazo.'] },
    { id: 'xn-fgv02', b: 'FGV', tipo: 'ME', s: 'rev', d: 3, k: 'xn-c7', l: ['n2'], pg: 'xx-xx', q: 'A Lei 1 foi revogada pela Lei 2. Anos depois, a Lei 3 revogou a Lei 2 e nada disse sobre a Lei 1. A Lei 1:',
      alt: ['voltou a valer no dia da publicação da Lei 3;', 'voltou a valer 45 dias depois da Lei 3;', 'continua revogada;', 'voltou a valer apenas para casos antigos;', 'nunca chegou a ser revogada.'], gab: 2, com: 'A LINDB só admite a volta <b>por disposição expressa</b>.', ex: ['A volta não é automática.', 'A volta não é automática.', '', 'A LINDB não prevê essa regra.', 'A Lei 2 a revogou.'] },
    { id: 'xn-fgv03', b: 'FGV', tipo: 'ME', s: 'rev', d: 3, k: 'xn-c6', l: ['n2'], pg: '-xxxx', q: 'Uma lei geral trata de locação de imóveis. Uma lei nova trouxe regra especial para um tipo de imóvel, sem declarar revogação e sem conflito com a geral. A lei geral:',
      alt: ['continua em vigor, sem modificação;', 'foi revogada em parte;', 'perdeu a vigência por ser mais antiga;', 'foi revogada por inteiro;', 'só vale se a lei nova a confirmar.'], gab: 0, com: 'São disposições <b>a par das já existentes</b>.', ex: ['', 'A lei nova só acrescentou regra.', 'O tempo, sozinho, não revoga a lei.', 'Não houve incompatibilidade nem regulação total.', 'A confirmação não é exigida.'] },
    { id: 'xn-fgv04', b: 'FGV', tipo: 'ME', s: 'apl', d: 3, k: 'xn-c9', l: ['n6'], pg: 'xxx-x', q: 'Em 2020, Ana concluiu a venda de um bem conforme a lei da época. Em 2024, uma lei nova passou a exigir outro documento para esse tipo de venda. A venda de Ana:',
      alt: ['fica suspensa até a entrega do documento;', 'tornou-se nula, pois falta o documento;', 'depende de nova assinatura das partes;', 'continua válida, pois já estava consumada;', 'só vale se houver sentença confirmando.'], gab: 3, com: 'É <b>ato jurídico perfeito</b>.', ex: ['A LINDB protege o ato já consumado.', 'A lei nova respeita o ato já consumado.', 'A LINDB protege o ato já consumado.', '', 'A sentença não é exigida.'] },
    { id: 'xn-fgv05', b: 'FGV', tipo: 'ME', s: 'esp', d: 3, k: 'xn-c13', l: ['n7'], pg: 'x-xxx', q: 'Um francês domiciliado na Itália é dono de um terreno em Goiás. Para regular as relações sobre esse terreno, aplica-se a lei:',
      alt: ['francesa, por ser a da nacionalidade do dono;', 'brasileira, por ser a do lugar do bem;', 'que o dono escolher;', 'mais favorável ao dono;', 'italiana, por ser a do domicílio do dono.'], gab: 1, com: 'Para os <b>bens</b>, vale o lugar em que estão.', ex: ['A nacionalidade não define a lei dos bens.', '', 'A LINDB já define a lei.', 'A LINDB não usa esse critério aqui.', 'O domicílio não define a lei do imóvel.'] },
    { id: 'xn-fgv06', b: 'FGV', tipo: 'ME', s: 'esp', d: 3, k: 'xn-c14', l: ['n7'], pg: 'xxxx-', q: 'Uma empresa residente em Portugal enviou proposta a uma empresa de São Paulo, que aceitou por carta. Pela LINDB, a obrigação do contrato considera-se constituída:',
      alt: ['no Brasil, onde houve a aceitação;', 'no país escolhido depois pelo juiz;', 'nos dois países ao mesmo tempo;', 'no país em que o pagamento for feito;', 'em Portugal.'], gab: 4, com: 'O <b>proponente</b> reside em Portugal.', ex: ['O critério é a residência do proponente.', 'A LINDB já define o lugar.', 'A LINDB aponta um só lugar.', 'O critério é a residência do proponente.', ''] },
    { id: 'xn-fgv07', b: 'FGV', tipo: 'ME', s: 'pub', d: 3, k: 'xn-c19', l: ['n20'], pg: 'xx-xx', q: 'Em 2015, um órgão assinou um contrato seguindo a orientação geral vigente. O contrato foi todo cumprido. Em 2022, a orientação mudou. Ao rever a validade do contrato, o controlador deve:',
      alt: ['aplicar a orientação de 2022, por ser a mais nova;', 'anular o contrato e indicar as consequências;', 'considerar a orientação geral de 2015;', 'aplicar a orientação mais severa;', 'exigir nova assinatura do contrato.'], gab: 2, com: 'Mudança posterior <b>não invalida</b> situação já constituída.', ex: ['A LINDB protege a situação já constituída.', 'A mudança posterior não autoriza a invalidação.', '', 'A LINDB não usa esse critério.', 'O contrato já foi cumprido.'] },
    { id: 'xn-fcc01', b: 'FCC', tipo: 'ME', s: 'vig', d: 1, k: 'xn-c2', l: ['n1'], pg: 't-ttt', q: 'Nos Estados estrangeiros, a obrigatoriedade da lei brasileira, quando admitida e sem outro prazo previsto, começa depois de oficialmente publicada em',
      alt: ['1 ano.', '3 meses.', '6 meses.', '30 dias.', '45 dias.'], gab: 1, com: 'No <b>Brasil</b>, o prazo é de 45 dias.', ex: ['Não é o prazo da LINDB.', '', 'Não é o prazo da LINDB.', 'Não é o prazo da LINDB.', 'É o prazo dentro do Brasil.'] },
    { id: 'xn-fcc02', b: 'FCC', tipo: 'ME', s: 'rev', d: 2, k: 'xn-c5', l: ['n2'], pg: '-xxxx', q: 'A lei posterior revoga a anterior quando',
      alt: ['regula inteiramente a matéria de que tratava a anterior.', 'a anterior completa dez anos.', 'a anterior cai em desuso.', 'estabelece disposições especiais a par das já existentes.', 'é publicada no mesmo ano da anterior.'], gab: 0, com: 'A revogação também ocorre por <b>declaração expressa</b> ou <b>incompatibilidade</b>.', ex: ['', 'O tempo não revoga a lei.', 'O desuso não revoga a lei.', 'Nesse caso, a anterior continua.', 'A data não basta.'] },
    { id: 'xn-fcc03', b: 'FCC', tipo: 'ME', s: 'apl', d: 2, k: 'xn-c8', l: ['n4'], pg: 'mmm-m', q: 'NÃO está entre os meios que o art. 4º da LINDB manda usar quando a lei é omissa',
      alt: ['a analogia.', 'os costumes.', 'os princípios gerais de direito.', 'a equidade.', 'a aplicação de regra prevista para caso semelhante.'], gab: 3, com: 'Os três meios são analogia, <b>costumes</b> e princípios gerais.', ex: ['Está no art. 4º.', 'Estão no art. 4º.', 'Estão no art. 4º.', '', 'Isso é analogia, que está no art. 4º.'] },
    { id: 'xn-fcc04', b: 'FCC', tipo: 'ME', s: 'apl', d: 3, k: 'xn-c11', l: ['n6'], pg: 'x-xxx', q: 'Para a LINDB, coisa julgada é a decisão judicial',
      alt: ['proferida por tribunal superior.', 'de que já não caiba recurso.', 'já cumprida pelo réu.', 'publicada há mais de dois anos.', 'assinada por todos os juízes do tribunal.'], gab: 1, com: 'Assim, a lei nova não <b>reabre</b> o caso.', ex: ['O critério não é o órgão que decidiu.', '', 'O cumprimento não é exigido.', 'A LINDB não fixa esse tempo.', 'A LINDB não faz essa exigência.'] },
    { id: 'xn-fcc05', b: 'FCC', tipo: 'ME', s: 'esp', d: 3, k: 'xn-c16', l: ['c105'], pg: 'cccc-', q: 'A homologação de sentença estrangeira, segundo a Constituição, compete ao',
      alt: ['juiz federal de primeiro grau.', 'Supremo Tribunal Federal.', 'Conselho Nacional de Justiça.', 'Ministério das Relações Exteriores.', 'Superior Tribunal de Justiça.'], gab: 4, com: 'O texto da LINDB ainda cita o <b>STF</b>, mas a competência mudou em 2004.', ex: ['A competência é de tribunal superior.', 'Essa competência foi transferida em 2004.', 'Ele não julga homologação.', 'A homologação é judicial.', ''] },
    { id: 'xn-fcc06', b: 'FCC', tipo: 'ME', s: 'pub', d: 3, k: 'xn-c20', l: ['n20'], pg: 'xx-xx', q: 'A decisão que dá interpretação nova a norma de conteúdo indeterminado e impõe novo dever deve prever, quando indispensável,',
      alt: ['indenização a todos os atingidos.', 'aprovação do Congresso Nacional.', 'regime de transição.', 'multa pelo período anterior.', 'repetição de todos os atos já praticados.'], gab: 2, com: 'Assim, a pessoa tem <b>tempo de se adaptar</b>.', ex: ['A LINDB não exige isso.', 'A LINDB não exige isso.', '', 'A LINDB não manda punir o passado.', 'A LINDB protege as situações já constituídas.'] },
    { id: 'xn-fcc07', b: 'FCC', tipo: 'ME', s: 'esp', d: 2, k: 'xn-c12', l: ['n7'], pg: '-tttt', q: 'O começo e o fim da personalidade, o nome, a capacidade e os direitos de família são regidos pela lei do país',
      alt: ['em que a pessoa é domiciliada.', 'de que a pessoa é nacional.', 'em que estão os bens da pessoa.', 'em que a pessoa nasceu.', 'em que a pessoa trabalha.'], gab: 0, com: 'A LINDB vigente não usa a <b>nacionalidade</b> para esses temas.', ex: ['', 'O critério é o domicílio.', 'Esse é o critério para os bens.', 'O critério é o domicílio.', 'O critério é o domicílio.'] },
    { id: 'xn-fcc08', b: 'FCC', tipo: 'ME', s: 'pub', d: 3, k: 'xn-c17', l: ['n28'], pg: 'xxx-x', q: 'Um parecerista público deu opinião técnica razoável, de boa-fé, que depois foi rejeitada pelo tribunal. Segundo a LINDB, ele',
      alt: ['nunca responde por opiniões técnicas.', 'responde pessoalmente, pois a opinião foi rejeitada.', 'responde pessoalmente, por culpa leve.', 'não responde pessoalmente, pois faltam dolo e erro grosseiro.', 'responde só se houver prejuízo.'], gab: 3, com: 'A simples <b>divergência</b> não basta.', ex: ['Responde se houver dolo ou erro grosseiro.', 'A rejeição, sozinha, não gera responsabilidade.', 'A LINDB exige dolo ou erro grosseiro.', '', 'A LINDB exige dolo ou erro grosseiro.'] }
  ]
});
})();
