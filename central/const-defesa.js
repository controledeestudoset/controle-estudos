/* Central de Estudos — Direito Constitucional › Defesa do Estado. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';
centralAdd({
  id: 'const-defesa', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, arts. 136 a 144-B, já com a EC 142, de dezembro de 2026, conferidos no Planalto; explicações em resumo nosso, conferidas em material de estudo; casos e questões próprios',
  resumo: [
    { t: '🟡 Estado de defesa', ini: 'é a medida mais leve para uma crise grave em um lugar certo.', h: `
      <p><b>Quando:</b> a ordem pública ou a paz social está <b>ameaçada</b> por crise institucional ou <b>atingida</b> por grande <b>calamidade</b> natural.</p>
      <p><b>Onde:</b> em <b>locais restritos</b> e determinados.</p>
      <p><b>O caminho:</b></p>
      <ol><li>o presidente <b>ouve</b> os dois conselhos: da República e de Defesa Nacional;</li><li>ele <b>decreta</b>;</li><li>em <b>24 horas</b>, envia ao Congresso;</li><li>o Congresso decide em <b>10 dias</b>, por <b>maioria absoluta</b>.</li></ol>
      <p><b>Prazo:</b> até <b>30 dias</b>, com <b>uma</b> prorrogação de até 30.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tema</th><th>Regra</th></tr></thead><tbody>
      <tr><td><b>Pode restringir</b></td><td>Reunião, sigilo de corres&shy;pondência e de telefone</td></tr>
      <tr><td><b>Prisão</b></td><td>Até <b>10 dias</b>, salvo ordem do juiz</td></tr>
      <tr><td><b>Preso isolado</b></td><td><b>Proibido</b></td></tr></tbody></table></div>` },
    { t: '🔴 Estado de sítio', ini: 'é a medida mais forte. Por isso, o presidente precisa pedir antes.', h: `
      <p><b>A grande diferença:</b> no estado de <b>defesa</b>, o presidente decreta e o Congresso avalia <b>depois</b>. No de <b>sítio</b>, o Congresso autoriza <b>antes</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Motivo</th><th>Prazo</th></tr></thead><tbody>
      <tr><td><b>Comoção</b> grave de repercussão nacional</td><td rowspan="2">Até <b>30 dias</b>, prorro&shy;gável por até 30 de <b>cada vez</b></td></tr>
      <tr><td>Estado de defesa que <b>não funcionou</b></td></tr>
      <tr><td><b>Guerra</b> ou ataque armado estrangeiro</td><td><b>Enquanto durar</b></td></tr></tbody></table></div>
      <p><b>O Congresso</b> autoriza por <b>maioria absoluta</b> e fica <b>funcionando</b> até o fim.</p>
      <p><b>Nos dois primeiros motivos, só cabem estas medidas:</b> ficar em certo local, detenção em prédio que não seja de presos comuns, restrição à imprensa e às comunicações, suspensão de reunião, <b>busca em casa</b>, intervenção em empresa de serviço público e requisição de bens.</p>
      <p><b>Fala de parlamentar</b> na Casa pode ser divulgada, se a <b>Mesa</b> liberar.</p>` },
    { t: '👁️ Controle das medidas', ini: 'poder especial exige fiscalização especial.', h: `
      <p><b>Durante:</b> a Mesa do Congresso cria uma comissão de <b>5 membros</b> para acompanhar.</p>
      <p><b>Depois:</b></p>
      <ul><li>os efeitos <b>acabam</b>;</li><li>quem cometeu abuso <b>responde</b>;</li><li>o presidente <b>presta contas</b> ao Congresso, com o nome de quem foi atingido.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Defesa</th><th>Sítio</th></tr></thead><tbody>
      <tr><td><b>Congresso</b></td><td>Avalia <b>depois</b></td><td>Autoriza <b>antes</b></td></tr>
      <tr><td><b>Alcance</b></td><td>Local <b>restrito</b></td><td>Pode ser <b>nacional</b></td></tr>
      <tr><td><b>Entrar em casa</b></td><td><b>Não</b> previsto</td><td>Previsto</td></tr></tbody></table></div>
      <p><b>Nos dois casos,</b> a Constituição <b>não</b> pode ser emendada.</p>` },
    { t: '🎖️ Forças Armadas', ini: 'são três: Marinha, Exército e Aeronáutica.', h: `
      <p><b>Base:</b> <b>hierarquia</b> e <b>disciplina</b>. O chefe máximo é o <b>presidente da República</b>.</p>
      <p><b>Para que servem:</b> defender a <b>Pátria</b> e garantir os Poderes. A pedido de um deles, garantem também a <b>lei e a ordem</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>O militar</th><th>Pode?</th></tr></thead><tbody>
      <tr><td>Fazer <b>greve</b></td><td><b>Não</b></td></tr>
      <tr><td>Entrar em <b>sindicato</b></td><td><b>Não</b></td></tr>
      <tr><td>Filiar-se a <b>partido</b>, na ativa</td><td><b>Não</b></td></tr></tbody></table></div>
      <p><b>Punição disciplinar militar:</b> não cabe <i>habeas corpus</i> para discutir se foi <b>justa</b>.</p>
      <p><b>Serviço militar</b> é obrigatório. Em tempo de <b>paz</b>:</p>
      <ul><li><b>mulheres</b> e <b>religiosos</b> (eclesiásticos) são isentos;</li><li>quem alega <b>crença</b> ou convicção recebe serviço <b>alternativo</b>.</li></ul>` },
    { t: '🚓 Segurança pública', ini: 'cada polícia tem a sua tarefa. A EC 142, de dezembro de 2026, mudou várias regras.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Órgão</th><th>Tarefa</th></tr></thead><tbody>
      <tr><td><b>Federal</b></td><td>Investiga crimes contra a <b>União</b>, crime organizado e milícias entre estados; cuida de <b>fronteiras</b></td></tr>
      <tr><td><b>Rodoviária Federal</b></td><td>Patrulha rodovias, <b>ferrovias</b> e <b>hidrovias</b> federais</td></tr>
      <tr><td><b>Civil</b></td><td><b>Investiga</b> os demais crimes, menos os militares</td></tr>
      <tr><td><b>Militar</b></td><td><b>Patrulha</b> as ruas</td></tr>
      <tr><td><b>Penal</b></td><td>Cuida dos <b>presídios</b></td></tr>
      <tr><td><b>Municipal</b></td><td>Patrulha e faz trabalho <b>comunitário</b></td></tr></tbody></table></div>
      <p><b>Bombeiros militares</b> cuidam da <b>defesa civil</b>.</p>
      <p><b>O que mudou:</b></p>
      <ul><li>a polícia <b>ferroviária</b> federal saiu da lista;</li><li>entrou a <b>polícia municipal</b>, de natureza <b>civil</b>;</li><li>o <b>SUSP</b>, sistema único que integra os órgãos, foi para a Constituição;</li><li><b>corregedorias</b> e <b>ouvidorias</b> têm autonomia.</li></ul>
      <p><b>Guarda × polícia municipal:</b> a guarda protege <b>bens e serviços</b> da cidade. A cidade não pode ter os dois órgãos com tarefas <b>repetidas</b>.</p>` }
  ],
  bizus: ['Defesa: decreta e depois mostra.', 'Sítio: pede antes.', 'Comissão de cinco acompanha os dois.', 'Militar: sem greve, sem sindicato, sem partido.', 'Civil investiga; militar patrulha.'],
  jogos: [
    { id: 'zv-j1', tipo: 'liga', t: 'No estado de defesa, pode?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Deixar o preso sem contato com ninguém', r: 1, e: 'O isolamento é proibido.' }, { q: 'Restringir reuniões', r: 0, e: 'É uma das medidas.' }] },
    { id: 'zv-j2', tipo: 'liga', t: 'Defesa ou sítio?', op: ['Defesa', 'Sítio'], itens: [
      { q: 'O país entra em guerra', r: 1, e: 'É motivo de sítio.' }, { q: 'Enchente gigante em uma região', r: 0, e: 'É calamidade em local certo.' }] },
    { id: 'zv-j3', tipo: 'liga', t: 'Quando o Congresso age?', op: ['Antes', 'Depois'], itens: [
      { q: 'Estado de defesa', r: 1, e: 'Recebe o decreto em 24 horas.' }, { q: 'Estado de sítio', r: 0, e: 'Precisa autorizar.' }] },
    { id: 'zv-j4', tipo: 'liga', t: 'O militar da ativa pode?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Fazer greve por salário', r: 1, e: 'A greve é proibida.' }, { q: 'Tirar férias', r: 0, e: 'O direito se aplica a ele.' }] },
    { id: 'zv-j5', tipo: 'liga', t: 'Qual polícia?', op: ['Civil', 'Militar', 'Penal'], itens: [
      { q: 'Investigar um roubo a uma loja', r: 0, e: 'Ela apura as infrações.' }, { q: 'Fazer a segurança de um presídio', r: 2, e: 'É a sua missão.' }, { q: 'Patrulhar um bairro', r: 1, e: 'É a polícia ostensiva.' }] }
  ],
  fonte: {
    d136: { r: 'CF, art. 136, caput e §§ 1º, I, e 2º', u: C, t: 'Artigo 136. O Presidente da República pode, <b>ouvidos</b> o Conselho da República e o Conselho de Defesa Nacional, <b>decretar</b> estado de defesa para preservar ou prontamente restabelecer, em <b>locais restritos e determinados</b>, a ordem pública ou a paz social ameaçadas por grave e iminente instabilidade institucional ou atingidas por <b>calamidades de grandes proporções</b> na natureza. § 1º […] I - restrições aos direitos de: a) <b>reunião</b>, ainda que exercida no seio das associações; b) sigilo de <b>correspondência</b>; c) sigilo de comunicação telegráfica e <b>telefônica</b>; […] § 2º O tempo de duração do estado de defesa não será superior a <b>trinta dias</b>, podendo ser prorrogado <b>uma vez</b>, por igual período […].' },
    d136b: { r: 'CF, art. 136, §§ 3º, III e IV, 4º, 6º e 7º', u: C, t: '§ 3º […] III - a prisão ou detenção de qualquer pessoa não poderá ser superior a <b>dez dias</b>, salvo quando autorizada pelo Poder Judiciário; IV - é <b>vedada a incomunicabilidade</b> do preso. § 4º Decretado o estado de defesa ou sua prorrogação, o Presidente da República, dentro de <b>vinte e quatro horas</b>, submeterá o ato […] ao Congresso Nacional, que decidirá por <b>maioria absoluta</b>. […] § 6º O Congresso Nacional apreciará o decreto dentro de <b>dez dias</b> […]. § 7º Rejeitado o decreto, <b>cessa imediatamente</b> o estado de defesa.' },
    d137: { r: 'CF, arts. 137 e 138, §§ 1º e 3º', u: C, t: 'Artigo 137. O Presidente da República pode, ouvidos o Conselho da República e o Conselho de Defesa Nacional, <b>solicitar ao Congresso Nacional autorização</b> para decretar o estado de sítio nos casos de: I - <b>comoção grave</b> de repercussão nacional ou ocorrência de fatos que comprovem a <b>ineficácia</b> de medida tomada durante o estado de defesa; II - declaração de estado de <b>guerra</b> ou resposta a agressão armada estrangeira. […] Artigo 138, § 1º - O estado de sítio, no caso do art. 137, I, não poderá ser decretado por mais de <b>trinta dias</b>, nem prorrogado, <b>de cada vez</b>, por prazo superior; no do inciso II, poderá ser decretado por <b>todo o tempo que perdurar a guerra</b> ou a agressão armada estrangeira. […] § 3º - O Congresso Nacional <b>permanecerá em funcionamento</b> até o término das medidas coercitivas.' },
    d139: { r: 'CF, art. 139', u: C, t: 'Artigo 139. Na vigência do estado de sítio decretado com fundamento no art. 137, I, <b>só poderão</b> ser tomadas contra as pessoas as seguintes medidas: I - obrigação de permanência em localidade determinada; II - detenção em edifício <b>não destinado a acusados ou condenados por crimes comuns</b>; III - restrições relativas à inviolabilidade da correspondência, ao sigilo das comunicações, à prestação de informações e à liberdade de <b>imprensa</b>, radiodifusão e televisão, na forma da lei; IV - suspensão da liberdade de <b>reunião</b>; V - <b>busca e apreensão em domicílio</b>; VI - intervenção nas empresas de serviços públicos; VII - <b>requisição de bens</b>. Parágrafo único. Não se inclui nas restrições do inciso III a difusão de pronunciamentos de parlamentares efetuados em suas Casas Legislativas, desde que liberada pela respectiva Mesa.' },
    d140: { r: 'CF, arts. 140, 141 e 60, § 1º', u: C, t: 'Artigo 140. A Mesa do Congresso Nacional, ouvidos os líderes partidários, designará Comissão composta de <b>cinco</b> de seus membros para acompanhar e fiscalizar a execução das medidas […]. Artigo 141. Cessado o estado de defesa ou o estado de sítio, cessarão também seus efeitos, <b>sem prejuízo da responsabilidade pelos ilícitos</b> cometidos por seus executores ou agentes. […] Artigo 60, § 1º A Constituição <b>não poderá ser emendada</b> na vigência de intervenção federal, de estado de defesa ou de estado de sítio.' },
    d142: { r: 'CF, art. 142, caput e §§ 2º e 3º, IV e V', u: C, t: 'Artigo 142. As Forças Armadas, constituídas pela Marinha, pelo Exército e pela Aeronáutica, são instituições nacionais permanentes e regulares, organizadas com base na <b>hierarquia e na disciplina</b>, sob a autoridade suprema do <b>Presidente da República</b>, e destinam-se à defesa da Pátria, à garantia dos poderes constitucionais e, por iniciativa de qualquer destes, da lei e da ordem. […] § 2º <b>Não caberá habeas corpus</b> em relação a punições disciplinares militares. […] IV - ao militar são proibidas a <b>sindicalização e a greve</b>; V - o militar, enquanto em serviço ativo, não pode estar filiado a <b>partidos políticos</b>;' },
    d143: { r: 'CF, art. 143, caput e §§ 1º e 2º', u: C, t: 'Artigo 143. O serviço militar é <b>obrigatório</b> nos termos da lei. § 1º Às Forças Armadas compete, na forma da lei, atribuir <b>serviço alternativo</b> aos que, em tempo de paz, após alistados, alegarem imperativo de consciência […]. § 2º As <b>mulheres e os eclesiásticos</b> ficam isentos do serviço militar obrigatório em <b>tempo de paz</b>, sujeitos, porém, a outros encargos que a lei lhes atribuir.' },
    d144: { r: 'CF, art. 144, caput, §§ 1º, I, 2º, 4º, 5º e 5º-A', u: C, t: 'I - polícia federal; II - polícia rodoviária federal; III - (revogado); IV - polícias civis; V - polícias militares e corpos de bombeiros militares; VI - polícias penais federal, estaduais e distrital; VII - <b>polícias municipais</b>. § 1º […] b) cuja prática tenha repercussão interestadual ou internacional […], como aquelas cometidas por <b>organizações criminosas e milícias privadas</b> […]. § 2º A polícia rodoviária federal […] destina-se […] a exercer o policiamento ostensivo das <b>rodovias, ferrovias e hidrovias federais</b> […]. § 4º Às <b>polícias civis</b> […] incumbem […] a apuração de infrações penais, <b>exceto as militares</b>. § 5º Às <b>polícias militares</b> cabem a polícia <b>ostensiva</b> e a preservação da ordem pública; aos corpos de bombeiros militares […] a execução de atividades de defesa civil. § 5º-A. Às <b>polícias penais</b> […] cabem a custódia, a ordem e disciplina e a segurança dos <b>estabelecimentos penais</b> […]' },
    d144b: { r: 'CF, arts. 144, §§ 8º, 8º-A, caput e III, 13 e 14, e 144-A, caput', u: C, t: '§ 8º Os Municípios poderão constituir <b>guardas municipais</b> destinadas à proteção de seus <b>bens, serviços e instalações</b> […]. § 8º-A. Os Municípios poderão constituir <b>polícias municipais</b>, de natureza <b>civil</b>, organizadas em carreira, para a realização de ações de <b>policiamento ostensivo e comunitário</b> […]: III - é vedada a coexistência, no âmbito do mesmo Município, de órgão municipal de segurança pública com <b>atribuições sobrepostas</b>. […] § 13 […] caberá às respectivas <b>corregedorias</b>, dotadas de autonomia […]. § 14 […] instituirão <b>ouvidorias</b> dotadas de autonomia […]. Artigo 144-A. Os órgãos de segurança pública articular-se-ão em regime de cooperação federativa, por meio do <b>Sistema Único de Segurança Pública</b> […]' }
  },
  lei: [['d136', 'd136b'], ['d137', 'd139'], ['d140'], ['d142', 'd143'], ['d144', 'd144b']],
  subs: [['def', 'Estado de defesa'], ['sit', 'Estado de sítio'], ['ctr', 'Controle das medidas'], ['arm', 'Forças Armadas'], ['seg', 'Segurança pública']],
  tec: [],
  cards: [
    { id: 'zv-c1', f: 'Quando cabe o estado de defesa?', v: 'Crise ou <b>calamidade</b> em <b>local restrito</b>' },
    { id: 'zv-c2', f: 'Duração do estado de defesa?', v: 'Até <b>30 dias</b><br>Prorroga <b>uma</b> vez' },
    { id: 'zv-c3', f: 'Prisão no estado de defesa?', v: 'Até <b>10 dias</b><br>Sem isolamento' },
    { id: 'zv-c4', f: 'Congresso: defesa × sítio?', v: '• Defesa: avalia <b>depois</b><br>• Sítio: autoriza <b>antes</b>' },
    { id: 'zv-c5', f: 'Duração do sítio por comoção grave?', v: 'Até <b>30 dias</b> de cada vez' },
    { id: 'zv-c6', f: 'Duração do sítio por guerra?', v: '<b>Enquanto durar</b> a guerra' },
    { id: 'zv-c7', f: 'Busca em casa sem ordem do juiz: em qual estado?', v: 'De <b>sítio</b>' },
    { id: 'zv-c8', f: 'Quem fiscaliza as medidas?', v: 'Comissão de <b>5</b> membros do Congresso' },
    { id: 'zv-c9', f: 'A Constituição pode ser emendada nesses estados?', v: '<b>Não</b>' },
    { id: 'zv-c10', f: 'Três proibições do militar da ativa?', v: 'Greve, sindicato e partido' },
    { id: 'zv-c11', f: 'Quem está isento do serviço militar na paz?', v: '<b>Mulheres</b> e <b>eclesiásticos</b>' },
    { id: 'zv-c12', f: 'Quem é o chefe máximo das Forças Armadas?', v: 'O <b>presidente da República</b>' },
    { id: 'zv-c13', f: 'Polícia civil × militar?', v: '• Civil: <b>investiga</b><br>• Militar: <b>patrulha</b>' },
    { id: 'zv-c14', f: 'O que a Rodoviária Federal patrulha?', v: 'Rodovias, <b>ferrovias</b> e <b>hidrovias</b> federais' },
    { id: 'zv-c15', f: 'Guarda × polícia municipal?', v: '• Guarda: <b>bens e serviços</b> da cidade<br>• Polícia: <b>patrulha</b> comunitária' },
    { id: 'zv-c16', f: 'O que faz a polícia penal?', v: 'Segurança dos <b>presídios</b>' },
    { id: 'zv-c17', f: 'Prazo para mandar o estado de defesa ao Congresso?', v: '<b>24 horas</b>' }
  ],
  questoes: [
    { id: 'zv-ce01', b: 'Cebraspe', tipo: 'CE', s: 'def', d: 3, k: 'zv-c2', l: ['d136'], pg: 'r', q: 'O estado de defesa pode durar até trinta dias, com quantas prorrogações forem necessárias.', gab: 'E', x: ['com quantas prorrogações forem necessárias', 'com uma única prorrogação por igual período'], com: '<b>O correto seria:</b> se a medida não resolver, o caminho é o estado de <b>sítio</b>.' },
    { id: 'zv-ce02', b: 'Cebraspe', tipo: 'CE', s: 'def', d: 3, k: 'zv-c3', l: ['d136b'], q: 'Durante o estado de defesa, é proibido manter o preso incomunicável.', gab: 'C', com: 'A prisão tem ainda o limite de <b>10 dias</b>, salvo ordem do juiz.' },
    { id: 'zv-ce03', b: 'Cebraspe', tipo: 'CE', s: 'sit', d: 3, k: 'zv-c4', l: ['d137'], pg: 'c', q: 'Para decretar o estado de sítio, o presidente da República comunica o ato ao Congresso em 24 horas.', gab: 'E', x: ['comunica o ato ao Congresso em 24 horas', 'precisa de autorização prévia do Congresso'], com: '<b>O correto seria:</b> a comunicação em 24 horas é do estado de <b>defesa</b>.' },
    { id: 'zv-ce04', b: 'Cebraspe', tipo: 'CE', s: 'sit', d: 3, k: 'zv-c6', l: ['d137'], q: 'O estado de sítio decretado por causa de guerra pode durar todo o tempo da guerra.', gab: 'C', com: 'O limite de 30 dias vale para a <b>comoção grave</b>.' },
    { id: 'zv-ce05', b: 'Cebraspe', tipo: 'CE', s: 'ctr', d: 3, k: 'zv-c9', l: ['d140'], q: 'A Constituição não pode ser emendada durante o estado de defesa ou o estado de sítio.', gab: 'C', com: 'A <b>intervenção federal</b> também impede.' },
    { id: 'zv-ce06', b: 'Cebraspe', tipo: 'CE', s: 'arm', d: 3, k: 'zv-c10', l: ['d142'], pg: 'x', q: 'O militar da ativa pode filiar-se a partido político, mas não pode fazer greve.', gab: 'E', x: ['filiar-se a partido político', 'tirar férias'], com: '<b>O correto seria:</b> a <b>filiação</b> partidária é proibida na ativa.' },
    { id: 'zv-ce07', b: 'Cebraspe', tipo: 'CE', s: 'arm', d: 3, k: 'zv-c11', l: ['d143'], pg: 't', q: 'As mulheres são isentas do serviço militar obrigatório em qualquer tempo.', gab: 'E', x: ['em qualquer tempo', 'em tempo de paz'], com: '<b>O correto seria:</b> em caso de <b>guerra</b>, a isenção não vale.' },
    { id: 'zv-ce08', b: 'Cebraspe', tipo: 'CE', s: 'seg', d: 3, k: 'zv-c14', l: ['d144'], q: 'A polícia rodoviária federal faz também o policiamento das ferrovias e hidrovias federais.', gab: 'C', com: 'A tarefa foi ampliada pela <b>EC 142/2026</b>.' },
    { id: 'zv-ce09', b: 'Cebraspe', tipo: 'CE', s: 'seg', d: 3, k: 'zv-c15', l: ['d144b'], pg: 'k', q: 'A polícia municipal, prevista na Constituição, tem natureza militar e faz policiamento ostensivo e comunitário.', gab: 'E', x: ['militar', 'civil'], com: '<b>O correto seria:</b> ela é organizada em <b>carreira</b>.' },
    { id: 'zv-fgv01', b: 'FGV', tipo: 'ME', s: 'def', d: 3, k: 'zv-c1', l: ['d136'], pg: 'ccc-c', q: 'Uma enchente gigante destruiu parte de um estado, e a ordem pública local foi atingida. O presidente quer usar a medida constitucional mais leve para essa crise. Ele deve:',
      alt: ['pedir ao STF que decrete o estado de defesa;', 'decretar estado de sítio, sem ouvir ninguém;', 'decretar estado de defesa em todo o país;', 'decretar estado de defesa, depois de ouvir os conselhos;', 'declarar guerra.'], gab: 3, com: 'A medida vale em <b>local restrito</b>.', ex: ['Quem decreta é o presidente.', 'É mais grave e depende do Congresso.', 'A área deve ser restrita.', '', 'Não há agressão estrangeira.'] },
    { id: 'zv-fgv02', b: 'FGV', tipo: 'ME', s: 'sit', d: 3, k: 'zv-c7', l: ['d139'], pg: 'c-ccc', q: 'Por comoção grave nacional, o Congresso autorizou uma medida que permite busca em domicílio e restrição à imprensa. A medida é:',
      alt: ['a intervenção federal;', 'o estado de sítio;', 'a garantia da lei e da ordem;', 'o estado de defesa;', 'o estado de calamidade.'], gab: 1, com: 'As medidas estão no <b>art. 139</b>.', ex: ['Ela trata da autonomia dos estados.', '', 'Ela não suspende direitos.', 'Ele não prevê busca em domicílio.', 'Ele trata de regras fiscais.'] },
    { id: 'zv-fgv03', b: 'FGV', tipo: 'ME', s: 'def', d: 3, k: 'zv-c17', l: ['d136b'], pg: 'cccc-', q: 'O presidente decretou estado de defesa às 8 horas de segunda-feira. O decreto deve ser enviado ao Congresso Nacional:',
      alt: ['antes de ser publicado;', 'em até 5 dias;', 'só quando a medida acabar;', 'em até 30 dias;', 'em até 24 horas.'], gab: 4, com: 'O Congresso decide em <b>10 dias</b>.', ex: ['A avaliação é posterior.', 'É o prazo para convocar o Congresso em recesso.', 'No fim, há outro relatório.', 'É a duração máxima da medida.', ''] },
    { id: 'zv-fgv04', b: 'FGV', tipo: 'ME', s: 'seg', d: 3, k: 'zv-c13', l: ['d144'], pg: 'cc-cc', q: 'Uma loja foi roubada por moradores da cidade. Não há nada ligado à União nem a militares. A investigação cabe à polícia:',
      alt: ['federal;', 'militar;', 'civil;', 'rodoviária federal;', 'penal.'], gab: 2, com: 'A tarefa é de <b>apuração</b> de infrações penais.', ex: ['Ela cuida dos casos ligados à União.', 'Ela faz o policiamento nas ruas.', '', 'Ela patrulha vias federais.', 'Ela cuida dos presídios.'] },
    { id: 'zv-fgv05', b: 'FGV', tipo: 'ME', s: 'seg', d: 3, k: 'zv-c15', l: ['d144b'], pg: '-cccc', q: 'Uma cidade tem guarda municipal e quer criar também uma polícia municipal, com as mesmas tarefas da guarda. A Constituição:',
      alt: ['proíbe os dois órgãos com tarefas sobrepostas;', 'permite, se o prefeito quiser;', 'proíbe qualquer polícia municipal;', 'exige que as duas sejam militares;', 'permite só nas capitais.'], gab: 0, com: 'A cidade precisa ainda provar <b>capacidade financeira</b>.', ex: ['', 'Há proibição expressa.', 'A polícia municipal é permitida.', 'A polícia municipal é civil.', 'Não há essa limitação.'] },
    { id: 'zv-fgv06', b: 'FGV', tipo: 'ME', s: 'ctr', d: 3, k: 'zv-c8', l: ['d140'], pg: 'ccc-c', q: 'Durante o estado de sítio, a execução das medidas deve ser acompanhada por:',
      alt: ['o Conselho Nacional de Justiça;', 'uma comissão de onze ministros do STF;', 'uma comissão de governadores;', 'uma comissão de cinco membros do Congresso;', 'ninguém, pois os direitos estão suspensos.'], gab: 3, com: 'Quem escolhe é a <b>Mesa</b> do Congresso.', ex: ['Ele cuida do Judiciário.', 'A comissão é do Legislativo.', 'A comissão é do Legislativo.', '', 'A fiscalização é obrigatória.'] },
    { id: 'zv-fgv07', b: 'FGV', tipo: 'ME', s: 'arm', d: 3, k: 'zv-c10', l: ['d142'], pg: 'c-ccc', q: 'Cabos do Exército, na ativa, querem se unir para pedir aumento. Pela Constituição, eles:',
      alt: ['podem fazer greve, com aviso prévio;', 'não podem fazer greve nem criar sindicato;', 'podem fazer greve, se mantiverem 30% do serviço;', 'podem criar um sindicato;', 'só podem fazer greve em tempo de paz.'], gab: 1, com: 'A base das Forças Armadas é a <b>hierarquia</b> e a disciplina.', ex: ['A greve é proibida.', '', 'A greve é proibida.', 'O sindicato é proibido.', 'A proibição vale sempre.'] },
    { id: 'zv-fcc01', b: 'FCC', tipo: 'ME', s: 'def', d: 2, k: 'zv-c2', l: ['d136'], pg: 'c-ccc', q: 'A duração do estado de defesa não será superior a',
      alt: ['10 dias.', '30 dias.', '60 dias.', '90 dias.', '180 dias.'], gab: 1, com: 'Cabe <b>uma</b> prorrogação.', ex: ['É o limite da prisão.', '', 'O prazo é menor.', 'O prazo é menor.', 'O prazo é menor.'] },
    { id: 'zv-fcc02', b: 'FCC', tipo: 'ME', s: 'arm', d: 2, k: 'zv-c12', l: ['d142'], pg: 'cccc-', q: 'As Forças Armadas estão sob a autoridade suprema',
      alt: ['do ministro da Defesa.', 'do Congresso Nacional.', 'do comandante do Exército.', 'do presidente do STF.', 'do presidente da República.'], gab: 4, com: 'Elas são <b>três</b>: Marinha, Exército e Aeronáutica.', ex: ['Ele é subordinado ao chefe supremo.', 'A autoridade é do Executivo.', 'Ele comanda uma das forças.', 'A autoridade é do Executivo.', ''] },
    { id: 'zv-fcc03', b: 'FCC', tipo: 'ME', s: 'seg', d: 2, k: 'zv-c16', l: ['d144'], pg: 'cc-cc', q: 'A segurança dos estabelecimentos penais cabe às polícias',
      alt: ['civis.', 'militares.', 'penais.', 'municipais.', 'rodoviárias.'], gab: 2, com: 'São órgãos de natureza <b>civil</b>.', ex: ['Elas investigam.', 'Elas fazem o policiamento ostensivo.', '', 'Elas fazem policiamento comunitário.', 'Elas patrulham vias federais.'] },
    { id: 'zv-fcc04', b: 'FCC', tipo: 'ME', s: 'sit', d: 3, k: 'zv-c5', l: ['d137'], pg: '-cccc', q: 'O estado de sítio por comoção grave de repercussão nacional',
      alt: ['dura até 30 dias e pode ser prorrogado por até 30 de cada vez.', 'dura até 30 dias e não pode ser prorrogado.', 'dura até 60 dias e pode ser prorrogado uma vez.', 'dura enquanto o presidente quiser.', 'dura até o fim do mandato.'], gab: 0, com: 'Na <b>guerra</b>, a duração segue o conflito.', ex: ['', 'A prorrogação é permitida.', 'O prazo inicial é menor.', 'Há limite de tempo.', 'Há limite de tempo.'] },
    { id: 'zv-fcc05', b: 'FCC', tipo: 'ME', s: 'sit', d: 3, k: 'zv-c4', l: ['d137'], pg: 'ccc-c', q: 'O decreto do estado de sítio depende de',
      alt: ['autorização do STF.', 'aprovação do Conselho da República.', 'pedido dos governadores.', 'autorização prévia do Congresso Nacional.', 'comunicação ao Congresso, depois do ato.'], gab: 3, com: 'A decisão é por <b>maioria absoluta</b>.', ex: ['Quem autoriza é outro Poder.', 'O Conselho só dá opinião.', 'Não há essa exigência.', '', 'É a regra do estado de defesa.'] },
    { id: 'zv-fcc06', b: 'FCC', tipo: 'ME', s: 'seg', d: 3, k: 'zv-c13', l: ['d144'], pg: 'c-ccc', q: 'Às polícias militares cabem',
      alt: ['a apuração de crimes comuns.', 'a polícia ostensiva e a preservação da ordem pública.', 'a guarda de presídios.', 'a polícia de fronteiras.', 'a proteção de bens municipais.'], gab: 1, com: 'A investigação é da polícia <b>civil</b>.', ex: ['É da polícia civil.', '', 'É da polícia penal.', 'É da polícia federal.', 'É da guarda municipal.'] },
    { id: 'zv-fcc07', b: 'FCC', tipo: 'ME', s: 'def', d: 3, k: 'zv-c3', l: ['d136b'], pg: 'c-ccc', q: 'No estado de defesa, a prisão de uma pessoa sem autorização judicial não pode passar de',
      alt: ['5 dias.', '10 dias.', '24 horas.', '30 dias.', '60 dias.'], gab: 1, com: 'A comunicação ao juiz é <b>imediata</b>.', ex: ['O limite é maior.', '', 'É o prazo para enviar o decreto ao Congresso.', 'É a duração máxima da medida.', 'O limite é menor.'] },
    { id: 'zv-fcc08', b: 'FCC', tipo: 'ME', s: 'seg', d: 1, k: 'zv-c14', l: ['d144'], pg: 'cccc-', q: 'O policiamento das rodovias federais cabe à polícia',
      alt: ['civil.', 'municipal.', 'militar.', 'penal.', 'rodoviária federal.'], gab: 4, com: 'Ela é mantida pela <b>União</b>.', ex: ['Ela investiga crimes.', 'Ela atua na cidade.', 'Ela atua nos estados.', 'Ela cuida dos presídios.', ''] }
  ]
});
})();
