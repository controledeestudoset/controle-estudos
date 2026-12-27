/* Central de Estudos — Estatística › Estimação. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'est-estimacao', revisado: '2026-12-27',
  fontes: 'Propriedades dos estimadores e intervalos de confiança em resumo nosso, conferidos em material de estudo; dados e contas próprios',
  resumo: [
    { t: '📍 Estimador e não viés', ini: 'estimar é usar a amostra para chegar perto de um valor da população, que não conhecemos.', h: `
      <ul><li><b>Pontual:</b> dá <b>um só valor</b>. Exemplo: a média é 50.</li><li><b>Intervalar:</b> dá uma <b>faixa</b>. Exemplo: de 45 a 55.</li></ul>
      <p><b>Estimador</b> é a fórmula; <b>estimativa</b> é o número que ela dá.</p>
      <p><b>Não viesado:</b> a <b>esperança</b> do estimador é igual ao parâmetro. Na média, ele acerta.</p>
      <ul><li><b>Média da amostra:</b> é não viesada.</li><li><b>Variância da amostra:</b> é não viesada se dividir por <b>n − 1</b>.</li></ul>
      <p><b>Dica:</b> em uma soma com pesos, como 0,2 de X₁ mais 0,8 de X₂, o estimador da média é não viesado se os <b>pesos somam 1</b>.</p>` },
    { t: '🏅 Qualidades do estimador', ini: 'há mais de uma forma de estimar. Estas qualidades ajudam a escolher a melhor.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Qualidade</th><th>Ideia</th></tr></thead><tbody>
      <tr><td><b>Eficiência</b></td><td>Entre não viesados, o de <b>menor variância</b></td></tr>
      <tr><td><b>Consistência</b></td><td>Com amostra <b>maior</b>, chega mais perto do parâmetro</td></tr>
      <tr><td><b>Suficiência</b></td><td>Usa <b>toda</b> a informação da amostra sobre o parâmetro</td></tr></tbody></table></div>
      <p><b>Erro quadrático médio = variância + viés²</b></p>
      <p><b>Exemplo:</b> variância 5 e viés 3. Erro: 5 + 9 = <b>14</b>.</p>
      <p><b>Dois métodos para criar estimadores:</b></p>
      <ul><li><b>Máxima verossimilhança:</b> escolhe o valor que torna a amostra observada <b>mais provável</b>.</li><li><b>Momentos:</b> iguala as médias da <b>amostra</b> às da <b>população</b>.</li></ul>` },
    { t: '↔️ Intervalo de confiança da média', ini: 'em vez de um só número, damos uma faixa e dizemos quanta confiança temos no método.', h: `
      <p>Com desvio σ conhecido:</p>
      <p><b>média da amostra ± z × σ ÷ raiz de n</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Confiança</th><th>z</th></tr></thead><tbody>
      <tr><td>90%</td><td>1,64</td></tr><tr><td><b>95%</b></td><td><b>1,96</b></td></tr><tr><td>99%</td><td>2,58</td></tr></tbody></table></div>
      <p><b>Exemplo:</b> média 80, σ = 12, n = 36 e z = 1,96. Margem: 1,96 × 2 = 3,92. Intervalo: de <b>76,08 a 83,92</b>.</p>
      <p><b>O que muda a largura:</b> mais confiança <b>alarga</b>; amostra maior <b>estreita</b>.</p>
      <p><b>O que 95% quer dizer:</b> repetindo o método muitas vezes, cerca de 95% dos intervalos <b>conterão</b> o parâmetro. O parâmetro é fixo; o que varia é o <b>intervalo</b>.</p>` },
    { t: '📐 Tamanho da amostra', ini: 'antes da pesquisa, dá para calcular quantas pessoas ouvir para ter o erro desejado.', h: `
      <p><b>Para a média:</b> n = (z × σ ÷ erro)²</p>
      <p><b>Exemplo:</b> z = 2, σ = 15 e erro 5. Conta: (2 × 15 ÷ 5)² = 6² = <b>36</b>.</p>
      <p><b>Para a proporção:</b> n = z² × p × (1 − p) ÷ erro²</p>
      <p><b>Não sabe o p?</b> Use <b>0,5</b>. É o valor que exige a <b>maior</b> amostra, e por isso é seguro.</p>
      <p><b>Erro pela metade:</b> amostra <b>4 vezes</b> maior.</p>
      <p><b>Deu número quebrado?</b> Arredonde <b>para cima</b>.</p>` },
    { t: '🧪 t de Student e proporção', ini: 'quase nunca conhecemos o desvio da população. Nesse caso, a tabela usada muda.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Desvio da população</th><th>Usa</th></tr></thead><tbody>
      <tr><td><b>Conhecido</b></td><td><b>z</b>, da normal</td></tr>
      <tr><td><b>Desconhecido</b>, com dados normais</td><td><b>t</b>, com <b>n − 1</b> graus de liberdade</td></tr></tbody></table></div>
      <p><b>Conta com t:</b> média ± t × <b>desvio da amostra</b> ÷ raiz de n.</p>
      <p><b>O t dá intervalo mais largo</b> que o z, para a mesma confiança. Com amostra grande, os dois ficam <b>parecidos</b>.</p>
      <p><b>Intervalo da proporção:</b> proporção da amostra ± z × raiz de [p × (1 − p) ÷ n].</p>
      <p>Aqui, p é a proporção <b>da amostra</b>. A conta vale para amostra <b>grande</b>.</p>` }
  ],
  bizus: ['Não viesado: na média, acerta.', 'Erro quadrático: variância mais viés ao quadrado.', 'Mais confiança, intervalo mais largo.', 'Não sabe a proporção? Use meio.', 'Desvio desconhecido: t, com n menos 1.'],
  jogos: [
    { id: 'ww-j1', tipo: 'liga', t: 'Estimação pontual ou intervalar?', op: ['Pontual', 'Intervalar'], itens: [
      { q: 'A renda média é de 3 mil', r: 0, e: 'É um só valor.' }, { q: 'A renda média está entre 2,8 e 3,2 mil', r: 1, e: 'É uma faixa.' }] },
    { id: 'ww-j2', tipo: 'liga', t: 'Qual é a qualidade?', op: ['Eficiência', 'Consistência'], itens: [
      { q: 'Tem a menor variância', r: 0, e: 'Entre os não viesados.' }, { q: 'Melhora quando a amostra cresce', r: 1, e: 'Chega mais perto do parâmetro.' }] },
    { id: 'ww-j3', tipo: 'liga', t: 'O que acontece com o intervalo?', op: ['Alarga', 'Estreita'], itens: [
      { q: 'Confiança de 90% para 99%', r: 0, e: 'O z fica maior.' }, { q: 'Amostra de 50 para 500', r: 1, e: 'O erro padrão cai.' }] },
    { id: 'ww-j4', tipo: 'liga', t: 'A conta deu isto. Qual é a amostra?', op: ['97', '98'], itens: [
      { q: '96,04', r: 0, e: 'Sempre para cima.' }, { q: '97,3', r: 1, e: 'Sempre para cima.' }] },
    { id: 'ww-j5', tipo: 'liga', t: 'z ou t?', op: ['z', 't'], itens: [
      { q: 'O desvio da população é conhecido', r: 0, e: 'Usa a normal.' }, { q: 'Só há o desvio da amostra, que é pequena', r: 1, e: 'Usa a t, com dados normais.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['est', 'Estimador e não viés'], ['qua', 'Qualidades do estimador'], ['ic', 'Intervalo da média'], ['tam', 'Tamanho da amostra'], ['out', 't de Student e proporção']],
  tec: [],
  cards: [
    { id: 'ww-c1', f: 'Estimação pontual × intervalar?', v: '• Pontual: <b>um valor</b><br>• Intervalar: <b>uma faixa</b>' },
    { id: 'ww-c2', f: 'O que é estimador não viesado?', v: 'Sua <b>esperança</b> é igual ao parâmetro' },
    { id: 'ww-c3', f: 'Variância não viesada: divide por quanto?', v: '<b>n − 1</b>' },
    { id: 'ww-c4', f: 'O que é eficiência?', v: 'Menor <b>variância</b>, entre os não viesados' },
    { id: 'ww-c5', f: 'O que é consistência?', v: 'Amostra <b>maior</b>, mais perto do parâmetro' },
    { id: 'ww-c6', f: 'O que é o erro quadrático médio?', v: 'Variância <b>+ viés²</b>' },
    { id: 'ww-c7', f: 'O que é máxima verossimilhança?', v: 'Escolhe o valor que torna a amostra <b>mais provável</b>' },
    { id: 'ww-c8', f: 'Intervalo da média, com σ conhecido?', v: 'média ± z × σ ÷ <b>raiz de n</b>' },
    { id: 'ww-c9', f: 'O que quer dizer 95% de confiança?', v: '95% dos <b>intervalos</b> conterão o parâmetro' },
    { id: 'ww-c10', f: 'O que muda a largura do intervalo?', v: '• Mais confiança: <b>alarga</b><br>• Mais amostra: <b>estreita</b>' },
    { id: 'ww-c11', f: 'Tamanho da amostra para a média?', v: '(z × σ ÷ erro)<b>²</b><br>Metade do erro: <b>4 vezes</b> mais' },
    { id: 'ww-c12', f: 'Quando usar a t de Student?', v: 'σ <b>desconhecido</b> e dados normais<br>Graus: <b>n − 1</b>' },
    { id: 'ww-c13', f: 'Margem de erro da proporção?', v: 'z × raiz de [p × (1 − p) <b>÷ n</b>]' },
    { id: 'ww-c14', f: 'Amostra para proporção, sem saber p?', v: 'Use <b>p = 0,5</b><br>n = z² × p × (1 − p) ÷ erro²' }
  ],
  questoes: [
    { id: 'ww-ce01', b: 'Cebraspe', tipo: 'CE', s: 'est', d: 2, k: 'ww-c2', q: 'A média da amostra é um estimador não viesado da média da população.', gab: 'C', com: 'A <b>esperança</b> da média amostral é a média da população.' },
    { id: 'ww-ce02', b: 'Cebraspe', tipo: 'CE', s: 'est', d: 3, k: 'ww-c3', pg: 't', q: 'Para que a variância da amostra seja um estimador não viesado, a soma dos quadrados dos desvios em relação à média amostral deve ser dividida por n.', gab: 'E', x: ['por n', 'por n − 1'], com: '<b>O correto seria:</b> dividir por n dá, em média, um valor <b>menor</b> que a variância da população.' },
    { id: 'ww-ce03', b: 'Cebraspe', tipo: 'CE', s: 'qua', d: 2, k: 'ww-c4', q: 'Entre dois estimadores não viesados do mesmo parâmetro, o mais eficiente é o que tem menor variância.', gab: 'C', com: 'Ele <b>oscila menos</b> em torno do parâmetro.' },
    { id: 'ww-ce04', b: 'Cebraspe', tipo: 'CE', s: 'qua', d: 3, k: 'ww-c6', pg: 'k', q: 'Um estimador com variância 9 e viés 2 tem erro quadrático médio igual a 11.', gab: 'E', x: ['11', '13'], com: '<b>O correto seria:</b> a conta é 9 + 2². O resultado 11 esquece de elevar o viés <b>ao quadrado</b>.' },
    { id: 'ww-ce05', b: 'Cebraspe', tipo: 'CE', s: 'ic', d: 2, k: 'ww-c10', q: 'Com os mesmos dados, um intervalo de 99% de confiança é mais largo do que um de 95%.', gab: 'C', com: 'Mais confiança exige uma <b>faixa maior</b>.' },
    { id: 'ww-ce06', b: 'Cebraspe', tipo: 'CE', s: 'ic', d: 2, k: 'ww-c10', pg: 'i', q: 'Mantidas as demais condições, aumentar o tamanho da amostra alarga o intervalo de confiança da média.', gab: 'E', x: ['alarga', 'estreita'], com: '<b>O correto seria:</b> o <b>erro padrão</b> diminui quando a amostra cresce.' },
    { id: 'ww-ce07', b: 'Cebraspe', tipo: 'CE', s: 'tam', d: 3, k: 'ww-c11', q: 'Mantidos a confiança e o desvio padrão, reduzir a margem de erro da média à metade exige uma amostra quatro vezes maior.', gab: 'C', com: 'O erro entra na conta <b>ao quadrado</b>.' },
    { id: 'ww-ce08', b: 'Cebraspe', tipo: 'CE', s: 'out', d: 3, k: 'ww-c12', pg: 'k', q: 'Para estimar a média de uma população normal com variância desconhecida, a partir de 16 elementos, usa-se a distribuição t com 16 graus de liberdade.', gab: 'E', x: ['com 16', 'com 15'], com: '<b>O correto seria:</b> são <b>n − 1</b> graus de liberdade.' },
    { id: 'ww-ce09', b: 'Cebraspe', tipo: 'CE', s: 'tam', d: 3, k: 'ww-c14', q: 'No cálculo da amostra para estimar uma proporção desconhecida, usar 0,5 para essa proporção leva ao maior tamanho de amostra.', gab: 'C', com: 'O produto p × (1 − p) é <b>máximo</b> em 0,5, onde vale 0,25.' },
    { id: 'ww-fgv01', b: 'FGV', tipo: 'ME', s: 'ic', d: 3, k: 'ww-c8', pg: 'kk-kk', q: 'Uma amostra de 100 elementos tem média 50. O desvio padrão da população é 10. Use z = 1,96. O intervalo de 95% de confiança para a média da população vai de:',
      alt: ['30,40 a 69,60;', '47,42 a 52,58;', '48,04 a 51,96;', '49,00 a 51,00;', '49,80 a 50,20.'], gab: 2, com: 'Margem: 1,96 × 10 ÷ 10 = 1,96. Então, 50 ± 1,96 = de <b>48,04 a 51,96</b>.', ex: ['Esqueceu de dividir pela raiz de n.', 'Usou z = 2,58, de 99%.', '', 'Esqueceu de multiplicar por z.', 'Dividiu por 100, sem a raiz.'] },
    { id: 'ww-fgv02', b: 'FGV', tipo: 'ME', s: 'tam', d: 3, k: 'ww-c11', pg: 'kkk-k', q: 'Para estimar a média de uma população com desvio padrão 20, admite-se erro máximo de 2. Use z = 2. O tamanho da amostra deve ser:',
      alt: ['20;', '40;', '100;', '400;', '1.600.'], gab: 3, com: '(2 × 20 ÷ 2)² = 20² = <b>400</b>.', ex: ['Esqueceu de elevar ao quadrado.', 'Multiplicou 2 por 20 e parou.', 'Esqueceu o z.', '', 'Esqueceu de dividir pelo erro.'] },
    { id: 'ww-fgv03', b: 'FGV', tipo: 'ME', s: 'est', d: 3, k: 'ww-c2', pg: 'kk-kk', q: 'De uma população com média desconhecida, tira-se uma amostra com dois valores. O estimador da média soma o primeiro valor multiplicado por k e o segundo multiplicado por 1/4. Para ele ser não viesado, k deve ser igual a:',
      alt: ['1/4;', '1/2;', '3/4;', '4/5;', '5/4.'], gab: 2, com: 'Os pesos devem somar 1: k + 1/4 = 1. Logo, k = <b>3/4</b>.', ex: ['Os pesos somariam 1/2.', 'Os pesos somariam 3/4.', '', 'Os pesos somariam 21/20.', 'Os pesos somariam 3/2.'] },
    { id: 'ww-fgv04', b: 'FGV', tipo: 'ME', s: 'qua', d: 3, k: 'ww-c6', pg: '-kkkk', q: 'O estimador A não tem viés e tem variância 10. O estimador B tem viés 1 e variância 6. Pelo critério do erro quadrático médio, o preferível é:',
      alt: ['B, com erro 7;', 'A, com erro 10;', 'B, com erro 1;', 'A, com erro 0;', 'B, com erro 6.'], gab: 0, com: 'A: 10 + 0 = 10. B: 6 + 1² = <b>7</b>.', ex: ['', 'O erro de B é menor.', 'Considerou só o viés.', 'Considerou só o viés.', 'Ignorou o viés.'] },
    { id: 'ww-fgv05', b: 'FGV', tipo: 'ME', s: 'ic', d: 3, k: 'ww-c8', pg: 'k-kkk', q: 'Um intervalo de confiança para a média, centrado na média da amostra, vai de 40 a 60. Ele foi feito com z = 2. O erro padrão usado foi:',
      alt: ['2,5;', '5;', '10;', '20;', '50.'], gab: 1, com: 'A margem é (60 − 40) ÷ 2 = 10. Então, 10 ÷ 2 = <b>5</b>.', ex: ['Dividiu a margem por 4.', '', 'É a margem de erro.', 'É a largura do intervalo.', 'É a média da amostra.'] },
    { id: 'ww-fgv06', b: 'FGV', tipo: 'ME', s: 'out', d: 3, k: 'ww-c13', pg: 'kk-kk', q: 'Em uma amostra de 100 notas fiscais, 20% tinham erro. Use z = 2. A margem de erro para a proporção de notas com erro é:',
      alt: ['0,0032;', '0,04;', '0,08;', '0,16;', '0,20.'], gab: 2, com: 'Raiz de (0,2 × 0,8 ÷ 100) = 0,04. Então, 2 × 0,04 = <b>0,08</b>.', ex: ['Esqueceu a raiz.', 'Esqueceu de multiplicar por z.', '', 'É 0,2 × 0,8.', 'É a proporção da amostra.'] },
    { id: 'ww-fgv07', b: 'FGV', tipo: 'ME', s: 'qua', d: 3, k: 'ww-c7', pg: 'ccc-c', q: 'Um método de estimação procura o valor do parâmetro que torna mais provável a amostra que foi de fato observada. Esse método é o:',
      alt: ['dos momentos;', 'da amostragem por cotas;', 'do intervalo de confiança;', 'da máxima verossimilhança;', 'do censo.'], gab: 3, com: 'Ele parte dos dados e pergunta: <b>qual valor</b> os explicaria melhor?', ex: ['Ele iguala médias da amostra e da população.', 'Ela é uma forma de escolher a amostra.', 'Ele dá uma faixa de valores.', '', 'Ele examina toda a população.'] },
    { id: 'ww-fcc01', b: 'FCC', tipo: 'ME', s: 'est', d: 2, k: 'ww-c2', pg: 'c-ccc', q: 'O estimador cuja esperança é igual ao parâmetro é chamado de',
      alt: ['consistente.', 'não viesado.', 'suficiente.', 'eficiente.', 'intervalar.'], gab: 1, com: 'Também se diz <b>não tendencioso</b>.', ex: ['Ele melhora quando a amostra cresce.', '', 'Ele usa toda a informação da amostra.', 'Ele tem a menor variância entre os não viesados.', 'O termo indica estimação por faixa.'] },
    { id: 'ww-fcc02', b: 'FCC', tipo: 'ME', s: 'qua', d: 2, k: 'ww-c5', pg: 'cccc-', q: 'A propriedade do estimador de se aproximar do parâmetro conforme a amostra cresce é a',
      alt: ['suficiência.', 'independência.', 'eficiência.', 'simetria.', 'consistência.'], gab: 4, com: 'Basta que viés e variância <b>tendam a zero</b>.', ex: ['Ela trata do uso da informação da amostra.', 'Ela trata da relação entre variáveis.', 'Ela trata da menor variância.', 'Ela trata da forma da curva.', ''] },
    { id: 'ww-fcc03', b: 'FCC', tipo: 'ME', s: 'ic', d: 2, k: 'ww-c8', pg: 'kk-kk', q: 'Com z = 2, desvio padrão da população 15 e amostra de 25 elementos, a margem de erro para a média é',
      alt: ['1,2.', '3.', '6.', '15.', '30.'], gab: 2, com: '2 × 15 ÷ 5 = 2 × 3 = <b>6</b>.', ex: ['Dividiu por 25, sem a raiz.', 'É o erro padrão.', '', 'É o desvio da população.', 'Esqueceu de dividir pela raiz de n.'] },
    { id: 'ww-fcc04', b: 'FCC', tipo: 'ME', s: 'ic', d: 3, k: 'ww-c9', pg: 'cc-cc', q: 'Dizer que um intervalo para a média tem 95% de confiança significa que',
      alt: ['95% dos dados estão dentro do intervalo.', 'a média da amostra tem 95% de chance de estar no intervalo.', 'cerca de 95% dos intervalos feitos por esse método contêm o parâmetro.', 'a amostra tem 95% da população.', 'a margem de erro é de 5%.'], gab: 2, com: 'O parâmetro é <b>fixo</b>; os intervalos é que variam.', ex: ['O intervalo trata da média, e não dos dados.', 'Ela é o centro dele e está sempre dentro.', '', 'A confiança não mede o tamanho da amostra.', 'O número 5% não é a margem.'] },
    { id: 'ww-fcc05', b: 'FCC', tipo: 'ME', s: 'tam', d: 3, k: 'ww-c14', pg: 'kkk-k', q: 'Para estimar uma proporção desconhecida, com erro máximo de 0,05 e z = 2, usando o caso mais desfavorável, a amostra deve ter',
      alt: ['20.', '100.', '200.', '400.', '1.600.'], gab: 3, com: '4 × 0,5 × 0,5 ÷ 0,0025 = 1 ÷ 0,0025 = <b>400</b>.', ex: ['Esqueceu de elevar o erro ao quadrado.', 'Esqueceu o z.', 'Não elevou o z ao quadrado.', '', 'Esqueceu p × (1 − p).'] },
    { id: 'ww-fcc06', b: 'FCC', tipo: 'ME', s: 'out', d: 2, k: 'ww-c12', pg: '-cccc', q: 'Para o intervalo de confiança da média de uma população normal, com desvio padrão desconhecido e amostra pequena, usa-se a distribuição',
      alt: ['t de Student.', 'binomial.', 'de Poisson.', 'exponencial.', 'uniforme.'], gab: 0, com: 'As caudas <b>mais pesadas</b> compensam a incerteza sobre o desvio.', ex: ['', 'Ela conta sucessos.', 'Ela conta ocorrências.', 'Ela mede tempo.', 'Nela, trechos iguais têm a mesma chance.'] },
    { id: 'ww-fcc07', b: 'FCC', tipo: 'ME', s: 'out', d: 3, k: 'ww-c12', pg: 'kk-kk', q: 'Uma amostra de 9 elementos de uma população normal tem desvio padrão amostral 6. Use t = 2,31. A margem de erro para a média é',
      alt: ['1,54.', '2,00.', '4,62.', '6,00.', '13,86.'], gab: 2, com: '2,31 × 6 ÷ 3 = 2,31 × 2 = <b>4,62</b>.', ex: ['Dividiu por 9, sem a raiz.', 'É o erro padrão.', '', 'É o desvio da amostra.', 'Esqueceu de dividir pela raiz de n.'] },
    { id: 'ww-fcc08', b: 'FCC', tipo: 'ME', s: 'est', d: 1, k: 'ww-c1', pg: 'ccc-c', q: 'Usar um único número, calculado com a amostra, para representar o parâmetro é fazer estimação',
      alt: ['intervalar.', 'por censo.', 'por estratos.', 'pontual.', 'por hipótese.'], gab: 3, com: 'O resultado é um só <b>ponto</b>, e não uma faixa.', ex: ['Ela dá uma faixa.', 'O censo examina todos.', 'Os estratos são grupos da população.', '', 'O teste de hipóteses decide sobre uma afirmação.'] }
  ]
});
