/* Central de Estudos — Direito Constitucional › Nacionalidade. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';
centralAdd({
  id: 'const-nacionalidade', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, arts. 5º, LI, 12 e 13 (com a EC 131/2023), conferidos no Planalto; critérios, conceitos e demais diferenças entre nato e naturalizado em resumo nosso, conferidos em material de estudo; casos e questões próprios',
  resumo: [
    { t: '👶 Brasileiro nato', ini: 'nato é quem já nasce com direito a ser brasileiro.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Onde nasceu</th><th>É nato se</th></tr></thead><tbody>
      <tr><td><b>No Brasil</b></td><td><b>Sempre</b>, menos o filho de estrangeiro <b>a serviço do seu país</b></td></tr>
      <tr><td><b>Fora</b>, com pai ou mãe <b>a serviço do Brasil</b></td><td><b>Sempre</b></td></tr>
      <tr><td><b>Fora</b>, com pai ou mãe brasileiros</td><td>For <b>registrado</b> na repartição brasileira, <b>ou</b> vier morar aqui e <b>optar</b> depois dos 18</td></tr></tbody></table></div>
      <p><b>Dois critérios:</b></p>
      <ul><li><b><i>Jus soli</i>:</b> conta o <b>lugar</b> do nascimento. É a regra no Brasil.</li><li><b><i>Jus sanguinis</i>:</b> conta o <b>sangue</b> (os pais). Aqui, ele vem com uma condição a mais.</li></ul>
      <p><b>Pai ou mãe:</b> basta <b>um</b> deles ser brasileiro.</p>
      <p><b>A serviço do Brasil:</b> vale para qualquer serviço público, também de estado, município ou autarquia.</p>` },
    { t: '📝 Brasileiro naturalizado', ini: 'naturalizado é o estrangeiro que pediu para virar brasileiro.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Quem</th><th>Precisa de</th></tr></thead><tbody>
      <tr><td>Vem de país de <b>língua portuguesa</b></td><td><b>1 ano</b> sem interrupção e <b>idoneidade moral</b></td></tr>
      <tr><td><b>Qualquer</b> estrangeiro</td><td>Mais de <b>15 anos</b> sem interrupção e <b>sem condenação penal</b></td></tr>
      <tr><td><b>Outros</b> casos</td><td>O que a <b>lei</b> pedir</td></tr></tbody></table></div>
      <p><b>Sempre precisa pedir.</b> Ninguém vira brasileiro sem querer.</p>
      <p><b>Caso dos 15 anos (extraor&shy;dinária):</b> quem cumpre tudo tem <b>direito</b>. O governo não pode negar por escolha.</p>
      <p><b>Caso de língua portuguesa (ordinária):</b> a decisão é <b>discri&shy;cionária</b>: o governo avalia.</p>` },
    { t: '🇵🇹 Português equiparado', ini: 'o português tem um tratamento especial. Ele não precisa se naturalizar.', h: `
      <p><b>O português que mora aqui de forma permanente</b> recebe os direitos de um <b>brasileiro</b>.</p>
      <p><b>Duas condições:</b></p>
      <ul><li>morar no Brasil de forma <b>permanente</b>;</li><li>haver <b>reciprocidade</b>: Portugal deve fazer o mesmo com os brasileiros.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Equiparado</th><th>Naturalizado</th></tr></thead><tbody>
      <tr><td><b>Vira brasileiro?</b></td><td><b>Não</b></td><td><b>Sim</b></td></tr>
      <tr><td><b>Direitos</b></td><td>Os do natu&shy;ralizado</td><td>Os do natu&shy;ralizado</td></tr></tbody></table></div>
      <p><b>Cuidado:</b> ele <b>não</b> tem os direitos do brasileiro <b>nato</b>. Não pode, por exemplo, ser presidente da República.</p>` },
    { t: '⚖️ Nato × naturalizado', ini: 'os dois são brasileiros. As diferenças são poucas e só a Constituição pode criá-las.', h: `
      <p><b>A lei não pode criar diferença.</b> Só a <b>Constituição</b> pode.</p>
      <p><b>Cargos só de nato (MP3.COM):</b></p>
      <ul><li><b>M</b>inistro do STF;</li><li><b>P</b>residente e vice da República;</li><li><b>P</b>residente da Câmara;</li><li><b>P</b>residente do Senado;</li><li><b>C</b>arreira diplomática;</li><li><b>O</b>ficial das Forças Armadas;</li><li><b>M</b>inistro da Defesa.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Nato</th><th>Naturalizado</th></tr></thead><tbody>
      <tr><td><b>Extradição</b></td><td><b>Nunca</b></td><td>Crime comum <b>antes</b> da naturalização ou <b>tráfico</b></td></tr>
      <tr><td><b>Dono de jornal ou TV</b></td><td>Pode</td><td>Só depois de <b>10 anos</b></td></tr></tbody></table></div>
      <p><b>Pode ser deputado ou senador?</b> O naturalizado <b>pode</b>. Só não pode <b>presidir</b> a Casa.</p>` },
    { t: '❌ Perda da nacionalidade (regra nova)', ini: 'a regra mudou em 2023. Hoje, ter outra nacionalidade não faz perder a brasileira.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Só perde se</th><th>Quem</th></tr></thead><tbody>
      <tr><td><b>Sentença</b> cancelar a naturalização, por <b>fraude</b> no processo ou <b>atentado</b> contra a ordem constitucional e o Estado Democrático</td><td><b>Natu&shy;ralizado</b></td></tr>
      <tr><td>Fizer <b>pedido expresso</b> de perda</td><td>Nato ou natu&shy;ralizado</td></tr></tbody></table></div>
      <p><b>Limite do pedido:</b> não vale se a pessoa fosse ficar <b>sem nenhuma</b> nacionalidade (apátrida).</p>
      <p><b>Quem pediu para perder pode voltar</b> a ser brasileiro, nos termos da lei.</p>
      <p><b>Outra nacionalidade:</b> quem se naturaliza em outro país <b>continua brasileiro</b>. É a mudança da EC 131/2023.</p>
      <p><b>Símbolos nacionais:</b> <b>bandeira, hino, armas e selo</b>. Estados e municípios podem ter os seus.</p>` }
  ],
  bizus: ['Nasceu aqui: nato, salvo filho de estrangeiro a serviço do seu país.', 'Língua portuguesa, 1 ano; qualquer outro, 15.', 'Português equiparado não vira brasileiro.', 'MP3.COM: cargos só de nato.', 'Outra nacionalidade não tira a brasileira.'],
  jogos: [
    { id: 'zl-j1', tipo: 'liga', t: 'É brasileiro nato?', op: ['É', 'Não é'], itens: [
      { q: 'Nasceu aqui, de pais turistas', r: 0, e: 'Eles não estavam a serviço do seu país.' }, { q: 'Nasceu aqui, de pai e mãe diplomatas estrangeiros', r: 1, e: 'Eles estavam a serviço do seu país.' }] },
    { id: 'zl-j2', tipo: 'liga', t: 'Quanto tempo de residência?', op: ['1 ano', '15 anos'], itens: [
      { q: 'Estrangeiro de qualquer país', r: 1, e: 'E sem condenação penal.' }, { q: 'Angolano', r: 0, e: 'Angola fala português.' }] },
    { id: 'zl-j3', tipo: 'liga', t: 'O português equiparado pode?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Ser presidente da República', r: 1, e: 'O cargo é só de nato.' }, { q: 'Ter direitos de brasileiro', r: 0, e: 'Se houver reciprocidade.' }] },
    { id: 'zl-j4', tipo: 'liga', t: 'O cargo é só de nato?', op: ['Só de nato', 'Não'], itens: [
      { q: 'Senador', r: 1, e: 'Só a presidência do Senado é.' }, { q: 'Diplomata', r: 0, e: 'É a carreira diplomática.' }] },
    { id: 'zl-j5', tipo: 'liga', t: 'Perde a nacionalidade?', op: ['Perde', 'Não perde'], itens: [
      { q: 'Virou também cidadão italiano', r: 1, e: 'A regra mudou em 2023.' }, { q: 'Fraudou a naturalização, com sentença', r: 0, e: 'A naturalização é cancelada.' }] }
  ],
  fonte: {
    n1: { r: 'CF, art. 12, I', u: C, t: 'Artigo 12. São brasileiros: I - <b>natos</b>: a) os nascidos na República Federativa do Brasil, ainda que de pais estrangeiros, desde que estes <b>não estejam a serviço de seu país</b>; b) os nascidos no estrangeiro, de pai brasileiro ou mãe brasileira, desde que qualquer deles esteja <b>a serviço da República Federativa do Brasil</b>; c) os nascidos no estrangeiro de pai brasileiro ou de mãe brasileira, desde que sejam <b>registrados</b> em repartição brasileira competente <b>ou</b> venham a residir na República Federativa do Brasil e <b>optem</b>, em qualquer tempo, depois de atingida a <b>maioridade</b>, pela nacionalidade brasileira;' },
    n2: { r: 'CF, art. 12, II', u: C, t: 'II - <b>naturalizados</b>: a) os que, na forma da lei, adquiram a nacionalidade brasileira, exigidas aos originários de países de <b>língua portuguesa</b> apenas residência por <b>um ano ininterrupto</b> e <b>idoneidade moral</b>; b) os estrangeiros de <b>qualquer nacionalidade</b>, residentes na República Federativa do Brasil há mais de <b>quinze anos ininterruptos</b> e <b>sem condenação penal</b>, desde que <b>requeiram</b> a nacionalidade brasileira.' },
    n3: { r: 'CF, art. 12, § 1º', u: C, t: '§ 1º Aos <b>portugueses</b> com <b>residência permanente</b> no País, se houver <b>reciprocidade</b> em favor de brasileiros, serão atribuídos os direitos inerentes ao brasileiro, salvo os casos previstos nesta Constituição.' },
    n4: { r: 'CF, art. 12, §§ 2º e 3º', u: C, t: '§ 2º A <b>lei não poderá</b> estabelecer distinção entre brasileiros natos e naturalizados, salvo nos casos previstos nesta Constituição. § 3º São <b>privativos de brasileiro nato</b> os cargos: I - de Presidente e Vice-Presidente da República; II - de Presidente da Câmara dos Deputados; III - de Presidente do Senado Federal; IV - de Ministro do Supremo Tribunal Federal; V - da carreira diplomática; VI - de oficial das Forças Armadas. VII - de Ministro de Estado da Defesa.' },
    n5: { r: 'CF, art. 12, §§ 4º e 5º (com a EC 131/2023)', u: C, t: '§ 4º - Será declarada a perda da nacionalidade do brasileiro que: I - tiver cancelada sua naturalização, por <b>sentença judicial</b>, em virtude de <b>fraude</b> relacionada ao processo de naturalização ou de <b>atentado contra a ordem constitucional e o Estado Democrático</b>; II - fizer <b>pedido expresso</b> de perda da nacionalidade brasileira perante autoridade brasileira competente, ressalvadas situações que acarretem <b>apatridia</b>. § 5º A renúncia da nacionalidade, nos termos do inciso II do § 4º deste artigo, <b>não impede</b> o interessado de <b>readquirir</b> sua nacionalidade brasileira originária, nos termos da lei.' },
    n51: { r: 'CF, art. 5º, LI', u: C, t: 'LI - nenhum brasileiro será extraditado, <b>salvo o naturalizado</b>, em caso de <b>crime comum, praticado antes da naturalização</b>, ou de comprovado envolvimento em <b>tráfico ilícito de entorpecentes</b> e drogas afins, na forma da lei;' },
    n13: { r: 'CF, art. 13, § 1º', u: C, t: '§ 1º São símbolos da República Federativa do Brasil a <b>bandeira, o hino, as armas e o selo</b> nacionais.' }
  },
  lei: [['n1'], ['n2'], ['n3'], ['n4', 'n51'], ['n5', 'n13']],
  subs: [['nat', 'Brasileiro nato'], ['ntz', 'Naturalizado'], ['por', 'Português equiparado'], ['dif', 'Nato × naturalizado'], ['per', 'Perda da nacionalidade']],
  tec: [],
  cards: [
    { id: 'zl-c1', f: 'Quem nasce no Brasil é nato?', v: '<b>Sim</b>, salvo filho de estrangeiro <b>a serviço do seu país</b>' },
    { id: 'zl-c2', f: 'Nasceu fora, com pai a serviço do Brasil?', v: 'É <b>nato</b>' },
    { id: 'zl-c3', f: 'Nasceu fora, de mãe brasileira: como ser nato?', v: '• <b>Registro</b> na repartição brasileira<br>• <b>Ou</b> morar aqui e optar após os 18' },
    { id: 'zl-c4', f: '<i>Jus soli</i> × <i>jus sanguinis</i>?', v: '• Soli: <b>lugar</b><br>• Sanguinis: <b>pais</b>' },
    { id: 'zl-c5', f: 'Naturalização: língua portuguesa?', v: '<b>1 ano</b> e idoneidade moral' },
    { id: 'zl-c6', f: 'Naturalização: qualquer estrangeiro?', v: '<b>15 anos</b>, sem condenação penal<br>Com pedido' },
    { id: 'zl-c7', f: 'Português equiparado: condições?', v: '• Residência <b>permanente</b><br>• <b>Reciprocidade</b>' },
    { id: 'zl-c8', f: 'Português equiparado vira brasileiro?', v: '<b>Não</b>' },
    { id: 'zl-c9', f: 'Quais cargos são só de nato?', v: 'MP3.COM<br>Ministro do STF, presidentes, carreira diplomática, oficial militar, ministro da Defesa' },
    { id: 'zl-c10', f: 'A lei pode diferenciar nato e naturalizado?', v: '<b>Não</b><br>Só a Constituição' },
    { id: 'zl-c11', f: 'Naturalizado pode ser extraditado?', v: '• Crime comum <b>antes</b><br>• <b>Tráfico</b>' },
    { id: 'zl-c12', f: 'Outra nacionalidade tira a brasileira?', v: '<b>Não</b>, desde a EC 131/2023' },
    { id: 'zl-c13', f: 'Quando se perde a nacionalidade?', v: '• <b>Sentença</b>: fraude ou atentado<br>• <b>Pedido expresso</b>' },
    { id: 'zl-c14', f: 'O pedido de perda vale sempre?', v: '<b>Não</b><br>Se deixar a pessoa <b>apátrida</b>, não vale' },
    { id: 'zl-c15', f: 'Quais são os símbolos nacionais?', v: 'Bandeira, hino, armas e selo' }
  ],
  questoes: [
    { id: 'zl-ce01', b: 'Cebraspe', tipo: 'CE', s: 'nat', d: 3, k: 'zl-c1', l: ['n1'], q: 'É brasileiro nato o filho de turistas estrangeiros que nasce no Brasil.', gab: 'C', com: 'Os pais <b>não</b> estavam a serviço do seu país.' },
    { id: 'zl-ce02', b: 'Cebraspe', tipo: 'CE', s: 'nat', d: 3, k: 'zl-c3', l: ['n1'], pg: 'r', q: 'O filho de mãe brasileira nascido no exterior e registrado no consulado brasileiro só será nato se vier morar no Brasil.', gab: 'E', x: ['só será nato se vier morar no Brasil', 'é nato, mesmo sem morar no Brasil'], com: '<b>O correto seria:</b> o registro <b>ou</b> a residência com opção: basta um dos caminhos.' },
    { id: 'zl-ce03', b: 'Cebraspe', tipo: 'CE', s: 'ntz', d: 3, k: 'zl-c5', l: ['n2'], pg: 't', q: 'O originário de país de língua portuguesa pode se naturalizar com residência ininterrupta de quinze anos e idoneidade moral.', gab: 'E', x: ['quinze anos', 'um ano'], com: '<b>O correto seria:</b> o prazo maior vale para os estrangeiros de <b>qualquer</b> nacionalidade.' },
    { id: 'zl-ce04', b: 'Cebraspe', tipo: 'CE', s: 'por', d: 3, k: 'zl-c8', l: ['n3'], q: 'O português equiparado tem direitos de brasileiro sem deixar de ser português.', gab: 'C', com: 'Ele <b>não</b> se naturaliza.' },
    { id: 'zl-ce05', b: 'Cebraspe', tipo: 'CE', s: 'dif', d: 3, k: 'zl-c9', l: ['n4'], pg: 'x', q: 'O cargo de senador é privativo de brasileiro nato.', gab: 'E', x: ['senador', 'presidente do Senado Federal'], com: '<b>O correto seria:</b> o naturalizado pode ser senador, mas não <b>presidir</b> a Casa.' },
    { id: 'zl-ce06', b: 'Cebraspe', tipo: 'CE', s: 'dif', d: 3, k: 'zl-c10', l: ['n4'], q: 'A lei não pode criar diferença entre brasileiro nato e naturalizado.', gab: 'C', com: 'Só a própria <b>Constituição</b> pode.' },
    { id: 'zl-ce07', b: 'Cebraspe', tipo: 'CE', s: 'per', d: 3, k: 'zl-c13', l: ['n5'], q: 'O cancelamento da naturalização por fraude no processo depende de sentença judicial.', gab: 'C', com: 'Ato só do <b>governo</b> não basta.' },
    { id: 'zl-ce08', b: 'Cebraspe', tipo: 'CE', s: 'per', d: 3, k: 'zl-c12', l: ['n5'], pg: 'i', q: 'O brasileiro que adquire outra nacionalidade por vontade própria perde a nacionalidade brasileira.', gab: 'E', x: ['perde', 'não perde'], com: '<b>O correto seria:</b> a regra antiga acabou com a <b>EC 131/2023</b>.' },
    { id: 'zl-ce09', b: 'Cebraspe', tipo: 'CE', s: 'per', d: 2, k: 'zl-c14', l: ['n5'], pg: 'x', q: 'O pedido expresso de perda da nacionalidade brasileira é aceito mesmo que a pessoa se torne apátrida.', gab: 'E', x: ['mesmo que a pessoa se torne apátrida', 'desde que a pessoa não se torne apátrida'], com: '<b>O correto seria:</b> a Constituição evita que alguém fique <b>sem nacionalidade</b>.' },
    { id: 'zl-fgv01', b: 'FGV', tipo: 'ME', s: 'nat', d: 3, k: 'zl-c1', l: ['n1'], pg: '-cccc', q: 'A embaixadora da França no Brasil, casada com um francês, teve um filho em Brasília enquanto estava no cargo. O bebê:',
      alt: ['não é brasileiro nato, pois a mãe estava a serviço do seu país;', 'é brasileiro naturalizado;', 'será nato se morar aqui por um ano;', 'é brasileiro nato, por nascer no Brasil;', 'é nato, pois a embaixada é território francês.'], gab: 0, com: 'Falta a ele o critério do lugar por causa da <b>exceção</b>.', ex: ['', 'A naturalização depende de pedido.', 'Esse prazo é de naturalização.', 'A exceção se aplica ao caso.', 'O argumento é falso e não gera a nacionalidade.'] },
    { id: 'zl-fgv02', b: 'FGV', tipo: 'ME', s: 'nat', d: 3, k: 'zl-c2', l: ['n1'], pg: 'ccc-c', q: 'Uma servidora de uma autarquia brasileira foi enviada ao Japão a trabalho e lá teve uma filha com um japonês. A menina:',
      alt: ['não é brasileira, pois o pai é japonês;', 'só será nata se for registrada no consulado;', 'só será nata se optar depois dos 18 anos;', 'é brasileira nata, desde o nascimento;', 'é naturalizada.'], gab: 3, com: 'Basta <b>um</b> dos pais a serviço do Brasil.', ex: ['Basta um dos pais.', 'Essa condição é para quem não está a serviço do Brasil.', 'Essa condição é para quem não está a serviço do Brasil.', '', 'Ela tem a nacionalidade de origem.'] },
    { id: 'zl-fgv03', b: 'FGV', tipo: 'ME', s: 'ntz', d: 3, k: 'zl-c6', l: ['n2'], pg: 'c-ccc', q: 'Um sírio mora no Brasil há 17 anos sem interrupção, nunca foi condenado e pediu a naturalização. Ele:',
      alt: ['deve esperar 30 anos;', 'cumpre os requisitos e tem direito à naturalização;', 'só pode se naturalizar se casar com brasileira;', 'não pode, por não falar português como língua de origem;', 'já é brasileiro, mesmo sem ter pedido.'], gab: 1, com: 'É a naturalização <b>extraordinária</b>.', ex: ['Esse prazo era o da redação antiga.', '', 'O casamento não é exigido.', 'Esse caso vale para qualquer nacionalidade.', 'O pedido é obrigatório.'] },
    { id: 'zl-fgv04', b: 'FGV', tipo: 'ME', s: 'dif', d: 3, k: 'zl-c11', l: ['n51'], pg: 'cccc-', q: 'Um brasileiro naturalizado em 2015 cometeu um roubo em outro país em 2020. Esse país pediu a extradição. O pedido:',
      alt: ['deve ser aceito, pois ele é naturalizado;', 'deve ser aceito, se ele perder o emprego;', 'deve ser aceito, pois o crime é grave;', 'deve ser negado, pois nenhum brasileiro é extraditado;', 'deve ser negado, pois o crime comum foi depois da naturalização.'], gab: 4, com: 'Para crime comum, ele precisa ser <b>anterior</b> à naturalização.', ex: ['A condição não basta sozinha.', 'Isso não é critério.', 'A gravidade não é o critério.', 'O naturalizado pode ser, em dois casos.', ''] },
    { id: 'zl-fgv05', b: 'FGV', tipo: 'ME', s: 'per', d: 3, k: 'zl-c12', l: ['n5'], pg: 'cc-cc', q: 'Uma brasileira nata se naturalizou canadense em 2025, por vontade própria, para trabalhar. Ela nada pediu ao governo brasileiro. A nacionalidade brasileira dela:',
      alt: ['foi perdida na hora;', 'foi suspensa;', 'continua, pois ela não pediu a perda;', 'só continua se ela voltar ao Brasil;', 'será perdida depois de um ano.'], gab: 2, com: 'Só há perda com <b>pedido expresso</b> ou, para o naturalizado, sentença.', ex: ['A regra que previa isso foi alterada em 2023.', 'A Constituição não prevê suspensão.', '', 'O retorno não é exigido.', 'Não existe esse prazo.'] },
    { id: 'zl-fgv06', b: 'FGV', tipo: 'ME', s: 'por', d: 3, k: 'zl-c7', l: ['n3'], pg: '-cccc', q: 'Um português mora no Brasil de forma permanente e quer ter os direitos de um brasileiro sem se naturalizar. Além da residência, é preciso que:',
      alt: ['Portugal trate do mesmo modo os brasileiros;', 'ele desista da nacionalidade portuguesa;', 'ele tenha filho brasileiro;', 'ele more aqui há 15 anos;', 'o Congresso aprove o seu nome.'], gab: 0, com: 'O tratamento deve ser <b>recíproco</b>.', ex: ['', 'Ele continua português.', 'A Constituição não exige isso.', 'Esse prazo é da naturalização.', 'A Constituição não exige isso.'] },
    { id: 'zl-fgv07', b: 'FGV', tipo: 'ME', s: 'dif', d: 3, k: 'zl-c9', l: ['n4'], pg: 'ccc-c', q: 'Um brasileiro naturalizado quer seguir carreira pública. Entre as opções, a única vedada a ele é:',
      alt: ['o cargo de juiz federal;', 'o cargo de deputado federal;', 'o cargo de ministro da Fazenda;', 'a carreira diplomática;', 'o cargo de governador.'], gab: 3, com: 'A lista está no <b>art. 12, § 3º</b>.', ex: ['Ele não está na lista.', 'Só a presidência da Câmara é vedada.', 'Só o ministro da Defesa precisa ser nato.', '', 'Ele não está na lista.'] },
    { id: 'zl-fcc01', b: 'FCC', tipo: 'ME', s: 'dif', d: 2, k: 'zl-c9', l: ['n4'], pg: 'c-ccc', q: 'É privativo de brasileiro nato o cargo de',
      alt: ['ministro da Justiça.', 'ministro da Defesa.', 'prefeito.', 'ministro do STJ.', 'procurador-geral da República.'], gab: 1, com: 'A lista é <b>fechada</b>.', ex: ['Ele não está na lista.', '', 'Ele não está na lista.', 'Só o do STF está na lista.', 'Ele não está na lista.'] },
    { id: 'zl-fcc02', b: 'FCC', tipo: 'ME', s: 'ntz', d: 2, k: 'zl-c6', l: ['n2'], pg: 'ccc-c', q: 'Os estrangeiros de qualquer nacionalidade podem requerer a naturalização se residirem no Brasil, sem interrupção e sem condenação penal, há mais de',
      alt: ['1 ano.', '5 anos.', '10 anos.', '15 anos.', '20 anos.'], gab: 3, com: 'O prazo antigo era de <b>30 anos</b>.', ex: ['Esse prazo é dos países de língua portuguesa.', 'A Constituição não traz esse prazo.', 'A Constituição não traz esse prazo aqui.', '', 'A Constituição não traz esse prazo.'] },
    { id: 'zl-fcc03', b: 'FCC', tipo: 'ME', s: 'nat', d: 2, k: 'zl-c4', pg: 'cccc-', q: 'O critério que dá a nacionalidade pelo lugar do nascimento é chamado de',
      alt: ['apatridia.', '<i>jus sanguinis</i>.', 'naturalização.', 'reciprocidade.', '<i>jus soli</i>.'], gab: 4, com: 'É a <b>regra</b> no Brasil.', ex: ['Ela é a falta de nacionalidade.', 'Ele usa a nacionalidade dos pais.', 'Ela depende de pedido.', 'Ela trata dos portugueses.', ''] },
    { id: 'zl-fcc04', b: 'FCC', tipo: 'ME', s: 'per', d: 2, k: 'zl-c15', l: ['n13'], pg: 'cc-cc', q: 'São símbolos da República Federativa do Brasil',
      alt: ['a bandeira e a moeda.', 'o hino e o mapa.', 'a bandeira, o hino, as armas e o selo.', 'a língua e a bandeira.', 'o brasão de cada estado.'], gab: 2, com: 'Estados e municípios podem ter os <b>seus</b>.', ex: ['A moeda não está na lista.', 'O mapa não está na lista.', '', 'A língua é o idioma oficial, e não símbolo.', 'Ele é símbolo do estado.'] },
    { id: 'zl-fcc05', b: 'FCC', tipo: 'ME', s: 'dif', d: 3, k: 'zl-c11', l: ['n51'], pg: '-cccc', q: 'O brasileiro nato, segundo a Constituição,',
      alt: ['não pode ser extraditado.', 'pode ser extraditado por crime cometido no exterior.', 'pode ser extraditado, se houver tratado.', 'pode ser extraditado por tráfico.', 'só não é extraditado se morar no Brasil.'], gab: 0, com: 'A proteção é <b>total</b>.', ex: ['', 'A proteção alcança esse caso.', 'O tratado não afasta a proteção.', 'Essa hipótese é do naturalizado.', 'A residência não é exigida.'] },
    { id: 'zl-fcc06', b: 'FCC', tipo: 'ME', s: 'per', d: 3, k: 'zl-c13', l: ['n5'], pg: 'ccc-c', q: 'Será declarada a perda da nacionalidade do naturalizado que tiver a naturalização cancelada por sentença em virtude de',
      alt: ['atraso no pagamento de imposto.', 'mudança para outro país.', 'falta de voto em três eleições.', 'fraude no processo de naturalização.', 'casamento com estrangeiro.'], gab: 3, com: 'A redação é a da <b>EC 131/2023</b>.', ex: ['A Constituição não prevê isso.', 'A Constituição não prevê isso.', 'Isso não gera a perda.', '', 'A Constituição não prevê isso.'] },
    { id: 'zl-fcc07', b: 'FCC', tipo: 'ME', s: 'por', d: 3, k: 'zl-c7', l: ['n3'], pg: 'c-ccc', q: 'Aos portugueses com residência permanente no Brasil, havendo reciprocidade, são atribuídos os direitos do',
      alt: ['brasileiro nato, sem exceção.', 'brasileiro, salvo os casos previstos na Constituição.', 'turista.', 'refugiado.', 'diplomata.'], gab: 1, com: 'Há exceções na própria <b>Constituição</b>.', ex: ['Os cargos privativos de nato são vedados.', '', 'O tratamento é mais amplo.', 'O tratamento é outro.', 'O tratamento é outro.'] },
    { id: 'zl-fcc08', b: 'FCC', tipo: 'ME', s: 'nat', d: 1, k: 'zl-c3', l: ['n1'], pg: 'cccc-', q: 'O nascido no exterior, filho de pai brasileiro que não está a serviço do Brasil, será nato se',
      alt: ['falar português.', 'o pai voltar a trabalhar no Brasil.', 'a mãe também for brasileira.', 'morar aqui por 15 anos.', 'for registrado em repartição brasileira competente.'], gab: 4, com: 'Há outro caminho: <b>morar</b> no Brasil e <b>optar</b>.', ex: ['A língua não é exigida.', 'O trabalho do pai não é exigido.', 'Basta um dos pais.', 'Esse prazo é da naturalização.', ''] }
  ]
});
})();
