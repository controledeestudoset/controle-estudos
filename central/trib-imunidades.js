/* Central de Estudos — Direito Tributário › Imunidades. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm';
const F = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm';
const V = 'https://portal.stf.jus.br/jurisprudencia/sumariosumulas.asp?base=26&sumula=1184';
centralAdd({
  id: 'trib-imunidades', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, arts. 150, VI e §§ 2º a 4º, e 195, § 7º, e CTN, arts. 14 e 194, conferidos no Planalto; Súmulas Vinculantes 52 e 57, conferidas no portal do STF; exemplos e questões próprios',
  resumo: [
    { t: '🛡️ O que é imunidade', ini: 'a Constituição proíbe a cobrança. O tributo nem pode nascer ali.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Imunidade</th><th>Isenção</th></tr></thead><tbody>
      <tr><td><b>Onde está</b></td><td><b>Consti&shy;tuição</b></td><td><b>Lei</b></td></tr>
      <tr><td><b>O que faz</b></td><td>Tira o <b>poder</b> de tributar</td><td>Dispensa de <b>pagar</b></td></tr></tbody></table></div>
      <p><b>As imunidades do artigo 150, VI, só valem para impostos.</b> Taxas e contribuições podem ser cobradas.</p>
      <p><b>Exceção em outro artigo:</b> a entidade <b>beneficente de assistência social</b> que cumpre a lei não paga contribuição para a <b>seguridade</b>. O texto diz “isentas”, mas é imunidade.</p>
      <p><b>Imune não é invisível:</b> continua sujeito à <b>fiscalização</b>.</p>` },
    { t: '🤝 Recíproca', ini: 'um governo não cobra imposto do outro.', h: `
      <p><b>Protege:</b> patrimônio, renda e serviços da União, dos Estados, do DF e dos Municípios.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Quem</th><th>Tem?</th></tr></thead><tbody>
      <tr><td><b>Autarquia</b> e <b>fundação</b> pública</td><td><b>Sim</b>, no que serve às finali&shy;dades essen&shy;ciais</td></tr>
      <tr><td><b>Correios</b></td><td><b>Sim</b>, do mesmo modo</td></tr>
      <tr><td>Atividade <b>econô&shy;mica</b> como a privada</td><td><b>Não</b></td></tr>
      <tr><td>Quem promete <b>comprar</b> imóvel público</td><td><b>Não</b>: paga o imposto</td></tr></tbody></table></div>
      <p><b>Novidade:</b> a empresa pública de serviço postal entrou no texto com a Reforma Tributária, a <b>EC 132</b>.</p>` },
    { t: '⛪ Templos', ini: 'vale para qualquer religião, e não só para o prédio.', h: `
      <p><b>Quem está protegido:</b></p>
      <ul><li>entidades <b>religiosas</b>;</li><li>templos de <b>qualquer culto</b>;</li><li>suas organizações <b>assistenciais</b> e <b>beneficentes</b>.</li></ul>
      <p><b>Limite:</b> só o que se liga às <b>finalidades essenciais</b>.</p>
      <p><b>Exemplo:</b> o salão das celebrações é imune ao IPTU. A <b>taxa</b> de coleta de lixo do mesmo salão é devida.</p>` },
    { t: '🏫 Partidos e entidades', ini: 'quatro grupos, todos presos às suas finalidades essenciais.', h: `
      <ul><li><b>Partidos políticos</b> e suas fundações;</li><li><b>sindicatos</b> dos <b>trabalhadores</b>;</li><li>instituições de <b>educação</b> sem fins lucrativos;</li><li>instituições de <b>assistência social</b> sem fins lucrativos.</li></ul>
      <p><b>Sindicato de patrão</b> não entra.</p>
      <p><b>Três requisitos do CTN:</b></p>
      <ul><li><b>não distribuir</b> patrimônio nem rendas;</li><li>aplicar <b>tudo no País</b>, nos seus objetivos;</li><li>manter <b>escrituração</b> regular.</li></ul>
      <p><b>Descumpriu?</b> A autoridade pode <b>suspender</b> o benefício.</p>
      <p><b>Imóvel alugado:</b> continua livre de IPTU se o aluguel for usado nas <b>atividades da entidade</b> (Súmula Vinculante 52).</p>` },
    { t: '📚 Livros e música', ini: 'aqui a proteção é do objeto, e não de quem vende.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Item</th><th>Imune?</th></tr></thead><tbody>
      <tr><td><b>Livro</b>, jornal e perió&shy;dico</td><td><b>Sim</b></td></tr>
      <tr><td><b>Papel</b> para impri&shy;mi-los</td><td><b>Sim</b></td></tr>
      <tr><td><b>Livro digital</b> e leitor próprio</td><td><b>Sim</b>, mesmo com funções extras</td></tr>
      <tr><td><b>Música</b> brasi&shy;leira gravada no Brasil</td><td><b>Sim</b></td></tr></tbody></table></div>
      <p><b>Música:</b> basta obra de <b>autor</b> brasileiro <b>ou</b> interpretada por <b>artista</b> brasileiro. Vale também para o arquivo digital.</p>
      <p><b>Exceção:</b> a <b>replicação industrial</b> de discos lidos a laser paga imposto.</p>
      <p><b>A renda da editora</b> não é o livro: sobre o lucro, há imposto de renda.</p>` }
  ],
  bizus: ['Imunidade mora na Constituição; isenção, na lei.', 'Governo não cobra IMPOSTO de governo; taxa, pode.', 'Templo é o culto inteiro, não só o prédio.', 'Sindicato: do trabalhador, sim; do patrão, não.', 'O livro é imune; o lucro da editora, não.'],
  jogos: [
    { id: 'jm-j1', tipo: 'liga', t: 'Imunidade ou isenção?', op: ['Imunidade', 'Isenção'], itens: [
      { q: 'Lei estadual dispensa um grupo do IPVA', r: 1, e: 'Vem de lei.' }, { q: 'A Constituição proíbe imposto sobre livros', r: 0, e: 'Vem da Constituição.' }] },
    { id: 'jm-j2', tipo: 'liga', t: 'Há imunidade recíproca?', op: ['Há', 'Não há'], itens: [
      { q: 'IPTU sobre a sede de uma secretaria estadual', r: 0, e: 'Um ente não cobra imposto do outro.' }, { q: 'Imposto sobre loja do Estado que concorre com as privadas', r: 1, e: 'É atividade econômica.' }] },
    { id: 'jm-j3', tipo: 'liga', t: 'O templo paga?', op: ['Paga', 'Não paga'], itens: [
      { q: 'IPTU do salão de celebrações', r: 1, e: 'É imposto ligado à finalidade essencial.' }, { q: 'Taxa de coleta de lixo', r: 0, e: 'A imunidade é só de impostos.' }] },
    { id: 'jm-j4', tipo: 'liga', t: 'Tem a imunidade?', op: ['Tem', 'Não tem'], itens: [
      { q: 'Sindicato de empregadores', r: 1, e: 'A Constituição cita os trabalhadores.' }, { q: 'Fundação de partido político', r: 0, e: 'Está no texto.' }] },
    { id: 'jm-j5', tipo: 'liga', t: 'É imune?', op: ['É', 'Não é'], itens: [
      { q: 'Papel destinado a imprimir jornal', r: 0, e: 'Está no artigo 150, VI, d.' }, { q: 'Lucro de uma editora', r: 1, e: 'A proteção é do livro, e não da empresa.' }] }
  ],
  fonte: {
    m6: { r: 'Constituição, art. 150, VI', u: F, t: '[É vedado] VI - instituir <b>impostos</b> sobre: a) patrimônio, renda ou serviços, <b>uns dos outros</b>; b) <b>entidades religiosas e templos</b> de qualquer culto, inclusive suas organizações <b>assistenciais e beneficentes</b>; c) patrimônio, renda ou serviços dos <b>partidos políticos</b>, inclusive suas fundações, das entidades sindicais <b>dos trabalhadores</b>, das instituições de <b>educação</b> e de <b>assistência social</b>, sem fins lucrativos, atendidos os requisitos da lei; […]' },
    m6d: { r: 'Constituição, art. 150, VI, “d” e “e”', u: F, t: '[É vedado instituir impostos sobre:] d) <b>livros, jornais, periódicos</b> e o <b>papel</b> destinado a sua impressão. e) <b>fonogramas e videofonogramas musicais produzidos no Brasil</b> contendo obras musicais ou literomusicais de <b>autores brasileiros</b> e/ou obras em geral interpretadas por <b>artistas brasileiros</b> bem como os suportes materiais ou arquivos digitais que os contenham, <b>salvo</b> na etapa de <b>replicação industrial</b> de mídias ópticas de leitura a laser.' },
    m2: { r: 'Constituição, art. 150, §§ 2º e 3º', u: F, t: '§ 2º A vedação do inciso VI, "a", é extensiva às <b>autarquias</b> e às <b>fundações</b> instituídas e mantidas pelo poder público e à <b>empresa pública prestadora de serviço postal</b>, no que se refere ao patrimônio, à renda e aos serviços vinculados a suas <b>finalidades essenciais</b> ou às delas decorrentes. § 3º As vedações […] <b>não se aplicam</b> ao patrimônio, à renda e aos serviços, relacionados com exploração de <b>atividades econômicas</b> regidas pelas normas aplicáveis a empreendimentos privados, ou em que haja contraprestação ou pagamento de preços ou tarifas pelo usuário, <b>nem exonera o promitente comprador</b> da obrigação de pagar imposto relativamente ao bem imóvel.' },
    m4: { r: 'Constituição, art. 150, § 4º', u: F, t: 'As vedações expressas no inciso VI, alíneas "b" e "c", compreendem <b>somente</b> o patrimônio, a renda e os serviços, relacionados com as <b>finalidades essenciais</b> das entidades nelas mencionadas.' },
    m195: { r: 'Constituição, art. 195, § 7º', u: F, t: 'São isentas de <b>contribuição para a seguridade social</b> as entidades <b>beneficentes de assistência social</b> que atendam às exigências estabelecidas em lei.' },
    m14: { r: 'CTN, art. 14, I a III e § 1º', u: C, t: 'I – <b>não distribuírem</b> qualquer parcela de seu patrimônio ou de suas rendas, a qualquer título; II - aplicarem <b>integralmente, no País</b>, os seus recursos na manutenção dos seus objetivos institucionais; III - manterem <b>escrituração</b> de suas receitas e despesas em livros revestidos de formalidades capazes de assegurar sua exatidão. § 1º Na falta de cumprimento do disposto neste artigo […], a autoridade competente pode <b>suspender</b> a aplicação do benefício.' },
    m194: { r: 'CTN, art. 194, § 1º', u: C, t: 'A legislação a que se refere êste artigo [a de <b>fiscalização</b>] aplica-se às pessoas naturais ou jurídicas, contribuintes ou não, <b>inclusive às que gozem de imunidade</b> tributária ou de isenção de caráter pessoal.' },
    m52: { r: 'STF, Súmula Vinculante 52', u: V, t: 'Ainda quando <b>alugado a terceiros</b>, permanece <b>imune ao IPTU</b> o imóvel pertencente a qualquer das entidades referidas pelo artigo 150, VI, "c", da Constituição Federal, desde que o <b>valor dos aluguéis</b> seja aplicado nas <b>atividades</b> para as quais tais entidades foram constituídas.' },
    m57: { r: 'STF, Súmula Vinculante 57', u: V, t: 'A imunidade tributária constante do artigo 150, VI, d, da CF/88 aplica-se à importação e comercialização, no mercado interno, do <b>livro eletrônico</b> (e-book) e dos suportes exclusivamente utilizados para fixá-los, como <b>leitores de livros eletrônicos</b> (e-readers), ainda que possuam <b>funcionalidades acessórias</b>.' }
  },
  lei: [['m195', 'm194'], ['m6', 'm2'], ['m4'], ['m14', 'm52'], ['m6d', 'm57']],
  subs: [['con', 'Conceito e alcance'], ['rec', 'Imunidade recíproca'], ['tem', 'Templos'], ['ent', 'Partidos, sindicatos e entidades'], ['liv', 'Livros e música']],
  tec: [],
  cards: [
    { id: 'jm-c1', f: 'Imunidade × isenção?', v: '• Imunidade: <b>Constituição</b><br>• Isenção: <b>lei</b>' },
    { id: 'jm-c2', f: 'Imunidades do art. 150, VI: quais tributos?', v: 'Só <b>impostos</b>' },
    { id: 'jm-c3', f: 'Quem é imune pode ser fiscalizado?', v: '<b>Sim</b>' },
    { id: 'jm-c4', f: 'O que é a imunidade recíproca?', v: 'Um ente <b>não cobra imposto</b> do outro' },
    { id: 'jm-c5', f: 'Quem mais tem a recíproca?', v: 'Autarquias, fundações públicas e <b>Correios</b>' },
    { id: 'jm-c6', f: 'Recíproca e atividade econômica?', v: '<b>Não</b> vale' },
    { id: 'jm-c7', f: 'Quem promete comprar imóvel público?', v: '<b>Paga</b> o imposto do imóvel' },
    { id: 'jm-c8', f: 'Além do templo, o que é imune?', v: 'As organizações <b>assistenciais e beneficentes</b> da entidade religiosa' },
    { id: 'jm-c9', f: 'Limite da imunidade dos templos?', v: '<b>Finalidades essenciais</b>' },
    { id: 'jm-c10', f: 'Imunidade da alínea “c”: quem tem?', v: 'Partidos, sindicatos de trabalhadores, <b>educação</b> e <b>assistência social</b>' },
    { id: 'jm-c11', f: 'Sindicato de empregadores é imune?', v: '<b>Não</b>' },
    { id: 'jm-c12', f: 'Três requisitos do CTN para a entidade?', v: '• Não <b>distribuir</b><br>• Aplicar <b>no País</b><br>• <b>Escriturar</b>' },
    { id: 'jm-c13', f: 'Imóvel alugado da entidade paga IPTU?', v: '<b>Não</b>, se o aluguel vai para as suas <b>atividades</b>' },
    { id: 'jm-c14', f: 'O que é imune além do livro de papel?', v: '<b>Livro digital</b>, leitor próprio e papel de impressão' },
    { id: 'jm-c15', f: 'Música brasileira: o que paga imposto?', v: 'A <b>replicação industrial</b> de discos a laser' },
    { id: 'jm-c16', f: 'Beneficente de assistência social e seguridade?', v: '<b>Imune</b> à contribuição, se cumprir a lei' }
  ],
  questoes: [
    { id: 'jm-ce01', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 2, k: 'jm-c1', q: 'A imunidade está prevista na Constituição, enquanto a isenção é concedida por lei.', gab: 'C', com: 'Uma tira o <b>poder</b> de tributar; a outra dispensa de pagar.' },
    { id: 'jm-ce02', b: 'Cebraspe', tipo: 'CE', s: 'rec', d: 3, k: 'jm-c5', l: ['m2'], q: 'A imunidade recíproca alcança o patrimônio de autarquia vinculado às suas finalidades essenciais.', gab: 'C', com: 'Vale também para as <b>fundações</b> públicas e para os Correios.' },
    { id: 'jm-ce03', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'jm-c3', l: ['m194'], pg: 'x', q: 'A pessoa jurídica imune fica fora da fiscalização tributária.', gab: 'E', x: ['fica fora da', 'continua sujeita à'], com: '<b>O correto seria:</b> o CTN <b>inclui</b> os imunes nas regras de fiscalização.' },
    { id: 'jm-ce04', b: 'Cebraspe', tipo: 'CE', s: 'rec', d: 3, k: 'jm-c7', l: ['m2'], pg: 'x', q: 'Quem promete comprar um imóvel da União fica livre do imposto sobre esse imóvel.', gab: 'E', x: ['fica livre do', 'deve pagar o'], com: '<b>O correto seria:</b> a proteção é do <b>ente público</b>, e não do particular.' },
    { id: 'jm-ce05', b: 'Cebraspe', tipo: 'CE', s: 'tem', d: 3, k: 'jm-c8', l: ['m6'], q: 'A imunidade dos templos abrange as organizações assistenciais e beneficentes das entidades religiosas.', gab: 'C', com: 'O texto foi ampliado pela <b>EC 132</b>.' },
    { id: 'jm-ce06', b: 'Cebraspe', tipo: 'CE', s: 'ent', d: 3, k: 'jm-c11', l: ['m6'], pg: 'i', q: 'A imunidade dos sindicatos é própria das entidades sindicais dos empregadores.', gab: 'E', x: ['dos empregadores', 'dos trabalhadores'], com: '<b>O correto seria:</b> a Constituição <b>não cita</b> os sindicatos de patrões.' },
    { id: 'jm-ce07', b: 'Cebraspe', tipo: 'CE', s: 'ent', d: 3, k: 'jm-c13', l: ['m52'], q: 'O imóvel de partido político alugado a terceiros continua imune ao IPTU se os aluguéis forem aplicados nas atividades do partido.', gab: 'C', com: 'É a <b>Súmula Vinculante 52</b>.' },
    { id: 'jm-ce08', b: 'Cebraspe', tipo: 'CE', s: 'liv', d: 3, k: 'jm-c15', l: ['m6d'], pg: 'x', q: 'A imunidade da música brasileira alcança a replicação industrial de discos lidos a laser.', gab: 'E', x: ['alcança', 'não alcança'], com: '<b>O correto seria:</b> essa etapa é a <b>exceção</b> escrita na Constituição.' },
    { id: 'jm-ce09', b: 'Cebraspe', tipo: 'CE', s: 'tem', d: 3, k: 'jm-c2', l: ['m6'], pg: 't', q: 'A imunidade dos templos, no artigo 150 da Constituição, abrange todos os tributos.', gab: 'E', x: ['todos os tributos', 'apenas os impostos'], com: '<b>O correto seria:</b> <b>taxas</b> e contribuições ficam fora dela.' },
    { id: 'jm-fgv01', b: 'FGV', tipo: 'ME', s: 'rec', d: 3, k: 'jm-c6', l: ['m2'], pg: 'c-ccc', q: 'Um Estado mantém um hotel que concorre com os particulares e segue as mesmas regras deles. O Município quer cobrar o imposto sobre os serviços do hotel. A cobrança é:',
      alt: ['vedada, pois o dono é um Estado;', 'permitida, pois se trata de atividade econômica;', 'permitida só com autorização da União;', 'vedada, pois imposto entre entes nunca é possível;', 'permitida, pois a imunidade só protege a União.'], gab: 1, com: 'A recíproca não protege <b>atividade econômica</b>.', ex: ['Aqui ele age como empresa privada.', '', 'Essa autorização não existe.', 'Há exceções no artigo 150, § 3º.', 'Ela protege todos os entes.'] },
    { id: 'jm-fgv02', b: 'FGV', tipo: 'ME', s: 'ent', d: 3, k: 'jm-c13', l: ['m52'], pg: 'cccc-', q: 'Uma escola sem fins lucrativos, que cumpre os requisitos da lei, alugou uma loja sua e gasta todo o aluguel com o ensino dos alunos. O IPTU dessa loja:',
      alt: ['é devido, pois a loja está alugada;', 'é devido, pois escola só é imune ao imposto de renda;', 'é devido pela metade;', 'não é devido, mesmo que o aluguel vá para os sócios;', 'não é devido, pois o aluguel vai para a atividade da escola.'], gab: 4, com: 'O que decide é o <b>destino do aluguel</b>.', ex: ['O aluguel, sozinho, não afasta a imunidade.', 'A imunidade cobre também o patrimônio.', 'Não existe essa divisão.', 'Esse uso afastaria a imunidade.', ''] },
    { id: 'jm-fgv03', b: 'FGV', tipo: 'ME', s: 'ent', d: 3, k: 'jm-c12', l: ['m14'], pg: 'cc-cc', q: 'Uma instituição de assistência social repartiu parte de suas rendas entre os associados. Diante disso, a autoridade competente pode:',
      alt: ['extinguir a instituição;', 'manter a imunidade, se houver escrituração;', 'suspender a aplicação do benefício;', 'aplicar a imunidade só às taxas;', 'exigir que a renda seja aplicada no exterior.'], gab: 2, com: 'Não <b>distribuir</b> rendas é um dos requisitos.', ex: ['O CTN não prevê isso.', 'Os requisitos valem juntos.', '', 'Ela trata de impostos.', 'A aplicação deve ser no País.'] },
    { id: 'jm-fgv04', b: 'FGV', tipo: 'ME', s: 'liv', d: 3, k: 'jm-c14', l: ['m57'], pg: '-cccc', q: 'Uma loja importa um aparelho feito para ler livros digitais. Ele também tem dicionário e ajuste de luz. Quanto aos impostos sobre a importação e a venda, o aparelho é:',
      alt: ['imune, mesmo com essas funções;', 'tributado, pois só o papel é imune;', 'tributado, por causa das funções extras;', 'imune só na venda;', 'imune só se for feito no Brasil.'], gab: 0, com: 'As funções extras são <b>acessórias</b>.', ex: ['', 'O livro digital também é.', 'Elas não afastam a imunidade.', 'A importação também entra.', 'Essa exigência não existe para livros.'] },
    { id: 'jm-fgv05', b: 'FGV', tipo: 'ME', s: 'con', d: 3, k: 'jm-c2', l: ['m6'], pg: 'ccc-c', q: 'Um Município enviou a um templo duas cobranças do prédio usado nos cultos: IPTU e taxa de coleta de lixo. O templo deve pagar:',
      alt: ['as duas;', 'nenhuma;', 'só o IPTU;', 'só a taxa;', 'metade de cada uma.'], gab: 3, com: 'A imunidade é só de <b>impostos</b>.', ex: ['O IPTU é imposto e não pode ser cobrado.', 'A taxa está fora da imunidade.', 'É o contrário.', '', 'Não existe essa divisão.'] },
    { id: 'jm-fgv06', b: 'FGV', tipo: 'ME', s: 'rec', d: 3, k: 'jm-c5', l: ['m2'], pg: 'c-ccc', q: 'A empresa pública de serviço postal recebeu a cobrança de IPVA de veículos usados só na entrega de cartas. Pelo texto atual da Constituição, esse imposto:',
      alt: ['é devido, pois empresa pública nunca é imune;', 'não pode ser cobrado, pois os veículos servem à finalidade essencial;', 'é devido, pois só autarquias são imunes;', 'não pode ser cobrado, nem as taxas;', 'só pode ser cobrado pela União.'], gab: 1, com: 'Desde a <b>EC 132</b>, ela aparece ao lado das autarquias.', ex: ['A de serviço postal está no texto.', '', 'Há também fundações e a empresa postal.', 'A imunidade não cobre taxas.', 'O IPVA é dos Estados e do DF.'] },
    { id: 'jm-fgv07', b: 'FGV', tipo: 'ME', s: 'con', d: 3, k: 'jm-c16', l: ['m195'], pg: 'cccc-', q: 'Uma entidade beneficente de assistência social cumpre todas as exigências da lei e recebeu a cobrança de contribuição para a seguridade social. A cobrança é:',
      alt: ['válida, pois imunidade só existe para impostos;', 'válida, se a entidade tiver imóveis;', 'válida, pois a dispensa depende de decreto;', 'inválida, pois ela é imune a todos os tributos;', 'inválida, pois a Constituição a dispensa dessa contribuição.'], gab: 4, com: 'A regra está no <b>artigo 195</b>, e não no 150.', ex: ['Há imunidades em outros artigos.', 'Isso não muda a regra.', 'Ela vem da Constituição, com exigências em lei.', 'Taxas, por exemplo, podem ser cobradas.', ''] },
    { id: 'jm-fcc01', b: 'FCC', tipo: 'ME', s: 'con', d: 1, k: 'jm-c1', pg: 'cc-cc', q: 'A imunidade tributária é uma limitação ao poder de tributar prevista',
      alt: ['em decreto.', 'em contrato.', 'na Constituição.', 'em lei ordinária.', 'em portaria.'], gab: 2, com: 'Só a <b>Constituição</b> cria imunidade.', ex: ['Decreto não cria imunidade.', 'Contrato não limita o poder de tributar.', '', 'A lei concede isenção.', 'Portaria só detalha a lei.'] },
    { id: 'jm-fcc02', b: 'FCC', tipo: 'ME', s: 'rec', d: 2, k: 'jm-c4', l: ['m6'], pg: '-cccc', q: 'A imunidade recíproca impede que',
      alt: ['um ente cobre imposto sobre o patrimônio de outro.', 'um ente cobre taxa de outro.', 'a União cobre imposto de particulares.', 'os Estados criem impostos.', 'um ente alugue imóvel de outro.'], gab: 0, com: 'Ela protege patrimônio, renda e serviços <b>uns dos outros</b>.', ex: ['', 'Só impostos estão vedados.', 'A regra vale entre os entes.', 'Eles têm competência própria.', 'Isso não é tributo.'] },
    { id: 'jm-fcc03', b: 'FCC', tipo: 'ME', s: 'ent', d: 2, k: 'jm-c12', l: ['m14'], pg: 'ccc-c', q: 'Para ter a imunidade, a instituição de educação sem fins lucrativos deve',
      alt: ['cobrar mensalidade simbólica.', 'distribuir as sobras aos associados.', 'ser mantida pelo Estado.', 'aplicar integralmente no País os seus recursos.', 'ficar sem escrituração.'], gab: 3, com: 'É o requisito do <b>inciso II</b> do artigo 14.', ex: ['O CTN não exige isso.', 'A distribuição é proibida.', 'Ela pode ser particular.', '', 'A escrituração é obrigatória.'] },
    { id: 'jm-fcc04', b: 'FCC', tipo: 'ME', s: 'ent', d: 2, k: 'jm-c10', l: ['m6'], pg: 'c-ccc', q: 'A imunidade de impostos sobre patrimônio, renda ou serviços beneficia, entre outros,',
      alt: ['as empresas de comunicação.', 'os partidos políticos.', 'os clubes com fins lucrativos.', 'os sindicatos de empregadores.', 'as escolas com fins lucrativos.'], gab: 1, com: 'A proteção vale também para as <b>fundações</b> deles.', ex: ['Elas não estão na lista.', '', 'A lista exige falta de fins lucrativos.', 'Só entram os de trabalhadores.', 'Só entram as sem fins lucrativos.'] },
    { id: 'jm-fcc05', b: 'FCC', tipo: 'ME', s: 'tem', d: 2, k: 'jm-c9', l: ['m4'], pg: 'cccc-', q: 'A imunidade dos templos compreende somente o patrimônio, a renda e os serviços relacionados com',
      alt: ['a atividade econômica dos fiéis.', 'os imóveis tombados.', 'a religião com mais seguidores.', 'os bens de cada fiel.', 'as finalidades essenciais da entidade.'], gab: 4, com: 'É o limite do <b>§ 4º</b> do artigo 150.', ex: ['A proteção é da entidade.', 'O tombamento não importa.', 'Vale para qualquer culto.', 'A pessoa não fica imune.', ''] },
    { id: 'jm-fcc06', b: 'FCC', tipo: 'ME', s: 'liv', d: 2, k: 'jm-c15', l: ['m6d'], pg: 'cc-cc', q: 'São imunes a impostos os fonogramas musicais',
      alt: ['produzidos em qualquer país.', 'vendidos apenas em discos.', 'produzidos no Brasil com obras de autores brasileiros.', 'na etapa de replicação industrial a laser.', 'de artistas estrangeiros gravados no exterior.'], gab: 2, com: 'Também serve a obra <b>interpretada</b> por artista brasileiro.', ex: ['A produção deve ser no Brasil.', 'O arquivo digital também entra.', '', 'Essa etapa é a exceção.', 'Falta a ligação com o Brasil.'] },
    { id: 'jm-fcc07', b: 'FCC', tipo: 'ME', s: 'liv', d: 2, k: 'jm-c14', l: ['m6d'], pg: '-cccc', q: 'Além dos livros, jornais e periódicos, a Constituição protege expressamente',
      alt: ['o papel destinado à sua impressão.', 'a renda das editoras.', 'os móveis das livrarias.', 'o salário dos autores.', 'o prédio das gráficas.'], gab: 0, com: 'O papel precisa ter esse <b>destino</b>.', ex: ['', 'A proteção é do objeto.', 'Eles não estão no texto.', 'A renda deles é tributada.', 'Ele não está no texto.'] },
    { id: 'jm-fcc08', b: 'FCC', tipo: 'ME', s: 'rec', d: 2, k: 'jm-c5', l: ['m2'], pg: 'ccc-c', q: 'A imunidade recíproca é extensiva às',
      alt: ['empresas privadas contratadas pelo Estado.', 'entidades sindicais de servidores.', 'cooperativas de crédito.', 'autarquias e fundações mantidas pelo poder público.', 'empresas que exploram atividade econômica.'], gab: 3, com: 'Vale para o que serve às <b>finalidades essenciais</b>.', ex: ['Elas pagam os seus impostos.', 'Elas têm outra imunidade, a da alínea “c”.', 'Elas não estão no texto.', '', 'O § 3º as deixa fora.'] }
  ]
});
})();
