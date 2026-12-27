/* Central de Estudos — Direito Constitucional › Organização do Estado. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';
centralAdd({
  id: 'const-estado', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, arts. 18 a 36 (com a EC 142, de dezembro de 2026), conferidos no Planalto; conceitos e mnemônicos em resumo nosso, conferidos em material de estudo; casos e questões próprios',
  resumo: [
    { t: '🗺️ Os entes da federação', ini: 'o Brasil é dividido em partes que se governam. Cada parte se chama ente.', h: `
      <p><b>São quatro entes:</b> União, estados, Distrito Federal e municípios. Todos têm <b>autonomia</b>.</p>
      <p><b>Soberania</b> é só da <b>República</b>. Os entes têm autonomia, e não soberania.</p>
      <p><b>Território não é ente:</b> ele faz parte da <b>União</b>. Hoje não existe nenhum.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Para criar</th><th>É preciso</th></tr></thead><tbody>
      <tr><td><b>Estado</b> ou território</td><td><b>Plebiscito</b> e lei <b>complementar</b> do Congresso</td></tr>
      <tr><td><b>Município</b></td><td>Estudo de <b>viabilidade</b>, <b>plebiscito</b> e lei <b>estadual</b>, no período fixado em lei complementar federal</td></tr></tbody></table></div>
      <p><b>Nenhum ente pode:</b> ter religião oficial, recusar <b>documento público</b> nem criar diferença entre brasileiros.</p>
      <p><b>Sair da federação é proibido.</b></p>` },
    { t: '🏛️ Competências da União', ini: 'a Constituição divide o trabalho entre os entes. A União cuida do que interessa ao país todo.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Exclusiva (art. 21)</th><th>Privativa (art. 22)</th></tr></thead><tbody>
      <tr><td><b>Serve para</b></td><td><b>Fazer</b></td><td><b>Legislar</b></td></tr>
      <tr><td><b>Pode passar?</b></td><td><b>Não</b></td><td><b>Sim</b>, aos estados</td></tr>
      <tr><td><b>Exemplo</b></td><td>Emitir moeda</td><td>Direito penal</td></tr></tbody></table></div>
      <p><b>Como passar a privativa:</b> por lei <b>complementar</b>, e só para <b>questões específicas</b>.</p>
      <p><b>Só a União legisla sobre (CAPACETE DE PM):</b> direito <b>c</b>ivil, <b>a</b>grário, <b>p</b>enal, <b>a</b>eronáutico, <b>c</b>omercial, <b>e</b>leitoral, <b>t</b>rabalho, <b>e</b>spacial, <b>de</b>sapropriação, <b>p</b>rocessual e <b>m</b>arítimo.</p>
      <p><b>Também só a União:</b> trânsito e transporte, seguridade social e proteção de dados pessoais.</p>` },
    { t: '🤝 Comum e concorrente', ini: 'algumas tarefas são de todos. E algumas leis podem ser feitas por mais de um ente.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Comum (art. 23)</th><th>Concorrente (art. 24)</th></tr></thead><tbody>
      <tr><td><b>Serve para</b></td><td><b>Fazer</b></td><td><b>Legislar</b></td></tr>
      <tr><td><b>Quem</b></td><td><b>Todos</b> os entes</td><td>União, estados e DF</td></tr>
      <tr><td><b>Exemplo</b></td><td>Cuidar da saúde</td><td>Direito tributário</td></tr></tbody></table></div>
      <p><b>Só a União, os estados e o DF legislam sobre (PUFETO):</b> direito <b>p</b>enitenciário, <b>u</b>rbanístico, <b>f</b>inanceiro, <b>e</b>conômico, <b>t</b>ributário e <b>o</b>rçamento.</p>
      <p><b>Como funciona a concorrente:</b></p>
      <ul><li>a União faz as <b>normas gerais</b>;</li><li>o estado <b>suplementa</b>;</li><li><b>sem lei federal</b>, o estado legisla por <b>completo</b>;</li><li>se a lei federal vier depois, ela <b>suspende</b> a estadual no que for contrária. Não revoga.</li></ul>
      <p><b>Novo (EC 142/2026):</b> segurança pública e defesa social entraram no art. 24.</p>` },
    { t: '🏙️ Estados, municípios e DF', ini: 'cada um tem a sua lei maior e as suas tarefas.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ente</th><th>Lei maior</th><th>Competência</th></tr></thead><tbody>
      <tr><td><b>Estado</b></td><td>Consti&shy;tuição estadual</td><td>O que <b>sobra</b> (residual)</td></tr>
      <tr><td><b>Município</b></td><td>Lei <b>orgânica</b></td><td>Interesse <b>local</b></td></tr>
      <tr><td><b>DF</b></td><td>Lei <b>orgânica</b></td><td>Do estado <b>e</b> do município</td></tr></tbody></table></div>
      <p><b>Lei orgânica:</b> <b>2 turnos</b>, intervalo mínimo de <b>10 dias</b> e <b>2/3</b> dos votos.</p>
      <p><b>O DF não pode</b> ser dividido em municípios. A polícia dele é mantida pela <b>União</b>.</p>
      <p><b>Gás canalizado:</b> é do <b>estado</b>. <b>Ônibus da cidade:</b> é do <b>município</b>.</p>
      <p><b>Região metropolitana:</b> o <b>estado</b> cria, por lei <b>complementar</b>.</p>
      <p><b>Vereador</b> só tem imunidade por <b>opiniões, palavras e votos</b>, no mandato e dentro do município.</p>` },
    { t: '🚨 Intervenção', ini: 'a regra é cada um cuidar de si. Em casos graves, um ente pode entrar no outro por um tempo.', h: `
      <p><b>Quem intervém em quem?</b> A União, nos <b>estados e no DF</b>. O estado, nos <b>seus municípios</b>.</p>
      <p><b>A União não intervém em município</b>, salvo se ele estiver em <b>território</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Motivo</th><th>Quem provoca</th></tr></thead><tbody>
      <tr><td>Invasão, ordem pública, dívida não paga por <b>mais de 2 anos</b></td><td>O <b>presidente</b> decide sozinho</td></tr>
      <tr><td>Coação ao <b>Legislativo ou Executivo</b></td><td>O Poder <b>solicita</b></td></tr>
      <tr><td>Coação ao <b>Judiciário</b></td><td>O <b>STF requisita</b></td></tr>
      <tr><td>Princípio <b>sensível</b> ou recusa a lei federal</td><td><b>PGR</b> pede e o <b>STF</b> aceita</td></tr></tbody></table></div>
      <p><b>O decreto</b> vai ao Congresso em <b>24 horas</b>. Dispensa isso quando basta suspender o ato, nos casos que passam pela <b>Justiça</b> ou envolvem <b>lei federal</b>.</p>
      <p><b>Princípios sensíveis:</b> forma republicana, direitos da pessoa humana, autonomia municipal, prestação de contas e gasto mínimo em <b>ensino e saúde</b>.</p>` }
  ],
  bizus: ['Soberania é da República; os entes têm autonomia.', 'Exclusiva faz e não passa; privativa legisla e pode passar.', 'Lei federal nova suspende a estadual; não revoga.', 'Estado fica com o que sobra; município, com o que é local.', 'A União não intervém em município de estado.'],
  jogos: [
    { id: 'zn-j1', tipo: 'liga', t: 'É ente da federação?', op: ['É', 'Não é'], itens: [
      { q: 'Território', r: 1, e: 'Ele integra a União.' }, { q: 'Município', r: 0, e: 'Ele tem autonomia.' }] },
    { id: 'zn-j2', tipo: 'liga', t: 'Exclusiva ou privativa?', op: ['Exclusiva', 'Privativa'], itens: [
      { q: 'Legislar sobre direito penal', r: 1, e: 'Legislar é do art. 22.' }, { q: 'Emitir moeda', r: 0, e: 'É tarefa, do art. 21.' }] },
    { id: 'zn-j3', tipo: 'liga', t: 'Privativa ou concorrente?', op: ['Privativa da União', 'Concorrente'], itens: [
      { q: 'Direito tributário', r: 1, e: 'É o T de PUFETO.' }, { q: 'Direito do trabalho', r: 0, e: 'É do art. 22.' }] },
    { id: 'zn-j4', tipo: 'liga', t: 'De quem é o serviço?', op: ['Estado', 'Município'], itens: [
      { q: 'Ônibus dentro da cidade', r: 1, e: 'É interesse local.' }, { q: 'Gás canalizado', r: 0, e: 'Está no art. 25, § 2º.' }] },
    { id: 'zn-j5', tipo: 'liga', t: 'Quem pode intervir?', op: ['União', 'Estado'], itens: [
      { q: 'Em um município do interior', r: 1, e: 'O estado intervém nos seus municípios.' }, { q: 'No Distrito Federal', r: 0, e: 'Vale a mesma regra dos estados.' }] }
  ],
  fonte: {
    o18: { r: 'CF, art. 18', u: C, t: 'Artigo 18. A organização político-administrativa da República Federativa do Brasil compreende a <b>União, os Estados, o Distrito Federal e os Municípios</b>, todos autônomos […]. § 2º Os <b>Territórios</b> Federais integram a União […]. § 3º Os Estados podem incorporar-se entre si, subdividir-se ou desmembrar-se […] mediante aprovação da população diretamente interessada, através de <b>plebiscito</b>, e do Congresso Nacional, por <b>lei complementar</b>. § 4º A criação, a incorporação, a fusão e o desmembramento de <b>Municípios</b>, far-se-ão por <b>lei estadual</b>, dentro do período determinado por Lei Complementar Federal, e dependerão de consulta prévia, mediante plebiscito, às populações dos Municípios envolvidos, após divulgação dos <b>Estudos de Viabilidade Municipal</b> […]' },
    o19: { r: 'CF, art. 19', u: C, t: 'Artigo 19. É <b>vedado</b> à União, aos Estados, ao Distrito Federal e aos Municípios: I - estabelecer <b>cultos religiosos</b> ou igrejas, subvencioná-los […] ressalvada, na forma da lei, a colaboração de interesse público; II - <b>recusar fé aos documentos públicos</b>; III - criar <b>distinções entre brasileiros</b> ou preferências entre si.' },
    o21: { r: 'CF, art. 21, I, II e VII', u: C, t: 'Artigo 21. Compete à União: I - manter relações com <b>Estados estrangeiros</b> […]; II - declarar a <b>guerra</b> e celebrar a paz; […] VII - emitir <b>moeda</b>;' },
    o22: { r: 'CF, art. 22, I, II, XI, XXIII e parágrafo único', u: C, t: 'Artigo 22. Compete <b>privativamente à União legislar</b> sobre: I - direito civil, comercial, penal, processual, eleitoral, agrário, marítimo, aeronáutico, espacial e do trabalho; II - desapropriação; […] XI - trânsito e transporte; […] XXIII - seguridade social; […] Parágrafo único. <b>Lei complementar</b> poderá autorizar os <b>Estados</b> a legislar sobre <b>questões específicas</b> das matérias relacionadas neste artigo.' },
    o23: { r: 'CF, art. 23, II e VI', u: C, t: 'Artigo 23. É competência <b>comum</b> da União, dos Estados, do Distrito Federal e dos <b>Municípios</b>: […] II - cuidar da <b>saúde</b> e assistência pública […]; VI - proteger o <b>meio ambiente</b> e combater a poluição em qualquer de suas formas;' },
    o24: { r: 'CF, art. 24, I, II, XVII e §§ 1º a 4º', u: C, t: 'Artigo 24. Compete à União, aos Estados e ao Distrito Federal legislar <b>concorrentemente</b> sobre: I - direito tributário, financeiro, penitenciário, econômico e urbanístico; II - orçamento; […] XVII - segurança pública e defesa social; […] § 1º No âmbito da legislação concorrente, a competência da União limitar-se-á a estabelecer <b>normas gerais</b>. § 2º A competência da União para legislar sobre normas gerais não exclui a competência <b>suplementar</b> dos Estados. § 3º <b>Inexistindo lei federal</b> sobre normas gerais, os Estados exercerão a competência legislativa <b>plena</b> […]. § 4º A superveniência de lei federal sobre normas gerais <b>suspende a eficácia</b> da lei estadual, no que lhe for contrário.' },
    o25: { r: 'CF, art. 25, §§ 1º a 3º', u: C, t: '§ 1º São <b>reservadas aos Estados</b> as competências que não lhes sejam vedadas por esta Constituição. § 2º Cabe aos Estados explorar diretamente, ou mediante concessão, os serviços locais de <b>gás canalizado</b> […]. § 3º Os Estados poderão, mediante <b>lei complementar</b>, instituir <b>regiões metropolitanas</b>, aglomerações urbanas e microrregiões […]' },
    o30: { r: 'CF, arts. 29, caput, e 30, I, II e V', u: C, t: 'Artigo 29. O Município reger-se-á por <b>lei orgânica</b>, votada em <b>dois turnos</b>, com o interstício mínimo de <b>dez dias</b>, e aprovada por <b>dois terços</b> dos membros da Câmara Municipal […]. Artigo 30. Compete aos Municípios: I - legislar sobre assuntos de <b>interesse local</b>; II - <b>suplementar</b> a legislação federal e a estadual no que couber; […] V - organizar e prestar […] os serviços públicos de interesse local, incluído o de <b>transporte coletivo</b> […];' },
    o32: { r: 'CF, art. 32, caput e § 1º', u: C, t: 'Artigo 32. O Distrito Federal, <b>vedada sua divisão em Municípios</b>, reger-se-á por lei orgânica […]. § 1º Ao Distrito Federal são atribuídas as competências legislativas reservadas aos <b>Estados e Municípios</b>.' },
    o34: { r: 'CF, arts. 34, V, a, e VII, e 35, caput', u: C, t: 'Artigo 34. A União <b>não intervirá</b> nos Estados nem no Distrito Federal, <b>exceto</b> para: […] V - reorganizar as finanças da unidade da Federação que: a) suspender o pagamento da dívida fundada por <b>mais de dois anos consecutivos</b>, salvo motivo de força maior; […] VII - assegurar a observância dos seguintes princípios constitucionais: a) forma republicana, sistema representativo e regime democrático; b) direitos da pessoa humana; c) <b>autonomia municipal</b>; d) prestação de contas […]; e) aplicação do <b>mínimo</b> exigido […] no ensino e […] saúde. Artigo 35. O Estado não intervirá em seus Municípios, nem a União nos Municípios localizados em <b>Território Federal</b>, exceto quando: […]' },
    o36: { r: 'CF, art. 36, I, III e § 1º', u: C, t: 'Artigo 36. A decretação da intervenção dependerá: I - no caso do art. 34, IV, de <b>solicitação</b> do Poder Legislativo ou do Poder Executivo coacto ou impedido, ou de <b>requisição do Supremo Tribunal Federal</b>, se a coação for exercida contra o Poder Judiciário; […] III - de provimento, pelo Supremo Tribunal Federal, de representação do <b>Procurador-Geral da República</b>, na hipótese do art. 34, VII, e no caso de recusa à execução de lei federal. § 1º O decreto de intervenção […] será submetido à apreciação do Congresso Nacional ou da Assembléia Legislativa do Estado, no prazo de <b>vinte e quatro horas</b>.' }
  },
  lei: [['o18', 'o19'], ['o21', 'o22'], ['o23', 'o24'], ['o25', 'o30', 'o32'], ['o34', 'o36']],
  subs: [['ent', 'Os entes'], ['uni', 'Competências da União'], ['con', 'Comum e concorrente'], ['est', 'Estados, municípios e DF'], ['int', 'Intervenção']],
  tec: [],
  cards: [
    { id: 'zn-c1', f: 'Quais são os entes da federação?', v: 'União, estados, DF e municípios<br>Território <b>não</b> é ente' },
    { id: 'zn-c2', f: 'Como se cria um estado?', v: '<b>Plebiscito</b> e lei <b>complementar</b> federal' },
    { id: 'zn-c3', f: 'Como se cria um município?', v: 'Viabilidade, <b>plebiscito</b> e lei <b>estadual</b>' },
    { id: 'zn-c4', f: 'Competência exclusiva × privativa?', v: '• Exclusiva: <b>fazer</b>, não passa<br>• Privativa: <b>legislar</b>, pode passar' },
    { id: 'zn-c5', f: 'Como a União passa a privativa aos estados?', v: 'Lei <b>complementar</b><br>Só questões específicas' },
    { id: 'zn-c6', f: 'CAPACETE DE PM: o que é?', v: 'Matérias em que <b>só a União</b> legisla' },
    { id: 'zn-c7', f: 'PUFETO: o que é?', v: 'Penitenciário, urbanístico, financeiro, econômico, tributário e orçamento<br><b>Concorrente</b>' },
    { id: 'zn-c8', f: 'Lei federal geral posterior faz o quê?', v: '<b>Suspende</b> a estadual no que for contrária<br>Não revoga' },
    { id: 'zn-c9', f: 'Não há lei federal geral: e o estado?', v: 'Legisla de forma <b>plena</b>' },
    { id: 'zn-c10', f: 'Competência do estado e do município?', v: '• Estado: o que <b>sobra</b><br>• Município: interesse <b>local</b>' },
    { id: 'zn-c11', f: 'Como se aprova a lei orgânica?', v: '<b>2 turnos</b>, 10 dias, <b>2/3</b>' },
    { id: 'zn-c12', f: 'Competência legislativa do DF?', v: 'Do <b>estado</b> e do <b>município</b>' },
    { id: 'zn-c13', f: 'A União intervém em município?', v: '<b>Não</b>, salvo em território' },
    { id: 'zn-c14', f: 'Princípio sensível violado: qual o caminho?', v: '<b>PGR</b> pede e o <b>STF</b> decide' },
    { id: 'zn-c15', f: 'Prazo do decreto de intervenção?', v: 'Vai ao Congresso em <b>24 horas</b>' },
    { id: 'zn-c16', f: 'Vedações do art. 19?', v: 'Religião oficial, recusar documento público, distinguir brasileiros' },
    { id: 'zn-c17', f: 'Quem cria região metropolitana?', v: 'O <b>estado</b>, por lei <b>complementar</b>' }
  ],
  questoes: [
    { id: 'zn-ce01', b: 'Cebraspe', tipo: 'CE', s: 'ent', d: 2, k: 'zn-c1', l: ['o18'], pg: 'c', q: 'Os territórios federais são entes autônomos da federação.', gab: 'E', x: ['são entes autônomos da federação', 'integram a União'], com: '<b>O correto seria:</b> os entes são União, estados, Distrito Federal e <b>municípios</b>.' },
    { id: 'zn-ce02', b: 'Cebraspe', tipo: 'CE', s: 'ent', d: 3, k: 'zn-c2', l: ['o18'], q: 'A divisão de um estado em dois depende de plebiscito com a população interessada e de lei complementar do Congresso Nacional.', gab: 'C', com: 'Para <b>município</b>, a lei é estadual.' },
    { id: 'zn-ce03', b: 'Cebraspe', tipo: 'CE', s: 'uni', d: 3, k: 'zn-c5', l: ['o22'], q: 'Lei complementar federal pode autorizar os estados a legislar sobre questões específicas de direito do trabalho.', gab: 'C', com: 'A competência <b>privativa</b> pode ser passada; a exclusiva, não.' },
    { id: 'zn-ce04', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'zn-c8', l: ['o24'], pg: 't', q: 'Na legislação concorrente, a lei federal de normas gerais posterior revoga a lei estadual, no que lhe for contrária.', gab: 'E', x: ['revoga', 'suspende a eficácia de'], com: '<b>O correto seria:</b> se a lei federal acabar, a estadual <b>volta</b> a valer.' },
    { id: 'zn-ce05', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'zn-c7', l: ['o24'], pg: 'x', q: 'Compete à União, aos estados, ao Distrito Federal e aos municípios legislar concorrentemente sobre direito tributário, segundo o art. 24 da Constituição.', gab: 'E', x: ['à União, aos estados, ao Distrito Federal e aos municípios', 'à União, aos estados e ao Distrito Federal'], com: '<b>O correto seria:</b> o artigo não cita os <b>municípios</b>.' },
    { id: 'zn-ce06', b: 'Cebraspe', tipo: 'CE', s: 'est', d: 3, k: 'zn-c12', l: ['o32'], q: 'O Distrito Federal tem as competências legislativas reservadas aos estados e aos municípios.', gab: 'C', com: 'Ele <b>não</b> pode ser dividido em municípios.' },
    { id: 'zn-ce07', b: 'Cebraspe', tipo: 'CE', s: 'est', d: 2, k: 'zn-c11', l: ['o30'], pg: 'k', q: 'A lei orgânica do município é votada em dois turnos e aprovada por três quintos dos membros da Câmara Municipal.', gab: 'E', x: ['três quintos', 'dois terços'], com: '<b>O correto seria:</b> três quintos é o número da <b>emenda</b> à Constituição.' },
    { id: 'zn-ce08', b: 'Cebraspe', tipo: 'CE', s: 'int', d: 3, k: 'zn-c13', l: ['o34'], q: 'A União não pode intervir em município localizado em um estado.', gab: 'C', com: 'Só cabe a intervenção dela em município de <b>território</b>.' },
    { id: 'zn-ce09', b: 'Cebraspe', tipo: 'CE', s: 'int', d: 3, k: 'zn-c15', l: ['o36'], q: 'O decreto de intervenção federal deve ser submetido ao Congresso Nacional em vinte e quatro horas, em regra.', gab: 'C', com: 'Há dispensa quando basta <b>suspender</b> o ato impugnado.' },
    { id: 'zn-fgv01', b: 'FGV', tipo: 'ME', s: 'uni', d: 3, k: 'zn-c6', l: ['o22'], pg: 'c-ccc', q: 'Um estado criou lei que torna crime jogar lixo na praia. Não há lei complementar que o autorize. A lei é:',
      alt: ['válida, pois a praia fica no estado;', 'inválida, pois só a União legisla sobre direito penal;', 'válida, pois o meio ambiente é tema comum;', 'inválida, pois o tema é do município;', 'válida, se o prefeito concordar.'], gab: 1, com: 'Criar crime é tema de <b>direito penal</b>.', ex: ['O lugar não muda a competência.', '', 'A tarefa é comum, mas criar crime não é.', 'O município também não pode criar crime.', 'A concordância não dá competência.'] },
    { id: 'zn-fgv02', b: 'FGV', tipo: 'ME', s: 'con', d: 3, k: 'zn-c9', l: ['o24'], pg: 'cccc-', q: 'A União ainda não editou normas gerais sobre certo tema de proteção ao consumidor. Um estado quer legislar sobre ele. O estado:',
      alt: ['pode, só para repetir a lei de outro estado;', 'deve esperar a lei federal;', 'pode, só com lei complementar federal;', 'não pode, pois o tema é exclusivo da União;', 'pode legislar de forma plena.'], gab: 4, com: 'Se a lei federal vier depois, a estadual fica <b>suspensa</b> no que for contrária.', ex: ['Essa condição não existe.', 'A falta dela não impede o estado.', 'Essa autorização é da competência privativa.', 'O tema é concorrente.', ''] },
    { id: 'zn-fgv03', b: 'FGV', tipo: 'ME', s: 'ent', d: 3, k: 'zn-c3', l: ['o18'], pg: 'cc-cc', q: 'Os moradores de um distrito querem que ele vire município. Além do estudo de viabilidade e do plebiscito, a criação depende de:',
      alt: ['decreto do prefeito;', 'lei municipal;', 'lei estadual;', 'decisão do Supremo Tribunal Federal;', 'emenda à Constituição.'], gab: 2, com: 'A lei complementar <b>federal</b> fixa só o período.', ex: ['O prefeito não cria município.', 'A lei é de outro ente.', '', 'O STF não cria município.', 'A Constituição já traz o procedimento.'] },
    { id: 'zn-fgv04', b: 'FGV', tipo: 'ME', s: 'est', d: 3, k: 'zn-c10', l: ['o30'], pg: '-cccc', q: 'Uma cidade quer definir as linhas e os horários dos ônibus que circulam só dentro dela. A competência é:',
      alt: ['do município, por ser interesse local;', 'da União, por tratar de transporte;', 'do estado, por ser residual;', 'do Congresso Nacional;', 'da empresa de ônibus.'], gab: 0, com: 'O transporte coletivo local tem caráter <b>essencial</b>.', ex: ['', 'Ela cuida do transporte interestadual.', 'O tema foi dado a outro ente.', 'Ele não cuida do serviço local.', 'Ela só executa o serviço.'] },
    { id: 'zn-fgv05', b: 'FGV', tipo: 'ME', s: 'int', d: 3, k: 'zn-c14', l: ['o36'], pg: 'ccc-c', q: 'Um estado deixou de aplicar o mínimo exigido em saúde. Para a intervenção federal por esse motivo, é preciso:',
      alt: ['só a vontade do presidente;', 'pedido da Assembleia Legislativa;', 'lei complementar federal;', 'representação do Procurador-Geral da República, aceita pelo STF;', 'plebiscito no estado.'], gab: 3, com: 'É violação de princípio <b>sensível</b>.', ex: ['Esse caso passa pela Justiça.', 'Esse pedido vale para a coação de Poder.', 'A Constituição não exige isso.', '', 'A Constituição não exige isso.'] },
    { id: 'zn-fgv06', b: 'FGV', tipo: 'ME', s: 'ent', d: 3, k: 'zn-c16', l: ['o19'], pg: 'c-ccc', q: 'Uma prefeitura só aceita certidões emitidas por cartórios do seu próprio estado. A exigência é:',
      alt: ['válida, pela autonomia municipal;', 'inválida, pois não se pode recusar fé a documento público;', 'válida, se houver decreto;', 'inválida, pois cartório é órgão da União;', 'válida, por segurança.'], gab: 1, com: 'Documento público tem <b>fé</b> em todo o país.', ex: ['A autonomia tem esse limite.', '', 'O decreto não afasta a Constituição.', 'O motivo é outro.', 'A segurança não autoriza a recusa geral.'] },
    { id: 'zn-fgv07', b: 'FGV', tipo: 'ME', s: 'int', d: 3, k: 'zn-c14', l: ['o36'], pg: 'cccc-', q: 'O governador de um estado impede o Tribunal de Justiça local de funcionar. A intervenção federal depende de:',
      alt: ['solicitação do próprio governador;', 'autorização da Assembleia Legislativa;', 'voto dos eleitores;', 'parecer do Tribunal de Contas;', 'requisição do Supremo Tribunal Federal.'], gab: 4, com: 'A coação atinge o Poder <b>Judiciário</b>.', ex: ['Ele é o autor da coação.', 'Ela não decide esse caso.', 'A Constituição não prevê isso.', 'Ele não atua nesse caso.', ''] },
    { id: 'zn-fcc01', b: 'FCC', tipo: 'ME', s: 'uni', d: 2, k: 'zn-c4', l: ['o21'], pg: 'cc-cc', q: 'É competência da União, que não pode ser delegada,',
      alt: ['explorar o gás canalizado.', 'cuidar da saúde pública.', 'emitir moeda.', 'organizar o transporte coletivo local.', 'proteger o meio ambiente.'], gab: 2, com: 'Está no <b>art. 21</b>.', ex: ['É do estado.', 'É tarefa de todos os entes.', '', 'É do município.', 'É tarefa de todos os entes.'] },
    { id: 'zn-fcc02', b: 'FCC', tipo: 'ME', s: 'con', d: 2, k: 'zn-c7', l: ['o24'], pg: '-cccc', q: 'É matéria de legislação concorrente',
      alt: ['direito financeiro.', 'direito eleitoral.', 'desapropriação.', 'direito civil.', 'trânsito.'], gab: 0, com: 'É uma das matérias do <b>PUFETO</b>.', ex: ['', 'É privativa da União.', 'É privativa da União.', 'É privativa da União.', 'É privativa da União.'] },
    { id: 'zn-fcc03', b: 'FCC', tipo: 'ME', s: 'est', d: 2, k: 'zn-c17', l: ['o25'], pg: 'ccc-c', q: 'As regiões metropolitanas são instituídas por',
      alt: ['lei ordinária federal.', 'decreto do governador.', 'acordo entre prefeitos.', 'lei complementar estadual.', 'lei orgânica municipal.'], gab: 3, com: 'Elas reúnem municípios <b>vizinhos</b>.', ex: ['A criação não é da União.', 'É preciso lei.', 'A criação é do estado.', '', 'A criação é do estado.'] },
    { id: 'zn-fcc04', b: 'FCC', tipo: 'ME', s: 'est', d: 3, k: 'zn-c10', l: ['o25'], pg: 'c-ccc', q: 'As competências que a Constituição não veda aos estados são',
      alt: ['da União.', 'reservadas aos próprios estados.', 'dos municípios.', 'do Senado Federal.', 'comuns a todos os entes.'], gab: 1, com: 'É a competência <b>residual</b>.', ex: ['Ela tem competências listadas.', '', 'Eles cuidam do interesse local.', 'Ele não é ente.', 'As comuns estão no art. 23.'] },
    { id: 'zn-fcc05', b: 'FCC', tipo: 'ME', s: 'ent', d: 2, k: 'zn-c1', l: ['o18'], pg: 'cccc-', q: 'Sobre a federação brasileira, é correto afirmar que',
      alt: ['os estados são soberanos.', 'os municípios não são entes.', 'o estado pode se separar do país.', 'o território é ente autônomo.', 'todos os entes têm autonomia.'], gab: 4, com: 'Soberana é a <b>República</b>.', ex: ['Eles têm autonomia.', 'Eles são entes autônomos.', 'A separação é proibida.', 'Ele integra a União.', ''] },
    { id: 'zn-fcc06', b: 'FCC', tipo: 'ME', s: 'int', d: 3, k: 'zn-c13', l: ['o34'], pg: 'cc-cc', q: 'Pode haver intervenção da União nos estados para',
      alt: ['cobrar imposto municipal.', 'trocar governador impopular.', 'reorganizar as finanças do que não pagar a dívida fundada por mais de dois anos.', 'mudar a Constituição estadual.', 'atender a pedido de prefeito descontente.'], gab: 2, com: 'O prazo é de anos <b>seguidos</b>.', ex: ['A Constituição não prevê isso.', 'A Constituição não prevê isso.', '', 'A Constituição não prevê isso.', 'A Constituição não prevê isso.'] },
    { id: 'zn-fcc07', b: 'FCC', tipo: 'ME', s: 'uni', d: 3, k: 'zn-c5', l: ['o22'], pg: '-cccc', q: 'A autorização para que os estados legislem sobre questão específica de matéria privativa da União é dada por',
      alt: ['lei complementar.', 'decreto presidencial.', 'medida provisória.', 'resolução da Câmara.', 'lei estadual.'], gab: 0, com: 'Ela alcança só questões <b>específicas</b>.', ex: ['', 'O instrumento é uma lei.', 'Ela não trata de matéria de lei complementar.', 'O instrumento é uma lei.', 'A autorização vem da União.'] },
    { id: 'zn-fcc08', b: 'FCC', tipo: 'ME', s: 'con', d: 1, k: 'zn-c4', l: ['o23'], pg: 'ccc-c', q: 'Cuidar da saúde e proteger o meio ambiente são competências',
      alt: ['exclusivas da União.', 'exclusivas dos municípios.', 'residuais dos estados.', 'comuns a todos os entes.', 'privativas do Distrito Federal.'], gab: 3, com: 'Elas são <b>administrativas</b>: tratam de fazer.', ex: ['Todos os entes participam.', 'Todos os entes participam.', 'Elas estão listadas na Constituição.', '', 'Todos os entes participam.'] }
  ]
});
})();
