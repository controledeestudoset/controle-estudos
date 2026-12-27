/* Central de Estudos — Contabilidade de Custos › Custo-padrão e decisões. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'cc-padrao', revisado: '2026-12-26',
  fontes: 'Doutrina consagrada de custos; exemplos e contas próprios, conferidos por cálculo',
  resumo: [
    { t: '🎯 Custo-padrão', ini: 'é quanto o produto deveria custar. Depois, compara-se com o que custou de verdade.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tipo</th><th>Base</th><th>Uso</th></tr></thead><tbody>
      <tr><td><b>Ideal</b></td><td>Eficiência <b>máxima</b>, sem falhas</td><td>Meta de <b>longo</b> prazo</td></tr>
      <tr><td><b>Corrente</b></td><td>Considera falhas <b>que ainda não dá para eliminar</b></td><td>Meta do <b>próximo período</b></td></tr>
      <tr><td><b>Estimado</b></td><td>Média do <b>passado</b></td><td>Previsão</td></tr></tbody></table></div>
      <p>O corrente é <b>difícil, mas possível</b>. Serve para <b>controlar</b>: não substitui o custo real.</p>` },
    { t: '🔍 Variação de quantidade e de preço', ini: 'gastou mais do que devia? Pode ter usado mais material, pagado mais caro, ou os dois.', h: `
      <p><b>Exemplo:</b> padrão de 2 kg a R$ 10. Real de 3 kg a R$ 12.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Variação</th><th>Conta</th><th>Valor</th></tr></thead><tbody>
      <tr><td><b>Quantidade</b></td><td>1 kg a mais × preço <b>padrão</b> 10</td><td>10</td></tr>
      <tr><td><b>Preço</b></td><td>R$ 2 a mais × quantidade <b>padrão</b> 2</td><td>4</td></tr>
      <tr><td><b>Mista</b></td><td>1 × 2</td><td>2</td></tr>
      <tr><td><b>Total</b></td><td>36 − 20</td><td><b>16</b></td></tr></tbody></table></div>
      <p>Na <b>mão de obra</b>, a conta é igual. Os nomes mudam: <b>eficiência</b> (horas) e <b>taxa</b> (valor da hora).</p>` },
    { t: '🧷 Favorável, desfavorável e mista', ini: 'gastou mais que o padrão? Desfavorável. Gastou menos? Favorável.', h: `
      <ul><li>Real <b>maior</b> que o padrão: <b>desfavorável</b>.</li><li>Real <b>menor</b> que o padrão: <b>favorável</b>.</li></ul>
      <p><b>A mista</b> só existe quando <b>quantidade e preço</b> mudam juntos.</p>
      <p><b>Leia o enunciado:</b> algumas questões, inclusive do <b>Cebraspe</b>, juntam a mista à de <b>preço</b>. Nesse caso:</p>
      <p>variação de preço = diferença de preço × quantidade <b>real</b>.</p>
      <p>No exemplo anterior: 2 × 3 = <b>6</b>, que é 4 + 2.</p>` },
    { t: '🚧 Fator limitante', ini: 'faltam horas de máquina? Escolha o produto que dá mais dinheiro por hora, e não por unidade.', h: `
      <p><b>Margem de contribuição</b> = preço − custos e despesas variáveis.</p>
      <ul><li><b>Sem limitação:</b> prioridade à maior margem <b>por unidade</b>.</li><li><b>Com limitação:</b> maior margem <b>por unidade do recurso escasso</b>.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Produto</th><th>Margem</th><th>Horas</th><th>Por hora</th></tr></thead><tbody>
      <tr><td>A</td><td>60</td><td>3</td><td>20</td></tr><tr><td>B</td><td>40</td><td>1</td><td><b>40</b></td></tr></tbody></table></div>
      <p>Com poucas horas, o <b>B</b> vem primeiro, até o limite da <b>demanda</b>.</p>` },
    { t: '🏷️ Preço e decisões', ini: 'para decidir, olhe só o que muda com a decisão. O custo fixo que continua existindo não entra.', h: `
      <p><b>Preço pelo markup:</b> custo ÷ (1 − percentuais sobre o <b>preço</b>).</p>
      <p><b>Exemplo:</b> custo de 60; tributos, comissão e lucro somam 40% do preço. 60 ÷ 0,60 = <b>R$ 100</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Decisão</th><th>Compare</th></tr></thead><tbody>
      <tr><td><b>Fabricar ou comprar</b></td><td>Preço do fornecedor × custos <b>que deixam de existir</b></td></tr>
      <tr><td><b>Pedido especial</b>, com capacidade sobrando</td><td>Preço oferecido × custos <b>variáveis</b></td></tr></tbody></table></div>
      <p>O custo fixo <b>que continua</b> é <b>irrelevante</b> para a decisão.</p>` }
  ],
  bizus: ['Ideal é sonho; corrente é meta.', 'Muda um, segura o outro no padrão.', 'Mista: só quando os dois mudam.', 'Faltou recurso? Margem por recurso.', 'Só decide o custo que muda.'],
  jogos: [
    { id: 'vq-j1', tipo: 'liga', t: 'Qual custo-padrão?', op: ['Ideal', 'Corrente', 'Estimado'], itens: [
      { q: 'Meta possível para o próximo período', r: 1, e: 'Aceita falhas que ainda não dá para eliminar.' }, { q: 'Média dos períodos passados', r: 2, e: 'Olha para trás.' }, { q: 'Eficiência máxima', r: 0, e: 'Não admite falhas.' }] },
    { id: 'vq-j2', tipo: 'separa', t: 'Padrão: 5 kg a R$ 2. Real: 6 kg a R$ 2. Certo ou errado?', op: ['Certo', 'Errado'], itens: [
      { q: 'A variação de quantidade é de R$ 2', r: 0, e: '1 kg × R$ 2.' }, { q: 'A variação de preço é de R$ 2', r: 1, e: 'É zero: o preço não mudou.' }] },
    { id: 'vq-j3', tipo: 'separa', t: 'Favorável ou desfavorável?', op: ['Favorável', 'Desfavorável'], itens: [
      { q: 'Pagou menos pelo material do que o padrão', r: 0, e: 'Gastou menos.' }, { q: 'Usou mais horas do que o padrão', r: 1, e: 'Gastou mais.' }] },
    { id: 'vq-j4', tipo: 'separa', t: 'Faltam horas. X: margem de 50 em 5 horas. Y: margem de 30 em 1 hora. Qual primeiro?', op: ['X', 'Y'], itens: [
      { q: 'Com as horas limitadas', r: 1, e: '30 por hora, contra 10.' }, { q: 'Se não houvesse limite de horas', r: 0, e: 'Margem por unidade maior: 50.' }] },
    { id: 'vq-j5', tipo: 'separa', t: 'Para decidir se compra ou fabrica, o custo importa?', op: ['Importa', 'Não importa'], itens: [
      { q: 'Matéria-prima que deixará de ser usada', r: 0, e: 'Muda com a decisão.' }, { q: 'Aluguel da fábrica, que continuará igual', r: 1, e: 'Existe nos dois casos.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['pad', 'Tipos de custo-padrão'], ['var', 'Quantidade e preço'], ['mis', 'Sinal e variação mista'], ['lim', 'Fator limitante'], ['pre', 'Preço e decisões']],
  tec: [],
  cards: [
    { id: 'vq-c1', f: 'Padrão ideal × corrente?', v: '• Ideal: eficiência <b>máxima</b><br>• Corrente: meta <b>possível</b>' },
    { id: 'vq-c2', f: 'Variação de quantidade?', v: 'Diferença de quantidade × preço <b>padrão</b>' },
    { id: 'vq-c3', f: 'Variação de preço?', v: 'Diferença de preço × quantidade <b>padrão</b>' },
    { id: 'vq-c4', f: 'Variação mista?', v: 'Diferença de quantidade <b>×</b> diferença de preço' },
    { id: 'vq-c5', f: 'E se a mista fizer parte da de preço?', v: 'Diferença de preço × quantidade <b>real</b>' },
    { id: 'vq-c6', f: 'Real maior que o padrão?', v: 'Variação <b>desfavorável</b>' },
    { id: 'vq-c7', f: 'Há fator limitante. Que produto vem primeiro?', v: 'O de maior margem <b>por unidade do recurso escasso</b>' },
    { id: 'vq-c8', f: 'Preço pelo markup?', v: 'Custo ÷ <b>(1 − percentuais)</b>' },
    { id: 'vq-c9', f: 'Fabricar ou comprar?', v: 'Compare só os custos <b>que mudam</b>' },
    { id: 'vq-c10', f: 'Pedido especial com capacidade sobrando?', v: 'Aceite se o preço passar dos custos <b>variáveis</b>' }
  ],
  questoes: [
    { id: 'vq-ce01', b: 'Cebraspe', tipo: 'CE', s: 'pad', d: 2, k: 'vq-c1', q: 'O custo-padrão corrente leva em conta as ineficiências que a empresa ainda não consegue eliminar.', gab: 'C', com: 'Por isso, é uma meta <b>difícil, mas possível</b>.' },
    { id: 'vq-ce02', b: 'Cebraspe', tipo: 'CE', s: 'pad', d: 2, k: 'vq-c1', pg: 'c', q: 'O custo-padrão ideal funciona como meta de curto prazo.', gab: 'E', x: ['curto', 'longo'], com: '<b>O correto seria:</b> ele supõe eficiência <b>máxima</b>. A meta para o próximo período é o custo-padrão corrente.' },
    { id: 'vq-ce03', b: 'Cebraspe', tipo: 'CE', s: 'var', d: 2, k: 'vq-c2', q: 'O padrão de um produto é de 2 kg de material, a R$ 10,00 o quilo. Se foram usados 3 kg, ao mesmo preço, houve variação desfavorável de quantidade de R$ 10,00 por unidade.', gab: 'C', com: '1 kg a mais × 10 = <b>10</b>. Não há variação de preço nem mista.' },
    { id: 'vq-ce04', b: 'Cebraspe', tipo: 'CE', s: 'mis', d: 2, k: 'vq-c6', pg: 'i', q: 'Quando o custo real supera o custo-padrão, a variação é considerada favorável.', gab: 'E', x: ['favorável', 'desfavorável'], com: '<b>O correto seria:</b> gastou-se <b>mais</b> do que o previsto: a variação é desfavorável.' },
    { id: 'vq-ce05', b: 'Cebraspe', tipo: 'CE', s: 'mis', d: 3, k: 'vq-c4', pg: 'k', q: 'O padrão era de 100 kg de material, a R$ 5,00 o quilo. Foram usados 90 kg, a R$ 6,00. O custo real superou o padrão em R$ 50,00.', gab: 'E', x: ['R$ 50,00', 'R$ 40,00'], com: '<b>O correto seria:</b> real: 90 × 6 = 540. Padrão: 500. Diferença: <b>40</b>, desfavorável.' },
    { id: 'vq-ce06', b: 'Cebraspe', tipo: 'CE', s: 'lim', d: 3, k: 'vq-c7', pg: 'c', q: 'Se as horas-máquina forem insuficientes para atender à demanda, a empresa deve dar prioridade ao produto com maior margem de contribuição por unidade.', gab: 'E', x: ['por unidade', 'por hora-máquina'], com: '<b>O correto seria:</b> com recurso escasso, conta a margem <b>por unidade desse recurso</b>.' },
    { id: 'vq-ce07', b: 'Cebraspe', tipo: 'CE', s: 'lim', d: 2, k: 'vq-c7', q: 'Sem fator limitante, o produto cuja venda adicional mais contribui para o lucro é o de maior margem de contribuição unitária.', gab: 'C', com: 'Cada unidade a mais <b>soma</b> a sua margem ao resultado.' },
    { id: 'vq-ce08', b: 'Cebraspe', tipo: 'CE', s: 'pre', d: 3, k: 'vq-c8', pg: 'k', q: 'Um produto custa R$ 60,00. Se tributos, comissões e lucro somam 40% do preço de venda, o preço deve ser de R$ 84,00.', gab: 'E', x: ['R$ 84,00', 'R$ 100,00'], com: '<b>O correto seria:</b> os 40% incidem sobre o <b>preço</b>, e não sobre o custo: 60 ÷ 0,60 = <b>100</b>.' },
    { id: 'vq-ce09', b: 'Cebraspe', tipo: 'CE', s: 'pre', d: 3, k: 'vq-c10', q: 'Com capacidade ociosa, aceitar um pedido especial por preço menor do que o custo unitário total pode aumentar o lucro, desde que o preço supere os custos e as despesas variáveis do pedido.', gab: 'C', com: 'O custo fixo <b>já existe</b>. O que passar dos variáveis soma ao lucro.' },
    { id: 'vq-fgv01', b: 'FGV', tipo: 'ME', s: 'var', d: 2, k: 'vq-c2', pg: 'kk-kk', q: 'O padrão de um produto é de 4 kg de resina, a R$ 8,00 o quilo. Na produção de 1.000 unidades, usaram-se 5 kg por unidade, a R$ 9,00 o quilo. A empresa apura a variação mista em separado. A variação total de quantidade foi desfavorável em:',
      alt: ['R$ 1.000,00;', 'R$ 4.000,00;', 'R$ 8.000,00;', 'R$ 9.000,00;', 'R$ 13.000,00.'], gab: 2, com: '1 kg a mais × preço padrão 8 × 1.000 = <b>8.000</b>.', ex: ['É a variação mista.', 'É a variação de preço.', '', 'Usou o preço real, em vez do padrão.', 'É a variação total do material.'] },
    { id: 'vq-fgv02', b: 'FGV', tipo: 'ME', s: 'mis', d: 3, k: 'vq-c5', pg: 'k-kck', q: 'O padrão é de 3 kg de tecido, a R$ 20,00 o quilo. O real foi de 2,5 kg, a R$ 22,00. A empresa inclui a variação mista na variação de preço. Por unidade, a variação de preço foi de:',
      alt: ['R$ 1,00, favorável;', 'R$ 5,00, desfavorável;', 'R$ 5,00, favorável;', 'R$ 6,00, desfavorável;', 'R$ 10,00, favorável.'], gab: 1, com: 'Com a mista incluída, usa-se a quantidade <b>real</b>: 2 × 2,5 = <b>5</b>, desfavorável.', ex: ['É só a variação mista.', '', 'É a variação total: 55 − 60.', 'Usou a quantidade padrão: deixou a mista de fora.', 'É a variação de quantidade.'] },
    { id: 'vq-fgv03', b: 'FGV', tipo: 'ME', s: 'lim', d: 3, k: 'vq-c7', pg: 'xxk-x', q: 'Uma fábrica tem 900 horas-máquina. A demanda é de 200 unidades de cada produto. O A tem margem de contribuição de R$ 90,00 e usa 3 horas. O B, R$ 60,00 e 1,5 hora. O C, R$ 100,00 e 4 horas. A produção que maximiza o lucro é:',
      alt: ['200 de C e 33 de A;', '200 de B e 150 de C;', '200 de A, 200 de B e 200 de C;', '200 de A e 200 de B;', '300 de A.'], gab: 3, com: 'Por hora: A = 30, B = <b>40</b>, C = 25. Ordem: B (300 horas) e A (600 horas). Acabam as 900.', ex: ['Seguiu a margem por unidade, e não por hora.', 'O A rende mais por hora que o C.', 'Seriam necessárias 1.700 horas.', '', 'Passa da demanda e deixa o B, melhor por hora, de fora.'] },
    { id: 'vq-fgv04', b: 'FGV', tipo: 'ME', s: 'pre', d: 3, k: 'vq-c9', pg: 'ix-xk', q: 'Uma empresa fabrica 1.000 peças por mês. Cada uma tem custo variável de R$ 30,00 e recebe R$ 12,00 de custo fixo rateado, que continuará existindo. Um fornecedor oferece a peça por R$ 36,00, e a capacidade liberada não teria outro uso. A melhor decisão é:',
      alt: ['comprar, pois economiza R$ 6.000,00 por mês;', 'comprar, pois o fornecedor assume o custo fixo;', 'fabricar, pois comprar custaria R$ 6.000,00 a mais por mês;', 'tanto faz, pois os custos se igualam;', 'fabricar, pois comprar custaria R$ 36.000,00 a mais por mês.'], gab: 2, com: 'Ao comprar, a empresa deixa de gastar só <b>30</b> e passa a pagar <b>36</b>. Perde 6 por peça.', ex: ['Contou o custo fixo, que não deixa de existir.', 'O custo fixo continua na empresa.', '', 'Os custos que mudam são 30 e 36.', 'Esqueceu o custo variável que deixa de existir.'] },
    { id: 'vq-fgv05', b: 'FGV', tipo: 'ME', s: 'pre', d: 2, k: 'vq-c8', pg: 'kkkk-', q: 'Um produto custa R$ 78,00. Sobre o preço de venda incidem tributos de 18%, comissão de 4% e lucro desejado de 13%. O preço de venda deve ser de:',
      alt: ['R$ 93,98;', 'R$ 100,00;', 'R$ 105,30;', 'R$ 113,00;', 'R$ 120,00.'], gab: 4, com: '18 + 4 + 13 = 35%. 78 ÷ 0,65 = <b>120</b>.', ex: ['Esqueceu os tributos.', 'Esqueceu o lucro.', 'Aplicou os 35% sobre o custo.', 'Somou 35 reais ao custo.', ''] },
    { id: 'vq-fgv06', b: 'FGV', tipo: 'ME', s: 'pad', d: 2, k: 'vq-c1', pg: '-ccxx', q: 'Uma diretora quer fixar o custo que servirá de meta para o próximo trimestre. A meta deve exigir esforço, mas ser possível, mesmo com as máquinas antigas que não serão trocadas agora. Ela deve usar o custo-padrão:',
      alt: ['corrente, pois considera as limitações atuais;', 'ideal, pois supõe eficiência máxima;', 'estimado, pois repete a média do passado;', 'ideal, pois ignora o prazo;', 'corrente, pois dispensa a comparação com o real.'], gab: 0, com: 'Ele aceita as falhas que <b>ainda não dá</b> para eliminar.', ex: ['', 'Seria inalcançável com as máquinas antigas.', 'A média do passado não exige esforço.', 'O ideal é meta de longo prazo.', 'A comparação é a razão de existir do padrão.'] },
    { id: 'vq-fgv07', b: 'FGV', tipo: 'ME', s: 'var', d: 3, k: 'vq-c3', pg: 'ikik-', q: 'O padrão de um serviço é de 2 horas de mão de obra, a R$ 30,00 a hora. O real foi de 2,5 horas, a R$ 28,00. A variação mista é apurada em separado. As variações de eficiência e de taxa são, respectivamente:',
      alt: ['R$ 4,00 favorável e R$ 15,00 desfavorável;', 'R$ 14,00 desfavorável e R$ 4,00 favorável;', 'R$ 15,00 favorável e R$ 4,00 desfavorável;', 'R$ 15,00 desfavorável e R$ 5,00 favorável;', 'R$ 15,00 desfavorável e R$ 4,00 favorável.'], gab: 4, com: 'Eficiência: 0,5 × 30 = <b>15</b>, desfavorável. Taxa: 2 × 2 = <b>4</b>, favorável.', ex: ['Trocou os nomes das variações.', 'Usou a taxa real na variação de eficiência.', 'Trocou os sinais.', 'Usou as horas reais na variação de taxa.', ''] },
    { id: 'vq-fcc01', b: 'FCC', tipo: 'ME', s: 'pad', d: 1, k: 'vq-c1', pg: 'ccc-c', q: 'O custo fixado como meta para o próximo período, possível de alcançar com esforço e com os recursos de que a empresa dispõe, é o custo-padrão',
      alt: ['ideal.', 'estimado.', 'histórico.', 'corrente.', 'de oportunidade.'], gab: 3, com: 'É o mais usado para o <b>controle</b> dos custos.', ex: ['Supõe eficiência máxima.', 'Parte da média do passado.', 'É o custo real, já ocorrido.', '', 'É o ganho da alternativa não escolhida.'] },
    { id: 'vq-fcc02', b: 'FCC', tipo: 'ME', s: 'var', d: 2, k: 'vq-c3', pg: 'i-xkc', q: 'O padrão era de 10 kg de material, a R$ 6,00 o quilo. Foram usados 10 kg, a R$ 7,00. Houve variação',
      alt: ['favorável de preço, de R$ 10,00.', 'desfavorável de preço, de R$ 10,00.', 'mista, de R$ 10,00.', 'desfavorável de preço, de R$ 70,00.', 'desfavorável de quantidade, de R$ 10,00.'], gab: 1, com: 'A quantidade não mudou. Preço: 1 × 10 = <b>10</b>.', ex: ['Pagou-se mais do que o padrão.', '', 'A mista exige mudança de quantidade e de preço.', 'É o custo real, e não a variação.', 'A quantidade usada foi a prevista.'] },
    { id: 'vq-fcc03', b: 'FCC', tipo: 'ME', s: 'var', d: 3, k: 'vq-c2', pg: 'cccc-', q: 'Quando a variação mista é apurada em separado, a variação de quantidade do material é obtida pela multiplicação da diferença entre as quantidades real e padrão',
      alt: ['pelo preço real.', 'pelo custo real total.', 'pela diferença entre os preços.', 'pela quantidade padrão.', 'pelo preço padrão.'], gab: 4, com: 'Para isolar o efeito da quantidade, o preço fica no <b>padrão</b>.', ex: ['Misturaria o efeito do preço.', 'Não isola o efeito da quantidade.', 'É a variação mista.', 'Quantidade multiplicada por quantidade não dá valor.', ''] },
    { id: 'vq-fcc04', b: 'FCC', tipo: 'ME', s: 'mis', d: 2, k: 'vq-c4', pg: '-kkkk', q: 'O padrão é de 5 kg, a R$ 4,00 o quilo. O real foi de 6 kg, a R$ 5,00. A variação mista, apurada em separado, é de',
      alt: ['R$ 1,00.', 'R$ 4,00.', 'R$ 5,00.', 'R$ 9,00.', 'R$ 10,00.'], gab: 0, com: '1 kg a mais × R$ 1 a mais = <b>1</b>. Total: 4 + 5 + 1 = 10.', ex: ['', 'É a variação de quantidade.', 'É a variação de preço.', 'É a soma das variações de quantidade e de preço.', 'É a variação total.'] },
    { id: 'vq-fcc05', b: 'FCC', tipo: 'ME', s: 'lim', d: 3, k: 'vq-c7', pg: 'kk-kk', q: 'A matéria-prima é escassa. As margens de contribuição unitárias e o consumo de matéria-prima são: P, R$ 48,00 e 3 kg; Q, R$ 30,00 e 1,5 kg; R, R$ 60,00 e 5 kg; S, R$ 20,00 e 2 kg; T, R$ 45,00 e 2,5 kg. O produto prioritário é',
      alt: ['P.', 'R.', 'Q.', 'S.', 'T.'], gab: 2, com: 'Por quilo: P 16, Q <b>20</b>, R 12, S 10 e T 18.', ex: ['Rende R$ 16,00 por quilo.', 'Tem a maior margem por unidade, mas rende R$ 12,00 por quilo.', '', 'Rende R$ 10,00 por quilo.', 'Rende R$ 18,00 por quilo.'] },
    { id: 'vq-fcc06', b: 'FCC', tipo: 'ME', s: 'lim', d: 2, k: 'vq-c7', pg: '-xxxx', q: 'Considera-se fator limitante da produção',
      alt: ['o recurso escasso, que impede atender a toda a demanda.', 'o produto com menor preço.', 'o custo fixo rateado aos produtos.', 'a despesa com maior valor.', 'o estoque de produtos acabados.'], gab: 0, com: 'Pode ser hora-máquina, material ou mão de obra.', ex: ['', 'Preço baixo não limita a produção.', 'Ele não limita a quantidade produzida.', 'O valor da despesa não limita a produção.', 'Ele ajuda a atender à demanda.'] },
    { id: 'vq-fcc07', b: 'FCC', tipo: 'ME', s: 'pre', d: 2, k: 'vq-c8', pg: '-ckkk', q: 'O mercado só aceita pagar R$ 200,00 por um produto. Tributos somam 20% do preço, e o lucro desejado é de 10% do preço. O custo máximo do produto é de',
      alt: ['R$ 140,00.', 'R$ 153,85.', 'R$ 160,00.', 'R$ 170,00.', 'R$ 180,00.'], gab: 0, com: '200 − 30% de 200 = 200 − 60 = <b>140</b>.', ex: ['', 'Dividiu por 1,30: os percentuais incidem sobre o preço.', 'Esqueceu o lucro.', 'Descontou só 15%.', 'Esqueceu os tributos.'] },
    { id: 'vq-fcc08', b: 'FCC', tipo: 'ME', s: 'pre', d: 3, k: 'vq-c10', pg: 'ixk-k', q: 'Uma fábrica pode produzir 1.000 unidades por mês e produz 800. Recebe um pedido especial de 150 unidades, a R$ 45,00 cada. O custo variável é de R$ 32,00, e o fixo rateado, de R$ 20,00 por unidade. Se aceitar o pedido, sem outros gastos, o lucro',
      alt: ['diminuirá R$ 1.050,00.', 'não mudará.', 'aumentará R$ 6.750,00.', 'aumentará R$ 1.950,00.', 'diminuirá R$ 4.800,00.'], gab: 3, com: 'Há capacidade sobrando. (45 − 32) × 150 = 13 × 150 = <b>1.950</b> a mais.', ex: ['Contou o custo fixo, que já existe.', 'Cada unidade deixa R$ 13,00 de margem.', 'É a receita do pedido, sem descontar os custos.', '', 'Contou só o custo variável, sem a receita.'] }
  ]
});
