/* Central de Estudos — Raciocínio Lógico › Equivalências e negações. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'rl-equivalencias', revisado: '2026-12-26',
  fontes: 'Leis consagradas da lógica proposicional; frases e exemplos próprios, com equivalências conferidas por tabela-verdade',
  resumo: [
    { t: '🔁 Equivalências do “se… então”', ini: 'duas frases são equivalentes quando dizem a mesma coisa com palavras diferentes. “Se chove, a rua molha” diz o mesmo que “se a rua não molhou, não choveu”.', h: `
      <p>Para <b>“Se p, então q”</b> existem duas equivalências que resolvem quase tudo:</p>
      <ol><li><b>Contrapositiva:</b> inverte <b>e</b> nega. “Se <b>não q</b>, então <b>não p</b>”.</li>
      <li><b>Regra do “ou”:</b> nega a primeira <b>ou</b> mantém a segunda. “<b>Não p</b> ou <b>q</b>”.</li></ol>
      <p><b>Exemplo:</b> “Se estudo, passo” equivale a “Se não passo, não estudo” e a “Não estudo ou passo”.</p>
      <p><b>Não são equivalentes:</b> só inverter (“Se passo, estudo”) ou só negar (“Se não estudo, não passo”).</p>` },
    { t: '🚫 Negação do “e” e do “ou”', ini: 'para desmentir “comi e bebi”, basta que uma das duas não tenha acontecido. Para desmentir “comi ou bebi”, nenhuma pode ter acontecido.', h: `
      <p><b>Leis de De Morgan:</b> nega as duas partes e <b>troca o conectivo</b>.</p>
      <ul><li>Negação de <b>p e q</b>: não p <b>ou</b> não q.</li><li>Negação de <b>p ou q</b>: não p <b>e</b> não q.</li></ul>
      <p><b>Exemplo:</b> a negação de “Ana é alta e Beto é magro” é “Ana não é alta <b>ou</b> Beto não é magro”.</p>` },
    { t: '⛔ Negação do “se… então”', ini: 'para provar que uma promessa foi quebrada, você mostra que a condição aconteceu e o prometido não. É só isso.', h: `
      <p>Negação de <b>“Se p, então q”</b>: <b>p e não q</b>.</p>
      <p><b>Mantém a primeira E nega a segunda.</b> O “se… então” <b>desaparece</b>.</p>
      <p><b>Exemplo:</b> a negação de “Se chove, a rua alaga” é “Chove <b>e</b> a rua <b>não</b> alaga”.</p>
      <p>É por isso que a condicional só é <b>falsa</b> num caso: primeira <b>verdadeira</b> e segunda <b>falsa</b>.</p>` },
    { t: '👥 Negação de todo, algum e nenhum', ini: 'para desmentir “todo gato é preto”, não preciso que todos sejam de outra cor. Basta um gato que não seja preto.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Frase</th><th>Negação</th></tr></thead><tbody>
      <tr><td><b>Todo</b> A é B</td><td><b>Algum</b> A <b>não</b> é B</td></tr>
      <tr><td><b>Nenhum</b> A é B</td><td><b>Algum</b> A é B</td></tr>
      <tr><td><b>Algum</b> A é B</td><td><b>Nenhum</b> A é B</td></tr>
      <tr><td><b>Algum</b> A <b>não</b> é B</td><td><b>Todo</b> A é B</td></tr></tbody></table></div>
      <p><b>“Pelo menos um”</b> e <b>“existe”</b> significam o mesmo que “algum”.</p>` },
    { t: '🔛 “Se e somente se” e “ou… ou”', ini: '“se e somente se” diz que as duas coisas andam sempre juntas. “Ou uma, ou outra” diz que nunca andam juntas. Um é o contrário do outro.', h: `
      <ul><li><b>Bicondicional</b> (p se e somente se q): verdadeira quando as duas têm o <b>mesmo</b> valor.</li>
      <li><b>Disjunção exclusiva</b> (ou p, ou q): verdadeira quando têm valores <b>diferentes</b>.</li></ul>
      <p><b>Uma é a negação da outra.</b></p>
      <p>A bicondicional também equivale a “Se p, então q” <b>e</b> “Se q, então p”.</p>` }
  ],
  bizus: ['Contrapositiva: volta negando.', 'De Morgan: nega tudo e troca E por OU.', 'MANÉ: MAntém a primeira E NEga a segunda.', 'Nega o TODO com PEA + NÃO: Pelo menos um, Existe ou Algum que NÃO.', '“Se e somente se” nega com “ou… ou”.'],
  jogos: [
    { id: 'eq-j1', tipo: 'separa', t: 'Equivale a “Se estudo, então passo”?', op: ['Equivale', 'Não equivale'], itens: [
      { q: 'Se não passo, então não estudo', r: 0, e: 'Contrapositiva.' }, { q: 'Se passo, então estudo', r: 1, e: 'Só inverteu.' }, { q: 'Não estudo ou passo', r: 0, e: 'Nega a primeira ou mantém a segunda.' }, { q: 'Se não estudo, então não passo', r: 1, e: 'Só negou.' }] },
    { id: 'eq-j2', tipo: 'separa', t: 'A negação está certa?', op: ['Certa', 'Errada'], itens: [
      { q: '“Leio e escrevo” → “Não leio ou não escrevo”', r: 0, e: 'Negou as duas e trocou o conectivo.' }, { q: '“Leio ou escrevo” → “Não leio ou não escrevo”', r: 1, e: 'Faltou trocar “ou” por “e”.' }, { q: '“Leio ou escrevo” → “Não leio e não escrevo”', r: 0, e: 'De Morgan.' }] },
    { id: 'eq-j3', tipo: 'separa', t: 'É a negação de “Se chove, então alaga”?', op: ['É a negação', 'Não é'], itens: [
      { q: 'Chove e não alaga', r: 0, e: 'Mantém a primeira e nega a segunda.' }, { q: 'Se não chove, então não alaga', r: 1, e: 'A negação da condicional não tem “se”.' }, { q: 'Não chove ou alaga', r: 1, e: 'Essa é uma equivalência.' }] },
    { id: 'eq-j4', tipo: 'liga', t: 'Qual é a negação?', op: ['Algum A não é B', 'Algum A é B', 'Nenhum A é B'], itens: [
      { q: 'Todo A é B', r: 0, e: 'Basta uma exceção.' }, { q: 'Nenhum A é B', r: 1, e: 'Basta um caso.' }, { q: 'Algum A é B', r: 2, e: 'Se não há nenhum, a frase é falsa.' }] },
    { id: 'eq-j5', tipo: 'separa', t: 'Verdadeira ou falsa?', op: ['Verdadeira', 'Falsa'], itens: [
      { q: 'V se e somente se F', r: 1, e: 'Valores diferentes.' }, { q: 'F se e somente se F', r: 0, e: 'Mesmo valor.' }, { q: 'Ou V, ou V', r: 1, e: 'A exclusiva exige valores diferentes.' }, { q: 'Se F, então V', r: 0, e: 'Só é falsa em V → F.' }] }
  ],
  lei: [],
  subs: [['eqv', 'Equivalências'], ['neg', 'Negação de e, ou e se… então'], ['quant', 'Todo, algum e nenhum']],
  tec: [],
  cards: [
    { id: 'eq-c1', f: 'Duas equivalências de “Se p, então q”?', v: '• Se <b>não q</b>, então <b>não p</b><br>• <b>Não p</b> ou <b>q</b>' },
    { id: 'eq-c2', f: 'Negação de “p <b>e</b> q”?', v: 'Não p <b>ou</b> não q' },
    { id: 'eq-c3', f: 'Negação de “p <b>ou</b> q”?', v: 'Não p <b>e</b> não q' },
    { id: 'eq-c4', f: 'Negação de “Se p, então q”?', v: '<b>p e não q</b>' },
    { id: 'eq-c5', f: 'Negação de “Todo A é B”?', v: '<b>Algum</b> A <b>não</b> é B' },
    { id: 'eq-c6', f: 'Negação de “Algum A é B”?', v: '<b>Nenhum</b> A é B' },
    { id: 'eq-c7', f: 'Negação de “p se e somente se q”?', v: '<b>Ou</b> p, <b>ou</b> q' },
    { id: 'eq-c8', f: 'Quando a condicional é <b>falsa</b>?', v: 'Só em <b>V → F</b>.' }
  ],
  questoes: [
    { id: 'eq-ce01', b: 'Cebraspe', tipo: 'CE', s: 'neg', d: 1, k: 'eq-c2', pg: 'r', q: 'A negação da proposição “O fiscal autuou e o contribuinte pagou” é “O fiscal não autuou e o contribuinte não pagou”.', gab: 'E', x: ['O fiscal não autuou e o contribuinte não pagou', 'O fiscal não autuou ou o contribuinte não pagou'], com: '<b>O correto seria:</b> trocar “e” por <b>“ou”</b>. Para negar a conjunção, basta que uma das partes seja falsa.' },
    { id: 'eq-ce02', b: 'Cebraspe', tipo: 'CE', s: 'eqv', d: 1, k: 'eq-c1', q: 'As proposições “Se há recurso, então o prazo é suspenso” e “Se o prazo não é suspenso, então não há recurso” são equivalentes.', gab: 'C', com: 'É a <b>contrapositiva</b>: inverte a ordem e nega as duas partes.' },
    { id: 'eq-ce03', b: 'Cebraspe', tipo: 'CE', s: 'eqv', d: 2, k: 'eq-c1', pg: 'i', q: 'A proposição “Se o servidor é estável, então ele é concursado” é equivalente a “Se o servidor é concursado, então ele é estável”.', gab: 'E', x: ['Se o servidor é concursado, então ele é estável', 'Se o servidor não é concursado, então ele não é estável'], com: '<b>O correto seria:</b> inverter <b>e negar</b>. A frase do item só inverteu, o que não gera equivalência.' },
    { id: 'eq-ce04', b: 'Cebraspe', tipo: 'CE', s: 'neg', d: 2, k: 'eq-c4', q: 'A negação da proposição “Se a receita cai, então a despesa é cortada” é “A receita cai e a despesa não é cortada”.', gab: 'C', com: 'Mantém a primeira <b>e</b> nega a segunda.' },
    { id: 'eq-ce05', b: 'Cebraspe', tipo: 'CE', s: 'quant', d: 1, k: 'eq-c5', pg: 'x', q: 'A negação de “Todo auditor é contador” é “Nenhum auditor é contador”.', gab: 'E', x: ['Nenhum auditor é contador', 'Algum auditor não é contador'], com: '<b>O correto seria:</b> <b>“Algum auditor não é contador”</b>. Para desmentir “todo”, basta uma exceção.' },
    { id: 'eq-ce06', b: 'Cebraspe', tipo: 'CE', s: 'neg', d: 3, k: 'eq-c7', q: 'A negação de “O crédito é extinto se, e somente se, o tributo é pago” é equivalente a “Ou o crédito é extinto, ou o tributo é pago”.', gab: 'C', com: 'A bicondicional exige valores iguais; a <b>disjunção exclusiva</b> exige valores diferentes. Uma nega a outra.' },
    { id: 'eq-fgv01', b: 'FGV', tipo: 'ME', s: 'eqv', d: 2, k: 'eq-c1', pg: 'i-icr', q: 'A sentença “Se chove, então a rua alaga” é logicamente equivalente a:',
      alt: ['Se a rua alaga, então chove;', 'Não chove ou a rua alaga;', 'Se não chove, então a rua não alaga;', 'Chove e a rua não alaga;', 'Chove ou a rua não alaga.'], gab: 1, com: 'Regra do “ou”: <b>nega a primeira ou mantém a segunda</b>.', ex: ['Só inverteu.', '', 'Só negou.', 'É a negação da sentença.', 'Negou a parte errada.'] },
    { id: 'eq-fgv02', b: 'FGV', tipo: 'ME', s: 'quant', d: 3, k: 'eq-c5', pg: 'xr-xr', q: 'A negação lógica de “Todos os processos foram julgados e nenhum prazo venceu” é:',
      alt: ['Nenhum processo foi julgado e todos os prazos venceram;', 'Algum processo não foi julgado e algum prazo venceu;', 'Algum processo não foi julgado ou algum prazo venceu;', 'Nenhum processo foi julgado ou todos os prazos venceram;', 'Todos os processos foram julgados ou algum prazo venceu.'], gab: 2, com: 'Troca “e” por <b>“ou”</b>. “Todos” vira “algum não”; “nenhum” vira “algum”.', ex: ['Erra os quantificadores e o conectivo.', 'Faltou trocar o conectivo.', '', 'Erra os quantificadores.', 'Faltou negar a primeira parte.'] },
    { id: 'eq-fgv03', b: 'FGV', tipo: 'ME', s: 'neg', d: 2, k: 'eq-c8', pg: 'iii-x', q: 'Sabe-se que é falsa a sentença “Se Ana viaja, então Bia não trabalha”. É correto concluir que:',
      alt: ['Ana não viaja e Bia trabalha;', 'Ana viaja e Bia não trabalha;', 'Ana não viaja e Bia não trabalha;', 'Ana viaja e Bia trabalha;', 'não é possível determinar se Ana viaja.'], gab: 3, com: 'A condicional só é falsa com a primeira <b>verdadeira</b> e a segunda <b>falsa</b>. Se “Bia não trabalha” é falsa, Bia trabalha.', ex: ['Com a primeira falsa, a condicional seria verdadeira.', 'Tornaria a condicional verdadeira.', 'Tornaria a condicional verdadeira.', '', 'Só existe um caso em que ela é falsa.'] },
    { id: 'eq-fcc01', b: 'FCC', tipo: 'ME', s: 'neg', d: 1, k: 'eq-c3', pg: 'r-xxc', q: 'A negação da afirmação “Ana é médica ou Beto é advogado” é',
      alt: ['Ana não é médica ou Beto não é advogado.', 'Ana não é médica e Beto não é advogado.', 'Ana é médica e Beto não é advogado.', 'Ana não é médica e Beto é advogado.', 'Se Ana é médica, então Beto é advogado.'], gab: 1, com: 'De Morgan: nega as duas partes e troca “ou” por <b>“e”</b>.', ex: ['Faltou trocar o conectivo.', '', 'Negou só a segunda parte.', 'Negou só a primeira parte.', 'Não é negação da disjunção.'] },
    { id: 'eq-fcc02', b: 'FCC', tipo: 'ME', s: 'quant', d: 1, k: 'eq-c6', pg: 'xxxx-', q: 'A negação de “Algum servidor faltou ontem” é',
      alt: ['Algum servidor não faltou ontem.', 'Todos os servidores faltaram ontem.', 'Nem todos os servidores faltaram ontem.', 'Apenas um servidor faltou ontem.', 'Nenhum servidor faltou ontem.'], gab: 4, com: 'Se é falso que algum faltou, então <b>nenhum</b> faltou.', ex: ['As duas podem ser verdadeiras ao mesmo tempo.', 'Se todos faltaram, algum faltou.', 'Equivale a “algum não faltou”.', 'Se um faltou, a frase original é verdadeira.', ''] },
    { id: 'eq-fcc03', b: 'FCC', tipo: 'ME', s: 'eqv', d: 2, k: 'eq-c1', pg: '-iicr', q: 'A afirmação “Se não há provas, então o processo é arquivado” é equivalente a',
      alt: ['Se o processo não é arquivado, então há provas.', 'Se há provas, então o processo não é arquivado.', 'Se o processo é arquivado, então não há provas.', 'Não há provas e o processo não é arquivado.', 'Não há provas ou o processo é arquivado.'], gab: 0, com: 'Contrapositiva: inverte e nega. A negação de “não há provas” é <b>“há provas”</b>.', ex: ['', 'Só negou.', 'Só inverteu.', 'É a negação da afirmação.', 'Para usar o “ou”, a primeira parte deveria ser negada: “há provas ou…”.'] },
    { id: 'eq-ce07', b: 'Cebraspe', tipo: 'CE', s: 'eqv', d: 2, k: 'eq-c1', q: 'A proposição “Se o réu recorre, então o processo continua” é equivalente a “O réu não recorre ou o processo continua”.', gab: 'C', com: 'É a regra do “ou”: <b>nega a primeira ou mantém a segunda</b>.' },
    { id: 'eq-ce08', b: 'Cebraspe', tipo: 'CE', s: 'neg', d: 3, k: 'eq-c4', pg: 'c', q: 'A negação da proposição “Se há fraude, então há multa” é “Se não há fraude, então não há multa”.', gab: 'E', x: ['Se não há fraude, então não há multa', 'Há fraude e não há multa'], com: '<b>O correto seria:</b> <b>“Há fraude e não há multa”</b>. Mantém a primeira e nega a segunda; o “se… então” desaparece.' },
    { id: 'eq-fgv04', b: 'FGV', tipo: 'ME', s: 'neg', d: 2, k: 'eq-c2', pg: 'tr-rt', q: 'A negação da sentença “Lia estuda e não trabalha” é:',
      alt: ['Lia não estuda e trabalha;', 'Lia não estuda ou não trabalha;', 'Lia não estuda ou trabalha;', 'Lia estuda ou não trabalha;', 'Lia não estuda e não trabalha.'], gab: 2, com: 'Nega as duas partes e troca “e” por <b>“ou”</b>. A negação de “não trabalha” é “trabalha”.', ex: ['Faltou trocar o conectivo.', 'Faltou negar a segunda parte.', '', 'Trocou o conectivo, mas não negou nada.', 'Faltou trocar o conectivo e negar a segunda parte.'] },
    { id: 'eq-fgv05', b: 'FGV', tipo: 'ME', s: 'eqv', d: 3, k: 'eq-c1', pg: '-icir', q: 'A sentença “Não há crime ou há pena” é logicamente equivalente a:',
      alt: ['Se há crime, então há pena;', 'Se não há crime, então não há pena;', 'Há crime e não há pena;', 'Se há pena, então há crime;', 'Se não há crime, então há pena.'], gab: 0, com: '“Não p ou q” é o mesmo que <b>“Se p, então q”</b>, com p = “há crime”.', ex: ['', 'Só negou.', 'É a negação da sentença.', 'Inverteu a ordem.', 'Faltou negar a primeira parte ao passar para o “se”.'] },
    { id: 'eq-fgv06', b: 'FGV', tipo: 'ME', s: 'quant', d: 2, k: 'eq-c6', pg: 'xxx-r', q: 'A negação lógica da sentença “Nenhum relatório foi devolvido” é:',
      alt: ['Todos os relatórios foram devolvidos;', 'Algum relatório não foi devolvido;', 'Nem todos os relatórios foram devolvidos;', 'Pelo menos um relatório foi devolvido;', 'Nenhum relatório deixou de ser devolvido.'], gab: 3, com: 'Para desmentir “nenhum”, basta <b>um caso</b>: pelo menos um foi devolvido.', ex: ['Exige mais do que o necessário.', 'Pode ser verdadeira junto com a original.', 'Pode ser verdadeira junto com a original.', '', 'Equivale a “todos foram devolvidos”.'] },
    { id: 'eq-fcc04', b: 'FCC', tipo: 'ME', s: 'neg', d: 2, k: 'eq-c4', pg: 'c-cic', q: 'A negação da afirmação “Se o juiz decide, então o prazo corre” é',
      alt: ['Se o juiz não decide, então o prazo não corre.', 'O juiz decide e o prazo não corre.', 'O juiz não decide ou o prazo corre.', 'O juiz não decide e o prazo corre.', 'Se o prazo não corre, então o juiz não decide.'], gab: 1, com: 'Mantém a primeira <b>e</b> nega a segunda.', ex: ['A negação da condicional não tem “se”.', '', 'É uma equivalência, e não a negação.', 'Negou a parte errada.', 'É a contrapositiva, que é equivalente.'] },
    { id: 'eq-fcc05', b: 'FCC', tipo: 'ME', s: 'eqv', d: 3, k: 'eq-c1', pg: 'tcii-', q: 'A afirmação “Se chove e venta, então a obra para” é equivalente a',
      alt: ['Se a obra não para, então não chove e não venta.', 'Chove e venta, e a obra não para.', 'Se não chove ou não venta, então a obra não para.', 'Se a obra para, então chove e venta.', 'Se a obra não para, então não chove ou não venta.'], gab: 4, com: 'Contrapositiva: inverte e nega. A negação de “chove e venta” é <b>“não chove ou não venta”</b>.', ex: ['Ao negar o “e”, faltou trocar por “ou”.', 'É a negação da afirmação.', 'Só negou, sem inverter.', 'Só inverteu.', ''] },
    { id: 'eq-fcc06', b: 'FCC', tipo: 'ME', s: 'neg', d: 2, k: 'eq-c7', pg: 'cc-cc', q: 'A negação da afirmação “Ana viaja se, e somente se, Beto fica” é',
      alt: ['Ana não viaja e Beto não fica.', 'Se Ana viaja, então Beto não fica.', 'Ou Ana viaja, ou Beto fica.', 'Ana viaja e Beto fica.', 'Ana não viaja se, e somente se, Beto não fica.'], gab: 2, com: 'A bicondicional exige valores iguais. A sua negação exige valores <b>diferentes</b>: “ou… ou”.', ex: ['Nesse caso, a afirmação seria verdadeira.', 'Não exclui o caso em que nenhum dos dois ocorre.', '', 'Nesse caso, a afirmação seria verdadeira.', 'É equivalente à afirmação.'] },
    { id: 'eq-fcc07', b: 'FCC', tipo: 'ME', s: 'quant', d: 3, k: 'eq-c5', pg: '-txxx', q: 'A negação de “Todos os fiscais viajaram e algum relatório atrasou” é',
      alt: ['Algum fiscal não viajou ou nenhum relatório atrasou.', 'Algum fiscal não viajou e nenhum relatório atrasou.', 'Algum fiscal não viajou ou algum relatório não atrasou.', 'Nenhum fiscal viajou ou nenhum relatório atrasou.', 'Nenhum fiscal viajou e todos os relatórios atrasaram.'], gab: 0, com: '“Todos” vira “algum não”, “algum” vira “nenhum”, e “e” vira <b>“ou”</b>.', ex: ['', 'Faltou trocar o conectivo.', 'A negação de “algum” é “nenhum”.', 'A negação de “todos” é “algum não”.', 'Errou os quantificadores e o conectivo.'] }
  ]
});
