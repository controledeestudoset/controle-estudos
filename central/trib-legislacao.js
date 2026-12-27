/* Central de Estudos — Direito Tributário › Legislação tributária. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm';
centralAdd({
  id: 'trib-legislacao', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'CTN, arts. 96 a 112, já com a LC 236/2026, e Decreto-Lei 4.657/1942, art. 1º, conferidos no Planalto; exemplos e questões próprios',
  resumo: [
    { t: '📜 O que entra', ini: 'legislação tributária é mais do que lei. É todo o conjunto de regras sobre tributos.', h: `
      <p><b>Entram quatro grupos:</b> leis, <b>tratados</b> internacionais, <b>decretos</b> e <b>normas complementares</b>.</p>
      <p><b>Normas complementares</b> (não confunda com lei complementar):</p>
      <ul><li><b>atos normativos</b> da administração, como portarias;</li><li><b>decisões</b> administrativas a que a lei dá eficácia normativa;</li><li><b>práticas reiteradas</b> da administração;</li><li><b>convênios</b> entre os entes.</li></ul>
      <p><b>Seguiu uma delas e ela estava errada?</b> Paga o <b>tributo</b>, mas sem multa, sem juros de mora e sem correção da base.</p>
      <p><b>Só a lei</b> cria, extingue e aumenta tributo e fixa penalidade. Atualizar a base pela <b>inflação</b> não é aumento.</p>
      <p><b>Tratado</b>, pelo CTN, revoga ou modifica a lei tributária interna e é observado pela que vier depois.</p>` },
    { t: '📅 Vigência', ini: 'é a data em que a regra começa a valer. Primeiro, veja o que ela mesma diz.', h: `
      <p><b>Se nada disser:</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Norma</th><th>Começa</th></tr></thead><tbody>
      <tr><td><b>Lei</b></td><td><b>45 dias</b> depois de publicada</td></tr>
      <tr><td><b>Ato</b> adminis&shy;trativo</td><td>Na <b>publi&shy;cação</b></td></tr>
      <tr><td><b>Decisão</b> normativa</td><td><b>30 dias</b> depois de publicada</td></tr>
      <tr><td><b>Convênio</b></td><td>Na data <b>prevista nele</b></td></tr></tbody></table></div>
      <p><b>Fora do território:</b> a regra de um Estado só vale em outro se houver <b>convênio</b> ou lei de <b>normas gerais</b> da União.</p>
      <p><b>Cuidado:</b> vigência não é tudo. A cobrança ainda respeita a <b>anterioridade</b>.</p>` },
    { t: '⏩ Aplicação no tempo', ini: 'a regra nova olha para a frente. Só em casos certos ela volta.', h: `
      <p><b>Regra:</b> fatos geradores <b>futuros</b> e <b>pendentes</b>, isto é, que começaram e não terminaram.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Volta no tempo?</th><th>Condição</th></tr></thead><tbody>
      <tr><td>Lei <b>interpre&shy;tativa</b></td><td>Sempre, mas <b>sem multa</b> pelo que ela explicou</td></tr>
      <tr><td><b>Multa menor</b></td><td>Ato <b>ainda não</b> julgado em definitivo</td></tr>
      <tr><td>Deixou de ser <b>infração</b></td><td>Ato <b>ainda não</b> julgado em definitivo</td></tr>
      <tr><td><b>Alíquota</b> menor</td><td><b>Não volta</b></td></tr></tbody></table></div>
      <p><b>Separe as duas contas:</b> o tributo segue a lei do <b>fato gerador</b>. A penalidade pode seguir a lei <b>mais leve</b>.</p>` },
    { t: '🔍 Interpretação', ini: 'interpretar é achar o sentido de uma regra que existe.', h: `
      <p><b>Ao pé da letra</b>, três casos:</p>
      <ul><li><b>suspensão</b> ou <b>exclusão</b> do crédito;</li><li>concessão de <b>isenção</b>;</li><li>dispensa de obrigação <b>acessória</b>.</li></ul>
      <p><b>Na dúvida, a favor do acusado:</b> só para <b>infrações</b> e <b>penalidades</b>. Não serve para o valor do tributo.</p>
      <p><b>Conceitos de direito privado</b> usados pela Constituição para repartir competências: a lei tributária <b>não pode mudá-los</b>. Se pudesse, o ente aumentaria o próprio poder.</p>
      <p><b>Novidade da LC 236/2026:</b> a <b>solução de consulta</b> só produz efeito para <b>quem consultou</b>. A interpretação dada vincula o <b>órgão</b> que a emitiu.</p>` },
    { t: '🧵 Integração', ini: 'aqui falta a regra. A autoridade preenche o vazio, nesta ordem.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ordem</th><th>Meio</th></tr></thead><tbody>
      <tr><td><b>1º</b></td><td><b>Analogia</b></td></tr>
      <tr><td><b>2º</b></td><td>Princípios gerais de direito <b>tributário</b></td></tr>
      <tr><td><b>3º</b></td><td>Princípios gerais de direito <b>público</b></td></tr>
      <tr><td><b>4º</b></td><td><b>Equidade</b></td></tr></tbody></table></div>
      <p><b>Dois limites:</b></p>
      <ul><li>a analogia <b>não cria</b> cobrança de tributo sem lei;</li><li>a equidade <b>não dispensa</b> tributo devido.</li></ul>
      <p><b>Exemplo:</b> o fiscal acha injusto cobrar de uma família pobre. Mesmo assim, só a <b>lei</b> pode dispensar o imposto.</p>` }
  ],
  bizus: ['Seguiu a portaria errada? Paga só o tributo.', 'Ato, no dia; decisão, 30 dias; lei calada, 45.', 'Multa menor volta; alíquota menor, não.', 'Isenção se lê ao pé da letra.', 'A Tia Pública é Equilibrada: analogia, tributário, público, equidade.'],
  jogos: [
    { id: 'zx-j1', tipo: 'liga', t: 'É norma complementar?', op: ['É', 'Não é'], itens: [
      { q: 'Portaria da administração tributária', r: 0, e: 'É ato normativo.' }, { q: 'Lei complementar', r: 1, e: 'É lei, apesar do nome parecido.' }] },
    { id: 'zx-j2', tipo: 'liga', t: 'Quando começa, se nada disser?', op: ['Na publicação', '30 dias depois', '45 dias depois'], itens: [
      { q: 'Lei', r: 2, e: 'É a regra geral das leis.' }, { q: 'Portaria', r: 0, e: 'É ato administrativo.' }, { q: 'Decisão com eficácia normativa', r: 1, e: 'Está no artigo 103, II.' }] },
    { id: 'zx-j3', tipo: 'liga', t: 'A lei nova volta no tempo?', op: ['Volta', 'Não volta'], itens: [
      { q: 'Reduziu a alíquota', r: 1, e: 'O tributo segue a lei do fato gerador.' }, { q: 'Reduziu a multa, em processo ainda aberto', r: 0, e: 'É penalidade menos severa.' }] },
    { id: 'zx-j4', tipo: 'liga', t: 'Como interpretar?', op: ['Ao pé da letra', 'A favor do acusado'], itens: [
      { q: 'Regra que dá isenção', r: 0, e: 'Está no artigo 111.' }, { q: 'Dúvida sobre quem cometeu a infração', r: 1, e: 'Está no artigo 112.' }] },
    { id: 'zx-j5', tipo: 'liga', t: 'O que cada uma não pode fazer?', op: ['Analogia', 'Equidade'], itens: [
      { q: 'Criar cobrança sem lei', r: 0, e: 'Está no artigo 108, § 1º.' }, { q: 'Dispensar tributo devido', r: 1, e: 'Está no artigo 108, § 2º.' }] }
  ],
  fonte: {
    z96: { r: 'CTN, arts. 96 e 100', u: C, t: 'Artigo 96. A expressão "legislação tributária" compreende as <b>leis</b>, os <b>tratados</b> e as convenções internacionais, os <b>decretos</b> e as <b>normas complementares</b> […]. Artigo 100. São normas complementares […]: I - os <b>atos normativos</b> expedidos pelas autoridades administrativas; II - as <b>decisões</b> dos órgãos singulares ou coletivos de jurisdição administrativa, a que a lei atribua eficácia normativa; III - as <b>práticas reiteradamente observadas</b> pelas autoridades administrativas; IV - os <b>convênios</b> […]. Parágrafo único. A observância das normas referidas neste artigo <b>exclui</b> a imposição de <b>penalidades</b>, a cobrança de <b>juros de mora</b> e a <b>atualização do valor monetário</b> da base de cálculo do tributo.' },
    z97: { r: 'CTN, art. 97, §§ 1º e 2º', u: C, t: '§ 1º Equipara-se à <b>majoração</b> do tributo a modificação da sua base de cálculo, que importe em torná-lo <b>mais oneroso</b>. § 2º <b>Não constitui majoração</b> de tributo […] a <b>atualização do valor monetário</b> da respectiva base de cálculo.' },
    z98: { r: 'CTN, art. 98', u: C, t: 'Os tratados e as convenções internacionais <b>revogam ou modificam</b> a legislação tributária interna, e serão <b>observados pela que lhes sobrevenha</b>.' },
    z103: { r: 'CTN, art. 103', u: C, t: '<b>Salvo disposição em contrário</b>, entram em vigor: I - os <b>atos administrativos</b> a que se refere o inciso I do artigo 100, na data da sua <b>publicação</b>; II - as <b>decisões</b> a que se refere o inciso II do artigo 100, quanto a seus efeitos normativos, <b>30 (trinta) dias após</b> a data da sua publicação; III - os <b>convênios</b> a que se refere o inciso IV do artigo 100, na data nêles <b>prevista</b>.' },
    z105: { r: 'CTN, art. 105', u: C, t: 'A legislação tributária aplica-se imediatamente aos fatos geradores <b>futuros</b> e aos <b>pendentes</b>, assim entendidos aquêles cuja ocorrência tenha tido início mas não esteja completa nos têrmos do artigo 116.' },
    z106: { r: 'CTN, art. 106', u: C, t: 'A lei aplica-se a ato ou fato <b>pretérito</b>: I - em qualquer caso, quando seja <b>expressamente interpretativa</b>, excluída a aplicação de <b>penalidade</b> à infração dos dispositivos interpretados; II - tratando-se de ato <b>não definitivamente julgado</b>: a) quando deixe de defini-lo como <b>infração</b>; b) quando deixe de tratá-lo como contrário a qualquer exigência de ação ou omissão, desde que não tenha sido fraudulento e não tenha implicado em falta de pagamento de tributo; c) quando lhe comine <b>penalidade menos severa</b> que a prevista na lei vigente ao tempo da sua prática.' },
    z110: { r: 'CTN, art. 110', u: C, t: 'A lei tributária <b>não pode alterar</b> a definição, o conteúdo e o alcance de institutos, conceitos e formas de <b>direito privado</b>, utilizados, expressa ou implicitamente, pela <b>Constituição</b> Federal, pelas Constituições dos Estados, ou pelas Leis Orgânicas do Distrito Federal ou dos Municípios, para <b>definir ou limitar competências</b> tributárias.' },
    z111: { r: 'CTN, arts. 111 e 112', u: C, t: 'Artigo 111. Interpreta-se <b>literalmente</b> a legislação tributária que disponha sôbre: I - <b>suspensão ou exclusão</b> do crédito tributário; II - outorga de <b>isenção</b>; III - dispensa do cumprimento de obrigações tributárias <b>acessórias</b>. Artigo 112. A lei tributária que define <b>infrações</b>, ou lhe comina penalidades, interpreta-se da maneira <b>mais favorável ao acusado</b>, em caso de <b>dúvida</b> quanto: I - à capitulação legal do fato; II - à natureza ou às circunstâncias materiais do fato […]; III - à autoria, imputabilidade, ou punibilidade; IV - à natureza da penalidade aplicável, ou à sua graduação.' },
    z107: { r: 'CTN, art. 107, §§ 2º e 3º (LC 236/2026)', u: C, t: '§ 2º A solução de consulta e os pareceres jurídicos terão efeitos <b>vinculantes restritos</b>, em cada caso, ao âmbito do <b>órgão</b> que os houver emitido. § 3º A solução da consulta produzirá efeitos <b>exclusivamente em relação ao consulente</b>, sem prejuízo da vinculação da interpretação nela fixada no âmbito do órgão emissor […].' },
    z108: { r: 'CTN, art. 108', u: C, t: 'Na ausência de disposição expressa, a autoridade competente para aplicar a legislação tributária utilizará <b>sucessivamente, na ordem indicada</b>: I - a <b>analogia</b>; II - os princípios gerais de direito <b>tributário</b>; III - os princípios gerais de direito <b>público</b>; IV - a <b>eqüidade</b>. § 1º O emprêgo da analogia não poderá resultar na <b>exigência de tributo não previsto em lei</b>. § 2º O emprêgo da eqüidade não poderá resultar na <b>dispensa do pagamento de tributo devido</b>.' }
  },
  lei: [['z96', 'z97', 'z98'], ['z103'], ['z105', 'z106'], ['z111', 'z110', 'z107'], ['z108']],
  subs: [['exp', 'O que entra na legislação'], ['vig', 'Vigência'], ['apl', 'Aplicação no tempo'], ['itp', 'Interpretação'], ['itg', 'Integração']],
  tec: [],
  cards: [
    { id: 'zx-c1', f: 'O que forma a legislação tributária?', v: 'Leis, tratados, decretos e <b>normas complementares</b>' },
    { id: 'zx-c2', f: 'Quatro normas complementares?', v: '• Atos normativos<br>• Decisões normativas<br>• <b>Práticas reiteradas</b><br>• Convênios' },
    { id: 'zx-c3', f: 'Seguiu norma complementar errada. Paga o quê?', v: 'Só o <b>tributo</b>' },
    { id: 'zx-c4', f: 'Corrigir a base pela inflação é aumento?', v: '<b>Não</b>' },
    { id: 'zx-c5', f: 'Tratado × lei interna, no CTN?', v: 'O tratado <b>revoga ou modifica</b><br>A lei posterior o observa' },
    { id: 'zx-c6', f: 'Portaria sem data: vigora quando?', v: 'Na <b>publicação</b>' },
    { id: 'zx-c7', f: 'Decisão normativa e convênio: vigência?', v: '• Decisão: <b>30 dias</b> depois<br>• Convênio: data <b>nele prevista</b>' },
    { id: 'zx-c8', f: 'A lei nova alcança quais fatos geradores?', v: '<b>Futuros</b> e <b>pendentes</b>' },
    { id: 'zx-c9', f: 'Lei interpretativa retroage?', v: '<b>Sempre</b>, mas sem multa' },
    { id: 'zx-c10', f: 'Quando a lei mais branda sobre infração retroage?', v: 'Se o ato <b>não</b> foi julgado em definitivo' },
    { id: 'zx-c11', f: 'Alíquota menor × multa menor: o que retroage?', v: 'Só a <b>multa</b> menor' },
    { id: 'zx-c12', f: 'O que se interpreta literalmente?', v: '• Suspensão e exclusão<br>• <b>Isenção</b><br>• Dispensa de acessória' },
    { id: 'zx-c13', f: 'Dúvida sobre infração: como interpretar?', v: 'A favor do <b>acusado</b>' },
    { id: 'zx-c14', f: 'Ordem da integração?', v: '<b>Analogia</b> → princípios tributários → princípios públicos → <b>equidade</b>' },
    { id: 'zx-c15', f: 'Limites da analogia e da equidade?', v: '• Analogia não <b>cria</b> tributo<br>• Equidade não <b>dispensa</b>' },
    { id: 'zx-c16', f: 'Solução de consulta vale para quem?', v: 'Para o <b>consulente</b><br>A interpretação vincula o <b>órgão</b>' },
    { id: 'zx-c17', f: 'A lei tributária pode mudar conceito de direito privado?', v: '<b>Não</b>, se ele define <b>competência</b>' }
  ],
  questoes: [
    { id: 'zx-ce01', b: 'Cebraspe', tipo: 'CE', s: 'exp', d: 2, k: 'zx-c1', l: ['z96'], q: 'A expressão “legislação tributária” abrange os decretos e as normas complementares.', gab: 'C', com: 'Ela é <b>mais ampla</b> do que a palavra “lei”.' },
    { id: 'zx-ce02', b: 'Cebraspe', tipo: 'CE', s: 'vig', d: 3, k: 'zx-c7', l: ['z103'], pg: 'c', q: 'Se nada for dito, a decisão administrativa com eficácia normativa entra em vigor no mesmo dia da sua publicação.', gab: 'E', x: ['no mesmo dia', 'trinta dias depois'], com: '<b>O correto seria:</b> a regra do <b>mesmo dia</b> é a dos atos normativos.' },
    { id: 'zx-ce03', b: 'Cebraspe', tipo: 'CE', s: 'exp', d: 3, k: 'zx-c4', l: ['z97'], pg: 'x', q: 'A simples atualização monetária da base de cálculo é aumento de tributo.', gab: 'E', x: ['é', 'não é'], com: '<b>O correto seria:</b> ela só <b>repõe</b> a inflação, segundo o CTN.' },
    { id: 'zx-ce04', b: 'Cebraspe', tipo: 'CE', s: 'apl', d: 3, k: 'zx-c8', l: ['z105'], q: 'A legislação tributária nova se aplica ao fato gerador que já começou, mas ainda não terminou.', gab: 'C', com: 'É o fato gerador <b>pendente</b>.' },
    { id: 'zx-ce05', b: 'Cebraspe', tipo: 'CE', s: 'apl', d: 3, k: 'zx-c10', l: ['z106'], pg: 'i', q: 'A penalidade menos severa da lei nova alcança o ato já julgado em definitivo.', gab: 'E', x: ['já julgado em definitivo', 'ainda não julgado em definitivo'], com: '<b>O correto seria:</b> o <b>fim do processo</b> impede a volta da lei nova.' },
    { id: 'zx-ce06', b: 'Cebraspe', tipo: 'CE', s: 'itp', d: 3, k: 'zx-c12', l: ['z111'], q: 'A lei que concede isenção deve ser interpretada literalmente.', gab: 'C', com: 'Não se <b>amplia</b> o benefício para casos parecidos.' },
    { id: 'zx-ce07', b: 'Cebraspe', tipo: 'CE', s: 'itg', d: 3, k: 'zx-c15', l: ['z108'], q: 'O uso da analogia não pode levar à cobrança de tributo não previsto em lei.', gab: 'C', com: 'Tributo depende de <b>lei</b>.' },
    { id: 'zx-ce08', b: 'Cebraspe', tipo: 'CE', s: 'itg', d: 3, k: 'zx-c14', l: ['z108'], pg: 'i', q: 'Na falta de regra expressa, a equidade é o primeiro meio a ser usado pela autoridade.', gab: 'E', x: ['primeiro', 'último'], com: '<b>O correto seria:</b> a ordem começa pela <b>analogia</b>.' },
    { id: 'zx-ce09', b: 'Cebraspe', tipo: 'CE', s: 'itp', d: 3, k: 'zx-c13', l: ['z111'], q: 'Havendo dúvida sobre a autoria de uma infração, a lei tributária é interpretada do modo mais favorável ao acusado.', gab: 'C', com: 'Vale para <b>infrações</b> e penalidades.' },
    { id: 'zx-fgv01', b: 'FGV', tipo: 'ME', s: 'exp', d: 3, k: 'zx-c3', l: ['z96'], pg: 'ccc-c', q: 'Uma empresa pagou menos imposto porque seguiu à risca uma instrução normativa do Fisco, depois considerada ilegal. Agora, o Fisco pode exigir dela:',
      alt: ['nada, pois a norma existia;', 'o tributo com juros de mora e multa;', 'só a multa;', 'só o tributo que faltou, sem multa nem juros de mora;', 'o tributo e só os juros de mora.'], gab: 3, com: 'Quem confiou na norma não pode ser <b>punido</b>.', ex: ['O tributo continua devido.', 'O CTN afasta os dois.', 'A penalidade está afastada.', '', 'Os juros também estão afastados.'] },
    { id: 'zx-fgv02', b: 'FGV', tipo: 'ME', s: 'apl', d: 3, k: 'zx-c11', l: ['z106'], pg: 'c-ccc', q: 'Em um fato gerador de 2024, a alíquota era de 12%, e a multa pela infração, de 50%. Em 2026, uma lei baixou a alíquota para 10% e a multa para 30%. O processo ainda não terminou. Aplicam-se:',
      alt: ['alíquota de 10% e multa de 30%;', 'alíquota de 12% e multa de 30%;', 'alíquota de 12% e multa de 50%;', 'alíquota de 10% e multa de 50%;', 'alíquota de 12%, sem multa.'], gab: 1, com: 'O <b>tributo</b> segue a lei do fato gerador.', ex: ['A alíquota menor não retroage.', '', 'A multa menor retroage.', 'É o contrário.', 'A infração continua a existir.'] },
    { id: 'zx-fgv03', b: 'FGV', tipo: 'ME', s: 'apl', d: 3, k: 'zx-c9', l: ['z106'], pg: 'cccc-', q: 'Uma lei disse expressamente que só explicava o sentido de outra, mais antiga. Uma empresa tinha entendido a regra antiga de outro modo e agido contra ela. A lei nova:',
      alt: ['só vale para fatos futuros;', 'alcança o passado e permite multar a empresa por isso;', 'não tem nenhum efeito;', 'só alcança o passado com ordem judicial;', 'alcança o passado, sem penalidade por essa infração.'], gab: 4, com: 'Lei <b>interpretativa</b> olha para trás.', ex: ['A interpretativa alcança o passado.', 'A penalidade está excluída.', 'Ela fixa o sentido da regra.', 'O CTN não exige isso.', ''] },
    { id: 'zx-fgv04', b: 'FGV', tipo: 'ME', s: 'apl', d: 3, k: 'zx-c10', l: ['z106'], pg: 'cc-cc', q: 'Uma empresa foi multada, e a decisão se tornou definitiva em 2025. Em 2026, uma lei deixou de tratar aquela conduta como infração. Pelo CTN, a lei nova:',
      alt: ['cancela a multa, pois é mais favorável;', 'cancela metade da multa;', 'não alcança a multa, pois o ato já foi julgado em definitivo;', 'cancela a multa e o tributo;', 'aumenta a multa.'], gab: 2, com: 'O caso já estava <b>encerrado</b>.', ex: ['Isso exige ato ainda não julgado.', 'Não existe essa divisão.', '', 'Nenhum dos dois é atingido.', 'Ela nem trata de aumento.'] },
    { id: 'zx-fgv05', b: 'FGV', tipo: 'ME', s: 'vig', d: 3, k: 'zx-c6', l: ['z103'], pg: '-cccc', q: 'Uma portaria da administração tributária foi publicada em 10 de março e não disse quando começaria a valer. Ela entrou em vigor em:',
      alt: ['10 de março;', '9 de abril;', '24 de abril;', '1º de abril;', '1º de janeiro do ano seguinte.'], gab: 0, com: 'É um <b>ato administrativo</b> normativo.', ex: ['', 'Trinta dias valem para decisões normativas.', 'Quarenta e cinco dias valem para leis.', 'O CTN não usa o mês seguinte.', 'Não é essa a regra das portarias.'] },
    { id: 'zx-fgv06', b: 'FGV', tipo: 'ME', s: 'itg', d: 3, k: 'zx-c15', l: ['z108'], pg: 'ccc-c', q: 'Diante de uma lacuna na lei, um fiscal usou a equidade e dispensou uma família do imposto devido, por achar a cobrança injusta. A dispensa é:',
      alt: ['válida, pois a equidade serve para isso;', 'válida, se a família for pobre;', 'inválida, pois a equidade não existe no CTN;', 'inválida, pois a equidade não dispensa tributo devido;', 'válida, se o chefe concordar.'], gab: 3, com: 'A equidade tem um <b>limite</b> expresso.', ex: ['O CTN proíbe esse resultado.', 'A dispensa depende de lei.', 'Ela é o quarto meio da lista.', '', 'O chefe também não pode dispensar.'] },
    { id: 'zx-fgv07', b: 'FGV', tipo: 'ME', s: 'itp', d: 3, k: 'zx-c16', l: ['z107'], pg: 'c-ccc', q: 'As empresas Alfa e Beta tinham a mesma dúvida, mas só Alfa fez a consulta ao Fisco. Pelo CTN, com a LC 236/2026, a solução dessa consulta:',
      alt: ['produz efeitos para todas as empresas do país;', 'produz efeitos só para Alfa, e sua interpretação vincula o órgão emissor;', 'não vincula ninguém;', 'vincula o Poder Judiciário;', 'produz efeitos para Beta, e não para Alfa.'], gab: 1, com: 'São dois planos: o <b>efeito</b> e a interpretação.', ex: ['O efeito é só para quem consultou.', '', 'O órgão emissor fica vinculado à interpretação.', 'A vinculação fica no órgão emissor.', 'Alfa é a consulente.'] },
    { id: 'zx-fcc01', b: 'FCC', tipo: 'ME', s: 'exp', d: 2, k: 'zx-c2', l: ['z96'], pg: 'cccc-', q: 'É norma complementar das leis tributárias',
      alt: ['a lei complementar.', 'a medida provisória.', 'a Constituição estadual.', 'a opinião de um professor.', 'a prática reiterada das autoridades administrativas.'], gab: 4, com: 'Está no <b>inciso III</b> do artigo 100.', ex: ['Ela é lei, apesar do nome.', 'Ela tem força de lei.', 'Ela está acima das leis do Estado.', 'Doutrina não está na lista.', ''] },
    { id: 'zx-fcc02', b: 'FCC', tipo: 'ME', s: 'exp', d: 2, k: 'zx-c5', l: ['z98'], pg: 'cc-cc', q: 'Segundo o CTN, os tratados internacionais em matéria tributária',
      alt: ['valem menos que as portarias.', 'não fazem parte da legislação tributária.', 'revogam ou modificam a legislação tributária interna.', 'são ignorados pela lei posterior.', 'só tratam de taxas.'], gab: 2, com: 'É o texto do <b>artigo 98</b>.', ex: ['Eles mudam até a lei interna.', 'O artigo 96 os inclui.', '', 'Ela deve observá-los.', 'Não há esse limite.'] },
    { id: 'zx-fcc03', b: 'FCC', tipo: 'ME', s: 'itg', d: 1, k: 'zx-c14', l: ['z108'], pg: '-cccc', q: 'Na ausência de disposição expressa, a autoridade deve utilizar, em primeiro lugar,',
      alt: ['a analogia.', 'os princípios gerais de direito público.', 'os princípios gerais de direito tributário.', 'a equidade.', 'os costumes locais.'], gab: 0, com: 'A ordem do artigo 108 é <b>obrigatória</b>.', ex: ['', 'Eles vêm em terceiro.', 'Eles vêm em segundo.', 'Ela é a última.', 'Eles não estão na lista.'] },
    { id: 'zx-fcc04', b: 'FCC', tipo: 'ME', s: 'itp', d: 2, k: 'zx-c12', l: ['z111'], pg: 'ccc-c', q: 'Interpreta-se literalmente a legislação tributária que disponha sobre',
      alt: ['base de cálculo.', 'definição de infrações.', 'sujeito ativo.', 'suspensão ou exclusão do crédito tributário.', 'contribuinte do imposto.'], gab: 3, com: 'É um dos <b>três</b> casos do artigo 111.', ex: ['Não está na lista.', 'Na dúvida, favorece o acusado.', 'Não está na lista.', '', 'Não está na lista.'] },
    { id: 'zx-fcc05', b: 'FCC', tipo: 'ME', s: 'itp', d: 2, k: 'zx-c13', l: ['z111'], pg: 'c-ccc', q: 'A lei tributária interpreta-se da maneira mais favorável ao acusado em caso de dúvida quanto',
      alt: ['ao valor do tributo.', 'à capitulação legal do fato.', 'à concessão de isenção.', 'ao prazo de pagamento do imposto.', 'ao ente competente.'], gab: 1, com: 'É o <b>inciso I</b> do artigo 112.', ex: ['A regra é para infrações.', '', 'Aí a leitura é literal.', 'A regra é para infrações.', 'Isso se resolve pela Constituição.'] },
    { id: 'zx-fcc06', b: 'FCC', tipo: 'ME', s: 'vig', d: 2, k: 'zx-c7', l: ['z103'], pg: 'cccc-', q: 'Salvo disposição em contrário, os convênios entre os entes entram em vigor',
      alt: ['noventa dias depois da assinatura.', 'no primeiro dia do exercício seguinte.', 'trinta dias depois da publicação.', 'na data da assinatura.', 'na data neles prevista.'], gab: 4, com: 'Está no <b>inciso III</b> do artigo 103.', ex: ['O CTN não traz esse prazo.', 'Não é a regra dos convênios.', 'Esse prazo é o das decisões normativas.', 'O CTN olha a data prevista no texto.', ''] },
    { id: 'zx-fcc07', b: 'FCC', tipo: 'ME', s: 'apl', d: 2, k: 'zx-c8', l: ['z105'], pg: 'cc-cc', q: 'A legislação tributária aplica-se imediatamente aos fatos geradores',
      alt: ['já encerrados e pagos.', 'ocorridos nos cinco anos anteriores.', 'futuros e pendentes.', 'pendentes, apenas.', 'futuros, apenas.'], gab: 2, com: 'Os já <b>completos</b> ficam com a lei antiga.', ex: ['Eles seguem a lei da sua época.', 'A lei nova não volta, em regra.', '', 'Faltam os futuros.', 'Faltam os pendentes.'] },
    { id: 'zx-fcc08', b: 'FCC', tipo: 'ME', s: 'itp', d: 2, k: 'zx-c17', l: ['z110'], pg: '-cccc', q: 'A lei tributária não pode alterar conceitos de direito privado usados pela Constituição para',
      alt: ['definir ou limitar competências tributárias.', 'regular os contratos entre particulares.', 'organizar os tribunais.', 'fixar o salário mínimo.', 'definir crimes.'], gab: 0, com: 'Assim, o ente não <b>amplia</b> o próprio poder.', ex: ['', 'Isso é do direito privado.', 'O artigo trata de tributos.', 'O artigo trata de tributos.', 'O artigo trata de tributos.'] }
  ]
});
})();
