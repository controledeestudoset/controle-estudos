/* Central de Estudos — Estatística › Distribuições contínuas. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'est-continuas', revisado: '2026-12-27',
  fontes: 'Fórmulas das distribuições contínuas em resumo nosso, conferidas em material de estudo; dados e contas próprios',
  resumo: [
    { t: '🌊 Densidade: probabilidade é área', ini: 'variável contínua é uma medida, como tempo ou peso. Entre dois valores sempre cabe outro.', h: `
      <p><b>A probabilidade é a área</b> embaixo da curva de densidade.</p>
      <ul><li>A área <b>total</b> vale <b>1</b>.</li><li>A chance de um valor <b>exato</b> é <b>zero</b>.</li><li>Por isso, incluir ou não a ponta do intervalo <b>não muda</b> a conta.</li></ul>
      <p><b>Função acumulada, F(x):</b> é a chance de a variável ser <b>até x</b>.</p>
      <p><b>Entre a e b:</b> F(b) <b>−</b> F(a).</p>
      <p><b>Exemplo:</b> a densidade é kx, de 0 a 2. A figura é um triângulo de base 2 e altura 2k. Área: 2 × 2k ÷ 2 = 2k. Como a área é 1, k = <b>1/2</b>.</p>` },
    { t: '▭ Uniforme', ini: 'na uniforme, trechos do mesmo tamanho têm a mesma chance. O gráfico é um retângulo.', h: `
      <p>De <b>a</b> até <b>b</b>:</p>
      <ul><li><b>Média:</b> (a + b) ÷ 2.</li><li><b>Variância:</b> (b − a)² ÷ <b>12</b>.</li><li><b>Probabilidade:</b> tamanho do trecho pedido ÷ tamanho <b>total</b>.</li></ul>
      <p><b>Exemplo:</b> espera de 0 a 20 minutos.</p>
      <ul><li>Média: 20 ÷ 2 = <b>10</b>.</li><li>Chance de esperar mais de 15: 5 ÷ 20 = <b>25%</b>.</li></ul>` },
    { t: '⏳ Exponencial', ini: 'a exponencial mede o tempo até algo acontecer, como a próxima chamada.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Poisson</th><th>Exponencial</th></tr></thead><tbody>
      <tr><td>Conta <b>quantas</b> vezes</td><td>Mede o <b>tempo</b> entre elas</td></tr>
      <tr><td>Discreta</td><td>Contínua</td></tr></tbody></table></div>
      <p><b>λ</b> é a taxa, ou seja, quantas vezes por período.</p>
      <ul><li><b>Média:</b> 1 ÷ λ.</li><li><b>Desvio padrão:</b> também <b>1 ÷ λ</b>.</li><li><b>Chance de passar de t:</b> e<sup>−λt</sup>.</li></ul>
      <p><b>Exemplo:</b> 4 chamadas por hora. O tempo médio entre elas é 1/4 de hora, ou <b>15 minutos</b>.</p>
      <p><b>Sem memória:</b> já ter esperado <b>não muda</b> a chance de esperar mais.</p>` },
    { t: '🔔 Normal', ini: 'a normal é a curva em forma de sino. A maioria dos valores fica perto da média.', h: `
      <p><b>É simétrica:</b> média = mediana = moda. Cada lado tem <b>50%</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Distância da média</th><th>Dados</th></tr></thead><tbody>
      <tr><td>Até <b>1</b> desvio</td><td>cerca de <b>68%</b></td></tr>
      <tr><td>Até <b>2</b> desvios</td><td>cerca de <b>95%</b></td></tr>
      <tr><td>Até <b>3</b> desvios</td><td>cerca de <b>99,7%</b></td></tr></tbody></table></div>
      <p><b>Valor padronizado:</b> Z = (valor − média) ÷ <b>desvio padrão</b>.</p>
      <p><b>Z</b> diz a quantos desvios o valor está da média. A normal padrão tem média <b>0</b> e desvio <b>1</b>.</p>
      <p><b>Exemplo:</b> média 170 e desvio 10. Para 185, Z = 15 ÷ 10 = <b>1,5</b>.</p>` },
    { t: '➕ Somas e outras distribuições', ini: 'quando somamos muitas variáveis, o resultado costuma ficar parecido com a normal.', h: `
      <p><b>Normais independentes:</b> a soma e a diferença também são <b>normais</b>.</p>
      <ul><li>As médias <b>somam</b> ou <b>subtraem</b>, conforme a conta.</li><li>As <b>variâncias sempre somam</b>, até na diferença.</li></ul>
      <p><b>Teorema Central do Limite:</b> com amostra <b>grande</b>, a <b>média da amostra</b> fica perto da normal, mesmo que os dados não sejam normais. A variância precisa ser finita.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Distribuição</th><th>Marca</th></tr></thead><tbody>
      <tr><td><b>Qui-quadrado</b></td><td>Soma de <b>quadrados</b> de normais padrão independentes</td></tr>
      <tr><td><b>t de Student</b></td><td>Simétrica, com caudas <b>mais pesadas</b> que as da normal</td></tr>
      <tr><td><b>F</b></td><td><b>Razão</b> entre duas qui-quadrado, cada uma dividida por seus graus de liberdade</td></tr></tbody></table></div>` }
  ],
  bizus: ['Contínua: probabilidade é área.', 'Uniforme: trecho dividido pelo total.', 'Poisson conta; exponencial cronometra.', '68, 95 e 99,7: um, dois e três desvios.', 'Na diferença, as variâncias também somam.'],
  jogos: [
    { id: 'wq-j1', tipo: 'liga', t: 'Quanto vale, na variável contínua?', op: ['0', '1'], itens: [
      { q: 'A área total da densidade', r: 1, e: 'Reúne todas as chances.' }, { q: 'A chance de um valor exato', r: 0, e: 'Uma linha não tem área.' }] },
    { id: 'wq-j2', tipo: 'liga', t: 'Uniforme de 0 a 10. Qual é a chance?', op: ['20%', '50%', '70%'], itens: [
      { q: 'Menor que 2', r: 0, e: '2 ÷ 10.' }, { q: 'Maior que 5', r: 1, e: '5 ÷ 10.' }, { q: 'Maior que 3', r: 2, e: '7 ÷ 10.' }] },
    { id: 'wq-j3', tipo: 'liga', t: 'Poisson ou exponencial?', op: ['Poisson', 'Exponencial'], itens: [
      { q: 'Quantos clientes chegam em uma hora', r: 0, e: 'É contagem.' }, { q: 'Quanto tempo até o próximo cliente', r: 1, e: 'É tempo.' }] },
    { id: 'wq-j4', tipo: 'liga', t: 'Média 20 e desvio 5. Qual é o Z?', op: ['−1', '0', '2'], itens: [
      { q: 'Valor 30', r: 2, e: '10 ÷ 5.' }, { q: 'Valor 20', r: 1, e: 'É a própria média.' }, { q: 'Valor 15', r: 0, e: '−5 ÷ 5.' }] },
    { id: 'wq-j5', tipo: 'liga', t: 'Qual é a distribuição?', op: ['Qui-quadrado', 't de Student'], itens: [
      { q: 'Soma de quadrados de normais padrão', r: 0, e: 'O nome lembra o quadrado.' }, { q: 'Simétrica, com caudas mais pesadas', r: 1, e: 'Lembra a normal, com mais valores extremos.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['den', 'Densidade e acumulada'], ['uni', 'Uniforme'], ['exp', 'Exponencial'], ['nor', 'Normal'], ['som', 'Somas e outras distribuições']],
  tec: [],
  cards: [
    { id: 'wq-c1', f: 'O que é variável contínua?', v: 'Uma <b>medida</b>, como tempo ou peso' },
    { id: 'wq-c2', f: 'Contínua: chance de um valor exato?', v: '<b>Zero</b>' },
    { id: 'wq-c3', f: 'Quanto vale a área da densidade?', v: '<b>1</b>' },
    { id: 'wq-c4', f: 'Acumulada: chance entre a e b?', v: 'F(b) <b>−</b> F(a)' },
    { id: 'wq-c5', f: 'Uniforme: qual é a média?', v: '(a + b) ÷ <b>2</b>' },
    { id: 'wq-c6', f: 'Uniforme: qual é a variância?', v: '(b − a)² ÷ <b>12</b>' },
    { id: 'wq-c7', f: 'Uniforme: qual é a probabilidade?', v: 'Trecho pedido ÷ trecho <b>total</b>' },
    { id: 'wq-c8', f: 'O que a exponencial mede?', v: 'O <b>tempo</b> até a próxima ocorrência' },
    { id: 'wq-c9', f: 'Exponencial: qual é a média?', v: '<b>1 ÷ λ</b>' },
    { id: 'wq-c10', f: 'O que é "sem memória"?', v: 'O tempo já esperado <b>não muda</b> a chance' },
    { id: 'wq-c11', f: 'Exponencial: chance de passar de t?', v: 'e<sup>−λt</sup>' },
    { id: 'wq-c12', f: 'Como é a curva normal?', v: 'Simétrica<br>média = mediana = moda' },
    { id: 'wq-c13', f: 'Como calcular o Z?', v: '(valor − média) ÷ <b>desvio</b>' },
    { id: 'wq-c14', f: 'Normal: 1, 2 e 3 desvios?', v: '<b>68%</b>, <b>95%</b> e <b>99,7%</b>' },
    { id: 'wq-c15', f: 'Soma ou diferença de normais independentes?', v: 'É normal<br>As <b>variâncias somam</b>' },
    { id: 'wq-c16', f: 'O que diz o Teorema Central do Limite?', v: 'Amostra <b>grande</b>: a média dela fica perto da <b>normal</b>' },
    { id: 'wq-c17', f: 'O que é a qui-quadrado?', v: 'Soma de <b>quadrados</b> de normais padrão' }
  ],
  questoes: [
    { id: 'wq-ce01', b: 'Cebraspe', tipo: 'CE', s: 'den', d: 2, k: 'wq-c2', q: 'Em uma variável aleatória contínua, a probabilidade de ocorrer um valor exato é igual a zero.', gab: 'C', com: 'A probabilidade é uma <b>área</b>, e um ponto não tem área.' },
    { id: 'wq-ce02', b: 'Cebraspe', tipo: 'CE', s: 'den', d: 2, k: 'wq-c3', pg: 'k', q: 'A área total sob a curva de uma função densidade de probabilidade é igual a 0,5.', gab: 'E', x: ['0,5', '1'], com: '<b>O correto seria:</b> ela reúne <b>todas</b> as probabilidades.' },
    { id: 'wq-ce03', b: 'Cebraspe', tipo: 'CE', s: 'uni', d: 2, k: 'wq-c5', q: 'Uma variável com distribuição uniforme de 10 a 30 tem média igual a 20.', gab: 'C', com: '(10 + 30) ÷ 2 = <b>20</b>.' },
    { id: 'wq-ce04', b: 'Cebraspe', tipo: 'CE', s: 'uni', d: 3, k: 'wq-c6', pg: 'k', q: 'Uma variável com distribuição uniforme de 0 a 12 tem variância igual a 6.', gab: 'E', x: ['6', '12'], com: '<b>O correto seria:</b> a conta é 12² ÷ 12. O valor 6 é a <b>média</b>.' },
    { id: 'wq-ce05', b: 'Cebraspe', tipo: 'CE', s: 'exp', d: 3, k: 'wq-c10', pg: 'x', q: 'Na distribuição exponencial, o tempo já esperado altera a probabilidade de esperar mais um certo período.', gab: 'E', x: ['altera', 'não altera'], com: '<b>O correto seria:</b> essa propriedade se chama <b>falta de memória</b>.' },
    { id: 'wq-ce06', b: 'Cebraspe', tipo: 'CE', s: 'nor', d: 2, k: 'wq-c12', q: 'Na distribuição normal, a média, a mediana e a moda são iguais.', gab: 'C', com: 'A curva é <b>simétrica</b> e tem um só pico, no centro.' },
    { id: 'wq-ce07', b: 'Cebraspe', tipo: 'CE', s: 'exp', d: 3, k: 'wq-c9', q: 'Se o tempo entre ocorrências segue a distribuição exponencial com taxa de 0,5 por hora, o tempo médio é de 2 horas.', gab: 'C', com: '1 ÷ 0,5 = <b>2</b>.' },
    { id: 'wq-ce08', b: 'Cebraspe', tipo: 'CE', s: 'nor', d: 3, k: 'wq-c13', pg: 'k', q: 'Em uma distribuição normal com média 50 e desvio padrão 10, o valor padronizado de 70 é 1,4.', gab: 'E', x: ['1,4', '2'], com: '<b>O correto seria:</b> a conta é (70 − 50) ÷ 10. O resultado 1,4 vem de dividir 70 <b>pela média</b>.' },
    { id: 'wq-ce09', b: 'Cebraspe', tipo: 'CE', s: 'som', d: 3, k: 'wq-c15', q: 'A soma de duas variáveis normais independentes também é normal, e sua média é a soma das médias.', gab: 'C', com: 'As <b>variâncias</b> também se somam.' },
    { id: 'wq-fgv01', b: 'FGV', tipo: 'ME', s: 'nor', d: 3, k: 'wq-c13', pg: '-kkkk', q: 'O valor das notas de uma empresa segue a distribuição normal, com média 100 e desvio padrão 20. Na normal padrão, a probabilidade entre 0 e 2 é 0,477. A probabilidade de uma nota ter valor maior que 140 é:',
      alt: ['0,023;', '0,046;', '0,477;', '0,500;', '0,977.'], gab: 0, com: 'Z = (140 − 100) ÷ 20 = 2. A cauda é 0,5 − 0,477 = <b>0,023</b>.', ex: ['', 'Somou as duas caudas.', 'É a chance entre 100 e 140.', 'É a chance acima da média.', 'É a chance abaixo de 140.'] },
    { id: 'wq-fgv02', b: 'FGV', tipo: 'ME', s: 'uni', d: 3, k: 'wq-c7', pg: 'k-kkk', q: 'O tempo de um atendimento segue a distribuição uniforme, de 10 a 30 minutos. A probabilidade de ele durar menos de 15 minutos é:',
      alt: ['0,15;', '0,25;', '0,50;', '0,67;', '0,75.'], gab: 1, com: '(15 − 10) ÷ (30 − 10) = 5 ÷ 20 = <b>0,25</b>.', ex: ['Confundiu 15 minutos com 15%.', '', 'Dividiu 15 por 30.', 'Dividiu 10 por 15.', 'É a chance de durar mais de 15.'] },
    { id: 'wq-fgv03', b: 'FGV', tipo: 'ME', s: 'exp', d: 3, k: 'wq-c11', pg: 'k-kkk', q: 'A duração de um equipamento segue a distribuição exponencial, com média de 4 anos. Use 0,37 para o valor de e elevado a −1. A probabilidade de ele durar mais de 4 anos é, aproximadamente:',
      alt: ['0,25;', '0,37;', '0,50;', '0,63;', '0,75.'], gab: 1, com: 'λ = 1/4 e t = 4. Então, λt = 1, e a chance é e<sup>−1</sup> = <b>0,37</b>.', ex: ['É a taxa por ano.', '', 'A média não divide a exponencial ao meio.', 'É a chance de durar menos de 4 anos.', 'Calculou 1 − 0,25.'] },
    { id: 'wq-fgv04', b: 'FGV', tipo: 'ME', s: 'den', d: 3, k: 'wq-c3', pg: 'kkk-k', q: 'Uma variável contínua tem densidade f(x) = kx, para x de 0 a 4, e zero fora desse intervalo. O valor de k é:',
      alt: ['1/16;', '1/2;', '1/4;', '1/8;', '1.'], gab: 3, com: 'Triângulo de base 4 e altura 4k: a área é 8k. Como a área é 1, k = <b>1/8</b>.', ex: ['Esqueceu de dividir a área por 2.', 'Usou só a divisão do triângulo por 2.', 'Usou só a base.', '', 'A área seria 8, e não 1.'] },
    { id: 'wq-fgv05', b: 'FGV', tipo: 'ME', s: 'nor', d: 3, k: 'wq-c14', pg: 'kkk-k', q: 'Os salários de um órgão seguem, aproximadamente, a distribuição normal, com média de 100 e desvio padrão de 10, em unidades monetárias. A parcela dos salários entre 80 e 120 é de cerca de:',
      alt: ['47,5%;', '50%;', '68%;', '95%;', '99,7%.'], gab: 3, com: 'Os limites estão a <b>2 desvios</b> da média.', ex: ['É só um dos lados.', 'É a metade da curva.', 'Vale para um desvio: de 90 a 110.', '', 'Vale para três desvios: de 70 a 130.'] },
    { id: 'wq-fgv06', b: 'FGV', tipo: 'ME', s: 'som', d: 3, k: 'wq-c15', pg: 'kk-kk', q: 'X e Y são variáveis normais independentes, com variâncias 9 e 16. O desvio padrão de X − Y é:',
      alt: ['1;', '2,6;', '5;', '7;', '25.'], gab: 2, com: 'As variâncias somam: 9 + 16 = 25. A raiz é <b>5</b>.', ex: ['Subtraiu os desvios padrão.', 'Subtraiu as variâncias antes da raiz.', '', 'Somou os desvios padrão.', 'É a variância.'] },
    { id: 'wq-fgv07', b: 'FGV', tipo: 'ME', s: 'den', d: 3, k: 'wq-c4', pg: 'k-kkk', q: 'Uma variável contínua, de 0 a 3, tem função de distribuição acumulada F(x) = x²/9. A probabilidade de ela estar entre 1 e 2 é:',
      alt: ['1/9;', '1/3;', '2/9;', '4/9;', '5/9.'], gab: 1, com: 'F(2) − F(1) = 4/9 − 1/9 = 3/9 = <b>1/3</b>.', ex: ['É F(1).', '', 'Usou x, e não x², em F(2).', 'É F(2).', 'Somou F(1) e F(2).'] },
    { id: 'wq-fcc01', b: 'FCC', tipo: 'ME', s: 'uni', d: 3, k: 'wq-c6', pg: '-kkkk', q: 'A variância de uma variável com distribuição uniforme de 2 a 8 é',
      alt: ['3.', '5.', '6.', '12.', '36.'], gab: 0, com: '(8 − 2)² ÷ 12 = 36 ÷ 12 = <b>3</b>.', ex: ['', 'É a média.', 'É o tamanho do intervalo.', 'É o divisor da fórmula.', 'Esqueceu de dividir por 12.'] },
    { id: 'wq-fcc02', b: 'FCC', tipo: 'ME', s: 'exp', d: 2, k: 'wq-c8', pg: 'cccc-', q: 'As chegadas a um posto seguem a distribuição de Poisson. O tempo entre duas chegadas seguidas tem distribuição',
      alt: ['binomial.', 'normal.', 'hipergeométrica.', 'de Bernoulli.', 'exponencial.'], gab: 4, com: 'Poisson <b>conta</b>; a exponencial mede o <b>tempo</b>.', ex: ['Ela conta sucessos em n tentativas.', 'Ela aceita valores negativos, e o tempo não.', 'Ela trata de sorteio sem reposição.', 'Ela tem uma só tentativa.', ''] },
    { id: 'wq-fcc03', b: 'FCC', tipo: 'ME', s: 'nor', d: 2, k: 'wq-c14', pg: 'kk-kk', q: 'Em uma distribuição normal, a parcela dos valores que fica a até um desvio padrão da média, para os dois lados, é de cerca de',
      alt: ['34%.', '50%.', '68%.', '95%.', '99,7%.'], gab: 2, com: 'São cerca de <b>34%</b> de cada lado.', ex: ['É só um dos lados.', 'É a metade da curva.', '', 'Vale para dois desvios.', 'Vale para três desvios.'] },
    { id: 'wq-fcc04', b: 'FCC', tipo: 'ME', s: 'nor', d: 3, k: 'wq-c13', pg: 'kkk-k', q: 'Em uma distribuição normal com média 60 e desvio padrão 8, o valor que corresponde a Z = 1,5 é',
      alt: ['48.', '61,5.', '68.', '72.', '90.'], gab: 3, com: '60 + 1,5 × 8 = 60 + 12 = <b>72</b>.', ex: ['Subtraiu 12, o que vale para Z = −1,5.', 'Somou Z direto à média.', 'Somou um só desvio.', '', 'Multiplicou a média por 1,5.'] },
    { id: 'wq-fcc05', b: 'FCC', tipo: 'ME', s: 'som', d: 2, k: 'wq-c16', pg: 'rr-rr', q: 'Pelo Teorema Central do Limite, com amostra grande e variância finita, a distribuição da média da amostra aproxima-se da',
      alt: ['uniforme.', 'exponencial.', 'normal.', 'de Bernoulli.', 'de Poisson.'], gab: 2, com: 'Isso vale mesmo que os dados <b>não</b> sejam normais.', ex: ['O teorema não leva a ela.', 'O teorema não leva a ela.', '', 'O teorema não leva a ela.', 'O teorema não leva a ela.'] },
    { id: 'wq-fcc06', b: 'FCC', tipo: 'ME', s: 'som', d: 3, k: 'wq-c17', pg: '-cccc', q: 'A soma dos quadrados de variáveis normais padrão independentes tem distribuição',
      alt: ['qui-quadrado.', 'normal.', 't de Student.', 'uniforme.', 'binomial.'], gab: 0, com: 'O número de parcelas dá os <b>graus de liberdade</b>.', ex: ['', 'A soma de quadrados nunca é negativa.', 'Ela é simétrica em torno de zero.', 'Nela, trechos iguais têm a mesma chance.', 'Ela é discreta.'] },
    { id: 'wq-fcc07', b: 'FCC', tipo: 'ME', s: 'exp', d: 3, k: 'wq-c9', pg: 'kk-kk', q: 'Uma central recebe, em média, 5 chamadas por hora, segundo a distribuição de Poisson. O tempo médio entre duas chamadas, em minutos, é',
      alt: ['5.', '10.', '12.', '20.', '60.'], gab: 2, com: '60 ÷ 5 = <b>12</b>.', ex: ['É a taxa por hora.', 'Dividiu 60 por 6.', '', 'Dividiu 60 por 3.', 'É uma hora inteira.'] },
    { id: 'wq-fcc08', b: 'FCC', tipo: 'ME', s: 'den', d: 1, k: 'wq-c1', pg: 'ccc-c', q: 'É exemplo de variável aleatória contínua',
      alt: ['o número de processos em uma pilha.', 'a quantidade de erros em um texto.', 'o número de carros em um pátio.', 'o tempo de espera em uma fila.', 'o número de alunos em uma sala.'], gab: 3, com: 'O tempo é uma <b>medida</b>, e não uma contagem.', ex: ['É contagem.', 'É contagem.', 'É contagem.', '', 'É contagem.'] }
  ]
});
