/* Central de Estudos — Direito Constitucional › Funções essenciais à Justiça. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';
centralAdd({
  id: 'const-funcoes', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, arts. 127 a 135, conferidos no Planalto; explicações em resumo nosso, conferidas em material de estudo; casos e questões próprios',
  resumo: [
    { t: '🧭 Quem são', ini: 'o juiz só age quando alguém pede. Estas instituições levam os pedidos até ele.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Instituição</th><th>Defende</th></tr></thead><tbody>
      <tr><td><b>Ministério Público</b></td><td>A <b>sociedade</b></td></tr>
      <tr><td><b>Advocacia Pública</b></td><td>O <b>Estado</b> (União, estados, DF)</td></tr>
      <tr><td><b>Defensoria Pública</b></td><td>Os <b>necessi&shy;tados</b></td></tr>
      <tr><td><b>Advocacia</b> privada</td><td>O <b>cliente</b></td></tr></tbody></table></div>
      <p><b>Nenhuma delas é do Judiciário.</b> Elas também não são um quarto Poder.</p>
      <p><b>Três princípios do Ministério Público e da Defensoria:</b></p>
      <ul><li><b>unidade:</b> formam um só corpo;</li><li><b>indivisibilidade:</b> um membro pode substituir o outro;</li><li><b>independência funcional:</b> ninguém manda no que o membro decide no processo.</li></ul>
      <p><b>Advocacia Pública</b> não tem esses princípios na Constituição.</p>` },
    { t: '⚖️ Ministério Público: organização', ini: 'há um Ministério Público da União e um em cada estado.', h: `
      <p><b>O da União tem quatro ramos:</b> <b>Federal</b>, do <b>Trabalho</b>, <b>Militar</b> e do <b>Distrito Federal e Territórios</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Chefe da União (PGR)</th><th>Chefe no estado (PGJ)</th></tr></thead><tbody>
      <tr><td><b>Escolha</b></td><td>Presidente, com o <b>Senado</b></td><td>Gover&shy;nador, em <b>lista tríplice</b></td></tr>
      <tr><td><b>Mandato</b></td><td><b>2 anos</b></td><td><b>2 anos</b></td></tr>
      <tr><td><b>Recondução</b></td><td><b>Permitida</b>, sem dizer quantas</td><td>Só <b>uma</b></td></tr>
      <tr><td><b>Destituição</b></td><td>Presidente, com maioria absoluta do <b>Senado</b></td><td>Maioria absoluta da <b>Assem&shy;bleia</b></td></tr></tbody></table></div>
      <p><b>O PGR</b> deve ser da <b>carreira</b> e ter mais de <b>35 anos</b>.</p>
      <p><b>CNMP:</b> <b>14</b> membros, mandato de 2 anos. Quem preside é o <b>PGR</b>. Ele controla a parte <b>administrativa</b> e os deveres dos membros.</p>` },
    { t: '📋 Ministério Público: funções e regras', ini: 'o Ministério Público acusa em crimes, mas faz muito mais que isso.', h: `
      <p><b>O que faz:</b></p>
      <ul><li>promove a <b>ação penal pública</b>, de forma <b>privativa</b>;</li><li>conduz o <b>inquérito civil</b> e propõe a <b>ação civil pública</b>;</li><li>controla a <b>atividade policial</b> (controle <b>externo</b>);</li><li>defende os direitos dos <b>povos indígenas</b>.</li></ul>
      <p><b>Ação civil pública não é só dele.</b> Outros também podem propor.</p>
      <p><b>Não pode:</b> representar ou dar consultoria a <b>entidade pública</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Garantias</th><th>Proibições</th></tr></thead><tbody>
      <tr><td><b>Vitali&shy;ciedade</b>, após 2 anos</td><td><b>Advogar</b></td></tr>
      <tr><td><b>Inamovi&shy;bilidade</b></td><td>Atividade <b>político-partidária</b></td></tr>
      <tr><td><b>Irreduti&shy;bilidade</b></td><td>Receber <b>honorários</b></td></tr></tbody></table></div>
      <p><b>Outro cargo público?</b> Só <b>um</b> de magistério.</p>` },
    { t: '🏛️ Advocacia Pública', ini: 'o governo também precisa de advogado. São os advogados públicos.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>AGU</th><th>Procu&shy;radorias dos estados e do DF</th></tr></thead><tbody>
      <tr><td><b>Defende</b></td><td>A <b>União</b></td><td>O <b>estado</b> ou o DF</td></tr>
      <tr><td><b>Dá consultoria</b></td><td>Só ao <b>Executivo</b></td><td>À unidade federada</td></tr></tbody></table></div>
      <p><b>Cuidado:</b> a AGU <b>representa</b> a União inteira (os três Poderes), mas só <b>aconselha</b> o Executivo.</p>
      <p><b>Chefe da AGU:</b> o presidente escolhe <b>livremente</b>. Precisa ter mais de <b>35 anos</b>, e <b>não</b> precisa ser da carreira nem passar pelo Senado.</p>
      <p><b>Dívida de tributo da União:</b> quem cobra é a <b>Procuradoria-Geral da Fazenda Nacional</b>.</p>
      <p><b>Procurador do estado:</b> concurso, com a <b>OAB</b> em todas as fases, e <b>estabilidade</b> após <b>3 anos</b>.</p>
      <p><b>Estabilidade não é vitaliciedade.</b> O advogado público não é vitalício.</p>` },
    { t: '🤲 Advocacia e Defensoria', ini: 'quem não pode pagar advogado tem direito a um de graça.', h: `
      <p><b>Advogado:</b> é <b>indispensável</b> à Justiça e <b>inviolável</b> pelo que diz no trabalho, <b>nos limites da lei</b>.</p>
      <p><b>Nem sempre é obrigatório:</b> o <i>habeas corpus</i>, por exemplo, dispensa advogado.</p>
      <p><b>Defensoria Pública:</b></p>
      <ul><li>defende os <b>necessitados</b>, de forma <b>integral e gratuita</b>;</li><li>atua na Justiça e <b>fora dela</b>;</li><li>defende direitos <b>individuais e coletivos</b>;</li><li>tem <b>autonomia</b> e faz a própria proposta de orçamento.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Promotor</th><th>Defensor</th></tr></thead><tbody>
      <tr><td><b>Vitalício?</b></td><td><b>Sim</b></td><td><b>Não</b></td></tr>
      <tr><td><b>Inamovível?</b></td><td><b>Sim</b></td><td><b>Sim</b></td></tr>
      <tr><td><b>Advoga por fora?</b></td><td><b>Não</b></td><td><b>Não</b></td></tr></tbody></table></div>` }
  ],
  bizus: ['Essenciais à Justiça, mas fora do Judiciário.', 'PGR passa pelo Senado; PGJ vem de lista tríplice.', 'Ação penal pública é privativa; ação civil pública, não.', 'AGU: representa a União, aconselha o Executivo.', 'Defensor é inamovível, mas não é vitalício.'],
  jogos: [
    { id: 'zt-j1', tipo: 'liga', t: 'Quem defende?', op: ['Ministério Público', 'Advocacia Pública', 'Defensoria'], itens: [
      { q: 'A sociedade', r: 0, e: 'É a sua missão.' }, { q: 'A pessoa sem dinheiro para advogado', r: 2, e: 'De forma gratuita.' }, { q: 'O estado, em um processo', r: 1, e: 'Pela procuradoria.' }] },
    { id: 'zt-j2', tipo: 'liga', t: 'PGR ou chefe no estado?', op: ['PGR', 'Chefe no estado'], itens: [
      { q: 'Vem de lista tríplice', r: 1, e: 'O governador escolhe um dos três.' }, { q: 'O Senado aprova', r: 0, e: 'Por maioria absoluta.' }] },
    { id: 'zt-j3', tipo: 'liga', t: 'O promotor pode?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Advogar nas horas vagas', r: 1, e: 'A Constituição proíbe.' }, { q: 'Dar aula em uma universidade pública', r: 0, e: 'É a exceção do magistério.' }] },
    { id: 'zt-j4', tipo: 'liga', t: 'A AGU faz?', op: ['Faz', 'Não faz'], itens: [
      { q: 'Consultoria jurídica ao Judiciário', r: 1, e: 'A consultoria é só para o Executivo.' }, { q: 'Defender a União na Justiça', r: 0, e: 'É a representação judicial.' }] },
    { id: 'zt-j5', tipo: 'liga', t: 'O defensor público tem?', op: ['Tem', 'Não tem'], itens: [
      { q: 'Vitaliciedade', r: 1, e: 'Ela é de juízes e promotores.' }, { q: 'Inamovibilidade', r: 0, e: 'Está no art. 134, § 1º.' }] }
  ],
  fonte: {
    m127: { r: 'CF, art. 127, caput e §§ 1º e 2º', u: C, t: 'Artigo 127. O Ministério Público é instituição <b>permanente</b>, essencial à função jurisdicional do Estado, incumbindo-lhe a defesa da <b>ordem jurídica, do regime democrático e dos interesses sociais e individuais indisponíveis</b>. § 1º São princípios institucionais do Ministério Público a <b>unidade, a indivisibilidade e a independência funcional</b>. § 2º Ao Ministério Público é assegurada <b>autonomia funcional e administrativa</b> […]' },
    m128: { r: 'CF, art. 128, I e §§ 1º a 4º', u: C, t: 'I - o Ministério Público da União, que compreende: a) o Ministério Público <b>Federal</b>; b) o Ministério Público do <b>Trabalho</b>; c) o Ministério Público <b>Militar</b>; d) o Ministério Público do <b>Distrito Federal e Territórios</b>; […] § 1º O Ministério Público da União tem por chefe o <b>Procurador-Geral da República</b>, nomeado pelo Presidente da República dentre integrantes da <b>carreira</b>, maiores de <b>trinta e cinco anos</b>, após a aprovação de seu nome pela <b>maioria absoluta</b> dos membros do <b>Senado</b> Federal, para mandato de dois anos, <b>permitida a recondução</b>. § 2º A destituição do Procurador-Geral da República, por iniciativa do Presidente da República, deverá ser precedida de autorização da maioria absoluta do Senado Federal. § 3º Os Ministérios Públicos dos Estados e o do Distrito Federal e Territórios formarão <b>lista tríplice</b> […], para mandato de dois anos, permitida <b>uma recondução</b>. § 4º […] poderão ser destituídos por deliberação da maioria absoluta do <b>Poder Legislativo</b> […]' },
    m128b: { r: 'CF, art. 128, § 5º, I e II', u: C, t: 'I - as seguintes garantias: a) <b>vitaliciedade</b>, após <b>dois anos</b> de exercício, não podendo perder o cargo senão por sentença judicial transitada em julgado; b) <b>inamovibilidade</b>, salvo por motivo de interesse público […]; c) <b>irredutibilidade</b> de subsídio […]; II - as seguintes vedações: a) receber […] <b>honorários</b>, percentagens ou custas processuais; b) exercer a <b>advocacia</b>; c) participar de sociedade comercial, na forma da lei; d) exercer, ainda que em disponibilidade, qualquer outra função pública, salvo <b>uma de magistério</b>; e) exercer atividade <b>político-partidária</b>;' },
    m129: { r: 'CF, art. 129, I, III, V, VII, IX e § 1º', u: C, t: 'Artigo 129. São funções institucionais do Ministério Público: I - promover, <b>privativamente</b>, a <b>ação penal pública</b>, na forma da lei; […] III - promover o <b>inquérito civil</b> e a <b>ação civil pública</b> […]; V - defender judicialmente os direitos e interesses das populações indígenas; […] VII - exercer o <b>controle externo da atividade policial</b> […]; IX - […] sendo-lhe <b>vedada a representação judicial e a consultoria jurídica de entidades públicas</b>. § 1º A legitimação do Ministério Público para as ações civis previstas neste artigo <b>não impede a de terceiros</b> […]' },
    m130: { r: 'CF, art. 130-A, caput, I e § 2º', u: C, t: 'Artigo 130-A. O Conselho Nacional do Ministério Público compõe-se de <b>quatorze membros</b> […], para um mandato de <b>dois anos</b>, admitida uma recondução, sendo: I - o <b>Procurador-Geral da República, que o preside</b>; […] § 2º Compete ao Conselho Nacional do Ministério Público o controle da atuação <b>administrativa e financeira</b> do Ministério Público e do cumprimento dos <b>deveres funcionais</b> de seus membros […]' },
    m131: { r: 'CF, art. 131, caput e §§ 1º e 3º', u: C, t: 'Artigo 131. A Advocacia-Geral da União é a instituição que, diretamente ou através de órgão vinculado, <b>representa a União</b>, judicial e extrajudicialmente, cabendo-lhe […] as atividades de <b>consultoria</b> e assessoramento jurídico do <b>Poder Executivo</b>. § 1º A Advocacia-Geral da União tem por chefe o Advogado-Geral da União, de <b>livre nomeação</b> pelo Presidente da República dentre cidadãos maiores de <b>trinta e cinco anos</b> […]. § 3º Na execução da <b>dívida ativa de natureza tributária</b>, a representação da União cabe à <b>Procuradoria-Geral da Fazenda Nacional</b> […]' },
    m132: { r: 'CF, art. 132', u: C, t: 'Artigo 132. Os <b>Procuradores dos Estados e do Distrito Federal</b>, organizados em carreira, na qual o ingresso dependerá de <b>concurso público</b> de provas e títulos, com a participação da <b>Ordem dos Advogados do Brasil</b> em todas as suas fases, exercerão a representação judicial e a consultoria jurídica das respectivas unidades federadas. Parágrafo único. Aos procuradores referidos neste artigo é assegurada <b>estabilidade após três anos</b> de efetivo exercício […]' },
    m133: { r: 'CF, art. 133', u: C, t: 'Artigo 133. O advogado é <b>indispensável</b> à administração da justiça, sendo <b>inviolável</b> por seus atos e manifestações no exercício da profissão, <b>nos limites da lei</b>.' },
    m134: { r: 'CF, art. 134, caput e §§ 1º, 2º e 4º', u: C, t: 'Artigo 134. A Defensoria Pública é instituição permanente […], incumbindo-lhe […] a orientação jurídica, a promoção dos <b>direitos humanos</b> e a defesa, em todos os graus, <b>judicial e extrajudicial</b>, dos direitos <b>individuais e coletivos</b>, de forma <b>integral e gratuita</b>, aos <b>necessitados</b> […]. § 1º […] assegurada a seus integrantes a garantia da <b>inamovibilidade</b> e <b>vedado o exercício da advocacia</b> fora das atribuições institucionais. § 2º Às Defensorias Públicas Estaduais são asseguradas <b>autonomia funcional e administrativa</b> e a iniciativa de sua proposta orçamentária […]. § 4º São princípios institucionais da Defensoria Pública a <b>unidade, a indivisibilidade e a independência funcional</b> […]' }
  },
  lei: [['m127'], ['m128', 'm130'], ['m129', 'm128b'], ['m131', 'm132'], ['m133', 'm134']],
  subs: [['qui', 'Quem são'], ['org', 'MP: organização'], ['fun', 'MP: funções e regras'], ['adv', 'Advocacia Pública'], ['def', 'Advocacia e Defensoria']],
  tec: [],
  cards: [
    { id: 'zt-c1', f: 'As funções essenciais são do Judiciário?', v: '<b>Não</b>' },
    { id: 'zt-c2', f: 'Três princípios do MP e da Defensoria?', v: 'Unidade, indivisibilidade e independência funcional' },
    { id: 'zt-c3', f: 'Ramos do Ministério Público da União?', v: 'Federal, Trabalho, Militar e DF' },
    { id: 'zt-c4', f: 'Como se escolhe o PGR?', v: 'Presidente, com maioria absoluta do <b>Senado</b><br>Da carreira, mais de 35 anos' },
    { id: 'zt-c5', f: 'Como se escolhe o chefe do MP estadual?', v: '<b>Lista tríplice</b>, pelo governador<br>Só <b>uma</b> recondução' },
    { id: 'zt-c6', f: 'Quem preside o CNMP? Quantos membros?', v: 'O <b>PGR</b><br><b>14</b> membros' },
    { id: 'zt-c7', f: 'Ação penal pública × ação civil pública?', v: '• Penal: <b>privativa</b> do MP<br>• Civil: outros também podem' },
    { id: 'zt-c8', f: 'O MP pode dar consultoria a órgão público?', v: '<b>Não</b>' },
    { id: 'zt-c9', f: 'Promotor pode ter outra função?', v: 'Só <b>uma</b> de magistério' },
    { id: 'zt-c10', f: 'AGU: representa quem? Aconselha quem?', v: '• Representa: a <b>União</b><br>• Aconselha: o <b>Executivo</b>' },
    { id: 'zt-c11', f: 'Como se escolhe o chefe da AGU?', v: '<b>Livre</b> escolha do presidente<br>Sem Senado' },
    { id: 'zt-c12', f: 'Quem cobra tributo da União na Justiça?', v: 'Procuradoria-Geral da <b>Fazenda Nacional</b>' },
    { id: 'zt-c13', f: 'Procurador do estado: qual garantia?', v: '<b>Estabilidade</b> após 3 anos<br>Não é vitalício' },
    { id: 'zt-c14', f: 'O advogado é sempre obrigatório?', v: '<b>Não</b><br>O <i>habeas corpus</i> dispensa' },
    { id: 'zt-c15', f: 'Defensor: vitalício ou inamovível?', v: 'Só <b>inamovível</b>' },
    { id: 'zt-c16', f: 'Onde e para quem atua a Defensoria?', v: '<b>Necessitados</b><br>Na Justiça e fora dela' }
  ],
  questoes: [
    { id: 'zt-ce01', b: 'Cebraspe', tipo: 'CE', s: 'qui', d: 2, k: 'zt-c1', l: ['m127'], pg: 'c', q: 'O Ministério Público é órgão do Poder Judiciário.', gab: 'E', x: ['é órgão do Poder Judiciário', 'não integra o Poder Judiciário'], com: '<b>O correto seria:</b> ele é <b>essencial</b> à Justiça, mas é uma instituição própria.' },
    { id: 'zt-ce02', b: 'Cebraspe', tipo: 'CE', s: 'qui', d: 3, k: 'zt-c2', l: ['m134'], q: 'A unidade, a indivisibilidade e a independência funcional são princípios institucionais também da Defensoria Pública.', gab: 'C', com: 'A Constituição repete os princípios do <b>Ministério Público</b>.' },
    { id: 'zt-ce03', b: 'Cebraspe', tipo: 'CE', s: 'org', d: 3, k: 'zt-c5', l: ['m128'], pg: 'x', q: 'O chefe do Ministério Público estadual tem mandato de dois anos, sem limite de reconduções.', gab: 'E', x: ['sem limite de reconduções', 'permitida uma recondução'], com: '<b>O correto seria:</b> para o <b>PGR</b>, a Constituição não fixa o número.' },
    { id: 'zt-ce04', b: 'Cebraspe', tipo: 'CE', s: 'org', d: 3, k: 'zt-c4', l: ['m128'], q: 'A destituição do procurador-geral da República pelo presidente depende de autorização da maioria absoluta do Senado Federal.', gab: 'C', com: 'A nomeação também passa pelo <b>Senado</b>.' },
    { id: 'zt-ce05', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 3, k: 'zt-c7', l: ['m129'], pg: 'r', q: 'A ação civil pública é privativa do Ministério Público.', gab: 'E', x: ['privativa', 'função, mas não exclusividade,'], com: '<b>O correto seria:</b> privativa é a <b>ação penal pública</b>.' },
    { id: 'zt-ce06', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 3, k: 'zt-c8', l: ['m129'], pg: 'i', q: 'O Ministério Público pode prestar consultoria jurídica a entidade pública.', gab: 'E', x: ['pode', 'não pode'], com: '<b>O correto seria:</b> essa tarefa é da <b>Advocacia Pública</b>.' },
    { id: 'zt-ce07', b: 'Cebraspe', tipo: 'CE', s: 'adv', d: 3, k: 'zt-c10', l: ['m131'], q: 'A Advocacia-Geral da União representa em juízo os três Poderes da União, mas presta consultoria jurídica só ao Poder Executivo.', gab: 'C', com: '<b>Representar</b> e <b>aconselhar</b> têm alcances diferentes.' },
    { id: 'zt-ce08', b: 'Cebraspe', tipo: 'CE', s: 'adv', d: 3, k: 'zt-c13', l: ['m132'], pg: 't', q: 'Ao procurador do estado é assegurada vitaliciedade após três anos de efetivo exercício.', gab: 'E', x: ['vitaliciedade', 'estabilidade'], com: '<b>O correto seria:</b> a vitaliciedade é de <b>juízes</b> e <b>promotores</b>.' },
    { id: 'zt-ce09', b: 'Cebraspe', tipo: 'CE', s: 'def', d: 3, k: 'zt-c15', l: ['m134'], q: 'O defensor público tem a garantia da inamovibilidade.', gab: 'C', com: 'Ele <b>não</b> tem vitaliciedade.' },
    { id: 'zt-fgv01', b: 'FGV', tipo: 'ME', s: 'adv', d: 3, k: 'zt-c11', l: ['m131'], pg: 'cccc-', q: 'O presidente quer nomear como Advogada-Geral da União uma professora de Direito de 40 anos que nunca foi da carreira. A nomeação é:',
      alt: ['inválida, pois ela não é da carreira;', 'válida, só depois de aprovação do Senado;', 'inválida, pois a idade mínima é 45;', 'válida, só se o STF concordar;', 'válida, pois a escolha é livre.'], gab: 4, com: 'Exige-se notável saber jurídico e <b>mais de 35 anos</b>.', ex: ['Essa exigência é do PGR.', 'O Senado não participa.', 'A idade mínima é menor.', 'O STF não participa.', ''] },
    { id: 'zt-fgv02', b: 'FGV', tipo: 'ME', s: 'def', d: 3, k: 'zt-c16', l: ['m134'], pg: 'cc-cc', q: 'Moradores pobres de uma vila querem um acordo com a companhia de água, sem processo. A Defensoria Pública:',
      alt: ['não pode, pois só defende uma pessoa por vez;', 'não pode, pois só atua em processo;', 'pode atuar, pois também age fora da Justiça;', 'pode, se cada morador pagar uma taxa;', 'não pode, pois isso é da AGU.'], gab: 2, com: 'Ela defende direitos <b>individuais e coletivos</b>.', ex: ['Ela defende direitos coletivos.', 'A atuação extrajudicial é prevista.', '', 'O serviço é gratuito.', 'A AGU defende a União.'] },
    { id: 'zt-fgv03', b: 'FGV', tipo: 'ME', s: 'fun', d: 3, k: 'zt-c9', l: ['m128b'], pg: '-cccc', q: 'Um promotor de Justiça quer aumentar a renda. Entre as opções abaixo, a Constituição permite:',
      alt: ['dar aulas em uma universidade pública;', 'receber honorários nos processos;', 'advogar para amigos;', 'ser candidato por um partido;', 'ocupar um cargo no governo.'], gab: 0, com: 'A exceção é de <b>uma</b> função.', ex: ['', 'É proibido.', 'A advocacia é proibida.', 'A atividade partidária é proibida.', 'Só o magistério é permitido.'] },
    { id: 'zt-fgv04', b: 'FGV', tipo: 'ME', s: 'org', d: 3, k: 'zt-c5', l: ['m128'], pg: 'ccc-c', q: 'O mandato da chefe do Ministério Público de um estado vai acabar. O nome de quem vai substituí-la será:',
      alt: ['escolhido pelo presidente da República;', 'eleito pelo povo;', 'escolhido pelo Senado;', 'escolhido pelo governador, em lista tríplice;', 'definido pelo Tribunal de Justiça.'], gab: 3, com: 'A lista é formada só por membros da <b>carreira</b>.', ex: ['Ele escolhe o PGR.', 'Não há eleição popular.', 'Ele aprova o PGR.', '', 'Ele não participa.'] },
    { id: 'zt-fgv05', b: 'FGV', tipo: 'ME', s: 'adv', d: 3, k: 'zt-c12', l: ['m131'], pg: 'c-ccc', q: 'A União quer cobrar na Justiça um imposto que uma empresa não pagou. A representação da União cabe:',
      alt: ['ao Ministério Público Federal;', 'à Procuradoria-Geral da Fazenda Nacional;', 'à Defensoria Pública da União;', 'à Receita Federal;', 'ao Tribunal de Contas da União.'], gab: 1, com: 'A dívida é <b>tributária</b>.', ex: ['Ele não representa entidade pública.', '', 'Ela defende os necessitados.', 'Ela fiscaliza e não atua em juízo.', 'Ele não cobra tributo.'] },
    { id: 'zt-fgv06', b: 'FGV', tipo: 'ME', s: 'qui', d: 3, k: 'zt-c2', l: ['m127'], pg: 'cccc-', q: 'O procurador-geral de Justiça ordenou que uma promotora pedisse a condenação de um réu que ela considera inocente. Ela:',
      alt: ['deve obedecer, pois há hierarquia;', 'deve obedecer, se houver ordem escrita;', 'deve pedir ordem ao juiz;', 'perde o cargo se recusar;', 'pode recusar, pela independência funcional.'], gab: 4, com: 'Há chefia <b>administrativa</b>, e não sobre a opinião no processo.', ex: ['No conteúdo do processo, não há.', 'A forma não muda a regra.', 'O juiz não decide isso por ela.', 'A recusa é direito dela.', ''] },
    { id: 'zt-fgv07', b: 'FGV', tipo: 'ME', s: 'def', d: 3, k: 'zt-c14', l: ['m133'], pg: 'cc-cc', q: 'Um homem escreveu à mão, sem advogado, um pedido de habeas corpus em favor do irmão preso. O pedido:',
      alt: ['só vale se assinado por defensor;', 'é nulo, pois o advogado é sempre obrigatório;', 'pode ser aceito, pois não exige advogado;', 'só vale se o preso assinar;', 'deve ser feito pelo Ministério Público.'], gab: 2, com: 'O advogado é indispensável como <b>regra</b>, com exceções.', ex: ['Isso não é exigido.', 'Há exceções.', '', 'Outra pessoa pode pedir por ele.', 'Ele pode, mas não é o único.'] },
    { id: 'zt-fcc01', b: 'FCC', tipo: 'ME', s: 'org', d: 2, k: 'zt-c3', l: ['m128'], pg: '-cccc', q: 'Integra o Ministério Público da União o Ministério Público',
      alt: ['do Trabalho.', 'junto ao Tribunal de Contas.', 'Eleitoral, como ramo próprio.', 'dos Estados.', 'dos Municípios.'], gab: 0, com: 'São <b>quatro</b> ramos.', ex: ['', 'Ele não está na lista.', 'Ele não é um dos quatro ramos.', 'Ele é separado do da União.', 'Ele não existe.'] },
    { id: 'zt-fcc02', b: 'FCC', tipo: 'ME', s: 'org', d: 2, k: 'zt-c6', l: ['m130'], pg: 'ccc-c', q: 'O Conselho Nacional do Ministério Público é presidido',
      alt: ['pelo presidente da OAB.', 'pelo presidente do STF.', 'pelo ministro da Justiça.', 'pelo procurador-geral da República.', 'pelo presidente do Senado.'], gab: 3, com: 'São <b>14</b> membros no total.', ex: ['Ele atua junto ao Conselho, sem presidir.', 'Ele preside o CNJ.', 'Ele não participa.', '', 'Ele não participa.'] },
    { id: 'zt-fcc03', b: 'FCC', tipo: 'ME', s: 'fun', d: 2, k: 'zt-c7', l: ['m129'], pg: 'c-ccc', q: 'É função privativa do Ministério Público promover',
      alt: ['a ação popular.', 'a ação penal pública.', 'a ação trabalhista.', 'a ação de divórcio.', 'a execução fiscal.'], gab: 1, com: 'O texto usa a palavra <b>privativamente</b>.', ex: ['Ela é do cidadão.', '', 'Ela é do trabalhador, em regra.', 'Ela é do casal.', 'Ela é da Fazenda.'] },
    { id: 'zt-fcc04', b: 'FCC', tipo: 'ME', s: 'adv', d: 3, k: 'zt-c10', l: ['m131'], pg: 'cccc-', q: 'As atividades de consultoria e assessoramento jurídico da Advocacia-Geral da União são prestadas',
      alt: ['aos três Poderes.', 'ao Poder Judiciário.', 'aos estados.', 'ao Ministério Público.', 'ao Poder Executivo.'], gab: 4, com: 'A <b>representação</b> em juízo é mais ampla.', ex: ['A consultoria tem alcance menor.', 'Ele não recebe essa consultoria.', 'Eles têm suas procuradorias.', 'Ele tem autonomia.', ''] },
    { id: 'zt-fcc05', b: 'FCC', tipo: 'ME', s: 'def', d: 2, k: 'zt-c16', l: ['m134'], pg: 'cc-cc', q: 'A Defensoria Pública presta assistência jurídica',
      alt: ['a qualquer empresa, mediante pagamento.', 'só em processos criminais.', 'integral e gratuita aos necessitados.', 'só na primeira instância.', 'aos órgãos públicos.'], gab: 2, com: 'Ela atua em <b>todos os graus</b>.', ex: ['O serviço é gratuito e para necessitados.', 'Ela atua em várias áreas.', '', 'Ela atua em todos os graus.', 'Essa tarefa é da Advocacia Pública.'] },
    { id: 'zt-fcc06', b: 'FCC', tipo: 'ME', s: 'fun', d: 3, k: 'zt-c9', l: ['m128b'], pg: '-cccc', q: 'É vedado aos membros do Ministério Público',
      alt: ['exercer a advocacia.', 'pedir o arquivamento de inquérito.', 'requisitar documentos.', 'dar aula em uma faculdade.', 'propor ação civil pública.'], gab: 0, com: 'A lista está no <b>art. 128, § 5º, II</b>.', ex: ['', 'Faz parte da função.', 'Faz parte da função.', 'O magistério é permitido.', 'Faz parte da função.'] },
    { id: 'zt-fcc07', b: 'FCC', tipo: 'ME', s: 'adv', d: 3, k: 'zt-c13', l: ['m132'], pg: 'ccc-c', q: 'O ingresso na carreira de procurador do estado ocorre por',
      alt: ['indicação da Assembleia.', 'livre nomeação do governador.', 'eleição entre advogados.', 'concurso público de provas e títulos.', 'lista tríplice do Tribunal de Justiça.'], gab: 3, com: 'A <b>OAB</b> participa de todas as fases.', ex: ['A carreira exige concurso.', 'A carreira exige concurso.', 'A carreira exige concurso.', '', 'A carreira exige concurso.'] },
    { id: 'zt-fcc08', b: 'FCC', tipo: 'ME', s: 'qui', d: 1, k: 'zt-c1', l: ['m127'], pg: 'c-ccc', q: 'Cabe ao Ministério Público a defesa',
      alt: ['dos interesses patrimoniais do governo.', 'da ordem jurídica e do regime democrático.', 'dos clientes que o contratarem.', 'só dos presos.', 'só dos partidos políticos.'], gab: 1, com: 'Defende também os direitos <b>indisponíveis</b> da pessoa.', ex: ['É da Advocacia Pública.', '', 'É da advocacia privada.', 'A missão é mais ampla.', 'A missão é mais ampla.'] }
  ]
});
})();
