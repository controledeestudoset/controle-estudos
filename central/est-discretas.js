/* Central de Estudos — Estatística › Variáveis e distribuições discretas. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'est-discretas', revisado: '2026-12-27',
  fontes: 'Fórmulas de esperança, variância e distribuições discretas em resumo nosso, conferidas em material de estudo; dados e contas próprios',
  resumo: [
    { t: '🎯 Variável discreta e esperança', ini: 'variável aleatória é um número que depende do acaso. Ela é discreta quando dá para contar os valores.', h: `
      <p><b>Exemplos:</b> número de filhos, de multas ou de ligações.</p>
      <p><b>As probabilidades somam 1.</b></p>
      <p><b>Esperança, E(X):</b> é a <b>média</b> esperada. Multiplique cada valor pela sua probabilidade e <b>some</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Valor</th><th>Chance</th><th>Produto</th></tr></thead><tbody>
      <tr><td>1</td><td>0,2</td><td>0,2</td></tr>
      <tr><td>2</td><td>0,5</td><td>1,0</td></tr>
      <tr><td>4</td><td>0,3</td><td>1,2</td></tr>
      <tr><td><b>Soma</b></td><td><b>1,0</b></td><td><b>2,4</b></td></tr></tbody></table></div>
      <p>A esperança é <b>2,4</b>. Ela pode ser um valor que a variável nunca assume.</p>` },
    { t: '📐 Variância e propriedades', ini: 'a variância mede o quanto os valores se espalham em volta da média.', h: `
      <p><b>V(X) = E(X²) − [E(X)]²</b></p>
      <p><b>Leia assim:</b> média dos quadrados <b>menos</b> o quadrado da média.</p>
      <p><b>Exemplo:</b> X vale 1 ou 5, com chance 0,5 cada. E(X) = 3. E(X²) = 0,5 × 1 + 0,5 × 25 = 13. V(X) = 13 − 9 = <b>4</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Mudança</th><th>Média</th><th>Variância</th></tr></thead><tbody>
      <tr><td><b>Somar</b> b</td><td>Soma b</td><td><b>Não muda</b></td></tr>
      <tr><td><b>Multiplicar</b> por a</td><td>Vezes a</td><td>Vezes <b>a²</b></td></tr></tbody></table></div>
      <p><b>Desvio padrão:</b> raiz da variância.</p>` },
    { t: '✅ Bernoulli e binomial', ini: 'muitas situações só têm dois resultados: deu certo ou não deu. Chamamos isso de sucesso e fracasso.', h: `
      <p><b>p</b> é a chance de sucesso, e <b>q = 1 − p</b> é a de fracasso.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Bernoulli</th><th>Binomial</th></tr></thead><tbody>
      <tr><td><b>Tentativas</b></td><td><b>Uma</b></td><td><b>n</b>, independentes</td></tr>
      <tr><td><b>Média</b></td><td>p</td><td><b>n × p</b></td></tr>
      <tr><td><b>Variância</b></td><td>p × q</td><td><b>n × p × q</b></td></tr></tbody></table></div>
      <p><b>Chance de k sucessos:</b> C(n, k) × p<sup>k</sup> × q<sup>n − k</sup>.</p>
      <p><b>Exemplo:</b> 3 lançamentos de moeda, com exatamente 1 cara: 3 × 0,5 × 0,25 = <b>0,375</b>.</p>
      <p><b>Pelo menos um sucesso:</b> 1 − q<sup>n</sup>.</p>` },
    { t: '⏱️ Poisson', ini: 'a distribuição de Poisson conta quantas vezes algo acontece em um período ou espaço.', h: `
      <p><b>Exemplos:</b> chamadas por hora, erros por página e carros por minuto.</p>
      <p><b>λ</b> (lambda) é a <b>média</b> de ocorrências.</p>
      <ul><li><b>Média = variância = λ</b>.</li><li>O desvio padrão é a <b>raiz</b> de λ.</li></ul>
      <p><b>Chance de k ocorrências:</b> e<sup>−λ</sup> × λ<sup>k</sup> ÷ k!</p>
      <p><b>Chance de nenhuma:</b> e<sup>−λ</sup>. A prova costuma dar o valor.</p>
      <p><b>Ajuste o período:</b> 6 chamadas por hora são <b>3</b> em meia hora.</p>` },
    { t: '🎣 Geométrica e hipergeométrica', ini: 'essas duas parecem com a binomial, mas mudam um detalhe importante.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Distribuição</th><th>O que conta</th></tr></thead><tbody>
      <tr><td><b>Binomial</b></td><td>Sucessos em <b>n tentativas</b>, com chance fixa</td></tr>
      <tr><td><b>Geométrica</b></td><td>Tentativas até o <b>primeiro sucesso</b></td></tr>
      <tr><td><b>Hiper&shy;geométrica</b></td><td>Sucessos em sorteio <b>sem reposição</b></td></tr></tbody></table></div>
      <p><b>Geométrica:</b></p>
      <ul><li>chance de o 1º sucesso vir na tentativa k: <b>q<sup>k − 1</sup> × p</b>;</li><li>média: <b>1 ÷ p</b>.</li></ul>
      <p><b>Exemplo:</b> com p = 0,5, a chance de acertar só na 2ª é 0,5 × 0,5 = <b>0,25</b>.</p>
      <p><b>Por que sem reposição muda?</b> A cada retirada, a chance da próxima se <b>altera</b>.</p>` }
  ],
  bizus: ['Valor vezes chance, e depois some.', 'Somar não muda a variância; multiplicar muda ao quadrado.', 'Binomial: média np, variância npq.', 'Poisson: média igual à variância.', 'Sem reposição: hipergeométrica.'],
  jogos: [
    { id: 'wn-j1', tipo: 'liga', t: 'É variável discreta?', op: ['É', 'Não é'], itens: [
      { q: 'Número de notas emitidas no dia', r: 0, e: 'Dá para contar.' }, { q: 'Peso exato de um pacote', r: 1, e: 'É uma medida contínua.' }] },
    { id: 'wn-j2', tipo: 'liga', t: 'O que acontece com a variância?', op: ['Não muda', 'Fica 4 vezes maior'], itens: [
      { q: 'Todos os valores somam 10', r: 0, e: 'Os dados só se deslocam.' }, { q: 'Todos os valores são multiplicados por 2', r: 1, e: 'Multiplica por 2 ao quadrado.' }] },
    { id: 'wn-j3', tipo: 'liga', t: 'Binomial com n = 10 e p = 0,5. Quanto vale?', op: ['5', '2,5'], itens: [
      { q: 'A média', r: 0, e: '10 × 0,5.' }, { q: 'A variância', r: 1, e: '10 × 0,5 × 0,5.' }] },
    { id: 'wn-j4', tipo: 'liga', t: 'São 4 chamadas por hora. Qual é a média?', op: ['2', '8', '12'], itens: [
      { q: 'Em 30 minutos', r: 0, e: 'É a metade.' }, { q: 'Em 2 horas', r: 1, e: 'É o dobro.' }, { q: 'Em 3 horas', r: 2, e: 'É o triplo.' }] },
    { id: 'wn-j5', tipo: 'liga', t: 'Qual é a distribuição?', op: ['Binomial', 'Geométrica', 'Hipergeométrica'], itens: [
      { q: 'Tentar até passar pela primeira vez', r: 1, e: 'Conta até o primeiro sucesso.' }, { q: 'Tirar 3 cartas sem devolver', r: 2, e: 'Não há reposição.' }, { q: 'Caras em 8 lançamentos de moeda', r: 0, e: 'São 8 tentativas com a mesma chance.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['var', 'Variável e esperança'], ['dis', 'Variância e propriedades'], ['ber', 'Bernoulli e binomial'], ['poi', 'Poisson'], ['out', 'Geométrica e hipergeométrica']],
  tec: [],
  cards: [
    { id: 'wn-c1', f: 'O que é variável discreta?', v: 'A que dá para <b>contar</b>' },
    { id: 'wn-c2', f: 'Quanto somam as probabilidades?', v: '<b>1</b>' },
    { id: 'wn-c3', f: 'Como calcular a esperança?', v: 'Valor <b>×</b> chance, e <b>somar</b>' },
    { id: 'wn-c4', f: 'Como calcular a variância?', v: 'E(X²) <b>−</b> [E(X)]²' },
    { id: 'wn-c5', f: 'V(aX + b)?', v: '<b>a²</b> × V(X)<br>O b não muda nada' },
    { id: 'wn-c6', f: 'E(aX + b)?', v: 'a × E(X) <b>+ b</b>' },
    { id: 'wn-c7', f: 'O que é Bernoulli?', v: '<b>Uma</b> tentativa, dois resultados<br>• Média: p<br>• Variância: pq' },
    { id: 'wn-c8', f: 'Binomial: chance de k sucessos?', v: 'C(n, k) × p<sup>k</sup> × q<sup>n − k</sup>' },
    { id: 'wn-c9', f: 'Binomial: média e variância?', v: '• Média: <b>np</b><br>• Variância: <b>npq</b>' },
    { id: 'wn-c10', f: 'Chance de pelo menos um sucesso?', v: '1 − q<sup>n</sup>' },
    { id: 'wn-c11', f: 'Quando usar Poisson?', v: 'Ocorrências em um <b>período</b> ou espaço' },
    { id: 'wn-c12', f: 'Poisson: média e variância?', v: 'São <b>iguais</b>: λ' },
    { id: 'wn-c13', f: 'Poisson: chance de nenhuma?', v: 'e<sup>−λ</sup>' },
    { id: 'wn-c14', f: 'O período mudou na Poisson. E agora?', v: 'Ajuste λ na <b>mesma proporção</b>' },
    { id: 'wn-c15', f: 'O que é a geométrica?', v: 'Tentativas até o <b>1º sucesso</b><br>• Chance: q<sup>k − 1</sup> × p<br>• Média: 1 ÷ p' },
    { id: 'wn-c16', f: 'O que é a hipergeométrica?', v: 'Sucessos em sorteio <b>sem reposição</b>' }
  ],
  questoes: [
    { id: 'wn-ce01', b: 'Cebraspe', tipo: 'CE', s: 'var', d: 2, k: 'wn-c2', q: 'Em uma distribuição de probabilidade discreta, a soma das probabilidades de todos os valores é igual a 1.', gab: 'C', com: 'Um dos valores <b>certamente</b> ocorre.' },
    { id: 'wn-ce02', b: 'Cebraspe', tipo: 'CE', s: 'var', d: 3, k: 'wn-c3', pg: 'k', q: 'Se X vale 0, com probabilidade 0,4, ou 10, com probabilidade 0,6, a esperança de X é igual a 5.', gab: 'E', x: ['5', '6'], com: '<b>O correto seria:</b> a conta é 0 × 0,4 + 10 × 0,6. O resultado 5 ignora as <b>probabilidades</b>.' },
    { id: 'wn-ce03', b: 'Cebraspe', tipo: 'CE', s: 'dis', d: 3, k: 'wn-c5', q: 'Se a variância de X é 4, a variância de 3X + 5 é 36.', gab: 'C', com: '3² × 4 = 9 × 4 = 36. O <b>5</b> não interfere.' },
    { id: 'wn-ce04', b: 'Cebraspe', tipo: 'CE', s: 'dis', d: 2, k: 'wn-c5', pg: 'x', q: 'Somar uma mesma constante a todos os valores de uma variável aumenta a sua variância.', gab: 'E', x: ['aumenta', 'não altera'], com: '<b>O correto seria:</b> os valores se deslocam <b>juntos</b>, sem se espalhar mais.' },
    { id: 'wn-ce05', b: 'Cebraspe', tipo: 'CE', s: 'ber', d: 2, k: 'wn-c9', q: 'Uma variável binomial com 20 tentativas e probabilidade de sucesso 0,3 tem média 6.', gab: 'C', com: 'n × p = 20 × 0,3 = <b>6</b>.' },
    { id: 'wn-ce06', b: 'Cebraspe', tipo: 'CE', s: 'ber', d: 3, k: 'wn-c9', pg: 'k', q: 'Uma variável binomial com 100 tentativas e probabilidade de sucesso 0,2 tem variância igual a 20.', gab: 'E', x: ['20', '16'], com: '<b>O correto seria:</b> a conta é 100 × 0,2 × 0,8. O valor 20 é a <b>média</b>.' },
    { id: 'wn-ce07', b: 'Cebraspe', tipo: 'CE', s: 'poi', d: 2, k: 'wn-c12', q: 'Na distribuição de Poisson, a média é igual à variância.', gab: 'C', com: 'As duas valem <b>λ</b>.' },
    { id: 'wn-ce08', b: 'Cebraspe', tipo: 'CE', s: 'out', d: 3, k: 'wn-c16', pg: 'c', q: 'De um lote com 12 peças, 3 delas com defeito, sorteiam-se 4 sem reposição. O número de peças com defeito no sorteio segue a distribuição binomial.', gab: 'E', x: ['binomial', 'hipergeométrica'], com: '<b>O correto seria:</b> sem reposição, a chance <b>muda</b> a cada retirada.' },
    { id: 'wn-ce09', b: 'Cebraspe', tipo: 'CE', s: 'out', d: 2, k: 'wn-c15', q: 'Se a chance de sucesso em cada tentativa independente é 0,25, o número médio de tentativas até o primeiro sucesso é 4.', gab: 'C', com: '1 ÷ 0,25 = <b>4</b>.' },
    { id: 'wn-fgv01', b: 'FGV', tipo: 'ME', s: 'var', d: 3, k: 'wn-c3', pg: 'kk-kk', q: 'O número de autos lavrados por dia por um fiscal é 0, 1 ou 2, com probabilidades 0,5, 0,3 e 0,2. A esperança desse número é:',
      alt: ['0,3;', '0,5;', '0,7;', '1,0;', '1,5.'], gab: 2, com: '0 × 0,5 + 1 × 0,3 + 2 × 0,2 = <b>0,7</b>.', ex: ['Usou só o valor 1.', 'É a chance de nenhum auto.', '', 'Fez a média simples de 0, 1 e 2.', 'Dividiu a soma dos valores por 2.'] },
    { id: 'wn-fgv02', b: 'FGV', tipo: 'ME', s: 'dis', d: 3, k: 'wn-c4', pg: 'k-kkk', q: 'Uma variável X vale 0, com probabilidade 0,2, ou 5, com probabilidade 0,8. A variância de X é:',
      alt: ['2;', '4;', '5;', '16;', '20.'], gab: 1, com: 'E(X) = 4 e E(X²) = 25 × 0,8 = 20. Então, 20 − 16 = <b>4</b>.', ex: ['É o desvio padrão.', '', 'É um dos valores de X.', 'É o quadrado da média.', 'É a média dos quadrados.'] },
    { id: 'wn-fgv03', b: 'FGV', tipo: 'ME', s: 'ber', d: 3, k: 'wn-c8', pg: 'kk-kk', q: 'Cada empresa de um grupo tem, de forma independente, 50% de chance de estar irregular. Entre 4 empresas, a probabilidade de exatamente 2 estarem irregulares é:',
      alt: ['0,0625;', '0,25;', '0,375;', '0,5;', '0,625.'], gab: 2, com: 'C(4, 2) × 0,5² × 0,5² = 6 × 0,0625 = <b>0,375</b>.', ex: ['Esqueceu a combinação.', 'É a chance de exatamente uma.', '', 'É a chance de cada empresa.', 'É a chance de não serem duas.'] },
    { id: 'wn-fgv04', b: 'FGV', tipo: 'ME', s: 'ber', d: 3, k: 'wn-c10', pg: 'kk-kk', q: 'Cada declaração tem, de forma independente, 20% de chance de conter erro. Entre 3 declarações, a probabilidade de pelo menos uma conter erro é:',
      alt: ['0,200;', '0,384;', '0,488;', '0,512;', '0,600.'], gab: 2, com: '1 − 0,8³ = 1 − 0,512 = <b>0,488</b>.', ex: ['É a chance de cada declaração.', 'É a chance de exatamente uma.', '', 'É a chance de nenhuma.', 'Somou as chances.'] },
    { id: 'wn-fgv05', b: 'FGV', tipo: 'ME', s: 'ber', d: 3, k: 'wn-c9', pg: 'kk-kk', q: 'Uma variável binomial tem média 12 e variância 3. O número de tentativas é:',
      alt: ['4;', '15;', '16;', '36;', '48.'], gab: 2, com: 'q = 3 ÷ 12 = 0,25 e p = 0,75. Então, n = 12 ÷ 0,75 = <b>16</b>.', ex: ['Dividiu 12 por 3.', 'Somou 12 e 3.', '', 'Multiplicou 12 por 3.', 'Dividiu 12 por q.'] },
    { id: 'wn-fgv06', b: 'FGV', tipo: 'ME', s: 'poi', d: 3, k: 'wn-c13', pg: '-kkkk', q: 'Um posto recebe, em média, 2 veículos por hora, segundo a distribuição de Poisson. Use 0,14 para o valor de e elevado a −2. A probabilidade de nenhum veículo chegar em uma hora é, aproximadamente:',
      alt: ['0,14;', '0,28;', '0,50;', '0,72;', '0,86.'], gab: 0, com: 'A chance de nenhuma ocorrência é e<sup>−λ</sup>, com λ = 2: <b>0,14</b>.', ex: ['', 'É a chance de chegar exatamente um.', 'Dividiu 1 por 2.', 'É a chance de não ser exatamente um.', 'É a chance de pelo menos um.'] },
    { id: 'wn-fgv07', b: 'FGV', tipo: 'ME', s: 'poi', d: 3, k: 'wn-c14', pg: 'k-kkk', q: 'Um sistema registra, em média, 3 falhas por hora, segundo a distribuição de Poisson. Em um período de 40 minutos, o número médio de falhas é:',
      alt: ['1,5;', '2;', '3;', '4,5;', '120.'], gab: 1, com: '40 minutos são 2/3 de hora: 3 × 2/3 = <b>2</b>.', ex: ['Usou meia hora.', '', 'Manteve uma hora.', 'Dividiu por 2/3.', 'Multiplicou 3 por 40.'] },
    { id: 'wn-fcc01', b: 'FCC', tipo: 'ME', s: 'var', d: 2, k: 'wn-c3', pg: 'k-kkk', q: 'Um dado comum, com seis faces igualmente prováveis, é lançado uma vez. A esperança do número obtido é',
      alt: ['3,0.', '3,5.', '4,0.', '6,0.', '21,0.'], gab: 1, com: '(1 + 2 + 3 + 4 + 5 + 6) ÷ 6 = 21 ÷ 6 = <b>3,5</b>.', ex: ['Dividiu 6 por 2.', '', 'Arredondou o resultado.', 'É o maior valor.', 'É a soma das faces.'] },
    { id: 'wn-fcc02', b: 'FCC', tipo: 'ME', s: 'dis', d: 3, k: 'wn-c6', pg: 'kk-kk', q: 'Se a média de X é 10, a média de 2X − 3 é',
      alt: ['7.', '14.', '17.', '20.', '23.'], gab: 2, com: '2 × 10 − 3 = <b>17</b>.', ex: ['Esqueceu de multiplicar por 2.', 'Subtraiu antes de multiplicar.', '', 'Esqueceu de subtrair 3.', 'Somou 3.'] },
    { id: 'wn-fcc03', b: 'FCC', tipo: 'ME', s: 'ber', d: 2, k: 'wn-c7', pg: 'cc-cc', q: 'Um experimento feito uma única vez, com apenas dois resultados, sucesso ou fracasso, segue a distribuição de',
      alt: ['Poisson.', 'Student.', 'Bernoulli.', 'Gauss.', 'Snedecor.'], gab: 2, com: 'A <b>binomial</b> reúne várias dessas tentativas.', ex: ['Ela conta ocorrências em um período.', 'Ela é contínua.', '', 'É a distribuição normal, que é contínua.', 'Ela é contínua.'] },
    { id: 'wn-fcc04', b: 'FCC', tipo: 'ME', s: 'ber', d: 3, k: 'wn-c7', pg: 'k-kkk', q: 'Uma variável de Bernoulli tem probabilidade de sucesso igual a 0,3. Sua variância é',
      alt: ['0,09.', '0,21.', '0,30.', '0,49.', '0,70.'], gab: 1, com: 'p × q = 0,3 × 0,7 = <b>0,21</b>.', ex: ['Calculou 0,3 × 0,3.', '', 'É a média.', 'Calculou 0,7 × 0,7.', 'É a chance de fracasso.'] },
    { id: 'wn-fcc05', b: 'FCC', tipo: 'ME', s: 'poi', d: 2, k: 'wn-c11', pg: '-cccc', q: 'O número de chamadas recebidas por hora em uma central, com média constante e chamadas independentes, costuma ser modelado pela distribuição',
      alt: ['de Poisson.', 'geométrica.', 'hipergeométrica.', 'uniforme.', 'de Bernoulli.'], gab: 0, com: 'Ela conta <b>ocorrências</b> em um período.', ex: ['', 'Ela conta tentativas até o primeiro sucesso.', 'Ela trata de sorteio sem reposição.', 'Nela, os valores têm a mesma chance.', 'Ela tem uma só tentativa.'] },
    { id: 'wn-fcc06', b: 'FCC', tipo: 'ME', s: 'out', d: 3, k: 'wn-c15', pg: 'kk-kk', q: 'A chance de sucesso em cada tentativa independente é 0,2. A probabilidade de o primeiro sucesso ocorrer na terceira tentativa é',
      alt: ['0,008.', '0,032.', '0,128.', '0,384.', '0,512.'], gab: 2, com: 'Dois fracassos e um sucesso: 0,8 × 0,8 × 0,2 = <b>0,128</b>.', ex: ['Contou três sucessos.', 'Contou um fracasso e dois sucessos.', '', 'Contou um sucesso em qualquer das três.', 'Contou três fracassos.'] },
    { id: 'wn-fcc07', b: 'FCC', tipo: 'ME', s: 'out', d: 2, k: 'wn-c16', pg: 'ccc-c', q: 'De um grupo com 4 mulheres e 6 homens, sorteiam-se 3 pessoas, sem reposição. O número de mulheres sorteadas segue a distribuição',
      alt: ['binomial.', 'de Poisson.', 'geométrica.', 'hipergeométrica.', 'exponencial.'], gab: 3, com: 'O grupo é pequeno, e a chance <b>muda</b> a cada sorteio.', ex: ['Ela exige chance constante.', 'Ela conta ocorrências em um período.', 'Ela conta tentativas até o primeiro sucesso.', '', 'Ela mede tempo.'] },
    { id: 'wn-fcc08', b: 'FCC', tipo: 'ME', s: 'var', d: 1, k: 'wn-c1', pg: 'c-ccc', q: 'É exemplo de variável aleatória discreta',
      alt: ['a altura de uma pessoa.', 'o número de filhos de uma família.', 'o peso de um pacote.', 'o tempo de uma viagem.', 'a temperatura de uma sala.'], gab: 1, com: 'Os filhos podem ser <b>contados</b>: 0, 1, 2…', ex: ['É medida contínua.', '', 'É medida contínua.', 'É medida contínua.', 'É medida contínua.'] }
  ]
});
