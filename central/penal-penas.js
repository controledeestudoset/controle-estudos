/* Central de Estudos — Direito Penal › Penas. Conteúdo autoral; ids FIXOS. */
(() => {
const P = 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm';
centralAdd({
  id: 'penal-penas', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Código Penal, arts. 32, 33, 44, 49, 51, 59 a 68, 75, 77, 83 e 107 a 117, conferidos no Planalto; Súmulas 231 e 269 do STJ conferidas em material de estudo; situações próprias',
  resumo: [
    { t: '🔒 Espécies de pena e regimes', ini: 'a pena pode tirar a liberdade, limitar direitos ou cobrar dinheiro.', h: `
      <p><b>São três espécies:</b> privativas de liberdade, restritivas de direitos e multa.</p>
      <ul><li><b>Reclusão:</b> pode começar no fechado, semiaberto ou aberto.</li><li><b>Detenção:</b> semiaberto ou aberto. Só vai ao fechado por <b>transferência</b> necessária.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Pena de reclusão</th><th>Regime inicial</th></tr></thead><tbody>
      <tr><td><b>Mais de 8</b> anos</td><td><b>Fechado</b></td></tr>
      <tr><td><b>Mais de 4 até 8</b> anos, não reincidente</td><td>Pode ser <b>semiaberto</b></td></tr>
      <tr><td><b>Até 4</b> anos, não reincidente</td><td>Pode ser <b>aberto</b></td></tr></tbody></table></div>
      <p><b>Crime contra a administração pública:</b> só progride de regime quem <b>repara o dano</b> ou devolve o produto do crime.</p>
      <p><b>Limite de cumprimento:</b> <b>40 anos</b>.</p>` },
    { t: '🔄 Restritivas de direitos e multa', ini: 'em casos menos graves, o juiz troca a prisão por outra pena.', h: `
      <p><b>A troca exige:</b></p>
      <ul><li>pena de <b>até 4 anos</b>, sem violência ou grave ameaça à pessoa. No crime <b>culposo</b>, vale para <b>qualquer</b> pena;</li><li>réu <b>não reincidente</b> em crime doloso, em regra;</li><li>circunstâncias pessoais <b>favoráveis</b>.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Pena</th><th>Troca por</th></tr></thead><tbody>
      <tr><td><b>Até 1</b> ano</td><td>Multa <b>ou</b> uma restritiva</td></tr>
      <tr><td><b>Mais de 1</b> ano</td><td>Uma restritiva <b>e</b> multa, ou <b>duas</b> restritivas</td></tr></tbody></table></div>
      <p><b>Multa:</b> de <b>10 a 360</b> dias-multa. Se não for paga, vira <b>dívida de valor</b>, e não prisão.</p>` },
    { t: '🧮 Cálculo da pena', ini: 'o juiz calcula a pena em três passos, sempre na mesma ordem.', h: `
      <ol><li><b>Pena-base:</b> circunstâncias judiciais, como antecedentes e motivos.</li><li><b>Atenuantes e agravantes.</b></li><li><b>Causas de diminuição e de aumento.</b></li></ol>
      <p><b>Atenuante não leva a pena abaixo do mínimo</b> (Súmula 231 do STJ). A causa de diminuição pode levar.</p>
      <p><b>Reincidência:</b> novo crime <b>depois do trânsito em julgado</b> da condenação anterior.</p>
      <ul><li>perde o efeito após <b>mais de 5 anos</b> do cumprimento ou da extinção da pena;</li><li>não contam os crimes <b>militares próprios</b> e os <b>políticos</b>.</li></ul>` },
    { t: '🕊️ Sursis e livramento condicional', ini: 'no sursis, a pessoa nem começa a cumprir a prisão. No livramento, sai antes do fim.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ponto</th><th>Sursis</th><th>Livramento</th></tr></thead><tbody>
      <tr><td><b>Pena</b></td><td><b>Até 2</b> anos</td><td><b>2 anos ou mais</b></td></tr>
      <tr><td><b>Momento</b></td><td><b>Antes</b> de cumprir</td><td><b>Depois</b> de cumprir parte</td></tr>
      <tr><td><b>Prazo</b></td><td>Suspensa por <b>2 a 4</b> anos</td><td>O que <b>falta</b> da pena</td></tr></tbody></table></div>
      <p><b>Sursis para maior de 70 anos ou por saúde:</b> pena até <b>4</b> anos, suspensa por <b>4 a 6</b>.</p>
      <p><b>Fração no livramento, em regra:</b></p>
      <ul><li><b>mais de 1/3</b>: não reincidente em crime doloso, com bons antecedentes;</li><li><b>mais da metade</b>: reincidente em crime doloso;</li><li><b>mais de 2/3</b>: crime hediondo e outros da lista. O reincidente <b>específico</b> não tem direito.</li></ul>` },
    { t: '⌛ Extinção da punibilidade', ini: 'em certos casos, o Estado perde o direito de punir. O mais comum é passar o prazo.', h: `
      <p><b>Exemplos:</b> morte do agente, anistia, graça, indulto, prescrição, decadência e perdão judicial.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Prescrição</th><th>Base do cálculo</th></tr></thead><tbody>
      <tr><td><b>Antes</b> do trânsito em julgado</td><td>Pena <b>máxima</b> prevista na lei</td></tr>
      <tr><td><b>Depois</b> do trânsito em julgado</td><td>Pena <b>aplicada</b>. Reincidente: prazo <b>+1/3</b></td></tr></tbody></table></div>
      <p><b>Pela metade:</b> menor de <b>21</b> anos na data do crime ou maior de <b>70</b> na data da sentença. Não vale em caso de violência sexual contra a mulher.</p>
      <p><b>Interrompe, e o prazo recomeça:</b> por exemplo, o <b>recebimento da denúncia</b> e a publicação da sentença condenatória recorrível.</p>
      <p><b>Só multa:</b> prescreve em <b>2 anos</b>.</p>` }
  ],
  bizus: ['Até 4, aberto. Até 8, semi. Passou de 8, fechado.', 'Multa não paga vira dívida, não cadeia.', 'Base, depois as antes, por fim as causas.', 'Sursis: nem entra. Livramento: sai antes.', 'Antes, a máxima; depois, a aplicada.'],
  jogos: [
    { id: 'zp-j1', tipo: 'liga', t: 'Regime inicial, réu não reincidente', op: ['Fechado', 'Pode semiaberto', 'Pode aberto'], itens: [
      { q: 'Reclusão de 9 anos', r: 0, e: 'Passa de 8 anos.' }, { q: 'Reclusão de 6 anos', r: 1, e: 'Está entre 4 e 8 anos.' }, { q: 'Reclusão de 3 anos', r: 2, e: 'Não passa de 4 anos.' }] },
    { id: 'zp-j2', tipo: 'liga', t: 'A prisão pode virar restritiva?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Furto sem violência, pena de 2 anos', r: 0, e: 'Pena até 4 anos, sem violência.' }, { q: 'Roubo com grave ameaça, pena de 4 anos', r: 1, e: 'A grave ameaça impede.' }] },
    { id: 'zp-j3', tipo: 'liga', t: 'Em qual fase entra?', op: ['1ª fase', '2ª fase', '3ª fase'], itens: [
      { q: 'Motivos do crime, como circunstância judicial', r: 0, e: 'Entram na pena-base.' }, { q: 'Reincidência', r: 1, e: 'É agravante.' }, { q: 'Tentativa', r: 2, e: 'É causa de diminuição.' }] },
    { id: 'zp-j4', tipo: 'liga', t: 'Sursis ou livramento?', op: ['Sursis', 'Livramento'], itens: [
      { q: 'A prisão nem começa a ser cumprida', r: 0, e: 'A execução fica suspensa.' }, { q: 'Exige cumprir parte da pena', r: 1, e: 'Ele sai antes do fim.' }] },
    { id: 'zp-j5', tipo: 'liga', t: 'Qual pena regula a prescrição?', op: ['Máxima da lei', 'Aplicada'], itens: [
      { q: 'Ainda não há sentença', r: 0, e: 'Só existe a pena prevista na lei.' }, { q: 'A condenação já transitou em julgado', r: 1, e: 'A pena já está definida.' }] }
  ],
  fonte: {
    a33: { r: 'Código Penal, arts. 32 e 33, caput e §§ 2º e 4º', u: P, t: 'Artigo 32 - As penas são: I - <b>privativas de liberdade</b>; II - <b>restritivas de direitos</b>; III - de <b>multa</b>.<br>Artigo 33 - A pena de <b>reclusão</b> deve ser cumprida em regime fechado, semi-aberto ou aberto. A de <b>detenção</b>, em regime semi-aberto, ou aberto, salvo necessidade de transferência a regime fechado.<br>§ 2º […] a) o condenado a pena <b>superior a 8 (oito) anos</b> deverá começar a cumpri-la em regime <b>fechado</b>; b) o condenado não reincidente, cuja pena seja superior a <b>4 (quatro) anos e não exceda a 8 (oito)</b>, poderá, desde o princípio, cumpri-la em regime <b>semi-aberto</b>; c) o condenado não reincidente, cuja pena seja <b>igual ou inferior a 4 (quatro) anos</b>, poderá, desde o início, cumpri-la em regime <b>aberto</b>.<br>§ 4º O condenado por <b>crime contra a administração pública</b> terá a progressão de regime do cumprimento da pena condicionada à <b>reparação do dano</b> que causou, ou à <b>devolução do produto</b> do ilícito praticado, com os acréscimos legais.' },
    a75: { r: 'Código Penal, art. 75, caput', u: P, t: 'Artigo 75. O tempo de cumprimento das penas privativas de liberdade não pode ser superior a <b>40 (quarenta) anos</b>.' },
    a44: { r: 'Código Penal, art. 44, I, II e § 2º', u: P, t: 'Artigo 44. As penas restritivas de direitos são autônomas e substituem as privativas de liberdade, quando:<br>I - aplicada pena privativa de liberdade <b>não superior a quatro anos</b> e o crime não for cometido com <b>violência ou grave ameaça à pessoa</b> ou, <b>qualquer que seja a pena</b> aplicada, se o crime for <b>culposo</b>;<br>II - o réu <b>não for reincidente em crime doloso</b>; […]<br>§ 2º Na condenação <b>igual ou inferior a um ano</b>, a substituição pode ser feita por <b>multa ou por uma</b> pena restritiva de direitos; se <b>superior a um ano</b>, a pena privativa de liberdade pode ser substituída por <b>uma pena restritiva de direitos e multa ou por duas</b> restritivas de direitos.' },
    a49: { r: 'Código Penal, arts. 49 e 51 (caputs)', u: P, t: 'Artigo 49 - A pena de multa consiste no pagamento ao fundo penitenciário da quantia fixada na sentença e calculada em dias-multa. Será, no mínimo, de <b>10 (dez)</b> e, no máximo, de <b>360 (trezentos e sessenta)</b> dias-multa.<br>Artigo 51. Transitada em julgado a sentença condenatória, a multa será executada perante o juiz da execução penal e será considerada <b>dívida de valor</b>, aplicáveis as normas relativas à dívida ativa da Fazenda Pública, inclusive no que concerne às causas interruptivas e suspensivas da prescrição.' },
    a68: { r: 'Código Penal, art. 68, caput', u: P, t: 'Artigo 68 - A <b>pena-base</b> será fixada atendendo-se ao critério do art. 59 deste Código; em seguida serão consideradas as circunstâncias <b>atenuantes e agravantes</b>; por último, as <b>causas de diminuição e de aumento</b>.' },
    a63: { r: 'Código Penal, arts. 63 e 64', u: P, t: 'Artigo 63 - Verifica-se a <b>reincidência</b> quando o agente comete novo crime, <b>depois de transitar em julgado</b> a sentença que, no País ou no estrangeiro, o tenha condenado por <b>crime anterior</b>.<br>Artigo 64 - Para efeito de reincidência: I - <b>não prevalece</b> a condenação anterior, se entre a data do <b>cumprimento ou extinção da pena</b> e a infração posterior tiver decorrido período de tempo <b>superior a 5 (cinco) anos</b>, computado o período de prova da suspensão ou do livramento condicional, se não ocorrer revogação; II - não se consideram os crimes <b>militares próprios e políticos</b>.' },
    a77: { r: 'Código Penal, art. 77, caput e § 2º', u: P, t: 'Artigo 77 - A execução da pena privativa de liberdade, <b>não superior a 2 (dois) anos</b>, poderá ser suspensa, por <b>2 (dois) a 4 (quatro) anos</b>, desde que: […]<br>§ 2º A execução da pena privativa de liberdade, <b>não superior a quatro anos</b>, poderá ser suspensa, por <b>quatro a seis anos</b>, desde que o condenado seja <b>maior de setenta anos</b> de idade, ou razões de <b>saúde</b> justifiquem a suspensão.' },
    a83: { r: 'Código Penal, art. 83, caput, I, II e V', u: P, t: 'Artigo 83 - O juiz poderá conceder livramento condicional ao condenado a pena privativa de liberdade <b>igual ou superior a 2 (dois) anos</b>, desde que:<br>I - cumprida <b>mais de um terço</b> da pena se o condenado não for reincidente em crime doloso e tiver bons antecedentes;<br>II - cumprida <b>mais da metade</b> se o condenado for reincidente em crime doloso; […]<br>V - cumpridos <b>mais de dois terços</b> da pena, nos casos de condenação por crime hediondo, prática de tortura, tráfico ilícito de entorpecentes e drogas afins, tráfico de pessoas e terrorismo, se o apenado <b>não for reincidente específico</b> em crimes dessa natureza.' },
    a107: { r: 'Código Penal, arts. 107, I, II, IV e IX, 109 e 110 (caputs)', u: P, t: 'Artigo 107 - Extingue-se a punibilidade: I - pela <b>morte do agente</b>; II - pela <b>anistia, graça ou indulto</b>; […] IV - pela <b>prescrição, decadência ou perempção</b>; […] IX - pelo <b>perdão judicial</b>, nos casos previstos em lei.<br>Artigo 109. A prescrição, <b>antes</b> de transitar em julgado a sentença final, salvo o disposto no § 1º do art. 110 deste Código, regula-se pelo <b>máximo da pena</b> privativa de liberdade <b>cominada</b> ao crime […].<br>Artigo 110 - A prescrição <b>depois</b> de transitar em julgado a sentença condenatória regula-se pela <b>pena aplicada</b> e verifica-se nos prazos fixados no artigo anterior, os quais se aumentam de <b>um terço</b>, se o condenado é <b>reincidente</b>.' },
    a115: { r: 'Código Penal, arts. 114, I, 115 e 117, I e IV', u: P, t: 'Artigo 114 - A prescrição da pena de multa ocorrerá: I - em <b>2 (dois) anos</b>, quando a multa for a <b>única</b> cominada ou aplicada;<br>Artigo 115. São reduzidos de <b>metade</b> os prazos de prescrição quando o criminoso era, <b>ao tempo do crime, menor de 21</b> (vinte e um) anos ou, <b>na data da sentença, maior de 70</b> (setenta) anos, salvo se o crime envolver violência sexual contra a mulher.<br>Artigo 117 - O curso da prescrição <b>interrompe-se</b>: I - pelo <b>recebimento da denúncia</b> ou da queixa; […] IV - pela <b>publicação da sentença ou acórdão condenatórios recorríveis</b>;' }
  },
  lei: [['a33', 'a75'], ['a44', 'a49'], ['a68', 'a63'], ['a77', 'a83'], ['a107', 'a115']],
  subs: [['esp', 'Espécies e regimes'], ['sub', 'Restritivas de direitos e multa'], ['dos', 'Cálculo da pena'], ['sur', 'Sursis e livramento'], ['ext', 'Extinção da punibilidade']],
  tec: [],
  cards: [
    { id: 'zp-c1', f: 'Quais são as espécies de pena?', v: '• Privativa de liberdade<br>• Restritiva de direitos<br>• Multa' },
    { id: 'zp-c2', f: 'Regime inicial na reclusão?', v: '• Mais de 8 anos: <b>fechado</b><br>• Até 8, primário: <b>semiaberto</b><br>• Até 4, primário: <b>aberto</b>' },
    { id: 'zp-c3', f: 'Detenção pode começar no fechado?', v: '<b>Não</b><br>Só por transferência necessária' },
    { id: 'zp-c4', f: 'Progressão no crime contra a administração pública?', v: 'Só com <b>reparação do dano</b> ou devolução' },
    { id: 'zp-c5', f: 'Restritiva de direitos: qual limite de pena?', v: '• Doloso, sem violência: <b>4 anos</b><br>• Culposo: <b>qualquer pena</b>' },
    { id: 'zp-c6', f: 'Troca da prisão: até 1 ano × mais de 1 ano?', v: '• Até 1: multa <b>ou</b> 1 restritiva<br>• Mais: restritiva <b>e</b> multa, ou 2 restritivas' },
    { id: 'zp-c7', f: 'Quantos dias-multa?', v: 'De <b>10 a 360</b>' },
    { id: 'zp-c8', f: 'Multa penal não paga?', v: 'É <b>dívida de valor</b><br>Não vira prisão' },
    { id: 'zp-c9', f: 'As três fases da pena?', v: '• 1ª: <b>pena-base</b><br>• 2ª: atenuantes e agravantes<br>• 3ª: diminuição e aumento' },
    { id: 'zp-c10', f: 'Atenuante leva a pena abaixo do mínimo?', v: '<b>Não</b><br>Súmula 231 do STJ' },
    { id: 'zp-c11', f: 'Quando há reincidência?', v: 'Novo crime <b>depois do trânsito em julgado</b>' },
    { id: 'zp-c12', f: 'Quando a reincidência perde o efeito?', v: 'Após <b>mais de 5 anos</b> do fim da pena' },
    { id: 'zp-c13', f: 'Sursis comum: pena e prazo?', v: '• Pena: <b>até 2 anos</b><br>• Suspensa por <b>2 a 4</b>' },
    { id: 'zp-c14', f: 'Livramento condicional: qual pena?', v: '<b>2 anos ou mais</b>' },
    { id: 'zp-c15', f: 'Livramento: quanto cumprir, em regra?', v: '• Não reincidente em doloso: <b>mais de 1/3</b><br>• Reincidente em doloso: <b>mais da metade</b>' },
    { id: 'zp-c16', f: 'Tempo máximo de cumprimento da pena?', v: '<b>40 anos</b>' },
    { id: 'zp-c17', f: 'O que extingue a punibilidade?', v: 'Ex.: <b>morte do agente</b>, anistia, indulto, prescrição' },
    { id: 'zp-c18', f: 'Prescrição antes do trânsito em julgado?', v: 'Pela pena <b>máxima da lei</b>' },
    { id: 'zp-c19', f: 'Prescrição depois do trânsito em julgado?', v: 'Pela pena <b>aplicada</b><br>Reincidente: <b>+1/3</b>' },
    { id: 'zp-c20', f: 'Quando a prescrição cai pela metade?', v: '• Menor de <b>21</b> no crime<br>• Maior de <b>70</b> na sentença' },
    { id: 'zp-c21', f: 'Recebimento da denúncia e prescrição?', v: '<b>Interrompe</b>: o prazo recomeça' }
  ],
  questoes: [
    { id: 'zp-ce01', b: 'Cebraspe', tipo: 'CE', s: 'sub', d: 2, k: 'zp-c8', l: ['a49'], pg: 'c', q: 'A multa penal não paga é convertida em prisão.', gab: 'E', x: ['convertida em prisão', 'considerada dívida de valor'], com: '<b>O correto seria:</b> a cobrança é feita perante o juiz da <b>execução penal</b>.' },
    { id: 'zp-ce02', b: 'Cebraspe', tipo: 'CE', s: 'dos', d: 3, k: 'zp-c10', pg: 'r', q: 'Segundo o STJ, a circunstância atenuante pode reduzir a pena abaixo do mínimo legal.', gab: 'E', x: ['pode', 'não pode'], com: '<b>O correto seria:</b> é o que diz a <b>Súmula 231</b>. Já a causa de diminuição pode.' },
    { id: 'zp-ce03', b: 'Cebraspe', tipo: 'CE', s: 'esp', d: 3, k: 'zp-c4', l: ['a33'], q: 'No crime contra a administração pública, a progressão de regime depende da reparação do dano ou da devolução do produto do ilícito.', gab: 'C', com: 'Os valores devem incluir os <b>acréscimos legais</b>.' },
    { id: 'zp-ce04', b: 'Cebraspe', tipo: 'CE', s: 'ext', d: 3, k: 'zp-c18', l: ['a107'], pg: 'i', q: 'Antes do trânsito em julgado, a prescrição regula-se, em regra, pela pena mínima prevista para o crime.', gab: 'E', x: ['mínima', 'máxima'], com: '<b>O correto seria:</b> ainda não há pena definitiva, e a lei usa o <b>teto</b>.' },
    { id: 'zp-ce05', b: 'Cebraspe', tipo: 'CE', s: 'sur', d: 2, k: 'zp-c13', l: ['a77'], q: 'No sursis comum, a pena privativa de liberdade não pode ser superior a dois anos.', gab: 'C', com: 'A suspensão dura de <b>dois a quatro</b> anos.' },
    { id: 'zp-ce06', b: 'Cebraspe', tipo: 'CE', s: 'dos', d: 3, k: 'zp-c11', l: ['a63'], q: 'Só há reincidência quando o novo crime é cometido depois do trânsito em julgado da condenação por crime anterior.', gab: 'C', com: 'Um processo ainda <b>em andamento</b> não basta.' },
    { id: 'zp-ce07', b: 'Cebraspe', tipo: 'CE', s: 'sub', d: 3, k: 'zp-c5', l: ['a44'], q: 'Se o crime for culposo, a troca da prisão por pena restritiva de direitos pode ocorrer qualquer que seja a pena aplicada.', gab: 'C', com: 'O limite de <b>quatro anos</b> é dos crimes dolosos.' },
    { id: 'zp-ce08', b: 'Cebraspe', tipo: 'CE', s: 'esp', d: 2, k: 'zp-c16', l: ['a75'], pg: 't', q: 'O tempo de cumprimento das penas privativas de liberdade não pode ser superior a trinta anos.', gab: 'E', x: ['trinta', 'quarenta'], com: '<b>O correto seria:</b> trinta anos era o limite <b>antigo</b>.' },
    { id: 'zp-ce09', b: 'Cebraspe', tipo: 'CE', s: 'ext', d: 3, k: 'zp-c21', l: ['a115'], pg: 'c', q: 'O recebimento da denúncia suspende a prescrição.', gab: 'E', x: ['suspende', 'interrompe'], com: '<b>O correto seria:</b> na interrupção, o prazo <b>recomeça do zero</b>.' },
    { id: 'zp-fgv01', b: 'FGV', tipo: 'ME', s: 'esp', d: 3, k: 'zp-c2', l: ['a33'], pg: 'cc-cc', q: 'Um réu não reincidente foi condenado a 6 anos de reclusão, com todas as circunstâncias favoráveis. O regime inicial mais brando que a lei permite é:',
      alt: ['aberto;', 'fechado;', 'semiaberto;', 'livramento condicional;', 'prisão domiciliar.'], gab: 2, com: 'A pena está entre <b>4 e 8</b> anos.', ex: ['Exige pena de até 4 anos.', 'É obrigatório só acima de 8 anos.', '', 'Não é regime de pena.', 'Não é o regime inicial previsto na lei.'] },
    { id: 'zp-fgv02', b: 'FGV', tipo: 'ME', s: 'sub', d: 3, k: 'zp-c6', l: ['a44'], pg: '-xxxx', q: 'Um réu não reincidente recebeu pena de 2 anos por crime sem violência. O juiz decidiu trocar a prisão. Ele pode aplicar:',
      alt: ['duas restritivas, ou uma restritiva e multa;', 'apenas uma restritiva de direitos;', 'duas multas;', 'três restritivas de direitos;', 'apenas uma multa.'], gab: 0, com: 'A pena é <b>superior a um ano</b>.', ex: ['', 'Uma só vale para pena de até um ano.', 'A lei não prevê essa combinação.', 'A lei prevê duas.', 'A multa isolada vale para pena de até um ano.'] },
    { id: 'zp-fgv03', b: 'FGV', tipo: 'ME', s: 'sub', d: 3, k: 'zp-c5', l: ['a44'], pg: 'xxx-x', q: 'Um réu não reincidente foi condenado a 4 anos por roubo com grave ameaça. A defesa pediu a troca da prisão por restritiva de direitos. O pedido deve ser:',
      alt: ['aceito, pois a pena não passa de 4 anos;', 'aceito, pois o réu não é reincidente;', 'negado, pois o limite é de 2 anos;', 'negado, por causa da grave ameaça;', 'aceito, desde que ele pague multa.'], gab: 3, com: 'A pena cabe no limite, mas há <b>grave ameaça à pessoa</b>.', ex: ['Falta o requisito da ausência de grave ameaça.', 'Esse requisito, sozinho, não basta.', 'O limite é de 4 anos.', '', 'A multa não afasta a proibição.'] },
    { id: 'zp-fgv04', b: 'FGV', tipo: 'ME', s: 'dos', d: 3, k: 'zp-c12', l: ['a63'], pg: 'x-xxx', q: 'Zeca terminou de cumprir uma pena por furto em março de 2015. Em junho de 2022, cometeu outro crime. Para a nova pena, ele:',
      alt: ['é reincidente, pois já foi condenado;', 'não é reincidente, pelo tempo decorrido;', 'é reincidente, pois os dois crimes são dolosos;', 'é reincidente até completar 10 anos;', 'não é reincidente, pois furto não conta.'], gab: 1, com: 'Passaram <b>mais de 5 anos</b> desde o fim da pena.', ex: ['A condenação antiga perdeu esse efeito.', '', 'O tempo decorrido afasta a reincidência.', 'O prazo legal é de 5 anos.', 'Furto conta para a reincidência.'] },
    { id: 'zp-fgv05', b: 'FGV', tipo: 'ME', s: 'sur', d: 3, k: 'zp-c15', l: ['a83'], pg: 'xxxx-', q: 'Condenado a 9 anos por crime doloso não hediondo, Ivo é reincidente em crime doloso. Quanto ao tempo de pena, o livramento condicional exige que ele cumpra:',
      alt: ['os 9 anos inteiros;', 'mais de 3 anos;', 'mais de 6 anos;', 'mais de 1 ano e 6 meses;', 'mais de 4 anos e 6 meses.'], gab: 4, com: 'Para o reincidente em crime doloso, exige-se <b>mais da metade</b>.', ex: ['O livramento ocorre antes do fim da pena.', 'É a fração de 1/3, do não reincidente em crime doloso.', 'É a fração de 2/3, dos crimes hediondos.', 'É 1/6 da pena, fração não prevista.', ''] },
    { id: 'zp-fgv06', b: 'FGV', tipo: 'ME', s: 'ext', d: 3, k: 'zp-c20', l: ['a115'], pg: 'x-xxx', q: 'Aos 20 anos, Theo cometeu um crime contra o patrimônio cujo prazo de prescrição, pela regra geral, é de 8 anos. Pela idade dele, o prazo será de:',
      alt: ['2 anos;', '4 anos;', '6 anos;', '8 anos;', '12 anos.'], gab: 1, com: 'Ele era <b>menor de 21</b> na data do crime.', ex: ['A redução é de metade.', '', 'A redução é de metade.', 'A idade reduz o prazo.', 'A idade não aumenta o prazo.'] },
    { id: 'zp-fgv07', b: 'FGV', tipo: 'ME', s: 'ext', d: 3, k: 'zp-c17', l: ['a107'], pg: 'xx-xx', q: 'Durante o processo por peculato, o réu morreu. Quanto à punição, a morte:',
      alt: ['suspende o processo até a localização dos herdeiros;', 'transfere a pena aos herdeiros;', 'extingue a punibilidade;', 'interrompe a prescrição;', 'não produz efeito, por ser crime contra o Estado.'], gab: 2, com: 'É a primeira causa da lista do <b>art. 107</b>.', ex: ['Os herdeiros não respondem pelo crime.', 'A pena não passa do condenado.', '', 'A morte encerra a punição.', 'A lei não faz essa exceção.'] },
    { id: 'zp-fcc01', b: 'FCC', tipo: 'ME', s: 'esp', d: 1, k: 'zp-c1', l: ['a33'], pg: '-xxxx', q: 'As penas previstas no art. 32 do Código Penal são as privativas de liberdade, as restritivas de direitos e',
      alt: ['a de multa.', 'a de morte.', 'a de trabalhos forçados.', 'a de banimento.', 'a medida de segurança.'], gab: 0, com: 'São <b>três</b> espécies.', ex: ['', 'É vedada, salvo em guerra declarada.', 'É vedada pela Constituição.', 'É vedada pela Constituição.', 'Não é pena.'] },
    { id: 'zp-fcc02', b: 'FCC', tipo: 'ME', s: 'esp', d: 3, k: 'zp-c3', l: ['a33'], pg: 'xxx-x', q: 'A pena de detenção deve ser cumprida em regime',
      alt: ['somente fechado.', 'fechado, semiaberto ou aberto, desde o início.', 'somente aberto.', 'semiaberto ou aberto, salvo necessidade de transferência ao fechado.', 'somente semiaberto, sem transferência.'], gab: 3, com: 'O <b>fechado</b> só aparece em caso de transferência necessária.', ex: ['A detenção não começa no fechado.', 'Essa é a regra da reclusão.', 'O semiaberto também é possível.', '', 'O aberto e a transferência são possíveis.'] },
    { id: 'zp-fcc03', b: 'FCC', tipo: 'ME', s: 'sub', d: 2, k: 'zp-c7', l: ['a49'], pg: 'tt-tt', q: 'A pena de multa será, em dias-multa, de, no mínimo,',
      alt: ['1 e, no máximo, 30.', '5 e, no máximo, 180.', '10 e, no máximo, 360.', '30 e, no máximo, 365.', '60 e, no máximo, 720.'], gab: 2, com: 'O valor de cada dia-multa depende, sobretudo, da <b>situação econômica</b> do réu.', ex: ['Não são os limites da lei.', 'Não são os limites da lei.', '', 'Não são os limites da lei.', 'Não são os limites da lei.'] },
    { id: 'zp-fcc04', b: 'FCC', tipo: 'ME', s: 'dos', d: 3, k: 'zp-c9', l: ['a68'], pg: 'i-iii', q: 'No cálculo da pena, a ordem correta das fases é',
      alt: ['agravantes e atenuantes; pena-base; causas de aumento e diminuição.', 'pena-base; agravantes e atenuantes; causas de aumento e diminuição.', 'pena-base; causas de aumento e diminuição; agravantes e atenuantes.', 'causas de aumento e diminuição; pena-base; agravantes e atenuantes.', 'agravantes e atenuantes; causas de aumento e diminuição; pena-base.'], gab: 1, com: 'É o sistema <b>trifásico</b>.', ex: ['A pena-base vem primeiro.', '', 'As duas últimas estão invertidas.', 'As causas vêm por último.', 'A pena-base vem primeiro.'] },
    { id: 'zp-fcc05', b: 'FCC', tipo: 'ME', s: 'sur', d: 2, k: 'zp-c14', l: ['a83'], pg: 'xxxx-', q: 'O livramento condicional pode ser concedido ao condenado a pena privativa de liberdade',
      alt: ['de até 1 ano.', 'inferior a 2 anos.', 'superior a 8 anos, apenas.', 'de qualquer duração.', 'igual ou superior a 2 anos.'], gab: 4, com: 'Pena <b>menor</b> que essa pode, em tese, receber sursis.', ex: ['A pena mínima exigida é maior.', 'A lei exige 2 anos ou mais.', 'A lei parte de 2 anos.', 'A lei fixa um mínimo.', ''] },
    { id: 'zp-fcc06', b: 'FCC', tipo: 'ME', s: 'sur', d: 3, k: 'zp-c13', l: ['a77'], pg: '-xxxx', q: 'Atendidos os demais requisitos, pode receber sursis comum o condenado, não reincidente em crime doloso, a pena de',
      alt: ['1 ano e 6 meses.', '2 anos e 6 meses.', '3 anos.', '4 anos.', '5 anos.'], gab: 0, com: 'O limite do sursis comum é de <b>2 anos</b>.', ex: ['', 'Passa do limite do sursis comum.', 'Passa do limite do sursis comum.', 'Só vale no sursis de maior de 70 anos ou por saúde.', 'Passa do limite.'] },
    { id: 'zp-fcc07', b: 'FCC', tipo: 'ME', s: 'ext', d: 3, k: 'zp-c19', l: ['a107'], pg: 'xx-xx', q: 'Depois do trânsito em julgado da condenação, a prescrição regula-se pela pena',
      alt: ['máxima prevista na lei.', 'mínima prevista na lei.', 'aplicada, com prazo aumentado de um terço se o condenado é reincidente.', 'aplicada, com prazo reduzido de um terço se o condenado é reincidente.', 'aplicada, sem mudança por reincidência.'], gab: 2, com: 'É a prescrição da pretensão <b>executória</b>.', ex: ['Essa é a regra de antes do trânsito em julgado.', 'A lei não usa a mínima.', '', 'O prazo aumenta.', 'A reincidência aumenta o prazo.'] },
    { id: 'zp-fcc08', b: 'FCC', tipo: 'ME', s: 'dos', d: 2, k: 'zp-c9', l: ['a68'], pg: '-cccc', q: 'Na segunda fase do cálculo da pena, o juiz considera',
      alt: ['as atenuantes e as agravantes.', 'as causas de diminuição.', 'as causas de aumento.', 'as circunstâncias judiciais do art. 59.', 'a troca por restritiva de direitos.'], gab: 0, com: 'A <b>reincidência</b>, por exemplo, entra nessa fase.', ex: ['', 'Entram na terceira fase.', 'Entram na terceira fase.', 'Entram na primeira fase.', 'É analisada depois de calculada a pena.'] }
  ]
});
})();
