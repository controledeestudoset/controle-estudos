/* Central de Estudos — Direito Administrativo › Atos administrativos. Conteúdo autoral; ids FIXOS. */
(() => {
const PA = 'https://www.planalto.gov.br/ccivil_03/leis/l9784.htm', AP = 'https://www.planalto.gov.br/ccivil_03/leis/l4717.htm', SF = 'https://portal.stf.jus.br/jurisprudencia/sumariosumulas.asp?';
centralAdd({
  id: 'adm-atos', revisado: '2026-12-26', conferido: '2026-12-26',
  fontes: 'Lei 9.784/1999, arts. 11 a 13, 50 e 53 a 55 · Lei 4.717/1965, art. 2º · Súmulas 346 e 473/STF · Classificações da doutrina',
  resumo: [
    { t: '🧱 Elementos do ato', ini: 'todo ato administrativo tem cinco partes, como um formulário: quem faz, para quê, de que jeito, por quê e com que resultado. Se uma parte falha, o ato tem defeito.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Elemento</th><th>Pergunta</th><th>Vício típico</th></tr></thead><tbody>
      <tr><td><b>Competência</b></td><td>Quem pode?</td><td>Excesso de poder</td></tr>
      <tr><td><b>Finalidade</b></td><td>Para quê?</td><td><b>Desvio de finalidade</b></td></tr>
      <tr><td><b>Forma</b></td><td>De que jeito?</td><td>Falta de formalidade essencial</td></tr>
      <tr><td><b>Motivo</b></td><td>Por quê?</td><td>Fato inexistente ou inadequado</td></tr>
      <tr><td><b>Objeto</b></td><td>Qual o efeito?</td><td>Resultado contrário à lei</td></tr></tbody></table></div>
      <p><b>Competência</b> é irrenunciável, mas pode ser delegada, até para quem <b>não é subordinado</b>. Não se delega: ato <b>normativo</b>, decisão de <b>recurso</b> e competência <b>exclusiva</b>.</p>` },
    { t: '⚡ Atributos do ato', ini: 'são as forças especiais do ato da Administração. Diferente de um pedido entre particulares, ele já nasce presumido correto e pode ser imposto.', h: `
      <ul><li><b>Presunção de legitimidade e veracidade:</b> vale até prova em contrário. Está em <b>todos</b> os atos.</li>
      <li><b>Autoexecutoriedade:</b> executa sem ordem judicial, quando a lei prevê ou há <b>urgência</b>. Nem todo ato tem.</li>
      <li><b>Tipicidade:</b> cada ato corresponde a uma figura definida em lei.</li>
      <li><b>Imperatividade:</b> impõe obrigação sem concordância. Não está nos atos que <b>concedem</b> algo ou só <b>declaram</b>.</li></ul>
      <p><b>Exemplo clássico:</b> a multa é imperativa, mas sua <b>cobrança</b> não é autoexecutória: se não for paga, exige execução judicial.</p>` },
    { t: '🎚️ Vinculado, discricionário e motivação', ini: 'às vezes a lei não deixa escolha: cumpriu os requisitos, o ato sai. Outras vezes a lei deixa o administrador escolher a melhor opção, dentro de limites.', h: `
      <ul><li><b>Vinculado:</b> a lei define tudo. Exemplo: licença para dirigir.</li>
      <li><b>Discricionário:</b> há margem no <b>motivo</b> e no <b>objeto</b>. É o <b>mérito</b>.</li>
      <li><b>Competência, finalidade e forma</b> são, em regra, sempre vinculadas.</li></ul>
      <p><b>Motivo × motivação:</b> motivo é o fato e o direito que justificam o ato; motivação é a <b>explicação escrita</b>.</p>
      <p><b>Teoria dos motivos determinantes:</b> declarou um motivo, ficou preso a ele. Se for falso, o ato é inválido, mesmo que a motivação não fosse obrigatória.</p>` },
    { t: '♻️ Anulação, revogação e convalidação', ini: 'ato com defeito de legalidade se anula. Ato válido que deixou de ser conveniente se revoga. Defeito pequeno, que não prejudica ninguém, pode ser corrigido.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Anulação</th><th>Revogação</th></tr></thead><tbody>
      <tr><td><b>Motivo</b></td><td>Ilegalidade</td><td>Conveniência ou oportunidade</td></tr>
      <tr><td><b>Quem faz</b></td><td>Administração <b>ou Judiciário</b></td><td><b>Só a Administração</b></td></tr>
      <tr><td><b>Efeitos</b></td><td>Retroagem (<i>ex tunc</i>)</td><td>Dali para a frente (<i>ex nunc</i>)</td></tr></tbody></table></div>
      <ul><li><b>Prazo para anular</b> ato favorável ao destinatário: <b>5 anos</b>, salvo má-fé (esfera federal).</li>
      <li><b>Não se revoga:</b> ato vinculado, já consumado ou que gerou direito adquirido.</li>
      <li><b>Convalidação:</b> defeito <b>sanável</b>, sem lesão ao interesse público nem prejuízo a terceiros. Em regra, vícios de <b>competência</b> não exclusiva e de <b>forma</b> não essencial.</li></ul>` },
    { t: '🏁 Outras formas de extinção', ini: 'um ato também pode acabar por culpa de quem o recebeu, por mudança na lei ou porque veio outro ato contrário. Cada caso tem um nome.', h: `
      <ul><li><b>Cassação:</b> o <b>beneficiário descumpre</b> as condições.</li>
      <li><b>Caducidade:</b> <b>lei nova</b> torna o ato incompatível.</li>
      <li><b>Contraposição:</b> <b>outro ato</b>, de efeito oposto. Exemplo: exoneração em relação à nomeação.</li>
      <li><b>Renúncia:</b> o beneficiário abre mão.</li></ul>
      <p><b>Cuidado:</b> na concessão de serviço público, “caducidade” tem outro sentido: extinção por falha da concessionária.</p>` }
  ],
  bizus: ['COMFIFOMOB: competência, finalidade, forma, motivo e objeto.', 'PATI: presunção, autoexecutoriedade, tipicidade e imperatividade.', 'O mérito mora no MOtivo e no OBjeto.', 'Ilegal, anula. Inconveniente, revoga. O juiz não revoga ato da Administração.', 'Cassação: culpa sua. Caducidade: culpa da lei.'],
  jogos: [
    { id: 'at-j1', tipo: 'liga', t: 'Qual elemento tem o vício?', op: ['Competência', 'Finalidade', 'Forma', 'Motivo', 'Objeto'], itens: [
      { q: 'Remover servidor para puni-lo', r: 1, e: 'Desvio de finalidade: a remoção não é punição.' },
      { q: 'Multar por infração que não aconteceu', r: 3, e: 'O fato que fundamenta o ato não existe.' },
      { q: 'Agente pratica ato fora de suas atribuições', r: 0, e: 'Vício de competência.' },
      { q: 'Ato verbal quando a lei exige escrito', r: 2, e: 'Formalidade indispensável omitida.' },
      { q: 'Aplicar penalidade que a lei não prevê', r: 4, e: 'O resultado viola a lei.' }] },
    { id: 'at-j2', tipo: 'liga', t: 'Qual atributo aparece?', op: ['Presunção de legitimidade', 'Autoexecutoriedade', 'Imperatividade'], itens: [
      { q: 'O ato vale até que se prove o contrário', r: 0, e: 'Presente em todos os atos.' },
      { q: 'A Administração interdita o local sem ordem judicial', r: 1, e: 'Executa por seus próprios meios.' },
      { q: 'Obrigação imposta mesmo sem concordância', r: 2, e: 'Imposição unilateral.' }] },
    { id: 'at-j3', tipo: 'separa', t: 'Há margem de escolha?', op: ['Em regra, vinculado', 'Pode ser discricionário'], itens: [
      { q: 'Competência', r: 0, e: 'A lei define quem pode agir.' },
      { q: 'Motivo', r: 1, e: 'Integra o mérito.' },
      { q: 'Finalidade', r: 0, e: 'Sempre o interesse público.' },
      { q: 'Objeto', r: 1, e: 'Integra o mérito.' }] },
    { id: 'at-j4', tipo: 'separa', t: 'Anular ou revogar?', op: ['Anular', 'Revogar'], itens: [
      { q: 'Ato praticado com desvio de finalidade', r: 0, e: 'É ilegal.' },
      { q: 'Ato válido que deixou de ser oportuno', r: 1, e: 'Juízo de conveniência.' },
      { q: 'O Judiciário pode fazer quando o ato é ilegal', r: 0, e: 'O controle judicial é de legalidade.' },
      { q: 'Efeitos só dali para a frente', r: 1, e: 'Revogação: ex nunc.' }] },
    { id: 'at-j5', tipo: 'liga', t: 'Qual forma de extinção?', op: ['Cassação', 'Caducidade', 'Contraposição'], itens: [
      { q: 'O titular do alvará descumpriu as condições', r: 0, e: 'Descumprimento pelo beneficiário.' },
      { q: 'Lei nova proibiu a atividade autorizada', r: 1, e: 'Incompatibilidade com a lei posterior.' },
      { q: 'A exoneração encerrou os efeitos da nomeação', r: 2, e: 'Ato posterior de efeito oposto.' }] }
  ],
  fonte: {
    a12: { r: 'Lei 9.784/1999, arts. 11 e 12', u: PA, t: 'Art. 11. A competência é <b>irrenunciável</b> e se exerce pelos órgãos administrativos a que foi atribuída como própria, salvo os casos de <b>delegação e avocação</b> legalmente admitidos.<br>Art. 12. Um órgão administrativo e seu titular poderão, se não houver impedimento legal, delegar <b>parte</b> da sua competência a outros órgãos ou titulares, <b>ainda que estes não lhe sejam hierarquicamente subordinados</b> […].' },
    a13: { r: 'Lei 9.784/1999, art. 13', u: PA, t: '<b>Não podem</b> ser objeto de delegação:<br>I - a edição de <b>atos de caráter normativo</b>;<br>II - a <b>decisão de recursos</b> administrativos;<br>III - as matérias de <b>competência exclusiva</b> do órgão ou autoridade.' },
    a50: { r: 'Lei 9.784/1999, art. 50, I, II e VIII e § 1º', u: PA, t: 'Os atos administrativos deverão ser <b>motivados</b>, com indicação dos fatos e dos fundamentos jurídicos, quando:<br>I - neguem, limitem ou afetem direitos ou interesses;<br>II - imponham ou agravem deveres, encargos ou sanções; […]<br>VIII - importem anulação, <b>revogação</b>, suspensão ou convalidação de ato administrativo.<br>§ 1º A motivação deve ser explícita, clara e congruente, podendo consistir em declaração de <b>concordância com fundamentos de anteriores pareceres</b> […].' },
    a53: { r: 'Lei 9.784/1999, art. 53', u: PA, t: 'A Administração <b>deve anular</b> seus próprios atos, quando eivados de vício de legalidade, e <b>pode revogá-los</b> por motivo de conveniência ou oportunidade, respeitados os direitos adquiridos.' },
    a54: { r: 'Lei 9.784/1999, art. 54', u: PA, t: 'O direito da Administração de anular os atos administrativos de que decorram <b>efeitos favoráveis</b> para os destinatários <b>decai em cinco anos</b>, contados da data em que foram praticados, <b>salvo comprovada má-fé</b>.' },
    a55: { r: 'Lei 9.784/1999, art. 55', u: PA, t: 'Em decisão na qual se evidencie <b>não acarretarem lesão ao interesse público nem prejuízo a terceiros</b>, os atos que apresentarem <b>defeitos sanáveis</b> poderão ser convalidados pela própria Administração.' },
    l2: { r: 'Lei 4.717/1965, art. 2º, parágrafo único, “d” e “e”', u: AP, t: 'd) a <b>inexistência dos motivos</b> se verifica quando a matéria de fato ou de direito, em que se fundamenta o ato, é materialmente inexistente ou juridicamente inadequada ao resultado obtido;<br>e) o <b>desvio de finalidade</b> se verifica quando o agente pratica o ato visando a <b>fim diverso</b> daquele previsto, explícita ou implicitamente, na regra de competência.' },
    s346: { r: 'Súmula 346/STF', u: SF + 'base=30&sumula=1576', t: 'A Administração Pública <b>pode declarar a nulidade</b> dos seus próprios atos.' },
    s473: { r: 'Súmula 473/STF', u: SF + 'base=30&sumula=1602', t: 'A administração pode <b>anular</b> seus próprios atos, quando eivados de vícios que os tornam ilegais, porque deles não se originam direitos; ou <b>revogá-los</b>, por motivo de conveniência ou oportunidade, respeitados os direitos adquiridos, e ressalvada, em todos os casos, a apreciação judicial.' }
  },
  lei: [['a12', 'a13', 'l2'], [], ['a50'], ['a53', 'a54', 'a55', 's473', 's346'], []],
  subs: [['elem', 'Elementos'], ['atr', 'Atributos'], ['disc', 'Discricionariedade e motivação'], ['ext', 'Extinção e convalidação']],
  tec: [],
  cards: [
    { id: 'at-c1', f: 'Quais são os 5 <b>elementos</b> do ato administrativo?', v: '• Competência<br>• Finalidade<br>• Forma<br>• Motivo<br>• Objeto' },
    { id: 'at-c2', f: 'O que <b>não pode</b> ser delegado (Lei 9.784)?', v: '• Ato <b>normativo</b><br>• Decisão de <b>recurso</b><br>• Competência <b>exclusiva</b>' },
    { id: 'at-c3', f: 'Qual atributo está em <b>todos</b> os atos?', v: 'Presunção de <b>legitimidade e veracidade</b> (relativa).' },
    { id: 'at-c4', f: 'A cobrança de multa não paga é autoexecutória?', v: '<b>Não.</b> Exige execução judicial.' },
    { id: 'at-c5', f: 'Em quais elementos está o <b>mérito</b>?', v: '• <b>Motivo</b><br>• <b>Objeto</b>' },
    { id: 'at-c6', f: 'Teoria dos motivos determinantes?', v: 'O ato fica <b>preso ao motivo declarado</b>. Motivo falso: ato inválido.' },
    { id: 'at-c7', f: 'Anulação × revogação: quem faz?', v: '• Anulação: Administração <b>ou Judiciário</b><br>• Revogação: <b>só a Administração</b>' },
    { id: 'at-c8', f: 'Prazo para anular ato favorável ao destinatário (Lei 9.784)?', v: '<b>5 anos</b>, decadencial, salvo má-fé.' },
    { id: 'at-c9', f: 'Quando cabe <b>convalidação</b>?', v: '• Defeito <b>sanável</b><br>• Sem lesão ao interesse público<br>• Sem prejuízo a terceiros' },
    { id: 'at-c10', f: 'Cassação × caducidade?', v: '• Cassação: <b>beneficiário</b> descumpre<br>• Caducidade: <b>lei nova</b> incompatível' },
    { id: 'at-c11', f: 'A motivação pode só concordar com um parecer anterior?', v: '<b>Sim</b> (Lei 9.784, art. 50, § 1º).' },
    { id: 'at-c12', f: 'O que é <b>imperatividade</b>?', v: 'O ato impõe obrigação <b>sem precisar da concordância</b> do particular.' },
    { id: 'at-c13', f: 'Posso delegar a quem não é meu subordinado?', v: '<b>Sim</b>, <b>parte</b> da competência, se não houver impedimento legal.' },
    { id: 'at-c14', f: 'Motivo inexistente × desvio de finalidade?', v: '• Motivo: o <b>fato ou o direito</b> alegado não existe<br>• Desvio: o <b>fim</b> é outro' }
  ],
  questoes: [
    { id: 'at-ce01', b: 'Cebraspe', tipo: 'CE', s: 'ext', d: 1, k: 'at-c7', l: ['a53', 's473'], pg: 'c', q: 'A administração pública deve revogar seus próprios atos quando eivados de vício de legalidade.', gab: 'E', x: ['revogar', 'anular'], com: '<b>O correto seria:</b> ato ilegal se <b>anula</b>. A revogação atinge ato válido, por conveniência ou oportunidade.' },
    { id: 'at-ce02', b: 'Cebraspe', tipo: 'CE', s: 'atr', d: 1, k: 'at-c3', q: 'A presunção de legitimidade dos atos administrativos admite prova em contrário.', gab: 'C', com: 'A presunção é <b>relativa</b>: o ato vale até que se prove sua invalidade. Esse entendimento é da doutrina.' },
    { id: 'at-ce03', b: 'Cebraspe', tipo: 'CE', s: 'elem', d: 2, k: 'at-c2', l: ['a12'], pg: 'r', q: 'Na administração federal, a delegação de competência só pode ser feita a órgão ou titular hierarquicamente subordinado ao delegante.', gab: 'E', x: ['só pode ser feita a órgão ou titular hierarquicamente subordinado ao delegante', 'pode ser feita ainda que o delegado não seja hierarquicamente subordinado ao delegante'], com: '<b>O correto seria:</b> a delegação <b>dispensa subordinação</b>. Não a confunda com a avocação, que pressupõe hierarquia.' },
    { id: 'at-ce04', b: 'Cebraspe', tipo: 'CE', s: 'ext', d: 2, k: 'at-c8', l: ['a54'], q: 'Na esfera federal, decai em cinco anos o direito da administração de anular atos de que decorram efeitos favoráveis para os destinatários, salvo comprovada má-fé.', gab: 'C', com: 'O prazo é <b>decadencial</b> e protege a segurança jurídica. A má-fé afasta essa proteção.' },
    { id: 'at-ce05', b: 'Cebraspe', tipo: 'CE', s: 'disc', d: 3, k: 'at-c6', pg: 'm', q: 'Se a motivação não era obrigatória, a falsidade do motivo declarado pela administração não compromete a validade do ato.', gab: 'E', x: ['não compromete a validade do ato', 'compromete a validade do ato'], com: '<b>O correto seria:</b> pela <b>teoria dos motivos determinantes</b>, quem declara o motivo fica vinculado a ele, mesmo que não precisasse declará-lo.' },
    { id: 'at-ce06', b: 'Cebraspe', tipo: 'CE', s: 'atr', d: 2, k: 'at-c4', pg: 'x', q: 'Todos os atos administrativos são dotados de autoexecutoriedade, o que inclui a cobrança de multa não paga pelo particular.', gab: 'E', x: ['Todos os atos administrativos são dotados de autoexecutoriedade, o que inclui', 'Nem todos os atos administrativos são dotados de autoexecutoriedade, que não alcança'], com: '<b>O correto seria:</b> a autoexecutoriedade <b>não está em todos</b> os atos. A cobrança da multa não paga depende de execução judicial.' },
    { id: 'at-fgv01', b: 'FGV', tipo: 'ME', s: 'elem', d: 2, k: 'at-c1', l: ['l2'], pg: 'c-ccc', q: 'Após desentendimento pessoal, o chefe de uma repartição removeu de ofício a servidora Nina para outra cidade, alegando necessidade do serviço. Ficou provado que a intenção era puni-la. O ato apresenta vício de:',
      alt: ['competência, por excesso de poder;', 'finalidade, por desvio de poder;', 'forma, por falta de processo judicial prévio;', 'objeto, pois a remoção de ofício é sempre proibida;', 'mérito, que só pode ser corrigido por revogação.'], gab: 1,
      com: 'A remoção existe para atender ao serviço, e não para punir. Usar o ato com <b>fim diverso</b> é desvio de finalidade.', ex: ['O chefe podia remover; o problema foi o fim buscado.', '', 'A remoção não exige processo judicial.', 'A remoção de ofício é admitida.', 'É vício de legalidade, que leva à anulação.'] },
    { id: 'at-fgv02', b: 'FGV', tipo: 'ME', s: 'ext', d: 2, k: 'at-c10', pg: 'cc-ci', q: 'O Município autorizou Téo a explorar uma atividade em área pública. Tempos depois, uma nova lei municipal passou a proibir essa atividade no local. Téo sempre cumpriu as condições. A extinção do ato ocorre por:',
      alt: ['cassação;', 'contraposição;', 'caducidade;', 'convalidação;', 'anulação, pois o ato era ilegal desde a origem.'], gab: 2,
      com: 'A <b>lei posterior</b> tornou o ato incompatível com a ordem jurídica: caducidade.', ex: ['Exigiria descumprimento por Téo.', 'Exigiria outro ato de efeito oposto.', '', 'Convalidar é corrigir o ato, e não extingui-lo.', 'O ato era válido quando foi praticado.'] },
    { id: 'at-fgv03', b: 'FGV', tipo: 'ME', s: 'ext', d: 3, k: 'at-c7', l: ['s473', 'a53'], pg: 'xi-xc', q: 'A Secretaria de Cultura revogou, por conveniência, um ato discricionário válido, que não havia gerado direito adquirido. Um interessado pediu ao Judiciário que restabelecesse o ato, por considerá-lo mais oportuno. O pedido deve ser:',
      alt: ['acolhido, pois só o Judiciário pode revogar atos administrativos;', 'acolhido, pois o juiz pode substituir o mérito da decisão administrativa;', 'rejeitado, pois o Judiciário controla a legalidade, e não a conveniência do ato;', 'rejeitado, pois atos administrativos não se submetem a controle judicial;', 'acolhido, pois a revogação de ato válido equivale à anulação.'], gab: 2,
      com: 'O controle judicial é de <b>legalidade</b>. A escolha sobre conveniência e oportunidade é da Administração.', ex: ['A revogação cabe à Administração.', 'O juiz não substitui o mérito.', '', 'Submetem-se, mas quanto à legalidade.', 'São institutos diferentes: anulação pressupõe ilegalidade.'] },
    { id: 'at-fcc01', b: 'FCC', tipo: 'ME', s: 'elem', d: 1, k: 'at-c1', pg: 'cccc-', q: 'São elementos do ato administrativo:',
      alt: ['competência, imperatividade e forma.', 'finalidade, tipicidade e objeto.', 'motivo, autoexecutoriedade e finalidade.', 'presunção de legitimidade, forma e motivo.', 'competência, finalidade, forma, motivo e objeto.'], gab: 4,
      com: 'São cinco: competência, finalidade, forma, motivo e objeto. As demais opções misturam <b>atributos</b>.', ex: ['Imperatividade é atributo.', 'Tipicidade é atributo.', 'Autoexecutoriedade é atributo.', 'Presunção de legitimidade é atributo.', ''] },
    { id: 'at-fcc02', b: 'FCC', tipo: 'ME', s: 'elem', d: 1, k: 'at-c2', l: ['a13'], pg: 'x-xxx', q: 'De acordo com a Lei 9.784/1999, pode ser objeto de delegação',
      alt: ['a edição de atos de caráter normativo.', 'a prática de atos de gestão que não sejam de competência exclusiva.', 'a decisão de recursos administrativos.', 'a matéria de competência exclusiva da autoridade.', 'toda a competência do órgão, sem limite.'], gab: 1,
      com: 'O art. 13 proíbe três coisas: ato <b>normativo</b>, decisão de <b>recurso</b> e competência <b>exclusiva</b>. O restante, em regra, pode ser delegado em parte.', ex: ['Vedada pelo art. 13, I.', '', 'Vedada pelo art. 13, II.', 'Vedada pelo art. 13, III.', 'A delegação alcança apenas parte da competência.'] },
    { id: 'at-fcc03', b: 'FCC', tipo: 'ME', s: 'ext', d: 2, k: 'at-c9', l: ['a55'], pg: '-xxri', q: 'A convalidação de ato administrativo pela própria Administração, segundo a Lei 9.784/1999,',
      alt: ['exige defeito sanável e ausência de lesão ao interesse público e de prejuízo a terceiros.', 'é possível para qualquer defeito, inclusive de finalidade.', 'é possível ainda que haja prejuízo a terceiros.', 'depende de prévia autorização judicial.', 'é vedada em qualquer hipótese.'], gab: 0,
      com: 'São três condições: defeito <b>sanável</b>, sem lesão ao interesse público e sem prejuízo a terceiros.', ex: ['', 'O vício de finalidade não é sanável.', 'O prejuízo a terceiros impede a convalidação.', 'A própria Administração convalida.', 'A lei a admite expressamente.'] },
    { id: 'at-ce07', b: 'Cebraspe', tipo: 'CE', s: 'disc', d: 2, k: 'at-c11', l: ['a50'], q: 'Na administração federal, a motivação do ato administrativo pode consistir em declaração de concordância com os fundamentos de parecer anterior.', gab: 'C', com: 'É a chamada motivação <b>aliunde</b>, admitida no art. 50, § 1º, da Lei 9.784/1999.' },
    { id: 'at-ce08', b: 'Cebraspe', tipo: 'CE', s: 'ext', d: 2, k: 'at-c9', l: ['a55'], pg: 'x', q: 'A administração pode convalidar ato com defeito sanável ainda que disso resulte prejuízo a terceiros.', gab: 'E', x: ['ainda que disso resulte prejuízo a terceiros', 'desde que disso não resulte prejuízo a terceiros nem lesão ao interesse público'], com: '<b>O correto seria:</b> a convalidação exige defeito sanável, <b>sem prejuízo a terceiros</b> e sem lesão ao interesse público.' },
    { id: 'at-ce09', b: 'Cebraspe', tipo: 'CE', s: 'ext', d: 2, k: 'at-c7', l: ['s473'], q: 'A revogação de ato administrativo por motivo de conveniência deve respeitar os direitos adquiridos e não afasta a apreciação judicial.', gab: 'C', com: 'É a Súmula 473/STF. O Judiciário examina a legalidade, e não a conveniência.' },
    { id: 'at-fgv04', b: 'FGV', tipo: 'ME', s: 'disc', d: 2, k: 'at-c6', l: ['l2'], pg: 'xcx-r', q: 'Uma autoridade exonerou Caio de cargo em comissão e declarou, como único motivo, a falta de verba. Ficou provado que havia verba e que a declaração era falsa. A exoneração:',
      alt: ['é válida, pois o cargo em comissão dispensa motivação;', 'é inválida, por vício de competência;', 'é válida, pois o motivo declarado nunca vincula a administração;', 'é inválida, pois o motivo declarado é falso;', 'é inválida, pois a exoneração de cargo em comissão depende de sentença.'], gab: 3, com: 'Pela teoria dos <b>motivos determinantes</b>, o ato fica preso ao motivo declarado, mesmo que ele não fosse exigido.', ex: ['Dispensa, mas o motivo declarado passa a vincular o ato.', 'O problema está no motivo, e não na competência.', 'Vincula: é a teoria dos motivos determinantes.', '', 'Não há essa exigência.'] },
    { id: 'at-fgv05', b: 'FGV', tipo: 'ME', s: 'elem', d: 2, k: 'at-c2', l: ['a13'], pg: 'x-rrx', q: 'O dirigente de uma autarquia federal, com excesso de trabalho, quer delegar a um subordinado a decisão dos recursos administrativos de sua competência. A delegação é:',
      alt: ['permitida, pois há relação de hierarquia;', 'vedada, pois a lei proíbe delegar a decisão de recursos administrativos;', 'permitida, desde que por prazo determinado;', 'vedada, salvo se o subordinado concordar;', 'vedada, pois nenhuma competência pode ser delegada.'], gab: 1, com: 'A decisão de <b>recursos</b> está entre as matérias indelegáveis do art. 13.', ex: ['A hierarquia não supera a proibição legal.', '', 'O prazo não afasta a proibição.', 'A concordância não afasta a proibição.', 'A regra é poder delegar parte da competência.'] },
    { id: 'at-fgv06', b: 'FGV', tipo: 'ME', s: 'ext', d: 2, k: 'at-c10', pg: 'cccc-', q: 'Um restaurante tinha licença válida para funcionar. Depois, deixou de cumprir condições que devia manter, e a administração desfez a licença por essa razão. A extinção do ato ocorreu por:',
      alt: ['caducidade;', 'revogação;', 'convalidação;', 'anulação;', 'cassação.'], gab: 4, com: 'O <b>beneficiário descumpriu</b> condição que devia manter: cassação.', ex: ['Ela decorre de lei nova incompatível com o ato.', 'Ela decorre de conveniência ou oportunidade.', 'Ela corrige defeito sanável; não extingue o ato.', 'A licença era válida quando foi concedida.', ''] },
    { id: 'at-fgv07', b: 'FGV', tipo: 'ME', s: 'ext', d: 3, k: 'at-c8', l: ['a54'], pg: 'xx-ir', q: 'Em 2017, por erro na interpretação da lei, um órgão federal concedeu uma vantagem a uma servidora, que estava de boa-fé e a recebe desde então. Nenhuma medida foi tomada até 2026, quando o órgão decidiu anular o ato. A anulação:',
      alt: ['é possível, pois ato ilegal pode ser anulado a qualquer tempo;', 'é possível, desde que a servidora seja ouvida;', 'não é possível, pois o direito de anular decaiu em cinco anos;', 'não é possível, pois só o Judiciário anula atos administrativos;', 'é possível, pois o prazo é de dez anos.'], gab: 2, com: 'O prazo é de <b>cinco anos</b>, decadencial, e só a <b>má-fé comprovada</b> o afasta.', ex: ['A Lei 9.784/1999 fixa prazo para atos favoráveis ao destinatário.', 'A defesa é necessária, mas não reabre o prazo já encerrado.', '', 'A administração também anula os próprios atos.', 'O prazo é de cinco anos.'] },
    { id: 'at-fcc04', b: 'FCC', tipo: 'ME', s: 'atr', d: 2, k: 'at-c12', pg: '-cccc', q: 'O atributo pelo qual o ato administrativo impõe obrigações a terceiros, independentemente de sua concordância, é a',
      alt: ['imperatividade.', 'autoexecutoriedade.', 'tipicidade.', 'presunção de legitimidade.', 'discricionariedade.'], gab: 0, com: 'Nem todo ato tem esse atributo: licenças e atestados, por exemplo, não impõem obrigação.', ex: ['', 'Ela permite executar o ato sem ordem judicial.', 'Ela liga o ato a uma figura definida em lei.', 'Ela trata da conformidade do ato com a lei, até prova em contrário.', 'Ela é margem de escolha, e não atributo do ato.'] },
    { id: 'at-fcc05', b: 'FCC', tipo: 'ME', s: 'disc', d: 2, k: 'at-c11', l: ['a50'], pg: 'rrr-r', q: 'Nos termos da Lei 9.784/1999, os atos administrativos deverão ser motivados quando',
      alt: ['tratarem somente de assuntos internos, sem efeito sobre direitos.', 'forem praticados apenas por autoridade máxima do órgão.', 'o interessado pagar a taxa correspondente.', 'neguem, limitem ou afetem direitos ou interesses.', 'forem publicados em meio eletrônico.'], gab: 3, com: 'É o art. 50, I.', ex: ['Essa hipótese não está na lista.', 'O dever não depende do nível da autoridade.', 'A motivação não depende de pagamento.', '', 'O meio de publicação não importa.'] },
    { id: 'at-fcc06', b: 'FCC', tipo: 'ME', s: 'ext', d: 2, k: 'at-c7', l: ['a53'], pg: 'i-itr', q: 'Conforme a Lei 9.784/1999, a Administração',
      alt: ['deve revogar os atos ilegais e pode anular os inconvenientes.', 'deve anular os atos ilegais e pode revogar os inconvenientes ou inoportunos.', 'pode anular os atos ilegais e deve revogar os inconvenientes.', 'deve anular os atos ilegais e os inconvenientes.', 'só pode anular seus atos com autorização judicial.'], gab: 1, com: 'É o art. 53: ilegalidade leva a <b>anular</b>; conveniência permite <b>revogar</b>.', ex: ['Os verbos estão invertidos.', '', 'A anulação é dever; a revogação é faculdade.', 'Ato inconveniente é revogado, e não anulado.', 'Ela age por conta própria.'] },
    { id: 'at-fcc07', b: 'FCC', tipo: 'ME', s: 'elem', d: 2, k: 'at-c13', l: ['a12'], pg: 'xxrr-', q: 'Segundo a Lei 9.784/1999, se não houver impedimento legal, um órgão administrativo poderá delegar',
      alt: ['toda a sua competência, a órgão subordinado.', 'parte da sua competência, somente a órgão subordinado.', 'as matérias de sua competência exclusiva.', 'a edição de atos de caráter normativo.', 'parte da sua competência a outro órgão, ainda que não subordinado.'], gab: 4, com: 'É o art. 12.', ex: ['Só parte da competência pode ser delegada.', 'A subordinação não é exigida.', 'O art. 13 proíbe essa delegação.', 'O art. 13 proíbe essa delegação.', ''] },
    { id: 'at-fcc08', b: 'FCC', tipo: 'ME', s: 'elem', d: 2, k: 'at-c14', l: ['l2'], pg: 'cc-cc', q: 'Quando a matéria de fato em que se fundamenta o ato é materialmente inexistente, ocorre',
      alt: ['desvio de finalidade.', 'incompetência.', 'inexistência dos motivos.', 'vício de forma.', 'ilegalidade do objeto.'], gab: 2, com: 'É a definição do art. 2º, parágrafo único, “d”, da Lei 4.717/1965.', ex: ['Nele, o agente busca fim diverso do previsto.', 'Nela, falta atribuição legal a quem praticou o ato.', '', 'Nele, falta formalidade indispensável.', 'Nela, o resultado do ato viola a lei.'] },
    { id: 'at-fcc09', b: 'FCC', tipo: 'ME', s: 'disc', d: 2, k: 'at-c5', pg: '-cccc', q: 'Nos atos discricionários, a margem de escolha do administrador, chamada de mérito, recai sobre',
      alt: ['o motivo e o objeto.', 'a finalidade e a competência.', 'a forma e a finalidade.', 'a competência e a forma.', 'a competência e o objeto.'], gab: 0, com: 'Competência, finalidade e forma são, em regra, vinculadas.', ex: ['', 'São elementos vinculados.', 'São elementos vinculados.', 'São elementos vinculados.', 'A competência é vinculada.'] }
  ]
});
})();
