/* Central de Estudos — Direito Administrativo › Contratos administrativos. Conteúdo autoral; ids FIXOS. */
(() => {
const L = 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm';
centralAdd({
  id: 'adm-contratos', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Lei 14.133/2021, arts. 95 a 163, conferida no Planalto; características dos contratos em resumo nosso; casos e questões próprios',
  resumo: [
    { t: '📑 Características e cláusulas exorbitantes', ini: 'no contrato com o governo, os dois lados não têm a mesma força. A lei dá poderes extras à Administração.', h: `
      <p><b>O contrato administrativo é:</b> formal, de <b>adesão</b>, oneroso, <b>pessoal</b> (feito com quem venceu) e cheio de <b>cláusulas exorbitantes</b>.</p>
      <p><b>Cláusula exorbitante</b> é o poder que um contrato comum não teria. A Administração pode, <b>sozinha</b>:</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Poder</th><th>Limite</th></tr></thead><tbody>
      <tr><td><b>Alterar</b></td><td>Mantém o equilíbrio do contrato</td></tr>
      <tr><td><b>Extinguir</b></td><td>Só nos casos da lei</td></tr>
      <tr><td><b>Fiscalizar</b></td><td>Não reduz a culpa da empresa</td></tr>
      <tr><td><b>Punir</b></td><td>Com motivo e defesa</td></tr>
      <tr><td><b>Ocupar</b> bens por um tempo</td><td>Risco a serviço essencial ou para apurar faltas</td></tr></tbody></table></div>
      <p><b>Atenção:</b> a parte <b>do dinheiro</b> (cláusulas econômico-financeiras) <b>não muda</b> sem a empresa concordar.</p>` },
    { t: '🖊️ Forma, garantia e duração', ini: 'a regra é ter contrato escrito. Ele tem prazo e pode ter garantia.', h: `
      <p><b>Contrato verbal:</b> é <b>nulo</b>. A exceção são as pequenas compras e os serviços de <b>pronto pagamento</b>, até um valor atualizado todo ano.</p>
      <p><b>O termo de contrato pode ser trocado</b> por um papel mais simples, como a <b>nota de empenho</b>:</p>
      <ul><li>na dispensa de licitação <b>por valor</b>;</li><li>na compra com <b>entrega imediata e total</b>, sem obrigação futura.</li></ul>
      <p><b>Garantia:</b> a Administração decide <b>se exige</b>. A empresa escolhe <b>qual</b> usar. Em regra, vai até <b>5%</b> do valor. Pode chegar a <b>10%</b>, com justificativa.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Contrato</th><th>Duração</th></tr></thead><tbody>
      <tr><td>Serviço ou fornecimento <b>contínuo</b></td><td>Até <b>5 anos</b>; com prorrogação, até <b>10</b></td></tr>
      <tr><td>Serviço público em <b>monopólio</b></td><td>Pode ser <b>indeter&shy;minado</b></td></tr>
      <tr><td><b>Escopo</b> (entregar uma obra)</td><td>Prorroga <b>sozinho</b> até concluir</td></tr></tbody></table></div>` },
    { t: '⚖️ Alteração e equilíbrio', ini: 'o contrato pode mudar no caminho. Mas a mudança tem limite.', h: `
      <p><b>Mudança só da Administração</b> (unilateral): para <b>adequar o projeto</b> ou mudar a <b>quantidade</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Aumentar</th><th>Diminuir</th></tr></thead><tbody>
      <tr><td><b>Obras, serviços e compras</b></td><td>Até <b>25%</b></td><td>Até <b>25%</b></td></tr>
      <tr><td><b>Reforma</b> de edifício ou equipamento</td><td>Até <b>50%</b></td><td>Até <b>25%</b></td></tr></tbody></table></div>
      <p>O percentual é sobre o <b>valor inicial atualizado</b>. A mudança não pode <b>trocar o objeto</b> do contrato por outro.</p>
      <p><b>Mudança por acordo:</b> trocar a <b>garantia</b>, o regime de execução, a forma de pagamento ou <b>recuperar o equilíbrio</b>.</p>
      <p><b>Recuperar o equilíbrio:</b> vale para fato <b>imprevisível</b>, força maior ou <b>fato do príncipe</b> (ato geral do governo, como criar um imposto que encarece o contrato).</p>
      <p><b>Reajuste:</b> é a correção pelo <b>índice já previsto</b>. Não altera o contrato: basta uma <b>apostila</b>, que é uma anotação simples.</p>` },
    { t: '🔚 Extinção', ini: 'o contrato pode acabar antes da hora. Isso exige motivo e chance de defesa.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Forma</th><th>Como</th></tr></thead><tbody>
      <tr><td><b>Unilateral</b></td><td>A Administração decide, por <b>escrito</b></td></tr>
      <tr><td><b>Consensual</b></td><td><b>Acordo</b>, conciliação ou mediação</td></tr>
      <tr><td><b>Por terceiro</b></td><td><b>Juiz</b> ou árbitro</td></tr></tbody></table></div>
      <p><b>A Administração não pode</b> extinguir sozinha quando a culpa for <b>dela mesma</b>.</p>
      <p><b>A empresa tem direito à extinção,</b> por exemplo:</p>
      <ul><li>suspensão por mais de <b>3 meses</b>, por ordem escrita;</li><li>várias suspensões que somem <b>90 dias úteis</b>;</li><li>atraso no pagamento por mais de <b>2 meses</b>;</li><li>corte <b>acima do limite</b> de 25%.</li></ul>
      <p><b>Nos três primeiros casos,</b> ela pode preferir <b>parar o serviço</b> até tudo se normalizar. Isso não vale em calamidade, guerra ou se ela tiver causado o problema.</p>
      <p><b>Culpa só da Administração:</b> a empresa recebe os prejuízos provados, a <b>garantia</b> de volta, o que já executou e o custo da <b>desmobilização</b>.</p>` },
    { t: '🚨 Sanções e responsabilidade', ini: 'quem descumpre o contrato pode ser punido. As penas vão da mais leve à mais grave.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Sanção</th><th>Alcance</th><th>Tempo</th></tr></thead><tbody>
      <tr><td><b>Adver&shy;tência</b></td><td>Só inexecução <b>parcial</b> leve</td><td>—</td></tr>
      <tr><td><b>Multa</b></td><td>Qualquer infração</td><td><b>0,5% a 30%</b></td></tr>
      <tr><td><b>Impe&shy;dimento</b></td><td>O <b>ente</b> que puniu</td><td>Até <b>3 anos</b></td></tr>
      <tr><td><b>Inido&shy;neidade</b></td><td><b>Todos</b> os entes</td><td><b>3 a 6</b> anos</td></tr></tbody></table></div>
      <p>A <b>multa</b> pode ser somada a qualquer outra.</p>
      <p><b>Danos:</b> a empresa responde pelo que causar. A <b>fiscalização</b> do governo não reduz essa responsabilidade.</p>
      <p><b>Dívidas da empresa</b> (trabalhistas, fiscais e comerciais) <b>não passam</b> para o governo.</p>
      <p><b>Exceção:</b> serviço contínuo com <b>dedicação exclusiva de mão de obra</b>, se provada <b>falha na fiscalização</b>:</p>
      <ul><li>dívida <b>previdenciária:</b> responsabilidade <b>solidária</b> (cobra de qualquer um);</li><li>dívida <b>trabalhista:</b> <b>subsidiária</b> (cobra da empresa primeiro).</li></ul>` }
  ],
  bizus: ['Muda o serviço sozinha; o dinheiro, só com acordo.', 'A Administração exige garantia; a empresa escolhe qual.', '25 para mais ou menos; reforma soma até 50.', 'Três meses parado, dois sem pagar: cabe extinguir.', 'Previdenciária: solidária. Trabalhista: subsidiária.'],
  jogos: [
    { id: 'yz-j1', tipo: 'liga', t: 'A Administração pode sozinha?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Reduzir a margem de lucro da empresa', r: 1, e: 'A parte do dinheiro exige acordo.' }, { q: 'Adequar o projeto da obra', r: 0, e: 'É alteração unilateral.' }] },
    { id: 'yz-j2', tipo: 'liga', t: 'Quem decide?', op: ['Administração', 'Empresa'], itens: [
      { q: 'O tipo de garantia', r: 1, e: 'Ela escolhe a modalidade.' }, { q: 'Exigir ou não a garantia', r: 0, e: 'Precisa constar do edital.' }] },
    { id: 'yz-j3', tipo: 'liga', t: 'Qual o limite de aumento?', op: ['25%', '50%'], itens: [
      { q: 'Reforma de um edifício', r: 1, e: 'É a exceção.' }, { q: 'Compra de cadeiras', r: 0, e: 'É a regra.' }] },
    { id: 'yz-j4', tipo: 'liga', t: 'Qual forma de extinção?', op: ['Unilateral', 'Consensual', 'Por terceiro'], itens: [
      { q: 'Sentença do juiz', r: 2, e: 'Um terceiro decide.' }, { q: 'Ato escrito da Administração', r: 0, e: 'Ela decide sozinha.' }, { q: 'Mediação entre as partes', r: 1, e: 'É um acordo.' }] },
    { id: 'yz-j5', tipo: 'liga', t: 'Impedimento ou inidoneidade?', op: ['Impedimento', 'Inidoneidade'], itens: [
      { q: 'Vale em todo o país', r: 1, e: 'Alcança todos os entes.' }, { q: 'Vale só no ente que puniu', r: 0, e: 'Dura até três anos.' }] }
  ],
  fonte: {
    l104: { r: 'Lei 14.133/2021, art. 104', u: L, t: 'Artigo 104. O regime jurídico dos contratos instituído por esta Lei confere à Administração, em relação a eles, as prerrogativas de: I - <b>modificá-los</b>, unilateralmente […]; II - <b>extingui-los</b>, unilateralmente, nos casos especificados nesta Lei; III - <b>fiscalizar</b> sua execução; IV - aplicar <b>sanções</b> […]; V - <b>ocupar provisoriamente</b> bens móveis e imóveis […]. § 1º As cláusulas <b>econômico-financeiras</b> e monetárias dos contratos <b>não poderão ser alteradas sem prévia concordância</b> do contratado.' },
    l95: { r: 'Lei 14.133/2021, art. 95', u: L, t: 'Artigo 95. O instrumento de contrato é <b>obrigatório</b>, salvo nas seguintes hipóteses, em que a Administração poderá substituí-lo por outro instrumento hábil, como carta-contrato, <b>nota de empenho</b> de despesa […]: I - dispensa de licitação em razão de <b>valor</b>; II - compras com <b>entrega imediata e integral</b> dos bens adquiridos e dos quais não resultem obrigações futuras […]. § 2º É <b>nulo</b> e de nenhum efeito o contrato <b>verbal</b> com a Administração, salvo o de pequenas compras ou o de prestação de serviços de pronto pagamento […]' },
    l96: { r: 'Lei 14.133/2021, arts. 96 e 98', u: L, t: 'Artigo 96. A critério da autoridade competente, em cada caso, poderá ser exigida, mediante <b>previsão no edital</b>, prestação de garantia […]. § 1º Caberá ao <b>contratado optar</b> por uma das seguintes modalidades de garantia: […] Artigo 98. Nas contratações de obras, serviços e fornecimentos, a garantia poderá ser de até <b>5%</b> (cinco por cento) do valor inicial do contrato, autorizada a majoração desse percentual para até <b>10%</b> (dez por cento), desde que justificada […]' },
    l106: { r: 'Lei 14.133/2021, arts. 106, 107, 109 e 111', u: L, t: 'Artigo 106. A Administração poderá celebrar contratos com prazo de até <b>5 (cinco) anos</b> nas hipóteses de serviços e fornecimentos contínuos […]. Artigo 107. Os contratos de serviços e fornecimentos contínuos poderão ser prorrogados sucessivamente, respeitada a vigência <b>máxima decenal</b> […]. Artigo 109. A Administração poderá estabelecer a vigência por <b>prazo indeterminado</b> nos contratos em que seja usuária de serviço público oferecido em regime de <b>monopólio</b> […]. Artigo 111. Na contratação que previr a conclusão de <b>escopo predefinido</b>, o prazo de vigência será <b>automaticamente prorrogado</b> quando seu objeto não for concluído no período firmado no contrato.' },
    l124: { r: 'Lei 14.133/2021, arts. 124 a 126', u: L, t: 'Artigo 124. […] II - por acordo entre as partes: […] d) para restabelecer o <b>equilíbrio econômico-financeiro</b> inicial do contrato em caso de força maior, caso fortuito ou <b>fato do príncipe</b> ou em decorrência de fatos imprevisíveis […]. Artigo 125. Nas alterações unilaterais […], o contratado será obrigado a aceitar, nas mesmas condições contratuais, acréscimos ou supressões de até <b>25%</b> (vinte e cinco por cento) do valor inicial atualizado do contrato que se fizerem nas obras, nos serviços ou nas compras, e, no caso de <b>reforma</b> de edifício ou de equipamento, o limite para os <b>acréscimos</b> será de <b>50%</b> (cinquenta por cento). Artigo 126. As alterações unilaterais […] não poderão <b>transfigurar o objeto</b> da contratação.' },
    l136: { r: 'Lei 14.133/2021, art. 136', u: L, t: 'Artigo 136. Registros que não caracterizam alteração do contrato podem ser realizados por <b>simples apostila</b>, dispensada a celebração de termo aditivo, como nas seguintes situações: I - variação do valor contratual para fazer face ao <b>reajuste</b> ou à repactuação de preços previstos no próprio contrato; […]' },
    l137: { r: 'Lei 14.133/2021, art. 137, § 2º', u: L, t: '§ 2º O contratado terá <b>direito à extinção</b> do contrato nas seguintes hipóteses: I - supressão […] além do limite permitido no artigo 125 desta Lei; II - suspensão de execução do contrato, por ordem escrita da Administração, por prazo superior a <b>3 (três) meses</b>; III - repetidas suspensões que totalizem <b>90 (noventa) dias úteis</b> […]; IV - atraso superior a <b>2 (dois) meses</b>, contado da emissão da nota fiscal, dos pagamentos […]' },
    l138: { r: 'Lei 14.133/2021, art. 138', u: L, t: 'Artigo 138. A extinção do contrato poderá ser: I - determinada por <b>ato unilateral</b> e escrito da Administração, <b>exceto no caso de descumprimento decorrente de sua própria conduta</b>; II - <b>consensual</b> […]; III - determinada por <b>decisão arbitral</b> […] ou por decisão <b>judicial</b>. […] § 2º Quando a extinção decorrer de <b>culpa exclusiva da Administração</b>, o contratado será ressarcido pelos prejuízos regularmente comprovados que houver sofrido e terá direito a: I - devolução da garantia; II - pagamentos devidos pela execução do contrato até a data de extinção; III - pagamento do custo da desmobilização.' },
    l156: { r: 'Lei 14.133/2021, art. 156, §§ 3º, 4º, 5º e 7º', u: L, t: '§ 3º A sanção prevista no inciso II [multa] […] não poderá ser inferior a <b>0,5%</b> nem superior a <b>30%</b> do valor do contrato […]. § 4º A sanção prevista no inciso III [impedimento] […] impedirá o responsável de licitar ou contratar no âmbito da Administração Pública direta e indireta <b>do ente federativo que tiver aplicado a sanção</b>, pelo prazo máximo de <b>3 (três) anos</b>. § 5º A sanção prevista no inciso IV [inidoneidade] […] impedirá o responsável de licitar ou contratar no âmbito da Administração Pública direta e indireta de <b>todos os entes</b> federativos, pelo prazo mínimo de <b>3 (três) anos</b> e máximo de <b>6 (seis) anos</b>.' },
    l121: { r: 'Lei 14.133/2021, arts. 120 e 121, § 2º', u: L, t: 'Artigo 120. O contratado será responsável pelos danos causados diretamente à Administração ou a terceiros em razão da execução do contrato, e <b>não excluirá nem reduzirá</b> essa responsabilidade a fiscalização […]. § 2º Exclusivamente nas contratações de serviços contínuos com regime de <b>dedicação exclusiva de mão de obra</b>, a Administração responderá <b>solidariamente</b> pelos encargos <b>previdenciários</b> e <b>subsidiariamente</b> pelos encargos <b>trabalhistas</b> se comprovada <b>falha na fiscalização</b> do cumprimento das obrigações do contratado.' }
  },
  lei: [['l104'], ['l95', 'l96', 'l106'], ['l124', 'l136'], ['l137', 'l138'], ['l156', 'l121']],
  subs: [['exo', 'Cláusulas exorbitantes'], ['for', 'Forma, garantia e duração'], ['alt', 'Alteração e equilíbrio'], ['ext', 'Extinção'], ['san', 'Sanções e responsabilidade']],
  tec: [],
  cards: [
    { id: 'yz-c1', f: 'O que é cláusula exorbitante?', v: '<b>Poder extra</b> da Administração<br>Alterar, extinguir, fiscalizar, punir e ocupar' },
    { id: 'yz-c2', f: 'Cláusula econômico-financeira muda sem acordo?', v: '<b>Não</b>' },
    { id: 'yz-c3', f: 'Contrato verbal vale?', v: 'Em regra, é <b>nulo</b><br>Salvo pequena compra de pronto pagamento' },
    { id: 'yz-c4', f: 'Garantia: quem exige e quem escolhe?', v: '• Exige: <b>Administração</b><br>• Escolhe o tipo: <b>empresa</b>' },
    { id: 'yz-c5', f: 'Serviço contínuo: qual a duração?', v: 'Até <b>5 anos</b><br>Com prorrogação, até <b>10</b>' },
    { id: 'yz-c6', f: 'Contrato de escopo venceu sem concluir?', v: 'Prorroga <b>automaticamente</b>' },
    { id: 'yz-c7', f: 'Limites da alteração unilateral?', v: '• Regra: <b>25%</b> para mais ou menos<br>• Reforma: aumento até <b>50%</b>' },
    { id: 'yz-c8', f: 'O que é fato do príncipe?', v: 'Ato <b>geral</b> do governo que <b>encarece</b> o contrato' },
    { id: 'yz-c9', f: 'Reajuste exige termo aditivo?', v: '<b>Não</b><br>Basta <b>apostila</b>' },
    { id: 'yz-c10', f: 'Quando a empresa pode pedir a extinção?', v: '• Suspensão: mais de <b>3 meses</b><br>• Sem pagamento: mais de <b>2 meses</b>' },
    { id: 'yz-c11', f: 'A Administração extingue por culpa própria?', v: 'Sozinha, <b>não</b><br>E a empresa deve ser <b>ressarcida</b>' },
    { id: 'yz-c12', f: 'Impedimento × inidoneidade?', v: '• Impedimento: <b>um</b> ente, até 3 anos<br>• Inidoneidade: <b>todos</b>, de 3 a 6 anos' },
    { id: 'yz-c13', f: 'Multa: valor e acúmulo?', v: 'De <b>0,5% a 30%</b><br>Pode somar com outra sanção' },
    { id: 'yz-c14', f: 'Terceirização: por que dívidas o governo responde?', v: 'Se falhou na <b>fiscalização</b>:<br>• Previdência: <b>solidária</b><br>• Trabalho: <b>subsidiária</b>' }
  ],
  questoes: [
    { id: 'yz-ce01', b: 'Cebraspe', tipo: 'CE', s: 'exo', d: 2, k: 'yz-c1', l: ['l104'], q: 'A fiscalização da execução e a aplicação de sanções são prerrogativas da Administração nos contratos administrativos.', gab: 'C', com: 'São exemplos de cláusulas <b>exorbitantes</b>.' },
    { id: 'yz-ce02', b: 'Cebraspe', tipo: 'CE', s: 'exo', d: 3, k: 'yz-c2', l: ['l104'], pg: 'r', q: 'As cláusulas econômico-financeiras dos contratos administrativos podem ser alteradas unilateralmente pela Administração.', gab: 'E', x: ['podem ser alteradas unilateralmente pela Administração', 'só podem ser alteradas com a concordância do contratado'], com: '<b>O correto seria:</b> o poder de alterar sozinha não alcança a parte do <b>dinheiro</b>.' },
    { id: 'yz-ce03', b: 'Cebraspe', tipo: 'CE', s: 'for', d: 2, k: 'yz-c3', l: ['l95'], q: 'Em regra, é nulo o contrato verbal com a Administração.', gab: 'C', com: 'A exceção são as pequenas compras e os serviços de <b>pronto pagamento</b>.' },
    { id: 'yz-ce04', b: 'Cebraspe', tipo: 'CE', s: 'for', d: 3, k: 'yz-c4', l: ['l96'], pg: 'i', q: 'Exigida a garantia, cabe à Administração escolher a sua modalidade.', gab: 'E', x: ['à Administração', 'ao contratado'], com: '<b>O correto seria:</b> a Administração decide apenas <b>se vai exigir</b>.' },
    { id: 'yz-ce05', b: 'Cebraspe', tipo: 'CE', s: 'alt', d: 3, k: 'yz-c7', l: ['l124'], pg: 't', q: 'Na reforma de edifício, o contratado é obrigado a aceitar supressões de até 50% do valor inicial atualizado.', gab: 'E', x: ['50%', '25%'], com: '<b>O correto seria:</b> os 50% valem só para os <b>acréscimos</b>.' },
    { id: 'yz-ce06', b: 'Cebraspe', tipo: 'CE', s: 'alt', d: 3, k: 'yz-c9', l: ['l136'], q: 'O reajuste previsto no próprio contrato pode ser registrado por simples apostila, sem termo aditivo.', gab: 'C', com: 'Ele <b>não altera</b> o contrato: só aplica o que já estava combinado.' },
    { id: 'yz-ce07', b: 'Cebraspe', tipo: 'CE', s: 'ext', d: 3, k: 'yz-c11', l: ['l138'], pg: 'r', q: 'A Administração pode extinguir o contrato por ato unilateral quando o descumprimento decorre da sua própria conduta.', gab: 'E', x: ['pode', 'não pode'], com: '<b>O correto seria:</b> nesse caso, a extinção virá por <b>acordo</b>, árbitro ou juiz.' },
    { id: 'yz-ce08', b: 'Cebraspe', tipo: 'CE', s: 'san', d: 3, k: 'yz-c12', l: ['l156'], pg: 'x', q: 'O impedimento de licitar e contratar vale em todos os entes federativos.', gab: 'E', x: ['em todos os entes federativos', 'apenas no ente federativo que aplicou a sanção'], com: '<b>O correto seria:</b> a que vale em todos é a <b>declaração de inidoneidade</b>.' },
    { id: 'yz-ce09', b: 'Cebraspe', tipo: 'CE', s: 'san', d: 2, k: 'yz-c13', l: ['l156'], q: 'A multa pode ser aplicada junto com outra sanção administrativa prevista na Lei 14.133/2021.', gab: 'C', com: 'Ela é a única que se <b>soma</b> às demais.' },
    { id: 'yz-fgv01', b: 'FGV', tipo: 'ME', s: 'alt', d: 3, k: 'yz-c7', l: ['l124'], pg: 'c-ccc', q: 'Um contrato de compra de computadores tem valor inicial atualizado de 400 mil reais. O maior acréscimo que a Administração pode impor sozinha é de:',
      alt: ['40 mil reais;', '100 mil reais;', '120 mil reais;', '200 mil reais;', '400 mil reais.'], gab: 1, com: '25% de 400 mil = <b>100 mil reais</b>.', ex: ['São só 10%.', '', 'São 30%, acima do limite.', 'São 50%, o que vale só para reforma.', 'Dobraria o contrato.'] },
    { id: 'yz-fgv02', b: 'FGV', tipo: 'ME', s: 'ext', d: 3, k: 'yz-c10', l: ['l137'], pg: 'c-ccc', q: 'Uma empresa presta serviço a um estado e está sem receber há três meses, contados da emissão da nota fiscal. Não há calamidade, e ela não causou o atraso. A empresa:',
      alt: ['deve continuar o serviço até o fim do contrato;', 'tem direito à extinção do contrato ou pode suspender o serviço até a normalização;', 'só pode parar depois de um ano de atraso;', 'perde o direito de receber, se parar;', 'pode aumentar o preço por conta própria.'], gab: 1, com: 'O atraso passou de <b>2 meses</b>.', ex: ['A lei permite parar depois de dois meses.', '', 'O prazo da lei é menor.', 'A suspensão é um direito nesse caso.', 'O preço só muda pelas regras do contrato e da lei.'] },
    { id: 'yz-fgv03', b: 'FGV', tipo: 'ME', s: 'alt', d: 3, k: 'yz-c8', l: ['l124'], pg: 'cccc-', q: 'Depois da assinatura de um contrato, a criação de um imposto encareceu muito o serviço para todos. A empresa pediu a revisão do valor. O fundamento é:',
      alt: ['o reajuste anual por índice;', 'a cláusula de garantia;', 'a encampação;', 'a inidoneidade da empresa;', 'o fato do príncipe.'], gab: 4, com: 'Foi um ato <b>geral</b> do governo.', ex: ['Ele cobre a inflação já prevista.', 'Ela cobre o descumprimento.', 'Ela é a retomada de um serviço concedido.', 'Ela é uma sanção.', ''] },
    { id: 'yz-fgv04', b: 'FGV', tipo: 'ME', s: 'san', d: 3, k: 'yz-c14', l: ['l121'], pg: 'cc-cc', q: 'Um órgão contratou serviço contínuo de limpeza, com dedicação exclusiva de mão de obra. A empresa não pagou os salários, e ficou provada a falha do órgão em fiscalizar. Pelos salários, o órgão responde:',
      alt: ['de forma solidária;', 'em nenhuma hipótese;', 'de forma subsidiária;', 'só se houver previsão no edital;', 'sozinho, no lugar da empresa.'], gab: 2, com: 'O trabalhador cobra <b>primeiro da empresa</b>.', ex: ['Essa é a regra dos encargos previdenciários.', 'A falha na fiscalização gera responsabilidade.', '', 'A regra vem da lei.', 'A empresa continua responsável.'] },
    { id: 'yz-fgv05', b: 'FGV', tipo: 'ME', s: 'for', d: 3, k: 'yz-c6', l: ['l106'], pg: '-cccc', q: 'Uma empresa foi contratada para construir uma escola em 12 meses. O prazo acabou, mas a obra ainda não. Segundo a Lei 14.133/2021, a vigência do contrato:',
      alt: ['é prorrogada automaticamente;', 'acaba, e é preciso nova licitação;', 'só é prorrogada por decisão judicial;', 'passa a ser por prazo indeterminado;', 'só é prorrogada se a culpa for do governo.'], gab: 0, com: 'É um contrato por <b>escopo</b>.', ex: ['', 'A lei evita essa solução.', 'A lei não exige isso.', 'Isso vale para o serviço em monopólio.', 'A culpa muda as sanções, e não essa regra.'] },
    { id: 'yz-fgv06', b: 'FGV', tipo: 'ME', s: 'san', d: 3, k: 'yz-c12', l: ['l156'], pg: 'ccc-c', q: 'Uma empresa apresentou documento falso em uma licitação de um município e foi declarada inidônea. Durante a punição, ela:',
      alt: ['pode contratar com os outros municípios;', 'pode contratar só com a União;', 'fica proibida para sempre;', 'não pode licitar nem contratar com nenhum ente da Federação;', 'pode contratar, se der garantia maior.'], gab: 3, com: 'O alcance é <b>nacional</b>, por 3 a 6 anos.', ex: ['A sanção vale em todos os entes.', 'A sanção vale em todos os entes.', 'O prazo máximo é de seis anos.', '', 'A garantia não afasta a sanção.'] },
    { id: 'yz-fgv07', b: 'FGV', tipo: 'ME', s: 'exo', d: 3, k: 'yz-c1', l: ['l104'], pg: 'c-ccc', q: 'Uma empresa abandonou o serviço de ambulâncias de um hospital público, com risco para os pacientes. Para manter o atendimento, a Administração pode:',
      alt: ['tomar os bens de forma definitiva, sem pagar;', 'ocupar provisoriamente os bens e usar o pessoal ligados ao contrato;', 'aguardar a decisão do juiz;', 'reduzir o preço do contrato sozinha;', 'prender os sócios da empresa.'], gab: 1, com: 'O risco atinge um serviço <b>essencial</b>.', ex: ['A ocupação é provisória.', '', 'A lei autoriza a ação direta.', 'A parte do dinheiro exige acordo.', 'A Administração não tem esse poder.'] },
    { id: 'yz-fcc01', b: 'FCC', tipo: 'ME', s: 'for', d: 2, k: 'yz-c5', l: ['l106'], pg: 'cc-cc', q: 'Os contratos de serviços contínuos, somadas as prorrogações, podem durar até',
      alt: ['2 anos.', '5 anos.', '10 anos.', '20 anos.', '30 anos.'], gab: 2, com: 'O primeiro prazo pode ser de até <b>5 anos</b>.', ex: ['O limite é maior.', 'Esse é o limite inicial, sem as prorrogações.', '', 'O limite é menor.', 'O limite é menor.'] },
    { id: 'yz-fcc02', b: 'FCC', tipo: 'ME', s: 'exo', d: 2, k: 'yz-c2', l: ['l104'], pg: 'cccc-', q: 'Quando a Administração altera o contrato sozinha, as cláusulas econômico-financeiras devem ser',
      alt: ['mantidas sempre iguais.', 'cobradas em dobro.', 'anuladas.', 'decididas só pela empresa.', 'revistas, para manter o equilíbrio do contrato.'], gab: 4, com: 'A empresa não pode ser <b>prejudicada</b>.', ex: ['A mudança do serviço pode mudar o custo.', 'A lei não prevê isso.', 'O contrato continua.', 'É preciso acordo.', ''] },
    { id: 'yz-fcc03', b: 'FCC', tipo: 'ME', s: 'san', d: 2, k: 'yz-c13', l: ['l156'], pg: 'ccc-c', q: 'A multa prevista na Lei 14.133/2021 não pode ser superior a',
      alt: ['5% do valor do contrato.', '10% do valor do contrato.', '20% do valor do contrato.', '30% do valor do contrato.', '50% do valor do contrato.'], gab: 3, com: 'O mínimo é de <b>0,5%</b>.', ex: ['O limite é maior.', 'O limite é maior.', 'O limite é maior.', '', 'O limite é menor.'] },
    { id: 'yz-fcc04', b: 'FCC', tipo: 'ME', s: 'alt', d: 2, k: 'yz-c8', l: ['l124'], pg: 'cc-cc', q: 'Depende de acordo entre as partes a alteração do contrato para',
      alt: ['aumentar a quantidade em 10%.', 'adequar o projeto aos seus objetivos.', 'substituir a garantia de execução.', 'diminuir a quantidade em 20%.', 'mudar as especificações, por motivo técnico.'], gab: 2, com: 'A Administração não muda isso <b>sozinha</b>.', ex: ['Pode ser unilateral.', 'Pode ser unilateral.', '', 'Pode ser unilateral.', 'Pode ser unilateral.'] },
    { id: 'yz-fcc05', b: 'FCC', tipo: 'ME', s: 'ext', d: 2, k: 'yz-c10', l: ['l137'], pg: 'cc-cc', q: 'O contratado tem direito à extinção do contrato quando a Administração, por ordem escrita, suspender a execução por prazo superior a',
      alt: ['1 mês.', '2 meses.', '3 meses.', '4 meses.', '6 meses.'], gab: 2, com: 'Ele também pode <b>parar</b> até a normalização.', ex: ['O prazo é maior.', 'Esse é o prazo do atraso de pagamento.', '', 'O prazo é menor.', 'O prazo é menor.'] },
    { id: 'yz-fcc06', b: 'FCC', tipo: 'ME', s: 'ext', d: 3, k: 'yz-c11', l: ['l138'], pg: '-cccc', q: 'Se o contrato for extinto por culpa exclusiva da Administração, o contratado terá direito, entre outros itens, a',
      alt: ['receber de volta a garantia e o custo da desmobilização.', 'receber o valor total do contrato em dobro.', 'ser contratado de novo, sem licitação.', 'receber só a garantia.', 'manter o serviço até o fim do prazo.'], gab: 0, com: 'Ele recebe também pelo que <b>já executou</b>.', ex: ['', 'A lei não prevê isso.', 'A lei não prevê isso.', 'Há outros valores a pagar.', 'O contrato acabou.'] },
    { id: 'yz-fcc07', b: 'FCC', tipo: 'ME', s: 'for', d: 3, k: 'yz-c3', l: ['l95'], pg: 'ccc-c', q: 'O termo de contrato pode ser substituído por nota de empenho na',
      alt: ['obra de grande valor.', 'concessão de serviço público.', 'prestação de serviço por cinco anos.', 'compra com entrega imediata e integral, sem obrigação futura.', 'compra com assistência técnica por dois anos.'], gab: 3, com: 'Não ficam <b>obrigações futuras</b>.', ex: ['Ela exige o termo de contrato.', 'Ela exige contrato.', 'Há obrigações futuras.', '', 'Há obrigação futura.'] },
    { id: 'yz-fcc08', b: 'FCC', tipo: 'ME', s: 'san', d: 1, k: 'yz-c14', l: ['l121'], pg: 'c-ccc', q: 'A fiscalização do contrato pela Administração',
      alt: ['afasta a responsabilidade da empresa.', 'não reduz a responsabilidade da empresa pelos danos.', 'divide os danos ao meio.', 'é proibida depois da assinatura.', 'depende da autorização da empresa.'], gab: 1, com: 'A empresa responde pelos <b>danos</b> que causar.', ex: ['A lei diz o contrário.', '', 'A lei não prevê isso.', 'Ela é um poder da Administração.', 'Ela é um poder da Administração.'] }
  ]
});
})();
