/* Central de Estudos — Raciocínio Lógico › Conjuntos. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'rl-conjuntos', revisado: '2026-12-27',
  fontes: 'Regras consagradas da teoria dos conjuntos; problemas próprios',
  resumo: [
    { t: '🔤 Símbolos e subconjuntos', ini: 'conjunto é um grupo de coisas. Cada coisa do grupo é um elemento.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Símbolo</th><th>Lê-se</th><th>Liga</th></tr></thead><tbody>
      <tr><td><b>∈</b></td><td>pertence</td><td><b>elemento</b> e conjunto</td></tr>
      <tr><td><b>⊂</b></td><td>está contido</td><td><b>conjunto</b> e conjunto</td></tr>
      <tr><td><b>∅</b></td><td>vazio</td><td>não tem elementos</td></tr></tbody></table></div>
      <p><b>O vazio</b> está contido em <b>qualquer</b> conjunto.</p>
      <p><b>Quantos subconjuntos?</b> São <b>2ⁿ</b>, contando o vazio e o próprio conjunto. Ex.: 3 elementos → 2³ = <b>8</b>.</p>` },
    { t: '🔗 Operações', ini: 'é possível juntar dois grupos, ver o que têm em comum ou tirar um do outro.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Operação</th><th>Quem entra</th></tr></thead><tbody>
      <tr><td><b>União</b> (A ∪ B)</td><td>Está em A <b>ou</b> em B</td></tr>
      <tr><td><b>Interseção</b> (A ∩ B)</td><td>Está em A <b>e</b> em B</td></tr>
      <tr><td><b>Diferença</b> (A − B)</td><td>Está em A e <b>não</b> está em B</td></tr>
      <tr><td><b>Complementar</b></td><td>Está <b>fora</b> do conjunto</td></tr></tbody></table></div>
      <p><b>A ordem importa</b> na diferença: A − B não é B − A.</p>
      <p><b>A contido em B?</b> Então A ∩ B = <b>A</b>, e A ∪ B = <b>B</b>.</p>` },
    { t: '⭕ Dois conjuntos', ini: 'quem está nos dois grupos foi contado duas vezes. Tire uma delas.', h: `
      <p><b>União</b> = A + B − <b>os dois</b>.</p>
      <ul><li><b>Nenhum</b> = total − união</li><li><b>Só A</b> = A − os dois</li><li><b>Só um deles</b> = A + B − 2 × os dois</li></ul>
      <p><b>Ex.:</b> de 50 pessoas, 30 têm cão, 20 têm gato e 8 têm os dois.</p>
      <ul><li>União: 30 + 20 − 8 = <b>42</b></li><li>Nenhum: 50 − 42 = <b>8</b></li><li>Só cão: 30 − 8 = <b>22</b></li></ul>` },
    { t: '🔺 Três conjuntos', ini: 'desenhe três círculos que se cruzam e preencha do meio para fora.', h: `
      <p><b>União</b> = soma dos três − soma das duplas + <b>os três</b>.</p>
      <p><b>Pelo desenho:</b></p>
      <ul><li><b>1.</b> Comece pelo <b>centro</b>, que são os três.</li><li><b>2.</b> Em cada dupla, <b>tire o centro</b>.</li><li><b>3.</b> Em cada círculo, tire o que já foi escrito.</li></ul>
      <p><b>Cuidado:</b> “12 fazem A e B” <b>inclui</b> quem faz os três. “12 fazem <b>só</b> A e B” não inclui.</p>` },
    { t: '↕️ Mínimo e máximo em comum', ini: 'às vezes, o problema não diz quantos estão nos dois grupos. Dá para achar os limites.', h: `
      <ul><li><b>Mínimo nos dois:</b> A + B − <b>total</b>. Se der negativo, o mínimo é zero.</li><li><b>Máximo nos dois:</b> o <b>menor</b> dos dois conjuntos.</li></ul>
      <p><b>Ex.:</b> de 20 pessoas, 15 falam inglês e 12 falam francês.</p>
      <ul><li>Mínimo: 15 + 12 − 20 = <b>7</b></li><li>Máximo: <b>12</b></li></ul>` }
  ],
  bizus: ['Elemento pertence; conjunto está contido.', '“Ou” junta; “e” cruza.', 'Contou duas vezes, tire uma.', 'Comece pelo centro.', 'Passou do total? O excesso se repete.'],
  jogos: [
    { id: 'xh-j1', tipo: 'liga', t: 'Qual palavra completa?', op: ['pertence', 'está contido'], itens: [
      { q: 'O número 2 … no conjunto dos pares', r: 0, e: 'É elemento e conjunto.' }, { q: 'O conjunto dos gatos … no dos animais', r: 1, e: 'É conjunto e conjunto.' }] },
    { id: 'xh-j2', tipo: 'liga', t: 'Qual é a operação?', op: ['União', 'Interseção', 'Diferença'], itens: [
      { q: 'Quem joga e canta', r: 1, e: '“E” é interseção.' }, { q: 'Quem joga ou canta', r: 0, e: '“Ou” é união.' }, { q: 'Quem joga e não canta', r: 2, e: 'Tira os que cantam.' }] },
    { id: 'xh-j3', tipo: 'liga', t: '20 leem, 15 pintam e 5 fazem os dois', op: ['15', '30'], itens: [
      { q: 'Quantos leem ou pintam?', r: 1, e: '20 + 15 − 5 = 30.' }, { q: 'Quantos só leem?', r: 0, e: '20 − 5 = 15.' }] },
    { id: 'xh-j4', tipo: 'liga', t: '9 fazem A e B; 4 fazem os três', op: ['4', '5'], itens: [
      { q: 'Quantos fazem só A e B?', r: 1, e: '9 − 4 = 5.' }, { q: 'Que número vai no centro?', r: 0, e: 'O centro são os três.' }] },
    { id: 'xh-j5', tipo: 'liga', t: 'De 10 pessoas, 8 correm e 6 nadam', op: ['4', '6'], itens: [
      { q: 'Mínimo que faz os dois', r: 0, e: '8 + 6 − 10 = 4.' }, { q: 'Máximo que faz os dois', r: 1, e: 'É o menor dos conjuntos.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['sim', 'Símbolos e subconjuntos'], ['ope', 'Operações'], ['doi', 'Dois conjuntos'], ['tre', 'Três conjuntos'], ['min', 'Mínimo e máximo em comum']],
  tec: [],
  cards: [
    { id: 'xh-c1', f: 'Pertence × está contido?', v: '• Pertence: <b>elemento</b><br>• Contido: <b>conjunto</b>' },
    { id: 'xh-c2', f: 'O vazio está contido em quais conjuntos?', v: 'Em <b>todos</b>' },
    { id: 'xh-c3', f: 'Quantos subconjuntos, com n elementos?', v: '<b>2ⁿ</b><br>Já conta o vazio' },
    { id: 'xh-c4', f: 'União × interseção?', v: '• União: <b>ou</b><br>• Interseção: <b>e</b>' },
    { id: 'xh-c5', f: 'O que é A − B?', v: 'Está em A e <b>não</b> está em B' },
    { id: 'xh-c6', f: 'União de dois conjuntos?', v: 'A + B − <b>os dois</b>' },
    { id: 'xh-c7', f: 'Como achar “nenhum”?', v: 'Total − <b>união</b>' },
    { id: 'xh-c8', f: 'Como achar “só A”?', v: 'A − <b>os dois</b>' },
    { id: 'xh-c9', f: 'União de três conjuntos?', v: 'Soma dos três − duplas <b>+ os três</b>' },
    { id: 'xh-c10', f: 'Como achar “exatamente dois”?', v: 'Soma das duplas − <b>3 × os três</b>' },
    { id: 'xh-c11', f: 'Mínimo em comum?', v: 'A + B − <b>total</b>' },
    { id: 'xh-c12', f: 'Máximo em comum?', v: 'O <b>menor</b> dos conjuntos' },
    { id: 'xh-c13', f: 'Quem está fora de A ∪ B?', v: 'Fora de A <b>e</b> fora de B' },
    { id: 'xh-c14', f: 'Como achar “só um dos dois”?', v: 'A + B − <b>2 × os dois</b>' },
    { id: 'xh-c15', f: 'A contido em B: quanto é A ∩ B?', v: '<b>A</b>' },
    { id: 'xh-c16', f: 'Só A, com três conjuntos?', v: 'A − duplas de A <b>+ os três</b>' }
  ],
  questoes: [
    { id: 'xh-ce01', b: 'Cebraspe', tipo: 'CE', s: 'sim', d: 2, k: 'xh-c2', q: 'O conjunto vazio está contido em qualquer conjunto.', gab: 'C', com: 'Ele não tem elemento que possa ficar <b>de fora</b>.' },
    { id: 'xh-ce02', b: 'Cebraspe', tipo: 'CE', s: 'ope', d: 3, k: 'xh-c5', pg: 'x', q: 'Para dois conjuntos A e B, as diferenças A − B e B − A são sempre iguais.', gab: 'E', x: ['sempre iguais', 'iguais somente se A = B'], com: '<b>O correto seria:</b> a primeira tem o que é <b>só de A</b>, e a segunda, o que é <b>só de B</b>.' },
    { id: 'xh-ce03', b: 'Cebraspe', tipo: 'CE', s: 'doi', d: 3, k: 'xh-c7', pg: 'k', q: 'De 100 pessoas, 60 leem jornal, 50 leem revista e 20 leem os dois. O número de pessoas que não leem nenhum dos dois é zero.', gab: 'E', x: ['zero', '10'], com: '<b>O correto seria:</b> a união tem 60 + 50 − 20 = 90, e 100 − 90 = <b>10</b>.' },
    { id: 'xh-ce04', b: 'Cebraspe', tipo: 'CE', s: 'doi', d: 2, k: 'xh-c8', q: 'Em um grupo, 40 pessoas falam inglês, 25 falam espanhol e 10 falam as duas línguas. Logo, 30 falam inglês e não falam espanhol.', gab: 'C', com: '40 − <b>10</b> = 30.' },
    { id: 'xh-ce05', b: 'Cebraspe', tipo: 'CE', s: 'tre', d: 3, k: 'xh-c9', pg: 'i', q: 'Para contar a união de três conjuntos, somam-se os três, subtraem-se as interseções dois a dois e, por fim, subtrai-se a interseção dos três.', gab: 'E', x: ['subtrai-se', 'soma-se'], com: '<b>O correto seria:</b> o centro foi somado 3 vezes e tirado 3 vezes. Falta <b>pôr uma de volta</b>.' },
    { id: 'xh-ce06', b: 'Cebraspe', tipo: 'CE', s: 'sim', d: 2, k: 'xh-c3', q: 'Um conjunto com 4 elementos tem 16 subconjuntos.', gab: 'C', com: '2⁴ = <b>16</b>, contando o vazio e o próprio conjunto.' },
    { id: 'xh-ce07', b: 'Cebraspe', tipo: 'CE', s: 'ope', d: 3, k: 'xh-c13', q: 'Quem não está na união de A e B está fora de A e também está fora de B.', gab: 'C', com: 'Bastaria estar em <b>um deles</b> para estar na união.' },
    { id: 'xh-ce08', b: 'Cebraspe', tipo: 'CE', s: 'min', d: 3, k: 'xh-c11', q: 'Em um grupo de 30 pessoas, 20 tocam violão e 18 cantam. Então, ao menos 8 fazem as duas coisas.', gab: 'C', com: '20 + 18 − <b>30</b> = 8.' },
    { id: 'xh-ce09', b: 'Cebraspe', tipo: 'CE', s: 'ope', d: 3, k: 'xh-c15', pg: 't', q: 'Se todo elemento de A está em B, então a interseção dos dois conjuntos é igual a B.', gab: 'E', x: ['igual a B', 'igual a A'], com: '<b>O correto seria:</b> o que há em comum é tudo o que está em <b>A</b>.' },
    { id: 'xh-fgv01', b: 'FGV', tipo: 'ME', s: 'tre', d: 3, k: 'xh-c9', pg: 'k-kkk', q: 'De 200 candidatos, 100 estudam Direito, 90 estudam Contabilidade e 80 estudam Economia. Estudam Direito e Contabilidade 40; Direito e Economia, 30; Contabilidade e Economia, 25; e as três, 10. Não estudam nenhuma das três:',
      alt: ['10 candidatos;', '15 candidatos;', '25 candidatos;', '95 candidatos;', '185 candidatos.'], gab: 1, com: 'A união é 270 − 95 + 10 = <b>185</b>.', ex: ['São os que estudam as três.', '', 'Esqueceu de somar de volta os 10.', 'É a soma das duplas.', 'São os que estudam ao menos uma.'] },
    { id: 'xh-fgv02', b: 'FGV', tipo: 'ME', s: 'doi', d: 3, k: 'xh-c14', pg: 'kkk-k', q: 'Em uma empresa com 80 empregados, todos fizeram o curso A ou o curso B. O curso A teve 55 deles, e o B teve 45. Fizeram só um dos cursos:',
      alt: ['20 empregados;', '25 empregados;', '35 empregados;', '60 empregados;', '80 empregados.'], gab: 3, com: 'Os dois: 55 + 45 − 80 = 20. Só um: 35 + 25 = <b>60</b>.', ex: ['São os que fizeram os dois.', 'São os que fizeram só o B.', 'São os que fizeram só o A.', '', 'São todos os empregados.'] },
    { id: 'xh-fgv03', b: 'FGV', tipo: 'ME', s: 'min', d: 3, k: 'xh-c12', pg: 'kk-kk', q: 'De 50 pessoas, 30 dirigem e 22 nadam. O maior número possível de pessoas que dirigem e nadam é:',
      alt: ['2;', '8;', '22;', '30;', '50.'], gab: 2, com: 'Todos os que nadam <b>podem</b> dirigir.', ex: ['É o menor número possível.', 'É a diferença entre os dois grupos.', '', 'Só 22 nadam.', 'É o total do grupo.'] },
    { id: 'xh-fgv04', b: 'FGV', tipo: 'ME', s: 'ope', d: 3, k: 'xh-c5', pg: '-kkkk', q: 'Entre os números naturais de 1 a 20, A reúne os múltiplos de 3, e B reúne os pares. A quantidade de elementos de A − B é:',
      alt: ['3;', '6;', '7;', '10;', '13.'], gab: 0, com: 'São <b>3, 9 e 15</b>, múltiplos de 3 que não são pares.', ex: ['', 'É o total de A.', 'É o total de B − A.', 'É o total de B.', 'É o total da união.'] },
    { id: 'xh-fgv05', b: 'FGV', tipo: 'ME', s: 'tre', d: 3, k: 'xh-c10', pg: 'kkkk-', q: 'Em uma pesquisa sobre os sucos A, B e C, 30 pessoas gostam de A e B, 20 gostam de A e C, 15 gostam de B e C, e 5 gostam dos três. Gostam de exatamente dois sucos:',
      alt: ['5 pessoas;', '10 pessoas;', '15 pessoas;', '25 pessoas;', '50 pessoas.'], gab: 4, com: 'Tire os 5 de cada dupla: 25 + 15 + 10 = <b>50</b>.', ex: ['São as que gostam dos três.', 'Contou só a dupla B e C.', 'Contou só a dupla A e C.', 'Contou só a dupla A e B.', ''] },
    { id: 'xh-fgv06', b: 'FGV', tipo: 'ME', s: 'sim', d: 3, k: 'xh-c3', pg: 'k-kkk', q: 'Um chefe tem 5 servidores e pode formar uma equipe de qualquer tamanho, com pelo menos um deles. O número de equipes possíveis é:',
      alt: ['25;', '31;', '32;', '64;', '120.'], gab: 1, com: '2⁵ = 32, menos a <b>equipe vazia</b>.', ex: ['Fez 5 × 5.', '', 'Contou a equipe vazia.', 'Usou 6 servidores.', 'Contou as filas possíveis com os cinco.'] },
    { id: 'xh-fgv07', b: 'FGV', tipo: 'ME', s: 'doi', d: 3, k: 'xh-c6', pg: 'kkk-k', q: 'Em um bairro, 70% das famílias têm carro, 45% têm moto e 10% não têm nenhum dos dois. As famílias que têm carro e moto são:',
      alt: ['5%;', '10%;', '15%;', '25%;', '45%.'], gab: 3, com: 'A união é 90%: 70 + 45 − <b>90</b> = 25.', ex: ['Usou união de 110%.', 'São as que não têm nenhum.', 'Usou união de 100%.', '', 'São todas as que têm moto.'] },
    { id: 'xh-fcc01', b: 'FCC', tipo: 'ME', s: 'doi', d: 2, k: 'xh-c7', pg: '-kkkk', q: 'De 35 alunos, 20 jogam futebol, 18 jogam vôlei e 6 jogam os dois. O número de alunos que não jogam nenhum é',
      alt: ['3.', '6.', '9.', '26.', '32.'], gab: 0, com: 'A união é 20 + 18 − 6 = 32, e 35 − <b>32</b> = 3.', ex: ['', 'São os que jogam os dois.', 'Tirou os 6 duas vezes.', 'São os que jogam só um dos esportes.', 'São os que jogam ao menos um.'] },
    { id: 'xh-fcc02', b: 'FCC', tipo: 'ME', s: 'ope', d: 2, k: 'xh-c4', pg: 'x-xxx', q: 'A reúne os números pares positivos menores que 10. B reúne os números 4, 8 e 12. A interseção de A e B reúne',
      alt: ['só os números 2 e 6.', 'só os números 4 e 8.', 'só o número 12.', 'os números 2, 4, 6, 8 e 12.', 'nenhum número.'], gab: 1, com: 'A tem 2, 4, 6 e 8. Em comum ficam só <b>dois números</b>.', ex: ['É a diferença A − B.', '', 'É a diferença B − A.', 'É a união.', 'Há elementos em comum.'] },
    { id: 'xh-fcc03', b: 'FCC', tipo: 'ME', s: 'sim', d: 1, k: 'xh-c1', pg: 'cccc-', q: 'Para dizer que um elemento faz parte de um conjunto, usa-se a relação de',
      alt: ['inclusão, ou “está contido”.', 'união.', 'interseção.', 'igualdade.', 'pertinência, ou “pertence”.'], gab: 4, com: 'Ela liga <b>elemento</b> a conjunto.', ex: ['Liga um conjunto a outro conjunto.', 'É uma operação entre conjuntos.', 'É uma operação entre conjuntos.', 'Compara dois conjuntos com os mesmos elementos.', ''] },
    { id: 'xh-fcc04', b: 'FCC', tipo: 'ME', s: 'tre', d: 3, k: 'xh-c16', pg: 'kk-kk', q: 'Em um clube, 50 sócios praticam natação. Desses, 18 praticam também tênis, 12 praticam também judô e 7 praticam os três. Praticam só natação',
      alt: ['13.', '20.', '27.', '32.', '38.'], gab: 2, com: 'Só com tênis, 11; só com judô, 5; os três, 7. E 50 − <b>23</b> = 27.', ex: ['Tirou os 7 mais uma vez.', 'Esqueceu de somar os 7 de volta.', '', 'Tirou só os que praticam tênis.', 'Tirou só os que praticam judô.'] },
    { id: 'xh-fcc05', b: 'FCC', tipo: 'ME', s: 'min', d: 3, k: 'xh-c11', pg: 'kkk-k', q: 'De 40 turistas, 28 falam inglês e 25 falam espanhol. O menor número possível de turistas que falam as duas línguas é',
      alt: ['0.', '3.', '12.', '13.', '25.'], gab: 3, com: '28 + 25 = 53, que passa do total em <b>13</b>.', ex: ['A soma passa de 40; logo, alguém se repete.', 'É a diferença entre os dois grupos.', 'São os que não falam inglês.', '', 'É o maior número possível.'] },
    { id: 'xh-fcc06', b: 'FCC', tipo: 'ME', s: 'doi', d: 3, k: 'xh-c6', pg: 'k-kkk', q: 'Os 60 membros de um clube leem o jornal A ou o jornal B. Leem A 42 deles, e 15 leem os dois. Leem B',
      alt: ['18.', '33.', '42.', '45.', '57.'], gab: 1, com: '60 = 42 + B − 15, e B = <b>33</b>.', ex: ['São os que leem só B.', '', 'São os que leem A.', 'São os que leem só um dos jornais.', 'Somou os 42 e os 15.'] },
    { id: 'xh-fcc07', b: 'FCC', tipo: 'ME', s: 'ope', d: 2, k: 'xh-c5', pg: 'cc-cc', q: 'A diferença A − B é formada pelos elementos que',
      alt: ['estão em A ou em B.', 'estão em A e em B.', 'estão em A e não estão em B.', 'não estão em A nem em B.', 'estão em B e não estão em A.'], gab: 2, com: 'Tira-se de A tudo o que também está em <b>B</b>.', ex: ['É a união.', 'É a interseção.', '', 'É o complementar da união.', 'É a diferença B − A.'] },
    { id: 'xh-fcc08', b: 'FCC', tipo: 'ME', s: 'sim', d: 3, k: 'xh-c3', pg: 'kkkk-', q: 'O número de subconjuntos de um conjunto com 6 elementos, incluindo o vazio, é',
      alt: ['12.', '32.', '36.', '63.', '64.'], gab: 4, com: '2⁶ = <b>64</b>.', ex: ['Fez 2 × 6.', 'Usou 5 elementos.', 'Fez 6 × 6.', 'Tirou o conjunto vazio.', ''] }
  ]
});
