/* Central de Estudos — Economia e Finanças Públicas › Modelos clássico, keynesiano e IS-LM. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'eco-modelos', revisado: '2026-12-27',
  fontes: 'Modelos clássico, keynesiano, IS-LM e IS-LM-BP em resumo nosso, conferidos em material de estudo; situações e contas próprias',
  resumo: [
    { t: '🏛️ Modelo clássico', ini: 'para os clássicos, o mercado se ajusta sozinho. Se algo sobra, o preço cai até vender.', h: `
      <ul><li>Preços e salários são <b>flexíveis</b>.</li><li>A economia tende ao <b>pleno emprego</b>.</li><li><b>Lei de Say:</b> a <b>oferta</b> cria a sua própria demanda.</li></ul>
      <p><b>Teoria quantitativa da moeda: M × V = P × Y</b></p>
      <p>M é a moeda, V é a velocidade com que ela circula, P são os preços, e Y é o produto.</p>
      <p><b>Exemplo:</b> M = 200, V = 5 e Y = 500. P = 1.000 ÷ 500 = <b>2</b>.</p>
      <p><b>Com V e Y fixos,</b> mais moeda só traz <b>preços maiores</b>. O produto não muda: a moeda é <b>neutra</b>.</p>` },
    { t: '🛒 Modelo keynesiano', ini: 'para Keynes, quem puxa a economia é a demanda. Se ninguém compra, a fábrica para, mesmo com gente querendo trabalhar.', h: `
      <p><b>A demanda determina a renda</b>, e pode haver equilíbrio <b>com desemprego</b>.</p>
      <p><b>Propensão marginal a consumir (c):</b> parte de cada real a mais de renda que vai para o <b>consumo</b>. O resto é poupado.</p>
      <p><b>Multiplicador = 1 ÷ (1 − c)</b></p>
      <p><b>Exemplo:</b> c = 0,8. Multiplicador: 1 ÷ 0,2 = <b>5</b>. Um gasto a mais de 10 eleva a renda em <b>50</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Se sobe</th><th>O multiplicador</th></tr></thead><tbody>
      <tr><td>Propensão a <b>consumir</b></td><td><b>Sobe</b></td></tr>
      <tr><td>Imposto sobre a renda</td><td><b>Cai</b></td></tr>
      <tr><td>Propensão a <b>importar</b></td><td><b>Cai</b></td></tr></tbody></table></div>
      <p><b>Por que cai?</b> Parte do dinheiro sai do giro: vai para o governo ou para fora do país.</p>` },
    { t: '✂️ IS-LM', ini: 'este modelo junta duas perguntas: quanto se produz e qual é a taxa de juros.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>IS</th><th>LM</th></tr></thead><tbody>
      <tr><td><b>Mercado</b></td><td>De <b>bens</b></td><td>De <b>moeda</b></td></tr>
      <tr><td><b>Inclinação</b></td><td><b>Desce</b></td><td><b>Sobe</b></td></tr>
      <tr><td><b>Quem desloca</b></td><td>Política <b>fiscal</b></td><td>Política <b>monetária</b></td></tr></tbody></table></div>
      <p><b>Políticas expansionistas, no caso comum:</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Política</th><th>Renda</th><th>Juros</th></tr></thead><tbody>
      <tr><td><b>Fiscal</b> (mais gasto)</td><td>Sobe</td><td><b>Sobem</b></td></tr>
      <tr><td><b>Monetária</b> (mais moeda)</td><td>Sobe</td><td><b>Caem</b></td></tr></tbody></table></div>
      <p><b>Efeito deslocamento</b> (crowding out): o gasto do governo sobe os juros, e isso <b>reduz o investimento privado</b>.</p>` },
    { t: '🧗 Casos extremos', ini: 'em situações extremas, uma das políticas perde toda a força.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Armadilha da liquidez</th><th>Caso clássico</th></tr></thead><tbody>
      <tr><td><b>LM</b></td><td><b>Horizontal</b></td><td><b>Vertical</b></td></tr>
      <tr><td><b>Fiscal</b></td><td>Efeito <b>máximo</b></td><td><b>Nenhum</b> na renda</td></tr>
      <tr><td><b>Monetária</b></td><td><b>Nenhum</b> efeito</td><td>Efeito <b>máximo</b></td></tr></tbody></table></div>
      <p><b>Armadilha da liquidez:</b> os juros já estão muito baixos. As pessoas <b>guardam</b> toda moeda a mais, e os juros não caem.</p>
      <p><b>Caso clássico:</b> a demanda por moeda não reage aos juros. O gasto do governo <b>expulsa</b> o mesmo valor de investimento privado.</p>` },
    { t: '🌐 Economia aberta', ini: 'quando o dinheiro cruza a fronteira com liberdade, ele corre para onde os juros são maiores.', h: `
      <p><b>Com capital livre</b> para entrar e sair, em uma economia pequena, os juros internos seguem os de fora. Então, a força da política depende do <b>câmbio</b>:</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Câmbio</th><th>Fiscal</th><th>Monetária</th></tr></thead><tbody>
      <tr><td><b>Fixo</b></td><td><b>Funciona</b></td><td>Não funciona</td></tr>
      <tr><td><b>Flutuante</b></td><td>Não funciona</td><td><b>Funciona</b></td></tr></tbody></table></div>
      <p><b>Por que a monetária falha no câmbio fixo?</b></p>
      <ul><li>Mais moeda pressiona os juros para baixo.</li><li>O capital sai, e o câmbio ameaça subir.</li><li>O Banco Central <b>vende dólares</b> para segurar o câmbio e, ao vender, <b>recolhe</b> a moeda que tinha posto.</li></ul>
      <p>Esse modelo se chama <b>Mundell-Fleming</b>, ou IS-LM-BP.</p>` }
  ],
  bizus: ['Clássico: a oferta manda. Keynes: a demanda manda.', 'Multiplicador: um sobre o que se poupa.', 'IS bens e fiscal; LM moeda e monetária.', 'LM deitada: fiscal. LM em pé: monetária.', 'Fixo com fiscal; flutuante com monetária.'],
  jogos: [
    { id: 'yg-j1', tipo: 'liga', t: 'Clássico ou keynesiano?', op: ['Clássico', 'Keynesiano'], itens: [
      { q: 'A oferta cria a sua demanda', r: 0, e: 'É a lei de Say.' }, { q: 'Pode haver equilíbrio com desemprego', r: 1, e: 'Basta faltar demanda.' }, { q: 'Os salários são flexíveis', r: 0, e: 'Eles se ajustam até o pleno emprego.' }] },
    { id: 'yg-j2', tipo: 'liga', t: 'Quanto vale o multiplicador?', op: ['2', '4', '10'], itens: [
      { q: 'c = 0,75', r: 1, e: '1 ÷ 0,25.' }, { q: 'c = 0,5', r: 0, e: '1 ÷ 0,5.' }, { q: 'c = 0,9', r: 2, e: '1 ÷ 0,1.' }] },
    { id: 'yg-j3', tipo: 'liga', t: 'Qual curva se desloca?', op: ['IS', 'LM'], itens: [
      { q: 'O governo gasta mais', r: 0, e: 'É política fiscal.' }, { q: 'O Banco Central compra títulos', r: 1, e: 'É política monetária.' }] },
    { id: 'yg-j4', tipo: 'liga', t: 'Qual política funciona?', op: ['Fiscal', 'Monetária'], itens: [
      { q: 'LM horizontal', r: 0, e: 'É a armadilha da liquidez.' }, { q: 'LM vertical', r: 1, e: 'É o caso clássico.' }] },
    { id: 'yg-j5', tipo: 'liga', t: 'O capital é livre. Qual política funciona?', op: ['Fiscal', 'Monetária'], itens: [
      { q: 'Câmbio flutuante', r: 1, e: 'O câmbio ajuda a monetária.' }, { q: 'Câmbio fixo', r: 0, e: 'A monetária perde a força.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['cla', 'Modelo clássico'], ['key', 'Modelo keynesiano'], ['ilm', 'IS-LM'], ['ext', 'Casos extremos'], ['abe', 'Economia aberta']],
  tec: [],
  cards: [
    { id: 'yg-c1', f: 'O que diz a lei de Say?', v: 'A <b>oferta</b> cria a sua própria demanda' },
    { id: 'yg-c2', f: 'O que supõe o modelo clássico?', v: 'Preços <b>flexíveis</b> e pleno emprego' },
    { id: 'yg-c3', f: 'Qual é a teoria quantitativa da moeda?', v: '<b>M × V = P × Y</b>' },
    { id: 'yg-c4', f: 'O que é a neutralidade da moeda?', v: 'Mais moeda muda os <b>preços</b>, e não o produto' },
    { id: 'yg-c5', f: 'O que determina a renda, para Keynes?', v: 'A <b>demanda</b><br>Pode haver desemprego' },
    { id: 'yg-c6', f: 'Qual é o multiplicador keynesiano simples?', v: '<b>1 ÷ (1 − c)</b>' },
    { id: 'yg-c7', f: 'O que é a propensão marginal a consumir?', v: 'Parte da renda <b>a mais</b> que vai para o consumo' },
    { id: 'yg-c8', f: 'O que reduz o multiplicador keynesiano?', v: 'Poupar mais, <b>imposto</b> sobre a renda e <b>importação</b>' },
    { id: 'yg-c9', f: 'IS e LM: qual mercado?', v: '• IS: <b>bens</b>, desce<br>• LM: <b>moeda</b>, sobe' },
    { id: 'yg-c10', f: 'Quem desloca a IS e a LM?', v: '• IS: política <b>fiscal</b><br>• LM: política <b>monetária</b>' },
    { id: 'yg-c11', f: 'IS-LM: efeito das expansões?', v: 'As duas sobem a renda<br>• Fiscal: juros <b>sobem</b><br>• Monetária: juros <b>caem</b>' },
    { id: 'yg-c12', f: 'O que é efeito deslocamento?', v: 'Gasto público sobe os juros e <b>reduz o investimento</b> privado' },
    { id: 'yg-c13', f: 'O que ocorre na armadilha da liquidez?', v: 'LM <b>horizontal</b><br>Só a <b>fiscal</b> funciona' },
    { id: 'yg-c14', f: 'O que ocorre no caso clássico da LM?', v: 'LM <b>vertical</b><br>Só a <b>monetária</b> funciona' },
    { id: 'yg-c15', f: 'Capital livre: qual política funciona?', v: '• Câmbio fixo: <b>fiscal</b><br>• Flutuante: <b>monetária</b>' }
  ],
  questoes: [
    { id: 'yg-ce01', b: 'Cebraspe', tipo: 'CE', s: 'cla', d: 2, k: 'yg-c1', pg: 'i', q: 'Segundo a lei de Say, a demanda cria a sua própria oferta.', gab: 'E', x: ['demanda cria a sua própria oferta', 'oferta cria a sua própria demanda'], com: '<b>O correto seria:</b> a ideia de que a <b>demanda</b> puxa a economia é de Keynes.' },
    { id: 'yg-ce02', b: 'Cebraspe', tipo: 'CE', s: 'cla', d: 3, k: 'yg-c4', q: 'No modelo clássico, com produto e velocidade da moeda constantes, um aumento da quantidade de moeda eleva apenas os preços.', gab: 'C', com: 'É a <b>neutralidade</b> da moeda.' },
    { id: 'yg-ce03', b: 'Cebraspe', tipo: 'CE', s: 'key', d: 2, k: 'yg-c5', q: 'No modelo keynesiano, a economia pode estar em equilíbrio mesmo com desemprego.', gab: 'C', com: 'Basta que a <b>demanda</b> seja insuficiente.' },
    { id: 'yg-ce04', b: 'Cebraspe', tipo: 'CE', s: 'key', d: 3, k: 'yg-c6', pg: 'k', q: 'Em uma economia fechada, sem tributos sobre a renda, a propensão marginal a consumir de 0,75 gera um multiplicador igual a 0,25.', gab: 'E', x: ['0,25', '4'], com: '<b>O correto seria:</b> 1 ÷ (1 − 0,75) = 1 ÷ 0,25. O valor 0,25 é a parte <b>poupada</b>.' },
    { id: 'yg-ce05', b: 'Cebraspe', tipo: 'CE', s: 'ilm', d: 2, k: 'yg-c9', q: 'A curva IS reúne as combinações de renda e juros que equilibram o mercado de bens e serviços.', gab: 'C', com: 'A curva <b>LM</b> trata do mercado de moeda.' },
    { id: 'yg-ce06', b: 'Cebraspe', tipo: 'CE', s: 'ilm', d: 3, k: 'yg-c11', pg: 'i', q: 'No modelo IS-LM, com curvas de inclinação usual, uma expansão fiscal eleva a renda e reduz a taxa de juros.', gab: 'E', x: ['reduz', 'eleva'], com: '<b>O correto seria:</b> os juros caem na expansão <b>monetária</b>.' },
    { id: 'yg-ce07', b: 'Cebraspe', tipo: 'CE', s: 'ext', d: 3, k: 'yg-c13', q: 'Na armadilha da liquidez, a política monetária não consegue elevar a renda.', gab: 'C', com: 'Toda moeda a mais é <b>guardada</b>, e os juros não caem.' },
    { id: 'yg-ce08', b: 'Cebraspe', tipo: 'CE', s: 'abe', d: 3, k: 'yg-c15', pg: 'c', q: 'Em uma economia pequena, com livre mobilidade de capital e câmbio fixo, a política monetária é a eficaz para elevar a renda.', gab: 'E', x: ['monetária', 'fiscal'], com: '<b>O correto seria:</b> no câmbio fixo, o Banco Central <b>anula</b> a expansão monetária ao defender a taxa.' },
    { id: 'yg-ce09', b: 'Cebraspe', tipo: 'CE', s: 'ilm', d: 2, k: 'yg-c10', q: 'No modelo IS-LM, o aumento dos gastos do governo desloca a curva IS para a direita.', gab: 'C', com: 'Há mais <b>demanda</b> por bens a cada taxa de juros.' },
    { id: 'yg-fgv01', b: 'FGV', tipo: 'ME', s: 'key', d: 3, k: 'yg-c6', pg: 'kkk-k', q: 'Em uma economia fechada, sem tributos sobre a renda, a propensão marginal a consumir é 0,6. Com investimento e preços constantes, um aumento de 40 nos gastos do governo eleva a renda de equilíbrio em:',
      alt: ['16;', '24;', '40;', '100;', '160.'], gab: 3, com: 'Multiplicador: 1 ÷ 0,4 = 2,5. Então, 2,5 × 40 = <b>100</b>.', ex: ['Multiplicou 40 por 0,4.', 'Multiplicou 40 por 0,6.', 'Ignorou o multiplicador.', '', 'Usou multiplicador 4.'] },
    { id: 'yg-fgv02', b: 'FGV', tipo: 'ME', s: 'key', d: 3, k: 'yg-c5', pg: 'kkkk-', q: 'Em uma economia fechada e sem governo, o consumo é C = 50 + 0,8Y, e o investimento é 30. A renda de equilíbrio é:',
      alt: ['80;', '100;', '150;', '250;', '400.'], gab: 4, com: 'Y = 80 + 0,8Y. Então, 0,2Y = 80, e Y = <b>400</b>.', ex: ['É só o gasto autônomo.', 'Dividiu 80 por 0,8.', 'Usou só o investimento.', 'Esqueceu o investimento.', ''] },
    { id: 'yg-fgv03', b: 'FGV', tipo: 'ME', s: 'cla', d: 3, k: 'yg-c3', pg: 'k-kkk', q: 'A quantidade de moeda cresceu 8% em um ano, e o produto real cresceu 3%. A velocidade da moeda ficou constante. Pela teoria quantitativa, a inflação foi de, aproximadamente:',
      alt: ['2,7%;', '5%;', '8%;', '11%;', '24%.'], gab: 1, com: '8% − 3% = <b>5%</b>.', ex: ['Dividiu 8 por 3.', '', 'Ignorou o crescimento do produto.', 'Somou as taxas.', 'Multiplicou as taxas.'] },
    { id: 'yg-fgv04', b: 'FGV', tipo: 'ME', s: 'ilm', d: 3, k: 'yg-c12', pg: '-cccc', q: 'O governo elevou os gastos, os juros subiram, e parte das empresas desistiu de investir. Esse fenômeno é conhecido como:',
      alt: ['efeito deslocamento;', 'neutralidade da moeda;', 'lei de Say;', 'armadilha da liquidez;', 'multiplicador monetário.'], gab: 0, com: 'O gasto público <b>toma o lugar</b> de parte do privado.', ex: ['', 'Ela trata do efeito da moeda nos preços.', 'Ela trata da oferta que cria demanda.', 'Nela, os juros não sobem.', 'Ele trata da criação de moeda.'] },
    { id: 'yg-fgv05', b: 'FGV', tipo: 'ME', s: 'ilm', d: 3, k: 'yg-c11', pg: 'ccc-c', q: 'No modelo IS-LM, com curvas de inclinação usual, o Banco Central aumentou a oferta de moeda. No novo equilíbrio, há:',
      alt: ['renda maior e juros maiores;', 'renda menor e juros maiores;', 'renda menor e juros menores;', 'renda maior e juros menores;', 'a mesma renda e juros menores.'], gab: 3, com: 'A <b>LM</b> vai para a direita, sobre a mesma IS.', ex: ['Esse é o efeito da expansão fiscal.', 'Esse é o efeito da contração monetária.', 'Esse é o efeito da contração fiscal.', '', 'Juros menores elevam o investimento e a renda.'] },
    { id: 'yg-fgv06', b: 'FGV', tipo: 'ME', s: 'abe', d: 3, k: 'yg-c15', pg: 'c-ccc', q: 'Um país pequeno, com câmbio flutuante e livre mobilidade de capital, quer elevar a sua renda no curto prazo. Pelo modelo de Mundell-Fleming, a medida eficaz é:',
      alt: ['aumentar os gastos do governo;', 'aumentar a oferta de moeda;', 'vender títulos no mercado aberto;', 'elevar o compulsório;', 'reduzir os tributos.'], gab: 1, com: 'O câmbio sobe e <b>estimula as exportações</b>.', ex: ['A moeda ganha valor, e as exportações caem.', '', 'Essa é uma contração monetária.', 'Essa é uma contração monetária.', 'Ela tem o mesmo limite da expansão fiscal.'] },
    { id: 'yg-fgv07', b: 'FGV', tipo: 'ME', s: 'ext', d: 3, k: 'yg-c14', pg: 'cccc-', q: 'No caso clássico do modelo IS-LM, a curva LM é vertical. Um aumento dos gastos do governo, nessa situação:',
      alt: ['não altera a renda nem os juros;', 'eleva a renda e não altera os juros;', 'eleva a renda e reduz os juros;', 'reduz a renda e os juros;', 'eleva os juros e não altera a renda.'], gab: 4, com: 'O deslocamento do investimento privado é <b>total</b>.', ex: ['Os juros sobem.', 'Isso ocorre com a LM horizontal.', 'Isso ocorre na expansão monetária comum.', 'O gasto maior pressiona os juros para cima.', ''] },
    { id: 'yg-fcc01', b: 'FCC', tipo: 'ME', s: 'cla', d: 2, k: 'yg-c2', pg: 'cc-cc', q: 'É característica do modelo clássico',
      alt: ['a rigidez dos salários.', 'a renda definida pela demanda.', 'a flexibilidade de preços e salários.', 'o governo como motor da economia.', 'o equilíbrio com desemprego.'], gab: 2, com: 'É isso que leva a economia ao <b>pleno emprego</b>.', ex: ['Ela é própria do modelo keynesiano.', 'Ela é própria do modelo keynesiano.', '', 'Os clássicos confiam no mercado.', 'Ele é próprio do modelo keynesiano.'] },
    { id: 'yg-fcc02', b: 'FCC', tipo: 'ME', s: 'cla', d: 3, k: 'yg-c3', pg: 'k-kkk', q: 'Pela equação M × V = P × Y, se a moeda é 300, a velocidade é 4 e o produto real é 600, o nível de preços é',
      alt: ['0,5.', '2.', '4.', '8.', '1.200.'], gab: 1, com: '300 × 4 = 1.200. Então, 1.200 ÷ 600 = <b>2</b>.', ex: ['Inverteu a divisão.', '', 'É a velocidade.', 'Dividiu 600 por 300 e multiplicou por 4.', 'É o produto nominal.'] },
    { id: 'yg-fcc03', b: 'FCC', tipo: 'ME', s: 'key', d: 2, k: 'yg-c7', pg: '-cccc', q: 'A parte de cada unidade adicional de renda que é destinada ao consumo é a propensão',
      alt: ['marginal a consumir.', 'marginal a poupar.', 'média a poupar.', 'média a consumir.', 'marginal a importar.'], gab: 0, com: 'Se ela é 0,7, de cada real a mais, <b>70 centavos</b> são gastos.', ex: ['', 'Ela é a parte adicional que se guarda.', 'Ela divide a poupança total pela renda total.', 'Ela divide o consumo total pela renda total.', 'Ela é a parte que vai para produtos de fora.'] },
    { id: 'yg-fcc04', b: 'FCC', tipo: 'ME', s: 'key', d: 3, k: 'yg-c8', pg: 'ccc-c', q: 'No modelo keynesiano, o multiplicador dos gastos diminui quando aumenta',
      alt: ['a propensão marginal a consumir.', 'o consumo autônomo.', 'o gasto do governo.', 'a propensão marginal a importar.', 'o investimento autônomo.'], gab: 3, com: 'Parte da renda <b>vaza</b> para compras no exterior.', ex: ['Ela eleva o multiplicador.', 'Ele eleva a renda, e não o multiplicador.', 'Ele eleva a renda, e não o multiplicador.', '', 'Ele eleva a renda, e não o multiplicador.'] },
    { id: 'yg-fcc05', b: 'FCC', tipo: 'ME', s: 'ilm', d: 2, k: 'yg-c10', pg: 'c-ccc', q: 'No modelo IS-LM, a curva LM se desloca por mudança',
      alt: ['nos gastos do governo.', 'na oferta de moeda.', 'nos tributos.', 'no consumo autônomo.', 'no investimento autônomo.'], gab: 1, com: 'Ela trata do <b>mercado de moeda</b>.', ex: ['Eles deslocam a IS.', '', 'Eles deslocam a IS.', 'Ele desloca a IS.', 'Ele desloca a IS.'] },
    { id: 'yg-fcc06', b: 'FCC', tipo: 'ME', s: 'ext', d: 3, k: 'yg-c13', pg: 'cccc-', q: 'Na armadilha da liquidez, a curva LM é',
      alt: ['vertical, e a política fiscal não tem efeito.', 'vertical, e a política monetária tem efeito máximo.', 'decrescente, e as duas políticas falham.', 'horizontal, e a política monetária tem efeito máximo.', 'horizontal, e a política fiscal tem efeito máximo.'], gab: 4, com: 'Os juros já estão no <b>mínimo</b>.', ex: ['Esse é o caso clássico.', 'Esse é o caso clássico.', 'A LM não é decrescente.', 'Nela, a monetária não tem efeito.', ''] },
    { id: 'yg-fcc07', b: 'FCC', tipo: 'ME', s: 'abe', d: 2, k: 'yg-c15', pg: 'kk-kk', q: 'Com livre mobilidade de capital e economia pequena, a política fiscal é eficaz para elevar a renda no regime de câmbio',
      alt: ['flutuante.', 'flutuante, mas só com juros zero.', 'fixo.', 'fixo ou flutuante, do mesmo modo.', 'nenhum dos dois.'], gab: 2, com: 'Para manter a taxa, o Banco Central compra dólares e <b>põe mais moeda</b> na economia.', ex: ['Nele, a moeda ganha valor e reduz as exportações.', 'O modelo não pede isso.', '', 'O regime muda o resultado.', 'No fixo, ela é eficaz.'] },
    { id: 'yg-fcc08', b: 'FCC', tipo: 'ME', s: 'ilm', d: 1, k: 'yg-c9', pg: '-cccc', q: 'No modelo IS-LM, a curva LM representa o equilíbrio no mercado de',
      alt: ['moeda.', 'bens e serviços.', 'câmbio.', 'trabalho.', 'ações.'], gab: 0, com: 'O <b>M</b> de LM vem de moeda.', ex: ['', 'Ele é representado pela curva IS.', 'Ele aparece na versão com a curva BP.', 'O modelo não tem uma curva para ele.', 'O modelo não trata dele.'] }
  ]
});
