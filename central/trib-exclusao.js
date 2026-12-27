/* Central de Estudos — Direito Tributário › Exclusão do crédito. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm';
centralAdd({
  id: 'trib-exclusao', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'CTN, arts. 111 e 175 a 182, conferidos no Planalto; exemplos e questões próprios',
  resumo: [
    { t: '🚪 O que é excluir', ini: 'a lei impede que a cobrança chegue a existir. São só dois casos.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Caso</th><th>Dispensa</th></tr></thead><tbody>
      <tr><td><b>Isenção</b></td><td>O <b>tributo</b></td></tr>
      <tr><td><b>Anistia</b></td><td>A <b>infração</b> e a sua multa</td></tr></tbody></table></div>
      <p><b>Obrigação acessória continua.</b> Quem é isento ainda pode ter de declarar.</p>
      <p><b>As duas dependem de lei</b>, e essa lei se lê <b>ao pé da letra</b>.</p>` },
    { t: '🎁 Isenção', ini: 'vem sempre de lei, mesmo quando um contrato fala nela.', h: `
      <p><b>A lei deve dizer:</b> condições, <b>tributos</b> alcançados e, se houver, o <b>prazo</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Geral</th><th>Indivi&shy;dual</th></tr></thead><tbody>
      <tr><td>Vale para todos, <b>sem pedido</b></td><td>Depende de <b>pedido</b>, prova e <b>despacho</b></td></tr></tbody></table></div>
      <p><b>O despacho não dá direito adquirido.</b> Se o tributo é lançado por período, é preciso <b>renovar</b> antes de cada período acabar.</p>
      <p><b>Pode valer só em uma região</b> do território, por causa das condições dela.</p>` },
    { t: '🔄 Alcance e fim', ini: 'a regra é a lei poder acabar com a isenção. Há uma proteção.', h: `
      <p><b>Se a lei nada disser, a isenção não alcança:</b></p>
      <ul><li><b>taxas</b> e contribuições de <b>melhoria</b>;</li><li>tributos criados <b>depois</b> dela.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tipo de isenção</th><th>Pode revogar?</th></tr></thead><tbody>
      <tr><td><b>Sem</b> prazo ou sem condição</td><td><b>Sim</b>, por lei</td></tr>
      <tr><td><b>Prazo certo e</b> condições</td><td><b>Não</b>, para quem já cumpre</td></tr></tbody></table></div>
      <p><b>Repare no “e”:</b> só o prazo, ou só a condição, não basta para proteger.</p>` },
    { t: '🕊️ Anistia', ini: 'é o perdão da infração. Olha só para trás.', h: `
      <p><b>Alcança</b> infrações cometidas <b>antes</b> de a lei entrar em vigor.</p>
      <p><b>Não alcança:</b></p>
      <ul><li><b>crimes</b> e contravenções;</li><li>atos com <b>dolo, fraude ou simulação</b>;</li><li>em regra, infrações por <b>conluio</b>, que é o acerto entre duas ou mais pessoas. Aqui, a lei pode dizer o contrário.</li></ul>
      <p><b>Pode ser geral ou limitada:</b> a um tributo, a multas até certo valor, a uma <b>região</b> ou a quem <b>pagar o tributo</b> no prazo.</p>` },
    { t: '🧩 Não confunda', ini: 'quatro nomes parecidos caem na mesma questão.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Nome</th><th>Marca</th></tr></thead><tbody>
      <tr><td><b>Imunidade</b></td><td>Está na <b>Consti&shy;tuição</b></td></tr>
      <tr><td><b>Isenção</b></td><td><b>Lei</b> dispensa o tributo</td></tr>
      <tr><td><b>Anistia</b></td><td>Lei perdoa a <b>infração</b></td></tr>
      <tr><td><b>Remissão</b></td><td>Perdão da <b>dívida</b> que já existe</td></tr></tbody></table></div>
      <p><b>Exemplo:</b> a prefeitura já lançou o IPTU de 2025, e uma lei perdoa essa dívida. É <b>remissão</b>, e ela <b>extingue</b> o crédito.</p>
      <p><b>Outro:</b> uma lei diz que aposentados não pagarão o IPTU dos próximos anos. É <b>isenção</b>.</p>` }
  ],
  bizus: ['Isenção é do tributo; anistia é da multa.', 'Contrato promete, mas só a lei isenta.', 'Prazo certo E condição: aí a isenção fica firme.', 'Anistia olha para trás e não perdoa fraude.', 'Perdoou dívida lançada? Remissão.'],
  jogos: [
    { id: 'jv-j1', tipo: 'liga', t: 'Isenção ou anistia?', op: ['Isenção', 'Anistia'], itens: [
      { q: 'A lei perdoa multas de atraso já aplicáveis', r: 1, e: 'Perdoa a infração.' }, { q: 'A lei dispensa o IPVA de táxis', r: 0, e: 'Dispensa o tributo.' }] },
    { id: 'jv-j2', tipo: 'liga', t: 'Sobre a isenção', op: ['Certo', 'Errado'], itens: [
      { q: 'Um contrato pode criá-la sem lei', r: 1, e: 'Ela sempre vem de lei.' }, { q: 'Pode valer só em uma região', r: 0, e: 'É o artigo 176, parágrafo único.' }] },
    { id: 'jv-j3', tipo: 'liga', t: 'A lei pode revogar livremente?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Isenção sem prazo e sem condição', r: 0, e: 'É a regra.' }, { q: 'Isenção por dez anos, sob condições já cumpridas', r: 1, e: 'Tem prazo certo e condições.' }] },
    { id: 'jv-j4', tipo: 'liga', t: 'A anistia alcança?', op: ['Alcança', 'Não alcança'], itens: [
      { q: 'Atraso cometido antes da lei, sem fraude', r: 0, e: 'É infração anterior.' }, { q: 'Uso de nota falsa para esconder venda', r: 1, e: 'Houve fraude.' }] },
    { id: 'jv-j5', tipo: 'liga', t: 'Qual é o nome?', op: ['Imunidade', 'Isenção', 'Remissão'], itens: [
      { q: 'Lei perdoa imposto já lançado', r: 2, e: 'Extingue o crédito.' }, { q: 'Lei dispensa o tributo de um grupo', r: 1, e: 'Exclui o crédito.' }, { q: 'Constituição proíbe imposto sobre livros', r: 0, e: 'Está na Constituição.' }] }
  ],
  fonte: {
    v175: { r: 'CTN, art. 175', u: C, t: '<b>Excluem</b> o crédito tributário: I - a <b>isenção</b>; II - a <b>anistia</b>. Parágrafo único. a exclusão do crédito tributário <b>não dispensa</b> o cumprimento das <b>obrigações acessórias</b> dependentes da obrigação principal cujo crédito seja excluído, ou dela conseqüentes.' },
    v176: { r: 'CTN, art. 176', u: C, t: 'A isenção, <b>ainda quando prevista em contrato</b>, é sempre decorrente de <b>lei</b> que especifique as condições e requisitos exigidos para a sua concessão, os <b>tributos</b> a que se aplica e, sendo caso, o <b>prazo</b> de sua duração. Parágrafo único. a isenção pode ser restrita a determinada <b>região</b> do território da entidade tributante, em função de condições a ela peculiares.' },
    v179: { r: 'CTN, art. 179', u: C, t: 'A isenção, quando <b>não concedida em caráter geral</b>, é efetivada, em cada caso, por <b>despacho</b> da autoridade administrativa, em <b>requerimento</b> com o qual o interessado faça prova do preenchimento das condições […]. § 1º Tratando-se de tributo lançado por período certo de tempo, o despacho referido neste artigo será <b>renovado antes da expiração</b> de cada período, cessando automàticamente os seus efeitos a partir do <b>primeiro dia do período</b> para o qual o interessado deixar de promover a continuidade do reconhecimento da isenção. § 2º O despacho referido neste artigo <b>não gera direito adquirido</b> […].' },
    v177: { r: 'CTN, arts. 177 e 178', u: C, t: 'Artigo 177. <b>Salvo disposição de lei em contrário</b>, a isenção <b>não é extensiva</b>: I - às <b>taxas</b> e às <b>contribuições de melhoria</b>; II - aos tributos <b>instituídos posteriormente</b> à sua concessão. Artigo 178. A isenção, <b>salvo se concedida por prazo certo e em função de determinadas condições</b>, pode ser revogada ou modificada por lei, a qualquer tempo, observado o disposto no inciso III do artigo 104.' },
    v180: { r: 'CTN, art. 180', u: C, t: 'A anistia abrange <b>exclusivamente</b> as infrações cometidas <b>anteriormente à vigência</b> da lei que a concede, não se aplicando: I - aos atos qualificados em lei como <b>crimes ou contravenções</b> e aos que, mesmo sem essa qualificação, sejam praticados com <b>dolo, fraude ou simulação</b> […]; II - <b>salvo disposição em contrário</b>, às infrações resultantes de <b>conluio</b> entre duas ou mais pessoas naturais ou jurídicas.' },
    v181: { r: 'CTN, art. 181', u: C, t: 'A anistia pode ser concedida: I - em caráter <b>geral</b>; II - <b>limitadamente</b>: a) às infrações da legislação relativa a determinado <b>tributo</b>; b) às infrações punidas com penalidades pecuniárias até determinado <b>montante</b> […]; c) a determinada <b>região</b> do território da entidade tributante […]; d) sob condição do <b>pagamento de tributo no prazo</b> fixado pela lei que a conceder […].' },
    v111: { r: 'CTN, art. 111, I e II', u: C, t: 'Interpreta-se <b>literalmente</b> a legislação tributária que disponha sôbre: I - suspensão ou <b>exclusão</b> do crédito tributário; II - outorga de <b>isenção</b>; […]' }
  },
  lei: [['v175', 'v111'], ['v176', 'v179'], ['v177'], ['v180', 'v181'], []],
  subs: [['exc', 'O que é excluir'], ['ise', 'Isenção'], ['rev', 'Alcance e revogação'], ['ani', 'Anistia'], ['cmp', 'Diferenças entre os nomes']],
  tec: [],
  cards: [
    { id: 'jv-c1', f: 'O que exclui o crédito tributário?', v: '<b>Isenção</b> e <b>anistia</b>' },
    { id: 'jv-c2', f: 'O isento cumpre obrigação acessória?', v: '<b>Sim</b>' },
    { id: 'jv-c3', f: 'De onde vem a isenção?', v: 'Sempre da <b>lei</b>, mesmo se prevista em contrato' },
    { id: 'jv-c4', f: 'O que a isenção não alcança, em regra?', v: 'Taxas, <b>melhoria</b> e tributos criados <b>depois</b>' },
    { id: 'jv-c5', f: 'Qual isenção não pode ser revogada livremente?', v: 'A de <b>prazo certo e</b> sob condições' },
    { id: 'jv-c6', f: 'Isenção individual: como sai?', v: 'Pedido, prova e <b>despacho</b><br>Sem direito adquirido' },
    { id: 'jv-c7', f: 'A isenção pode valer só em uma região?', v: '<b>Sim</b>' },
    { id: 'jv-c8', f: 'Isenção × anistia?', v: '• Isenção: <b>tributo</b><br>• Anistia: <b>infração</b> e multa' },
    { id: 'jv-c9', f: 'Quais infrações a anistia alcança?', v: 'As <b>anteriores</b> à vigência da lei' },
    { id: 'jv-c10', f: 'Quando a anistia nunca vale?', v: 'Crime, contravenção, <b>dolo, fraude</b> ou simulação' },
    { id: 'jv-c11', f: 'Anistia e conluio?', v: 'Em regra, <b>não</b><br>A lei pode dizer o contrário' },
    { id: 'jv-c12', f: 'A que se pode limitar a anistia?', v: 'Tributo, valor da multa, <b>região</b> ou <b>pagamento</b> no prazo' },
    { id: 'jv-c13', f: 'Lei perdoa dívida já lançada. Qual é o nome?', v: '<b>Remissão</b><br>Ela extingue o crédito' },
    { id: 'jv-c14', f: 'Lei dispensa um grupo do tributo. Qual é o nome?', v: '<b>Isenção</b><br>Imunidade vem da Constituição' },
    { id: 'jv-c15', f: 'Isenção individual de tributo anual?', v: '<b>Renovar</b> antes de o período acabar' },
    { id: 'jv-c16', f: 'Como se lê a lei de isenção?', v: '<b>Literalmente</b>' }
  ],
  questoes: [
    { id: 'jv-ce01', b: 'Cebraspe', tipo: 'CE', s: 'exc', d: 2, k: 'jv-c2', l: ['v175'], pg: 'x', q: 'A exclusão do crédito tributário dispensa o contribuinte das obrigações acessórias.', gab: 'E', x: ['dispensa', 'não dispensa'], com: '<b>O correto seria:</b> quem é isento ainda pode ter de <b>declarar</b>.' },
    { id: 'jv-ce02', b: 'Cebraspe', tipo: 'CE', s: 'ise', d: 3, k: 'jv-c3', l: ['v176'], q: 'A isenção decorre sempre de lei, ainda que esteja prevista em contrato.', gab: 'C', com: 'O contrato <b>não cria</b> isenção sozinho.' },
    { id: 'jv-ce03', b: 'Cebraspe', tipo: 'CE', s: 'rev', d: 3, k: 'jv-c5', l: ['v177'], q: 'A isenção concedida por prazo certo e sob determinadas condições não pode ser revogada livremente a qualquer tempo.', gab: 'C', com: 'As duas exigências precisam estar <b>juntas</b>.' },
    { id: 'jv-ce04', b: 'Cebraspe', tipo: 'CE', s: 'rev', d: 3, k: 'jv-c4', l: ['v177'], pg: 'x', q: 'Se a lei nada disser, a isenção alcança os tributos criados depois dela.', gab: 'E', x: ['alcança', 'não alcança'], com: '<b>O correto seria:</b> a regra vale também para <b>taxas</b> e contribuições de melhoria.' },
    { id: 'jv-ce05', b: 'Cebraspe', tipo: 'CE', s: 'ani', d: 3, k: 'jv-c9', l: ['v180'], pg: 'i', q: 'A anistia abrange as infrações cometidas depois da vigência da lei que a concede.', gab: 'E', x: ['depois da', 'antes da'], com: '<b>O correto seria:</b> ela olha para <b>trás</b>; do contrário, seria licença para infringir.' },
    { id: 'jv-ce06', b: 'Cebraspe', tipo: 'CE', s: 'ani', d: 3, k: 'jv-c10', l: ['v180'], q: 'A anistia não se aplica a atos praticados com fraude pelo sujeito passivo.', gab: 'C', com: 'Também ficam fora os <b>crimes</b> e as contravenções.' },
    { id: 'jv-ce07', b: 'Cebraspe', tipo: 'CE', s: 'ani', d: 3, k: 'jv-c12', l: ['v181'], q: 'A anistia pode ser limitada a determinada região do território de quem a concede.', gab: 'C', com: 'Também pode ser limitada a um <b>tributo</b> ou a um valor de multa.' },
    { id: 'jv-ce08', b: 'Cebraspe', tipo: 'CE', s: 'cmp', d: 3, k: 'jv-c8', l: ['v175'], pg: 'c', q: 'A anistia tem por objeto o perdão do tributo devido.', gab: 'E', x: ['do tributo devido', 'da infração cometida'], com: '<b>O correto seria:</b> quem dispensa o tributo é a <b>isenção</b>.' },
    { id: 'jv-ce09', b: 'Cebraspe', tipo: 'CE', s: 'ise', d: 3, k: 'jv-c6', l: ['v179'], pg: 'x', q: 'O despacho que reconhece a isenção individual gera direito adquirido.', gab: 'E', x: ['gera', 'não gera'], com: '<b>O correto seria:</b> ele pode ser <b>revogado</b> se as condições faltarem.' },
    { id: 'jv-fgv01', b: 'FGV', tipo: 'ME', s: 'rev', d: 3, k: 'jv-c5', l: ['v177'], pg: 'c-ccc', q: 'Um Estado deu a uma fábrica isenção por dez anos, com a condição de criar 200 empregos. A fábrica cumpre tudo. No quarto ano, uma lei quer acabar com essa isenção. Quanto a essa fábrica, a revogação é:',
      alt: ['válida, pois a lei sempre pode revogar isenção;', 'inválida, pois a isenção tem prazo certo e condições;', 'válida, pois isenção é um favor;', 'válida, se respeitar o ano seguinte;', 'inválida, pois nenhuma isenção pode ser revogada.'], gab: 1, com: 'Há <b>prazo certo</b> e <b>condições</b>.', ex: ['Há uma exceção no artigo 178.', '', 'A fábrica cumpriu a sua parte.', 'A espera não resolve nesse caso.', 'Em regra, pode.'] },
    { id: 'jv-fgv02', b: 'FGV', tipo: 'ME', s: 'rev', d: 3, k: 'jv-c5', l: ['v177'], pg: 'cccc-', q: 'Um Município isentou de IPTU os imóveis de um bairro, sem fixar prazo nem condição. Anos depois, uma nova lei acabou com o benefício. A revogação é:',
      alt: ['inválida, pois há direito adquirido;', 'válida, só se os moradores concordarem;', 'inválida, pois só um decreto poderia revogar;', 'inválida, pois isenção é para sempre;', 'válida, pois a isenção não tinha prazo certo nem condições.'], gab: 4, com: 'Não houve <b>prazo certo</b> nem condição.', ex: ['Ele não existe nesse tipo de isenção.', 'Essa concordância não é exigida.', 'A revogação se faz por lei.', 'Em regra, ela é revogável.', ''] },
    { id: 'jv-fgv03', b: 'FGV', tipo: 'ME', s: 'ani', d: 3, k: 'jv-c11', l: ['v180'], pg: 'cc-cc', q: 'Duas empresas combinaram informar valores errados para pagar menos tributo. Depois, uma lei concedeu anistia e nada disse sobre conluio. Para essas empresas, a anistia:',
      alt: ['vale, pois a lei não as excluiu;', 'vale só para uma delas;', 'não vale, pois a lei não incluiu o conluio;', 'vale, se elas forem do mesmo ramo;', 'não vale, pois anistia só existe para pessoas físicas.'], gab: 2, com: 'O <b>conluio</b> precisa de menção expressa.', ex: ['O silêncio da lei as deixa fora.', 'A regra é a mesma para as duas.', '', 'O ramo não importa.', 'Ela alcança também empresas.'] },
    { id: 'jv-fgv04', b: 'FGV', tipo: 'ME', s: 'cmp', d: 3, k: 'jv-c13', pg: '-cccc', q: 'A prefeitura já havia lançado o ISS de vários contribuintes. Depois, uma lei permitiu perdoar as dívidas de pequeno valor. Esse perdão é uma forma de:',
      alt: ['remissão;', 'anistia;', 'imunidade;', 'moratória;', 'isenção.'], gab: 0, com: 'A dívida <b>já existia</b>.', ex: ['', 'Ela trata de infrações.', 'Ela vem da Constituição.', 'Ela só dá prazo.', 'Ela impede a cobrança do tributo.'] },
    { id: 'jv-fgv05', b: 'FGV', tipo: 'ME', s: 'cmp', d: 3, k: 'jv-c14', l: ['v176'], pg: 'ccc-c', q: 'Uma lei municipal estabeleceu que aposentados com um só imóvel não pagarão IPTU nos próximos anos. Trata-se de:',
      alt: ['anistia;', 'imunidade;', 'remissão;', 'isenção;', 'parcelamento.'], gab: 3, com: 'A dispensa vem da <b>lei</b>.', ex: ['Não há infração.', 'Ela vem da Constituição.', 'Não há dívida existente sendo perdoada.', '', 'Não há dívida dividida.'] },
    { id: 'jv-fgv06', b: 'FGV', tipo: 'ME', s: 'ani', d: 3, k: 'jv-c10', l: ['v180'], pg: 'c-ccc', q: 'Uma empresa usou notas falsas para pagar menos ICMS em 2024. Em 2026, uma lei concedeu anistia geral das infrações ligadas ao imposto. A empresa:',
      alt: ['tem direito, pois a infração é anterior à lei;', 'não tem direito, pois agiu com fraude;', 'tem direito, pois a anistia é geral;', 'só tem direito à metade;', 'não tem direito, pois anistia vale só para taxas.'], gab: 1, com: 'A fraude fica <b>fora</b> da anistia.', ex: ['Isso não basta quando há fraude.', '', 'Nem a geral alcança a fraude.', 'Não existe essa divisão.', 'Ela não se limita a taxas.'] },
    { id: 'jv-fgv07', b: 'FGV', tipo: 'ME', s: 'ise', d: 3, k: 'jv-c15', l: ['v179'], pg: 'cccc-', q: 'Para um tributo lançado a cada ano, Davi tinha isenção individual reconhecida por despacho. Ele não pediu a renovação antes do fim do ano. A isenção:',
      alt: ['continua até novo despacho que a cancele;', 'continua, pois virou direito adquirido;', 'só cessa com decisão judicial;', 'cessa desde o dia em que foi concedida;', 'cessa no primeiro dia do novo período.'], gab: 4, com: 'Os efeitos <b>cessam sozinhos</b>.', ex: ['A perda é automática.', 'O despacho não gera esse direito.', 'O CTN não exige isso.', 'O período anterior fica mantido.', ''] },
    { id: 'jv-fcc01', b: 'FCC', tipo: 'ME', s: 'exc', d: 1, k: 'jv-c1', l: ['v175'], pg: 'cc-cc', q: 'Excluem o crédito tributário',
      alt: ['a moratória e o parcelamento.', 'o pagamento e a compensação.', 'a isenção e a anistia.', 'a remissão e a prescrição.', 'o depósito e a liminar.'], gab: 2, com: 'São só <b>duas</b> hipóteses.', ex: ['Eles suspendem.', 'Eles extinguem.', '', 'Elas extinguem.', 'Eles suspendem.'] },
    { id: 'jv-fcc02', b: 'FCC', tipo: 'ME', s: 'rev', d: 2, k: 'jv-c4', l: ['v177'], pg: '-cccc', q: 'Salvo disposição de lei em contrário, a isenção não é extensiva',
      alt: ['às taxas e às contribuições de melhoria.', 'às empresas pequenas.', 'aos impostos que a própria lei cita.', 'às pessoas idosas.', 'aos contribuintes que cumprem as condições.'], gab: 0, com: 'O outro caso é o dos tributos criados <b>depois</b>.', ex: ['', 'O CTN não traz essa regra.', 'A lei os alcança.', 'O CTN não traz essa regra.', 'São eles que a recebem.'] },
    { id: 'jv-fcc03', b: 'FCC', tipo: 'ME', s: 'ise', d: 2, k: 'jv-c3', l: ['v176'], pg: 'ccc-c', q: 'A lei que concede isenção deve especificar, entre outros pontos,',
      alt: ['a data do último lançamento.', 'o nome do fiscal responsável.', 'o partido do governante.', 'as condições exigidas e os tributos alcançados.', 'o lucro de cada empresa.'], gab: 3, com: 'Se houver prazo, ela também o <b>indica</b>.', ex: ['O CTN não exige isso.', 'Isso não é matéria da lei.', 'Isso não tem relação com o tema.', '', 'O CTN não exige isso.'] },
    { id: 'jv-fcc04', b: 'FCC', tipo: 'ME', s: 'ise', d: 2, k: 'jv-c6', l: ['v179'], pg: 'c-ccc', q: 'A isenção que não é concedida em caráter geral é efetivada, em cada caso, por',
      alt: ['decisão do Tribunal de Contas.', 'despacho da autoridade administrativa, a pedido do interessado.', 'sentença penal.', 'silêncio da administração.', 'acordo entre contribuintes.'], gab: 1, com: 'O interessado <b>pede</b> e prova que cumpre as condições.', ex: ['A decisão é da autoridade tributária.', '', 'Não há relação com crime.', 'É preciso despacho.', 'Ela depende da administração.'] },
    { id: 'jv-fcc05', b: 'FCC', tipo: 'ME', s: 'ani', d: 2, k: 'jv-c9', l: ['v180'], pg: 'cccc-', q: 'A anistia abrange exclusivamente as infrações cometidas',
      alt: ['por servidores públicos.', 'com dolo ou simulação.', 'por empresas em falência.', 'nos cinco anos seguintes à lei.', 'anteriormente à vigência da lei que a concede.'], gab: 4, com: 'O texto usa a palavra <b>exclusivamente</b>.', ex: ['Não há esse limite.', 'Essas ficam fora.', 'Não há esse limite.', 'Ela não olha para a frente.', ''] },
    { id: 'jv-fcc06', b: 'FCC', tipo: 'ME', s: 'ani', d: 2, k: 'jv-c12', l: ['v181'], pg: 'cc-cc', q: 'A anistia pode ser concedida limitadamente, sob condição de',
      alt: ['apoio político ao governo.', 'mudança de ramo da empresa.', 'pagamento do tributo no prazo fixado pela lei.', 'confissão de crime.', 'venda de um imóvel.'], gab: 2, com: 'É a <b>alínea d</b> do artigo 181.', ex: ['Isso fere a impessoalidade.', 'O CTN não prevê isso.', '', 'O CTN não prevê isso.', 'O CTN não prevê isso.'] },
    { id: 'jv-fcc07', b: 'FCC', tipo: 'ME', s: 'ise', d: 2, k: 'jv-c16', l: ['v111'], pg: '-cccc', q: 'A legislação tributária que dispõe sobre outorga de isenção interpreta-se',
      alt: ['literalmente.', 'por equidade.', 'sempre a favor do contribuinte.', 'por analogia.', 'segundo os costumes.'], gab: 0, com: 'Não cabe <b>ampliar</b> o benefício.', ex: ['', 'Ela não dispensa tributo devido.', 'Essa regra é para infrações, na dúvida.', 'Ela ampliaria o benefício.', 'O CTN não prevê isso.'] },
    { id: 'jv-fcc08', b: 'FCC', tipo: 'ME', s: 'ise', d: 2, k: 'jv-c7', l: ['v176'], pg: 'ccc-c', q: 'Em função de condições peculiares, a isenção pode ser restrita a',
      alt: ['uma região de outro ente.', 'uma religião.', 'uma família indicada pelo prefeito.', 'determinada região do território da entidade tributante.', 'eleitores de um partido.'], gab: 3, com: 'É o <b>parágrafo único</b> do artigo 176.', ex: ['O limite é o próprio território.', 'Não há essa previsão.', 'Isso fere a isonomia.', '', 'Isso fere a isonomia.'] }
  ]
});
})();
