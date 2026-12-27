/* Central de Estudos — Direito Constitucional › Poder Executivo. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';
centralAdd({
  id: 'const-executivo', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, arts. 76 a 91 (com a EC 142, de dezembro de 2026), conferidos no Planalto; explicações em resumo nosso, conferidas em material de estudo; casos e questões próprios',
  resumo: [
    { t: '🗳️ Eleição e posse', ini: 'o presidente governa o país. Ele é eleito junto com o vice.', h: `
      <p><b>O presidente tem dois papéis:</b> chefe de <b>Estado</b> (fala pelo Brasil lá fora) e chefe de <b>governo</b> (administra aqui dentro).</p>
      <p><b>Para vencer:</b> <b>maioria absoluta</b> dos votos válidos. <b>Brancos e nulos não contam.</b></p>
      <p><b>Ninguém conseguiu?</b> Há <b>segundo turno</b> entre os dois mais votados.</p>
      <p><b>Um dos dois morreu ou desistiu antes do segundo turno?</b> Entra o <b>terceiro</b> mais votado.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tema</th><th>Regra</th></tr></thead><tbody>
      <tr><td><b>Mandato</b></td><td><b>4 anos</b>, a partir de <b>5 de janeiro</b></td></tr>
      <tr><td><b>Posse</b></td><td>Em sessão do <b>Congresso</b></td></tr>
      <tr><td><b>Não tomou posse</b></td><td>Após <b>10 dias</b>, sem força maior, o cargo fica <b>vago</b></td></tr>
      <tr><td><b>Viagem</b> ao exterior</td><td>Mais de <b>15 dias</b> exige licença do Congresso</td></tr></tbody></table></div>` },
    { t: '🔁 Quem entra no lugar', ini: 'se o presidente sai por um tempo ou para sempre, alguém precisa assumir.', h: `
      <p><b>Substituir</b> é por um <b>tempo</b> (impedimento). <b>Suceder</b> é <b>de vez</b> (vaga).</p>
      <p><b>Só o vice sucede.</b> Os outros assumem por pouco tempo.</p>
      <p><b>A fila:</b> vice → presidente da <b>Câmara</b> → do <b>Senado</b> → do <b>STF</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Os dois cargos vagos</th><th>Eleição</th><th>Prazo</th></tr></thead><tbody>
      <tr><td>Nos <b>2 primeiros</b> anos</td><td><b>Direta</b>: o povo</td><td><b>90 dias</b></td></tr>
      <tr><td>Nos <b>2 últimos</b> anos</td><td><b>Indireta</b>: o Congresso</td><td><b>30 dias</b></td></tr></tbody></table></div>
      <p><b>Quem for eleito assim</b> só <b>completa</b> o mandato que restava.</p>` },
    { t: '📋 O que o presidente faz', ini: 'a Constituição tem uma lista de tarefas só dele. Algumas ele pode passar a outros.', h: `
      <p><b>Decreto comum:</b> explica como cumprir a <b>lei</b>.</p>
      <p><b>Decreto autônomo:</b> não depende de lei. Só serve para:</p>
      <ul><li><b>organizar</b> a administração, sem aumentar <b>despesa</b> nem criar ou extinguir <b>órgão</b>;</li><li><b>extinguir cargo vago</b>.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Pode delegar</th><th>A quem</th></tr></thead><tbody>
      <tr><td><b>Decreto</b> autônomo</td><td rowspan="3"><b>Ministro</b>, <b>PGR</b> ou <b>AGU</b></td></tr>
      <tr><td><b>Indulto</b> e comutar penas</td></tr>
      <tr><td><b>Prover</b> cargos</td></tr></tbody></table></div>
      <p><b>Não pode delegar:</b> sancionar e vetar, editar medida provisória, celebrar tratado, nomear ministro.</p>
      <p><b>Contas:</b> ele presta ao Congresso em <b>60 dias</b> da abertura da sessão legislativa.</p>
      <p><b>Novo (EC 142/2026):</b> cabe a ele fixar a <b>Política Nacional de Inteligência</b>.</p>` },
    { t: '⚖️ Responsabilidade do presidente', ini: 'o presidente também responde pelo que faz. Mas há um caminho especial.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Crime comum</th><th>Crime de respon&shy;sabilidade</th></tr></thead><tbody>
      <tr><td><b>Autoriza</b></td><td>Câmara, <b>2/3</b></td><td>Câmara, <b>2/3</b></td></tr>
      <tr><td><b>Julga</b></td><td><b>STF</b></td><td><b>Senado</b></td></tr>
      <tr><td><b>Afasta</b></td><td>Quando o STF <b>recebe a denúncia</b></td><td>Quando o Senado <b>instaura</b> o processo</td></tr></tbody></table></div>
      <p><b>O afastamento dura até 180 dias.</b> Passou disso, ele <b>volta</b>, e o processo continua.</p>
      <p><b>No Senado,</b> quem preside a sessão é o presidente do <b>STF</b>. A condenação exige <b>2/3</b>, com perda do cargo e <b>8 anos</b> sem função pública.</p>
      <p><b>Prisão por crime comum:</b> só depois da <b>condenação</b>.</p>
      <p><b>Ato estranho à função:</b> durante o mandato, ele <b>não responde</b>. Responde <b>depois</b>.</p>
      <p><b>Governador</b> não tem essas duas últimas proteções.</p>` },
    { t: '👥 Ministros e conselhos', ini: 'o presidente não trabalha sozinho. Ele tem ministros e dois conselhos.', h: `
      <p><b>Ministro de Estado:</b> brasileiro, com mais de <b>21 anos</b> e direitos políticos. O presidente <b>nomeia e demite</b> quando quiser.</p>
      <p><b>O ministro:</b> supervisiona a sua área, <b>referenda</b> (assina junto) os atos do presidente e expede <b>instruções</b>.</p>
      <p><b>Ministro da Defesa</b> precisa ser <b>nato</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Conselho da República</th><th>Conselho de Defesa Nacional</th></tr></thead><tbody>
      <tr><td><b>Tema</b></td><td><b>Demo&shy;cracia</b> e insti&shy;tuições</td><td><b>Sobe&shy;rania</b> e defesa</td></tr>
      <tr><td><b>Tem cidadãos?</b></td><td><b>Sim</b>, seis natos</td><td><b>Não</b></td></tr>
      <tr><td><b>Guerra e paz</b></td><td>Não opina</td><td><b>Opina</b></td></tr></tbody></table></div>
      <p><b>Os dois são de consulta:</b> o presidente <b>ouve</b>, mas não é obrigado a seguir.</p>
      <p><b>Os dois opinam</b> sobre intervenção federal, estado de defesa e estado de sítio.</p>` }
  ],
  bizus: ['Brancos e nulos não entram na conta.', 'Primeiros 2 anos, povo em 90; últimos 2, Congresso em 30.', 'Delega DIP: Decreto, Indulto, Prover cargos.', 'Comum é no STF; responsabilidade é no Senado.', 'Conselho aconselha; não manda.'],
  jogos: [
    { id: 'zr-j1', tipo: 'liga', t: 'Chefe de Estado ou de governo?', op: ['Estado', 'Governo'], itens: [
      { q: 'Celebrar um tratado', r: 0, e: 'Ele fala pelo Brasil lá fora.' }, { q: 'Dirigir a administração federal', r: 1, e: 'Ele administra aqui dentro.' }] },
    { id: 'zr-j2', tipo: 'liga', t: 'Quem elege se os dois cargos vagarem?', op: ['O povo', 'O Congresso'], itens: [
      { q: 'No terceiro ano do mandato', r: 1, e: 'É a eleição indireta.' }, { q: 'No primeiro ano do mandato', r: 0, e: 'É a eleição direta.' }] },
    { id: 'zr-j3', tipo: 'liga', t: 'O presidente pode delegar?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Editar medida provisória', r: 1, e: 'Não está entre as três delegáveis.' }, { q: 'Conceder indulto', r: 0, e: 'É o I de DIP.' }] },
    { id: 'zr-j4', tipo: 'liga', t: 'Quem julga o presidente?', op: ['STF', 'Senado'], itens: [
      { q: 'Crime de responsabilidade', r: 1, e: 'Com sessão presidida pelo presidente do STF.' }, { q: 'Crime comum', r: 0, e: 'Depois da autorização da Câmara.' }] },
    { id: 'zr-j5', tipo: 'liga', t: 'Qual conselho?', op: ['Da República', 'De Defesa Nacional'], itens: [
      { q: 'Opina sobre declarar guerra', r: 1, e: 'Cuida da soberania.' }, { q: 'Tem seis cidadãos natos', r: 0, e: 'O outro não tem cidadãos.' }] }
  ],
  fonte: {
    e77: { r: 'CF, art. 77, §§ 2º a 4º', u: C, t: '§ 2º Será considerado eleito Presidente o candidato que […] obtiver a <b>maioria absoluta de votos, não computados os em branco e os nulos</b>. § 3º Se nenhum candidato alcançar maioria absoluta na primeira votação, far-se-á <b>nova eleição</b> […] concorrendo os dois candidatos mais votados […]. § 4º Se, antes de realizado o segundo turno, ocorrer morte, desistência ou impedimento legal de candidato, <b>convocar-se-á, dentre os remanescentes, o de maior votação</b>.' },
    e78: { r: 'CF, arts. 78, 82 e 83', u: C, t: 'Artigo 78 […] Parágrafo único. Se, decorridos <b>dez dias</b> da data fixada para a posse, o Presidente ou o Vice-Presidente, salvo motivo de força maior, não tiver assumido o cargo, este será declarado <b>vago</b>. […] Artigo 82. O mandato do Presidente da República é de 4 (quatro) anos e terá início em <b>5 de janeiro</b> do ano seguinte ao de sua eleição. Artigo 83. O Presidente e o Vice-Presidente da República não poderão, <b>sem licença do Congresso Nacional</b>, ausentar-se do País por período superior a <b>quinze dias</b>, sob pena de perda do cargo.' },
    e80: { r: 'CF, arts. 79, caput, 80 e 81', u: C, t: 'Artigo 79. <b>Substituirá</b> o Presidente, no caso de impedimento, e <b>suceder-lhe-á</b>, no de vaga, o Vice-Presidente. […] Artigo 80. […] serão sucessivamente chamados ao exercício da Presidência o Presidente da <b>Câmara dos Deputados</b>, o do <b>Senado Federal</b> e o do <b>Supremo Tribunal Federal</b>. Artigo 81. Vagando os cargos de Presidente e Vice-Presidente da República, far-se-á eleição <b>noventa dias</b> depois de aberta a última vaga. § 1º Ocorrendo a vacância nos <b>últimos dois anos</b> do período presidencial, a eleição para ambos os cargos será feita <b>trinta dias</b> depois da última vaga, <b>pelo Congresso Nacional</b>, na forma da lei. § 2º Em qualquer dos casos, os eleitos deverão <b>completar o período</b> de seus antecessores.' },
    e84: { r: 'CF, art. 84, VI, XII, XXV, XXIX e parágrafo único', u: C, t: 'VI - dispor, mediante <b>decreto</b>, sobre: a) organização e funcionamento da administração federal, quando <b>não implicar aumento de despesa nem criação ou extinção de órgãos públicos</b>; b) extinção de funções ou cargos públicos, <b>quando vagos</b>; […] XII - conceder <b>indulto</b> e comutar penas […]; XXV - <b>prover</b> e extinguir os cargos públicos federais, na forma da lei; […] XXIX - fixar a Política Nacional de Inteligência. Parágrafo único. O Presidente da República <b>poderá delegar</b> as atribuições mencionadas nos incisos <b>VI, XII e XXV, primeira parte</b>, aos <b>Ministros de Estado, ao Procurador-Geral da República ou ao Advogado-Geral da União</b> […]' },
    e86: { r: 'CF, art. 86', u: C, t: 'Artigo 86. Admitida a acusação contra o Presidente da República, por <b>dois terços da Câmara</b> dos Deputados, será ele submetido a julgamento perante o <b>Supremo Tribunal Federal</b>, nas infrações penais comuns, ou perante o <b>Senado Federal</b>, nos crimes de responsabilidade. § 1º O Presidente ficará <b>suspenso</b> de suas funções: I - nas infrações penais comuns, se <b>recebida a denúncia</b> ou queixa-crime pelo Supremo Tribunal Federal; II - nos crimes de responsabilidade, após a <b>instauração do processo pelo Senado</b> Federal. § 2º Se, decorrido o prazo de <b>cento e oitenta dias</b>, o julgamento não estiver concluído, <b>cessará o afastamento</b> […]. § 3º Enquanto não sobrevier <b>sentença condenatória</b>, nas infrações comuns, o Presidente da República não estará sujeito a prisão. § 4º O Presidente da República, na vigência de seu mandato, não pode ser responsabilizado por <b>atos estranhos</b> ao exercício de suas funções.' },
    e87: { r: 'CF, art. 87', u: C, t: 'Artigo 87. Os Ministros de Estado serão escolhidos dentre brasileiros maiores de <b>vinte e um anos</b> e no exercício dos direitos políticos. Parágrafo único. Compete ao Ministro de Estado […]: I - exercer a orientação, coordenação e <b>supervisão</b> dos órgãos e entidades da administração federal na área de sua competência e <b>referendar</b> os atos e decretos assinados pelo Presidente da República; II - expedir <b>instruções</b> para a execução das leis, decretos e regulamentos;' },
    e89: { r: 'CF, arts. 89, VII, 90 e 91, caput e § 1º, I e II', u: C, t: 'Artigo 89. O Conselho da República é órgão superior de <b>consulta</b> do Presidente da República […]: VII - <b>seis cidadãos brasileiros natos</b>, com mais de trinta e cinco anos de idade […]. Artigo 90. Compete ao Conselho da República pronunciar-se sobre: I - <b>intervenção federal, estado de defesa e estado de sítio</b>; II - as questões relevantes para a <b>estabilidade das instituições democráticas</b>. […] Artigo 91. O Conselho de Defesa Nacional é órgão de <b>consulta</b> do Presidente da República nos assuntos relacionados com a <b>soberania nacional</b> e a defesa do Estado democrático […]. § 1º […] I - opinar nas hipóteses de declaração de <b>guerra</b> e de celebração da <b>paz</b> […]; II - opinar sobre a decretação do estado de defesa, do estado de sítio e da intervenção federal;' }
  },
  lei: [['e77', 'e78'], ['e80'], ['e84'], ['e86'], ['e87', 'e89']],
  subs: [['ele', 'Eleição e posse'], ['sub', 'Quem entra no lugar'], ['atr', 'O que o presidente faz'], ['res', 'Responsabilidade'], ['min', 'Ministros e conselhos']],
  tec: [],
  cards: [
    { id: 'zr-c1', f: 'Votos para eleger o presidente?', v: '<b>Maioria absoluta</b> dos válidos<br>Sem brancos e nulos' },
    { id: 'zr-c2', f: 'Candidato morre antes do segundo turno?', v: 'Entra o <b>próximo</b> mais votado' },
    { id: 'zr-c3', f: 'Quando começa o mandato do presidente?', v: '<b>5 de janeiro</b>' },
    { id: 'zr-c4', f: 'Viagem sem licença do Congresso?', v: 'Até <b>15 dias</b>' },
    { id: 'zr-c5', f: 'Substituir × suceder?', v: '• Substituir: por um <b>tempo</b><br>• Suceder: <b>de vez</b>, só o vice' },
    { id: 'zr-c6', f: 'Fila depois do vice?', v: '<b>Câmara</b>, <b>Senado</b>, <b>STF</b>' },
    { id: 'zr-c7', f: 'Dois cargos vagos: quem elege?', v: '• 2 primeiros anos: <b>povo</b>, 90 dias<br>• 2 últimos: <b>Congresso</b>, 30 dias' },
    { id: 'zr-c8', f: 'Para que serve o decreto autônomo?', v: '• <b>Organizar</b>, sem despesa nem órgão<br>• Extinguir cargo <b>vago</b>' },
    { id: 'zr-c9', f: 'O que o presidente pode delegar?', v: '<b>D</b>ecreto autônomo, <b>i</b>ndulto, <b>p</b>rover cargos<br>A ministro, PGR ou AGU' },
    { id: 'zr-c10', f: 'Quem julga o presidente?', v: '• Comum: <b>STF</b><br>• Responsabilidade: <b>Senado</b>' },
    { id: 'zr-c11', f: 'Prazo máximo do afastamento?', v: '<b>180 dias</b><br>Depois ele volta' },
    { id: 'zr-c12', f: 'Presidente e ato estranho à função?', v: 'Não responde <b>durante</b> o mandato<br>Responde depois' },
    { id: 'zr-c13', f: 'Quando o presidente pode ser preso por crime comum?', v: 'Só após a <b>condenação</b>' },
    { id: 'zr-c14', f: 'Requisitos do ministro de Estado?', v: 'Brasileiro, mais de <b>21 anos</b>, direitos políticos' },
    { id: 'zr-c15', f: 'Conselho da República × de Defesa?', v: '• República: <b>democracia</b>, com cidadãos<br>• Defesa: <b>soberania</b>, guerra e paz' },
    { id: 'zr-c16', f: 'A opinião dos conselhos obriga?', v: '<b>Não</b>, é só consulta' }
  ],
  questoes: [
    { id: 'zr-ce01', b: 'Cebraspe', tipo: 'CE', s: 'ele', d: 3, k: 'zr-c1', l: ['e77'], q: 'Na eleição presidencial, os votos em branco e os nulos não entram no cálculo da maioria absoluta.', gab: 'C', com: 'Contam só os votos <b>válidos</b>.' },
    { id: 'zr-ce02', b: 'Cebraspe', tipo: 'CE', s: 'ele', d: 3, k: 'zr-c2', l: ['e77'], pg: 'r', q: 'Se um dos candidatos do segundo turno morrer antes da votação, o outro será declarado eleito.', gab: 'E', x: ['o outro será declarado eleito', 'será chamado o próximo candidato mais votado'], com: '<b>O correto seria:</b> a disputa continua com quem <b>restou</b>.' },
    { id: 'zr-ce03', b: 'Cebraspe', tipo: 'CE', s: 'sub', d: 3, k: 'zr-c7', l: ['e80'], pg: 'c', q: 'Vagando os cargos de presidente e vice no terceiro ano do mandato, a nova eleição será direta, em noventa dias.', gab: 'E', x: ['direta, em noventa dias', 'feita pelo Congresso Nacional, em trinta dias'], com: '<b>O correto seria:</b> o terceiro ano já está nos <b>dois últimos</b>.' },
    { id: 'zr-ce04', b: 'Cebraspe', tipo: 'CE', s: 'sub', d: 2, k: 'zr-c6', l: ['e80'], q: 'Depois do vice-presidente, o primeiro a ser chamado a exercer a Presidência é o presidente da Câmara dos Deputados.', gab: 'C', com: 'Em seguida vêm o do <b>Senado</b> e o do <b>STF</b>.' },
    { id: 'zr-ce05', b: 'Cebraspe', tipo: 'CE', s: 'atr', d: 3, k: 'zr-c8', l: ['e84'], pg: 'x', q: 'O presidente da República pode extinguir, por decreto, cargo público ocupado.', gab: 'E', x: ['ocupado', 'vago'], com: '<b>O correto seria:</b> a extinção de cargo <b>ocupado</b> depende de lei.' },
    { id: 'zr-ce06', b: 'Cebraspe', tipo: 'CE', s: 'atr', d: 3, k: 'zr-c9', l: ['e84'], q: 'O presidente da República pode delegar a ministro de Estado a concessão de indulto.', gab: 'C', com: 'Também podem receber a tarefa o <b>PGR</b> e o <b>AGU</b>.' },
    { id: 'zr-ce07', b: 'Cebraspe', tipo: 'CE', s: 'res', d: 3, k: 'zr-c12', l: ['e86'], q: 'Durante o mandato, o presidente da República não responde por crime sem relação com o cargo.', gab: 'C', com: 'Ele responde <b>depois</b> que o mandato acaba.' },
    { id: 'zr-ce08', b: 'Cebraspe', tipo: 'CE', s: 'res', d: 3, k: 'zr-c11', l: ['e86'], pg: 'r', q: 'Passados 180 dias sem julgamento, o presidente afastado perde o cargo, e o processo continua.', gab: 'E', x: ['perde o cargo', 'volta ao cargo'], com: '<b>O correto seria:</b> a demora <b>não</b> vale como condenação.' },
    { id: 'zr-ce09', b: 'Cebraspe', tipo: 'CE', s: 'min', d: 3, k: 'zr-c16', l: ['e89'], q: 'O presidente da República não é obrigado a seguir a opinião do Conselho da República.', gab: 'C', com: 'Os dois conselhos são órgãos de <b>consulta</b>.' },
    { id: 'zr-fgv01', b: 'FGV', tipo: 'ME', s: 'res', d: 3, k: 'zr-c10', l: ['e86'], pg: 'c-ccc', q: 'A Câmara dos Deputados autorizou, por dois terços, o processo contra o presidente da República por crime de responsabilidade. Quem vai julgá-lo é:',
      alt: ['o Supremo Tribunal Federal;', 'o Senado Federal;', 'o Superior Tribunal de Justiça;', 'a própria Câmara;', 'o Tribunal de Contas da União.'], gab: 1, com: 'A sessão é presidida pelo presidente do <b>STF</b>.', ex: ['Ele julga o crime comum.', '', 'Ele julga governador por crime comum.', 'Ela só autoriza.', 'Ele não julga crimes.'] },
    { id: 'zr-fgv02', b: 'FGV', tipo: 'ME', s: 'atr', d: 3, k: 'zr-c8', l: ['e84'], pg: 'cccc-', q: 'O presidente quer criar um novo ministério usando apenas um decreto. O ato é:',
      alt: ['válido, pois ele chefia a administração;', 'válido, se não houver aumento de despesa;', 'válido, se o ministro da Fazenda concordar;', 'inválido, pois o decreto só pode tratar de cargo;', 'inválido, pois a criação de órgão exige lei.'], gab: 4, com: 'O decreto <b>autônomo</b> tem limites.', ex: ['Esse poder não chega a tanto.', 'A criação de órgão também é proibida.', 'A concordância não basta.', 'Ele também pode organizar a administração.', ''] },
    { id: 'zr-fgv03', b: 'FGV', tipo: 'ME', s: 'ele', d: 3, k: 'zr-c4', l: ['e78'], pg: 'cc-cc', q: 'A presidente da República vai fazer uma viagem oficial de 20 dias pela Ásia. Para isso, ela:',
      alt: ['precisa de licença do Supremo;', 'só precisa avisar o vice;', 'precisa de licença do Congresso Nacional;', 'não precisa de nada, por ser viagem oficial;', 'perde o cargo ao sair do país.'], gab: 2, com: 'O limite sem licença é de <b>15 dias</b>.', ex: ['A licença é de outro Poder.', 'O aviso não basta.', '', 'A regra vale para toda viagem longa.', 'A perda só ocorre se faltar a licença.'] },
    { id: 'zr-fgv04', b: 'FGV', tipo: 'ME', s: 'res', d: 3, k: 'zr-c13', l: ['e86'], pg: '-cccc', q: 'O STF recebeu denúncia contra o presidente por crime comum ligado ao cargo. Ainda não há sentença. O presidente:',
      alt: ['fica afastado, mas não pode ser preso;', 'segue no cargo até a sentença;', 'perde o mandato na hora;', 'será julgado pelo Senado;', 'pode ser preso de imediato.'], gab: 0, com: 'A prisão depende de <b>sentença condenatória</b>.', ex: ['', 'Ele é afastado com o recebimento da denúncia.', 'A perda não é automática.', 'O crime é comum.', 'Antes da sentença, não pode.'] },
    { id: 'zr-fgv05', b: 'FGV', tipo: 'ME', s: 'sub', d: 3, k: 'zr-c5', l: ['e80'], pg: 'ccc-c', q: 'O presidente e o vice morreram em um acidente no primeiro ano do mandato. O presidente da Câmara:',
      alt: ['vira presidente até o fim do mandato;', 'escolhe quem será o presidente;', 'não pode assumir;', 'assume por um tempo, até a nova eleição;', 'assume junto com o presidente do Senado.'], gab: 3, com: 'Só o <b>vice</b> pode suceder.', ex: ['Ele não sucede.', 'A escolha é por eleição.', 'Ele é o primeiro da fila.', '', 'A fila é um de cada vez.'] },
    { id: 'zr-fgv06', b: 'FGV', tipo: 'ME', s: 'min', d: 3, k: 'zr-c15', l: ['e89'], pg: 'c-ccc', q: 'O presidente quer uma opinião sobre declarar guerra a um país. O órgão de consulta que a Constituição indica para esse tema é:',
      alt: ['o Conselho da República;', 'o Conselho de Defesa Nacional;', 'o Conselho Nacional de Justiça;', 'o Tribunal de Contas da União;', 'a Advocacia-Geral da União.'], gab: 1, com: 'Ele cuida da <b>soberania</b>.', ex: ['A guerra não está na lista dele.', '', 'Ele cuida do Judiciário.', 'Ele cuida do dinheiro público.', 'Ela cuida das causas da União.'] },
    { id: 'zr-fgv07', b: 'FGV', tipo: 'ME', s: 'atr', d: 3, k: 'zr-c9', l: ['e84'], pg: 'cccc-', q: 'Entre as tarefas abaixo, a que o presidente pode delegar ao Advogado-Geral da União é:',
      alt: ['editar medida provisória;', 'vetar projeto de lei;', 'celebrar tratado;', 'nomear ministro do STF;', 'prover cargo público federal.'], gab: 4, com: 'São três tarefas: decreto autônomo, indulto e <b>prover</b> cargos.', ex: ['Não está entre as delegáveis.', 'Não está entre as delegáveis.', 'Não está entre as delegáveis.', 'Não está entre as delegáveis.', ''] },
    { id: 'zr-fcc01', b: 'FCC', tipo: 'ME', s: 'ele', d: 2, k: 'zr-c3', l: ['e78'], pg: 'cc-cc', q: 'O mandato do presidente da República tem início em',
      alt: ['1º de janeiro.', '1º de fevereiro.', '5 de janeiro.', '2 de fevereiro.', '15 de março.'], gab: 2, com: 'A data veio com a <b>EC 111/2021</b>.', ex: ['Era a data anterior.', 'É a data ligada às sessões preparatórias do Congresso.', '', 'É a abertura do ano legislativo.', 'A Constituição não traz essa data.'] },
    { id: 'zr-fcc02', b: 'FCC', tipo: 'ME', s: 'res', d: 2, k: 'zr-c10', l: ['e86'], pg: '-cccc', q: 'Nas infrações penais comuns, o presidente da República é julgado',
      alt: ['pelo Supremo Tribunal Federal.', 'pela Câmara dos Deputados.', 'pelo Superior Tribunal de Justiça.', 'pelo Senado Federal.', 'pelo Congresso Nacional.'], gab: 0, com: 'A <b>Câmara</b> autoriza antes.', ex: ['', 'Ela só autoriza.', 'Ele julga governador.', 'Ele julga o crime de responsabilidade.', 'Ele julga as contas.'] },
    { id: 'zr-fcc03', b: 'FCC', tipo: 'ME', s: 'min', d: 2, k: 'zr-c14', l: ['e87'], pg: 'cc-cc', q: 'O ministro de Estado deve ser brasileiro, estar no exercício dos direitos políticos e ter mais de',
      alt: ['18 anos.', '20 anos.', '21 anos.', '30 anos.', '35 anos.'], gab: 2, com: 'O ministro da Defesa deve ainda ser <b>nato</b>.', ex: ['A idade é maior.', 'A idade é maior.', '', 'A idade é menor.', 'A idade é menor.'] },
    { id: 'zr-fcc04', b: 'FCC', tipo: 'ME', s: 'sub', d: 3, k: 'zr-c7', l: ['e80'], pg: 'ccc-c', q: 'Vagando os cargos de presidente e vice-presidente no primeiro ano do mandato, a eleição será realizada',
      alt: ['no ano seguinte, pelo Senado.', '30 dias depois da última vaga, pelo Congresso.', '180 dias depois da última vaga, pelo povo.', '90 dias depois da última vaga, pelo povo.', 'junto com a eleição de prefeitos.'], gab: 3, com: 'Os eleitos só <b>completam</b> o mandato.', ex: ['O povo é quem elege.', 'É a regra dos dois últimos anos.', 'O prazo é menor.', '', 'Há prazo próprio.'] },
    { id: 'zr-fcc05', b: 'FCC', tipo: 'ME', s: 'atr', d: 3, k: 'zr-c8', l: ['e84'], pg: 'c-ccc', q: 'Por decreto, sem lei, o presidente da República pode',
      alt: ['criar órgão público.', 'organizar o funcionamento da administração, sem aumentar despesa.', 'criar cargo público.', 'extinguir órgão público.', 'aumentar o salário de servidores.'], gab: 1, com: 'São os limites do <b>art. 84, VI</b>.', ex: ['É preciso lei.', '', 'É preciso lei.', 'É preciso lei.', 'É preciso lei.'] },
    { id: 'zr-fcc06', b: 'FCC', tipo: 'ME', s: 'res', d: 3, k: 'zr-c11', l: ['e86'], pg: 'c-ccc', q: 'O afastamento do presidente da República durante o processo tem duração máxima de',
      alt: ['90 dias.', '180 dias.', '240 dias.', '360 dias.', '720 dias.'], gab: 1, com: 'Depois, ele <b>volta</b> ao cargo.', ex: ['O prazo é maior.', '', 'O prazo é menor.', 'O prazo é menor.', 'O prazo é menor.'] },
    { id: 'zr-fcc07', b: 'FCC', tipo: 'ME', s: 'min', d: 3, k: 'zr-c15', l: ['e89'], pg: 'cccc-', q: 'Participam do Conselho da República, entre outros,',
      alt: ['os comandantes das Forças Armadas.', 'os governadores.', 'os ministros do STF.', 'os presidentes dos partidos.', 'seis cidadãos brasileiros natos.'], gab: 4, com: 'Dois são nomeados pelo presidente, dois eleitos pelo Senado e dois pela <b>Câmara</b>.', ex: ['Eles são do Conselho de Defesa Nacional.', 'Eles não participam.', 'Eles não participam.', 'Eles não participam.', ''] },
    { id: 'zr-fcc08', b: 'FCC', tipo: 'ME', s: 'sub', d: 1, k: 'zr-c5', l: ['e80'], pg: 'cc-cc', q: 'No caso de vaga, sucede ao presidente da República',
      alt: ['o presidente do STF.', 'o presidente do Senado.', 'o vice-presidente.', 'o ministro mais antigo.', 'o segundo colocado na eleição.'], gab: 2, com: 'Suceder é assumir <b>de vez</b>.', ex: ['Ele só assume por um tempo.', 'Ele só assume por um tempo.', '', 'Ele não está na fila.', 'Ele não está na fila.'] }
  ]
});
})();
