/* Central de Estudos — Raciocínio Lógico › Quantificadores e diagramas. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'rl-diagramas', revisado: '2026-12-26',
  fontes: 'Regras consagradas da lógica de quantificadores e dos diagramas; frases e exemplos próprios',
  resumo: [
    { t: '⭕ Todo A é B', ini: 'desenhe um círculo pequeno dentro de um grande. Todo gato é animal: o círculo dos gatos fica dentro do círculo dos animais.', h: `
      <p>O conjunto <b>A</b> fica <b>dentro</b> de <b>B</b>.</p>
      <ul><li><b>Não vale a volta:</b> “todo B é A” não se conclui.</li>
      <li><b>Vale a contrapositiva:</b> quem <b>não</b> é B <b>não</b> é A.</li></ul>
      <p><b>Exemplo:</b> todo auditor é concursado. Lia não é concursada → Lia <b>não</b> é auditora. Rui é concursado → <b>nada se conclui</b> sobre ele ser auditor.</p>` },
    { t: '↔️ Nenhum A é B', ini: 'são dois círculos separados, que não se encostam. Se nenhum gato é cão, também nenhum cão é gato.', h: `
      <p>Os conjuntos <b>não têm elemento em comum</b>.</p>
      <ul><li><b>Vale a volta:</b> “nenhum B é A” diz a mesma coisa.</li>
      <li>Também equivale a “<b>todo A não é B</b>”: quem está em A está fora de B.</li></ul>
      <p><b>Exemplo:</b> nenhum atleta é fumante → quem é fumante não é atleta.</p>` },
    { t: '🔀 Algum A é B', ini: 'os dois círculos se cruzam, e há pelo menos um elemento no meio. “Algum” quer dizer “no mínimo um”, podendo ser todos.', h: `
      <p>Existe <b>pelo menos um</b> elemento em comum.</p>
      <ul><li><b>Vale a volta:</b> algum B é A.</li>
      <li><b>Não garante</b> que “algum A <b>não</b> é B”. Pode ser que todos sejam.</li></ul>
      <p><b>“Existe”, “há” e “pelo menos um”</b> significam o mesmo que “algum”.</p>` },
    { t: '🧠 O que dá para concluir', ini: 'junte as frases em um só desenho. A conclusão só vale se for verdadeira em todos os desenhos possíveis.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Sabendo que</th><th>Conclui-se</th></tr></thead><tbody>
      <tr><td><b>Todo</b> A é B e <b>todo</b> B é C</td><td><b>Todo</b> A é C</td></tr>
      <tr><td><b>Todo</b> A é B e <b>nenhum</b> B é C</td><td><b>Nenhum</b> A é C</td></tr>
      <tr><td><b>Algum</b> A é B e <b>todo</b> B é C</td><td><b>Algum</b> A é C</td></tr>
      <tr><td><b>Algum</b> A é B e <b>nenhum</b> B é C</td><td><b>Algum</b> A <b>não</b> é C</td></tr>
      <tr><td><b>Todo</b> A é B e <b>algum</b> B é C</td><td><b>Nada</b> sobre A e C</td></tr></tbody></table></div>
      <p><b>Cuidado com a última linha:</b> o “algum” pode estar na parte de B que fica fora de A.</p>` },
    { t: '🔣 Em símbolos', ini: 'são só abreviações. O A de cabeça para baixo é “para todo”; o E virado é “existe”.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Frase</th><th>Símbolo</th></tr></thead><tbody>
      <tr><td><b>Todo</b> A é B</td><td>∀x (A(x) <b>→</b> B(x))</td></tr>
      <tr><td><b>Nenhum</b> A é B</td><td>∀x (A(x) <b>→ ¬</b>B(x))</td></tr>
      <tr><td><b>Algum</b> A é B</td><td>∃x (A(x) <b>∧</b> B(x))</td></tr>
      <tr><td><b>Algum</b> A <b>não</b> é B</td><td>∃x (A(x) <b>∧ ¬</b>B(x))</td></tr></tbody></table></div>
      <p><b>Padrão:</b> “todo” anda com <b>→</b>; “algum” anda com <b>∧</b>.</p>` }
  ],
  bizus: ['TODO tem só passagem de ida.', 'NENHUM e ALGUM têm ida e volta.', 'ALGUM é “pelo menos um”, e pode ser todos.', 'Se um desenho possível derruba a conclusão, ela não vale.', 'Para todo, seta. Para existe, “e”.'],
  jogos: [
    { id: 'qt-j1', tipo: 'separa', t: 'Todo gato é animal. Dá para concluir?', op: ['Dá', 'Não dá'], itens: [
      { q: 'Quem não é animal não é gato', r: 0, e: 'É a contrapositiva.' }, { q: 'Todo animal é gato', r: 1, e: 'O “todo” não tem volta.' }, { q: 'Quem não é gato não é animal', r: 1, e: 'O cão não é gato e é animal.' }] },
    { id: 'qt-j2', tipo: 'separa', t: 'Nenhum atleta é fumante. Dá para concluir?', op: ['Dá', 'Não dá'], itens: [
      { q: 'Nenhum fumante é atleta', r: 0, e: 'O “nenhum” tem volta.' }, { q: 'Quem não é atleta é fumante', r: 1, e: 'Pode não ser nenhum dos dois.' }] },
    { id: 'qt-j3', tipo: 'separa', t: 'Algum fiscal é músico. Dá para concluir?', op: ['Dá', 'Não dá'], itens: [
      { q: 'Algum músico é fiscal', r: 0, e: 'O “algum” tem volta.' }, { q: 'Algum fiscal não é músico', r: 1, e: 'Pode ser que todos sejam.' }, { q: 'Existe fiscal músico', r: 0, e: '“Existe” é o mesmo que “algum”.' }] },
    { id: 'qt-j4', tipo: 'liga', t: 'O que se conclui sobre A e C?', op: ['Todo A é C', 'Nenhum A é C', 'Nada'], itens: [
      { q: 'Todo A é B. Todo B é C.', r: 0, e: 'Um círculo dentro do outro.' }, { q: 'Todo A é B. Nenhum B é C.', r: 1, e: 'A está em B, que está longe de C.' }, { q: 'Todo A é B. Algum B é C.', r: 2, e: 'O “algum” pode ficar fora de A.' }] },
    { id: 'qt-j5', tipo: 'liga', t: 'Qual é o símbolo?', op: ['∀ com →', '∃ com ∧'], itens: [
      { q: 'Todo fiscal é atento', r: 0, e: '“Todo” anda com seta.' }, { q: 'Algum fiscal é atento', r: 1, e: '“Algum” anda com “e”.' }, { q: 'Nenhum fiscal é distraído', r: 0, e: 'Para todo fiscal, ele não é distraído.' }] }
  ],
  lei: [],
  subs: [['todo', 'Todo'], ['nen', 'Nenhum e algum'], ['conc', 'O que dá para concluir'], ['dia', 'Diagramas e símbolos']],
  tec: [],
  cards: [
    { id: 'qt-c1', f: 'Como desenhar “Todo A é B”?', v: 'A <b>dentro</b> de B.' },
    { id: 'qt-c2', f: '“Todo A é B” permite concluir “todo B é A”?', v: '<b>Não</b>.<br>Só: quem não é B não é A.' },
    { id: 'qt-c3', f: '“Nenhum A é B” tem volta?', v: '<b>Sim</b>: nenhum B é A.' },
    { id: 'qt-c4', f: '“Algum A é B” garante “algum A não é B”?', v: '<b>Não</b>. Podem ser todos.' },
    { id: 'qt-c5', f: 'Todo A é B. Todo B é C. Logo?', v: '<b>Todo A é C.</b>' },
    { id: 'qt-c6', f: 'Algum A é B. Todo B é C. Logo?', v: '<b>Algum A é C.</b>' },
    { id: 'qt-c7', f: 'Todo A é B. Nenhum B é C. Logo?', v: '<b>Nenhum A é C.</b>' },
    { id: 'qt-c8', f: 'Todo A é B. Algum B é C. Logo?', v: '<b>Nada</b> sobre A e C.' },
    { id: 'qt-c9', f: '“Todo A é B” em símbolos?', v: '∀x (A(x) <b>→</b> B(x))' },
    { id: 'qt-c10', f: '“Algum A é B” em símbolos?', v: '∃x (A(x) <b>∧</b> B(x))' },
    { id: 'qt-c11', f: 'Algum A é B. Nenhum B é C. Logo?', v: '<b>Algum A não é C.</b>' }
  ],
  questoes: [
    { id: 'qt-ce01', b: 'Cebraspe', tipo: 'CE', s: 'todo', d: 1, k: 'qt-c2', pg: 'i', q: 'Se é verdade que todo auditor é servidor, então é correto concluir que todo servidor é auditor.', gab: 'E', x: ['todo servidor é auditor', 'quem não é servidor não é auditor'], com: '<b>O correto seria:</b> <b>quem não é servidor não é auditor</b>. O “todo” não tem volta: pode haver servidor que não é auditor.' },
    { id: 'qt-ce02', b: 'Cebraspe', tipo: 'CE', s: 'nen', d: 2, k: 'qt-c3', q: 'As proposições “Nenhum médico é fiscal” e “Nenhum fiscal é médico” são equivalentes.', gab: 'C', com: 'Os dois conjuntos são <b>separados</b>. Por isso, o “nenhum” vale nos dois sentidos.' },
    { id: 'qt-ce03', b: 'Cebraspe', tipo: 'CE', s: 'nen', d: 2, k: 'qt-c4', pg: 'r', q: 'Da verdade da proposição “Algum servidor é advogado” conclui-se que algum servidor não é advogado.', gab: 'E', x: ['conclui-se que algum servidor não é advogado', 'não se conclui que algum servidor não seja advogado'], com: '<b>O correto seria:</b> essa conclusão <b>não é garantida</b>. “Algum” significa pelo menos um, e pode ser que todos sejam advogados.' },
    { id: 'qt-ce04', b: 'Cebraspe', tipo: 'CE', s: 'conc', d: 2, k: 'qt-c6', q: 'Se são verdadeiras as proposições “Algum perito é contador” e “Todo contador é bacharel”, então é correto concluir que algum perito é bacharel.', gab: 'C', com: 'O perito que é contador está dentro do conjunto dos bacharéis. Logo, <b>algum perito é bacharel</b>.' },
    { id: 'qt-ce05', b: 'Cebraspe', tipo: 'CE', s: 'conc', d: 3, k: 'qt-c8', pg: 'r', q: 'Se são verdadeiras as proposições “Todo fiscal é concursado” e “Algum concursado é músico”, então conclui-se que algum fiscal é músico.', gab: 'E', x: ['conclui-se que algum fiscal é músico', 'não se pode concluir que algum fiscal seja músico'], com: '<b>O correto seria:</b> <b>nada se conclui</b> sobre fiscais e músicos. O concursado que é músico pode não ser fiscal.' },
    { id: 'qt-ce06', b: 'Cebraspe', tipo: 'CE', s: 'dia', d: 2, k: 'qt-c1', q: 'No diagrama que representa a proposição “Todo A é B”, nenhum elemento de A fica fora de B.', gab: 'C', com: 'O conjunto A fica inteiro <b>dentro</b> de B.' },
    { id: 'qt-ce07', b: 'Cebraspe', tipo: 'CE', s: 'dia', d: 3, k: 'qt-c9', pg: 't', q: 'Sendo F(x) “x é fiscal” e C(x) “x é concursado”, a proposição “Todo fiscal é concursado” é representada por ∀x (F(x) ∧ C(x)).', gab: 'E', x: ['∀x (F(x) ∧ C(x))', '∀x (F(x) → C(x))'], com: '<b>O correto seria:</b> <b>∀x (F(x) → C(x))</b>. Com “∧”, a frase diria que todos os elementos são fiscais e concursados.' },
    { id: 'qt-ce08', b: 'Cebraspe', tipo: 'CE', s: 'conc', d: 3, k: 'qt-c7', q: 'Se são verdadeiras as proposições “Todo juiz é bacharel” e “Nenhum bacharel é analfabeto”, então é correto concluir que nenhum analfabeto é juiz.', gab: 'C', com: 'Os juízes estão dentro dos bacharéis, que estão separados dos analfabetos. Logo, nenhum juiz é analfabeto, e a <b>volta</b> também vale.' },
    { id: 'qt-ce09', b: 'Cebraspe', tipo: 'CE', s: 'todo', d: 2, k: 'qt-c2', q: 'Se todo auditor é concursado e Lia não é concursada, então Lia não é auditora.', gab: 'C', com: 'Quem está fora do conjunto maior também está <b>fora do menor</b>. É a contrapositiva.' },
    { id: 'qt-fgv01', b: 'FGV', tipo: 'ME', s: 'todo', d: 2, k: 'qt-c2', pg: 'iir-r', q: 'Sabe-se que todo perito é paciente. É correto concluir que:',
      alt: ['todo paciente é perito;', 'quem não é perito não é paciente;', 'algum perito não é paciente;', 'quem não é paciente não é perito;', 'nenhum paciente é perito.'], gab: 3, com: 'É a <b>contrapositiva</b>: quem está fora do conjunto dos pacientes está fora do conjunto dos peritos.', ex: ['O “todo” não tem volta.', 'Só negou: pode haver paciente que não é perito.', 'Contradiz a frase dada.', '', 'Os peritos são todos pacientes.'] },
    { id: 'qt-fgv02', b: 'FGV', tipo: 'ME', s: 'conc', d: 2, k: 'qt-c6', pg: 'x-irx', q: 'Considere verdadeiras as frases: “Alguns livros são raros” e “Tudo o que é raro é caro”. É correto concluir que:',
      alt: ['todos os livros são caros;', 'alguns livros são caros;', 'tudo o que é caro é raro;', 'algum livro não é raro;', 'nenhum livro é barato.'], gab: 1, com: 'Os livros raros estão dentro das coisas caras. Logo, <b>alguns livros são caros</b>.', ex: ['Só se sabe dos livros raros.', '', 'O “todo” não tem volta.', '“Alguns são” não garante que “algum não é”.', 'Nada se sabe dos livros que não são raros.'] },
    { id: 'qt-fgv03', b: 'FGV', tipo: 'ME', s: 'conc', d: 3, k: 'qt-c7', pg: 'irrr-', q: 'Em um abrigo, nenhum gato é arisco e todos os animais da sala 2 são ariscos. É correto concluir que:',
      alt: ['todos os animais ariscos estão na sala 2;', 'todos os animais que não são ariscos são gatos;', 'algum gato está na sala 2;', 'todos os gatos estão na sala 2;', 'nenhum animal da sala 2 é gato.'], gab: 4, com: 'A sala 2 está dentro dos ariscos, que estão separados dos gatos. Logo, <b>não há gato na sala 2</b>.', ex: ['O “todos” não tem volta: pode haver arisco em outra sala.', 'Pode haver outro animal manso.', 'Esse gato seria arisco, o que contradiz a primeira frase.', 'Os gatos seriam ariscos.', ''] },
    { id: 'qt-fgv04', b: 'FGV', tipo: 'ME', s: 'conc', d: 3, k: 'qt-c8', pg: 'rr-ii', q: 'Considere verdadeiras as frases: “Todo violinista é músico” e “Alguns músicos são professores”. É correto afirmar que:',
      alt: ['algum violinista é professor;', 'nenhum violinista é professor;', 'pode ou não haver violinista que seja professor;', 'todo professor é músico;', 'todo músico é violinista.'], gab: 2, com: 'Os músicos professores podem ou não ser violinistas. Os dois desenhos são possíveis: <b>nada se conclui</b>.', ex: ['O “algum” pode estar fora dos violinistas.', 'Também não é garantido.', '', 'Só se sabe de alguns.', 'O “todo” não tem volta.'] },
    { id: 'qt-fgv05', b: 'FGV', tipo: 'ME', s: 'dia', d: 2, k: 'qt-c3', pg: '-cccc', q: 'Em um diagrama, os conjuntos dos fiscais e dos poetas foram desenhados sem nenhum elemento em comum. O diagrama representa a sentença:',
      alt: ['Nenhum fiscal é poeta;', 'Algum fiscal é poeta;', 'Todo poeta é fiscal;', 'Todo fiscal é poeta;', 'Algum poeta é fiscal.'], gab: 0, com: 'Conjuntos <b>separados</b> representam “nenhum”.', ex: ['', 'Haveria elemento em comum.', 'O conjunto dos poetas estaria dentro do outro.', 'O conjunto dos fiscais estaria dentro do outro.', 'Haveria elemento em comum.'] },
    { id: 'qt-fgv06', b: 'FGV', tipo: 'ME', s: 'dia', d: 3, k: 'qt-c1', pg: '-kkkk', q: 'Uma turma tem 35 alunos. Todos os 12 que estudam inglês também estudam francês. Ao todo, 20 estudam francês e 8 estudam alemão, e nenhum aluno de francês estuda alemão. O número de alunos que não estudam nenhuma das três línguas é:',
      alt: ['7;', '15;', '19;', '23;', '27.'], gab: 0, com: 'Os 12 de inglês já estão <b>dentro</b> dos 20 de francês. Estudam alguma língua: 20 + 8 = 28. Sobram 35 − 28 = <b>7</b>.', ex: ['', 'Desconta só os alunos de francês.', 'Desconta só 16: os 8 de francês sem inglês e os 8 de alemão.', 'Desconta só os alunos de inglês.', 'Desconta só os alunos de alemão.'] },
    { id: 'qt-fgv07', b: 'FGV', tipo: 'ME', s: 'nen', d: 2, k: 'qt-c4', pg: 'rix-x', q: 'A sentença “Algum servidor é poliglota” é verdadeira. Então, também é necessariamente verdadeira a sentença:',
      alt: ['Algum servidor não é poliglota;', 'Todo poliglota é servidor;', 'Nem todo poliglota é servidor;', 'Algum poliglota é servidor;', 'Todo servidor é poliglota.'], gab: 3, com: 'O “algum” vale nos <b>dois sentidos</b>: há alguém que é as duas coisas.', ex: ['Pode ser que todos sejam poliglotas.', 'Pode haver poliglota que não é servidor.', 'Isso também não é garantido.', '', '“Algum” não chega a “todo”.'] },
    { id: 'qt-fcc01', b: 'FCC', tipo: 'ME', s: 'conc', d: 2, k: 'qt-c5', pg: 'i-iir', q: 'Todo analista é organizado. Todo organizado é pontual. Logo,',
      alt: ['todo pontual é analista.', 'todo analista é pontual.', 'todo pontual é organizado.', 'quem não é analista não é pontual.', 'algum analista não é pontual.'], gab: 1, com: 'São três conjuntos, um dentro do outro: <b>todo analista é pontual</b>.', ex: ['O “todo” não tem volta.', '', 'O “todo” não tem volta.', 'Só negou: pode haver outro pontual.', 'Contradiz as frases dadas.'] },
    { id: 'qt-fcc02', b: 'FCC', tipo: 'ME', s: 'todo', d: 2, k: 'qt-c2', pg: 'irri-', q: 'Todos os técnicos do setor falam inglês. Rui fala inglês. Então,',
      alt: ['Rui é técnico do setor.', 'Rui não é técnico do setor.', 'Rui fala inglês porque é técnico do setor.', 'todos os que falam inglês são técnicos do setor.', 'Rui pode ou não ser técnico do setor.'], gab: 4, com: 'Falar inglês não basta para ser técnico do setor. Rui pode estar <b>dentro ou fora</b> do conjunto dos técnicos.', ex: ['Usa a volta do “todo”, que não vale.', 'Também não é garantido.', 'O enunciado não traz essa causa.', 'O “todo” não tem volta.', ''] },
    { id: 'qt-fcc03', b: 'FCC', tipo: 'ME', s: 'conc', d: 2, k: 'qt-c6', pg: 'xi-rr', q: 'Alguns advogados são poetas. Todo poeta é sonhador. Logo,',
      alt: ['todo advogado é sonhador.', 'todo sonhador é poeta.', 'algum advogado é sonhador.', 'nenhum advogado é sonhador.', 'algum advogado não é poeta.'], gab: 2, com: 'O advogado que é poeta também é sonhador: <b>algum advogado é sonhador</b>.', ex: ['Só se sabe dos que são poetas.', 'O “todo” não tem volta.', '', 'Os advogados poetas são sonhadores.', '“Alguns são” não garante que “algum não é”.'] },
    { id: 'qt-fcc04', b: 'FCC', tipo: 'ME', s: 'conc', d: 3, k: 'qt-c11', pg: '-xrix', q: 'Algum médico é cantor. Nenhum cantor é tímido. Logo,',
      alt: ['algum médico não é tímido.', 'nenhum médico é tímido.', 'algum médico é tímido.', 'algum tímido não é médico.', 'todo médico é cantor.'], gab: 0, com: 'O médico que é cantor não é tímido. Então, <b>algum médico não é tímido</b>.', ex: ['', 'Só se sabe dos médicos cantores.', 'Isso não é garantido.', 'Nada garante que exista um tímido fora dos médicos.', '“Algum” não chega a “todo”.'] },
    { id: 'qt-fcc05', b: 'FCC', tipo: 'ME', s: 'dia', d: 2, k: 'qt-c1', pg: 'k-kkk', q: 'Em um grupo de 40 pessoas, todo vegetariano é ciclista. Há 10 vegetarianos e 25 ciclistas. O número de ciclistas que não são vegetarianos é',
      alt: ['10.', '15.', '25.', '30.', '35.'], gab: 1, com: 'Os 10 vegetarianos estão <b>dentro</b> dos 25 ciclistas: 25 − 10 = <b>15</b>.', ex: ['É o número de vegetarianos.', '', 'É o total de ciclistas.', 'É o número de pessoas que não são vegetarianas.', 'Soma os dois grupos e conta os vegetarianos duas vezes.'] },
    { id: 'qt-fcc06', b: 'FCC', tipo: 'ME', s: 'dia', d: 3, k: 'qt-c10', pg: 'ttt-c', q: 'Sendo F(x) “x é fiscal” e M(x) “x é músico”, a sentença “Algum fiscal é músico” é representada por',
      alt: ['∃x (F(x) → M(x))', '∀x (F(x) → M(x))', '∀x (F(x) ∧ M(x))', '∃x (F(x) ∧ M(x))', '∃x (F(x) ∧ ¬M(x))'], gab: 3, com: '“Algum” usa <b>∃</b>, e o elemento tem as duas características ao mesmo tempo: <b>∧</b>.', ex: ['“Algum” anda com “∧”, e não com a seta.', 'Representa “Todo fiscal é músico”.', 'Diz que todos são fiscais e músicos.', '', 'Representa “Algum fiscal não é músico”.'] },
    { id: 'qt-fcc07', b: 'FCC', tipo: 'ME', s: 'nen', d: 2, k: 'qt-c3', pg: 'i-rii', q: 'A afirmação “Nenhum atleta é fumante” equivale a dizer que',
      alt: ['quem não é fumante é atleta.', 'quem é fumante não é atleta.', 'algum atleta é fumante.', 'quem não é atleta é fumante.', 'todo fumante é atleta.'], gab: 1, com: 'Os conjuntos são separados: <b>quem está em um está fora do outro</b>.', ex: ['Pode não ser nenhum dos dois.', '', 'É a negação da afirmação.', 'Pode não ser nenhum dos dois.', 'Contradiz a afirmação.'] },
    { id: 'qt-fcc08', b: 'FCC', tipo: 'ME', s: 'conc', d: 3, k: 'qt-c7', pg: 'rrrr-', q: 'Todo relatório urgente é revisado. Nenhum relatório revisado tem erro. O relatório de Lia tem erro. Então, o relatório de Lia',
      alt: ['é urgente.', 'foi revisado.', 'é urgente, mas não foi revisado.', 'pode ou não ser urgente.', 'não é urgente.'], gab: 4, com: 'Tem erro, então <b>não foi revisado</b>. Se não foi revisado, <b>não é urgente</b>.', ex: ['Se fosse urgente, teria sido revisado e não teria erro.', 'Nenhum relatório revisado tem erro.', 'Todo relatório urgente é revisado.', 'As frases dadas permitem concluir que não é.', ''] }
  ]
});
