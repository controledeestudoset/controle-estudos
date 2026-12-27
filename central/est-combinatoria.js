/* Central de Estudos — Estatística › Análise combinatória. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'est-combinatoria', revisado: '2026-12-27',
  fontes: 'Regras de contagem em resumo nosso, conferidas em material de estudo; situações e contas próprias',
  resumo: [
    { t: '🧮 Princípio da contagem', ini: 'análise combinatória é contar de quantas formas algo pode acontecer, sem escrever uma por uma.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ligação</th><th>Conta</th><th>Exemplo</th></tr></thead><tbody>
      <tr><td>Uma escolha <b>e</b> outra</td><td><b>Multiplica</b></td><td>2 sucos e 3 lanches: 2 × 3 = <b>6</b></td></tr>
      <tr><td>Uma escolha <b>ou</b> outra</td><td><b>Soma</b></td><td>2 sucos ou 3 chás: 2 + 3 = <b>5</b></td></tr></tbody></table></div>
      <p><b>Pode repetir?</b> Isso muda a conta.</p>
      <ul><li>Dois algarismos, <b>com</b> repetição: 10 × 10 = <b>100</b>.</li><li>Dois algarismos <b>diferentes</b>: 10 × 9 = <b>90</b>.</li></ul>
      <p><b>Dica:</b> comece pela posição que tem <b>restrição</b>.</p>` },
    { t: '🚶 Permutação', ini: 'permutar é trocar a ordem de todos os elementos, como em uma fila.', h: `
      <p><b>Permutação de n elementos: n!</b></p>
      <p><b>Fatorial:</b> multiplica do número até o 1. Exemplo: 3! = 3 × 2 × 1 = <b>6</b>. Por convenção, 0! = <b>1</b>.</p>
      <p><b>Elementos que ficam juntos:</b></p>
      <ul><li>conte o grupo como <b>um só</b>;</li><li>multiplique pelas trocas <b>dentro</b> do grupo.</li></ul>
      <p><b>Exemplo:</b> 4 pessoas na fila, com Ana e Bia juntas. São 3 blocos: 3! = 6. Dentro do par: 2! = 2. Total: 6 × 2 = <b>12</b>.</p>` },
    { t: '🥇 Arranjo: a ordem importa', ini: 'às vezes escolhemos só alguns elementos. Se trocar a ordem cria um resultado novo, é arranjo.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Pergunta</th><th>Tipo</th></tr></thead><tbody>
      <tr><td>Trocar a ordem <b>muda</b> o resultado?</td><td><b>Arranjo</b></td></tr>
      <tr><td>Trocar a ordem <b>não muda</b> nada?</td><td><b>Combinação</b></td></tr></tbody></table></div>
      <p><b>Conta do arranjo:</b> multiplique as opções, tirando uma a cada vez.</p>
      <p><b>Exemplo:</b> diretor e vice, entre 5 pessoas: 5 × 4 = <b>20</b>.</p>
      <p><b>Fórmula:</b> n! ÷ (n − p)!</p>
      <p><b>Sinais de arranjo:</b> cargos diferentes, pódio e senha sem repetir algarismo.</p>` },
    { t: '👥 Combinação: a ordem não importa', ini: 'em um grupo sem cargos, tanto faz quem foi chamado primeiro. O grupo é o mesmo.', h: `
      <p><b>Fórmula:</b> n! ÷ [p! × (n − p)!]</p>
      <p><b>Jeito rápido:</b> faça o arranjo e <b>divida por p!</b></p>
      <p><b>Exemplo:</b> 3 pessoas entre 5: (5 × 4 × 3) ÷ (3 × 2 × 1) = 60 ÷ 6 = <b>10</b>.</p>
      <p><b>Complementar:</b> escolher quem <b>entra</b> é escolher quem <b>sai</b>. Por isso, C(5, 2) = C(5, 3).</p>
      <p><b>"Pelo menos um":</b> total <b>menos</b> os grupos com nenhum.</p>
      <p><b>Dois grupos:</b> calcule cada combinação e <b>multiplique</b>.</p>` },
    { t: '🔁 Casos especiais', ini: 'algumas situações têm conta própria: letras repetidas, mesa redonda e objetos iguais.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Caso</th><th>Conta</th></tr></thead><tbody>
      <tr><td><b>Letras repetidas</b></td><td>n! ÷ fatorial de cada <b>repetição</b></td></tr>
      <tr><td><b>Mesa redonda</b></td><td><b>(n − 1)!</b></td></tr>
      <tr><td><b>Itens iguais</b> entre grupos</td><td>C(itens + grupos − 1, grupos − 1)</td></tr></tbody></table></div>
      <p><b>Anagramas de OVO:</b> 3! ÷ 2! = <b>3</b>, pois o O aparece duas vezes.</p>
      <p><b>Mesa com 4 pessoas:</b> 3! = <b>6</b>. Girar a mesa não cria posição nova.</p>
      <p><b>4 canetas iguais para 2 pessoas:</b> C(5, 1) = <b>5</b>. Alguém pode ficar sem nenhuma.</p>` }
  ],
  bizus: ['E multiplica; OU soma.', 'Todos em fila: fatorial.', 'Tem cargo? A ordem importa.', 'Comissão sem cargo: combinação.', 'Mesa redonda: tire um e faça o fatorial.'],
  jogos: [
    { id: 'wk-j1', tipo: 'liga', t: 'Multiplica ou soma?', op: ['Multiplica', 'Soma'], itens: [
      { q: 'Escolher uma blusa e uma saia', r: 0, e: 'Uma escolha e outra.' }, { q: 'Escolher um ônibus ou um trem', r: 1, e: 'Uma escolha ou outra.' }] },
    { id: 'wk-j2', tipo: 'liga', t: 'Quanto vale?', op: ['1', '6', '24'], itens: [
      { q: '3!', r: 1, e: '3 × 2 × 1.' }, { q: '4!', r: 2, e: '4 × 3 × 2 × 1.' }, { q: '0!', r: 0, e: 'É uma convenção.' }] },
    { id: 'wk-j3', tipo: 'liga', t: 'A ordem importa?', op: ['Importa', 'Não importa'], itens: [
      { q: 'Primeiro, segundo e terceiro lugar', r: 0, e: 'Trocar muda o pódio.' }, { q: 'Três frutas para uma salada', r: 1, e: 'A salada é a mesma.' }] },
    { id: 'wk-j4', tipo: 'liga', t: 'Como resolver?', op: ['Total menos nenhum', 'Combinação direta'], itens: [
      { q: 'Grupos com pelo menos uma mulher', r: 0, e: 'Tire os grupos só de homens.' }, { q: 'Grupos de 2 pessoas, sem condição', r: 1, e: 'Basta uma combinação.' }] },
    { id: 'wk-j5', tipo: 'liga', t: 'Qual é o caso?', op: ['Letras repetidas', 'Mesa redonda', 'Itens iguais'], itens: [
      { q: 'Anagramas de BANANA', r: 0, e: 'O A e o N se repetem.' }, { q: 'Dividir 5 balas iguais entre 2 crianças', r: 2, e: 'Só importa quantas cada uma recebe.' }, { q: 'Sentar 7 pessoas em círculo', r: 1, e: 'Girar não muda a posição.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['pfc', 'Princípio da contagem'], ['per', 'Permutação'], ['arr', 'Arranjo'], ['com', 'Combinação'], ['esp', 'Casos especiais']],
  tec: [],
  cards: [
    { id: 'wk-c1', f: 'Escolha com "e": qual é a conta?', v: '<b>Multiplicar</b>' },
    { id: 'wk-c2', f: 'Escolha com "ou": qual é a conta?', v: '<b>Somar</b>' },
    { id: 'wk-c3', f: 'Senha com e sem repetição?', v: '• Com: 10 × <b>10</b> × 10<br>• Sem: 10 × <b>9</b> × 8' },
    { id: 'wk-c4', f: 'Quantas filas com n pessoas?', v: '<b>n!</b>' },
    { id: 'wk-c5', f: 'E se dois ficam juntos na fila?', v: '• Conte o par como <b>um</b><br>• Multiplique por <b>2!</b>' },
    { id: 'wk-c6', f: 'Arranjo × combinação?', v: '• Arranjo: a ordem <b>importa</b><br>• Combinação: <b>não importa</b>' },
    { id: 'wk-c7', f: 'Como calcular o arranjo?', v: 'Multiplicar, tirando <b>uma opção</b> a cada vez' },
    { id: 'wk-c8', f: 'Como calcular a combinação?', v: 'Arranjo <b>÷ p!</b>' },
    { id: 'wk-c9', f: 'Por que C(5, 2) = C(5, 3)?', v: 'Escolher quem <b>entra</b> é escolher quem <b>sai</b>' },
    { id: 'wk-c10', f: 'Como contar "pelo menos um"?', v: 'Total <b>−</b> nenhum' },
    { id: 'wk-c11', f: 'Anagrama com letra repetida?', v: 'n! <b>÷</b> fatorial das repetições' },
    { id: 'wk-c12', f: 'Quantas formas em mesa redonda?', v: '<b>(n − 1)!</b>' },
    { id: 'wk-c13', f: 'Como dividir itens iguais entre grupos?', v: 'C(itens + grupos <b>− 1</b>, grupos <b>− 1</b>)' }
  ],
  questoes: [
    { id: 'wk-ce01', b: 'Cebraspe', tipo: 'CE', s: 'pfc', d: 2, k: 'wk-c1', q: 'Um restaurante oferece 3 pratos e 4 sobremesas. Há 12 formas de escolher um prato e uma sobremesa.', gab: 'C', com: 'Uma escolha <b>e</b> outra: 3 × 4 = 12.' },
    { id: 'wk-ce02', b: 'Cebraspe', tipo: 'CE', s: 'pfc', d: 3, k: 'wk-c3', pg: 'k', q: 'Com os algarismos de 0 a 9, podendo haver repetição e começar por zero, é possível formar 720 senhas de três algarismos.', gab: 'E', x: ['720', '1.000'], com: '<b>O correto seria:</b> são 10 × 10 × 10. O resultado 720 vale para algarismos <b>diferentes</b>.' },
    { id: 'wk-ce03', b: 'Cebraspe', tipo: 'CE', s: 'per', d: 2, k: 'wk-c4', q: 'Quatro livros diferentes podem ser postos lado a lado em uma prateleira de 24 maneiras.', gab: 'C', com: '4! = 4 × 3 × 2 × 1 = <b>24</b>.' },
    { id: 'wk-ce04', b: 'Cebraspe', tipo: 'CE', s: 'esp', d: 3, k: 'wk-c11', pg: 'k', q: 'A palavra CASA tem 24 anagramas.', gab: 'E', x: ['24', '12'], com: '<b>O correto seria:</b> a letra A aparece duas vezes: 4! ÷ 2! = <b>12</b>.' },
    { id: 'wk-ce05', b: 'Cebraspe', tipo: 'CE', s: 'arr', d: 2, k: 'wk-c6', q: 'A escolha de presidente e vice-presidente entre 10 pessoas é um arranjo, pois a ordem importa.', gab: 'C', com: 'Trocar as pessoas de cargo cria <b>outro</b> resultado.' },
    { id: 'wk-ce06', b: 'Cebraspe', tipo: 'CE', s: 'com', d: 3, k: 'wk-c6', pg: 'c', q: 'A escolha de três pessoas para uma comissão, todas com a mesma função, é um caso de arranjo.', gab: 'E', x: ['arranjo', 'combinação'], com: '<b>O correto seria:</b> sem cargos diferentes, a ordem <b>não importa</b>.' },
    { id: 'wk-ce07', b: 'Cebraspe', tipo: 'CE', s: 'com', d: 2, k: 'wk-c8', q: 'Com 6 fiscais, é possível formar 15 duplas diferentes.', gab: 'C', com: '(6 × 5) ÷ 2 = <b>15</b>.' },
    { id: 'wk-ce08', b: 'Cebraspe', tipo: 'CE', s: 'com', d: 3, k: 'wk-c9', q: 'O número de grupos de 3 pessoas escolhidas entre 10 é igual ao número de grupos de 7 pessoas escolhidas entre as mesmas 10.', gab: 'C', com: 'Ao escolher 3 para entrar, escolhem-se <b>7 para sair</b>.' },
    { id: 'wk-ce09', b: 'Cebraspe', tipo: 'CE', s: 'esp', d: 3, k: 'wk-c12', pg: 'k', q: 'Cinco pessoas podem sentar-se ao redor de uma mesa redonda de 120 formas, se só importa a posição de cada uma em relação às outras.', gab: 'E', x: ['120', '24'], com: '<b>O correto seria:</b> a conta é (5 − 1)! = 4! = <b>24</b>. O resultado 120 vale para uma <b>fila</b>.' },
    { id: 'wk-fgv01', b: 'FGV', tipo: 'ME', s: 'pfc', d: 3, k: 'wk-c1', pg: 'kk-kk', q: 'Um código tem duas vogais diferentes, seguidas de dois algarismos quaisquer, que podem se repetir. A ordem importa, e há 5 vogais. O número de códigos possíveis é:',
      alt: ['1.000;', '1.800;', '2.000;', '2.250;', '2.500.'], gab: 2, com: '5 × 4 × 10 × 10 = <b>2.000</b>.', ex: ['Ignorou a ordem das vogais.', 'Proibiu repetir algarismos.', '', 'Repetiu vogais e proibiu repetir algarismos.', 'Permitiu repetir vogais.'] },
    { id: 'wk-fgv02', b: 'FGV', tipo: 'ME', s: 'per', d: 3, k: 'wk-c5', pg: 'k-kkk', q: 'Cinco processos diferentes serão postos em uma fila. Dois deles tratam do mesmo contribuinte e devem ficar juntos. O número de filas possíveis é:',
      alt: ['24;', '48;', '60;', '96;', '120.'], gab: 1, com: 'O par vira um bloco: 4! × 2! = 24 × 2 = <b>48</b>.', ex: ['Esqueceu a troca dentro do par.', '', 'Dividiu 5! por 2.', 'Multiplicou por 4, e não por 2.', 'Ignorou a condição.'] },
    { id: 'wk-fgv03', b: 'FGV', tipo: 'ME', s: 'arr', d: 3, k: 'wk-c7', pg: 'kkk-k', q: 'Entre 8 servidores, serão escolhidos um chefe, um substituto e um secretário, sem acúmulo de funções. O número de escolhas possíveis é:',
      alt: ['24;', '56;', '112;', '336;', '512.'], gab: 3, com: '8 × 7 × 6 = <b>336</b>.', ex: ['Multiplicou 8 por 3.', 'Usou combinação, mas as funções são diferentes.', 'Dividiu 336 por 3.', '', 'Permitiu acumular funções.'] },
    { id: 'wk-fgv04', b: 'FGV', tipo: 'ME', s: 'com', d: 3, k: 'wk-c8', pg: 'kk-kk', q: 'Uma equipe terá 2 auditores, escolhidos entre 5, e 1 analista, escolhido entre 4. O número de equipes possíveis é:',
      alt: ['14;', '20;', '40;', '80;', '84.'], gab: 2, com: 'C(5, 2) × 4 = 10 × 4 = <b>40</b>.', ex: ['Somou 10 e 4.', 'Contou só um auditor.', '', 'Contou a ordem dos auditores.', 'Escolheu 3 entre as 9 pessoas, sem separar.'] },
    { id: 'wk-fgv05', b: 'FGV', tipo: 'ME', s: 'com', d: 3, k: 'wk-c10', pg: 'kk-kk', q: 'De um setor com 4 homens e 3 mulheres, será formado um grupo de 3 pessoas com pelo menos uma mulher. O número de grupos possíveis é:',
      alt: ['4;', '18;', '31;', '34;', '35.'], gab: 2, com: 'Total C(7, 3) = 35, menos os grupos só de homens, C(4, 3) = 4. Restam <b>31</b>.', ex: ['São os grupos só de homens.', 'São os grupos com exatamente uma mulher.', '', 'Tirou os grupos só de mulheres.', 'É o total, sem a condição.'] },
    { id: 'wk-fgv06', b: 'FGV', tipo: 'ME', s: 'esp', d: 3, k: 'wk-c11', pg: '-kkkk', q: 'O número de anagramas da palavra ARARA é:',
      alt: ['10;', '20;', '30;', '60;', '120.'], gab: 0, com: 'O A aparece 3 vezes, e o R, 2: 5! ÷ (3! × 2!) = 120 ÷ 12 = <b>10</b>.', ex: ['', 'Dividiu só por 3!.', 'Dividiu por 2! duas vezes.', 'Dividiu só por 2!.', 'Ignorou as repetições.'] },
    { id: 'wk-fgv07', b: 'FGV', tipo: 'ME', s: 'esp', d: 3, k: 'wk-c13', pg: 'kkk-k', q: 'Seis cópias iguais de um manual serão divididas entre 3 setores. Um setor pode ficar sem nenhuma. O número de divisões possíveis é:',
      alt: ['10;', '18;', '20;', '28;', '729.'], gab: 3, com: 'C(6 + 3 − 1, 3 − 1) = C(8, 2) = <b>28</b>.', ex: ['Exigiu ao menos uma cópia por setor.', 'Multiplicou 6 por 3.', 'Calculou C(6, 3).', '', 'Tratou as cópias como diferentes.'] },
    { id: 'wk-fcc01', b: 'FCC', tipo: 'ME', s: 'pfc', d: 2, k: 'wk-c1', pg: 'kkk-k', q: 'Com 5 camisas, 4 calças e 2 pares de sapatos, o número de conjuntos com uma peça de cada tipo é',
      alt: ['11.', '20.', '22.', '40.', '80.'], gab: 3, com: '5 × 4 × 2 = <b>40</b>.', ex: ['Somou as opções.', 'Esqueceu os sapatos.', 'Somou 2, em vez de multiplicar.', '', 'Multiplicou por 2 mais uma vez.'] },
    { id: 'wk-fcc02', b: 'FCC', tipo: 'ME', s: 'per', d: 2, k: 'wk-c4', pg: 'kkk-k', q: 'O número de filas diferentes que 5 pessoas podem formar é',
      alt: ['5.', '15.', '25.', '120.', '3.125.'], gab: 3, com: '5! = 5 × 4 × 3 × 2 × 1 = <b>120</b>.', ex: ['É o número de pessoas.', 'Somou de 1 a 5.', 'Calculou 5 × 5.', '', 'Permitiu repetir pessoas.'] },
    { id: 'wk-fcc03', b: 'FCC', tipo: 'ME', s: 'arr', d: 3, k: 'wk-c7', pg: 'kk-kk', q: 'Seis atletas disputam uma prova, sem empate. O número de formas de distribuir ouro, prata e bronze é',
      alt: ['18.', '20.', '120.', '216.', '720.'], gab: 2, com: '6 × 5 × 4 = <b>120</b>.', ex: ['Multiplicou 6 por 3.', 'Usou combinação, mas as medalhas são diferentes.', '', 'Permitiu repetir o atleta.', 'Ordenou os seis atletas.'] },
    { id: 'wk-fcc04', b: 'FCC', tipo: 'ME', s: 'com', d: 2, k: 'wk-c8', pg: 'kk-kk', q: 'Em uma reunião com 7 pessoas, cada uma cumprimentou todas as outras uma única vez. O número de cumprimentos foi',
      alt: ['7.', '14.', '21.', '42.', '49.'], gab: 2, com: 'C(7, 2) = (7 × 6) ÷ 2 = <b>21</b>.', ex: ['É o número de pessoas.', 'Multiplicou 7 por 2.', '', 'Contou cada cumprimento duas vezes.', 'Calculou 7 × 7.'] },
    { id: 'wk-fcc05', b: 'FCC', tipo: 'ME', s: 'com', d: 3, k: 'wk-c8', pg: 'k-kkk', q: 'Há 6 pontos diferentes em uma circunferência. O número de triângulos com vértices em três desses pontos é',
      alt: ['18.', '20.', '60.', '120.', '216.'], gab: 1, com: 'C(6, 3) = (6 × 5 × 4) ÷ 6 = <b>20</b>.', ex: ['Multiplicou 6 por 3.', '', 'Dividiu por 2, e não por 6.', 'Contou a ordem dos vértices.', 'Permitiu repetir o ponto.'] },
    { id: 'wk-fcc06', b: 'FCC', tipo: 'ME', s: 'arr', d: 2, k: 'wk-c6', pg: 'c-ccc', q: 'O que distingue o arranjo simples da combinação simples é',
      alt: ['o número total de elementos.', 'a importância da ordem.', 'o uso de letras.', 'o tamanho do grupo escolhido.', 'a repetição dos elementos.'], gab: 1, com: 'No arranjo, trocar a <b>posição</b> gera um caso novo.', ex: ['Ele pode ser o mesmo nos dois.', '', 'Ambos servem para qualquer elemento.', 'Ele pode ser o mesmo nos dois.', 'Nenhum dos dois permite repetir.'] },
    { id: 'wk-fcc07', b: 'FCC', tipo: 'ME', s: 'esp', d: 3, k: 'wk-c12', pg: 'kk-kk', q: 'Seis pessoas vão sentar-se ao redor de uma mesa redonda. Se só importa a posição relativa, o número de formas é',
      alt: ['6.', '36.', '120.', '360.', '720.'], gab: 2, com: '(6 − 1)! = 5! = <b>120</b>.', ex: ['É o número de pessoas.', 'Calculou 6 × 6.', '', 'Dividiu 6! por 2.', 'Tratou a mesa como fila.'] },
    { id: 'wk-fcc08', b: 'FCC', tipo: 'ME', s: 'pfc', d: 1, k: 'wk-c2', pg: 'k-kkk', q: 'Para uma viagem, há 3 horários de ônibus e 2 de trem. A pessoa usará só um transporte. O número de escolhas é',
      alt: ['1.', '5.', '6.', '8.', '9.'], gab: 1, com: 'Ônibus <b>ou</b> trem: 3 + 2 = 5.', ex: ['Subtraiu as opções.', '', 'Multiplicou, mas ela usará só um.', 'Calculou 2 × 2 × 2.', 'Calculou 3 × 3.'] }
  ]
});
