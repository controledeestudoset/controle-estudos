/* Central de Estudos — Direito Administrativo › Terceiro setor. Conteúdo autoral; ids FIXOS. */
(() => {
const O = 'https://www.planalto.gov.br/ccivil_03/leis/l9637.htm', S = 'https://www.planalto.gov.br/ccivil_03/leis/l9790.htm', M = 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13019.htm';
centralAdd({
  id: 'adm-terceiro', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Leis 9.637/1998, 9.790/1999 e 13.019/2014, conferidas no Planalto; decisões do STF e serviços sociais autônomos em resumo nosso, conferidos em material de estudo; casos e questões próprios',
  resumo: [
    { t: '🤝 O que é o terceiro setor', ini: 'entre o governo e as empresas, há entidades privadas que ajudam a sociedade sem buscar lucro.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Setor</th><th>Quem é</th></tr></thead><tbody>
      <tr><td><b>Primeiro</b></td><td>O <b>Estado</b></td></tr>
      <tr><td><b>Segundo</b></td><td>O <b>mercado</b>, com lucro</td></tr>
      <tr><td><b>Terceiro</b></td><td>Entidades <b>privadas, sem fins lucrativos</b>, com fim social</td></tr></tbody></table></div>
      <p><b>Três marcas:</b></p>
      <ul><li>são <b>privadas</b>;</li><li><b>não</b> fazem parte da administração direta nem da indireta;</li><li>podem receber <b>ajuda do Estado</b> e, então, prestam contas.</li></ul>
      <p><b>Fomento:</b> o Estado <b>incentiva</b> a atividade, em vez de fazer tudo sozinho.</p>
      <p><b>Sem fins lucrativos:</b> a entidade pode ter sobra de dinheiro, mas <b>não a divide</b> entre os sócios. Ela aplica na própria finalidade.</p>` },
    { t: '🏫 Serviços sociais autônomos', ini: 'Sesi, Senai, Sesc e Senac são exemplos. É o chamado Sistema S.', h: `
      <ul><li>São entidades <b>privadas</b>, criadas depois de <b>autorização da lei</b>.</li><li>Cuidam de <b>assistência ou ensino</b> para certas categorias profissionais.</li><li>São mantidas por <b>contribuições obrigatórias</b> das empresas (parafiscais).</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Precisa de…</th><th>Sistema S</th></tr></thead><tbody>
      <tr><td><b>Concurso público?</b></td><td><b>Não</b>, mas a seleção deve ser objetiva</td></tr>
      <tr><td><b>Lei de Licitações?</b></td><td><b>Não</b>; segue <b>regulamento próprio</b></td></tr>
      <tr><td><b>Prestar contas ao TCU?</b></td><td><b>Sim</b></td></tr></tbody></table></div>
      <p><b>Empregados:</b> são regidos pela <b>CLT</b>.</p>` },
    { t: '🏥 Organizações sociais (OS)', ini: 'o governo pode dar um título a uma entidade privada para ela cuidar, por exemplo, de um hospital.', h: `
      <p><b>OS é um título,</b> e não um tipo novo de pessoa jurídica.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>OS</th></tr></thead><tbody>
      <tr><td><b>Acordo</b></td><td><b>Contrato de gestão</b></td></tr>
      <tr><td><b>Decisão de dar o título</b></td><td><b>Discri&shy;cionária</b></td></tr>
      <tr><td><b>Áreas</b></td><td>Ensino, pesquisa, tecnologia, meio ambiente, cultura e <b>saúde</b></td></tr>
      <tr><td><b>Conselho de administração</b></td><td>Tem <b>representantes do poder público</b></td></tr></tbody></table></div>
      <p><b>Pode receber:</b> dinheiro do orçamento, <b>uso de bens</b> públicos e <b>servidores cedidos</b>, pagos pela origem.</p>
      <p><b>Perda do título:</b> por descumprir o contrato de gestão, depois de <b>processo administrativo</b> com ampla defesa.</p>
      <p><b>STF:</b> a lei é válida. O contrato de gestão <b>não exige licitação</b>, mas a escolha deve ser <b>pública, impessoal e objetiva</b>.</p>` },
    { t: '🌱 OSCIP', ini: 'a OSCIP também é um título. A sigla quer dizer Organização da Sociedade Civil de Interesse Público.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>OS</th><th>OSCIP</th></tr></thead><tbody>
      <tr><td><b>Acordo</b></td><td>Contrato de <b>gestão</b></td><td>Termo de <b>parceria</b></td></tr>
      <tr><td><b>Título</b></td><td><b>Discri&shy;cionário</b></td><td><b>Vinculado</b></td></tr>
      <tr><td><b>Quem dá</b></td><td>Ministro da área</td><td>Ministério da <b>Justiça</b></td></tr>
      <tr><td><b>Tempo de vida</b></td><td>A lei federal não fixa</td><td><b>3 anos</b> funcionando</td></tr></tbody></table></div>
      <p><b>Vinculado:</b> quem cumpre os requisitos <b>tem direito</b> ao título.</p>
      <p><b>Não podem ser OSCIP:</b></p>
      <ul><li>empresas e <b>cooperativas</b>;</li><li><b>sindicatos</b> e associações de classe;</li><li><b>partidos</b> e entidades <b>religiosas</b>;</li><li>planos de saúde, e escolas e hospitais <b>pagos</b>;</li><li>as <b>OS</b> e as fundações <b>públicas</b>.</li></ul>` },
    { t: '📄 Parcerias da Lei 13.019/2014', ini: 'essa lei organiza as parcerias do governo com organizações da sociedade civil, as OSC.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Instru&shy;mento</th><th>Quem propõe</th><th>Dinheiro</th></tr></thead><tbody>
      <tr><td>Termo de <b>colabo&shy;ração</b></td><td><b>Adminis&shy;tração</b></td><td><b>Sim</b></td></tr>
      <tr><td>Termo de <b>fomento</b></td><td>A <b>OSC</b></td><td><b>Sim</b></td></tr>
      <tr><td>Acordo de <b>coope&shy;ração</b></td><td>Qualquer um</td><td><b>Não</b></td></tr></tbody></table></div>
      <p><b>Chamamento público:</b> é a seleção da OSC. É a <b>regra</b> nos termos de colaboração e de fomento.</p>
      <ul><li><b>Dispensa:</b> pode deixar de fazer. Exemplos: <b>urgência</b>, por até 180 dias; guerra, calamidade ou ameaça à paz social.</li><li><b>Inexigível:</b> a disputa é <b>inviável</b>, como no caso de só uma entidade poder cumprir as metas.</li></ul>
      <p><b>A lei não se aplica</b> aos contratos de gestão com <b>OS</b> nem aos termos de parceria com <b>OSCIP</b> que cumpram as leis próprias.</p>` }
  ],
  bizus: ['Terceiro setor ajuda o Estado, mas não é Estado.', 'Sistema S: sem concurso, com TCU.', 'OS: gestão e escolha do governo.', 'OSCIP: parceria e direito de quem cumpre.', 'Colaboração: o governo propõe. Fomento: a OSC propõe.'],
  jogos: [
    { id: 'yw-j1', tipo: 'liga', t: 'Qual setor?', op: ['Primeiro', 'Segundo', 'Terceiro'], itens: [
      { q: 'Uma padaria', r: 1, e: 'Busca lucro.' }, { q: 'Uma associação que atende crianças de graça', r: 2, e: 'É privada e sem fins lucrativos.' }, { q: 'Uma prefeitura', r: 0, e: 'É o Estado.' }] },
    { id: 'yw-j2', tipo: 'liga', t: 'O Sistema S é obrigado?', op: ['Sim', 'Não'], itens: [
      { q: 'A fazer concurso público', r: 1, e: 'Basta seleção objetiva.' }, { q: 'A prestar contas ao TCU', r: 0, e: 'Recebe contribuições obrigatórias.' }] },
    { id: 'yw-j3', tipo: 'liga', t: 'A OS pode receber?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Servidor cedido', r: 0, e: 'A origem continua pagando.' }, { q: 'Lucro para dividir entre os sócios', r: 1, e: 'Ela não tem fins lucrativos.' }] },
    { id: 'yw-j4', tipo: 'liga', t: 'OS ou OSCIP?', op: ['OS', 'OSCIP'], itens: [
      { q: 'Termo de parceria', r: 1, e: 'É o acordo da OSCIP.' }, { q: 'Contrato de gestão', r: 0, e: 'É o acordo da OS.' }, { q: 'Título dado pelo Ministério da Justiça', r: 1, e: 'É ato vinculado.' }] },
    { id: 'yw-j5', tipo: 'liga', t: 'Qual instrumento?', op: ['Colaboração', 'Fomento', 'Cooperação'], itens: [
      { q: 'A OSC propõe, e há dinheiro', r: 1, e: 'A iniciativa é da entidade.' }, { q: 'Não há dinheiro', r: 2, e: 'É o acordo de cooperação.' }, { q: 'O governo propõe, e há dinheiro', r: 0, e: 'A iniciativa é do governo.' }] }
  ],
  fonte: {
    o1: { r: 'Lei 9.637/1998, arts. 1º e 2º, II', u: O, t: 'Artigo 1º O Poder Executivo <b>poderá qualificar</b> como organizações sociais pessoas jurídicas de direito privado, <b>sem fins lucrativos</b>, cujas atividades sejam dirigidas ao ensino, à pesquisa científica, ao desenvolvimento tecnológico, à proteção e preservação do meio ambiente, à cultura e à saúde […]. Artigo 2º […] II - haver aprovação, quanto à <b>conveniência e oportunidade</b> de sua qualificação como organização social, do Ministro ou titular de órgão supervisor […]' },
    o5: { r: 'Lei 9.637/1998, art. 5º', u: O, t: 'Artigo 5º Para os efeitos desta Lei, entende-se por <b>contrato de gestão</b> o instrumento firmado entre o Poder Público e a entidade qualificada como organização social, com vistas à formação de <b>parceria</b> entre as partes para fomento e execução de atividades relativas às áreas relacionadas no artigo 1º.' },
    o12: { r: 'Lei 9.637/1998, arts. 12 e 14', u: O, t: 'Artigo 12. Às organizações sociais poderão ser destinados <b>recursos orçamentários e bens públicos</b> necessários ao cumprimento do contrato de gestão. […] Artigo 14. É facultado ao Poder Executivo a <b>cessão especial de servidor</b> para as organizações sociais, com <b>ônus para a origem</b>.' },
    o16: { r: 'Lei 9.637/1998, art. 16 e § 1º', u: O, t: 'Artigo 16. O Poder Executivo poderá proceder à <b>desqualificação</b> da entidade como organização social, quando constatado o descumprimento das disposições contidas no contrato de gestão. § 1º A desqualificação será precedida de <b>processo administrativo</b>, assegurado o direito de ampla defesa, respondendo os dirigentes da organização social, individual e solidariamente, pelos danos ou prejuízos decorrentes de sua ação ou omissão.' },
    s1: { r: 'Lei 9.790/1999, art. 1º, caput', u: S, t: 'Artigo 1º Podem qualificar-se como Organizações da Sociedade Civil de Interesse Público as pessoas jurídicas de direito privado <b>sem fins lucrativos</b> que tenham sido constituídas e se encontrem em funcionamento regular há, no mínimo, <b>3 (três) anos</b> […]' },
    s2: { r: 'Lei 9.790/1999, art. 2º', u: S, t: 'Artigo 2º <b>Não são passíveis</b> de qualificação como Organizações da Sociedade Civil de Interesse Público […]: I - as sociedades comerciais; II - os <b>sindicatos</b>, as associações de classe […]; III - as instituições <b>religiosas</b> […]; IV - as organizações <b>partidárias</b> […]; IX - as <b>organizações sociais</b>; X - as <b>cooperativas</b>; XI - as fundações públicas; […]' },
    s9: { r: 'Lei 9.790/1999, arts. 6º e 9º', u: S, t: 'Artigo 6º Recebido o requerimento previsto no artigo anterior, o <b>Ministério da Justiça</b> decidirá, no prazo de trinta dias, deferindo ou não o pedido. […] Artigo 9º Fica instituído o <b>Termo de Parceria</b>, assim considerado o instrumento passível de ser firmado entre o Poder Público e as entidades qualificadas como Organizações da Sociedade Civil de Interesse Público […]' },
    m2: { r: 'Lei 13.019/2014, art. 2º, VII, VIII e VIII-A', u: M, t: 'VII - <b>termo de colaboração</b>: […] finalidades de interesse público e recíproco propostas pela <b>administração pública</b> que envolvam a transferência de recursos financeiros; VIII - <b>termo de fomento</b>: […] finalidades de interesse público e recíproco propostas pelas <b>organizações da sociedade civil</b>, que envolvam a transferência de recursos financeiros; VIII-A - <b>acordo de cooperação</b>: […] finalidades de interesse público e recíproco que <b>não envolvam</b> a transferência de recursos financeiros;' },
    m3: { r: 'Lei 13.019/2014, art. 3º, III e VI', u: M, t: 'Artigo 3º <b>Não se aplicam</b> as exigências desta Lei: […] III - aos contratos de gestão celebrados com <b>organizações sociais</b>, desde que cumpridos os requisitos previstos na Lei nº 9.637, de 15 de maio de 1998; […] VI - aos termos de parceria celebrados com <b>organizações da sociedade civil de interesse público</b>, desde que cumpridos os requisitos previstos na Lei nº 9.790, de 23 de março de 1999;' },
    m24: { r: 'Lei 13.019/2014, arts. 24, 30 e 31', u: M, t: 'Artigo 24. Exceto nas hipóteses previstas nesta Lei, a celebração de termo de colaboração ou de fomento será <b>precedida de chamamento público</b> […]. Artigo 30. A administração pública <b>poderá dispensar</b> a realização do chamamento público: I - no caso de urgência decorrente de paralisação ou iminência de paralisação de atividades de relevante interesse público, pelo prazo de até <b>cento e oitenta dias</b>; II - nos casos de guerra, calamidade pública, grave perturbação da ordem pública ou ameaça à paz social; […] Artigo 31. Será considerado <b>inexigível</b> o chamamento público na hipótese de <b>inviabilidade de competição</b> entre as organizações da sociedade civil […]' }
  },
  lei: [[], [], ['o1', 'o5', 'o12', 'o16'], ['s1', 's2', 's9'], ['m2', 'm3', 'm24']],
  subs: [['ter', 'O que é o terceiro setor'], ['ssa', 'Serviços sociais autônomos'], ['os', 'Organizações sociais'], ['osc', 'OSCIP'], ['par', 'Parcerias da Lei 13.019/2014']],
  tec: [],
  cards: [
    { id: 'yw-c1', f: 'O que é o terceiro setor?', v: 'Entidades <b>privadas, sem lucro</b>, com fim social<br><b>Fora</b> da Administração' },
    { id: 'yw-c2', f: 'O que é não ter fins lucrativos?', v: 'Pode sobrar dinheiro, mas <b>não divide</b> entre os sócios' },
    { id: 'yw-c3', f: 'Sistema S faz concurso?', v: '<b>Não</b><br>Faz seleção objetiva' },
    { id: 'yw-c4', f: 'Sistema S: de onde vem o dinheiro?', v: '<b>Contribuições obrigatórias</b><br>Presta contas ao <b>TCU</b>' },
    { id: 'yw-c5', f: 'OS: qual acordo e qual tipo de ato?', v: '• <b>Contrato de gestão</b><br>• Título <b>discricionário</b>' },
    { id: 'yw-c6', f: 'O que a OS pode receber?', v: '<b>Dinheiro</b>, uso de <b>bens</b> e <b>servidores</b> cedidos' },
    { id: 'yw-c7', f: 'Como a OS perde o título?', v: 'Com <b>processo administrativo</b> e ampla defesa' },
    { id: 'yw-c8', f: 'Contrato de gestão exige licitação?', v: '<b>Não</b>, segundo o STF<br>Mas a escolha é <b>pública e impessoal</b>' },
    { id: 'yw-c9', f: 'OSCIP: qual acordo e qual tipo de ato?', v: '• <b>Termo de parceria</b><br>• Título <b>vinculado</b>' },
    { id: 'yw-c10', f: 'OSCIP: tempo mínimo e quem qualifica?', v: '• <b>3 anos</b> funcionando<br>• Ministério da <b>Justiça</b>' },
    { id: 'yw-c11', f: 'Quem não pode ser OSCIP?', v: 'Empresa, <b>cooperativa</b>, sindicato, partido, igreja e <b>OS</b>' },
    { id: 'yw-c12', f: 'Colaboração, fomento e cooperação?', v: '• Colaboração: <b>governo</b> propõe<br>• Fomento: <b>OSC</b> propõe<br>• Cooperação: <b>sem dinheiro</b>' },
    { id: 'yw-c13', f: 'Chamamento público: dispensa × inexigível?', v: '• Dispensa: <b>urgência</b>, calamidade<br>• Inexigível: disputa <b>inviável</b>' },
    { id: 'yw-c14', f: 'A Lei 13.019 vale para OS e OSCIP?', v: '<b>Não</b> para contrato de gestão e termo de parceria' }
  ],
  questoes: [
    { id: 'yw-ce01', b: 'Cebraspe', tipo: 'CE', s: 'ter', d: 2, k: 'yw-c1', pg: 'c', q: 'As entidades do terceiro setor integram a administração indireta.', gab: 'E', x: ['integram a administração indireta', 'não integram a Administração Pública'], com: '<b>O correto seria:</b> elas são <b>privadas</b> e colaboram com o Estado.' },
    { id: 'yw-ce02', b: 'Cebraspe', tipo: 'CE', s: 'ter', d: 3, k: 'yw-c2', q: 'Uma entidade sem fins lucrativos pode ter resultado positivo, desde que o aplique nas suas finalidades.', gab: 'C', com: 'O que ela não pode é <b>distribuir</b> esse valor aos sócios.' },
    { id: 'yw-ce03', b: 'Cebraspe', tipo: 'CE', s: 'ssa', d: 3, k: 'yw-c3', pg: 'r', q: 'Os serviços sociais autônomos são obrigados a realizar concurso público para contratar empregados.', gab: 'E', x: ['são obrigados a realizar concurso público', 'não são obrigados a realizar concurso público, mas devem usar seleção objetiva'], com: '<b>O correto seria:</b> para o STF, eles são entidades <b>privadas</b>, fora da Administração.' },
    { id: 'yw-ce04', b: 'Cebraspe', tipo: 'CE', s: 'ssa', d: 2, k: 'yw-c4', q: 'Os serviços sociais autônomos são mantidos por contribuições parafiscais e estão sujeitos ao controle do Tribunal de Contas.', gab: 'C', com: 'Eles administram <b>dinheiro de origem pública</b>.' },
    { id: 'yw-ce05', b: 'Cebraspe', tipo: 'CE', s: 'os', d: 2, k: 'yw-c5', l: ['o5'], q: 'O vínculo entre o poder público e a organização social é firmado por contrato de gestão.', gab: 'C', com: 'A <b>OSCIP</b> usa o termo de parceria.' },
    { id: 'yw-ce06', b: 'Cebraspe', tipo: 'CE', s: 'os', d: 3, k: 'yw-c6', l: ['o12'], pg: 'r', q: 'A cessão de servidor público a organização social é feita com ônus para a entidade que o recebe.', gab: 'E', x: ['entidade que o recebe', 'origem'], com: '<b>O correto seria:</b> o <b>órgão de origem</b> continua pagando o servidor.' },
    { id: 'yw-ce07', b: 'Cebraspe', tipo: 'CE', s: 'osc', d: 3, k: 'yw-c9', q: 'A qualificação como OSCIP é ato vinculado: atendidos os requisitos legais, a entidade tem direito ao título.', gab: 'C', com: 'Na <b>OS</b>, a decisão é discricionária.' },
    { id: 'yw-ce08', b: 'Cebraspe', tipo: 'CE', s: 'osc', d: 3, k: 'yw-c11', l: ['s2'], pg: 'r', q: 'As cooperativas podem ser qualificadas como OSCIP.', gab: 'E', x: ['podem', 'não podem'], com: '<b>O correto seria:</b> elas estão na <b>lista de proibições</b> da lei.' },
    { id: 'yw-ce09', b: 'Cebraspe', tipo: 'CE', s: 'par', d: 2, k: 'yw-c12', l: ['m2'], q: 'O acordo de cooperação é usado nas parcerias que não envolvem transferência de recursos financeiros.', gab: 'C', com: 'Com dinheiro, usa-se o termo de <b>colaboração</b> ou de <b>fomento</b>.' },
    { id: 'yw-fgv01', b: 'FGV', tipo: 'ME', s: 'par', d: 3, k: 'yw-c12', l: ['m2'], pg: 'ccc-c', q: 'Uma associação apresentou à prefeitura o seu próprio projeto de aulas de música para jovens e pediu recursos para executá-lo. Depois da seleção, a parceria deve ser formalizada por:',
      alt: ['termo de colaboração;', 'acordo de cooperação;', 'contrato de gestão;', 'termo de fomento;', 'contrato de concessão.'], gab: 3, com: 'A <b>OSC propôs</b>, e há dinheiro.', ex: ['Nele, a proposta é da Administração.', 'Ele não envolve dinheiro.', 'Ele é próprio das organizações sociais.', '', 'Ele trata da delegação de serviço público.'] },
    { id: 'yw-fgv02', b: 'FGV', tipo: 'ME', s: 'os', d: 3, k: 'yw-c8', l: ['o5'], pg: 'c-ccc', q: 'Um estado vai escolher uma organização social para administrar um museu. Segundo o STF, essa escolha:',
      alt: ['pode ser feita sem nenhum critério;', 'dispensa licitação, mas deve ser pública, impessoal e objetiva;', 'é proibida, pois a lei das OS é inválida;', 'exige sempre concorrência pela Lei de Licitações;', 'cabe só ao Poder Judiciário.'], gab: 1, com: 'O contrato de gestão é uma <b>parceria</b>.', ex: ['Os princípios da Administração se aplicam.', '', 'O STF considerou a lei válida.', 'O contrato de gestão não é contrato comum.', 'Ela cabe ao Executivo.'] },
    { id: 'yw-fgv03', b: 'FGV', tipo: 'ME', s: 'osc', d: 3, k: 'yw-c10', l: ['s1', 's9'], pg: 'cccc-', q: 'Uma associação foi criada há um ano, atua com defesa do meio ambiente e pediu ao Ministério da Justiça o título de OSCIP. O pedido deve ser:',
      alt: ['aceito, pois a lei não exige tempo mínimo;', 'negado, pois meio ambiente é área só de OS;', 'aceito, pois a decisão é livre;', 'negado, pois o órgão competente é o Ministério do Meio Ambiente;', 'negado, por falta do tempo mínimo de funcionamento.'], gab: 4, com: 'A lei exige <b>3 anos</b> de funcionamento regular.', ex: ['A lei exige 3 anos.', 'OSCIP também atua nessa área.', 'O ato é vinculado aos requisitos.', 'O título é dado pelo Ministério da Justiça.', ''] },
    { id: 'yw-fgv04', b: 'FGV', tipo: 'ME', s: 'ssa', d: 3, k: 'yw-c4', pg: 'cc-cc', q: 'Um serviço social autônomo comprou computadores com base em regulamento próprio, publicado e fiel aos princípios da licitação. A compra:',
      alt: ['é nula, por falta de pregão;', 'é nula, por falta de lei autorizando cada compra;', 'é válida, pois ele segue regulamento próprio;', 'dispensa qualquer critério;', 'escapa do controle do TCU.'], gab: 2, com: 'Ele não está preso à <b>Lei de Licitações</b>.', ex: ['A lei do pregão não o obriga.', 'Não existe essa exigência.', '', 'Os princípios devem ser seguidos.', 'Ele presta contas ao TCU.'] },
    { id: 'yw-fgv05', b: 'FGV', tipo: 'ME', s: 'par', d: 3, k: 'yw-c13', l: ['m24'], pg: '-cccc', q: 'A única entidade capaz de cumprir as metas de uma parceria, pela natureza singular do objeto, é uma certa OSC. O chamamento público, nesse caso, é:',
      alt: ['inexigível;', 'obrigatório;', 'dispensável por urgência;', 'vedado em qualquer parceria;', 'substituído por concurso público.'], gab: 0, com: 'A disputa é <b>inviável</b>.', ex: ['', 'Não há como disputar.', 'O caso não traz urgência.', 'Ele é a regra.', 'Concurso é para contratar pessoas.'] },
    { id: 'yw-fgv06', b: 'FGV', tipo: 'ME', s: 'os', d: 3, k: 'yw-c7', l: ['o16'], pg: 'ccc-c', q: 'Uma organização social descumpriu o contrato de gestão. Para retirar o título, o poder público deve:',
      alt: ['agir de imediato, sem ouvir a entidade;', 'pedir sempre ordem judicial;', 'transformar a entidade em autarquia;', 'abrir processo administrativo, com ampla defesa;', 'aguardar o fim do contrato.'], gab: 3, com: 'Os dirigentes respondem <b>em conjunto</b> pelos danos.', ex: ['A lei garante ampla defesa.', 'O Executivo decide no processo.', 'A lei não prevê isso.', '', 'A lei permite a perda do título antes.'] },
    { id: 'yw-fgv07', b: 'FGV', tipo: 'ME', s: 'par', d: 3, k: 'yw-c14', l: ['m3'], pg: 'c-ccc', q: 'Um município tem uma parceria com OSCIP, por termo de parceria, e outra com OS, por contrato de gestão, ambas conforme as leis próprias. As exigências da Lei 13.019/2014:',
      alt: ['aplicam-se às duas;', 'não se aplicam a nenhuma das duas;', 'aplicam-se só à parceria com a OS;', 'aplicam-se só à parceria com a OSCIP;', 'substituíram as leis da OS e da OSCIP.'], gab: 1, com: 'Cada uma segue a <b>sua lei</b>.', ex: ['A lei afasta as duas.', '', 'A lei também afasta esse caso.', 'A lei também afasta esse caso.', 'As três leis continuam em vigor.'] },
    { id: 'yw-fcc01', b: 'FCC', tipo: 'ME', s: 'ter', d: 2, k: 'yw-c1', pg: 'cccc-', q: 'O terceiro setor é formado por entidades',
      alt: ['públicas, com fins lucrativos.', 'privadas, com fins lucrativos.', 'estrangeiras, com fins lucrativos.', 'públicas, criadas por lei.', 'privadas, sem fins lucrativos.'], gab: 4, com: 'Elas têm <b>fim social</b>.', ex: ['Elas são privadas e sem lucro.', 'Isso é o mercado.', 'A origem não é o critério, e não há lucro.', 'Isso é a Administração.', ''] },
    { id: 'yw-fcc02', b: 'FCC', tipo: 'ME', s: 'os', d: 2, k: 'yw-c5', l: ['o1'], pg: 'cc-cc', q: 'A qualificação de entidade privada como organização social é ato',
      alt: ['vinculado, do Ministério da Justiça.', 'judicial.', 'discricionário do Poder Executivo.', 'legislativo.', 'automático, pelo registro da entidade.'], gab: 2, com: 'Depende de <b>conveniência e oportunidade</b>.', ex: ['Isso se refere à OSCIP.', 'Ele é do Poder Executivo.', '', 'Ele é do Poder Executivo.', 'É preciso a aprovação do Executivo.'] },
    { id: 'yw-fcc03', b: 'FCC', tipo: 'ME', s: 'osc', d: 2, k: 'yw-c9', l: ['s9'], pg: '-cccc', q: 'O instrumento que une o poder público e a OSCIP é o',
      alt: ['termo de parceria.', 'contrato de gestão.', 'termo de fomento.', 'contrato de concessão.', 'termo de colaboração.'], gab: 0, com: 'É a regra da <b>Lei 9.790/1999</b>.', ex: ['', 'É da organização social.', 'É das parcerias da Lei 13.019.', 'É da delegação de serviço.', 'É das parcerias da Lei 13.019.'] },
    { id: 'yw-fcc04', b: 'FCC', tipo: 'ME', s: 'osc', d: 3, k: 'yw-c11', l: ['s2'], pg: 'ccc-c', q: 'Pode ser qualificada como OSCIP, se cumprir os requisitos,',
      alt: ['uma organização social.', 'um sindicato.', 'um partido político.', 'uma associação que promove a assistência social.', 'uma instituição religiosa.'], gab: 3, com: 'Ela é <b>privada e sem fins lucrativos</b>.', ex: ['A lei proíbe ter os dois títulos.', 'A lei proíbe.', 'A lei proíbe.', '', 'A lei proíbe.'] },
    { id: 'yw-fcc05', b: 'FCC', tipo: 'ME', s: 'par', d: 2, k: 'yw-c13', l: ['m24'], pg: 'c-ccc', q: 'O procedimento usado para selecionar a organização da sociedade civil que fará a parceria é',
      alt: ['o pregão.', 'o chamamento público.', 'o leilão.', 'o plebiscito.', 'o concurso público.'], gab: 1, com: 'Ele garante uma escolha <b>objetiva</b>.', ex: ['Ele é para compras e serviços comuns.', '', 'Ele é para vender bens.', 'Ele é consulta aos eleitores.', 'Ele é para contratar pessoas.'] },
    { id: 'yw-fcc06', b: 'FCC', tipo: 'ME', s: 'ssa', d: 2, k: 'yw-c3', pg: 'cccc-', q: 'São exemplos de serviços sociais autônomos',
      alt: ['a Anatel e a Aneel.', 'a Caixa e os Correios.', 'a Petrobras e o Banco do Brasil.', 'o INSS e o Ibama.', 'o Sesi e o Senai.'], gab: 4, com: 'Fazem parte do <b>Sistema S</b>.', ex: ['São agências reguladoras.', 'São empresas públicas.', 'São sociedades de economia mista.', 'São autarquias.', ''] },
    { id: 'yw-fcc07', b: 'FCC', tipo: 'ME', s: 'os', d: 3, k: 'yw-c6', l: ['o12'], pg: 'cc-cc', q: 'Para cumprir o contrato de gestão, a organização social pode receber',
      alt: ['poder de criar impostos.', 'verba para distribuir aos sócios.', 'recursos do orçamento, bens públicos e servidores cedidos.', 'isenção de prestar contas.', 'estabilidade para os seus empregados.'], gab: 2, com: 'Tudo deve servir ao <b>contrato de gestão</b>.', ex: ['Só o Estado pode, por lei.', 'Ela não tem fins lucrativos.', '', 'Ela presta contas.', 'Eles são empregados privados.'] },
    { id: 'yw-fcc08', b: 'FCC', tipo: 'ME', s: 'par', d: 1, k: 'yw-c12', l: ['m2'], pg: '-cccc', q: 'No termo de colaboração, a parceria é proposta',
      alt: ['pela administração pública.', 'pela organização da sociedade civil.', 'pelo Poder Judiciário.', 'pelo Ministério Público.', 'pelo tribunal de contas.'], gab: 0, com: 'E há <b>transferência de dinheiro</b>.', ex: ['', 'Isso é termo de fomento.', 'A lei não prevê isso.', 'A lei não prevê isso.', 'A lei não prevê isso.'] }
  ]
});
})();
