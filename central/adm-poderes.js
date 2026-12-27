/* Central de Estudos — Direito Administrativo › Poderes e deveres. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm', T = 'https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm', P = 'https://www.planalto.gov.br/ccivil_03/leis/l9784.htm', X = 'https://www.planalto.gov.br/ccivil_03/leis/l9873.htm';
centralAdd({
  id: 'adm-poderes', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, art. 84; Código Tributário Nacional, art. 78; Lei 9.784/1999, arts. 12 a 15; e Lei 9.873/1999, art. 1º, conferidos no Planalto; decisões do STF em resumo nosso, conferidas em material de estudo; casos e questões próprios',
  resumo: [
    { t: '🎛️ Vinculado × discricionário', ini: 'às vezes a lei manda fazer de um jeito só. Outras vezes, ela deixa o agente escolher.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Vinculado</th><th>Discri&shy;cionário</th></tr></thead><tbody>
      <tr><td><b>A lei</b></td><td>Dá <b>uma</b> saída</td><td>Dá <b>opções</b></td></tr>
      <tr><td><b>O agente</b></td><td>Só cumpre</td><td>Avalia <b>conveniência e oportunidade</b></td></tr>
      <tr><td><b>Exemplo</b></td><td>Licença para construir</td><td>Autorização para uma feira na praça</td></tr></tbody></table></div>
      <p><b>Discricionário não é arbitrário:</b> a escolha fica <b>dentro da lei</b>. O juiz pode verificar se ela passou dos limites.</p>
      <p><b>Poder-dever:</b> o agente <b>não pode desistir</b> do poder que recebeu. Se a lei exige agir, a omissão também é ilegal.</p>
      <p><b>Deveres do agente:</b> agir, ser <b>eficiente</b>, ser <b>honesto</b> e <b>prestar contas</b>.</p>` },
    { t: '🪜 Hierárquico × disciplinar', ini: 'o chefe organiza o trabalho e dá ordens. Se houver falta, há punição.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Hierárquico</th><th>Disciplinar</th></tr></thead><tbody>
      <tr><td><b>Serve para</b></td><td><b>Organizar</b> e comandar</td><td><b>Punir</b></td></tr>
      <tr><td><b>Alcança</b></td><td>Os <b>subordi&shy;nados</b></td><td>Servidores e particulares <b>com vínculo</b></td></tr></tbody></table></div>
      <p><b>Do poder hierárquico vêm:</b> dar ordens, fiscalizar, rever atos, delegar e avocar.</p>
      <ul><li><b>Delegar:</b> passar parte da tarefa a <b>outro</b>. Pode ser até a quem <b>não é</b> subordinado.</li><li><b>Avocar:</b> puxar para si a tarefa de um <b>subordinado</b>. É algo <b>excepcional e temporário</b>.</li></ul>
      <p><b>Particular com vínculo:</b> a empresa <b>contratada</b> pelo governo ou o aluno de escola pública, por exemplo.</p>
      <p><b>Não há hierarquia</b> entre os Poderes, nem entre a administração direta e a indireta.</p>` },
    { t: '📝 Poder regulamentar', ini: 'a lei costuma ser geral. O chefe do Executivo faz um decreto para explicar como cumpri-la.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Decreto comum</th><th>Decreto autônomo</th></tr></thead><tbody>
      <tr><td><b>Função</b></td><td><b>Detalhar</b> a lei</td><td>Agir <b>direto da Constituição</b></td></tr>
      <tr><td><b>Pode criar regra nova?</b></td><td><b>Não</b></td><td><b>Sim</b>, em dois temas</td></tr>
      <tr><td><b>Pode ser delegado?</b></td><td><b>Não</b></td><td><b>Sim</b></td></tr></tbody></table></div>
      <p><b>Os dois temas do decreto autônomo:</b></p>
      <ul><li><b>organização e funcionamento</b> da administração, sem aumentar despesa e sem criar ou extinguir <b>órgão</b>;</li><li><b>extinção de cargo ou função vagos.</b></li></ul>
      <p><b>Se o decreto passar do limite:</b> o <b>Congresso Nacional</b> pode suspender os efeitos (sustar).</p>
      <p><b>Poder normativo:</b> é mais amplo. Inclui portarias, resoluções e as normas técnicas das <b>agências reguladoras</b>.</p>` },
    { t: '🚓 Poder de polícia', ini: 'o governo limita certas liberdades para proteger a todos. Exemplo: exigir alvará de um restaurante.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Fase</th><th>Exemplo</th><th>Delega a estatal?</th></tr></thead><tbody>
      <tr><td><b>Ordem</b></td><td>Lei fixa o limite de velocidade</td><td><b>Não</b></td></tr>
      <tr><td><b>Consen&shy;timento</b></td><td>Dar a carteira</td><td><b>Sim</b></td></tr>
      <tr><td><b>Fiscali&shy;zação</b></td><td>Usar radar</td><td><b>Sim</b></td></tr>
      <tr><td><b>Sanção</b></td><td>Multar</td><td><b>Sim</b>, com condições</td></tr></tbody></table></div>
      <p><b>Condições do STF</b> para a estatal multar: a delegação é feita por <b>lei</b>, o capital é de <b>maioria pública</b>, e ela presta <b>só serviço público</b> próprio do Estado, <b>sem concorrência</b>.</p>
      <p><b>Três atributos:</b></p>
      <ul><li><b>Discricionariedade:</b> é a regra, mas a licença é vinculada.</li><li><b>Autoexecutoriedade:</b> agir <b>sem ordem judicial</b>.</li><li><b>Coercibilidade:</b> <b>impor</b> a medida.</li></ul>
      <p><b>Cobrar multa não paga</b> não é autoexecutório: é preciso ir à Justiça.</p>
      <p><b>Polícia administrativa × judiciária:</b> a primeira cuida de <b>atividades, bens e direitos</b>. A segunda investiga <b>crimes</b>.</p>
      <p><b>Prazo para punir</b> (federal): <b>5 anos</b>. Processo parado por mais de <b>3 anos</b> também prescreve.</p>` },
    { t: '⚠️ Abuso de poder', ini: 'ter poder não dá direito a tudo. Há limite de tarefa e há limite de objetivo.', h: `
      <p><b>Abuso de poder</b> é o nome geral. Ele tem duas formas:</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Excesso</th><th>Desvio</th></tr></thead><tbody>
      <tr><td><b>Erro na</b></td><td><b>Competência</b></td><td><b>Finalidade</b></td></tr>
      <tr><td><b>O agente</b></td><td>Vai <b>além</b> do que pode</td><td>Pode agir, mas com o <b>objetivo errado</b></td></tr>
      <tr><td><b>Exemplo</b></td><td>Aplicar pena que só o ministro pode</td><td>Remover alguém por vingança</td></tr></tbody></table></div>
      <p><b>Para não trocar:</b> no excesso, a pergunta é &ldquo;ele <b>podia</b> fazer?&rdquo;. No desvio, é &ldquo;<b>para quê</b> ele fez?&rdquo;.</p>
      <p><b>Por omissão:</b> deixar de agir, quando a lei obriga, também pode ser abuso.</p>
      <p><b>O que fazer?</b> O ato é <b>ilegal</b>. Pode ser anulado pela Administração ou pelo juiz.</p>` }
  ],
  bizus: ['Discricionário escolhe dentro da lei.', 'Hierárquico organiza; disciplinar pune.', 'Decreto comum detalha, mas não inova.', 'Ordem de polícia não se delega.', 'Excesso: competência. Desvio: finalidade.'],
  jogos: [
    { id: 'yx-j1', tipo: 'liga', t: 'Vinculado ou discricionário?', op: ['Vinculado', 'Discricionário'], itens: [
      { q: 'A lei dá opções ao agente', r: 1, e: 'Ele avalia conveniência e oportunidade.' }, { q: 'Cumpriu os requisitos, tem direito', r: 0, e: 'Só há uma saída.' }] },
    { id: 'yx-j2', tipo: 'liga', t: 'Qual poder?', op: ['Hierárquico', 'Disciplinar'], itens: [
      { q: 'Suspender um servidor por falta', r: 1, e: 'É punição.' }, { q: 'Redistribuir tarefas na equipe', r: 0, e: 'É organização.' }] },
    { id: 'yx-j3', tipo: 'liga', t: 'O decreto pode?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Extinguir um cargo vago', r: 0, e: 'É tema de decreto autônomo.' }, { q: 'Criar um novo ministério', r: 1, e: 'Criar órgão exige lei.' }] },
    { id: 'yx-j4', tipo: 'liga', t: 'Qual fase da polícia?', op: ['Consentimento', 'Fiscalização', 'Sanção'], itens: [
      { q: 'Conceder o alvará', r: 0, e: 'É a permissão do Estado.' }, { q: 'Vistoriar a cozinha', r: 1, e: 'É a verificação.' }, { q: 'Interditar o restaurante', r: 2, e: 'É a resposta à infração.' }] },
    { id: 'yx-j5', tipo: 'liga', t: 'Excesso ou desvio?', op: ['Excesso', 'Desvio'], itens: [
      { q: 'Desapropriar para prejudicar um inimigo', r: 1, e: 'O objetivo está errado.' }, { q: 'Aplicar pena acima da sua competência', r: 0, e: 'Foi além do que podia.' }] }
  ],
  fonte: {
    c84: { r: 'CF, art. 84, IV e VI', u: C, t: 'IV - sancionar, promulgar e fazer publicar as leis, bem como expedir <b>decretos e regulamentos para sua fiel execução</b>; […] VI - dispor, mediante decreto, sobre: a) <b>organização e funcionamento</b> da administração federal, quando não implicar aumento de despesa nem criação ou extinção de órgãos públicos; b) extinção de funções ou cargos públicos, <b>quando vagos</b>;' },
    c49: { r: 'CF, art. 49, V', u: C, t: 'V - <b>sustar os atos normativos</b> do Poder Executivo que exorbitem do poder regulamentar ou dos limites de delegação legislativa;' },
    t78: { r: 'CTN, art. 78', u: T, t: 'Artigo 78. Considera-se poder de polícia atividade da administração pública que, <b>limitando ou disciplinando direito, interesse ou liberdade</b>, regula a prática de ato ou abstenção de fato, em razão de <b>interesse público</b> concernente à segurança, à higiene, à ordem, aos costumes, à disciplina da produção e do mercado […]. Parágrafo único. Considera-se regular o exercício do poder de polícia quando desempenhado pelo órgão competente nos limites da lei aplicável, com observância do processo legal e, tratando-se de atividade que a lei tenha como discricionária, <b>sem abuso ou desvio de poder</b>.' },
    p12: { r: 'Lei 9.784/1999, arts. 12 e 15', u: P, t: 'Artigo 12. Um órgão administrativo e seu titular poderão, se não houver impedimento legal, <b>delegar parte</b> da sua competência a outros órgãos ou titulares, <b>ainda que estes não lhe sejam hierarquicamente subordinados</b> […]. Artigo 15. Será permitida, em <b>caráter excepcional</b> e por motivos relevantes devidamente justificados, a <b>avocação temporária</b> de competência atribuída a órgão hierarquicamente inferior.' },
    x1: { r: 'Lei 9.873/1999, art. 1º e § 1º', u: X, t: 'Artigo 1º Prescreve em <b>cinco anos</b> a ação punitiva da Administração Pública Federal, direta e indireta, no exercício do poder de polícia […]. § 1º Incide a prescrição no procedimento administrativo <b>paralisado por mais de três anos</b>, pendente de julgamento ou despacho […]' }
  },
  lei: [[], ['p12'], ['c84', 'c49'], ['t78', 'x1'], ['t78']],
  subs: [['vin', 'Vinculado e discricionário'], ['hie', 'Hierárquico e disciplinar'], ['reg', 'Poder regulamentar'], ['pol', 'Poder de polícia'], ['abu', 'Abuso de poder']],
  tec: [],
  cards: [
    { id: 'yx-c1', f: 'Vinculado × discricionário?', v: '• Vinculado: <b>uma</b> saída<br>• Discricionário: <b>opções</b> dentro da lei' },
    { id: 'yx-c2', f: 'O agente pode desistir do poder que tem?', v: '<b>Não</b><br>É um <b>poder-dever</b>' },
    { id: 'yx-c3', f: 'Hierárquico × disciplinar?', v: '• Hierárquico: <b>organiza</b><br>• Disciplinar: <b>pune</b>' },
    { id: 'yx-c4', f: 'O poder disciplinar alcança particulares?', v: '<b>Sim</b>, se houver <b>vínculo</b><br>Exemplo: empresa contratada' },
    { id: 'yx-c5', f: 'Delegar × avocar?', v: '• Delegar: a <b>outro</b>, até sem hierarquia<br>• Avocar: do <b>subordinado</b>, é excepcional' },
    { id: 'yx-c6', f: 'Decreto comum pode criar obrigação nova?', v: '<b>Não</b><br>Só detalha a lei' },
    { id: 'yx-c7', f: 'Decreto autônomo: quais temas?', v: '• <b>Organização</b>, sem despesa nem órgão novo<br>• Extinção de cargo <b>vago</b>' },
    { id: 'yx-c8', f: 'Decreto passou do limite: quem susta?', v: 'O <b>Congresso Nacional</b>' },
    { id: 'yx-c9', f: 'Quais são as fases do poder de polícia?', v: '<b>Ordem</b>, <b>consentimento</b>, <b>fiscalização</b> e <b>sanção</b>' },
    { id: 'yx-c10', f: 'Estatal pode multar?', v: '<b>Sim</b>, com lei, maioria pública e serviço <b>sem concorrência</b><br>A <b>ordem</b> nunca se delega' },
    { id: 'yx-c11', f: 'Atributos do poder de polícia?', v: '• Discricionariedade<br>• <b>Autoexecutoriedade</b><br>• Coercibilidade' },
    { id: 'yx-c12', f: 'Polícia administrativa × judiciária?', v: '• Administrativa: <b>atividades e bens</b><br>• Judiciária: <b>crimes</b>' },
    { id: 'yx-c13', f: 'Prazo para punir no poder de polícia federal?', v: '<b>5 anos</b><br>Processo parado: mais de <b>3 anos</b>' },
    { id: 'yx-c14', f: 'Excesso × desvio de poder?', v: '• Excesso: <b>competência</b><br>• Desvio: <b>finalidade</b>' }
  ],
  questoes: [
    { id: 'yx-ce01', b: 'Cebraspe', tipo: 'CE', s: 'vin', d: 2, k: 'yx-c1', q: 'No exercício do poder discricionário, o agente avalia a conveniência e a oportunidade dentro dos limites da lei.', gab: 'C', com: 'Fora da lei, haveria <b>arbitrariedade</b>.' },
    { id: 'yx-ce02', b: 'Cebraspe', tipo: 'CE', s: 'hie', d: 3, k: 'yx-c4', pg: 'x', q: 'O poder disciplinar alcança apenas os servidores públicos.', gab: 'E', x: ['apenas os servidores públicos', 'os servidores públicos e os particulares com vínculo específico com a Administração'], com: '<b>O correto seria:</b> a empresa <b>contratada</b>, por exemplo, também pode ser punida.' },
    { id: 'yx-ce03', b: 'Cebraspe', tipo: 'CE', s: 'hie', d: 3, k: 'yx-c5', l: ['p12'], pg: 'r', q: 'A delegação de competência exige que o órgão que a recebe seja hierarquicamente subordinado.', gab: 'E', x: ['exige', 'não exige'], com: '<b>O correto seria:</b> é a <b>avocação</b> que depende de hierarquia.' },
    { id: 'yx-ce04', b: 'Cebraspe', tipo: 'CE', s: 'reg', d: 2, k: 'yx-c6', l: ['c84'], q: 'O decreto que regulamenta uma lei não pode criar obrigação nela não prevista.', gab: 'C', com: 'Ele serve para a <b>fiel execução</b> da lei.' },
    { id: 'yx-ce05', b: 'Cebraspe', tipo: 'CE', s: 'reg', d: 3, k: 'yx-c7', l: ['c84'], pg: 't', q: 'O presidente da República pode extinguir, por decreto, cargos públicos ocupados.', gab: 'E', x: ['ocupados', 'vagos'], com: '<b>O correto seria:</b> se houver ocupante, é preciso <b>lei</b>.' },
    { id: 'yx-ce06', b: 'Cebraspe', tipo: 'CE', s: 'pol', d: 3, k: 'yx-c11', q: 'A cobrança de multa administrativa não paga depende de ação judicial, pois não tem autoexecutoriedade.', gab: 'C', com: 'Aplicar a multa é possível <b>sem o juiz</b>; tomar o dinheiro à força, não.' },
    { id: 'yx-ce07', b: 'Cebraspe', tipo: 'CE', s: 'pol', d: 3, k: 'yx-c10', q: 'Segundo o STF, a fase de ordem de polícia não pode ser delegada a pessoa jurídica de direito privado.', gab: 'C', com: 'Ela envolve <b>criar regras</b>, o que cabe ao Estado.' },
    { id: 'yx-ce08', b: 'Cebraspe', tipo: 'CE', s: 'abu', d: 2, k: 'yx-c14', pg: 'c', q: 'O agente que pratica ato de sua competência com finalidade diversa da prevista em lei incorre em excesso de poder.', gab: 'E', x: ['excesso', 'desvio'], com: '<b>O correto seria:</b> o excesso ocorre quando ele vai além da sua <b>competência</b>.' },
    { id: 'yx-ce09', b: 'Cebraspe', tipo: 'CE', s: 'vin', d: 3, k: 'yx-c2', q: 'A omissão do agente que tinha o dever legal de agir também pode caracterizar abuso de poder.', gab: 'C', com: 'O poder dado pela lei é também um <b>dever</b>.' },
    { id: 'yx-fgv01', b: 'FGV', tipo: 'ME', s: 'hie', d: 3, k: 'yx-c3', pg: 'c-ccc', q: 'Uma secretária de Estado reorganizou as tarefas entre os seus subordinados e passou a rever os atos deles. Ela exerceu o poder:',
      alt: ['disciplinar;', 'hierárquico;', 'de polícia;', 'regulamentar;', 'judicial.'], gab: 1, com: 'O foco é <b>organizar e comandar</b>.', ex: ['Não houve punição.', '', 'Não houve limite à liberdade de particulares.', 'Não houve norma para executar lei.', 'Ela atua na função administrativa.'] },
    { id: 'yx-fgv02', b: 'FGV', tipo: 'ME', s: 'pol', d: 3, k: 'yx-c10', pg: 'cccc-', q: 'Uma lei municipal autorizou uma sociedade de economia mista, de capital com maioria pública, a multar motoristas. Ela só presta serviço público próprio do Estado, sem concorrência. Segundo o STF, essa delegação é:',
      alt: ['inválida, pois a multa só pode ser aplicada por autarquia;', 'válida só se for feita por contrato;', 'válida só para emitir normas de trânsito;', 'inválida, por ter particulares no capital;', 'válida, inclusive para aplicar as multas.'], gab: 4, com: 'Todas as <b>condições</b> estão presentes.', ex: ['O STF admite a estatal nessas condições.', 'A delegação deve ser por lei.', 'A criação de normas é a fase que não se delega.', 'Basta a maioria pública.', ''] },
    { id: 'yx-fgv03', b: 'FGV', tipo: 'ME', s: 'abu', d: 3, k: 'yx-c14', pg: 'cc-cc', q: 'Um chefe, que tinha competência para remover servidores, transferiu uma servidora para outra cidade só para se vingar de uma denúncia. O ato tem vício de:',
      alt: ['forma, por falta de publicação;', 'competência, por excesso de poder;', 'finalidade, por desvio de poder;', 'objeto, por ser impossível;', 'competência, por usurpação de função.'], gab: 2, com: 'O <b>objetivo</b> foi pessoal.', ex: ['O caso não fala disso.', 'Ele tinha competência para remover.', '', 'A remoção era possível.', 'Ele ocupava o cargo de modo regular.'] },
    { id: 'yx-fgv04', b: 'FGV', tipo: 'ME', s: 'reg', d: 3, k: 'yx-c8', l: ['c49'], pg: '-cccc', q: 'Um decreto presidencial criou deveres que a lei regulamentada não previa. Segundo a Constituição, os efeitos do que passou do limite podem ser sustados pelo:',
      alt: ['Congresso Nacional;', 'Conselho Nacional de Justiça;', 'Tribunal de Contas da União;', 'Ministério Público;', 'Conselho da República.'], gab: 0, com: 'É um controle <b>político</b> sobre o Executivo.', ex: ['', 'Ele cuida do Judiciário.', 'A Constituição não lhe dá essa tarefa.', 'Ele pode acionar a Justiça, mas não susta.', 'Ele é órgão de consulta.'] },
    { id: 'yx-fgv05', b: 'FGV', tipo: 'ME', s: 'pol', d: 3, k: 'yx-c12', pg: 'ccc-c', q: 'A vigilância sanitária interditou uma padaria com alimentos estragados. No mesmo dia, a Polícia Civil abriu inquérito para apurar crime. As duas atuações são, respectivamente, de polícia:',
      alt: ['judiciária e administrativa;', 'administrativa e administrativa;', 'judiciária e judiciária;', 'administrativa e judiciária;', 'disciplinar e judiciária.'], gab: 3, com: 'A primeira recai sobre a <b>atividade</b>; a segunda, sobre o <b>crime</b>.', ex: ['A ordem está invertida.', 'O inquérito investiga crime.', 'A interdição recai sobre a atividade.', '', 'A padaria não tem vínculo especial com o Estado.'] },
    { id: 'yx-fgv06', b: 'FGV', tipo: 'ME', s: 'reg', d: 3, k: 'yx-c7', l: ['c84'], pg: 'c-ccc', q: 'O presidente da República quer mudar, por decreto, a organização interna de um ministério. Isso será possível se a mudança:',
      alt: ['criar apenas um novo órgão;', 'não aumentar a despesa nem criar ou extinguir órgão;', 'extinguir cargos ocupados;', 'aumentar a despesa em até 10%;', 'for aprovada antes pelo Senado.'], gab: 1, com: 'É um caso de decreto <b>autônomo</b>.', ex: ['A criação de órgão exige lei.', '', 'Só os vagos podem ser extintos assim.', 'Não pode haver aumento de despesa.', 'A Constituição não exige isso.'] },
    { id: 'yx-fgv07', b: 'FGV', tipo: 'ME', s: 'hie', d: 3, k: 'yx-c5', l: ['p12'], pg: 'cccc-', q: 'Por motivo relevante e justificado, um diretor chamou para si, por um mês, a decisão que cabia a um órgão subordinado. O nome dessa medida é:',
      alt: ['tutela;', 'delegação;', 'desconcentração;', 'convalidação;', 'avocação.'], gab: 4, com: 'É <b>excepcional e temporária</b>.', ex: ['Ela é o controle sobre a administração indireta.', 'Nela, a tarefa é passada a outro.', 'Ela cria órgãos.', 'Ela corrige o vício de um ato.', ''] },
    { id: 'yx-fcc01', b: 'FCC', tipo: 'ME', s: 'pol', d: 2, k: 'yx-c9', pg: 'cc-cc', q: 'A concessão de alvará de funcionamento corresponde à fase do poder de polícia chamada de',
      alt: ['ordem.', 'fiscalização.', 'consentimento.', 'sanção.', 'cobrança.'], gab: 2, com: 'É a <b>aprovação prévia</b> do Estado.', ex: ['Ela cria a regra.', 'Ela verifica o cumprimento.', '', 'Ela pune a infração.', 'Ela não é uma das quatro fases.'] },
    { id: 'yx-fcc02', b: 'FCC', tipo: 'ME', s: 'pol', d: 2, k: 'yx-c11', pg: '-cccc', q: 'O atributo que permite à Administração executar as suas decisões sem ordem judicial prévia é a',
      alt: ['autoexecutoriedade.', 'discricionariedade.', 'tipicidade.', 'indelegabilidade.', 'publicidade.'], gab: 0, com: 'Exemplo: <b>apreender</b> alimento estragado.', ex: ['', 'Ela é a margem de escolha.', 'Ela exige previsão do ato em lei.', 'Ela trata de passar a tarefa.', 'Ela trata da divulgação.'] },
    { id: 'yx-fcc03', b: 'FCC', tipo: 'ME', s: 'hie', d: 2, k: 'yx-c3', pg: 'ccc-c', q: 'A aplicação de suspensão a um servidor que cometeu falta funcional decorre diretamente do poder',
      alt: ['regulamentar.', 'de polícia.', 'normativo.', 'disciplinar.', 'vinculado.'], gab: 3, com: 'Ele serve para <b>punir</b>.', ex: ['Ele serve para editar normas.', 'Ele recai sobre os particulares em geral.', 'Ele serve para editar normas.', '', 'Ele não é o poder de punir em si.'] },
    { id: 'yx-fcc04', b: 'FCC', tipo: 'ME', s: 'vin', d: 1, k: 'yx-c1', pg: 'c-ccc', q: 'A licença para construir é exemplo de ato vinculado porque',
      alt: ['o agente decide se convém concedê-la.', 'quem cumpre os requisitos da lei tem direito a ela.', 'depende de ordem judicial.', 'pode ser negada sem motivo.', 'é dada só a servidores.'], gab: 1, com: 'Não há <b>juízo de conveniência</b>.', ex: ['Isso seria ato discricionário.', '', 'O próprio município concede.', 'A negativa precisa de motivo legal.', 'Ela é dada a qualquer pessoa que cumpra os requisitos.'] },
    { id: 'yx-fcc05', b: 'FCC', tipo: 'ME', s: 'pol', d: 3, k: 'yx-c13', l: ['x1'], pg: 'cc-cc', q: 'No âmbito federal, a ação punitiva no exercício do poder de polícia prescreve, em regra, em',
      alt: ['2 anos.', '3 anos.', '5 anos.', '10 anos.', '20 anos.'], gab: 2, com: 'Conta-se da <b>prática do ato</b>, ou do fim da infração permanente.', ex: ['O prazo é maior.', 'Esse é o tempo do processo parado.', '', 'O prazo é menor.', 'O prazo é menor.'] },
    { id: 'yx-fcc06', b: 'FCC', tipo: 'ME', s: 'abu', d: 3, k: 'yx-c14', pg: 'cccc-', q: 'Um fiscal que só podia advertir aplicou pena de interdição, que cabia ao seu superior. Houve',
      alt: ['desvio de finalidade.', 'uso regular do poder.', 'avocação.', 'poder vinculado.', 'excesso de poder.'], gab: 4, com: 'Ele foi além da sua <b>competência</b>.', ex: ['O problema não foi o objetivo.', 'Ele não podia aplicar essa pena.', 'Ela parte do superior.', 'O ato foi ilegal.', ''] },
    { id: 'yx-fcc07', b: 'FCC', tipo: 'ME', s: 'reg', d: 3, k: 'yx-c6', l: ['c84'], pg: 'cc-cc', q: 'Uma lei exige certo documento, e o decreto que a regulamenta detalha como entregá-lo. Esse decreto',
      alt: ['é ilegal, pois só a lei pode tratar do tema.', 'é autônomo.', 'é válido, pois permite a fiel execução da lei.', 'revoga a lei.', 'precisa de aprovação do Congresso.'], gab: 2, com: 'Ele <b>detalha</b> sem criar dever novo.', ex: ['O decreto pode detalhar a lei.', 'Ele depende da lei que detalha.', '', 'Decreto não revoga lei.', 'A Constituição não exige isso.'] },
    { id: 'yx-fcc08', b: 'FCC', tipo: 'ME', s: 'vin', d: 2, k: 'yx-c2', pg: '-cccc', q: 'Dizer que os poderes administrativos são poderes-deveres significa que o agente',
      alt: ['tem obrigação de usá-los quando a lei exige.', 'pode renunciar ao poder.', 'atua sem controle.', 'usa o poder quando quiser.', 'responde só por ação, nunca por omissão.'], gab: 0, com: 'O poder existe para servir ao <b>interesse público</b>.', ex: ['', 'O poder é irrenunciável.', 'Todo ato pode ser controlado.', 'Ele deve agir quando a lei exige.', 'A omissão também pode ser ilegal.'] }
  ]
});
})();
