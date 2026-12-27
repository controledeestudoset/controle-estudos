/* Central de Estudos — Direito Constitucional › Fiscalização e tribunais de contas. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';
centralAdd({
  id: 'const-fiscalizacao', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, arts. 31 e 70 a 75 (com a EC 139/2026), conferidos no Planalto; decisões do STF em resumo nosso, conferidas em material de estudo; casos e questões próprios',
  resumo: [
    { t: '🔎 O que se fiscaliza', ini: 'o dinheiro é do povo. Por isso, alguém precisa conferir como ele é gasto.', h: `
      <p><b>Dois controles ao mesmo tempo:</b></p>
      <ul><li><b>externo:</b> do <b>Congresso Nacional</b>, com o auxílio do <b>TCU</b>;</li><li><b>interno:</b> de <b>cada Poder</b>.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Olha o quê</th><th>Com que critério</th></tr></thead><tbody>
      <tr><td>Contábil, financeiro, orçamen&shy;tário, <b>opera&shy;cional</b> e patrimonial</td><td><b>Legalidade</b>, <b>legitimidade</b> e <b>econo&shy;micidade</b></td></tr></tbody></table></div>
      <p><b>Também olha:</b> aplicação das <b>subvenções</b> (ajudas em dinheiro) e <b>renúncia de receitas</b>.</p>
      <p><b>Quem presta contas?</b> <b>Qualquer pessoa</b>, física ou jurídica, <b>pública ou privada</b>, que cuide de dinheiro público.</p>
      <p><b>Economicidade</b> é a melhor relação entre <b>custo e benefício</b>.</p>` },
    { t: '🧮 O que o TCU faz', ini: 'o tribunal de contas ajuda o Congresso, mas tem poderes próprios.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Verbo</th><th>O que</th></tr></thead><tbody>
      <tr><td><b>Aprecia</b></td><td>Contas do <b>presidente</b>: parecer em <b>60 dias</b></td></tr>
      <tr><td><b>Julga</b></td><td>Contas dos <b>administradores</b> e de quem causar <b>prejuízo</b></td></tr>
      <tr><td><b>Registra</b></td><td>Admissão de pessoal e <b>aposen&shy;tadoria</b></td></tr>
      <tr><td><b>Fiscaliza</b></td><td>Repasse da União por <b>convênio</b></td></tr></tbody></table></div>
      <p><b>O TCU não julga o presidente.</b> Quem julga as contas dele é o <b>Congresso</b>.</p>
      <p><b>Não precisa de registro:</b> a nomeação para <b>cargo em comissão</b>.</p>
      <p><b>Auditoria:</b> o TCU pode fazer por <b>conta própria</b>, em qualquer dos três Poderes. Câmara, Senado e comissões também podem pedir.</p>
      <p><b>Relatório ao Congresso:</b> a cada <b>trimestre</b> e a cada <b>ano</b>.</p>` },
    { t: '⛔ Ato, contrato e multa', ini: 'o que acontece quando o TCU acha um erro? Depende do que está errado.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Ato</th><th>Contrato</th></tr></thead><tbody>
      <tr><td><b>1º passo</b></td><td>TCU dá <b>prazo</b> para corrigir</td><td>TCU dá <b>prazo</b> para corrigir</td></tr>
      <tr><td><b>Quem susta</b></td><td><b>TCU</b></td><td><b>Congresso</b></td></tr>
      <tr><td><b>Depois</b></td><td>Avisa a Câmara e o Senado</td><td><b>90 dias</b> sem medida: o TCU decide</td></tr></tbody></table></div>
      <p><b>Multa:</b> o TCU aplica as punições da <b>lei</b>, entre elas a multa <b>proporcional ao dano</b>.</p>
      <p><b>Título executivo:</b> a decisão com <b>débito ou multa</b> já pode ser cobrada na Justiça.</p>
      <p><b>Quem cobra?</b> Não é o próprio tribunal: ele <b>não executa</b> suas decisões (STF).</p>
      <p><b>Aposentadoria:</b> o tribunal tem <b>5 anos</b>, desde a chegada do processo, para analisar (STF).</p>` },
    { t: '👩‍⚖️ Composição', ini: 'o TCU tem ministros, e os tribunais dos estados têm conselheiros.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>TCU</th><th>Tribunal do estado</th></tr></thead><tbody>
      <tr><td><b>Membros</b></td><td><b>9</b> ministros</td><td><b>7</b> conselheiros</td></tr>
      <tr><td><b>Garantias</b></td><td>De ministro do <b>STJ</b></td><td>Simetria</td></tr></tbody></table></div>
      <p><b>Quem escolhe os 9?</b></p>
      <ul><li><b>2/3 (seis):</b> Congresso Nacional;</li><li><b>1/3 (três):</b> presidente da República, com aprovação do <b>Senado</b>. Dois deles vêm, em rodízio, dos <b>auditores</b> e do <b>Ministério Público</b> junto ao tribunal.</li></ul>
      <p><b>Requisitos:</b></p>
      <ul><li>brasileiro, com <b>mais de 35 e menos de 70</b> anos;</li><li>idoneidade e <b>reputação ilibada</b>;</li><li>conhecimento notório e <b>mais de 10 anos</b> de atividade na área.</li></ul>
      <p><b>Novo (EC 139/2026):</b> os tribunais de contas são <b>permanentes</b> e essenciais ao controle externo. É proibido <b>extinguir</b> os que existem e <b>criar</b> outros.</p>` },
    { t: '🏘️ Controle interno, município e povo', ini: 'cada Poder também vigia a si mesmo. E o cidadão pode ajudar.', h: `
      <p><b>Controle interno serve para:</b> avaliar as <b>metas do PPA</b>, comprovar a legalidade, vigiar as operações de <b>crédito</b> e <b>apoiar</b> o controle externo.</p>
      <p><b>Achou erro e não avisou o TCU?</b> O responsável responde <b>junto</b> (responsabilidade solidária).</p>
      <p><b>Quem pode denunciar ao TCU:</b> <b>cidadão, partido, associação ou sindicato</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>No município</th><th>Regra</th></tr></thead><tbody>
      <tr><td><b>Controle externo</b></td><td><b>Câmara Municipal</b>, com auxílio do tribunal</td></tr>
      <tr><td><b>Parecer</b> das contas do prefeito</td><td>Só cai por <b>2/3</b> dos vereadores</td></tr>
      <tr><td><b>Contas</b> à mostra</td><td><b>60 dias</b> por ano, para qualquer contribuinte</td></tr></tbody></table></div>
      <p><b>Tribunal do município</b> não pode ser criado. Os que já existiam <b>continuam</b>.</p>` }
  ],
  bizus: ['Legalidade, legitimidade e economicidade.', 'Do presidente, o TCU aprecia; dos demais, julga.', 'Ato: susta o TCU. Contrato: susta o Congresso.', 'TCU 9, tribunal do estado 7.', 'O parecer do prefeito só cai por 2/3.'],
  jogos: [
    { id: 'zq-j1', tipo: 'liga', t: 'Precisa prestar contas ao TCU?', op: ['Precisa', 'Não precisa'], itens: [
      { q: 'ONG que recebeu dinheiro da União', r: 0, e: 'Ela administra dinheiro público.' }, { q: 'Loja, pelo lucro das vendas', r: 1, e: 'O dinheiro é privado.' }] },
    { id: 'zq-j2', tipo: 'liga', t: 'O TCU aprecia ou julga?', op: ['Aprecia', 'Julga'], itens: [
      { q: 'Contas de diretor de autarquia federal', r: 1, e: 'Ele é administrador.' }, { q: 'Contas do presidente da República', r: 0, e: 'O TCU só dá parecer.' }] },
    { id: 'zq-j3', tipo: 'liga', t: 'Quem susta?', op: ['TCU', 'Congresso'], itens: [
      { q: 'Contrato ilegal', r: 1, e: 'O TCU só decide se nada for feito em 90 dias.' }, { q: 'Ato ilegal', r: 0, e: 'Se o prazo de correção não for atendido.' }] },
    { id: 'zq-j4', tipo: 'liga', t: 'Quem escolhe?', op: ['Congresso', 'Presidente'], itens: [
      { q: 'Um terço dos ministros do TCU', r: 1, e: 'Com aprovação do Senado.' }, { q: 'Dois terços dos ministros do TCU', r: 0, e: 'São seis.' }] },
    { id: 'zq-j5', tipo: 'liga', t: 'Quem julga as contas?', op: ['Câmara Municipal', 'Congresso'], itens: [
      { q: 'Do presidente', r: 1, e: 'É competência exclusiva dele.' }, { q: 'Do prefeito, as contas anuais de governo', r: 0, e: 'Com parecer do tribunal.' }] }
  ],
  fonte: {
    f70: { r: 'CF, art. 70', u: C, t: 'Artigo 70. A fiscalização <b>contábil, financeira, orçamentária, operacional e patrimonial</b> da União e das entidades da administração direta e indireta, quanto à <b>legalidade, legitimidade, economicidade</b>, aplicação das subvenções e renúncia de receitas, será exercida pelo <b>Congresso Nacional</b>, mediante controle externo, e pelo sistema de controle interno de cada Poder. Parágrafo único. Prestará contas <b>qualquer pessoa física ou jurídica, pública ou privada</b>, que utilize, arrecade, guarde, gerencie ou administre dinheiros, bens e valores públicos […]' },
    f71: { r: 'CF, art. 71, I a IV e VI', u: C, t: 'Artigo 71. O controle externo, a cargo do Congresso Nacional, será exercido com o auxílio do Tribunal de Contas da União, ao qual compete: I - <b>apreciar</b> as contas prestadas anualmente pelo Presidente da República, mediante <b>parecer prévio</b> que deverá ser elaborado em <b>sessenta dias</b> […]; II - <b>julgar</b> as contas dos <b>administradores</b> e demais responsáveis por dinheiros, bens e valores públicos […]; III - apreciar, para fins de <b>registro</b>, a legalidade dos atos de admissão de pessoal […], <b>excetuadas as nomeações para cargo de provimento em comissão</b>, bem como a das concessões de aposentadorias, reformas e pensões […]; IV - realizar, por <b>iniciativa própria</b>, da Câmara dos Deputados, do Senado Federal, de Comissão técnica ou de inquérito, inspeções e auditorias […]; VI - fiscalizar a aplicação de quaisquer recursos <b>repassados pela União mediante convênio</b> […]' },
    f71b: { r: 'CF, art. 71, VIII a X e §§ 1º a 4º', u: C, t: 'VIII - aplicar aos responsáveis […] as sanções previstas em lei, que estabelecerá, entre outras cominações, <b>multa proporcional ao dano</b> causado ao erário; IX - <b>assinar prazo</b> para que o órgão ou entidade adote as providências necessárias ao exato cumprimento da lei […]; X - <b>sustar</b>, se não atendido, a execução do <b>ato</b> impugnado, comunicando a decisão à Câmara dos Deputados e ao Senado Federal; […] § 1º No caso de <b>contrato</b>, o ato de sustação será adotado diretamente pelo <b>Congresso Nacional</b> […]. § 2º Se o Congresso Nacional ou o Poder Executivo, no prazo de <b>noventa dias</b>, não efetivar as medidas previstas no parágrafo anterior, o Tribunal decidirá a respeito. § 3º As decisões do Tribunal de que resulte imputação de <b>débito ou multa</b> terão eficácia de <b>título executivo</b>. § 4º O Tribunal encaminhará ao Congresso Nacional, <b>trimestral e anualmente</b>, relatório de suas atividades.' },
    f73: { r: 'CF, art. 73, caput e §§ 1º a 3º', u: C, t: 'Artigo 73. O Tribunal de Contas da União, integrado por <b>nove Ministros</b> […]. § 1º […] I - <b>mais de trinta e cinco e menos de setenta anos</b> de idade; II - idoneidade moral e reputação ilibada; III - notórios conhecimentos jurídicos, contábeis, econômicos e financeiros ou de administração pública; IV - <b>mais de dez anos</b> de exercício de função ou de efetiva atividade profissional […]. § 2º Os Ministros do Tribunal de Contas da União serão escolhidos: I - <b>um terço pelo Presidente da República</b>, com aprovação do Senado Federal, sendo dois alternadamente dentre auditores e membros do Ministério Público junto ao Tribunal […]; II - <b>dois terços pelo Congresso Nacional</b>. § 3º Os Ministros do Tribunal de Contas da União terão as mesmas garantias, prerrogativas, impedimentos, vencimentos e vantagens dos Ministros do <b>Superior Tribunal de Justiça</b> […]' },
    f74: { r: 'CF, art. 74, I, IV e §§ 1º e 2º', u: C, t: 'Artigo 74. Os Poderes Legislativo, Executivo e Judiciário manterão, de <b>forma integrada</b>, sistema de controle interno com a finalidade de: I - avaliar o cumprimento das <b>metas previstas no plano plurianual</b>, a execução dos programas de governo e dos orçamentos da União; […] IV - <b>apoiar o controle externo</b> […]. § 1º Os responsáveis pelo controle interno, ao tomarem conhecimento de qualquer irregularidade ou ilegalidade, dela darão ciência ao Tribunal de Contas da União, sob pena de <b>responsabilidade solidária</b>. § 2º Qualquer <b>cidadão, partido político, associação ou sindicato</b> é parte legítima para, na forma da lei, denunciar irregularidades […]' },
    f75: { r: 'CF, art. 75 (com a EC 139/2026)', u: C, t: 'Artigo 75. Os Tribunais de Contas são <b>instituições permanentes, essenciais ao exercício do controle externo</b>, e as normas estabelecidas nesta Seção aplicam-se, no que couber, à organização, composição e fiscalização dos Tribunais de Contas dos Estados e do Distrito Federal, bem como dos Tribunais e Conselhos de Contas dos Municípios, <b>vedada sua extinção, criação ou instalação</b>. Parágrafo único. As Constituições estaduais disporão sobre os Tribunais de Contas respectivos, que serão integrados por <b>sete Conselheiros</b>.' },
    f31: { r: 'CF, art. 31, caput e §§ 2º a 4º', u: C, t: 'Artigo 31. A fiscalização do Município será exercida pelo <b>Poder Legislativo Municipal</b>, mediante controle externo […]. § 2º O parecer prévio, emitido pelo órgão competente sobre as contas que o Prefeito deve anualmente prestar, só deixará de prevalecer por decisão de <b>dois terços</b> dos membros da Câmara Municipal. § 3º As contas dos Municípios ficarão, durante <b>sessenta dias</b>, anualmente, à disposição de <b>qualquer contribuinte</b> […]. § 4º É <b>vedada a criação</b> de Tribunais, Conselhos ou órgãos de Contas Municipais.' }
  },
  lei: [['f70'], ['f71'], ['f71b'], ['f73', 'f75'], ['f74', 'f31']],
  subs: [['fis', 'O que se fiscaliza'], ['tcu', 'O que o TCU faz'], ['ato', 'Ato, contrato e multa'], ['com', 'Composição'], ['mun', 'Controle interno, município e povo']],
  tec: [],
  cards: [
    { id: 'zq-c1', f: 'Quem exerce o controle externo federal?', v: 'O <b>Congresso Nacional</b><br>Com auxílio do TCU' },
    { id: 'zq-c2', f: 'Três critérios da fiscalização?', v: '<b>Legalidade, legitimidade e economicidade</b>' },
    { id: 'zq-c3', f: 'Quem deve prestar contas?', v: '<b>Qualquer pessoa</b>, pública ou privada, que cuide de dinheiro público' },
    { id: 'zq-c4', f: 'Contas do presidente × dos administradores?', v: '• Presidente: TCU <b>aprecia</b><br>• Demais: TCU <b>julga</b>' },
    { id: 'zq-c5', f: 'Prazo do parecer sobre o presidente?', v: '<b>60 dias</b>' },
    { id: 'zq-c6', f: 'Qual nomeação não passa por registro?', v: 'A de <b>cargo em comissão</b>' },
    { id: 'zq-c7', f: 'O TCU pode auditar por conta própria?', v: '<b>Sim</b>, nos três Poderes' },
    { id: 'zq-c8', f: 'Quem susta ato? E contrato?', v: '• Ato: <b>TCU</b><br>• Contrato: <b>Congresso</b>' },
    { id: 'zq-c9', f: 'Contrato: e se nada for feito em 90 dias?', v: 'O <b>TCU decide</b>' },
    { id: 'zq-c10', f: 'Força da decisão com débito ou multa?', v: '<b>Título executivo</b><br>O tribunal não executa' },
    { id: 'zq-c11', f: 'Composição: TCU × tribunal do estado?', v: '<b>9</b> ministros × <b>7</b> conselheiros' },
    { id: 'zq-c12', f: 'Quem escolhe os ministros do TCU?', v: '• <b>2/3</b>: Congresso<br>• <b>1/3</b>: presidente' },
    { id: 'zq-c13', f: 'Requisitos para ministro do TCU?', v: 'Mais de <b>35</b> e menos de <b>70</b><br>Mais de <b>10 anos</b> de atividade' },
    { id: 'zq-c14', f: 'O que a EC 139/2026 diz dos tribunais de contas?', v: 'São <b>permanentes</b><br>Proibido extinguir ou criar' },
    { id: 'zq-c15', f: 'Controle interno que não avisa o TCU?', v: 'Responsabilidade <b>solidária</b>' },
    { id: 'zq-c16', f: 'Quem pode denunciar ao TCU?', v: 'Cidadão, partido, associação ou sindicato' },
    { id: 'zq-c17', f: 'Parecer das contas do prefeito: como cai?', v: 'Por <b>2/3</b> dos vereadores' }
  ],
  questoes: [
    { id: 'zq-ce01', b: 'Cebraspe', tipo: 'CE', s: 'fis', d: 2, k: 'zq-c1', l: ['f70'], q: 'O controle externo da administração federal cabe ao Congresso Nacional, com o auxílio do Tribunal de Contas da União.', gab: 'C', com: 'Cada Poder tem ainda o seu controle <b>interno</b>.' },
    { id: 'zq-ce02', b: 'Cebraspe', tipo: 'CE', s: 'fis', d: 3, k: 'zq-c3', l: ['f70'], pg: 'x', q: 'Só os órgãos públicos têm o dever de prestar contas do dinheiro público que administrar.', gab: 'E', x: ['Só os órgãos públicos têm', 'Qualquer pessoa, pública ou privada, tem'], com: '<b>O correto seria:</b> uma entidade <b>privada</b> que recebe esse dinheiro também presta contas.' },
    { id: 'zq-ce03', b: 'Cebraspe', tipo: 'CE', s: 'tcu', d: 3, k: 'zq-c4', l: ['f71'], pg: 't', q: 'Compete ao Tribunal de Contas da União julgar as contas do presidente da República.', gab: 'E', x: ['julgar', 'apreciar, com parecer prévio,'], com: '<b>O correto seria:</b> quem julga essas contas é o <b>Congresso</b>.' },
    { id: 'zq-ce04', b: 'Cebraspe', tipo: 'CE', s: 'tcu', d: 3, k: 'zq-c7', l: ['f71'], q: 'O Tribunal de Contas da União pode fazer auditoria em órgão do Judiciário por iniciativa própria.', gab: 'C', com: 'O <b>dinheiro público</b> é fiscalizado nos três Poderes.' },
    { id: 'zq-ce05', b: 'Cebraspe', tipo: 'CE', s: 'ato', d: 3, k: 'zq-c8', l: ['f71b'], pg: 'c', q: 'A sustação de contrato ilegal cabe, em primeiro lugar, ao Tribunal de Contas da União.', gab: 'E', x: ['ao Tribunal de Contas da União', 'ao Congresso Nacional'], com: '<b>O correto seria:</b> o tribunal susta o <b>ato</b>.' },
    { id: 'zq-ce06', b: 'Cebraspe', tipo: 'CE', s: 'ato', d: 3, k: 'zq-c10', l: ['f71b'], q: 'A decisão do Tribunal de Contas da União que aplica multa tem eficácia de título executivo.', gab: 'C', com: 'Já pode ser <b>cobrada</b> na Justiça.' },
    { id: 'zq-ce07', b: 'Cebraspe', tipo: 'CE', s: 'com', d: 3, k: 'zq-c14', l: ['f75'], q: 'A Constituição veda a extinção dos tribunais de contas e a criação de outros.', gab: 'C', com: 'A redação é da <b>EC 139/2026</b>.' },
    { id: 'zq-ce08', b: 'Cebraspe', tipo: 'CE', s: 'com', d: 2, k: 'zq-c11', l: ['f75'], pg: 'k', q: 'Os tribunais de contas dos estados são integrados por nove conselheiros.', gab: 'E', x: ['nove', 'sete'], com: '<b>O correto seria:</b> nove é o número de ministros do <b>TCU</b>.' },
    { id: 'zq-ce09', b: 'Cebraspe', tipo: 'CE', s: 'mun', d: 3, k: 'zq-c17', l: ['f31'], q: 'O parecer prévio sobre as contas anuais do prefeito só deixa de prevalecer por decisão de dois terços dos membros da Câmara Municipal.', gab: 'C', com: 'O parecer tem <b>força</b> maior que o do TCU sobre o presidente.' },
    { id: 'zq-fgv01', b: 'FGV', tipo: 'ME', s: 'ato', d: 3, k: 'zq-c9', l: ['f71b'], pg: 'cccc-', q: 'O TCU achou ilegalidade em um contrato federal e avisou o Congresso Nacional. Passaram-se 90 dias, e nem o Congresso nem o Executivo fizeram nada. Agora:',
      alt: ['o contrato fica válido para sempre;', 'o caso é arquivado;', 'o Supremo assume a decisão;', 'o prazo recomeça;', 'o TCU decide a respeito.'], gab: 4, com: 'O prazo está no <b>art. 71, § 2º</b>.', ex: ['A demora não corrige a ilegalidade.', 'A Constituição dá outra saída.', 'A Constituição dá outra saída.', 'A Constituição não prevê isso.', ''] },
    { id: 'zq-fgv02', b: 'FGV', tipo: 'ME', s: 'tcu', d: 3, k: 'zq-c6', l: ['f71'], pg: 'cc-cc', q: 'Um ministério nomeou uma assessora para cargo em comissão. Quanto ao registro do ato de admissão no TCU, essa nomeação:',
      alt: ['depende de voto do Senado;', 'só vale depois dele;', 'não passa por ele;', 'passa por ele a cada ano;', 'é nula por falta dele.'], gab: 2, com: 'O cargo em comissão é de <b>livre</b> nomeação.', ex: ['O Senado não atua nesse caso.', 'Essa nomeação está na exceção.', '', 'Essa nomeação está na exceção.', 'Essa nomeação está na exceção.'] },
    { id: 'zq-fgv03', b: 'FGV', tipo: 'ME', s: 'fis', d: 3, k: 'zq-c2', l: ['f70'], pg: '-cccc', q: 'Um órgão comprou, dentro da lei, um sistema que custou cinco vezes mais que outro igual. Ao criticar a relação entre custo e benefício, o TCU usa o critério da:',
      alt: ['economicidade;', 'publicidade;', 'legalidade;', 'impessoalidade;', 'anualidade.'], gab: 0, com: 'A compra pode ser <b>legal</b> e, ainda assim, cara demais.', ex: ['', 'O problema não é a divulgação.', 'O caso diz que a lei foi cumprida.', 'O problema não é o favorecimento.', 'Ela trata do orçamento.'] },
    { id: 'zq-fgv04', b: 'FGV', tipo: 'ME', s: 'mun', d: 3, k: 'zq-c15', l: ['f74'], pg: 'ccc-c', q: 'A chefe do controle interno de um órgão federal descobriu um desvio e ficou calada. Pela Constituição, ela:',
      alt: ['não responde, pois não desviou nada;', 'não responde, pois o controle é interno;', 'responde só se receber dinheiro;', 'responde de forma solidária;', 'perde os direitos políticos na hora.'], gab: 3, com: 'Ela devia <b>avisar</b> o TCU.', ex: ['O silêncio também gera responsabilidade.', 'O dever de avisar é dela.', 'O silêncio basta.', '', 'A Constituição não prevê isso.'] },
    { id: 'zq-fgv05', b: 'FGV', tipo: 'ME', s: 'com', d: 3, k: 'zq-c12', l: ['f73'], pg: 'c-ccc', q: 'Abriu-se uma vaga no TCU que cabe ao Congresso Nacional preencher. No total, a escolha do Congresso alcança:',
      alt: ['um terço dos ministros;', 'dois terços dos ministros;', 'todos os ministros;', 'um quinto dos ministros;', 'metade dos ministros.'], gab: 1, com: 'São <b>seis</b> dos nove ministros.', ex: ['Essa parte é do presidente.', '', 'O presidente escolhe uma parte.', 'A Constituição usa outra divisão.', 'A Constituição usa outra divisão.'] },
    { id: 'zq-fgv06', b: 'FGV', tipo: 'ME', s: 'mun', d: 3, k: 'zq-c16', l: ['f74'], pg: 'cccc-', q: 'Um sindicato descobriu fraude em uma obra federal e quer levar o caso ao TCU. Ele:',
      alt: ['não pode, pois só o cidadão denuncia;', 'deve antes ir à Justiça;', 'só pode por meio de um deputado;', 'só pode se for parte no contrato;', 'pode denunciar diretamente.'], gab: 4, com: 'A lista está no <b>art. 74, § 2º</b>.', ex: ['A lista é maior.', 'Isso não é exigido.', 'A denúncia é direta.', 'Isso não é exigido.', ''] },
    { id: 'zq-fgv07', b: 'FGV', tipo: 'ME', s: 'tcu', d: 3, k: 'zq-c4', l: ['f71'], pg: 'cc-cc', q: 'O diretor de uma autarquia federal apresentou as contas do ano. Quem julga essas contas é:',
      alt: ['o Congresso Nacional;', 'o presidente da República;', 'o Tribunal de Contas da União;', 'o Supremo Tribunal Federal;', 'o ministro da pasta.'], gab: 2, com: 'Ele é <b>administrador</b> de dinheiro público.', ex: ['Ele julga as contas do presidente.', 'Ele não julga contas.', '', 'Ele não julga contas.', 'Ele só supervisiona.'] },
    { id: 'zq-fcc01', b: 'FCC', tipo: 'ME', s: 'com', d: 2, k: 'zq-c11', l: ['f73'], pg: 'cc-cc', q: 'O Tribunal de Contas da União é integrado por',
      alt: ['5 ministros.', '7 ministros.', '9 ministros.', '11 ministros.', '15 ministros.'], gab: 2, com: 'Ele tem sede no <b>Distrito Federal</b>.', ex: ['O número é outro.', 'Sete é o número de conselheiros do estado.', '', 'É o número do STF.', 'O número é outro.'] },
    { id: 'zq-fcc02', b: 'FCC', tipo: 'ME', s: 'fis', d: 2, k: 'zq-c2', l: ['f70'], pg: '-cccc', q: 'São critérios da fiscalização previstos no art. 70 da Constituição a legalidade, a legitimidade e a',
      alt: ['economicidade.', 'moralidade.', 'anterioridade.', 'anualidade.', 'impessoalidade.'], gab: 0, com: 'Ela mede o <b>custo-benefício</b>.', ex: ['', 'É princípio do art. 37.', 'É regra tributária.', 'É princípio do orçamento.', 'É princípio do art. 37.'] },
    { id: 'zq-fcc03', b: 'FCC', tipo: 'ME', s: 'tcu', d: 2, k: 'zq-c5', l: ['f71'], pg: '-cccc', q: 'O parecer prévio sobre as contas do presidente da República é elaborado pelo TCU em',
      alt: ['60 dias.', '90 dias.', '120 dias.', '180 dias.', '365 dias.'], gab: 0, com: 'O prazo conta do <b>recebimento</b>.', ex: ['', 'É o prazo no caso de contrato.', 'A Constituição não traz esse prazo aqui.', 'A Constituição não traz esse prazo aqui.', 'A Constituição não traz esse prazo aqui.'] },
    { id: 'zq-fcc04', b: 'FCC', tipo: 'ME', s: 'com', d: 3, k: 'zq-c13', l: ['f73'], pg: 'ccc-c', q: 'É requisito para ser ministro do TCU',
      alt: ['ser formado em Direito.', 'ter mais de 70 anos.', 'ser deputado ou senador.', 'ter mais de dez anos de atividade na área.', 'ser juiz de carreira.'], gab: 3, com: 'Exige também <b>notório</b> conhecimento na área.', ex: ['Outras áreas também servem.', 'A pessoa deve ter menos.', 'A Constituição não exige isso.', '', 'A Constituição não exige isso.'] },
    { id: 'zq-fcc05', b: 'FCC', tipo: 'ME', s: 'ato', d: 3, k: 'zq-c8', l: ['f71b'], pg: 'c-ccc', q: 'Se o órgão não corrigir o ato ilegal no prazo dado pelo TCU, o tribunal poderá',
      alt: ['demitir o servidor.', 'sustar a execução do ato.', 'decretar a prisão do responsável.', 'fechar o órgão.', 'cassar o mandato do ministro.'], gab: 1, com: 'Depois, ele avisa a <b>Câmara e o Senado</b>.', ex: ['A demissão é do próprio órgão.', '', 'Só a Justiça pode.', 'A Constituição não prevê isso.', 'A Constituição não prevê isso.'] },
    { id: 'zq-fcc06', b: 'FCC', tipo: 'ME', s: 'mun', d: 3, k: 'zq-c17', l: ['f31'], pg: '-cccc', q: 'As contas dos municípios ficam à disposição de qualquer contribuinte, a cada ano, durante',
      alt: ['60 dias.', '90 dias.', '120 dias.', '150 dias.', '180 dias.'], gab: 0, com: 'Ele pode <b>questionar</b> a legitimidade delas.', ex: ['', 'O prazo é menor.', 'O prazo é menor.', 'O prazo é menor.', 'O prazo é menor.'] },
    { id: 'zq-fcc07', b: 'FCC', tipo: 'ME', s: 'mun', d: 2, k: 'zq-c1', l: ['f31'], pg: 'cccc-', q: 'O controle externo do município é exercido',
      alt: ['pelo prefeito.', 'pelo Congresso Nacional.', 'pelo juiz da cidade.', 'pelo governador.', 'pela Câmara Municipal.'], gab: 4, com: 'Ele conta com o <b>auxílio</b> do tribunal de contas.', ex: ['Ele é o fiscalizado.', 'Ele fiscaliza a União.', 'A Justiça não faz esse controle.', 'Ele é do Executivo de outro ente.', ''] },
    { id: 'zq-fcc08', b: 'FCC', tipo: 'ME', s: 'ato', d: 1, k: 'zq-c10', l: ['f71b'], pg: 'cc-cc', q: 'A decisão do TCU que impõe débito ou multa tem eficácia de',
      alt: ['lei.', 'parecer sem força.', 'título executivo.', 'medida provisória.', 'sentença penal.'], gab: 2, com: 'O tribunal <b>não</b> executa a própria decisão.', ex: ['Ela atinge um caso concreto.', 'Ela obriga o responsável.', '', 'Ela é ato do presidente.', 'O tribunal não julga crimes.'] }
  ]
});
})();
