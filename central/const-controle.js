/* Central de Estudos — Direito Constitucional › Controle de constitucionalidade. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';
const L = 'https://www.planalto.gov.br/ccivil_03/leis/l9868.htm';
const A = 'https://www.planalto.gov.br/ccivil_03/leis/l9882.htm';
centralAdd({
  id: 'const-controle', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, arts. 52, X, 97, 102 e 103, Leis 9.868/1999 e 9.882/1999, conferidas no Planalto; decisões do STF e explicações em resumo nosso, conferidas em material de estudo; casos e questões próprios',
  resumo: [
    { t: '🧱 A ideia', ini: 'a Constituição está acima das outras normas. O controle verifica se elas a respeitam.', h: `
      <p><b>Uma lei pode errar de duas formas:</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Vício</th><th>Onde está o erro</th><th>Exemplo</th></tr></thead><tbody>
      <tr><td><b>Formal</b></td><td>No <b>modo</b> de fazer</td><td>Município faz lei <b>penal</b></td></tr>
      <tr><td><b>Material</b></td><td>No <b>conteúdo</b></td><td>Lei cria pena <b>perpétua</b></td></tr></tbody></table></div>
      <p><b>Quando se controla:</b></p>
      <ul><li><b>preventivo:</b> antes de a lei nascer. Exemplo: o <b>veto</b> do presidente;</li><li><b>repressivo:</b> depois de pronta. Em regra, cabe ao <b>Judiciário</b>.</li></ul>
      <p><b>O Judiciário também previne, mas só em um caso:</b> mandado de segurança de <b>parlamentar</b> contra a tramitação que fere a Constituição.</p>
      <p><b>Lei mais velha que a Constituição</b> não vira inconstitucional. Ela é <b>recebida</b> ou <b>revogada</b>.</p>` },
    { t: '⚖️ Difuso e concentrado', ini: 'há dois caminhos para levar o problema ao Judiciário.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Difuso</th><th>Concentrado</th></tr></thead><tbody>
      <tr><td><b>Quem julga</b></td><td><b>Qualquer</b> juiz ou tribunal</td><td>Só o <b>STF</b>*</td></tr>
      <tr><td><b>Onde surge</b></td><td>Em um <b>caso concreto</b></td><td>Em ação sobre a <b>própria lei</b></td></tr>
      <tr><td><b>Vale para</b></td><td>As <b>partes</b>, em regra</td><td><b>Todos</b></td></tr></tbody></table></div>
      <p>* Quando a comparação é com a Constituição <b>Federal</b>. Com a do estado, quem julga é o Tribunal de Justiça.</p>
      <p><b>Reserva de plenário:</b> no tribunal, só a <b>maioria absoluta</b> do pleno ou do órgão especial declara a lei inconstitucional.</p>
      <ul><li>Uma turma <b>deixar de aplicar</b> a lei por esse motivo, mesmo sem declarar, também fere a regra (Súmula Vinculante 10).</li><li>O juiz de <b>primeiro grau</b> decide sozinho.</li></ul>
      <p><b>Papel do Senado:</b> o texto diz que ele <b>suspende</b> a lei declarada inconstitucional pelo STF. Para o STF, hoje o Senado apenas dá <b>publicidade</b> à decisão.</p>` },
    { t: '🎯 As quatro ações', ini: 'no controle concentrado, cada ação serve para um problema.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ação</th><th>Serve para</th><th>Norma</th></tr></thead><tbody>
      <tr><td><b>ADI</b></td><td><b>Derrubar</b> a lei</td><td>Federal ou estadual</td></tr>
      <tr><td><b>ADC</b></td><td><b>Confirmar</b> a lei</td><td>Só <b>federal</b></td></tr>
      <tr><td><b>ADO</b></td><td>Atacar a <b>falta</b> de norma</td><td>A que não foi feita</td></tr>
      <tr><td><b>ADPF</b></td><td>Proteger <b>preceito funda&shy;mental</b></td><td>Também <b>municipal</b> e <b>anterior</b> à Consti&shy;tuição</td></tr></tbody></table></div>
      <p><b>ADPF é a última opção:</b> só cabe se não houver outro meio eficaz.</p>
      <p><b>ADC exige discussão real:</b> os juízes precisam estar divergindo sobre a lei.</p>
      <p><b>ADI e ADC são o espelho uma da outra:</b> ADI <b>negada</b> confirma a lei. ADC <b>negada</b> derruba a lei.</p>
      <p><b>Na ADO,</b> o STF <b>avisa</b> o Poder que se omitiu. Se for órgão <b>administrativo</b>, há prazo de <b>30 dias</b>.</p>` },
    { t: '👥 Quem pode propor', ini: 'só uma lista fechada de autoridades e entidades pode propor essas ações. A lista é a mesma para as quatro.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Grupo</th><th>Quem</th></tr></thead><tbody>
      <tr><td><b>Três pessoas</b></td><td>Presidente, <b>governador</b>, <b>PGR</b></td></tr>
      <tr><td><b>Três mesas</b></td><td>Do Senado, da Câmara, da <b>Assembleia</b></td></tr>
      <tr><td><b>Três entidades</b></td><td>Conselho Federal da <b>OAB</b>, <b>partido</b> com representante no Congresso, <b>confederação</b> sindical ou entidade nacional</td></tr></tbody></table></div>
      <p><b>Alguns precisam mostrar interesse no tema</b> (pertinência temática):</p>
      <ul><li><b>governador</b>;</li><li>mesa da <b>Assembleia</b>;</li><li><b>confederação</b> ou entidade de classe.</li></ul>
      <p><b>Não podem propor:</b> prefeito, cidadão, sindicato e a mesa do <b>Congresso</b>.</p>
      <p><b>Dois que são ouvidos na ADI:</b></p>
      <ul><li><b>PGR:</b> dá a sua opinião;</li><li><b>AGU:</b> <b>defende</b> a lei. O STF dispensa a defesa quando ele próprio já decidiu contra a tese.</li></ul>` },
    { t: '📣 A decisão e os efeitos', ini: 'a decisão do STF nessas ações vale para muito mais gente que as partes.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Número</th><th>Para quê</th></tr></thead><tbody>
      <tr><td><b>8</b> ministros</td><td>Presentes para <b>começar</b></td></tr>
      <tr><td><b>6</b> ministros</td><td>Votando igual para <b>decidir</b></td></tr>
      <tr><td><b>2/3</b> (8 votos)</td><td>Para <b>modular</b></td></tr></tbody></table></div>
      <p><b>A decisão:</b></p>
      <ul><li>vale para <b>todos</b>;</li><li><b>obriga</b> os outros juízes e a Administração;</li><li>em regra, <b>volta no tempo</b> e atinge a lei desde o início (<i>ex tunc</i>).</li></ul>
      <p><b>Modular</b> é mudar a data em que a decisão passa a valer. Exige <b>segurança jurídica</b> ou <b>excepcional interesse social</b>.</p>
      <p><b>Liminar na ADI:</b> em regra, vale <b>dali em diante</b> (<i>ex nunc</i>).</p>
      <p><b>Depois de propor,</b> o autor <b>não pode desistir</b>. Da decisão final, só cabem <b>embargos de declaração</b>.</p>
      <p><b>O Legislativo</b> não fica preso: pode fazer nova lei sobre o tema.</p>` }
  ],
  bizus: ['Formal é o jeito; material é o conteúdo.', 'Difuso: qualquer juiz. Concentrado: só o STF.', 'Lei municipal ou antiga? ADPF.', 'Três pessoas, três mesas, três entidades.', '8 para começar, 6 para decidir, 8 para modular.'],
  jogos: [
    { id: 'zu-j1', tipo: 'liga', t: 'Qual é o vício?', op: ['Formal', 'Material'], itens: [
      { q: 'Lei que permite tortura', r: 1, e: 'O conteúdo fere a Constituição.' }, { q: 'Projeto de iniciativa do presidente, feito por deputado', r: 0, e: 'O erro está no modo de fazer.' }] },
    { id: 'zu-j2', tipo: 'liga', t: 'Difuso ou concentrado?', op: ['Difuso', 'Concentrado'], itens: [
      { q: 'O réu alega que a lei é inconstitucional', r: 0, e: 'Surge em um caso concreto.' }, { q: 'O PGR ataca a lei no STF', r: 1, e: 'A própria lei é o assunto.' }] },
    { id: 'zu-j3', tipo: 'liga', t: 'Qual ação?', op: ['ADI', 'ADC', 'ADPF'], itens: [
      { q: 'Lei municipal que fere preceito fundamental', r: 2, e: 'A ADI não alcança lei municipal.' }, { q: 'Confirmar lei federal contestada', r: 1, e: 'É a declaratória.' }, { q: 'Derrubar lei estadual atual', r: 0, e: 'É a ação direta.' }] },
    { id: 'zu-j4', tipo: 'liga', t: 'Pode propor ADI?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Prefeito', r: 1, e: 'Não está na lista.' }, { q: 'Partido com um deputado federal', r: 0, e: 'Basta um representante no Congresso.' }] },
    { id: 'zu-j5', tipo: 'liga', t: 'Desde quando vale, em regra?', op: ['Desde o início da lei', 'Dali em diante'], itens: [
      { q: 'Liminar na ADI', r: 1, e: 'É ex nunc.' }, { q: 'Decisão final na ADI', r: 0, e: 'É ex tunc.' }] }
  ],
  fonte: {
    k97: { r: 'CF, art. 97', u: C, t: 'Artigo 97. Somente pelo voto da <b>maioria absoluta</b> de seus membros ou dos membros do respectivo <b>órgão especial</b> poderão os tribunais declarar a inconstitucionalidade de lei ou ato normativo do Poder Público.' },
    k52: { r: 'CF, art. 52, X', u: C, t: 'X - <b>suspender a execução</b>, no todo ou em parte, de lei declarada inconstitucional por decisão definitiva do Supremo Tribunal Federal;' },
    k102: { r: 'CF, art. 102, I, a', u: C, t: 'a) a ação direta de inconstitucionalidade de lei ou ato normativo <b>federal ou estadual</b> e a ação declaratória de constitucionalidade de lei ou ato normativo <b>federal</b>;' },
    k103: { r: 'CF, art. 103, caput', u: C, t: 'Artigo 103. Podem propor a ação direta de inconstitucionalidade e a ação declaratória de constitucionalidade: I - o <b>Presidente</b> da República; II - a <b>Mesa do Senado</b> Federal; III - a <b>Mesa da Câmara</b> dos Deputados; IV - a <b>Mesa de Assembléia Legislativa</b> ou da Câmara Legislativa do Distrito Federal; V - o <b>Governador</b> de Estado ou do Distrito Federal; VI - o <b>Procurador-Geral da República</b>; VII - o <b>Conselho Federal da Ordem dos Advogados</b> do Brasil; VIII - <b>partido político</b> com representação no Congresso Nacional; IX - <b>confederação sindical</b> ou entidade de classe de âmbito <b>nacional</b>.' },
    k103b: { r: 'CF, art. 103, §§ 1º a 3º', u: C, t: '§ 1º O <b>Procurador-Geral da República</b> deverá ser previamente <b>ouvido</b> nas ações de inconstitucionalidade […]. § 2º Declarada a inconstitucionalidade por <b>omissão</b> […], será dada <b>ciência ao Poder competente</b> para a adoção das providências necessárias e, em se tratando de órgão administrativo, para fazê-lo em <b>trinta dias</b>. § 3º Quando o Supremo Tribunal Federal apreciar a inconstitucionalidade, em tese, de norma legal ou ato normativo, citará, previamente, o <b>Advogado-Geral da União</b>, que <b>defenderá</b> o ato ou texto impugnado.' },
    kadc: { r: 'Lei 9.868/1999, art. 14, III', u: L, t: 'A petição inicial indicará: […] III - a existência de <b>controvérsia judicial relevante</b> sobre a aplicação da disposição objeto da ação declaratória.' },
    kdes: { r: 'Lei 9.868/1999, arts. 5º, caput, 11, § 1º, e 26', u: L, t: 'Artigo 5º Proposta a ação direta, <b>não se admitirá desistência</b>. Artigo 11, § 1º A medida cautelar, dotada de eficácia contra todos, será concedida com efeito <b>ex nunc</b>, salvo se o Tribunal entender que deva conceder-lhe eficácia retroativa. Artigo 26. A decisão que declara a constitucionalidade ou a inconstitucionalidade […] é <b>irrecorrível</b>, ressalvada a interposição de <b>embargos declaratórios</b>, não podendo, igualmente, ser objeto de ação rescisória.' },
    kquo: { r: 'Lei 9.868/1999, arts. 22, 23, caput, e 24', u: L, t: 'Artigo 22. A decisão […] somente será tomada se <b>presentes</b> na sessão pelo menos <b>oito</b> Ministros. Artigo 23. Efetuado o julgamento, proclamar-se-á a constitucionalidade ou a inconstitucionalidade […] se num ou noutro sentido se tiverem manifestado pelo menos <b>seis</b> Ministros […]. Artigo 24. Proclamada a constitucionalidade, julgar-se-á <b>improcedente a ação direta ou procedente</b> eventual ação declaratória; e, proclamada a inconstitucionalidade, julgar-se-á procedente a ação direta ou improcedente eventual ação declaratória.' },
    kmod: { r: 'Lei 9.868/1999, arts. 27 e 28, parágrafo único', u: L, t: 'Artigo 27. Ao declarar a inconstitucionalidade […], e tendo em vista razões de <b>segurança jurídica</b> ou de <b>excepcional interesse social</b>, poderá o Supremo Tribunal Federal, por maioria de <b>dois terços</b> de seus membros, <b>restringir os efeitos</b> daquela declaração ou decidir que ela só tenha eficácia a partir de seu trânsito em julgado ou de <b>outro momento</b> que venha a ser fixado. Artigo 28 […] Parágrafo único. A declaração […] têm <b>eficácia contra todos e efeito vinculante</b> em relação aos órgãos do Poder Judiciário e à Administração Pública federal, estadual e municipal.' },
    kadpf: { r: 'Lei 9.882/1999, arts. 1º, parágrafo único, I, e 4º, § 1º', u: A, t: 'Caberá também argüição de descumprimento de preceito fundamental: I - quando for relevante o fundamento da controvérsia constitucional sobre lei ou ato normativo federal, estadual ou <b>municipal</b>, incluídos os <b>anteriores à Constituição</b>; […] Artigo 4º, § 1º <b>Não será admitida</b> argüição de descumprimento de preceito fundamental quando houver qualquer <b>outro meio eficaz</b> de sanar a lesividade.' }
  },
  lei: [[], ['k97', 'k52'], ['k102', 'kadpf', 'kadc'], ['k103', 'k103b'], ['kquo', 'kmod', 'kdes']],
  subs: [['ide', 'A ideia'], ['dif', 'Difuso e concentrado'], ['aco', 'As quatro ações'], ['leg', 'Quem pode propor'], ['efe', 'Decisão e efeitos']],
  tec: [],
  cards: [
    { id: 'zu-c1', f: 'Vício formal × material?', v: '• Formal: no <b>modo</b> de fazer<br>• Material: no <b>conteúdo</b>' },
    { id: 'zu-c2', f: 'Quem pode usar o mandado de segurança contra projeto de lei?', v: 'Só o <b>parlamentar</b>' },
    { id: 'zu-c3', f: 'Lei anterior à Constituição e contrária a ela?', v: 'É <b>revogada</b><br>Não cabe ADI' },
    { id: 'zu-c4', f: 'Quem julga no controle difuso?', v: '<b>Qualquer</b> juiz ou tribunal, em um caso concreto' },
    { id: 'zu-c5', f: 'Turma pode afastar lei por ser inconstitucional?', v: '<b>Não</b><br>Só o pleno ou o órgão especial' },
    { id: 'zu-c6', f: 'Papel do Senado hoje, para o STF?', v: 'Dar <b>publicidade</b> à decisão' },
    { id: 'zu-c7', f: 'ADI × ADC: quais normas?', v: '• ADI: federal ou estadual<br>• ADC: só <b>federal</b>' },
    { id: 'zu-c8', f: 'Lei municipal: qual ação no STF?', v: '<b>ADPF</b>' },
    { id: 'zu-c9', f: 'Quando a ADPF não cabe?', v: 'Quando há <b>outro meio eficaz</b>' },
    { id: 'zu-c10', f: 'ADI negada significa o quê?', v: 'A lei é <b>constitucional</b>' },
    { id: 'zu-c11', f: 'Para que serve a ADO?', v: 'Atacar a <b>falta</b> de norma<br>Órgão administrativo: 30 dias' },
    { id: 'zu-c12', f: 'Quem pode propor ADI?', v: 'Três <b>pessoas</b>, três <b>mesas</b>, três <b>entidades</b>' },
    { id: 'zu-c13', f: 'Quem precisa mostrar interesse no tema?', v: 'Governador, mesa da Assembleia e confederação' },
    { id: 'zu-c14', f: 'O que o AGU faz na ADI?', v: '<b>Defende</b> a lei, em regra' },
    { id: 'zu-c15', f: 'Votos para modular?', v: '<b>2/3</b> dos ministros' },
    { id: 'zu-c16', f: 'Decisão final × liminar na ADI?', v: '• Final: <b>desde o início</b><br>• Liminar: <b>dali em diante</b>' },
    { id: 'zu-c17', f: 'O autor pode desistir da ADI?', v: '<b>Não</b>' },
    { id: 'zu-c18', f: 'Presentes × votos para decidir a ADI?', v: '<b>8</b> presentes<br><b>6</b> votos iguais' }
  ],
  questoes: [
    { id: 'zu-ce01', b: 'Cebraspe', tipo: 'CE', s: 'ide', d: 2, k: 'zu-c1', q: 'A lei municipal que cria um crime tem vício formal, pois o município não pode legislar sobre direito penal.', gab: 'C', com: 'O erro está em <b>quem</b> fez a lei.' },
    { id: 'zu-ce02', b: 'Cebraspe', tipo: 'CE', s: 'ide', d: 3, k: 'zu-c3', l: ['kadpf'], pg: 'r', q: 'Lei de 1980 contrária à Constituição de 1988 pode ser objeto de ação direta de inconstitucionalidade.', gab: 'E', x: ['pode ser objeto de ação direta de inconstitucionalidade', 'não pode ser objeto de ação direta de inconstitucionalidade'], com: '<b>O correto seria:</b> a lei antiga é tratada como <b>revogada</b>, e a ação possível é a ADPF.' },
    { id: 'zu-ce03', b: 'Cebraspe', tipo: 'CE', s: 'dif', d: 3, k: 'zu-c5', l: ['k97'], q: 'A turma de um tribunal que afasta a aplicação de uma lei por ser inconstitucional, mesmo sem dizer isso de forma expressa, viola a reserva de plenário.', gab: 'C', com: 'É o que diz a <b>Súmula Vinculante 10</b>.' },
    { id: 'zu-ce04', b: 'Cebraspe', tipo: 'CE', s: 'dif', d: 3, k: 'zu-c4', pg: 'x', q: 'No controle difuso, a inconstitucionalidade só pode ser reconhecida pelo STF.', gab: 'E', x: ['só pode ser reconhecida pelo STF', 'pode ser reconhecida por qualquer juiz ou tribunal'], com: '<b>O correto seria:</b> o julgamento só pelo STF é do controle <b>concentrado</b>.' },
    { id: 'zu-ce05', b: 'Cebraspe', tipo: 'CE', s: 'aco', d: 3, k: 'zu-c7', l: ['k102'], pg: 'c', q: 'A ação declaratória de constitucionalidade tem por objeto lei federal ou estadual.', gab: 'E', x: ['federal ou estadual', 'federal'], com: '<b>O correto seria:</b> a lei <b>estadual</b> só entra na ADI.' },
    { id: 'zu-ce06', b: 'Cebraspe', tipo: 'CE', s: 'aco', d: 3, k: 'zu-c10', l: ['kquo'], q: 'O julgamento de improcedência da ação direta de inconstitucionalidade confirma que a lei é constitucional.', gab: 'C', com: 'ADI e ADC são o <b>espelho</b> uma da outra.' },
    { id: 'zu-ce07', b: 'Cebraspe', tipo: 'CE', s: 'leg', d: 3, k: 'zu-c13', q: 'O governador, ao propor ação direta de inconstitucionalidade, deve demonstrar a relação entre a lei e os interesses do seu estado.', gab: 'C', com: 'É a <b>pertinência temática</b>.' },
    { id: 'zu-ce08', b: 'Cebraspe', tipo: 'CE', s: 'efe', d: 3, k: 'zu-c15', l: ['kmod'], pg: 't', q: 'O STF pode modular os efeitos da decisão por maioria absoluta de seus membros.', gab: 'E', x: ['maioria absoluta', 'maioria de dois terços'], com: '<b>O correto seria:</b> a maioria absoluta basta para <b>decidir</b> a ação.' },
    { id: 'zu-ce09', b: 'Cebraspe', tipo: 'CE', s: 'efe', d: 3, k: 'zu-c17', l: ['kdes'], q: 'Depois de proposta a ação direta de inconstitucionalidade, o autor não pode desistir dela.', gab: 'C', com: 'O interesse é de <b>todos</b>, e não só do autor.' },
    { id: 'zu-fgv01', b: 'FGV', tipo: 'ME', s: 'aco', d: 3, k: 'zu-c8', l: ['kadpf'], pg: 'c-ccc', q: 'Uma lei de um município, feita em 2020, fere um preceito fundamental da Constituição Federal. Não há outro meio eficaz para resolver o problema. No STF, a ação adequada é a:',
      alt: ['ação direta de inconstitucionalidade;', 'arguição de descumprimento de preceito fundamental;', 'ação direta por omissão;', 'ação declaratória de constitucionalidade;', 'ação popular.'], gab: 1, com: 'A lista do art. 102 deixa a lei <b>municipal</b> fora da ADI.', ex: ['Ela não alcança lei municipal.', '', 'A norma já existe.', 'Ela serve para confirmar lei federal.', 'Ela não é ação de controle no STF.'] },
    { id: 'zu-fgv02', b: 'FGV', tipo: 'ME', s: 'leg', d: 3, k: 'zu-c12', l: ['k103'], pg: 'cccc-', q: 'Um prefeito quer contestar no STF uma lei estadual que prejudica a sua cidade. Ele procurou alguém que pudesse propor a ação direta. Pode propor a ação:',
      alt: ['um grupo de mil eleitores;', 'o próprio prefeito;', 'o sindicato dos servidores da cidade;', 'a mesa da Câmara Municipal;', 'um partido político com um senador.'], gab: 4, com: 'A lista é <b>fechada</b>.', ex: ['O cidadão não está na lista.', 'Ele não está na lista.', 'Só a confederação ou a entidade nacional pode.', 'Só a mesa da Assembleia está na lista.', ''] },
    { id: 'zu-fgv03', b: 'FGV', tipo: 'ME', s: 'ide', d: 3, k: 'zu-c2', pg: 'cc-cc', q: 'Um projeto de emenda para acabar com o voto secreto começou a tramitar na Câmara. Para barrar a tramitação no STF, por mandado de segurança, a pessoa que tem legitimidade é:',
      alt: ['um eleitor;', 'o presidente da OAB;', 'um deputado federal;', 'um governador;', 'um deputado estadual.'], gab: 2, com: 'Ele defende o seu direito a um <b>processo legislativo correto</b>.', ex: ['Ele não tem direito próprio no processo legislativo.', 'Ele não participa da votação.', '', 'Ele não participa da votação.', 'Ele não é da Casa em que o projeto tramita.'] },
    { id: 'zu-fgv04', b: 'FGV', tipo: 'ME', s: 'efe', d: 3, k: 'zu-c16', l: ['kdes'], pg: '-cccc', q: 'O STF concedeu liminar em ação direta para suspender uma lei e não disse nada sobre a data dos efeitos. A liminar vale:',
      alt: ['a partir dali;', 'desde a criação da lei;', 'só para o autor da ação;', 'depois de aprovada pelo Senado;', 'a partir do ano seguinte.'], gab: 0, com: 'O STF pode <b>decidir de outro modo</b>, se disser.', ex: ['', 'É a regra da decisão final.', 'Vale para todos.', 'O Senado não aprova liminar.', 'Não há esse prazo.'] },
    { id: 'zu-fgv05', b: 'FGV', tipo: 'ME', s: 'dif', d: 3, k: 'zu-c4', pg: 'ccc-c', q: 'Em um processo sobre a multa de uma loja, a juíza da cidade entendeu que a lei da multa é inconstitucional. A juíza:',
      alt: ['deve mandar o processo ao STF;', 'deve aplicar a lei mesmo assim;', 'precisa da maioria absoluta do tribunal;', 'pode deixar de aplicar a lei nesse caso;', 'pode anular a lei para todos.'], gab: 3, com: 'A decisão vale, em regra, só para as <b>partes</b>.', ex: ['O STF não precisa decidir antes.', 'O juiz pode afastar a lei inconstitucional.', 'A regra vale para tribunal, e não para o juiz.', '', 'O efeito é entre as partes.'] },
    { id: 'zu-fgv06', b: 'FGV', tipo: 'ME', s: 'leg', d: 3, k: 'zu-c14', l: ['k103b'], pg: 'c-ccc', q: 'Em ação direta contra uma lei estadual, o STF citou o Advogado-Geral da União. Em regra, o papel dele é:',
      alt: ['atacar a lei;', 'defender a lei;', 'julgar a ação;', 'representar o autor;', 'desistir da ação.'], gab: 1, com: 'O <b>PGR</b> tem outro papel: dar a sua opinião.', ex: ['Quem ataca é o autor.', '', 'Quem julga é o STF.', 'O autor tem sua própria defesa.', 'A desistência é proibida.'] },
    { id: 'zu-fgv07', b: 'FGV', tipo: 'ME', s: 'aco', d: 3, k: 'zu-c11', l: ['k103b'], pg: 'cccc-', q: 'A Constituição garante um direito, mas depende de uma lei que o Congresso nunca fez. Em ação direta por omissão, o STF reconheceu a demora. Pela Constituição, o STF deve:',
      alt: ['multar os deputados;', 'pedir ao presidente que faça a lei sozinho;', 'anular a Constituição;', 'fechar o Congresso por 30 dias;', 'dar ciência ao Congresso da omissão.'], gab: 4, com: 'O prazo de 30 dias é para órgão <b>administrativo</b>.', ex: ['Não há essa previsão.', 'A lei depende do Congresso.', 'A norma constitucional continua válida.', 'Não há essa previsão.', ''] },
    { id: 'zu-fcc01', b: 'FCC', tipo: 'ME', s: 'leg', d: 2, k: 'zu-c12', l: ['k103'], pg: 'cc-cc', q: 'Pode propor ação direta de inconstitucionalidade',
      alt: ['o prefeito.', 'a mesa do Congresso Nacional.', 'o Conselho Federal da OAB.', 'o defensor público-geral.', 'o presidente do STF.'], gab: 2, com: 'A lista está no <b>art. 103</b>.', ex: ['Não está na lista.', 'Só as mesas de cada Casa estão na lista.', '', 'Não está na lista.', 'Não está na lista.'] },
    { id: 'zu-fcc02', b: 'FCC', tipo: 'ME', s: 'efe', d: 3, k: 'zu-c18', l: ['kquo'], pg: 'c-ccc', q: 'A sessão que julga a ação direta de inconstitucionalidade exige a presença mínima de',
      alt: ['6 ministros.', '8 ministros.', '9 ministros.', '10 ministros.', '11 ministros.'], gab: 1, com: 'Para decidir, bastam <b>6</b> votos no mesmo sentido.', ex: ['É o número de votos para decidir.', '', 'O número é menor.', 'O número é menor.', 'O número é menor.'] },
    { id: 'zu-fcc03', b: 'FCC', tipo: 'ME', s: 'aco', d: 3, k: 'zu-c9', l: ['kadpf'], pg: '-cccc', q: 'A arguição de descumprimento de preceito fundamental',
      alt: ['não é admitida quando houver outro meio eficaz.', 'só alcança lei federal.', 'não alcança lei anterior à Constituição.', 'pode ser proposta por qualquer pessoa.', 'é julgada pelo STJ.'], gab: 0, com: 'É a regra da <b>subsidiariedade</b>.', ex: ['', 'Alcança também estadual e municipal.', 'Alcança também a lei antiga.', 'Os autores são os mesmos da ADI.', 'O julgamento é do STF.'] },
    { id: 'zu-fcc04', b: 'FCC', tipo: 'ME', s: 'dif', d: 2, k: 'zu-c5', l: ['k97'], pg: 'ccc-c', q: 'Pela reserva de plenário, o tribunal só declara a inconstitucionalidade de lei pelo voto',
      alt: ['de um só ministro.', 'da maioria dos presentes na turma.', 'de todos os seus membros.', 'da maioria absoluta de seus membros ou do órgão especial.', 'de três quintos do Senado.'], gab: 3, com: 'Vale para todos os <b>tribunais</b>.', ex: ['A decisão é do conjunto.', 'A turma não pode declarar.', 'Não se exige unanimidade.', '', 'O voto é do próprio tribunal.'] },
    { id: 'zu-fcc05', b: 'FCC', tipo: 'ME', s: 'efe', d: 3, k: 'zu-c16', l: ['kmod'], pg: 'c-ccc', q: 'A declaração de inconstitucionalidade em ação direta tem, em regra, efeito',
      alt: ['só entre as partes, a partir da decisão.', 'para todos, desde o início da lei.', 'para todos, a partir do ano seguinte.', 'só entre as partes, desde o início da lei.', 'só para a União.'], gab: 1, com: 'A <b>modulação</b> é a exceção.', ex: ['A decisão vale para todos.', '', 'Não há esse prazo.', 'A decisão vale para todos.', 'Alcança todos os entes.'] },
    { id: 'zu-fcc06', b: 'FCC', tipo: 'ME', s: 'dif', d: 3, k: 'zu-c6', l: ['k52'], pg: 'cccc-', q: 'Segundo o texto da Constituição, suspender a execução de lei declarada inconstitucional pelo STF compete',
      alt: ['ao Conselho Nacional de Justiça.', 'à Câmara dos Deputados.', 'ao presidente da República.', 'ao Procurador-Geral da República.', 'ao Senado Federal.'], gab: 4, com: 'Para o STF, esse ato hoje só dá <b>publicidade</b>.', ex: ['Ele não suspende leis.', 'A tarefa é da outra Casa.', 'A tarefa é do Legislativo.', 'Ele dá a sua opinião.', ''] },
    { id: 'zu-fcc07', b: 'FCC', tipo: 'ME', s: 'aco', d: 3, k: 'zu-c7', l: ['k102'], pg: 'cc-cc', q: 'Cabe ação direta de inconstitucionalidade, no STF, contra',
      alt: ['lei municipal de 2015.', 'lei federal de 1975.', 'lei estadual de 2015.', 'sentença de um juiz.', 'contrato de uma prefeitura.'], gab: 2, com: 'A lei deve ser <b>posterior</b> à Constituição.', ex: ['A lei municipal fica fora.', 'A lei é anterior à Constituição.', '', 'Sentença não é ato normativo.', 'Contrato não é ato normativo.'] },
    { id: 'zu-fcc08', b: 'FCC', tipo: 'ME', s: 'ide', d: 1, k: 'zu-c1', pg: '-cccc', q: 'O vício de inconstitucionalidade que está no conteúdo da lei chama-se',
      alt: ['material.', 'formal.', 'difuso.', 'preventivo.', 'concentrado.'], gab: 0, com: 'O outro é o vício <b>formal</b>.', ex: ['', 'Está no modo de fazer.', 'É um tipo de controle.', 'É um momento do controle.', 'É um tipo de controle.'] }
  ]
});
})();
