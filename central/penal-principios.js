/* Central de Estudos — Direito Penal › Princípios e aplicação da lei penal. Conteúdo autoral; ids FIXOS. */
(() => {
const P = 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm', C = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';
centralAdd({
  id: 'penal-principios', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, arts. 5º, XXXIX, XL, XLV e LXXXI, e 62, § 1º, com a EC 142/2026, e Código Penal, arts. 1º a 8º, conferidos no Planalto; Súmula 711 do STF, critérios da insignificância e doutrina conferidos em material de estudo; situações próprias',
  resumo: [
    { t: '📜 Legalidade', ini: 'ninguém pode ser punido por algo que ainda não era crime no dia em que fez.', h: `
      <p><b>Legalidade = reserva legal + anterioridade.</b></p>
      <ul><li><b>Reserva legal:</b> só <b>lei</b> cria crime e pena.</li><li><b>Anterioridade:</b> a lei vem <b>antes</b> do fato.</li><li><b>Taxatividade:</b> a lei precisa ser <b>clara</b>.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Situação</th><th>Pode?</th></tr></thead><tbody>
      <tr><td><b>Medida provisória</b> cria crime</td><td><b>Não</b></td></tr>
      <tr><td>Analogia <b>contra</b> o réu</td><td><b>Não</b></td></tr>
      <tr><td>Analogia <b>a favor</b> do réu</td><td><b>Sim</b></td></tr>
      <tr><td><b>Norma penal em branco</b>, com complemento em portaria</td><td><b>Sim</b></td></tr></tbody></table></div>` },
    { t: '⚖️ Outros princípios', ini: 'o direito penal é a última saída. Se outro ramo do direito resolve, ele fica de fora.', h: `
      <ul><li><b>Intervenção mínima:</b> é <b>fragmentário</b> (só o mais grave) e <b>subsidiário</b> (última opção).</li><li><b>Alteridade:</b> não se pune a <b>autolesão</b>.</li><li><b>Intranscendência:</b> a pena não passa do condenado. A <b>reparação do dano</b> alcança os herdeiros, até o valor herdado.</li></ul>
      <p><b>Insignificância:</b> exclui a <b>tipicidade material</b>. O STF exige:</p>
      <ul><li><b>mínima</b> ofensividade;</li><li><b>ausência</b> de periculosidade social;</li><li><b>reduzido</b> grau de reprovabilidade;</li><li><b>inexpressiva</b> lesão.</li></ul>
      <p><b>Novidade de dezembro de 2026:</b> a EC 142 pôs no art. 5º o <b>rigor necessário</b> da pena, para dar justiça à vítima, reparar o dano e proteger a sociedade.</p>` },
    { t: '⏳ Lei penal no tempo', ini: 'se a lei melhora para o réu, ela volta no tempo. Se piora, vale só para a frente.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Lei nova</th><th>Efeito</th></tr></thead><tbody>
      <tr><td><b>Deixa de ser crime</b> (abolitio criminis)</td><td>Cessam a execução e os efeitos <b>penais</b>. Os <b>civis</b> ficam</td></tr>
      <tr><td><b>Mais favorável</b></td><td><b>Retroage</b>, mesmo após o trânsito em julgado</td></tr>
      <tr><td><b>Mais grave</b></td><td><b>Não</b> retroage</td></tr></tbody></table></div>
      <p><b>Lei temporária ou excepcional:</b> pune o fato praticado na sua vigência, <b>mesmo depois</b> de acabar.</p>
      <p><b>Crime permanente ou continuado:</b> vale a lei <b>mais grave</b>, se ela entrou em vigor <b>antes de o crime cessar</b> (Súmula 711 do STF).</p>` },
    { t: '🗺️ Tempo e lugar do crime', ini: 'o tempo é só o da ação. O lugar pode ser o da ação e também o do resultado.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ponto</th><th>Regra</th><th>Teoria</th></tr></thead><tbody>
      <tr><td><b>Tempo</b></td><td>Momento da <b>ação ou omissão</b></td><td>Atividade</td></tr>
      <tr><td><b>Lugar</b></td><td>Onde houve a <b>ação ou omissão</b> e onde ocorreu ou deveria ocorrer o <b>resultado</b></td><td>Ubiquidade</td></tr></tbody></table></div>
      <p><b>Extensão do território brasileiro:</b></p>
      <ul><li>navio ou avião <b>público</b>, ou a serviço do governo: <b>em qualquer lugar</b>;</li><li>navio <b>privado</b> brasileiro: em <b>alto-mar</b>;</li><li>avião <b>privado</b> brasileiro: no espaço aéreo correspondente ao alto-mar.</li></ul>` },
    { t: '✈️ Crimes no exterior', ini: 'em alguns casos, a lei brasileira alcança até o crime cometido fora do país.', h: `
      <p><b>Incondicionada:</b> aplica-se <b>mesmo que</b> o agente já tenha sido julgado lá fora. Crimes contra:</p>
      <ul><li>a <b>vida ou a liberdade</b> do Presidente da República;</li><li>o <b>patrimônio ou a fé pública</b> dos entes e entidades públicas;</li><li>a <b>administração pública</b>, por quem está a seu serviço.</li></ul>
      <p>Também o <b>genocídio</b>, se o agente for brasileiro ou domiciliado no Brasil.</p>
      <p><b>Condicionada:</b> crime <b>praticado por brasileiro</b>, previsto em <b>tratado</b> ou em navio ou avião <b>privado</b> do Brasil, se não julgado lá. Exige, entre outras condições, que o agente <b>entre no país</b> e que o fato seja <b>crime também lá</b>.</p>
      <p><b>Pena já cumprida fora:</b> se <b>idêntica</b>, desconta. Se <b>diversa</b>, atenua.</p>` }
  ],
  bizus: ['Só lei, antes e clara.', 'Insignificância é MARI: mínima, ausência, reduzido, inexpressiva.', 'Melhorou, volta. Piorou, só daqui para a frente.', 'LUTA: lugar, ubiquidade; tempo, atividade.', 'Idêntica desconta; diversa atenua.'],
  jogos: [
    { id: 'lx-j1', tipo: 'liga', t: 'Pode no direito penal?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Analogia que ajuda o réu', r: 0, e: 'Ela não cria crime nem aumenta pena.' }, { q: 'Medida provisória que cria crime', r: 1, e: 'Só a lei cria crime.' }] },
    { id: 'lx-j2', tipo: 'liga', t: 'Passa para os herdeiros?', op: ['Passa', 'Não passa'], itens: [
      { q: 'Reparação do dano', r: 0, e: 'Vale até o valor da herança recebida.' }, { q: 'Pena de multa', r: 1, e: 'Multa é pena.' }] },
    { id: 'lx-j3', tipo: 'liga', t: 'A lei nova alcança o fato anterior?', op: ['Alcança', 'Não alcança'], itens: [
      { q: 'Lei que reduz a pena', r: 0, e: 'Ela favorece o réu.' }, { q: 'Lei que aumenta a pena', r: 1, e: 'Vale só para fatos futuros.' }] },
    { id: 'lx-j4', tipo: 'liga', t: 'Qual teoria?', op: ['Atividade', 'Ubiquidade'], itens: [
      { q: 'Tempo do crime', r: 0, e: 'Vale o momento da conduta.' }, { q: 'Lugar do crime', r: 1, e: 'Valem o lugar da conduta e o do resultado.' }] },
    { id: 'lx-j5', tipo: 'liga', t: 'Depende de condições?', op: ['Não depende', 'Depende'], itens: [
      { q: 'Crime contra a vida do Presidente, no exterior', r: 0, e: 'É extraterritorialidade incondicionada.' }, { q: 'Furto cometido por brasileiro no exterior', r: 1, e: 'É extraterritorialidade condicionada.' }] }
  ],
  fonte: {
    c39: { r: 'Constituição, art. 5º, XXXIX e XL', u: C, t: 'Artigo 5º […] XXXIX - não há crime <b>sem lei anterior</b> que o defina, nem pena <b>sem prévia cominação legal</b>;<br>XL - a lei penal <b>não retroagirá</b>, salvo para <b>beneficiar o réu</b>;' },
    c62: { r: 'Constituição, art. 62, § 1º, I, “b”', u: C, t: 'Artigo 62. […] § 1º É <b>vedada</b> a edição de <b>medidas provisórias</b> sobre matéria:<br>I - relativa a: […]<br>b) <b>direito penal</b>, processual penal e processual civil;' },
    c45: { r: 'Constituição, art. 5º, XLV e LXXXI', u: C, t: 'Artigo 5º […] XLV - nenhuma pena <b>passará da pessoa do condenado</b>, podendo a obrigação de <b>reparar o dano</b> e a decretação do <b>perdimento de bens</b> ser, nos termos da lei, estendidas aos <b>sucessores</b> e contra eles executadas, até o <b>limite do valor do patrimônio transferido</b>;<br>LXXXI - a pena será imposta e executada com o <b>rigor necessário</b> para a prestação de justiça à vítima, a reparação do dano causado e a proteção da sociedade, com vistas à prevenção de novo ilícito. (Incluído pela Emenda Constitucional nº 142, de 2026)' },
    p2: { r: 'Código Penal, arts. 2º e 3º', u: P, t: 'Artigo 2º - Ninguém pode ser punido por fato que <b>lei posterior deixa de considerar crime</b>, cessando em virtude dela a <b>execução</b> e os <b>efeitos penais</b> da sentença condenatória.<br>Parágrafo único - A lei posterior, que de qualquer modo <b>favorecer o agente</b>, aplica-se aos fatos anteriores, <b>ainda que decididos por sentença condenatória transitada em julgado</b>.<br>Artigo 3º - A lei <b>excepcional ou temporária</b>, embora decorrido o período de sua duração ou cessadas as circunstâncias que a determinaram, aplica-se ao fato praticado <b>durante sua vigência</b>.' },
    p4: { r: 'Código Penal, arts. 4º e 6º', u: P, t: 'Artigo 4º - Considera-se praticado o crime no momento da <b>ação ou omissão</b>, ainda que outro seja o momento do resultado.<br>Artigo 6º - Considera-se praticado o crime no lugar em que ocorreu a <b>ação ou omissão</b>, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o <b>resultado</b>.' },
    p5: { r: 'Código Penal, art. 5º, § 1º', u: P, t: 'Artigo 5º […] § 1º - Para os efeitos penais, consideram-se como <b>extensão do território nacional</b> as embarcações e aeronaves brasileiras, de natureza <b>pública</b> ou a <b>serviço do governo brasileiro</b> onde quer que se encontrem, bem como as aeronaves e as embarcações brasileiras, <b>mercantes ou de propriedade privada</b>, que se achem, respectivamente, no espaço aéreo correspondente ou em <b>alto-mar</b>.' },
    p7: { r: 'Código Penal, art. 7º, I e §§ 1º e 2º (trechos)', u: P, t: 'Artigo 7º - Ficam sujeitos à lei brasileira, embora cometidos no estrangeiro:<br>I - os crimes: a) contra a <b>vida ou a liberdade do Presidente da República</b>; b) contra o <b>patrimônio ou a fé pública</b> da União, do Distrito Federal, de Estado, de Território, de Município, de empresa pública, sociedade de economia mista, autarquia ou fundação instituída pelo Poder Público; c) contra a <b>administração pública</b>, por quem está a seu serviço; d) de <b>genocídio</b>, quando o agente for brasileiro ou domiciliado no Brasil;<br>§ 1º - Nos casos do inciso I, o agente é punido segundo a lei brasileira, <b>ainda que absolvido ou condenado no estrangeiro</b>.<br>§ 2º - Nos casos do inciso II, a aplicação da lei brasileira depende do concurso das seguintes condições: a) <b>entrar o agente no território nacional</b>; b) ser o fato <b>punível também no país</b> em que foi praticado; […]' },
    p8: { r: 'Código Penal, art. 8º', u: P, t: 'Artigo 8º - A pena cumprida no estrangeiro <b>atenua</b> a pena imposta no Brasil pelo mesmo crime, quando <b>diversas</b>, ou nela é <b>computada</b>, quando <b>idênticas</b>.' }
  },
  lei: [['c39', 'c62'], ['c45'], ['p2'], ['p4', 'p5'], ['p7', 'p8']],
  subs: [['leg', 'Legalidade'], ['pri', 'Outros princípios'], ['tem', 'Lei penal no tempo'], ['lug', 'Tempo, lugar e território'], ['ext', 'Crimes no exterior']],
  tec: [],
  cards: [
    { id: 'lx-c1', f: 'O que compõe o princípio da legalidade?', v: '<b>Reserva legal</b> + <b>anterioridade</b>' },
    { id: 'lx-c2', f: 'Medida provisória pode criar crime?', v: '<b>Não</b>' },
    { id: 'lx-c3', f: 'Analogia no direito penal?', v: '• Contra o réu: <b>proibida</b><br>• A favor: <b>permitida</b>' },
    { id: 'lx-c4', f: 'O que é norma penal em branco?', v: 'A que precisa de <b>complemento</b> em outra norma' },
    { id: 'lx-c5', f: 'Direito penal fragmentário × subsidiário?', v: '• Fragmentário: só o <b>mais grave</b><br>• Subsidiário: <b>última opção</b>' },
    { id: 'lx-c6', f: 'O que a insignificância exclui?', v: 'A <b>tipicidade material</b>' },
    { id: 'lx-c7', f: 'Critérios da insignificância?', v: '• <b>Mínima</b> ofensividade<br>• <b>Ausência</b> de periculosidade<br>• <b>Reduzida</b> reprovabilidade<br>• <b>Inexpressiva</b> lesão' },
    { id: 'lx-c8', f: 'O condenado morreu: e a reparação do dano?', v: 'Vai aos herdeiros, até o <b>valor herdado</b>' },
    { id: 'lx-c9', f: 'A pena de multa passa aos herdeiros?', v: '<b>Não</b>, porque é pena' },
    { id: 'lx-c10', f: 'Abolitio criminis: o que cessa e o que fica?', v: '• Cessa: execução e efeitos <b>penais</b><br>• Fica: efeito <b>civil</b>' },
    { id: 'lx-c11', f: 'Lei mais favorável após o trânsito em julgado?', v: '<b>Retroage</b> mesmo assim' },
    { id: 'lx-c12', f: 'Lei temporária que já acabou?', v: 'Ainda pune o fato praticado <b>na vigência</b>' },
    { id: 'lx-c13', f: 'Lei mais grave no meio do crime permanente?', v: '<b>Aplica-se</b><br>Súmula 711 do STF' },
    { id: 'lx-c14', f: 'Qual é o tempo do crime?', v: 'O da <b>ação ou omissão</b>' },
    { id: 'lx-c15', f: 'Qual é o lugar do crime?', v: 'O da <b>conduta</b> e o do <b>resultado</b>' },
    { id: 'lx-c16', f: 'Navio público brasileiro no exterior?', v: 'É território brasileiro <b>em qualquer lugar</b>' },
    { id: 'lx-c17', f: 'Navio privado brasileiro é território?', v: 'Só no Brasil e em <b>alto-mar</b>' },
    { id: 'lx-c18', f: 'Crime no exterior contra a vida do Presidente?', v: 'Lei brasileira, <b>sem condições</b>' },
    { id: 'lx-c19', f: 'Crime de brasileiro no exterior?', v: 'Lei brasileira, <b>com condições</b><br>Ex.: entrar no país' },
    { id: 'lx-c20', f: 'Pena já cumprida no exterior?', v: '• Idêntica: <b>desconta</b><br>• Diversa: <b>atenua</b>' }
  ],
  questoes: [
    { id: 'lx-ce01', b: 'Cebraspe', tipo: 'CE', s: 'leg', d: 2, k: 'lx-c2', l: ['c62'], pg: 'r', q: 'Em caso de relevância e urgência, medida provisória pode definir um novo crime.', gab: 'E', x: ['pode', 'não pode'], com: '<b>O correto seria:</b> a Constituição <b>veda</b> medida provisória sobre direito penal.' },
    { id: 'lx-ce02', b: 'Cebraspe', tipo: 'CE', s: 'tem', d: 3, k: 'lx-c12', l: ['p2'], q: 'A lei temporária aplica-se ao fato praticado durante sua vigência, mesmo depois de encerrado o seu prazo de duração.', gab: 'C', com: 'Sem essa regra, bastaria <b>esperar</b> o fim da lei para escapar da pena.' },
    { id: 'lx-ce03', b: 'Cebraspe', tipo: 'CE', s: 'lug', d: 2, k: 'lx-c14', l: ['p4'], q: 'Considera-se praticado o crime no momento da ação ou omissão, ainda que o resultado ocorra em outra data.', gab: 'C', com: 'É a teoria da <b>atividade</b>.' },
    { id: 'lx-ce04', b: 'Cebraspe', tipo: 'CE', s: 'pri', d: 3, k: 'lx-c6', pg: 'c', q: 'O reconhecimento do princípio da insignificância exclui a culpabilidade da conduta.', gab: 'E', x: ['culpabilidade', 'tipicidade material'], com: '<b>O correto seria:</b> a lesão é tão pequena que o fato <b>não chega a ser típico</b>.' },
    { id: 'lx-ce05', b: 'Cebraspe', tipo: 'CE', s: 'leg', d: 3, k: 'lx-c3', l: ['c39'], q: 'No direito penal, admite-se a analogia em favor do réu.', gab: 'C', com: 'A proibida é a analogia que <b>prejudica</b> o réu.' },
    { id: 'lx-ce06', b: 'Cebraspe', tipo: 'CE', s: 'tem', d: 3, k: 'lx-c10', l: ['p2'], pg: 'x', q: 'Quando lei posterior deixa de considerar o fato como crime, a obrigação civil de reparar o dano desaparece.', gab: 'E', x: ['desaparece', 'permanece'], com: '<b>O correto seria:</b> a lei nova faz cessar os efeitos <b>penais</b>. Os civis não são atingidos.' },
    { id: 'lx-ce07', b: 'Cebraspe', tipo: 'CE', s: 'lug', d: 3, k: 'lx-c17', l: ['p5'], pg: 'x', q: 'Um navio mercante brasileiro ancorado em porto estrangeiro é considerado, para efeitos penais, extensão do território brasileiro.', gab: 'E', x: ['é', 'não é'], com: '<b>O correto seria:</b> para o navio <b>privado</b>, a extensão vale em alto-mar. Só o navio <b>público</b> é território em qualquer lugar.' },
    { id: 'lx-ce08', b: 'Cebraspe', tipo: 'CE', s: 'ext', d: 3, k: 'lx-c18', l: ['p7'], q: 'O crime contra a vida do Presidente da República, cometido no exterior, fica sujeito à lei brasileira mesmo que o agente tenha sido absolvido no estrangeiro.', gab: 'C', com: 'É caso de extraterritorialidade <b>incondicionada</b>.' },
    { id: 'lx-ce09', b: 'Cebraspe', tipo: 'CE', s: 'pri', d: 2, k: 'lx-c5', q: 'O caráter fragmentário do direito penal significa que ele protege apenas os bens jurídicos mais relevantes, contra as ofensas mais graves.', gab: 'C', com: 'O caráter <b>subsidiário</b> é outro: usar o direito penal só quando os demais ramos não bastam.' },
    { id: 'lx-fgv01', b: 'FGV', tipo: 'ME', s: 'tem', d: 3, k: 'lx-c11', l: ['p2'], pg: '-xxxx', q: 'João cumpre pena por sentença transitada em julgado. Depois disso, uma lei reduziu a pena prevista para o crime que ele cometeu. A lei nova:',
      alt: ['aplica-se ao caso, por favorecer o condenado;', 'não se aplica, porque houve trânsito em julgado;', 'aplica-se só aos processos ainda em andamento;', 'não se aplica, porque o fato é anterior a ela;', 'aplica-se só se João reparar o dano.'], gab: 0, com: 'A Constituição só proíbe a volta da lei que <b>prejudica</b>.', ex: ['', 'O trânsito em julgado não impede a retroação benéfica.', 'Ela alcança também os casos já julgados.', 'A lei favorável alcança fatos anteriores.', 'A lei não faz essa exigência.'] },
    { id: 'lx-fgv02', b: 'FGV', tipo: 'ME', s: 'tem', d: 3, k: 'lx-c13', pg: 'xxx-x', q: 'Em janeiro, Pedro sequestrou uma pessoa. Em março, entrou em vigor uma lei que aumentou a pena desse crime. A vítima só foi libertada em maio. Segundo o STF, aplica-se:',
      alt: ['a lei antiga, por ser a do início do crime;', 'a lei antiga, por ser a mais favorável;', 'a média entre as duas penas;', 'a lei nova, porque o crime ainda não havia cessado;', 'a lei nova, porque lei penal sempre retroage.'], gab: 3, com: 'O sequestro é crime <b>permanente</b>: em março, ele ainda estava sendo praticado.', ex: ['O crime continuou até maio.', 'A lei nova já valia enquanto o crime ocorria.', 'O juiz não pode misturar as leis.', '', 'Só a lei favorável retroage.'] },
    { id: 'lx-fgv03', b: 'FGV', tipo: 'ME', s: 'lug', d: 3, k: 'lx-c14', l: ['p4'], pg: 'x-ccc', q: 'Lucas, com 17 anos, atirou em uma pessoa com intenção de matar. A vítima morreu dois meses depois, quando Lucas já tinha 18 anos. Para o direito penal, ele é considerado:',
      alt: ['imputável, porque já era maior na data da morte;', 'inimputável, porque era menor na data do disparo;', 'imputável, porque homicídio é crime grave;', 'semi-imputável, porque tinha quase 18 anos;', 'inimputável só se tiver doença mental.'], gab: 1, com: 'Vale a idade no <b>momento da ação</b>.', ex: ['A data do resultado não importa.', '', 'A gravidade não muda a regra da idade.', 'A lei não prevê essa faixa.', 'Para o menor de 18 anos, basta a idade.'] },
    { id: 'lx-fgv04', b: 'FGV', tipo: 'ME', s: 'lug', d: 3, k: 'lx-c15', l: ['p4'], pg: 'xxxx-', q: 'No Brasil, Marta postou uma carta-bomba para uma pessoa que morava na Argentina. A bomba explodiu lá e matou o destinatário. Para a lei brasileira, o crime foi praticado:',
      alt: ['só na Argentina, onde houve a morte;', 'só no Brasil, onde houve a postagem;', 'em nenhum dos dois, por ser crime internacional;', 'no país em que Marta for presa;', 'no Brasil e na Argentina.'], gab: 4, com: 'A teoria da <b>ubiquidade</b> soma os dois lugares.', ex: ['O lugar da ação também conta.', 'O lugar do resultado também conta.', 'A lei brasileira define o lugar do crime.', 'O local da prisão não define o lugar do crime.', ''] },
    { id: 'lx-fgv05', b: 'FGV', tipo: 'ME', s: 'pri', d: 3, k: 'lx-c8', l: ['c45'], pg: 'xx-xx', q: 'Um condenado devia reparar um dano de R$ 50.000,00 e morreu antes de pagar. Deixou aos filhos um patrimônio de R$ 30.000,00. A obrigação de reparar o dano:',
      alt: ['extingue-se com a morte dele;', 'passa aos filhos pelo valor total de R$ 50.000,00;', 'passa aos filhos, até o limite de R$ 30.000,00;', 'passa aos filhos, até o limite de R$ 20.000,00;', 'passa aos filhos só se eles participaram do crime.'], gab: 2, com: 'O limite é o <b>valor do patrimônio transferido</b>.', ex: ['A reparação do dano pode alcançar os sucessores.', 'O valor herdado é o limite.', '', 'Esse valor é a parte sem cobertura.', 'A obrigação decorre da herança.'] },
    { id: 'lx-fgv06', b: 'FGV', tipo: 'ME', s: 'ext', d: 3, k: 'lx-c19', l: ['p7'], pg: '-cxcx', q: 'Um brasileiro cometeu um furto em Portugal e voltou ao Brasil sem ter sido julgado. A aplicação da lei brasileira a esse fato:',
      alt: ['depende do cumprimento das condições legais;', 'é automática, sem nenhuma condição;', 'depende só do pedido da vítima;', 'é impossível, porque o crime ocorreu fora do país;', 'é possível apenas se ele for naturalizado português.'], gab: 0, com: 'É extraterritorialidade <b>condicionada</b>. O fato precisa, por exemplo, ser crime também em Portugal.', ex: ['', 'Isso vale para os crimes do inciso I do art. 7º.', 'A lei exige outras condições.', 'A lei alcança crimes de brasileiros no exterior.', 'A lei não faz essa exigência.'] },
    { id: 'lx-fgv07', b: 'FGV', tipo: 'ME', s: 'leg', d: 3, k: 'lx-c4', l: ['c39'], pg: 'ccc-c', q: 'A lei pune o comércio de drogas, mas deixa a uma portaria a lista das substâncias proibidas. Essa lei é um exemplo de:',
      alt: ['violação da reserva legal, por usar portaria;', 'lei excepcional;', 'analogia contra o réu;', 'norma penal em branco;', 'lei temporária.'], gab: 3, com: 'O <b>crime</b> está na lei. A portaria só completa um ponto dele.', ex: ['O crime foi criado por lei.', 'Lei excepcional vale para situação anormal.', 'Não há uso de regra de caso parecido.', '', 'Lei temporária tem prazo para acabar.'] },
    { id: 'lx-fcc01', b: 'FCC', tipo: 'ME', s: 'leg', d: 1, k: 'lx-c1', l: ['c39'], pg: 'm-mmm', q: 'A regra de que não há crime sem lei anterior que o defina expressa o princípio da',
      alt: ['insignificância.', 'legalidade.', 'alteridade.', 'intranscendência.', 'humanidade das penas.'], gab: 1, com: 'Ela une a exigência de <b>lei</b> e a de que seja <b>anterior</b> ao fato.', ex: ['Trata das lesões mínimas.', '', 'Impede a punição da autolesão.', 'Impede que a pena passe do condenado.', 'Proíbe penas cruéis, por exemplo.'] },
    { id: 'lx-fcc02', b: 'FCC', tipo: 'ME', s: 'pri', d: 3, k: 'lx-c7', pg: 'iiii-', q: 'Segundo o STF, é critério para aplicar o princípio da insignificância',
      alt: ['a elevada reprovabilidade da conduta.', 'a presença de grave ameaça.', 'a lesão jurídica expressiva.', 'a ofensividade média da conduta.', 'a ausência de periculosidade social da ação.'], gab: 4, com: 'São quatro critérios, <b>todos</b> favoráveis a uma conduta leve.', ex: ['A reprovabilidade deve ser reduzida.', 'A grave ameaça afasta o princípio.', 'A lesão deve ser inexpressiva.', 'A ofensividade deve ser mínima.', ''] },
    { id: 'lx-fcc03', b: 'FCC', tipo: 'ME', s: 'pri', d: 2, k: 'lx-c9', l: ['c45'], pg: 'xx-xx', q: 'Com a morte do condenado, a pena de multa ainda não paga',
      alt: ['é cobrada dos herdeiros, até o valor da herança.', 'é cobrada dos herdeiros, sem limite.', 'não pode ser cobrada dos herdeiros.', 'transforma-se em prisão do herdeiro mais velho.', 'é cobrada em dobro do espólio.'], gab: 2, com: 'Nenhuma <b>pena</b> passa da pessoa do condenado.', ex: ['Esse limite é da reparação do dano.', 'A pena não passa do condenado.', '', 'Ninguém cumpre pena por outra pessoa.', 'Não existe essa regra.'] },
    { id: 'lx-fcc04', b: 'FCC', tipo: 'ME', s: 'tem', d: 2, k: 'lx-c10', l: ['p2'], pg: '-xxxx', q: 'A lei posterior que deixa de considerar o fato como crime faz cessar',
      alt: ['a execução e os efeitos penais da sentença condenatória.', 'apenas os efeitos civis da condenação.', 'a execução e todos os efeitos, inclusive os civis.', 'apenas a execução da pena.', 'somente os processos sem sentença.'], gab: 0, com: 'A sentença ainda serve para a cobrança <b>civil</b> do dano.', ex: ['', 'Os efeitos civis permanecem.', 'Os efeitos civis permanecem.', 'Cessam também os efeitos penais.', 'Alcança também os casos já julgados.'] },
    { id: 'lx-fcc05', b: 'FCC', tipo: 'ME', s: 'lug', d: 2, k: 'lx-c16', l: ['p5'], pg: 'xxx-x', q: 'Para efeitos penais, a embarcação brasileira de natureza pública é extensão do território nacional',
      alt: ['somente em alto-mar.', 'somente nos portos brasileiros.', 'somente em países que tenham tratado com o Brasil.', 'onde quer que se encontre.', 'somente quando transportar militares.'], gab: 3, com: 'O mesmo vale para a que está <b>a serviço do governo</b> brasileiro.', ex: ['Essa é a regra da embarcação privada.', 'A lei não faz esse limite.', 'A lei não exige tratado.', '', 'A lei não exige isso.'] },
    { id: 'lx-fcc06', b: 'FCC', tipo: 'ME', s: 'ext', d: 2, k: 'lx-c20', l: ['p8'], pg: 'i-xxx', q: 'A pena cumprida no estrangeiro, quando idêntica à imposta no Brasil pelo mesmo crime,',
      alt: ['apenas atenua a pena imposta no Brasil.', 'é nela computada.', 'não produz efeito no Brasil.', 'extingue sempre a pena brasileira.', 'aumenta a pena brasileira.'], gab: 1, com: 'Se as penas forem <b>diversas</b>, a de fora apenas atenua a daqui.', ex: ['Essa é a regra das penas diversas.', '', 'A lei manda considerá-la.', 'O desconto é do tempo cumprido.', 'Não existe essa regra.'] },
    { id: 'lx-fcc07', b: 'FCC', tipo: 'ME', s: 'ext', d: 3, k: 'lx-c18', l: ['p7'], pg: 'mmmm-', q: 'Fica sujeito à lei brasileira, ainda que o agente tenha sido condenado no estrangeiro, o crime cometido no exterior',
      alt: ['por brasileiro, contra o patrimônio de um estrangeiro.', 'em aeronave privada brasileira.', 'por estrangeiro contra brasileiro.', 'que o Brasil se obrigou a reprimir por tratado.', 'contra a administração pública, por quem está a seu serviço.'], gab: 4, com: 'São os casos do <b>inciso I</b> do art. 7º do Código Penal.', ex: ['É hipótese condicionada.', 'É hipótese condicionada.', 'Também depende de condições.', 'É hipótese condicionada.', ''] },
    { id: 'lx-fcc08', b: 'FCC', tipo: 'ME', s: 'lug', d: 3, k: 'lx-c15', l: ['p4'], pg: 'xx-xx', q: 'De acordo com o Código Penal, considera-se praticado o crime no lugar',
      alt: ['da ação ou omissão, apenas.', 'do resultado, apenas.', 'da ação ou omissão e no lugar em que se produziu ou deveria produzir-se o resultado.', 'da prisão do agente.', 'da residência da vítima.'], gab: 2, com: 'Basta que <b>parte</b> da conduta ocorra aqui.', ex: ['O lugar do resultado também conta.', 'O lugar da conduta também conta.', '', 'A prisão não define o lugar.', 'A residência não define o lugar.'] }
  ]
});
})();
