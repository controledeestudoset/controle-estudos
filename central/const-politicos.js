/* Central de Estudos — Direito Constitucional › Direitos políticos e partidos. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';
centralAdd({
  id: 'const-politicos', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, arts. 14 a 17 (com as ECs 142 e 143, de dezembro de 2026), conferidos no Planalto; Súmula Vinculante 18 e explicações em resumo nosso, conferidas em material de estudo; casos e questões próprios',
  resumo: [
    { t: '🗳️ Voto e participação', ini: 'o povo manda no país. O voto é uma das formas de mandar.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Voto</th><th>Quem</th></tr></thead><tbody>
      <tr><td><b>Obri&shy;gatório</b></td><td>Maiores de <b>18</b></td></tr>
      <tr><td><b>Facultativo</b></td><td><b>16 e 17</b> anos, maiores de <b>70</b> e <b>analfabetos</b></td></tr>
      <tr><td><b>Proibido</b></td><td><b>Estrangeiro</b> e <b>conscrito</b> (no serviço militar obrigatório)</td></tr></tbody></table></div>
      <p><b>O voto é</b> direto, secreto, universal, periódico e de <b>igual valor</b>.</p>
      <p><b>O povo decide direto por três meios:</b></p>
      <ul><li><b>plebiscito:</b> consulta <b>antes</b> do ato;</li><li><b>referendo:</b> consulta <b>depois</b> do ato;</li><li><b>iniciativa popular:</b> o povo <b>propõe</b> uma lei.</li></ul>` },
    { t: '✅ Quem pode ser eleito', ini: 'para ser candidato, a pessoa precisa cumprir seis condições.', h: `
      <p><b>As seis condições:</b> nacionalidade brasileira, direitos políticos <b>plenos</b>, alistamento, domicílio no lugar, filiação a <b>partido</b> e idade mínima.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Idade</th><th>Cargo</th></tr></thead><tbody>
      <tr><td><b>35</b></td><td>Presidente, vice e <b>senador</b></td></tr>
      <tr><td><b>30</b></td><td>Governador e vice</td></tr>
      <tr><td><b>21</b></td><td>Deputado, prefeito, vice-prefeito e juiz de paz</td></tr>
      <tr><td><b>18</b></td><td>Vereador</td></tr></tbody></table></div>
      <p><b>Analfabeto pode votar?</b> <b>Sim</b>. <b>Pode ser eleito?</b> <b>Não</b>.</p>
      <p><b>Militar candidato:</b></p>
      <ul><li>com <b>menos de 10 anos</b> de serviço: <b>sai</b> da atividade;</li><li>com <b>mais de 10</b>: é <b>agregado</b> (afastado) e, se eleito, vai para a <b>inatividade</b>.</li></ul>` },
    { t: '🚫 Inelegibilidades', ini: 'algumas pessoas não podem ser candidatas, para a disputa ser justa.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Situação</th><th>Regra</th></tr></thead><tbody>
      <tr><td><b>Reeleição</b> no Executivo</td><td><b>Uma</b> vez seguida</td></tr>
      <tr><td><b>Outro cargo</b></td><td>O chefe do Executivo deve <b>renunciar 6 meses</b> antes</td></tr>
      <tr><td><b>Parentes</b></td><td>Cônjuge e parentes até o <b>2º grau</b>, no território do chefe</td></tr></tbody></table></div>
      <p><b>Reeleição não exige renúncia.</b> Quem disputa <b>outro</b> cargo é que precisa sair.</p>
      <p><b>Parente que já tem mandato</b> e tenta a <b>reeleição</b> <b>pode</b> concorrer.</p>
      <p><b>Exemplo:</b> a filha do prefeito não pode ser vereadora <b>naquele município</b>, mas pode ser deputada estadual.</p>
      <p><b>Separar durante o mandato não resolve:</b> o ex-cônjuge continua inelegível (Súmula Vinculante 18).</p>
      <p><b>Outros casos de inelegibilidade</b> só por lei <b>complementar</b>.</p>
      <p><b>Impugnar o mandato:</b> até <b>15 dias</b> da diplomação, com prova de abuso econômico, corrupção ou fraude. Corre em <b>segredo</b>.</p>` },
    { t: '⛔ Perda e suspensão (regra nova)', ini: 'ninguém pode ter os direitos políticos cassados. Mas eles podem ser perdidos ou suspensos.', h: `
      <p><b>Cassação é proibida.</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Causa (art. 15)</th><th>Efeito</th></tr></thead><tbody>
      <tr><td>Cancelar a <b>naturalização</b> por sentença final</td><td><b>Perda</b></td></tr>
      <tr><td><b>Condenação criminal</b> final</td><td>Suspensão, <b>enquanto durar</b></td></tr>
      <tr><td><b>Prisão provisória</b> (nova)</td><td>Suspensão, <b>enquanto recolhido</b></td></tr>
      <tr><td><b>Improbi&shy;dade</b></td><td>Suspensão</td></tr>
      <tr><td>Incapacidade civil <b>absoluta</b></td><td>Suspensão</td></tr></tbody></table></div>
      <p><b>A sexta causa</b> é recusar uma obrigação de todos <b>e</b> também a prestação alternativa.</p>
      <p><b>O que mudou:</b> antes de dezembro de 2026, o preso provisório <b>podia votar</b>. A EC 142/2026 incluiu esse caso no art. 15. Questões antigas trazem a regra anterior.</p>
      <p><b>Anualidade eleitoral:</b> a lei que muda o processo eleitoral <b>vale logo</b>, mas <b>não se aplica</b> à eleição que ocorra em até <b>1 ano</b>.</p>` },
    { t: '🎌 Partidos políticos', ini: 'partido é livre para nascer, mas tem regras a cumprir.', h: `
      <p><b>Quatro deveres:</b> ter caráter <b>nacional</b>, não receber dinheiro <b>estrangeiro</b>, <b>prestar contas</b> à Justiça Eleitoral e funcionar no Parlamento conforme a lei.</p>
      <p><b>Como nasce:</b> primeiro, a <b>personalidade jurídica</b> na lei civil. Depois, o registro do estatuto no <b>TSE</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Coligação</th><th>Pode?</th></tr></thead><tbody>
      <tr><td>Eleição <b>majoritária</b> (prefeito, senador)</td><td><b>Sim</b></td></tr>
      <tr><td>Eleição <b>proporcional</b> (vereador, deputado)</td><td><b>Não</b></td></tr></tbody></table></div>
      <p><b>Dinheiro do fundo e tempo de TV:</b> só para partido com um <b>mínimo</b> de votos ou de deputados federais. A regra completa é de <b>3%</b> dos votos válidos ou <b>15</b> deputados, em <b>1/3</b> dos estados, com aumento aos poucos até as eleições de 2030.</p>
      <p><b>Deputado ou vereador que sai do partido</b> perde o mandato. Não perde com <b>anuência</b> do partido ou <b>justa causa</b>.</p>
      <p><b>Doação de campanha:</b> a EC 143/2026 permite doação de <b>pessoa física e jurídica</b>, nos termos da lei. Antes, a empresa não podia doar.</p>` }
  ],
  bizus: ['Plebiscito é antes; referendo é depois.', '35, 30, 21 e 18.', 'Mesmo cargo: não renuncia. Outro cargo: renuncia 6 meses antes.', 'Cassar, nunca; suspender ou perder, só no art. 15.', 'Coligação só na majoritária.'],
  jogos: [
    { id: 'zm-j1', tipo: 'liga', t: 'O voto é...?', op: ['Obrigatório', 'Facultativo', 'Proibido'], itens: [
      { q: 'Pessoa de 75 anos', r: 1, e: 'Passou dos 70.' }, { q: 'Estrangeiro', r: 2, e: 'Ele não pode se alistar.' }, { q: 'Pessoa alfabetizada de 30 anos', r: 0, e: 'É a regra geral.' }] },
    { id: 'zm-j2', tipo: 'liga', t: 'Qual a idade mínima?', op: ['35', '30', '21'], itens: [
      { q: 'Governador', r: 1, e: 'O vice também.' }, { q: 'Prefeito', r: 2, e: 'É a mesma do deputado.' }, { q: 'Senador', r: 0, e: 'É a mesma do presidente.' }] },
    { id: 'zm-j3', tipo: 'liga', t: 'Precisa renunciar 6 meses antes?', op: ['Precisa', 'Não precisa'], itens: [
      { q: 'Governador que quer ser senador', r: 0, e: 'É outro cargo.' }, { q: 'Prefeito que tenta a reeleição', r: 1, e: 'É o mesmo cargo.' }] },
    { id: 'zm-j4', tipo: 'liga', t: 'Perda ou suspensão?', op: ['Perda', 'Suspensão'], itens: [
      { q: 'Condenação criminal final', r: 1, e: 'Dura enquanto durarem os efeitos.' }, { q: 'Naturalização cancelada', r: 0, e: 'A pessoa deixa de ser brasileira.' }] },
    { id: 'zm-j5', tipo: 'liga', t: 'Pode haver coligação?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Para vereador', r: 1, e: 'A eleição é proporcional.' }, { q: 'Para prefeito', r: 0, e: 'A eleição é majoritária.' }] }
  ],
  fonte: {
    v14: { r: 'CF, art. 14, caput e §§ 1º e 2º', u: C, t: 'Artigo 14. A soberania popular será exercida pelo sufrágio universal e pelo <b>voto direto e secreto, com valor igual para todos</b>, e, nos termos da lei, mediante: I - <b>plebiscito</b>; II - <b>referendo</b>; III - <b>iniciativa popular</b>. § 1º O alistamento eleitoral e o voto são: I - <b>obrigatórios</b> para os maiores de dezoito anos; II - <b>facultativos</b> para: a) os analfabetos; b) os maiores de setenta anos; c) os maiores de dezesseis e menores de dezoito anos. § 2º Não podem alistar-se como eleitores os <b>estrangeiros</b> e, durante o período do serviço militar obrigatório, os <b>conscritos</b>.' },
    e14: { r: 'CF, art. 14, §§ 3º, VI, 4º e 8º', u: C, t: 'VI - a idade mínima de: a) <b>trinta e cinco</b> anos para Presidente e Vice-Presidente da República e Senador; b) <b>trinta</b> anos para Governador e Vice-Governador de Estado e do Distrito Federal; c) <b>vinte e um</b> anos para Deputado Federal, Deputado Estadual ou Distrital, Prefeito, Vice-Prefeito e juiz de paz; d) <b>dezoito</b> anos para Vereador. § 4º São inelegíveis os <b>inalistáveis e os analfabetos</b>. […] § 8º O militar alistável é elegível, atendidas as seguintes condições: I - se contar <b>menos de dez anos</b> de serviço, deverá afastar-se da atividade; II - se contar <b>mais de dez anos</b> de serviço, será agregado pela autoridade superior e, se eleito, passará automaticamente, no ato da diplomação, para a inatividade.' },
    i14: { r: 'CF, art. 14, §§ 5º a 7º', u: C, t: '§ 5º O Presidente da República, os Governadores de Estado e do Distrito Federal, os Prefeitos […] poderão ser <b>reeleitos para um único período subsequente</b>. § 6º Para concorrerem a <b>outros cargos</b>, o Presidente da República, os Governadores de Estado e do Distrito Federal e os Prefeitos devem <b>renunciar</b> aos respectivos mandatos até <b>seis meses</b> antes do pleito. § 7º São inelegíveis, no <b>território de jurisdição do titular</b>, o cônjuge e os parentes consanguíneos ou afins, até o <b>segundo grau</b> ou por adoção, do Presidente da República, de Governador […], de Prefeito […], salvo se <b>já titular de mandato eletivo e candidato à reeleição</b>.' },
    m14: { r: 'CF, art. 14, §§ 10 e 11', u: C, t: '§ 10 - O mandato eletivo poderá ser impugnado ante a Justiça Eleitoral no prazo de <b>quinze dias contados da diplomação</b>, instruída a ação com provas de abuso do poder econômico, corrupção ou fraude. § 11 - A ação de impugnação de mandato tramitará em <b>segredo de justiça</b> […]' },
    p15: { r: 'CF, art. 15 (com a EC 142/2026)', u: C, t: 'Artigo 15. É <b>vedada a cassação</b> de direitos políticos, cuja perda ou suspensão só se dará nos casos de: I - cancelamento da naturalização por sentença transitada em julgado; II - incapacidade civil absoluta; III - condenação criminal transitada em julgado, <b>enquanto durarem seus efeitos</b>; III-A - <b>prisão provisória, durante o período de recolhimento</b>; IV - recusa de cumprir obrigação a todos imposta ou prestação alternativa […]; V - improbidade administrativa […]' },
    p16: { r: 'CF, art. 16', u: C, t: 'Artigo 16. A lei que alterar o processo eleitoral entrará em vigor na <b>data de sua publicação</b>, <b>não se aplicando</b> à eleição que ocorra até <b>um ano</b> da data de sua vigência.' },
    p17: { r: 'CF, art. 17, I a III e §§ 1º, 2º, 6º e 10 (com a EC 143/2026)', u: C, t: 'I - caráter <b>nacional</b>; II - proibição de recebimento de recursos financeiros de entidade ou governo <b>estrangeiros</b> […]; III - prestação de contas à <b>Justiça Eleitoral</b>; […] § 1º É assegurada aos partidos políticos autonomia […] para adotar os critérios de escolha e o regime de suas coligações nas eleições <b>majoritárias</b>, <b>vedada</b> a sua celebração nas eleições <b>proporcionais</b> […]. § 2º Os partidos políticos, <b>após adquirirem personalidade jurídica</b>, na forma da lei civil, registrarão seus estatutos no <b>Tribunal Superior Eleitoral</b>. […] § 6º Os Deputados […] e os Vereadores que se desligarem do partido pelo qual tenham sido eleitos <b>perderão o mandato</b>, salvo nos casos de anuência do partido ou de outras hipóteses de justa causa estabelecidas em lei […]. § 10. É permitido, nos termos da lei, o financiamento de campanhas eleitorais por meio de doações de pessoas <b>físicas e jurídicas</b>.' }
  },
  lei: [['v14'], ['e14'], ['i14', 'm14'], ['p15', 'p16'], ['p17']],
  subs: [['vot', 'Voto e participação'], ['ele', 'Quem pode ser eleito'], ['ine', 'Inelegibilidades'], ['sus', 'Perda e suspensão'], ['par', 'Partidos políticos']],
  tec: [],
  cards: [
    { id: 'zm-c1', f: 'Para quem o voto é facultativo?', v: '• <b>16 e 17</b> anos<br>• Maiores de <b>70</b><br>• <b>Analfabetos</b>' },
    { id: 'zm-c2', f: 'Quem não pode se alistar?', v: '<b>Estrangeiro</b> e <b>conscrito</b>' },
    { id: 'zm-c3', f: 'Plebiscito × referendo?', v: '• Plebiscito: <b>antes</b><br>• Referendo: <b>depois</b>' },
    { id: 'zm-c4', f: 'Idades mínimas para os cargos?', v: '• <b>35</b>: presidente e senador<br>• <b>30</b>: governador<br>• <b>21</b>: deputado e prefeito<br>• <b>18</b>: vereador' },
    { id: 'zm-c5', f: 'Analfabeto vota? É eleito?', v: '• Vota: <b>sim</b>, se quiser<br>• É eleito: <b>não</b>' },
    { id: 'zm-c6', f: 'Militar candidato: regra dos 10 anos?', v: '• Menos: <b>sai</b> da atividade<br>• Mais: <b>agregado</b>' },
    { id: 'zm-c7', f: 'Quem disputa outro cargo faz o quê?', v: 'Chefe do Executivo <b>renuncia 6 meses</b> antes' },
    { id: 'zm-c8', f: 'Parentes do chefe do Executivo?', v: 'Inelegíveis até o <b>2º grau</b><br>No território dele' },
    { id: 'zm-c9', f: 'Separação no mandato afasta a inelegibilidade?', v: '<b>Não</b><br>Súmula Vinculante 18' },
    { id: 'zm-c10', f: 'Prazo para impugnar o mandato?', v: '<b>15 dias</b> da diplomação' },
    { id: 'zm-c11', f: 'Direitos políticos podem ser cassados?', v: '<b>Não</b><br>Só perda ou suspensão' },
    { id: 'zm-c12', f: 'Preso provisório: direitos políticos?', v: '<b>Suspensos</b> enquanto recolhido<br>EC 142/2026' },
    { id: 'zm-c13', f: 'O que é a anualidade eleitoral?', v: 'A lei nova não vale para eleição em até <b>1 ano</b>' },
    { id: 'zm-c14', f: 'Em qual eleição pode haver coligação?', v: 'Só na <b>majoritária</b>' },
    { id: 'zm-c15', f: 'Como nasce um partido?', v: '1. Personalidade na lei <b>civil</b><br>2. Registro no <b>TSE</b>' },
    { id: 'zm-c16', f: 'Vereador sai do partido: perde o mandato?', v: '<b>Sim</b>, salvo anuência ou <b>justa causa</b>' },
    { id: 'zm-c17', f: 'Empresa pode doar para campanha?', v: '<b>Sim</b>, nos termos da lei<br>EC 143/2026' }
  ],
  questoes: [
    { id: 'zm-ce01', b: 'Cebraspe', tipo: 'CE', s: 'vot', d: 2, k: 'zm-c1', l: ['v14'], pg: 't', q: 'O voto do analfabeto é proibido.', gab: 'E', x: ['proibido', 'facultativo'], com: '<b>O correto seria:</b> ele pode <b>votar</b>, mas não pode ser eleito.' },
    { id: 'zm-ce02', b: 'Cebraspe', tipo: 'CE', s: 'vot', d: 3, k: 'zm-c3', l: ['v14'], pg: 'i', q: 'No plebiscito, o povo é consultado depois da criação do ato.', gab: 'E', x: ['depois', 'antes'], com: '<b>O correto seria:</b> a consulta posterior é o <b>referendo</b>.' },
    { id: 'zm-ce03', b: 'Cebraspe', tipo: 'CE', s: 'ele', d: 3, k: 'zm-c6', l: ['e14'], q: 'O militar com menos de dez anos de serviço que se candidata deve se afastar da atividade.', gab: 'C', com: 'Com <b>mais</b> de dez anos, ele é agregado.' },
    { id: 'zm-ce04', b: 'Cebraspe', tipo: 'CE', s: 'ine', d: 3, k: 'zm-c7', l: ['i14'], pg: 'r', q: 'O prefeito que tenta a reeleição deve renunciar ao mandato seis meses antes da eleição.', gab: 'E', x: ['deve renunciar', 'não precisa renunciar'], com: '<b>O correto seria:</b> a renúncia só é exigida para disputar <b>outro cargo</b>.' },
    { id: 'zm-ce05', b: 'Cebraspe', tipo: 'CE', s: 'ine', d: 3, k: 'zm-c9', q: 'O divórcio no curso do mandato não afasta a inelegibilidade do ex-cônjuge do governador.', gab: 'C', com: 'É a <b>Súmula Vinculante 18</b>.' },
    { id: 'zm-ce06', b: 'Cebraspe', tipo: 'CE', s: 'sus', d: 3, k: 'zm-c12', l: ['p15'], q: 'A prisão provisória suspende os direitos políticos durante o período de recolhimento.', gab: 'C', com: 'A regra veio com a <b>EC 142/2026</b>.' },
    { id: 'zm-ce07', b: 'Cebraspe', tipo: 'CE', s: 'sus', d: 3, k: 'zm-c13', l: ['p16'], pg: 'c', q: 'A lei que altera o processo eleitoral só entra em vigor um ano depois da publicação.', gab: 'E', x: ['só entra em vigor um ano depois da publicação', 'entra em vigor na publicação, mas não se aplica à eleição que ocorra em até um ano'], com: '<b>O correto seria:</b> <b>vigência</b> e <b>aplicação</b> são coisas diferentes.' },
    { id: 'zm-ce08', b: 'Cebraspe', tipo: 'CE', s: 'par', d: 3, k: 'zm-c14', l: ['p17'], pg: 'x', q: 'Os partidos podem fazer coligações nas eleições majoritárias e proporcionais.', gab: 'E', x: ['majoritárias e proporcionais', 'majoritárias, mas não nas proporcionais'], com: '<b>O correto seria:</b> para deputado e vereador, a coligação é <b>proibida</b>.' },
    { id: 'zm-ce09', b: 'Cebraspe', tipo: 'CE', s: 'par', d: 3, k: 'zm-c15', l: ['p17'], q: 'O partido adquire personalidade jurídica na forma da lei civil e depois registra o estatuto no Tribunal Superior Eleitoral.', gab: 'C', com: 'O registro no TSE é o <b>segundo</b> passo.' },
    { id: 'zm-fgv01', b: 'FGV', tipo: 'ME', s: 'ine', d: 3, k: 'zm-c8', l: ['i14'], pg: 'c-ccc', q: 'O irmão da governadora de um estado quer ser candidato, pela primeira vez, a deputado estadual no mesmo estado. Ela segue no cargo. Ele:',
      alt: ['é elegível, pois irmão não é parente próximo;', 'é inelegível, no território em que ela governa;', 'é elegível, pois o cargo é outro;', 'é elegível, se for de outro partido;', 'é inelegível em todo o Brasil.'], gab: 1, com: 'Irmão é parente de <b>segundo grau</b>.', ex: ['Irmão está dentro do limite.', '', 'A regra alcança os cargos do território.', 'O partido não afasta a regra.', 'A regra vale no território da titular.'] },
    { id: 'zm-fgv02', b: 'FGV', tipo: 'ME', s: 'ele', d: 3, k: 'zm-c4', l: ['e14'], pg: 'cccc-', q: 'Uma advogada de 32 anos, filiada a um partido, quer disputar uma eleição. Pela idade, ela não pode ser candidata a:',
      alt: ['vereadora;', 'governadora;', 'deputada federal;', 'prefeita;', 'senadora.'], gab: 4, com: 'Esse cargo exige <b>35 anos</b>.', ex: ['A idade mínima é 18.', 'A idade mínima é 30.', 'A idade mínima é 21.', 'A idade mínima é 21.', ''] },
    { id: 'zm-fgv03', b: 'FGV', tipo: 'ME', s: 'ine', d: 3, k: 'zm-c7', l: ['i14'], pg: 'cc-cc', q: 'O prefeito de uma capital, no primeiro mandato, quer disputar o governo do estado na próxima eleição. Ele deve:',
      alt: ['ficar no cargo até a posse;', 'pedir licença de três meses;', 'renunciar ao mandato até seis meses antes da eleição;', 'terminar o mandato e esperar quatro anos;', 'pedir autorização da Câmara Municipal.'], gab: 2, com: 'Os cargos são <b>diferentes</b>.', ex: ['Ele precisa sair antes.', 'A Constituição exige renúncia.', '', 'A Constituição não exige isso.', 'A Constituição não exige isso.'] },
    { id: 'zm-fgv04', b: 'FGV', tipo: 'ME', s: 'sus', d: 3, k: 'zm-c11', l: ['p15'], pg: '-cccc', q: 'Um governador pediu que fossem cassados os direitos políticos de um jornalista que o criticou. O pedido é:',
      alt: ['inválido, pois a cassação é vedada em qualquer caso;', 'válido, por decisão do governador;', 'válido, se o partido concordar;', 'inválido, só porque faltou lei estadual;', 'válido, por decisão da Assembleia.'], gab: 0, com: 'A Constituição <b>proíbe</b> a cassação.', ex: ['', 'Ele não tem esse poder.', 'O partido não tem esse poder.', 'Nenhuma lei pode criar a cassação.', 'Ela não tem esse poder.'] },
    { id: 'zm-fgv05', b: 'FGV', tipo: 'ME', s: 'par', d: 3, k: 'zm-c16', l: ['p17'], pg: 'ccc-c', q: 'Uma vereadora saiu do partido pelo qual foi eleita, sem justa causa e sem a concordância dele. A consequência, segundo a Constituição, é:',
      alt: ['nenhuma, pois o mandato é só dela;', 'uma multa;', 'a suspensão dos direitos políticos;', 'a perda do mandato;', 'a proibição de se filiar a outro partido.'], gab: 3, com: 'O mandato proporcional é ligado ao <b>partido</b>.', ex: ['A Constituição prevê a perda.', 'A Constituição prevê outra consequência.', 'Esse caso não está no art. 15.', '', 'Isso não está previsto.'] },
    { id: 'zm-fgv06', b: 'FGV', tipo: 'ME', s: 'sus', d: 3, k: 'zm-c13', l: ['p16'], pg: 'c-ccc', q: 'Uma lei que muda o processo eleitoral foi publicada, com vigência imediata, quatro meses antes das eleições. Nessas eleições, a lei:',
      alt: ['vale só para os novos partidos;', 'não se aplica, pois falta um ano;', 'vale, se o TSE concordar;', 'vale por inteiro, por já estar em vigor;', 'é nula para sempre.'], gab: 1, com: 'É a <b>anualidade</b> eleitoral.', ex: ['A Constituição não faz essa divisão.', '', 'O TSE não afasta a regra.', 'Estar em vigor não basta nesse caso.', 'Ela poderá valer para as eleições seguintes.'] },
    { id: 'zm-fgv07', b: 'FGV', tipo: 'ME', s: 'ine', d: 3, k: 'zm-c10', l: ['m14'], pg: 'cccc-', q: 'Um candidato derrotado tem provas de que o eleito comprou votos. A diplomação foi há dez dias. Quanto à ação de impugnação do mandato, ele:',
      alt: ['perdeu o prazo, que era de cinco dias;', 'deve esperar a posse;', 'não pode propor, pois só o Ministério Público pode;', 'deve propor a ação na Justiça comum;', 'ainda está no prazo, e a ação correrá em segredo.'], gab: 4, com: 'O prazo é de <b>15 dias</b> da diplomação.', ex: ['O prazo é maior.', 'O prazo conta da diplomação.', 'O candidato também pode.', 'A ação é na Justiça Eleitoral.', ''] },
    { id: 'zm-fcc01', b: 'FCC', tipo: 'ME', s: 'vot', d: 2, k: 'zm-c2', l: ['v14'], pg: 'cc-cc', q: 'Não podem alistar-se como eleitores',
      alt: ['os maiores de 70 anos.', 'os analfabetos.', 'os estrangeiros e os conscritos.', 'os jovens de 16 anos.', 'os militares em geral.'], gab: 2, com: 'A vedação ao conscrito dura o serviço <b>obrigatório</b>.', ex: ['Eles podem, se quiserem.', 'Eles podem, se quiserem.', '', 'Eles podem, se quiserem.', 'Só o conscrito não pode.'] },
    { id: 'zm-fcc02', b: 'FCC', tipo: 'ME', s: 'ele', d: 2, k: 'zm-c4', l: ['e14'], pg: 'cc-cc', q: 'A idade mínima para o cargo de governador é de',
      alt: ['18 anos.', '21 anos.', '30 anos.', '35 anos.', '40 anos.'], gab: 2, com: 'Vale também para o <b>vice</b>.', ex: ['É a idade para vereador.', 'É a idade para prefeito e deputado.', '', 'É a idade para presidente e senador.', 'A Constituição não traz essa idade.'] },
    { id: 'zm-fcc03', b: 'FCC', tipo: 'ME', s: 'par', d: 3, k: 'zm-c17', l: ['p17'], pg: '-cccc', q: 'Quanto ao financiamento de campanhas eleitorais, o texto atual da Constituição permite, nos termos da lei, doações',
      alt: ['de pessoas físicas e jurídicas.', 'só de partidos estrangeiros.', 'só de empresas públicas.', 'só de pessoas físicas.', 'de governos estrangeiros.'], gab: 0, com: 'A regra foi incluída pela <b>EC 143/2026</b>.', ex: ['', 'O dinheiro estrangeiro é proibido.', 'O texto não traz essa regra.', 'O texto atual inclui também as jurídicas.', 'O dinheiro estrangeiro é proibido.'] },
    { id: 'zm-fcc04', b: 'FCC', tipo: 'ME', s: 'ele', d: 3, k: 'zm-c5', l: ['e14'], pg: 'ccc-c', q: 'O analfabeto, segundo a Constituição, é',
      alt: ['inalistável e inelegível.', 'alistável e elegível.', 'obrigado a votar.', 'alistável, mas inelegível.', 'elegível só para vereador.'], gab: 3, com: 'Ele <b>vota</b>, se quiser.', ex: ['Ele pode se alistar.', 'Ele não pode ser eleito.', 'O voto é facultativo para ele.', '', 'A vedação vale para todos os cargos.'] },
    { id: 'zm-fcc05', b: 'FCC', tipo: 'ME', s: 'sus', d: 2, k: 'zm-c11', l: ['p15'], pg: 'c-ccc', q: 'É causa de perda ou suspensão dos direitos políticos',
      alt: ['a crítica ao governo.', 'a condenação criminal transitada em julgado.', 'a mudança de cidade.', 'a dívida com o banco.', 'a filiação a partido pequeno.'], gab: 1, com: 'A lista está no <b>art. 15</b>.', ex: ['Ela é livre.', '', 'Ela só altera o domicílio.', 'Ela não atinge esses direitos.', 'Ela é livre.'] },
    { id: 'zm-fcc06', b: 'FCC', tipo: 'ME', s: 'par', d: 2, k: 'zm-c14', l: ['p17'], pg: 'cccc-', q: 'São admitidas coligações partidárias nas eleições para',
      alt: ['deputado distrital.', 'vereador.', 'deputado federal.', 'deputado estadual.', 'governador.'], gab: 4, com: 'A eleição deve ser <b>majoritária</b>.', ex: ['A eleição é proporcional.', 'A eleição é proporcional.', 'A eleição é proporcional.', 'A eleição é proporcional.', ''] },
    { id: 'zm-fcc07', b: 'FCC', tipo: 'ME', s: 'ine', d: 3, k: 'zm-c8', l: ['i14'], pg: 'cc-cc', q: 'A inelegibilidade dos parentes do chefe do Poder Executivo não alcança quem',
      alt: ['é filho adotivo.', 'é casado com ele.', 'já tem mandato eletivo e é candidato à reeleição.', 'é seu sogro.', 'é seu neto.'], gab: 2, com: 'A exceção está no fim do <b>§ 7º</b>.', ex: ['A adoção está incluída.', 'O cônjuge está incluído.', '', 'A afinidade está incluída.', 'O segundo grau está incluído.'] },
    { id: 'zm-fcc08', b: 'FCC', tipo: 'ME', s: 'vot', d: 1, k: 'zm-c3', l: ['v14'], pg: '-cccc', q: 'A forma de participação em que o povo apresenta um projeto de lei é',
      alt: ['a iniciativa popular.', 'o plebiscito.', 'o referendo.', 'a ação popular.', 'o voto secreto.'], gab: 0, com: 'Está no <b>art. 14, III</b>.', ex: ['', 'Ele é consulta anterior ao ato.', 'Ele é consulta posterior ao ato.', 'Ela é ação judicial.', 'Ele escolhe representantes.'] }
  ]
});
})();
