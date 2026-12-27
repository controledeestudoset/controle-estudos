/* Central de Estudos — Direito Administrativo › Organização administrativa. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm', D = 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del0200.htm', E = 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2016/lei/l13303.htm', K = 'https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2005/lei/l11107.htm';
centralAdd({
  id: 'adm-organizacao', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, arts. 37, 150 e 173; Decreto-Lei 200/1967; Lei 13.303/2016; e Lei 11.107/2005, conferidos no Planalto; decisões do STF em resumo nosso, conferidas em material de estudo; casos e questões próprios',
  resumo: [
    { t: '🏗️ Desconcentrar × descentralizar', ini: 'o Estado pode dividir o trabalho dentro de casa ou passar a tarefa para outra pessoa.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Desconcen&shy;tração</th><th>Descentra&shy;lização</th></tr></thead><tbody>
      <tr><td><b>Cria</b></td><td><b>Órgãos</b></td><td><b>Entidades</b></td></tr>
      <tr><td><b>Pessoas</b></td><td><b>Uma</b> só</td><td><b>Duas</b></td></tr>
      <tr><td><b>Relação</b></td><td><b>Hierarquia</b></td><td><b>Vinculação</b></td></tr>
      <tr><td><b>Exemplo</b></td><td>Um ministério</td><td>Uma autarquia</td></tr></tbody></table></div>
      <p><b>Macete:</b> des<b>CO</b>ncentração cria <b>Ó</b>rgão; des<b>CE</b>ntralização cria <b>E</b>ntidade.</p>
      <p><b>Descentralização pode ser:</b></p>
      <ul><li><b>Por outorga</b> (ou serviços): a <b>lei</b> passa a tarefa a uma entidade.</li><li><b>Por delegação</b> (ou colaboração): um <b>contrato ou ato</b> passa a execução a um particular.</li></ul>
      <p><b>Órgão não tem personalidade:</b> quem responde é a pessoa jurídica. O ato do agente é visto como ato <b>do órgão</b> (teoria do órgão).</p>` },
    { t: '🏛️ Administração indireta', ini: 'além dos ministérios e secretarias, há entidades com vida própria, como o INSS e a Petrobras.', h: `
      <p><b>Quatro entidades:</b> autarquia, fundação pública, empresa pública e sociedade de economia mista.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Entidade</th><th>A lei específica</th></tr></thead><tbody>
      <tr><td><b>Autarquia</b></td><td><b>Cria</b></td></tr>
      <tr><td><b>Empresa pública, economia mista e fundação</b></td><td><b>Autoriza</b> a criação; depois, há o registro</td></tr></tbody></table></div>
      <p><b>Fundação:</b> uma <b>lei complementar</b> define as áreas em que ela pode atuar.</p>
      <p><b>Fundação de direito público:</b> é tratada como autarquia. A <b>lei cria</b> a entidade.</p>
      <p><b>Subsidiária:</b> precisa de autorização da lei. Basta uma previsão na <b>lei que criou a empresa matriz</b>.</p>
      <p><b>Todas:</b> têm personalidade própria, fazem concurso, seguem a licitação e são controladas pelos tribunais de contas.</p>` },
    { t: '🛡️ Autarquias e agências', ini: 'a autarquia é um pedaço do Estado com vida própria. Faz tarefas típicas do poder público.', h: `
      <ul><li>Tem personalidade de direito <b>público</b>.</li><li>Executa atividade <b>típica</b> da Administração.</li><li>Seus bens são <b>públicos</b>: não podem ser penhorados.</li><li>Paga por <b>precatório</b>.</li><li>Tem <b>imunidade</b> de impostos, ligada às suas finalidades.</li><li>Tem <b>prazo em dobro</b> nos processos.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Agência reguladora</th><th>Agência executiva</th></tr></thead><tbody>
      <tr><td><b>É</b></td><td>Autarquia de <b>regime especial</b></td><td>Autarquia ou fundação com <b>título</b></td></tr>
      <tr><td><b>Marca</b></td><td>Dirigente com <b>mandato</b> fixo</td><td><b>Contrato de gestão</b> com metas</td></tr>
      <tr><td><b>Exemplo</b></td><td>Anatel</td><td>Inmetro</td></tr></tbody></table></div>
      <p><b>Conselhos profissionais,</b> como o de Medicina, são autarquias. A <b>OAB</b> é exceção: o STF a trata como entidade única, fora da Administração.</p>` },
    { t: '🏭 Empresas estatais', ini: 'o Estado também tem empresas. Algumas vendem produtos, outras prestam serviços.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Empresa pública</th><th>Economia mista</th></tr></thead><tbody>
      <tr><td><b>Capital</b></td><td><b>Todo</b> público</td><td>Público e <b>privado</b></td></tr>
      <tr><td><b>Forma</b></td><td><b>Qualquer</b> uma</td><td>Só <b>S.A.</b></td></tr>
      <tr><td><b>Exemplo</b></td><td>Caixa, Correios</td><td>Petrobras, Banco do Brasil</td></tr></tbody></table></div>
      <p><b>As duas:</b></p>
      <ul><li>têm personalidade de direito <b>privado</b>;</li><li>contratam por concurso, pela <b>CLT</b>, sem estabilidade;</li><li><b>não vão à falência</b> pela lei comum.</li></ul>
      <p><b>Demissão:</b> para o STF, a dispensa do empregado concursado precisa de <b>motivo por escrito</b>, mas não de processo administrativo.</p>
      <p><b>Atividade econômica × serviço público:</b> a que compete no mercado não pode ter <b>privilégio fiscal</b> que as concorrentes não têm. A que presta serviço público <b>sem concorrência</b>, como os Correios, pode ter imunidade e precatório.</p>
      <p><b>Venda:</b> vender a <b>empresa matriz</b> exige autorização da lei e licitação. Vender a <b>subsidiária</b> não exige lei, segundo o STF.</p>` },
    { t: '🔗 Controle e consórcios públicos', ini: 'as entidades têm autonomia, mas o ministério acompanha se elas cumprem a sua finalidade.', h: `
      <p><b>Tutela ou supervisão ministerial:</b> controle do ministério sobre a entidade. É <b>finalístico</b>: olha os <b>resultados e fins</b>, nos limites da lei.</p>
      <ul><li><b>Não há hierarquia</b> entre o ministério e a autarquia.</li><li>O recurso ao ministério contra ato da entidade (<b>recurso hierárquico impróprio</b>) só existe se a <b>lei</b> previr.</li></ul>
      <p><b>Consórcio público:</b> União, estados, DF e municípios se unem para um objetivo comum.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Forma</th><th>Nasce com</th></tr></thead><tbody>
      <tr><td><b>Associação pública</b> (direito público)</td><td>A vigência das <b>leis</b> que ratificam o protocolo</td></tr>
      <tr><td><b>Direito privado</b></td><td>O <b>registro</b> civil</td></tr></tbody></table></div>
      <p>O consórcio de <b>direito público</b> integra a administração <b>indireta de todos</b> os entes consorciados.</p>
      <p>A <b>União</b> só entra se também entrarem os <b>estados</b> onde ficam os municípios participantes.</p>` }
  ],
  bizus: ['Concentração: órgão. Centralização: entidade.', 'Autarquia a lei cria; as outras a lei autoriza.', 'Reguladora tem mandato; executiva tem contrato de gestão.', 'Mista é sempre S.A.', 'Ministério e autarquia: vínculo, sem hierarquia.'],
  jogos: [
    { id: 'yv-j1', tipo: 'liga', t: 'Desconcentração ou descentralização?', op: ['Desconcentração', 'Descentralização'], itens: [
      { q: 'O estado cria uma nova secretaria', r: 0, e: 'Secretaria é órgão.' }, { q: 'O estado cria uma autarquia de trânsito', r: 1, e: 'Autarquia é outra pessoa.' }] },
    { id: 'yv-j2', tipo: 'liga', t: 'A lei cria ou autoriza?', op: ['Cria', 'Autoriza'], itens: [
      { q: 'Empresa pública', r: 1, e: 'Depois, é preciso o registro.' }, { q: 'Autarquia', r: 0, e: 'Ela nasce com a lei.' }] },
    { id: 'yv-j3', tipo: 'liga', t: 'Reguladora ou executiva?', op: ['Reguladora', 'Executiva'], itens: [
      { q: 'Autarquia que assinou contrato de gestão e ganhou o título', r: 1, e: 'É uma qualificação.' }, { q: 'Autarquia cujos diretores têm mandato fixo', r: 0, e: 'É o regime especial.' }] },
    { id: 'yv-j4', tipo: 'liga', t: 'Empresa pública ou economia mista?', op: ['Empresa pública', 'Economia mista'], itens: [
      { q: 'Tem sócios particulares', r: 1, e: 'O capital é misto.' }, { q: 'Pode ser limitada', r: 0, e: 'Aceita qualquer forma.' }] },
    { id: 'yv-j5', tipo: 'liga', t: 'Hierarquia ou vinculação?', op: ['Hierarquia', 'Vinculação'], itens: [
      { q: 'Ministério e uma secretaria dele', r: 0, e: 'São da mesma pessoa.' }, { q: 'Ministério e uma fundação pública', r: 1, e: 'São pessoas diferentes.' }] }
  ],
  fonte: {
    c19: { r: 'CF, art. 37, XIX e XX', u: C, t: 'XIX - somente por <b>lei específica</b> poderá ser <b>criada autarquia</b> e <b>autorizada</b> a instituição de empresa pública, de sociedade de economia mista e de fundação, cabendo à <b>lei complementar</b>, neste último caso, definir as áreas de sua atuação; XX - depende de <b>autorização legislativa</b>, em cada caso, a criação de <b>subsidiárias</b> das entidades mencionadas no inciso anterior, assim como a participação de qualquer delas em empresa privada;' },
    c8: { r: 'CF, art. 37, § 8º', u: C, t: '§ 8º A autonomia gerencial, orçamentária e financeira dos órgãos e entidades da administração direta e indireta poderá ser ampliada mediante <b>contrato</b>, a ser firmado entre seus administradores e o poder público, que tenha por objeto a fixação de <b>metas de desempenho</b> […]' },
    c150: { r: 'CF, art. 150, § 2º', u: C, t: '§ 2º A vedação do inciso VI, "a", é extensiva às <b>autarquias e às fundações</b> instituídas e mantidas pelo poder público e à empresa pública prestadora de <b>serviço postal</b>, no que se refere ao patrimônio, à renda e aos serviços vinculados a suas finalidades essenciais ou às delas decorrentes.' },
    c173: { r: 'CF, art. 173, § 2º', u: C, t: '§ 2º As empresas públicas e as sociedades de economia mista <b>não poderão gozar de privilégios fiscais</b> não extensivos às do setor privado.' },
    d4: { r: 'Decreto-Lei 200/1967, art. 4º', u: D, t: 'Artigo 4º A Administração Federal compreende: I - A Administração <b>Direta</b>, que se constitui dos serviços integrados na estrutura administrativa da Presidência da República e dos Ministérios. II - A Administração <b>Indireta</b>, que compreende as seguintes categorias de entidades, dotadas de personalidade jurídica própria: a) Autarquias; b) Empresas Públicas; c) Sociedades de Economia Mista; d) fundações públicas. Parágrafo único. As entidades compreendidas na Administração Indireta <b>vinculam-se</b> ao Ministério em cuja área de competência estiver enquadrada sua principal atividade.' },
    d5: { r: 'Decreto-Lei 200/1967, art. 5º, I', u: D, t: 'I - Autarquia - o serviço autônomo, <b>criado por lei</b>, com personalidade jurídica, patrimônio e receita próprios, para executar <b>atividades típicas</b> da Administração Pública, que requeiram, para seu melhor funcionamento, gestão administrativa e financeira descentralizada.' },
    e34: { r: 'Lei 13.303/2016, arts. 3º e 4º', u: E, t: 'Artigo 3º <b>Empresa pública</b> é a entidade dotada de personalidade jurídica de direito privado, com criação autorizada por lei e com patrimônio próprio, cujo capital social é <b>integralmente detido</b> pela União, pelos Estados, pelo Distrito Federal ou pelos Municípios. […] Artigo 4º <b>Sociedade de economia mista</b> é a entidade dotada de personalidade jurídica de direito privado, com criação autorizada por lei, sob a forma de <b>sociedade anônima</b>, cujas ações com direito a voto pertençam em sua <b>maioria</b> à União, aos Estados, ao Distrito Federal, aos Municípios ou a entidade da administração indireta.' },
    k6: { r: 'Lei 11.107/2005, arts. 1º, § 2º, e 6º', u: K, t: '§ 2º A União somente participará de consórcios públicos em que também façam parte <b>todos os Estados</b> em cujos territórios estejam situados os Municípios consorciados. […] Artigo 6º O consórcio público adquirirá personalidade jurídica: I – de <b>direito público</b>, no caso de constituir associação pública, mediante a vigência das <b>leis de ratificação</b> do protocolo de intenções; II – de direito privado, mediante o atendimento dos requisitos da legislação civil. § 1º O consórcio público com personalidade jurídica de direito público integra a administração <b>indireta de todos</b> os entes da Federação consorciados.' }
  },
  lei: [['d4'], ['c19'], ['d5', 'c8', 'c150'], ['e34', 'c173'], ['d4', 'k6']],
  subs: [['des', 'Desconcentrar e descentralizar'], ['ind', 'Administração indireta'], ['aut', 'Autarquias e agências'], ['est', 'Empresas estatais'], ['con', 'Controle e consórcios públicos']],
  tec: [],
  cards: [
    { id: 'yv-c1', f: 'Desconcentração × descentralização?', v: '• Desconcentração: <b>órgão</b>, hierarquia<br>• Descentralização: <b>entidade</b>, vinculação' },
    { id: 'yv-c2', f: 'Outorga × delegação?', v: '• Outorga: por <b>lei</b>, a entidade<br>• Delegação: por <b>contrato ou ato</b>, a particular' },
    { id: 'yv-c3', f: 'Órgão tem personalidade jurídica?', v: '<b>Não</b><br>Responde a pessoa a que pertence' },
    { id: 'yv-c4', f: 'A lei cria ou autoriza?', v: '• Autarquia: <b>cria</b><br>• Empresas e fundação: <b>autoriza</b>' },
    { id: 'yv-c5', f: 'Fundação: qual lei define as áreas?', v: 'Lei <b>complementar</b>' },
    { id: 'yv-c6', f: 'Subsidiária precisa de autorização?', v: '<b>Sim</b><br>Basta previsão na lei da matriz' },
    { id: 'yv-c7', f: 'Características da autarquia?', v: '• Direito <b>público</b><br>• Atividade <b>típica</b><br>• Bens impenhoráveis' },
    { id: 'yv-c8', f: 'Agência reguladora × executiva?', v: '• Reguladora: <b>mandato</b> fixo<br>• Executiva: <b>contrato de gestão</b>' },
    { id: 'yv-c9', f: 'Empresa pública × economia mista?', v: '• Pública: capital <b>todo público</b>, qualquer forma<br>• Mista: capital misto, <b>S.A.</b>' },
    { id: 'yv-c10', f: 'Empregado de estatal: como é a dispensa?', v: 'Precisa de <b>motivo por escrito</b><br>Não tem estabilidade' },
    { id: 'yv-c11', f: 'Estatal pode ter privilégio fiscal?', v: 'Se compete no mercado, <b>não</b><br>salvo se for dado a todas' },
    { id: 'yv-c12', f: 'Vender matriz × subsidiária?', v: '• Matriz: exige <b>lei</b><br>• Subsidiária: <b>não</b> exige' },
    { id: 'yv-c13', f: 'Há hierarquia entre ministério e autarquia?', v: '<b>Não</b><br>Há vinculação e controle dos <b>fins</b>' },
    { id: 'yv-c14', f: 'Consórcio de direito público integra o quê?', v: 'A administração <b>indireta de todos</b> os consorciados' }
  ],
  questoes: [
    { id: 'yv-ce01', b: 'Cebraspe', tipo: 'CE', s: 'des', d: 2, k: 'yv-c1', pg: 'c', q: 'A criação de uma secretaria dentro de um ministério é exemplo de descentralização.', gab: 'E', x: ['descentralização', 'desconcentração'], com: '<b>O correto seria:</b> a secretaria é um <b>órgão</b>, e não uma nova pessoa jurídica.' },
    { id: 'yv-ce02', b: 'Cebraspe', tipo: 'CE', s: 'des', d: 3, k: 'yv-c3', q: 'Os atos praticados pelo agente público são imputados à pessoa jurídica a que pertence o órgão em que ele atua.', gab: 'C', com: 'É a <b>teoria do órgão</b>.' },
    { id: 'yv-ce03', b: 'Cebraspe', tipo: 'CE', s: 'ind', d: 2, k: 'yv-c4', l: ['c19'], q: 'A autarquia é criada diretamente por lei específica.', gab: 'C', com: 'Para as empresas estatais, a lei apenas <b>autoriza</b>.' },
    { id: 'yv-ce04', b: 'Cebraspe', tipo: 'CE', s: 'ind', d: 3, k: 'yv-c5', l: ['c19'], pg: 't', q: 'Cabe à lei ordinária definir as áreas de atuação das fundações.', gab: 'E', x: ['ordinária', 'complementar'], com: '<b>O correto seria:</b> é o que diz o art. 37, <b>XIX</b>, da Constituição.' },
    { id: 'yv-ce05', b: 'Cebraspe', tipo: 'CE', s: 'aut', d: 2, k: 'yv-c7', l: ['d5'], q: 'As autarquias executam atividades típicas da Administração e têm personalidade jurídica de direito público.', gab: 'C', com: 'Por isso, têm <b>prerrogativas</b> próprias do Estado.' },
    { id: 'yv-ce06', b: 'Cebraspe', tipo: 'CE', s: 'est', d: 2, k: 'yv-c9', l: ['e34'], pg: 'r', q: 'A empresa pública deve adotar a forma de sociedade anônima.', gab: 'E', x: ['deve adotar a forma de sociedade anônima', 'pode adotar qualquer forma societária admitida em direito'], com: '<b>O correto seria:</b> a forma de S.A. é obrigatória só para a sociedade de <b>economia mista</b>.' },
    { id: 'yv-ce07', b: 'Cebraspe', tipo: 'CE', s: 'est', d: 3, k: 'yv-c10', q: 'Segundo o STF, a dispensa de empregado concursado de empresa estatal deve ser motivada, ainda que ele não tenha estabilidade.', gab: 'C', com: 'Basta um motivo <b>por escrito</b>: não é preciso processo administrativo.' },
    { id: 'yv-ce08', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'yv-c13', l: ['d4'], pg: 'c', q: 'As entidades da administração indireta são subordinadas ao ministério da sua área de atuação.', gab: 'E', x: ['subordinadas', 'vinculadas'], com: '<b>O correto seria:</b> não há <b>hierarquia</b>: o controle é sobre os fins.' },
    { id: 'yv-ce09', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'yv-c14', l: ['k6'], q: 'O consórcio público de direito público integra a administração indireta de todos os entes consorciados.', gab: 'C', com: 'Ele tem a forma de <b>associação pública</b>.' },
    { id: 'yv-fgv01', b: 'FGV', tipo: 'ME', s: 'des', d: 3, k: 'yv-c2', pg: 'cccc-', q: 'Um município assinou contrato de concessão, e uma empresa privada passou a cuidar do transporte por ônibus. Essa transferência é exemplo de:',
      alt: ['desconcentração;', 'descentralização por outorga;', 'centralização;', 'criação de autarquia;', 'descentralização por delegação.'], gab: 4, com: 'O particular recebe a <b>execução</b> do serviço por contrato.', ex: ['Não houve criação de órgão.', 'A outorga vem de lei e vai para uma entidade.', 'O município deixou de executar o serviço diretamente.', 'A empresa é privada.', ''] },
    { id: 'yv-fgv02', b: 'FGV', tipo: 'ME', s: 'ind', d: 3, k: 'yv-c6', l: ['c19'], pg: 'cc-cc', q: 'A lei que autorizou a criação de uma estatal também permitiu que ela criasse subsidiárias. Para criar uma delas, agora, a estatal:',
      alt: ['precisa de emenda à Constituição;', 'precisa de lei complementar;', 'não precisa de nova lei específica;', 'não poderia criar subsidiária em nenhum caso;', 'precisa de decreto legislativo do Senado.'], gab: 2, com: 'Para o STF, a previsão na <b>lei da matriz</b> é suficiente.', ex: ['A autorização é dada por lei.', 'A Constituição exige só autorização legislativa.', '', 'A Constituição permite, com autorização.', 'A Constituição não prevê isso aqui.'] },
    { id: 'yv-fgv03', b: 'FGV', tipo: 'ME', s: 'aut', d: 3, k: 'yv-c8', l: ['c8'], pg: '-cccc', q: 'Uma autarquia federal firmou contrato de gestão com o seu ministério, assumiu metas de desempenho e recebeu, por ato do Executivo, um título que amplia a sua autonomia. Ela passou a ser:',
      alt: ['uma agência executiva;', 'uma organização social;', 'uma agência reguladora;', 'uma empresa pública;', 'um consórcio público.'], gab: 0, com: 'O <b>título</b> vem depois do contrato de gestão.', ex: ['', 'Esta é entidade privada.', 'Esta tem regime especial dado pela lei e mandato fixo.', 'A autarquia não muda de natureza.', 'Este reúne entes da Federação.'] },
    { id: 'yv-fgv04', b: 'FGV', tipo: 'ME', s: 'est', d: 3, k: 'yv-c12', pg: 'ccc-c', q: 'O governo quer vender o controle de uma sociedade de economia mista e, em outra operação, o de uma subsidiária dela. Segundo o STF, a autorização em lei é exigida:',
      alt: ['nas duas vendas;', 'em nenhuma das vendas;', 'só para a venda da subsidiária;', 'só para a venda da empresa matriz;', 'só se o comprador for estrangeiro.'], gab: 3, com: 'A venda da <b>subsidiária</b> dispensa lei e segue um processo competitivo.', ex: ['A subsidiária dispensa.', 'A matriz exige.', 'É o contrário.', '', 'Esse não é o critério.'] },
    { id: 'yv-fgv05', b: 'FGV', tipo: 'ME', s: 'est', d: 3, k: 'yv-c9', l: ['e34'], pg: 'c-ccc', q: 'Uma estatal tem 60% das ações com voto nas mãos da União e 40% nas mãos de investidores privados. Ela é uma:',
      alt: ['empresa pública;', 'sociedade de economia mista;', 'autarquia;', 'fundação pública;', 'empresa privada comum.'], gab: 1, com: 'Há capital <b>privado</b>, e a maioria dos votos é pública.', ex: ['O capital dela é todo público.', '', 'Ela não tem ações.', 'Ela não tem ações.', 'O controle é da União.'] },
    { id: 'yv-fgv06', b: 'FGV', tipo: 'ME', s: 'con', d: 3, k: 'yv-c13', pg: 'cccc-', q: 'Uma empresa, multada por uma autarquia, quer recorrer ao ministro da área. O chamado recurso hierárquico impróprio, nesse caso:',
      alt: ['cabe sempre, pois o ministro é chefe da autarquia;', 'nunca pode existir;', 'cabe só depois de decisão judicial;', 'depende apenas da vontade do ministro;', 'só cabe se houver previsão em lei.'], gab: 4, com: 'Entre os dois não há <b>hierarquia</b>.', ex: ['Não há essa relação de chefia.', 'A lei pode prever esse recurso.', 'Não existe essa exigência.', 'É preciso previsão em lei.', ''] },
    { id: 'yv-fgv07', b: 'FGV', tipo: 'ME', s: 'est', d: 3, k: 'yv-c11', l: ['c173'], pg: 'cc-cc', q: 'Uma sociedade de economia mista que vende combustível, em concorrência com empresas privadas, pediu isenção de um imposto só para ela. O pedido:',
      alt: ['pode ser aceito, se houver lucro;', 'pode ser aceito, por ser estatal;', 'não pode ser aceito, pois o benefício não vale para as concorrentes;', 'não pode ser aceito, pois estatal nunca tem isenção;', 'pode ser aceito, com base na imunidade das autarquias.'], gab: 2, com: 'O objetivo é proteger a <b>concorrência</b>.', ex: ['O lucro não muda a regra.', 'A Constituição proíbe esse privilégio.', '', 'Pode ter, se valer também para o setor privado.', 'A economia mista não é autarquia.'] },
    { id: 'yv-fcc01', b: 'FCC', tipo: 'ME', s: 'des', d: 2, k: 'yv-c1', pg: '-cccc', q: 'A distribuição de tarefas dentro da mesma pessoa jurídica, com criação de órgãos, é chamada de',
      alt: ['desconcentração.', 'descentralização por delegação.', 'descentralização por outorga.', 'privatização.', 'tutela.'], gab: 0, com: 'Há <b>hierarquia</b> entre os órgãos.', ex: ['', 'Ela passa a execução a particular.', 'Ela cria outra pessoa.', 'Ela é a venda ao setor privado.', 'Ela é o controle sobre entidades.'] },
    { id: 'yv-fcc02', b: 'FCC', tipo: 'ME', s: 'ind', d: 2, k: 'yv-c4', l: ['c19'], pg: 'ccc-c', q: 'A lei específica apenas autoriza a instituição, e não cria diretamente,',
      alt: ['a autarquia comum.', 'a agência reguladora.', 'a autarquia de regime especial.', 'a sociedade de economia mista.', 'o ministério.'], gab: 3, com: 'Depois da lei, vem o <b>registro</b> do ato constitutivo.', ex: ['A lei cria.', 'É autarquia: a lei cria.', 'A lei cria.', '', 'É órgão, e não entidade.'] },
    { id: 'yv-fcc03', b: 'FCC', tipo: 'ME', s: 'aut', d: 3, k: 'yv-c7', l: ['c150'], pg: 'c-ccc', q: 'É característica das autarquias',
      alt: ['ter personalidade de direito privado.', 'ter bens que não podem ser penhorados.', 'ter capital dividido em ações.', 'pagar impostos sobre o patrimônio ligado às suas finalidades.', 'não prestar contas ao tribunal de contas.'], gab: 1, com: 'Os bens são <b>públicos</b>.', ex: ['É de direito público.', '', 'Isso é próprio das empresas.', 'Elas têm imunidade nesse caso.', 'Elas prestam contas.'] },
    { id: 'yv-fcc04', b: 'FCC', tipo: 'ME', s: 'aut', d: 2, k: 'yv-c8', pg: 'cccc-', q: 'Distingue as agências reguladoras das autarquias comuns',
      alt: ['a personalidade de direito privado.', 'a criação por decreto.', 'a dispensa de concurso público.', 'a subordinação hierárquica ao ministério.', 'o mandato fixo dos dirigentes.'], gab: 4, com: 'Isso aumenta a <b>independência</b> técnica.', ex: ['As duas são de direito público.', 'As duas são criadas por lei.', 'As duas fazem concurso.', 'Não há hierarquia em nenhuma.', ''] },
    { id: 'yv-fcc05', b: 'FCC', tipo: 'ME', s: 'est', d: 2, k: 'yv-c9', l: ['e34'], pg: 'cc-cc', q: 'A empresa pública tem capital',
      alt: ['dividido entre o Estado e particulares.', 'todo privado.', 'integralmente público.', 'sempre dividido em ações na bolsa.', 'formado só por doações.'], gab: 2, com: 'É a <b>diferença principal</b> para a economia mista.', ex: ['Isso é economia mista.', 'O capital é público.', '', 'Ela pode ter outra forma.', 'Não há essa regra.'] },
    { id: 'yv-fcc06', b: 'FCC', tipo: 'ME', s: 'des', d: 3, k: 'yv-c3', pg: '-cccc', q: 'Sobre os órgãos públicos, é correto afirmar que',
      alt: ['não têm personalidade jurídica própria.', 'são criados por contrato.', 'têm personalidade jurídica própria.', 'respondem com patrimônio próprio.', 'fazem parte apenas da administração indireta.'], gab: 0, com: 'São <b>partes</b> de uma pessoa jurídica.', ex: ['', 'A criação depende de lei.', 'Quem tem é a entidade.', 'O patrimônio é da pessoa jurídica.', 'Existem também na direta.'] },
    { id: 'yv-fcc07', b: 'FCC', tipo: 'ME', s: 'con', d: 3, k: 'yv-c14', l: ['k6'], pg: 'ccc-c', q: 'A União só pode participar de consórcio público se dele também participarem',
      alt: ['todos os municípios do país.', 'pelo menos três autarquias.', 'todos os estados do país.', 'todos os estados em que ficam os municípios consorciados.', 'só municípios da mesma região.'], gab: 3, com: 'A regra evita que a União <b>deixe os estados de fora</b>.', ex: ['A lei não exige isso.', 'A lei não exige isso.', 'Só os dos municípios participantes.', '', 'A lei não traz essa regra.'] },
    { id: 'yv-fcc08', b: 'FCC', tipo: 'ME', s: 'ind', d: 1, k: 'yv-c4', l: ['d4'], pg: 'c-ccc', q: 'Integra a administração indireta federal',
      alt: ['o Ministério da Fazenda.', 'uma fundação pública.', 'a Presidência da República.', 'uma empresa concessionária privada.', 'um serviço social autônomo.'], gab: 1, com: 'As outras são <b>órgãos</b> ou estão fora da Administração.', ex: ['É órgão da administração direta.', '', 'É órgão da administração direta.', 'É particular que presta serviço.', 'É entidade privada, fora da Administração.'] }
  ]
});
})();
