/* Central de Estudos — Direito Constitucional › Princípios fundamentais. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';
centralAdd({
  id: 'const-principios', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, preâmbulo e arts. 1º a 4º, conferidos no Planalto; posição do STF sobre o preâmbulo e explicações em resumo nosso, conferidas em material de estudo; casos e questões próprios',
  resumo: [
    { t: '🇧🇷 A forma do Brasil', ini: 'o nome do país já conta muita coisa: República Federativa do Brasil.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>O quê</th><th>No Brasil</th><th>O oposto</th></tr></thead><tbody>
      <tr><td><b>Forma de Estado</b></td><td><b>Federação</b></td><td>Estado unitário</td></tr>
      <tr><td><b>Forma de governo</b></td><td><b>República</b></td><td>Monarquia</td></tr>
      <tr><td><b>Sistema de governo</b></td><td><b>Presiden&shy;cialismo</b></td><td>Parlamen&shy;tarismo</td></tr>
      <tr><td><b>Regime político</b></td><td><b>Democracia</b></td><td>Autocracia</td></tr></tbody></table></div>
      <p><b>Federação:</b> há vários entes com <b>autonomia</b>. A união é <b>indissolúvel</b>: ninguém pode sair.</p>
      <p><b>República:</b> o governante é <b>eleito</b>, fica por <b>tempo certo</b> e <b>presta contas</b>.</p>
      <p><b>Democracia semidireta:</b> o povo decide por <b>representantes</b> e também <b>diretamente</b> (plebiscito, referendo e iniciativa popular).</p>
      <p><b>Preâmbulo</b> (o texto de abertura): segundo o STF, <b>não tem força de norma</b>.</p>` },
    { t: '🧱 Fundamentos (art. 1º)', ini: 'fundamento é a base da casa. São cinco.', h: `
      <p><b>SO-CI-DI-VA-PLU:</b></p>
      <ul><li><b>SO</b>berania;</li><li><b>CI</b>dadania;</li><li><b>DI</b>gnidade da pessoa humana;</li><li><b>VA</b>lores sociais do trabalho e da <b>livre iniciativa</b>;</li><li><b>PLU</b>ralismo político.</li></ul>
      <p><b>Soberania:</b> o país não obedece a outro país. É do <b>Estado brasileiro</b>. Estados e municípios têm só <b>autonomia</b>.</p>
      <p><b>Pluralismo político</b> não é só ter vários <b>partidos</b>. É aceitar <b>ideias diferentes</b> na sociedade.</p>
      <p><b>Trabalho e livre iniciativa</b> aparecem <b>juntos</b>: nenhum anula o outro.</p>` },
    { t: '⚖️ Separação dos Poderes (art. 2º)', ini: 'quem faz a lei não é quem julga. Isso evita que alguém mande em tudo.', h: `
      <p><b>São três:</b> Legislativo, Executivo e Judiciário. São <b>independentes e harmônicos</b> entre si.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Poder</th><th>Função típica</th><th>Exemplo de atípica</th></tr></thead><tbody>
      <tr><td><b>Legislativo</b></td><td>Legislar e <b>fiscalizar</b></td><td>Senado <b>julga</b> o presidente</td></tr>
      <tr><td><b>Executivo</b></td><td>Administrar</td><td>Editar <b>medida provisória</b></td></tr>
      <tr><td><b>Judiciário</b></td><td>Julgar</td><td>Fazer <b>concurso</b> para o tribunal</td></tr></tbody></table></div>
      <p><b>Freios e contrapesos:</b> um Poder <b>controla</b> o outro. Exemplo: o presidente <b>veta</b> um projeto, e o Congresso pode <b>derrubar</b> o veto.</p>
      <p><b>É cláusula pétrea.</b> Uma emenda não pode acabar com ela.</p>` },
    { t: '🎯 Objetivos (art. 3º)', ini: 'objetivo é aonde o país quer chegar. Por isso, começa com verbo.', h: `
      <p><b>CON-GA-ER-PRO:</b></p>
      <ul><li><b>CON</b>struir uma sociedade <b>livre, justa e solidária</b>;</li><li><b>GA</b>rantir o desenvolvimento <b>nacional</b>;</li><li><b>ER</b>radicar a pobreza e a marginalização e <b>reduzir</b> as desigualdades sociais e regionais;</li><li><b>PRO</b>mover o bem de todos, sem preconceito.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Fundamento</th><th>Objetivo</th></tr></thead><tbody>
      <tr><td><b>Base</b>: já existe</td><td><b>Meta</b>: buscar</td></tr>
      <tr><td>Substan&shy;tivo: <b>cidadania</b></td><td>Verbo: <b>garantir</b></td></tr></tbody></table></div>
      <p><b>Pegadinha clássica:</b> a pobreza se <b>erradica</b>; a desigualdade se <b>reduz</b>. A prova troca os dois.</p>` },
    { t: '🌎 Relações internacionais (art. 4º)', ini: 'são as regras do Brasil para lidar com os outros países.', h: `
      <p><b>São dez princípios:</b></p>
      <ul><li><b>independência</b> nacional;</li><li>prevalência dos <b>direitos humanos</b>;</li><li><b>autodeterminação</b> dos povos;</li><li><b>não intervenção</b>;</li><li><b>igualdade</b> entre os Estados;</li><li>defesa da <b>paz</b>;</li><li><b>solução pacífica</b> dos conflitos;</li><li><b>repúdio</b> ao terrorismo e ao racismo;</li><li><b>cooperação</b> entre os povos;</li><li>concessão de <b>asilo político</b>.</li></ul>
      <p><b>Autodeterminação:</b> cada povo escolhe o <b>seu próprio</b> governo.</p>
      <p><b>Não confunda:</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Palavra</th><th>Artigo</th></tr></thead><tbody>
      <tr><td><b>Soberania</b></td><td>1º: fundamento</td></tr>
      <tr><td><b>Indepen&shy;dência nacional</b></td><td>4º: relação internacional</td></tr></tbody></table></div>
      <p><b>América Latina:</b> o Brasil busca a integração <b>econômica, política, social e cultural</b>. Os alvos são os povos da América <b>Latina</b>, e não os do mundo todo.</p>` }
  ],
  bizus: ['Federação é o Estado; República é o governo.', 'SO-CI-DI-VA-PLU: os cinco fundamentos.', 'Independentes e harmônicos: um freia o outro.', 'Objetivo começa com verbo.', 'Soberania no 1º; independência no 4º.'],
  jogos: [
    { id: 'zj-j1', tipo: 'liga', t: 'O que é cada um?', op: ['Forma de Estado', 'Forma de governo', 'Sistema de governo'], itens: [
      { q: 'República', r: 1, e: 'O oposto é a monarquia.' }, { q: 'Presidencialismo', r: 2, e: 'O oposto é o parlamentarismo.' }, { q: 'Federação', r: 0, e: 'O oposto é o Estado unitário.' }] },
    { id: 'zj-j2', tipo: 'liga', t: 'É fundamento?', op: ['É', 'Não é'], itens: [
      { q: 'Defesa da paz', r: 1, e: 'É princípio internacional.' }, { q: 'Cidadania', r: 0, e: 'Está no art. 1º.' }] },
    { id: 'zj-j3', tipo: 'liga', t: 'Função típica ou atípica?', op: ['Típica', 'Atípica'], itens: [
      { q: 'O tribunal faz concurso', r: 1, e: 'Ele está administrando.' }, { q: 'O tribunal julga um crime', r: 0, e: 'Julgar é a sua função principal.' }] },
    { id: 'zj-j4', tipo: 'liga', t: 'Erradicar ou reduzir?', op: ['Erradicar', 'Reduzir'], itens: [
      { q: 'Desigualdades regionais', r: 1, e: 'O texto fala em reduzir.' }, { q: 'Pobreza', r: 0, e: 'O texto fala em erradicar.' }] },
    { id: 'zj-j5', tipo: 'liga', t: 'Em qual artigo está?', op: ['1º: fundamento', '4º: internacional'], itens: [
      { q: 'Independência nacional', r: 1, e: 'É relação internacional.' }, { q: 'Soberania', r: 0, e: 'É fundamento.' }] }
  ],
  fonte: {
    a1: { r: 'CF, art. 1º', u: C, t: 'Artigo 1º A República Federativa do Brasil, formada pela <b>união indissolúvel</b> dos Estados e Municípios e do Distrito Federal, constitui-se em Estado Democrático de Direito e tem como <b>fundamentos</b>: I - a <b>soberania</b>; II - a <b>cidadania</b>; III - a <b>dignidade da pessoa humana</b>; IV - os <b>valores sociais do trabalho e da livre iniciativa</b>; V - o <b>pluralismo político</b>. Parágrafo único. Todo o poder emana do povo, que o exerce por meio de <b>representantes eleitos ou diretamente</b>, nos termos desta Constituição.' },
    a2: { r: 'CF, art. 2º', u: C, t: 'Artigo 2º São Poderes da União, <b>independentes e harmônicos</b> entre si, o Legislativo, o Executivo e o Judiciário.' },
    a3: { r: 'CF, art. 3º', u: C, t: 'Artigo 3º Constituem <b>objetivos fundamentais</b> da República Federativa do Brasil: I - <b>construir</b> uma sociedade livre, justa e solidária; II - <b>garantir</b> o desenvolvimento nacional; III - <b>erradicar</b> a pobreza e a marginalização e <b>reduzir</b> as desigualdades sociais e regionais; IV - <b>promover</b> o bem de todos, sem preconceitos de origem, raça, sexo, cor, idade e quaisquer outras formas de discriminação.' },
    a4: { r: 'CF, art. 4º', u: C, t: 'Artigo 4º A República Federativa do Brasil rege-se nas suas <b>relações internacionais</b> pelos seguintes princípios: I - independência nacional; II - prevalência dos direitos humanos; III - autodeterminação dos povos; IV - não-intervenção; V - igualdade entre os Estados; VI - defesa da paz; VII - solução pacífica dos conflitos; VIII - repúdio ao terrorismo e ao racismo; IX - cooperação entre os povos para o progresso da humanidade; X - concessão de asilo político. Parágrafo único. A República Federativa do Brasil buscará a integração <b>econômica, política, social e cultural</b> dos povos da <b>América Latina</b>, visando à formação de uma comunidade latino-americana de nações.' }
  },
  lei: [['a1'], ['a1'], ['a2'], ['a3'], ['a4']],
  subs: [['for', 'Forma do Estado'], ['fun', 'Fundamentos'], ['sep', 'Separação dos Poderes'], ['obj', 'Objetivos'], ['int', 'Relações internacionais']],
  tec: [],
  cards: [
    { id: 'zj-c1', f: 'Forma de Estado, de governo e sistema?', v: '• Estado: <b>federação</b><br>• Governo: <b>república</b><br>• Sistema: <b>presidencialismo</b>' },
    { id: 'zj-c2', f: 'Um estado pode sair da federação?', v: '<b>Não</b><br>A união é <b>indissolúvel</b>' },
    { id: 'zj-c3', f: 'O que é democracia semidireta?', v: 'O povo decide por <b>representantes</b> e <b>diretamente</b>' },
    { id: 'zj-c4', f: 'O preâmbulo tem força de norma?', v: '<b>Não</b>, segundo o STF' },
    { id: 'zj-c5', f: 'Quais são os fundamentos?', v: 'SO-CI-DI-VA-PLU<br>Soberania, cidadania, dignidade, valores do trabalho e da livre iniciativa, pluralismo político' },
    { id: 'zj-c6', f: 'Soberania × autonomia?', v: '• Soberania: do <b>Estado brasileiro</b><br>• Autonomia: dos <b>entes</b>' },
    { id: 'zj-c7', f: 'O que é pluralismo político?', v: 'Aceitar <b>ideias diferentes</b><br>Vai além dos partidos' },
    { id: 'zj-c8', f: 'Função típica × atípica?', v: '• Típica: a <b>principal</b><br>• Atípica: a de <b>outro</b> Poder' },
    { id: 'zj-c9', f: 'O que são freios e contrapesos?', v: 'Um Poder <b>controla</b> o outro' },
    { id: 'zj-c10', f: 'Quais são os objetivos?', v: 'CON-GA-ER-PRO<br>Construir, garantir, erradicar e reduzir, promover' },
    { id: 'zj-c11', f: 'Pobreza e desigualdade: qual verbo?', v: '• Pobreza: <b>erradicar</b><br>• Desigualdade: <b>reduzir</b>' },
    { id: 'zj-c12', f: 'O que é autodeterminação dos povos?', v: 'Cada povo escolhe o <b>seu</b> governo' },
    { id: 'zj-c13', f: 'Independência nacional: qual artigo?', v: '<b>4º</b>: relações internacionais<br>Soberania é o 1º' },
    { id: 'zj-c14', f: 'O Brasil busca integrar quais povos?', v: 'Os da <b>América Latina</b>' },
    { id: 'zj-c15', f: 'Asilo político: é o quê?', v: 'Princípio das <b>relações internacionais</b>' }
  ],
  questoes: [
    { id: 'zj-ce01', b: 'Cebraspe', tipo: 'CE', s: 'for', d: 2, k: 'zj-c1', l: ['a1'], pg: 'c', q: 'A forma de Estado adotada pelo Brasil é a república.', gab: 'E', x: ['república', 'federação'], com: '<b>O correto seria:</b> a república é a forma de <b>governo</b>.' },
    { id: 'zj-ce02', b: 'Cebraspe', tipo: 'CE', s: 'for', d: 3, k: 'zj-c4', q: 'Segundo o STF, o preâmbulo da Constituição não tem força de norma e não serve de parâmetro para declarar uma lei inconstitucional.', gab: 'C', com: 'Ele revela <b>valores</b>, mas não obriga.' },
    { id: 'zj-ce03', b: 'Cebraspe', tipo: 'CE', s: 'for', d: 3, k: 'zj-c3', l: ['a1'], pg: 'x', q: 'No Brasil, o povo exerce o poder somente por meio de representantes eleitos.', gab: 'E', x: ['somente por meio de representantes eleitos', 'por meio de representantes eleitos ou diretamente'], com: '<b>O correto seria:</b> o plebiscito é um exemplo de decisão <b>direta</b>.' },
    { id: 'zj-ce04', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 3, k: 'zj-c7', l: ['a1'], pg: 't', q: 'O pluralismo partidário é um dos fundamentos da República.', gab: 'E', x: ['partidário', 'político'], com: '<b>O correto seria:</b> o termo usado na Constituição é <b>mais amplo</b>, pois abrange as várias ideias da sociedade.' },
    { id: 'zj-ce05', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 3, k: 'zj-c6', l: ['a1'], q: 'Os estados-membros têm autonomia, mas não soberania.', gab: 'C', com: 'A soberania é da <b>República Federativa do Brasil</b>.' },
    { id: 'zj-ce06', b: 'Cebraspe', tipo: 'CE', s: 'sep', d: 3, k: 'zj-c8', l: ['a2'], q: 'Quando um tribunal realiza concurso para os seus servidores, exerce função atípica.', gab: 'C', com: 'Ele está <b>administrando</b>, e não julgando.' },
    { id: 'zj-ce07', b: 'Cebraspe', tipo: 'CE', s: 'obj', d: 3, k: 'zj-c11', l: ['a3'], pg: 'i', q: 'Constitui objetivo fundamental da República reduzir a pobreza e erradicar as desigualdades regionais.', gab: 'E', x: ['reduzir a pobreza e erradicar as desigualdades regionais', 'erradicar a pobreza e reduzir as desigualdades regionais'], com: '<b>O correto seria:</b> a troca dos <b>verbos</b> é uma pegadinha comum.' },
    { id: 'zj-ce08', b: 'Cebraspe', tipo: 'CE', s: 'int', d: 3, k: 'zj-c13', l: ['a4'], pg: 'c', q: 'A independência nacional é um dos fundamentos da República.', gab: 'E', x: ['fundamentos da República', 'princípios das relações internacionais do Brasil'], com: '<b>O correto seria:</b> o fundamento parecido é a <b>soberania</b>.' },
    { id: 'zj-ce09', b: 'Cebraspe', tipo: 'CE', s: 'int', d: 3, k: 'zj-c15', l: ['a4'], q: 'A concessão de asilo político é um dos princípios que regem as relações internacionais do Brasil.', gab: 'C', com: 'Está no <b>art. 4º, X</b>.' },
    { id: 'zj-fgv01', b: 'FGV', tipo: 'ME', s: 'for', d: 3, k: 'zj-c2', l: ['a1'], pg: 'c-ccc', q: 'Um movimento propõe que um estado do Sul faça uma votação para deixar de fazer parte do Brasil. Segundo a Constituição, essa separação é:',
      alt: ['permitida, por plebiscito no estado;', 'proibida, mesmo com o apoio da população;', 'permitida, por lei estadual;', 'permitida, com autorização do Congresso;', 'permitida, por ser o estado soberano.'], gab: 1, com: 'A união é <b>indissolúvel</b>.', ex: ['O plebiscito não afasta a proibição.', '', 'O estado não tem esse poder.', 'A Constituição não prevê essa autorização.', 'O estado tem só autonomia.'] },
    { id: 'zj-fgv02', b: 'FGV', tipo: 'ME', s: 'sep', d: 3, k: 'zj-c9', l: ['a2'], pg: 'cccc-', q: 'O presidente vetou um projeto de lei. Depois, o Congresso derrubou o veto. Esses dois atos mostram:',
      alt: ['a quebra da separação dos Poderes;', 'a superioridade do Legislativo;', 'a função atípica de julgar;', 'a forma federativa de Estado;', 'o sistema de freios e contrapesos.'], gab: 4, com: 'Um Poder <b>controla</b> o outro.', ex: ['Os dois atos são previstos na Constituição.', 'Os Poderes são independentes e harmônicos.', 'Ninguém julgou no caso.', 'Ela trata da divisão entre os entes.', ''] },
    { id: 'zj-fgv03', b: 'FGV', tipo: 'ME', s: 'int', d: 3, k: 'zj-c12', l: ['a4'], pg: 'cc-cc', q: 'Um país vizinho escolheu, por votação livre, um novo modelo de governo. O Brasil declarou que respeita a escolha daquele povo. O princípio mais ligado a essa postura é:',
      alt: ['a concessão de asilo político;', 'o pluralismo político;', 'a autodeterminação dos povos;', 'o repúdio ao terrorismo;', 'a defesa do desenvolvimento nacional.'], gab: 2, com: 'Cada povo escolhe o <b>seu próprio</b> governo.', ex: ['Ela trata de pessoa perseguida.', 'Ele é fundamento interno da República.', '', 'O caso não trata de terrorismo.', 'Isso é objetivo da República.'] },
    { id: 'zj-fgv04', b: 'FGV', tipo: 'ME', s: 'obj', d: 3, k: 'zj-c10', l: ['a3'], pg: '-cccc', q: 'Um professor pediu aos alunos um exemplo de objetivo fundamental da República. A resposta correta é:',
      alt: ['garantir o desenvolvimento nacional;', 'a dignidade da pessoa humana;', 'a defesa da paz;', 'o pluralismo político;', 'a cidadania.'], gab: 0, com: 'Os objetivos começam com <b>verbo</b>.', ex: ['', 'Ela é fundamento.', 'Ela é princípio internacional.', 'Ele é fundamento.', 'Ela é fundamento.'] },
    { id: 'zj-fgv05', b: 'FGV', tipo: 'ME', s: 'int', d: 3, k: 'zj-c14', l: ['a4'], pg: 'ccc-c', q: 'O Brasil assinou um acordo para aproximar a cultura e a economia de povos da região. Segundo a Constituição, a integração que o país deve buscar é a dos povos:',
      alt: ['de todo o mundo;', 'da América do Norte;', 'de língua portuguesa;', 'da América Latina;', 'só dos países que fazem fronteira com o Brasil.'], gab: 3, com: 'Está no <b>parágrafo único</b> do art. 4º.', ex: ['O texto cita uma região certa.', 'O texto cita outra região.', 'O texto não usa esse critério.', '', 'O texto é mais amplo.'] },
    { id: 'zj-fgv06', b: 'FGV', tipo: 'ME', s: 'fun', d: 3, k: 'zj-c5', l: ['a1'], pg: 'c-ccc', q: 'Uma empresa defende que a livre iniciativa autoriza ignorar os direitos dos seus empregados. A tese está errada porque a Constituição:',
      alt: ['proíbe a atividade econômica privada;', 'põe os valores sociais do trabalho ao lado da livre iniciativa, como fundamento;', 'só protege o trabalho do servidor público;', 'trata a livre iniciativa como objetivo futuro;', 'trata o trabalho como princípio internacional.'], gab: 1, com: 'O mesmo inciso reúne os <b>dois valores</b>.', ex: ['A livre iniciativa é protegida.', '', 'A proteção é geral.', 'Ela é fundamento.', 'Ele é fundamento.'] },
    { id: 'zj-fgv07', b: 'FGV', tipo: 'ME', s: 'sep', d: 3, k: 'zj-c8', l: ['a2'], pg: 'cccc-', q: 'O presidente da República editou uma medida provisória, que tem força de lei. Ao fazer isso, o Poder Executivo exerceu:',
      alt: ['função típica de administrar;', 'função típica de julgar;', 'invasão ilegal de outro Poder;', 'controle externo;', 'função atípica de legislar.'], gab: 4, com: '<b>Legislar</b> é a função principal de outro Poder.', ex: ['Ele criou uma norma com força de lei.', 'Ninguém foi julgado.', 'A Constituição permite esse ato.', 'O controle externo é do Congresso.', ''] },
    { id: 'zj-fcc01', b: 'FCC', tipo: 'ME', s: 'fun', d: 2, k: 'zj-c5', l: ['a1'], pg: 'cc-cc', q: 'É fundamento da República Federativa do Brasil',
      alt: ['a defesa da paz.', 'a erradicação da pobreza.', 'a cidadania.', 'a igualdade entre os Estados.', 'a garantia do desenvolvimento nacional.'], gab: 2, com: 'A lista está no <b>art. 1º</b>.', ex: ['É princípio internacional.', 'É objetivo.', '', 'É princípio internacional.', 'É objetivo.'] },
    { id: 'zj-fcc02', b: 'FCC', tipo: 'ME', s: 'sep', d: 2, k: 'zj-c9', l: ['a2'], pg: '-cccc', q: 'Segundo a Constituição, os Poderes da União são, entre si,',
      alt: ['independentes e harmônicos.', 'independentes e isolados.', 'hierarquizados.', 'subordinados e unidos.', 'soberanos.'], gab: 0, com: 'Há <b>equilíbrio</b>, e não hierarquia.', ex: ['', 'Eles devem atuar em harmonia.', 'Não há hierarquia entre eles.', 'Não há subordinação.', 'A soberania é da República.'] },
    { id: 'zj-fcc03', b: 'FCC', tipo: 'ME', s: 'int', d: 3, k: 'zj-c13', l: ['a4'], pg: 'ccc-c', q: 'Rege as relações internacionais do Brasil o princípio',
      alt: ['da soberania.', 'da construção de uma sociedade solidária.', 'do pluralismo político.', 'da não intervenção.', 'da livre iniciativa.'], gab: 3, com: 'A lista está no <b>art. 4º</b>.', ex: ['É fundamento.', 'É objetivo.', 'É fundamento.', '', 'Está entre os fundamentos.'] },
    { id: 'zj-fcc04', b: 'FCC', tipo: 'ME', s: 'obj', d: 2, k: 'zj-c10', l: ['a3'], pg: 'c-ccc', q: 'Construir uma sociedade livre, justa e solidária é',
      alt: ['fundamento da República.', 'objetivo fundamental da República.', 'direito individual.', 'competência só dos municípios.', 'princípio das relações internacionais.'], gab: 1, com: 'É uma <b>meta</b> do país.', ex: ['Os fundamentos são outros cinco.', '', 'Está entre os princípios fundamentais.', 'O dever é da República.', 'A lista do art. 4º é outra.'] },
    { id: 'zj-fcc05', b: 'FCC', tipo: 'ME', s: 'for', d: 2, k: 'zj-c1', l: ['a1'], pg: 'cccc-', q: 'A forma e o sistema de governo adotados no Brasil são, nesta ordem,',
      alt: ['federação e república.', 'monarquia e parlamentarismo.', 'república e parlamentarismo.', 'presidencialismo e república.', 'república e presidencialismo.'], gab: 4, com: 'A <b>federação</b> é a forma de Estado.', ex: ['A federação não é forma de governo.', 'O Brasil não adota nenhum dos dois.', 'O sistema é outro.', 'A ordem está invertida.', ''] },
    { id: 'zj-fcc06', b: 'FCC', tipo: 'ME', s: 'int', d: 3, k: 'zj-c12', l: ['a4'], pg: 'cc-cc', q: 'Não é princípio das relações internacionais do Brasil',
      alt: ['a prevalência dos direitos humanos.', 'a solução pacífica dos conflitos.', 'a dignidade da pessoa humana.', 'a autodeterminação dos povos.', 'a cooperação entre os povos.'], gab: 2, com: 'A alternativa certa é <b>fundamento</b>.', ex: ['É princípio do art. 4º.', 'É princípio do art. 4º.', '', 'É princípio do art. 4º.', 'É princípio do art. 4º.'] },
    { id: 'zj-fcc07', b: 'FCC', tipo: 'ME', s: 'fun', d: 3, k: 'zj-c6', l: ['a1'], pg: '-cccc', q: 'O poder que faz o Estado brasileiro não se submeter a outro Estado é a',
      alt: ['soberania.', 'autonomia.', 'cidadania.', 'harmonia.', 'cooperação.'], gab: 0, com: 'É o <b>primeiro</b> fundamento.', ex: ['', 'Ela é dos entes da Federação.', 'Ela trata da participação das pessoas.', 'Ela trata dos Poderes.', 'Ela trata da relação entre os povos.'] },
    { id: 'zj-fcc08', b: 'FCC', tipo: 'ME', s: 'for', d: 1, k: 'zj-c3', l: ['a1'], pg: 'ccc-c', q: 'Segundo a Constituição, todo o poder emana',
      alt: ['dos estados.', 'do presidente da República.', 'do Congresso Nacional.', 'do povo.', 'do Supremo Tribunal Federal.'], gab: 3, com: 'O povo o exerce por <b>representantes</b> ou diretamente.', ex: ['Eles são entes da Federação.', 'Ele exerce o poder em nome do povo.', 'Ele representa o povo e os estados.', '', 'Ele guarda a Constituição.'] }
  ]
});
})();
