/* Central de Estudos — Direito Penal › Teoria do crime. Conteúdo autoral; ids FIXOS. */
(() => {
const P = 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm', I = 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3914.htm';
centralAdd({
  id: 'penal-crime', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Código Penal, arts. 13 a 18 e 22 a 28, e Lei de Introdução ao Código Penal, art. 1º, conferidos no Planalto; doutrina conferida em material de estudo; situações próprias',
  resumo: [
    { t: '🧱 Crime e fato típico', ini: 'para haver crime, o fato precisa estar na lei, ser proibido naquele caso e ser reprovável.', h: `
      <p><b>Crime = fato típico + ilícito + culpável.</b> É a posição que predomina.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Infração</th><th>Pena</th></tr></thead><tbody>
      <tr><td><b>Crime</b></td><td><b>Reclusão</b> ou <b>detenção</b>, com ou sem multa</td></tr>
      <tr><td><b>Contravenção</b></td><td><b>Prisão simples</b> ou <b>multa</b>, ou ambas</td></tr></tbody></table></div>
      <p><b>Fato típico:</b> conduta, resultado, nexo causal e tipicidade.</p>
      <p><b>Causa superveniente relativamente independente:</b> se <b>sozinha</b> produziu o resultado, o agente responde só pelo que já fez.</p>
      <p><b>Quem deve impedir o resultado:</b> quem tem o dever por <b>lei</b>, quem <b>assumiu</b> a responsabilidade e quem <b>criou o risco</b>.</p>` },
    { t: '🎯 Dolo e culpa', ini: 'no dolo, a pessoa quer ou aceita o resultado. Na culpa, ela foi descuidada.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Forma</th><th>O agente</th></tr></thead><tbody>
      <tr><td><b>Dolo direto</b></td><td><b>Quer</b> o resultado</td></tr>
      <tr><td><b>Dolo eventual</b></td><td>Prevê e <b>assume o risco</b></td></tr>
      <tr><td><b>Culpa consciente</b></td><td>Prevê, mas <b>acredita</b> que não ocorrerá</td></tr>
      <tr><td><b>Culpa inconsciente</b></td><td><b>Não prevê</b> o que era previsível</td></tr></tbody></table></div>
      <ul><li><b>Imprudência:</b> faz o que não devia.</li><li><b>Negligência:</b> deixa de fazer o que devia.</li><li><b>Imperícia:</b> falta conhecimento técnico.</li></ul>
      <p><b>Só há crime culposo se a lei disser.</b> O dolo é a regra.</p>` },
    { t: '⛔ Tentativa e figuras próximas', ini: 'o que importa é saber por que o crime não chegou ao fim: foi impedido ou o agente mudou de ideia?', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Figura</th><th>Consequência</th></tr></thead><tbody>
      <tr><td><b>Tentativa</b><br>Impedida por fator alheio</td><td>Pena reduzida de <b>1/3 a 2/3</b></td></tr>
      <tr><td><b>Desistência voluntária</b><br>Parou de executar</td><td>Só os <b>atos já praticados</b></td></tr>
      <tr><td><b>Arrependimento eficaz</b><br>Evitou o resultado</td><td>Só os <b>atos já praticados</b></td></tr>
      <tr><td><b>Arrependimento posterior</b><br>Reparou o dano</td><td>Pena reduzida de <b>1/3 a 2/3</b></td></tr>
      <tr><td><b>Crime impossível</b><br>Meio ou objeto absolutamente impróprio</td><td><b>Não se pune</b></td></tr></tbody></table></div>
      <p><b>Arrependimento posterior exige:</b> crime <b>sem violência</b> ou grave ameaça à pessoa, ato <b>voluntário</b> e reparação até o <b>recebimento da denúncia ou queixa</b>.</p>` },
    { t: '🛡️ Exclusão da ilicitude', ini: 'às vezes, o fato está na lei como crime, mas o direito o autoriza naquela situação.', h: `
      <p><b>Não há crime em:</b> estado de necessidade, legítima defesa, estrito cumprimento do dever legal e exercício regular de direito.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ponto</th><th>Legítima defesa</th><th>Estado de necessidade</th></tr></thead><tbody>
      <tr><td><b>Reage a</b></td><td><b>Agressão injusta</b></td><td><b>Perigo</b></td></tr>
      <tr><td><b>Quando</b></td><td>Atual ou <b>iminente</b></td><td><b>Atual</b></td></tr>
      <tr><td><b>Exige</b></td><td>Meios necessários e <b>moderação</b></td><td>Não haver <b>outro modo</b> de evitar</td></tr></tbody></table></div>
      <p><b>Dever legal de enfrentar o perigo:</b> impede alegar estado de necessidade. Ex.: bombeiro.</p>
      <p><b>Excesso:</b> o agente responde, por <b>dolo</b> ou <b>culpa</b>.</p>` },
    { t: '🧠 Culpabilidade', ini: 'aqui se pergunta se dava para exigir daquela pessoa outra atitude naquele momento.', h: `
      <p><b>Três elementos:</b> imputabilidade, potencial consciência da ilicitude e exigibilidade de conduta diversa.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Situação</th><th>Consequência</th></tr></thead><tbody>
      <tr><td><b>Menor de 18 anos</b></td><td><b>Inimputável</b></td></tr>
      <tr><td>Doente mental <b>inteiramente</b> incapaz de entender</td><td><b>Isento</b> de pena</td></tr>
      <tr><td>Perturbação mental, <b>não inteiramente</b> capaz</td><td>Pena reduzida de <b>1/3 a 2/3</b></td></tr>
      <tr><td>Embriaguez <b>voluntária ou culposa</b></td><td><b>Não exclui</b> a imputabilidade</td></tr>
      <tr><td><b>Emoção ou paixão</b></td><td><b>Não excluem</b> a imputabilidade</td></tr></tbody></table></div>
      <p><b>Coação moral irresistível</b> e <b>ordem não manifestamente ilegal</b> do superior: só responde quem coagiu ou deu a ordem.</p>` }
  ],
  bizus: ['Crime é TIC: típico, ilícito, culpável.', 'Dolo eventual: “dane-se”. Culpa consciente: “vai dar certo”.', 'Parou porque quis? Só o que já fez.', 'Agressão, defesa. Perigo, necessidade.', 'Bebeu porque quis, responde.'],
  jogos: [
    { id: 'qx-j1', tipo: 'liga', t: 'Crime ou contravenção?', op: ['Crime', 'Contravenção'], itens: [
      { q: 'Pena de detenção', r: 0, e: 'Reclusão e detenção são penas de crime.' }, { q: 'Pena de prisão simples', r: 1, e: 'É pena própria da contravenção.' }] },
    { id: 'qx-j2', tipo: 'liga', t: 'Dolo eventual ou culpa consciente?', op: ['Dolo eventual', 'Culpa consciente'], itens: [
      { q: 'Prevê e não se importa', r: 0, e: 'O agente assume o risco.' }, { q: 'Prevê, mas confia que não ocorrerá', r: 1, e: 'O agente não aceita o resultado.' }] },
    { id: 'qx-j3', tipo: 'liga', t: 'Tentativa ou desistência?', op: ['Tentativa', 'Desistência voluntária'], itens: [
      { q: 'A polícia chegou e impediu o furto', r: 0, e: 'O fator é alheio à vontade do agente.' }, { q: 'O agente desistiu no meio e foi embora', r: 1, e: 'Ele podia continuar e não quis.' }] },
    { id: 'qx-j4', tipo: 'liga', t: 'Qual excludente?', op: ['Legítima defesa', 'Estado de necessidade'], itens: [
      { q: 'Reação a um soco', r: 0, e: 'Há agressão injusta.' }, { q: 'Arrombar uma porta para fugir de incêndio', r: 1, e: 'Há perigo atual.' }] },
    { id: 'qx-j5', tipo: 'liga', t: 'Responde pelo crime?', op: ['Responde', 'Não responde'], itens: [
      { q: 'Quem bebeu por vontade própria', r: 0, e: 'Essa embriaguez não exclui a imputabilidade.' }, { q: 'Quem sofreu coação moral irresistível', r: 1, e: 'Só responde quem coagiu.' }] }
  ],
  fonte: {
    li1: { r: 'Lei de Introdução ao Código Penal (DL 3.914/1941), art. 1º', u: I, t: 'Artigo 1º Considera-se <b>crime</b> a infração penal que a lei comina pena de <b>reclusão ou de detenção</b>, quer isoladamente, quer alternativa ou cumulativamente com a pena de multa; <b>contravenção</b>, a infração penal a que a lei comina, isoladamente, pena de <b>prisão simples ou de multa</b>, ou ambas, alternativa ou cumulativamente.' },
    p13: { r: 'Código Penal, art. 13, §§ 1º e 2º', u: P, t: 'Artigo 13 […] § 1º - A superveniência de <b>causa relativamente independente</b> exclui a imputação quando, <b>por si só</b>, produziu o resultado; os <b>fatos anteriores</b>, entretanto, imputam-se a quem os praticou.<br>§ 2º - A omissão é penalmente relevante quando o omitente <b>devia e podia agir</b> para evitar o resultado. O dever de agir incumbe a quem: a) tenha por <b>lei</b> obrigação de cuidado, proteção ou vigilância; b) de outra forma, <b>assumiu a responsabilidade</b> de impedir o resultado; c) com seu comportamento anterior, <b>criou o risco</b> da ocorrência do resultado.' },
    p18: { r: 'Código Penal, art. 18', u: P, t: 'Artigo 18 - Diz-se o crime:<br>I - <b>doloso</b>, quando o agente <b>quis</b> o resultado ou <b>assumiu o risco</b> de produzi-lo;<br>II - <b>culposo</b>, quando o agente deu causa ao resultado por <b>imprudência, negligência ou imperícia</b>.<br>Parágrafo único - <b>Salvo os casos expressos em lei</b>, ninguém pode ser punido por fato previsto como crime, senão quando o pratica <b>dolosamente</b>.' },
    p14: { r: 'Código Penal, arts. 14, II e parágrafo único, 15, 16 e 17', u: P, t: 'Artigo 14 - Diz-se o crime: […] II - <b>tentado</b>, quando, iniciada a execução, não se consuma por <b>circunstâncias alheias à vontade</b> do agente.<br>Parágrafo único - Salvo disposição em contrário, pune-se a tentativa com a pena correspondente ao crime consumado, diminuída de <b>um a dois terços</b>.<br>Artigo 15 - O agente que, <b>voluntariamente</b>, desiste de prosseguir na execução ou impede que o resultado se produza, só responde pelos <b>atos já praticados</b>.<br>Artigo 16 - Nos crimes cometidos <b>sem violência ou grave ameaça à pessoa</b>, reparado o dano ou restituída a coisa, até o <b>recebimento da denúncia ou da queixa</b>, por ato voluntário do agente, a pena será reduzida de <b>um a dois terços</b>.<br>Artigo 17 - Não se pune a tentativa quando, por <b>ineficácia absoluta do meio</b> ou por <b>absoluta impropriedade do objeto</b>, é impossível consumar-se o crime.' },
    p23: { r: 'Código Penal, arts. 23, 24, § 1º, e 25 (caput)', u: P, t: 'Artigo 23 - Não há crime quando o agente pratica o fato: I - em <b>estado de necessidade</b>; II - em <b>legítima defesa</b>; III - em <b>estrito cumprimento de dever legal</b> ou no <b>exercício regular de direito</b>.<br>Parágrafo único - O agente, em qualquer das hipóteses deste artigo, responderá pelo <b>excesso doloso ou culposo</b>.<br>Artigo 24 - Considera-se em estado de necessidade quem pratica o fato para salvar de <b>perigo atual</b>, que não provocou por sua vontade, nem podia de outro modo evitar, direito próprio ou alheio, cujo sacrifício, nas circunstâncias, não era razoável exigir-se.<br>§ 1º - Não pode alegar estado de necessidade quem tinha o <b>dever legal de enfrentar o perigo</b>.<br>Artigo 25 - Entende-se em legítima defesa quem, usando <b>moderadamente dos meios necessários</b>, repele <b>injusta agressão, atual ou iminente</b>, a direito seu ou de outrem.' },
    p22: { r: 'Código Penal, art. 22', u: P, t: 'Artigo 22 - Se o fato é cometido sob <b>coação irresistível</b> ou em estrita obediência a <b>ordem, não manifestamente ilegal</b>, de superior hierárquico, só é punível o <b>autor da coação ou da ordem</b>.' },
    p26: { r: 'Código Penal, arts. 26, parágrafo único, 27 e 28, I e II', u: P, t: 'Artigo 26 […] Parágrafo único - A pena <b>pode ser reduzida de um a dois terços</b>, se o agente, em virtude de perturbação de saúde mental ou por desenvolvimento mental incompleto ou retardado <b>não era inteiramente capaz</b> de entender o caráter ilícito do fato ou de determinar-se de acordo com esse entendimento.<br>Artigo 27 - Os menores de <b>18 (dezoito) anos</b> são penalmente inimputáveis, ficando sujeitos às normas estabelecidas na legislação especial.<br>Artigo 28 - <b>Não excluem</b> a imputabilidade penal: I - a <b>emoção ou a paixão</b>; II - a embriaguez, <b>voluntária ou culposa</b>, pelo álcool ou substância de efeitos análogos.' }
  },
  lei: [['li1', 'p13'], ['p18'], ['p14'], ['p23'], ['p22', 'p26']],
  subs: [['fat', 'Crime e fato típico'], ['dol', 'Dolo e culpa'], ['ten', 'Tentativa e figuras próximas'], ['ili', 'Exclusão da ilicitude'], ['cul', 'Culpabilidade']],
  tec: [],
  cards: [
    { id: 'qx-c1', f: 'Crime × contravenção: qual é a pena?', v: '• Crime: <b>reclusão ou detenção</b><br>• Contravenção: <b>prisão simples ou multa</b>' },
    { id: 'qx-c2', f: 'Elementos do crime?', v: 'Fato <b>típico</b>, <b>ilícito</b> e <b>culpável</b>' },
    { id: 'qx-c3', f: 'Elementos do fato típico?', v: '• Conduta<br>• Resultado<br>• Nexo causal<br>• Tipicidade' },
    { id: 'qx-c4', f: 'Causa nova produziu sozinha a morte?', v: 'O agente responde só pelos <b>atos anteriores</b>' },
    { id: 'qx-c5', f: 'Quem responde por não impedir o resultado?', v: 'Quem:<br>• tem o dever por <b>lei</b><br>• <b>assumiu</b> o cuidado<br>• <b>criou o risco</b>' },
    { id: 'qx-c6', f: 'Dolo eventual × culpa consciente?', v: '• Dolo: <b>aceita</b> o resultado<br>• Culpa: <b>acredita</b> que não ocorrerá' },
    { id: 'qx-c7', f: 'Imprudência, negligência e imperícia?', v: '• <b>Faz</b> o que não devia<br>• <b>Não faz</b> o que devia<br>• Falta <b>técnica</b>' },
    { id: 'qx-c8', f: 'Quando se pune a forma culposa?', v: 'Só quando a <b>lei previr</b>' },
    { id: 'qx-c9', f: 'Pena da tentativa?', v: 'A do consumado, menos <b>1/3 a 2/3</b>' },
    { id: 'qx-c10', f: 'Agente desistiu ou evitou o resultado?', v: 'Só responde pelos <b>atos já praticados</b>' },
    { id: 'qx-c11', f: 'Arrependimento posterior?', v: '• Sem violência à pessoa<br>• Até o <b>recebimento da denúncia</b><br>• Reduz <b>1/3 a 2/3</b>' },
    { id: 'qx-c12', f: 'Quando o crime é impossível?', v: 'Meio ou objeto <b>absolutamente</b> impróprio' },
    { id: 'qx-c13', f: 'Quais são as excludentes de ilicitude?', v: '• Estado de necessidade<br>• Legítima defesa<br>• Dever legal<br>• Exercício de direito' },
    { id: 'qx-c14', f: 'Legítima defesa × estado de necessidade?', v: '• Defesa: <b>agressão injusta</b><br>• Necessidade: <b>perigo atual</b>' },
    { id: 'qx-c15', f: 'Bombeiro pode alegar estado de necessidade?', v: '<b>Não</b>, diante do perigo que deve enfrentar' },
    { id: 'qx-c16', f: 'Excesso na legítima defesa?', v: 'Responde por <b>dolo ou culpa</b>' },
    { id: 'qx-c17', f: 'Elementos da culpabilidade?', v: '• Imputabilidade<br>• Potencial consciência da ilicitude<br>• Exigibilidade de conduta diversa' },
    { id: 'qx-c18', f: 'Coação irresistível ou ordem não claramente ilegal?', v: 'Só responde quem <b>coagiu ou mandou</b>' },
    { id: 'qx-c19', f: 'Embriaguez voluntária?', v: '<b>Não exclui</b> a imputabilidade' },
    { id: 'qx-c20', f: 'Agente não inteiramente capaz de entender?', v: 'Pena reduzida de <b>1/3 a 2/3</b>' }
  ],
  questoes: [
    { id: 'qx-ce01', b: 'Cebraspe', tipo: 'CE', s: 'fat', d: 2, k: 'qx-c3', q: 'Nos crimes que exigem resultado, o nexo causal é um dos elementos do fato típico.', gab: 'C', com: 'Ele liga a <b>conduta</b> ao <b>resultado</b>.' },
    { id: 'qx-ce02', b: 'Cebraspe', tipo: 'CE', s: 'dol', d: 3, k: 'qx-c6', q: 'Há culpa consciente quando o agente prevê o resultado, mas acredita sinceramente que ele não ocorrerá.', gab: 'C', com: 'No <b>dolo eventual</b>, ele também prevê, mas aceita o resultado.' },
    { id: 'qx-ce03', b: 'Cebraspe', tipo: 'CE', s: 'ten', d: 3, k: 'qx-c11', l: ['p14'], pg: 'c', q: 'No furto simples, a devolução voluntária da coisa antes do recebimento da denúncia extingue a punibilidade.', gab: 'E', x: ['extingue a punibilidade', 'reduz a pena'], com: '<b>O correto seria:</b> é o <b>arrependimento posterior</b>. A redução é de um a dois terços.' },
    { id: 'qx-ce04', b: 'Cebraspe', tipo: 'CE', s: 'ili', d: 3, k: 'qx-c15', l: ['p23'], pg: 'x', q: 'O bombeiro em serviço pode alegar estado de necessidade para fugir do perigo que tem o dever legal de enfrentar.', gab: 'E', x: ['pode', 'não pode'], com: '<b>O correto seria:</b> o <b>dever legal</b> de enfrentar o perigo afasta essa excludente.' },
    { id: 'qx-ce05', b: 'Cebraspe', tipo: 'CE', s: 'cul', d: 2, k: 'qx-c17', q: 'A potencial consciência da ilicitude é um dos elementos da culpabilidade.', gab: 'C', com: 'Os outros são a <b>imputabilidade</b> e a <b>exigibilidade de conduta diversa</b>.' },
    { id: 'qx-ce06', b: 'Cebraspe', tipo: 'CE', s: 'cul', d: 3, k: 'qx-c19', l: ['p26'], pg: 'i', q: 'A embriaguez voluntária pelo álcool exclui a imputabilidade penal.', gab: 'E', x: ['exclui', 'não exclui'], com: '<b>O correto seria:</b> só isenta de pena a embriaguez <b>completa e acidental</b> que retire toda a capacidade de entender ou de se controlar.' },
    { id: 'qx-ce07', b: 'Cebraspe', tipo: 'CE', s: 'ili', d: 3, k: 'qx-c16', l: ['p23'], q: 'Quem age em legítima defesa responde pelo excesso, seja ele doloso ou culposo.', gab: 'C', com: 'A regra vale para <b>todas</b> as excludentes de ilicitude do Código Penal.' },
    { id: 'qx-ce08', b: 'Cebraspe', tipo: 'CE', s: 'dol', d: 2, k: 'qx-c8', l: ['p18'], pg: 'r', q: 'Quando a lei descreve um crime e nada diz sobre a forma culposa, o agente pode ser punido por culpa.', gab: 'E', x: ['pode', 'não pode'], com: '<b>O correto seria:</b> a punição por culpa exige <b>previsão expressa</b> em lei.' },
    { id: 'qx-ce09', b: 'Cebraspe', tipo: 'CE', s: 'ten', d: 2, k: 'qx-c9', l: ['p14'], q: 'Salvo disposição em contrário, a tentativa é punida com a pena do crime consumado, diminuída de um a dois terços.', gab: 'C', com: 'Quanto mais <b>perto da consumação</b>, menor tende a ser a redução.' },
    { id: 'qx-fgv01', b: 'FGV', tipo: 'ME', s: 'dol', d: 3, k: 'qx-c6', l: ['p18'], pg: 'cccc-', q: 'Em uma festa, Rui atirou várias vezes na direção de um grupo de pessoas só para assustar. Ele percebeu que poderia matar alguém e não se importou com isso. Uma pessoa morreu. Quanto à morte, Rui agiu com:',
      alt: ['culpa consciente;', 'culpa inconsciente;', 'dolo direto;', 'imperícia;', 'dolo eventual.'], gab: 4, com: 'Ele <b>previu e aceitou</b> o resultado.', ex: ['Ele não confiava que a morte deixaria de ocorrer.', 'Ele previu a possibilidade da morte.', 'A morte não era o seu objetivo.', 'Não se trata de falta de conhecimento técnico.', ''] },
    { id: 'qx-fgv02', b: 'FGV', tipo: 'ME', s: 'ten', d: 3, k: 'qx-c10', l: ['p14'], pg: 'cc-cc', q: 'Com intenção de matar, Ana pôs veneno na comida do marido. Depois que ele comeu, ela se arrependeu, deu o antídoto e o levou ao hospital. Ele sobreviveu, com lesões. Ana responderá:',
      alt: ['por homicídio consumado;', 'por tentativa de homicídio;', 'só pelas lesões que causou;', 'por nada, pois o arrependimento extingue tudo;', 'por homicídio culposo.'], gab: 2, com: 'É <b>arrependimento eficaz</b>: a própria agente evitou a morte.', ex: ['A morte não ocorreu.', 'A morte foi evitada pela vontade da própria agente.', '', 'Os atos já praticados são puníveis.', 'Não houve morte.'] },
    { id: 'qx-fgv03', b: 'FGV', tipo: 'ME', s: 'ten', d: 3, k: 'qx-c12', l: ['p14'], pg: '-cccc', q: 'Querendo matar um desafeto, Caio disparou contra ele uma arma. Só então descobriu que era de brinquedo e que jamais poderia ferir alguém. Quanto ao homicídio, a situação é de:',
      alt: ['crime impossível, sem punição da tentativa;', 'tentativa, com pena reduzida;', 'desistência voluntária;', 'arrependimento posterior;', 'crime consumado, pela intenção de matar.'], gab: 0, com: 'O meio era <b>absolutamente ineficaz</b>.', ex: ['', 'A consumação era impossível desde o início.', 'Caio não desistiu de agir.', 'Não houve reparação de dano.', 'A intenção não basta para consumar o crime.'] },
    { id: 'qx-fgv04', b: 'FGV', tipo: 'ME', s: 'fat', d: 3, k: 'qx-c4', l: ['p13'], pg: 'cxc-c', q: 'Davi atirou em Téo para matá-lo. Téo foi internado e se recuperava. Dias depois, um incêndio no hospital o matou, sem relação com o ferimento. Davi responderá por:',
      alt: ['incêndio com resultado morte;', 'homicídio consumado;', 'homicídio culposo;', 'tentativa de homicídio;', 'nenhum crime, pois a morte veio do incêndio.'], gab: 3, com: 'O incêndio produziu a morte <b>por si só</b>.', ex: ['Davi não causou o incêndio.', 'A morte veio de causa que, sozinha, a produziu.', 'Davi quis matar.', '', 'Os fatos anteriores continuam imputados a ele.'] },
    { id: 'qx-fgv05', b: 'FGV', tipo: 'ME', s: 'fat', d: 3, k: 'qx-c5', l: ['p13'], pg: 'x-xxx', q: 'Uma babá, contratada para cuidar de uma criança, viu que ela se afogava na piscina rasa. Podia salvá-la sem risco, mas nada fez, porque desejava a morte dela. A criança morreu. A babá:',
      alt: ['não responde, porque nada fez;', 'responde por homicídio doloso;', 'não responde, porque não é parente;', 'responde só por omissão de socorro;', 'responde por contravenção.'], gab: 1, com: 'Ela <b>assumiu a responsabilidade</b> de impedir o resultado.', ex: ['A omissão é relevante para quem devia e podia agir.', '', 'O dever também nasce de quem assumiu o cuidado.', 'Ela tinha o dever especial de impedir a morte.', 'O fato corresponde a crime de homicídio.'] },
    { id: 'qx-fgv06', b: 'FGV', tipo: 'ME', s: 'ili', d: 3, k: 'qx-c14', l: ['p23'], pg: 'ccxc-', q: 'Atacado na rua por um cão sem dono, Leo quebrou a porta de vidro de uma loja para se abrigar. Era o único modo de se salvar. Quanto ao dano à porta, ele agiu em:',
      alt: ['exercício regular de direito;', 'legítima defesa;', 'situação sem excludente, pois a loja não tinha culpa;', 'estrito cumprimento do dever legal;', 'estado de necessidade.'], gab: 4, com: 'Não houve agressão humana, e sim <b>perigo atual</b>.', ex: ['Ele não tinha direito prévio de quebrar a porta.', 'Ela exige agressão injusta, que vem de pessoa.', 'O estado de necessidade pode atingir bem de inocente.', 'Nenhuma lei o obrigava a quebrar a porta.', ''] },
    { id: 'qx-fgv07', b: 'FGV', tipo: 'ME', s: 'cul', d: 3, k: 'qx-c18', l: ['p22'], pg: 'xx-xx', q: 'Bandidos fizeram a família de um gerente refém e ameaçaram matá-la. Sem outra saída, ele abriu o cofre do banco e entregou o dinheiro. Pelo roubo:',
      alt: ['responde o gerente, sozinho;', 'respondem o gerente e os bandidos, com a mesma pena;', 'respondem só os bandidos;', 'responde o gerente, com pena reduzida;', 'ninguém responde, pois houve coação.'], gab: 2, com: 'Não se podia exigir dele <b>outra conduta</b>.', ex: ['Ele agiu sob coação irresistível.', 'O gerente não é punível.', '', 'A coação irresistível afasta a punição.', 'O autor da coação é punível.'] },
    { id: 'qx-fcc01', b: 'FCC', tipo: 'ME', s: 'fat', d: 1, k: 'qx-c1', l: ['li1'], pg: '-mmmm', q: 'A infração penal punida apenas com prisão simples é',
      alt: ['contravenção.', 'crime doloso.', 'crime culposo.', 'crime tentado.', 'infração administrativa.'], gab: 0, com: 'A prisão simples é pena <b>própria</b> dessa infração.', ex: ['', 'Crime tem pena de reclusão ou detenção.', 'Crime tem pena de reclusão ou detenção.', 'Crime tem pena de reclusão ou detenção.', 'Prisão simples é sanção penal.'] },
    { id: 'qx-fcc02', b: 'FCC', tipo: 'ME', s: 'fat', d: 2, k: 'qx-c2', pg: 'xxx-x', q: 'Na concepção tripartida, que predomina no Brasil, crime é o fato',
      alt: ['típico e culpável.', 'ilícito e punível.', 'típico e ilícito.', 'típico, ilícito e culpável.', 'típico, culpável e punível.'], gab: 3, com: 'Na concepção <b>bipartida</b>, a culpabilidade fica de fora.', ex: ['Faltou a ilicitude.', 'Faltaram a tipicidade e a culpabilidade.', 'É a concepção bipartida.', '', 'A punibilidade não é elemento, e faltou a ilicitude.'] },
    { id: 'qx-fcc03', b: 'FCC', tipo: 'ME', s: 'dol', d: 2, k: 'qx-c7', l: ['p18'], pg: 'c-ccc', q: 'A culpa que decorre da falta de conhecimento técnico para exercer uma atividade é chamada de',
      alt: ['imprudência.', 'imperícia.', 'negligência.', 'culpa consciente.', 'dolo eventual.'], gab: 1, com: 'Ex.: motorista profissional que <b>não domina</b> o veículo que dirige.', ex: ['É agir de modo arriscado.', '', 'É deixar de tomar o cuidado devido.', 'Trata da previsão do resultado.', 'É forma de dolo.'] },
    { id: 'qx-fcc04', b: 'FCC', tipo: 'ME', s: 'ten', d: 3, k: 'qx-c9', l: ['p14'], pg: 'kk-kk', q: 'Em um crime tentado, sem regra especial, a pena do crime consumado seria de 9 anos. Com a menor redução prevista para a tentativa, a pena será de',
      alt: ['3 anos.', '4 anos e 6 meses.', '6 anos.', '7 anos e 6 meses.', '9 anos.'], gab: 2, com: 'A menor redução é de <b>1/3</b>: 9 − 3 = 6.', ex: ['É a pena com a maior redução, de 2/3.', 'Reduziu pela metade.', '', 'Reduziu só 1/6.', 'Não aplicou a redução.'] },
    { id: 'qx-fcc05', b: 'FCC', tipo: 'ME', s: 'ili', d: 2, k: 'qx-c13', l: ['p23'], pg: 'mmmm-', q: 'Exclui a ilicitude do fato',
      alt: ['a menoridade penal.', 'a coação moral irresistível.', 'a emoção.', 'a embriaguez voluntária.', 'o exercício regular de direito.'], gab: 4, com: 'As quatro excludentes estão no <b>art. 23</b> do Código Penal.', ex: ['Exclui a culpabilidade.', 'Exclui a culpabilidade.', 'Não exclui a imputabilidade nem a ilicitude.', 'Não exclui a imputabilidade nem a ilicitude.', ''] },
    { id: 'qx-fcc06', b: 'FCC', tipo: 'ME', s: 'ili', d: 3, k: 'qx-c14', l: ['p23'], pg: 'xx-xx', q: 'Na legítima defesa, a agressão injusta deve ser',
      alt: ['apenas atual.', 'passada ou atual.', 'atual ou iminente.', 'futura e certa.', 'sempre contra o próprio defensor.'], gab: 2, com: 'O <b>perigo</b> do estado de necessidade, na letra da lei, é apenas atual.', ex: ['A iminente também autoriza a defesa.', 'Reagir a agressão passada é vingança.', '', 'Só se admite a que está prestes a ocorrer.', 'A defesa de outra pessoa também é aceita.'] },
    { id: 'qx-fcc07', b: 'FCC', tipo: 'ME', s: 'cul', d: 3, k: 'qx-c20', l: ['p26'], pg: '-xxxx', q: 'Por perturbação da saúde mental, o agente não era inteiramente capaz de entender o caráter ilícito do fato. Nesse caso, a pena',
      alt: ['pode ser reduzida de um a dois terços.', 'não sofre alteração.', 'é sempre excluída.', 'é aumentada pela metade.', 'é trocada por multa em todos os casos.'], gab: 0, com: 'É a chamada <b>semi-imputabilidade</b>.', ex: ['', 'A lei permite a redução.', 'A isenção exige incapacidade inteira.', 'Não existe esse aumento.', 'A lei não prevê essa troca.'] },
    { id: 'qx-fcc08', b: 'FCC', tipo: 'ME', s: 'cul', d: 3, k: 'qx-c18', l: ['p22'], pg: 'xcc-c', q: 'Um servidor cumpriu, nos seus exatos termos, ordem de superior hierárquico que não era manifestamente ilegal, e o fato era crime. É punível',
      alt: ['apenas o servidor que cumpriu a ordem.', 'o servidor e o superior, com a mesma pena.', 'ninguém, pois houve dever de obediência.', 'apenas o autor da ordem.', 'o órgão público, com multa penal.'], gab: 3, com: 'Se a ilegalidade fosse <b>evidente</b>, o subordinado também responderia.', ex: ['Ele não é punível nesse caso.', 'O subordinado não é punível nesse caso.', 'O autor da ordem responde.', '', 'A lei pune o autor da ordem.'] }
  ]
});
})();
