/* Central de Estudos — Raciocínio Lógico › Proposições e conectivos. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'rl-proposicoes', revisado: '2026-12-26',
  fontes: 'Leis consagradas da lógica proposicional; frases e exemplos próprios, com resultados conferidos por tabela-verdade',
  resumo: [
    { t: '💬 O que é proposição', ini: 'é uma frase que você pode responder com “verdade” ou “mentira”. Pergunta, ordem e desabafo não entram, porque não afirmam nada.', h: `
      <p>Proposição é a <b>frase declarativa</b> que pode ser classificada em <b>verdadeira ou falsa</b>, nunca nas duas ao mesmo tempo.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Frase</th><th>É proposição?</th></tr></thead><tbody>
      <tr><td>“Dois mais dois são cinco.”</td><td><b>Sim</b>: é falsa</td></tr>
      <tr><td>“Que horas são?”</td><td>Não: pergunta</td></tr>
      <tr><td>“Feche a porta.”</td><td>Não: ordem</td></tr>
      <tr><td>“Que dia lindo!”</td><td>Não: exclamação</td></tr>
      <tr><td>“x + 1 = 5”</td><td>Não: <b>sentença aberta</b></td></tr></tbody></table></div>
      <p>Na sentença aberta, a resposta depende do valor de x.</p>` },
    { t: '🔗 Conectivos e símbolos', ini: 'conectivos são as palavras que juntam duas afirmações: “e”, “ou”, “se… então”. Cada uma tem um símbolo.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Nome</th><th>Lê-se</th><th>Símbolo</th></tr></thead><tbody>
      <tr><td>Negação</td><td>não p</td><td><b>¬p</b> ou ~p</td></tr>
      <tr><td>Conjunção</td><td>p <b>e</b> q</td><td>p <b>∧</b> q</td></tr>
      <tr><td>Disjunção</td><td>p <b>ou</b> q</td><td>p <b>∨</b> q</td></tr>
      <tr><td>Exclusiva</td><td><b>ou</b> p, <b>ou</b> q</td><td>p <b>⊻</b> q</td></tr>
      <tr><td>Condicional</td><td><b>se</b> p, <b>então</b> q</td><td>p <b>→</b> q</td></tr>
      <tr><td>Bicondicional</td><td>p <b>se e somente se</b> q</td><td>p <b>↔</b> q</td></tr></tbody></table></div>
      <p><b>“Mas”, “porém” e “embora”</b> valem como <b>“e”</b> na lógica.</p>` },
    { t: '✅ Quando cada uma é verdadeira', ini: 'pense numa promessa: “se eu passar, faço festa”. Ela só é quebrada quando passo e não faço a festa. Em todos os outros casos, ninguém pode reclamar.', h: `
      <ul><li><b>E:</b> verdadeira só quando as <b>duas</b> são verdadeiras.</li>
      <li><b>Ou:</b> falsa só quando as <b>duas</b> são falsas.</li>
      <li><b>Ou… ou:</b> verdadeira quando os valores são <b>diferentes</b>.</li>
      <li><b>Se… então:</b> falsa só em <b>V → F</b>.</li>
      <li><b>Se e somente se:</b> verdadeira quando os valores são <b>iguais</b>.</li></ul>
      <p><b>Exemplo:</b> com p falsa, “se p, então q” já é verdadeira, seja qual for q.</p>` },
    { t: '➡️ Suficiente e necessária', ini: '“se é gato, então é animal”. Ser gato já basta para ser animal. E, para ser gato, é preciso ser animal.', h: `
      <p>Em <b>“Se p, então q”</b>:</p>
      <ul><li><b>p</b> é condição <b>suficiente</b> para q.</li><li><b>q</b> é condição <b>necessária</b> para p.</li></ul>
      <p><b>Exemplo:</b> “Se é auditor, então é concursado.” Ser auditor é suficiente; ser concursado é necessário.</p>
      <p>Outros jeitos de escrever “se p, então q”: “<b>p somente se q</b>”, “<b>q, se p</b>” e “<b>quando p, q</b>”.</p>` },
    { t: '🧮 Linhas da tabela e tautologia', ini: 'a tabela-verdade lista todas as combinações de verdadeiro e falso. A cada proposição nova, o número de linhas dobra.', h: `
      <p>Número de linhas: <b>2<sup>n</sup></b>, em que n é a quantidade de proposições simples <b>diferentes</b>. Repetidas contam <b>uma vez</b>, e a negação não conta como nova.</p>
      <p><b>Exemplo:</b> (P ∧ Q) → ¬P tem só P e Q: 2² = <b>4 linhas</b>.</p>
      <ul><li><b>Tautologia:</b> sempre <b>verdadeira</b>. Ex.: P ∨ ¬P.</li>
      <li><b>Contradição:</b> sempre <b>falsa</b>. Ex.: P ∧ ¬P.</li>
      <li><b>Contingência:</b> às vezes verdadeira, às vezes falsa.</li></ul>` }
  ],
  bizus: ['Pergunta, ordem, exclamação e “x” solto não são proposição.', '“Mas” em lógica é “e”.', 'Só a promessa quebrada é falsa: V → F.', 'A seta sai do suficiente e chega ao necessário.', 'Conte as letras diferentes e faça 2 elevado a elas.'],
  jogos: [
    { id: 'pr-j1', tipo: 'separa', t: 'É proposição?', op: ['É', 'Não é'], itens: [
      { q: 'A Lua é um planeta.', r: 0, e: 'É falsa, mas é proposição.' }, { q: 'Entregue a prova!', r: 1, e: 'É uma ordem.' }, { q: 'x é maior que 2.', r: 1, e: 'Sentença aberta.' }, { q: 'O Brasil fica na América do Sul.', r: 0, e: 'Dá para dizer que é verdadeira.' }] },
    { id: 'pr-j2', tipo: 'liga', t: 'Qual é o conectivo?', op: ['∧', '∨', '→'], itens: [
      { q: 'Estudo, mas trabalho', r: 0, e: '“Mas” vale como “e”.' }, { q: 'Estudo ou trabalho', r: 1, e: 'Disjunção.' }, { q: 'Se estudo, então trabalho', r: 2, e: 'Condicional.' }] },
    { id: 'pr-j3', tipo: 'separa', t: 'Verdadeira ou falsa?', op: ['Verdadeira', 'Falsa'], itens: [
      { q: 'V e F', r: 1, e: 'O “e” precisa das duas.' }, { q: 'V ou F', r: 0, e: 'Para o “ou”, uma basta.' }, { q: 'Se V, então F', r: 1, e: 'É o único caso falso.' }, { q: 'Se F, então F', r: 0, e: 'Começou com F: é verdadeira.' }] },
    { id: 'pr-j4', tipo: 'separa', t: '“Se é gato, então é animal”', op: ['Suficiente', 'Necessária'], itens: [
      { q: 'Ser gato é condição… para ser animal', r: 0, e: 'Vem antes da seta.' }, { q: 'Ser animal é condição… para ser gato', r: 1, e: 'Vem depois da seta.' }] },
    { id: 'pr-j5', tipo: 'liga', t: 'Como se classifica?', op: ['Tautologia', 'Contradição', 'Contingência'], itens: [
      { q: 'P ou não P', r: 0, e: 'Sempre verdadeira.' }, { q: 'P e não P', r: 1, e: 'Sempre falsa.' }, { q: 'P e Q', r: 2, e: 'Depende dos valores.' }] }
  ],
  lei: [],
  subs: [['prop', 'O que é proposição'], ['con', 'Conectivos e condições'], ['tab', 'Tabela-verdade'], ['tau', 'Tautologia e contradição']],
  tec: [],
  cards: [
    { id: 'pr-c1', f: 'Que frases <b>não</b> são proposições?', v: 'Pergunta, ordem, exclamação e sentença aberta.' },
    { id: 'pr-c2', f: '“x + 1 = 5” é proposição?', v: '<b>Não</b>. É sentença aberta: depende de x.' },
    { id: 'pr-c3', f: '“Mas” e “porém” equivalem a qual conectivo?', v: 'Ao <b>“e”</b> (∧).' },
    { id: 'pr-c4', f: 'Quando “se p, então q” é <b>falsa</b>?', v: 'Só em <b>V → F</b>.' },
    { id: 'pr-c5', f: 'Quantas linhas tem a tabela-verdade?', v: '<b>2<sup>n</sup></b><br>(n = proposições simples diferentes)' },
    { id: 'pr-c6', f: 'Em “se p, então q”, quem é suficiente e quem é necessária?', v: '• p: <b>suficiente</b><br>• q: <b>necessária</b>' },
    { id: 'pr-c7', f: 'O que é tautologia?', v: 'Proposição <b>sempre verdadeira</b>.<br>Ex.: P ∨ ¬P' },
    { id: 'pr-c8', f: 'Contradição × contingência?', v: '• Contradição: <b>sempre falsa</b><br>• Contingência: <b>depende</b>' },
    { id: 'pr-c9', f: 'Quando “ou p, ou q” é verdadeira?', v: 'Quando os valores são <b>diferentes</b>.' }
  ],
  questoes: [
    { id: 'pr-ce01', b: 'Cebraspe', tipo: 'CE', s: 'prop', d: 1, k: 'pr-c1', pg: 'c', q: 'A frase “Entregue o relatório até sexta-feira” é uma proposição lógica.', gab: 'E', x: ['é uma proposição lógica', 'não é uma proposição lógica'], com: '<b>O correto seria:</b> a frase <b>não é proposição</b>. Ela dá uma ordem, e ordem não é verdadeira nem falsa.' },
    { id: 'pr-ce02', b: 'Cebraspe', tipo: 'CE', s: 'prop', d: 2, k: 'pr-c2', q: 'A sentença “x + 3 = 10” não é uma proposição, pois seu valor lógico depende do valor atribuído a x.', gab: 'C', com: 'É uma <b>sentença aberta</b>. Sem saber o valor de x, não dá para dizer se é verdadeira ou falsa.' },
    { id: 'pr-ce03', b: 'Cebraspe', tipo: 'CE', s: 'tab', d: 2, k: 'pr-c5', pg: 'k', q: 'A tabela-verdade da proposição (P ∧ Q) → (R ∨ ¬P) tem 16 linhas.', gab: 'E', x: ['16 linhas', '8 linhas'], com: '<b>O correto seria:</b> são três proposições simples diferentes (P, Q e R): 2³ = <b>8 linhas</b>. O P repetido e a sua negação não contam de novo.' },
    { id: 'pr-ce04', b: 'Cebraspe', tipo: 'CE', s: 'tab', d: 2, k: 'pr-c4', q: 'Se as proposições P e Q são falsas, então a proposição P → Q é verdadeira.', gab: 'C', com: 'A condicional só é falsa em <b>V → F</b>. Com F → F, ela é <b>verdadeira</b>.' },
    { id: 'pr-ce05', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 2, k: 'pr-c6', pg: 'i', q: 'Na proposição “Se o servidor é aposentado, então ele contribuiu”, ser aposentado é condição necessária para ter contribuído.', gab: 'E', x: ['condição necessária', 'condição suficiente'], com: '<b>O correto seria:</b> <b>condição suficiente</b>. O que vem depois do “se” é suficiente; o que vem depois do “então” é necessário.' },
    { id: 'pr-ce06', b: 'Cebraspe', tipo: 'CE', s: 'tau', d: 2, k: 'pr-c7', q: 'A proposição (P ∧ Q) → P é uma tautologia.', gab: 'C', com: 'Para ser falsa, P ∧ Q teria de ser verdadeira com P falsa, o que é impossível. Logo, é <b>sempre verdadeira</b>.' },
    { id: 'pr-ce07', b: 'Cebraspe', tipo: 'CE', s: 'tab', d: 3, k: 'pr-c4', q: 'Se a proposição P → Q é falsa, então a proposição ¬P ∨ ¬Q é verdadeira.', gab: 'C', com: 'Se P → Q é falsa, P é verdadeira e <b>Q é falsa</b>. Então ¬Q é verdadeira, e isso basta para o “ou”.' },
    { id: 'pr-ce08', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'pr-c3', pg: 'c', q: 'Sendo P a proposição “O fiscal autuou” e Q a proposição “O contribuinte pagou”, a frase “O fiscal não autuou, mas o contribuinte pagou” é representada por ¬P ∨ Q.', gab: 'E', x: ['¬P ∨ Q', '¬P ∧ Q'], com: '<b>O correto seria:</b> <b>¬P ∧ Q</b>. Na lógica, “mas” tem o mesmo valor de “e”.' },
    { id: 'pr-ce09', b: 'Cebraspe', tipo: 'CE', s: 'tau', d: 3, k: 'pr-c8', pg: 'c', q: 'A proposição (P ∨ Q) ∧ ¬P é uma contradição.', gab: 'E', x: ['contradição', 'contingência'], com: '<b>O correto seria:</b> <b>contingência</b>. Com P falsa e Q verdadeira, ela é verdadeira; com P verdadeira, é falsa. Logo, depende dos valores.' },
    { id: 'pr-fgv01', b: 'FGV', tipo: 'ME', s: 'prop', d: 2, k: 'pr-c1', pg: '-cccc', q: 'Assinale a opção que apresenta uma proposição lógica:',
      alt: ['O número 7 é par;', 'O auditor já chegou?', 'Feche a porta do arquivo;', 'Que prova difícil!', 'O número x é maior que 5.'], gab: 0, com: 'É uma frase declarativa que pode ser classificada: no caso, é <b>falsa</b>. Ser falsa não impede que seja proposição.', ex: ['', 'É uma pergunta.', 'É uma ordem.', 'É uma exclamação.', 'É uma sentença aberta: depende de x.'] },
    { id: 'pr-fgv02', b: 'FGV', tipo: 'ME', s: 'tab', d: 2, k: 'pr-c4', pg: 'ccc-c', q: 'Sabe-se que a sentença “Ana é auditora” é verdadeira e que a sentença “Bruno é contador” é falsa. É verdadeira a sentença:',
      alt: ['Se Ana é auditora, então Bruno é contador;', 'Ana é auditora e Bruno é contador;', 'Ana não é auditora ou Bruno é contador;', 'Se Bruno é contador, então Ana é auditora;', 'Ana é auditora se, e somente se, Bruno é contador.'], gab: 3, com: 'A primeira parte é falsa. Com <b>F → V</b>, a condicional é verdadeira.', ex: ['É V → F, o único caso em que a condicional é falsa.', 'O “e” precisa das duas verdadeiras.', 'As duas partes são falsas.', '', 'Os valores são diferentes.'] },
    { id: 'pr-fgv03', b: 'FGV', tipo: 'ME', s: 'tab', d: 3, k: 'pr-c4', pg: 'x-xxx', q: 'A sentença “Se Caio estuda e Davi trabalha, então Eva descansa” é falsa. É correto concluir que:',
      alt: ['Caio não estuda, Davi trabalha e Eva descansa;', 'Caio estuda, Davi trabalha e Eva não descansa;', 'Caio não estuda, Davi não trabalha e Eva não descansa;', 'Caio estuda, Davi trabalha e Eva descansa;', 'Caio estuda, Davi não trabalha e Eva não descansa.'], gab: 1, com: 'A condicional só é falsa com a primeira parte verdadeira e a segunda falsa. O “e” verdadeiro exige as <b>duas</b> verdadeiras.', ex: ['A primeira parte seria falsa, e a sentença, verdadeira.', '', 'A primeira parte seria falsa, e a sentença, verdadeira.', 'Com a segunda parte verdadeira, a sentença seria verdadeira.', 'A primeira parte seria falsa, e a sentença, verdadeira.'] },
    { id: 'pr-fgv04', b: 'FGV', tipo: 'ME', s: 'con', d: 2, k: 'pr-c6', pg: 'icir-', q: 'Dizer que “estudar é condição necessária para passar” é o mesmo que dizer:',
      alt: ['Se alguém estuda, então passa;', 'Alguém estuda ou passa;', 'Se alguém não passa, então não estuda;', 'Alguém estuda se, e somente se, passa;', 'Se alguém passa, então estuda.'], gab: 4, com: 'A condição necessária fica <b>depois do “então”</b>: se passa, então estuda.', ex: ['Aqui, estudar seria condição suficiente.', 'A disjunção não expressa condição necessária.', 'Equivale a “se estuda, então passa”: inverte a relação.', 'Tornaria estudar também suficiente.', ''] },
    { id: 'pr-fgv05', b: 'FGV', tipo: 'ME', s: 'tab', d: 2, k: 'pr-c5', pg: 'kkk-k', q: 'Uma proposição composta é formada por 5 proposições simples distintas. O número de linhas de sua tabela-verdade é:',
      alt: ['10;', '16;', '25;', '32;', '64.'], gab: 3, com: '2<sup>5</sup> = <b>32</b>.', ex: ['Multiplica 2 por 5, em vez de elevar.', 'Corresponde a 4 proposições simples.', 'Eleva 5 ao quadrado: inverte a base e o expoente.', '', 'Corresponde a 6 proposições simples.'] },
    { id: 'pr-fgv06', b: 'FGV', tipo: 'ME', s: 'tau', d: 3, k: 'pr-c7', pg: 'cc-cc', q: 'Sendo P e Q proposições simples, é uma tautologia:',
      alt: ['P → (P ∧ Q)', '(P ∨ Q) → P;', 'P → (P ∨ Q)', 'P ∧ ¬P;', 'P → ¬P.'], gab: 2, com: 'Para ser falsa, P teria de ser verdadeira com P ∨ Q falsa. Isso é impossível, porque <b>P verdadeira já torna o “ou” verdadeiro</b>.', ex: ['É falsa com P verdadeira e Q falsa.', 'É falsa com P falsa e Q verdadeira.', '', 'É uma contradição: sempre falsa.', 'É falsa com P verdadeira.'] },
    { id: 'pr-fgv07', b: 'FGV', tipo: 'ME', s: 'tab', d: 3, k: 'pr-c4', pg: '-iixr', q: 'São verdadeiras as sentenças: “Ana viaja ou Beto trabalha”; “Se Beto trabalha, então Caio folga”; “Caio não folga”. É correto concluir que:',
      alt: ['Ana viaja e Beto não trabalha;', 'Ana viaja e Beto trabalha;', 'Ana não viaja e Beto trabalha;', 'Ana não viaja e Beto não trabalha;', 'nada se pode afirmar sobre a viagem de Ana.'], gab: 0, com: 'Caio não folga, então <b>Beto não trabalha</b>, para a condicional não virar V → F. Como o “ou” é verdadeiro, <b>Ana viaja</b>.', ex: ['', 'Se Beto trabalhasse, Caio folgaria.', 'Se Beto trabalhasse, Caio folgaria.', 'A primeira sentença seria falsa.', 'O “ou” é verdadeiro e Beto não trabalha: Ana viaja.'] },
    { id: 'pr-fcc01', b: 'FCC', tipo: 'ME', s: 'prop', d: 1, k: 'pr-c1', pg: 'ccc-c', q: 'NÃO é uma proposição lógica a frase:',
      alt: ['Dois mais dois são cinco.', 'Recife fica em Pernambuco.', 'Nenhum servidor faltou ontem.', 'Revise os cálculos antes de enviar.', 'O Sol é uma estrela.'], gab: 3, com: 'É uma <b>ordem</b>: não pode ser classificada como verdadeira ou falsa.', ex: ['É falsa, mas é proposição.', 'É uma afirmação verdadeira.', 'É uma afirmação que pode ser verificada.', '', 'É uma afirmação verdadeira.'] },
    { id: 'pr-fcc02', b: 'FCC', tipo: 'ME', s: 'tab', d: 2, k: 'pr-c4', pg: 'c-ccc', q: 'Considere P verdadeira, Q falsa e R verdadeira. É FALSA a proposição',
      alt: ['P ∧ R.', '(P ∨ Q) → ¬R.', '¬Q ∧ P.', 'Q → R.', 'Q ∨ R.'], gab: 1, com: 'P ∨ Q é verdadeira e ¬R é falsa. Com <b>V → F</b>, a condicional é falsa.', ex: ['As duas são verdadeiras.', '', '¬Q e P são verdadeiras.', 'Começa com F: é verdadeira.', 'R é verdadeira, e isso basta.'] },
    { id: 'pr-fcc03', b: 'FCC', tipo: 'ME', s: 'con', d: 2, k: 'pr-c3', pg: 'cici-', q: 'Sejam p: “Choveu” e q: “A sessão foi adiada”. A frase “Não choveu, porém a sessão foi adiada” é representada por',
      alt: ['~p ∨ q.', 'p ∧ ~q.', '~p → q.', '~(p ∧ q)', '~p ∧ q.'], gab: 4, com: '<b>“Porém”</b> vale como “e”, e só a primeira parte é negada.', ex: ['“Porém” não é “ou”.', 'Negou a parte errada.', '“Porém” não é “se… então”.', 'Nega a frase inteira, e não só a primeira parte.', ''] },
    { id: 'pr-fcc04', b: 'FCC', tipo: 'ME', s: 'tab', d: 2, k: 'pr-c9', pg: 'cx-xc', q: 'É verdadeira a sentença “Ou João é fiscal, ou Maria é perita”. Sabendo-se que João é fiscal, conclui-se que',
      alt: ['Maria é perita.', 'nada se pode afirmar sobre Maria.', 'Maria não é perita.', 'Maria também é fiscal.', 'João é fiscal e perito.'], gab: 2, com: 'O “ou… ou” exige valores <b>diferentes</b>. Como a primeira parte é verdadeira, a segunda é falsa.', ex: ['As duas partes seriam verdadeiras, e a sentença, falsa.', 'Seria assim no “ou” comum, e não no “ou… ou”.', '', 'A sentença nada diz sobre Maria ser fiscal.', 'A sentença nada diz sobre João ser perito.'] },
    { id: 'pr-fcc05', b: 'FCC', tipo: 'ME', s: 'tab', d: 3, k: 'pr-c4', pg: '-xxcr', q: 'É verdadeira a afirmação “Se o prazo venceu, então a multa é devida”. Sabe-se que a multa não é devida. Então,',
      alt: ['o prazo não venceu.', 'o prazo venceu.', 'não é possível saber se o prazo venceu.', 'a afirmação inicial é falsa.', 'o prazo venceu, mas a multa foi dispensada.'], gab: 0, com: 'Se o prazo tivesse vencido, haveria V → F, e a afirmação seria falsa. Logo, <b>o prazo não venceu</b>.', ex: ['', 'Daria V → F, e a afirmação seria falsa.', 'Só um valor mantém a afirmação verdadeira.', 'O enunciado garante que ela é verdadeira.', 'O enunciado não fala em dispensa, e isso daria V → F.'] },
    { id: 'pr-fcc06', b: 'FCC', tipo: 'ME', s: 'tau', d: 2, k: 'pr-c8', pg: 'rcc-c', q: 'A proposição (P ∧ Q) ∧ ¬P é',
      alt: ['uma tautologia, pois repete a proposição P.', 'uma tautologia, pois é sempre verdadeira.', 'uma contingência, pois depende de Q.', 'uma contradição, pois é sempre falsa.', 'uma contingência, pois depende de P.'], gab: 3, com: 'Exige P verdadeira e falsa ao mesmo tempo. É <b>sempre falsa</b>: contradição.', ex: ['Repetir P não torna a proposição verdadeira.', 'Ela nunca é verdadeira.', 'O valor de Q não muda o resultado.', '', 'Com P verdadeira ou falsa, o resultado é falso.'] },
    { id: 'pr-fcc07', b: 'FCC', tipo: 'ME', s: 'tab', d: 3, k: 'pr-c4', pg: 'kkk-k', q: 'Na tabela-verdade da proposição P → (Q ∨ R), o número de linhas em que ela é verdadeira é',
      alt: ['1.', '3.', '4.', '7.', '8.'], gab: 3, com: 'São 2³ = 8 linhas. Ela só é falsa com P verdadeira, Q falsa e R falsa: <b>1 linha</b>. Logo, 8 − 1 = 7.', ex: ['É o número de linhas em que ela é falsa.', 'É só o número de linhas verdadeiras com P verdadeira.', 'É só o número de linhas com P falsa.', '', 'Seria uma tautologia, mas há um caso falso.'] },
    { id: 'pr-fcc08', b: 'FCC', tipo: 'ME', s: 'con', d: 2, k: 'pr-c6', pg: 'i-irx', q: 'A proposição “Se Lia é auditora, então Lia é concursada” permite afirmar que',
      alt: ['ser concursada é condição suficiente para Lia ser auditora.', 'ser concursada é condição necessária para Lia ser auditora.', 'ser auditora é condição necessária para Lia ser concursada.', 'ser auditora é condição necessária e suficiente para Lia ser concursada.', 'não ser auditora é condição suficiente para Lia não ser concursada.'], gab: 1, com: 'O que vem depois do “então” é a condição <b>necessária</b>: ser concursada.', ex: ['Inverte: suficiente é ser auditora.', '', 'Inverte: ser auditora é suficiente.', 'Isso exigiria “se, e somente se”.', 'Só negou as partes; ela pode ser concursada em outro cargo.'] }
  ]
});
