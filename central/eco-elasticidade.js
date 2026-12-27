/* Central de Estudos — Economia › Elasticidades. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'eco-elasticidade', revisado: '2026-12-26',
  fontes: 'Teoria microeconômica consagrada; exemplos e contas próprios, conferidos por cálculo',
  resumo: [
    { t: '📏 Elasticidade-preço da demanda', ini: 'mede o quanto as pessoas reagem quando o preço muda. Se o sal sobe 10%, quase ninguém deixa de comprar. Se a viagem sobe 10%, muita gente desiste.', h: `
      <p><b>EPD = variação % da quantidade ÷ variação % do preço</b></p>
      <p>O resultado é negativo, porque preço e quantidade andam em sentidos opostos. As provas costumam usar o valor <b>sem o sinal</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Valor sem sinal</th><th>Demanda</th></tr></thead><tbody>
      <tr><td>Maior que 1</td><td><b>Elástica</b>: reage muito</td></tr>
      <tr><td>Igual a 1</td><td><b>Unitária</b></td></tr>
      <tr><td>Menor que 1</td><td><b>Inelástica</b>: reage pouco</td></tr>
      <tr><td>Zero</td><td><b>Perfeitamente inelástica</b>: reta vertical</td></tr>
      <tr><td>Infinito</td><td><b>Perfeitamente elástica</b>: reta horizontal</td></tr></tbody></table></div>
      <p><b>Exemplo:</b> o preço sobe 10% e a quantidade cai 5%. EPD = 5 ÷ 10 = <b>0,5</b>: inelástica.</p>` },
    { t: '🔎 O que torna a demanda elástica', ini: 'quanto mais fácil trocar o produto por outro, mais a pessoa reage ao preço.', h: `
      <p><b>A demanda é mais elástica quando:</b></p>
      <ul><li>há muitos <b>substitutos</b> próximos;</li><li>o bem é <b>supérfluo</b>, e não essencial;</li>
      <li>o gasto <b>pesa muito</b> no orçamento;</li><li>há <b>mais tempo</b> para se adaptar;</li>
      <li>o mercado é definido de forma <b>restrita</b>: “uma marca de arroz” reage mais do que “alimentos”.</li></ul>
      <p><b>Na demanda em linha reta</b>, a elasticidade <b>muda em cada ponto</b>: é elástica na parte de cima, unitária no meio e inelástica na parte de baixo.</p>` },
    { t: '💵 Receita total', ini: 'subir o preço aumenta o caixa? Depende de quantos clientes vão embora. Se poucos saem, a receita sobe.', h: `
      <p><b>Receita total = preço × quantidade</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Demanda</th><th>Preço sobe</th><th>Preço cai</th></tr></thead><tbody>
      <tr><td><b>Elástica</b></td><td>Receita <b>cai</b></td><td>Receita <b>sobe</b></td></tr>
      <tr><td><b>Inelástica</b></td><td>Receita <b>sobe</b></td><td>Receita <b>cai</b></td></tr>
      <tr><td><b>Unitária</b></td><td colspan="2">Receita <b>não muda</b></td></tr></tbody></table></div>
      <p>Na demanda em linha reta, a receita é <b>máxima</b> no ponto de elasticidade <b>unitária</b>.</p>` },
    { t: '🔗 Renda, cruzada e oferta', ini: 'a mesma conta serve para medir a reação à renda, ao preço de outro bem ou a reação do produtor. Aqui o sinal importa.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Elasticidade</th><th>Positiva</th><th>Negativa</th></tr></thead><tbody>
      <tr><td><b>Renda</b></td><td>Bem <b>normal</b></td><td>Bem <b>inferior</b></td></tr>
      <tr><td><b>Cruzada</b></td><td><b>Substitutos</b></td><td><b>Complementares</b></td></tr></tbody></table></div>
      <ul><li><b>Renda maior que 1:</b> bem normal de <b>luxo</b> (superior).</li>
      <li><b>Renda entre 0 e 1:</b> bem normal <b>necessário</b>.</li>
      <li><b>Cruzada zero:</b> bens <b>independentes</b>.</li></ul>
      <p><b>Exemplo da cruzada:</b> o preço de X sobe 10% e a demanda por Y sobe 4%. São 4 ÷ 10 = <b>+0,4</b>: substitutos.</p>
      <p><b>Elasticidade-preço da oferta:</b> em regra é <b>positiva</b> e cresce com o <b>tempo</b> de adaptação do produtor.</p>` },
    { t: '🧾 Quem paga o imposto?', ini: 'a lei diz quem recolhe, mas o mercado decide quem suporta. Quem tem menos saída acaba pagando a maior parte.', h: `
      <p><b>O lado mais inelástico suporta a maior parte do tributo</b>, seja quem for o obrigado a recolher.</p>
      <ul><li>Demanda <b>perfeitamente inelástica</b>: o <b>consumidor</b> paga tudo.</li>
      <li>Demanda <b>perfeitamente elástica</b>: o <b>produtor</b> paga tudo.</li></ul>
      <p><b>Parte do consumidor</b> = Eo ÷ (Eo + Ed)<br><b>Parte do produtor</b> = Ed ÷ (Eo + Ed)</p>
      <p>Eo é a elasticidade da oferta, e Ed, a da demanda sem o sinal.</p>
      <p><b>Exemplo:</b> Eo = 3 e Ed = 1. Consumidor: 3 ÷ 4 = <b>75%</b>. Produtor: <b>25%</b>.</p>
      <p><b>Peso morto:</b> é a perda de eficiência pelas trocas que deixam de ocorrer. Cresce quando oferta e demanda são <b>mais elásticas</b>.</p>` }
  ],
  bizus: ['Em cima vai a quantidade; embaixo, o preço.', 'Tem substituto? Tem fuga.', 'Elástica: preço e receita brigam. Inelástica: andam juntos.', 'Cruzada: “+” substitui, “−” acompanha.', 'Quem não consegue fugir paga o imposto.'],
  jogos: [
    { id: 'el-j1', tipo: 'separa', t: 'O preço subiu 10%. Como é a demanda?', op: ['Elástica', 'Inelástica', 'Unitária'], itens: [
      { q: 'A quantidade caiu 20%', r: 0, e: '20 ÷ 10 = 2.' }, { q: 'A quantidade caiu 3%', r: 1, e: '3 ÷ 10 = 0,3.' }, { q: 'A quantidade caiu 10%', r: 2, e: '10 ÷ 10 = 1.' }] },
    { id: 'el-j2', tipo: 'separa', t: 'Isso deixa a demanda mais ou menos elástica?', op: ['Mais elástica', 'Menos elástica'], itens: [
      { q: 'Muitos substitutos', r: 0, e: 'É fácil trocar.' }, { q: 'Bem essencial', r: 1, e: 'A pessoa precisa comprar.' }, { q: 'Mais tempo para se adaptar', r: 0, e: 'Dá para achar alternativas.' }] },
    { id: 'el-j3', tipo: 'separa', t: 'O que ocorre com a receita total?', op: ['Sobe', 'Cai'], itens: [
      { q: 'Demanda elástica, preço sobe', r: 1, e: 'A quantidade cai mais do que o preço sobe.' }, { q: 'Demanda inelástica, preço sobe', r: 0, e: 'Poucos deixam de comprar.' }, { q: 'Demanda elástica, preço cai', r: 0, e: 'Vende-se bem mais.' }] },
    { id: 'el-j4', tipo: 'liga', t: 'O que o sinal indica?', op: ['Substitutos', 'Complementares', 'Bem inferior'], itens: [
      { q: 'Elasticidade cruzada positiva', r: 0, e: 'Um toma o lugar do outro.' }, { q: 'Elasticidade cruzada negativa', r: 1, e: 'São usados juntos.' }, { q: 'Elasticidade-renda negativa', r: 2, e: 'Renda sobe, demanda cai.' }] },
    { id: 'el-j5', tipo: 'separa', t: 'Quem suporta a maior parte do tributo?', op: ['Consumidor', 'Produtor'], itens: [
      { q: 'Demanda menos elástica que a oferta', r: 0, e: 'O consumidor tem menos saída.' }, { q: 'Oferta menos elástica que a demanda', r: 1, e: 'O produtor tem menos saída.' }, { q: 'Demanda perfeitamente elástica', r: 1, e: 'O consumidor foge de qualquer aumento.' }] }
  ],
  lei: [],
  subs: [['epd', 'Elasticidade-preço'], ['fat', 'O que influencia'], ['rec', 'Receita total'], ['out', 'Renda, cruzada e oferta'], ['trib', 'Incidência do tributo']],
  tec: [],
  cards: [
    { id: 'el-c1', f: 'Fórmula da elasticidade-preço da demanda?', v: '<b>Variação % da quantidade ÷ variação % do preço</b>' },
    { id: 'el-c2', f: 'Elástica × inelástica (sem o sinal)?', v: '• Elástica: <b>maior que 1</b><br>• Inelástica: <b>menor que 1</b>' },
    { id: 'el-c3', f: 'O que deixa a demanda mais elástica?', v: '• <b>Substitutos</b><br>• Peso no orçamento<br>• Mais <b>tempo</b>' },
    { id: 'el-c4', f: 'Demanda inelástica: preço sobe, e a receita?', v: '<b>Sobe</b>.' },
    { id: 'el-c5', f: 'Demanda elástica: preço sobe, e a receita?', v: '<b>Cai</b>.' },
    { id: 'el-c6', f: 'Demanda em linha reta: onde a receita é máxima?', v: 'Na elasticidade <b>unitária</b>.' },
    { id: 'el-c7', f: 'Elasticidade-renda negativa?', v: 'Bem <b>inferior</b>.' },
    { id: 'el-c8', f: 'Elasticidade cruzada positiva × negativa?', v: '• Positiva: <b>substitutos</b><br>• Negativa: <b>complementares</b>' },
    { id: 'el-c9', f: 'Quem suporta a maior parte do tributo?', v: 'O lado <b>mais inelástico</b>.' },
    { id: 'el-c10', f: 'Quando o peso morto do tributo é maior?', v: 'Com oferta e demanda <b>mais elásticas</b>.' }
  ],
  questoes: [
    { id: 'el-ce01', b: 'Cebraspe', tipo: 'CE', s: 'epd', d: 2, k: 'el-c2', pg: 'c', q: 'Se o preço de um bem aumenta 10% e a quantidade demandada cai 4%, a demanda por esse bem é elástica nessa faixa de preços.', gab: 'E', x: ['elástica', 'inelástica'], com: '<b>O correto seria:</b> <b>inelástica</b>. A conta é 4 ÷ 10 = <b>0,4</b>, valor menor que 1.' },
    { id: 'el-ce02', b: 'Cebraspe', tipo: 'CE', s: 'epd', d: 2, k: 'el-c2', q: 'A demanda perfeitamente inelástica é representada por uma reta vertical, pois a quantidade demandada não reage ao preço.', gab: 'C', com: 'A elasticidade é <b>zero</b>: qualquer que seja o preço, a quantidade é a mesma.' },
    { id: 'el-ce03', b: 'Cebraspe', tipo: 'CE', s: 'fat', d: 2, k: 'el-c3', pg: 'i', q: 'Mantidos os demais fatores, a demanda por um bem tende a ser menos elástica no longo prazo do que no curto prazo.', gab: 'E', x: ['menos elástica no longo prazo do que no curto prazo', 'mais elástica no longo prazo do que no curto prazo'], com: '<b>O correto seria:</b> <b>mais elástica</b> no longo prazo. Com tempo, o consumidor encontra substitutos e muda hábitos.' },
    { id: 'el-ce04', b: 'Cebraspe', tipo: 'CE', s: 'epd', d: 3, k: 'el-c6', pg: 'c', q: 'Em uma curva de demanda linear e decrescente, a elasticidade-preço é constante, assim como a inclinação da curva.', gab: 'E', x: ['é constante, assim como a inclinação da curva', 'varia ao longo da curva, embora a inclinação seja constante'], com: '<b>O correto seria:</b> só a <b>inclinação</b> é constante. A elasticidade muda em cada ponto, porque depende também da relação entre preço e quantidade.' },
    { id: 'el-ce05', b: 'Cebraspe', tipo: 'CE', s: 'rec', d: 2, k: 'el-c4', q: 'Se a demanda por um bem é inelástica, um aumento do preço eleva a receita total dos vendedores.', gab: 'C', com: 'A quantidade cai em proporção <b>menor</b> do que o preço sobe. O produto dos dois aumenta.' },
    { id: 'el-ce06', b: 'Cebraspe', tipo: 'CE', s: 'out', d: 2, k: 'el-c8', q: 'Se a elasticidade-preço cruzada da demanda entre dois bens é negativa, esses bens são complementares.', gab: 'C', com: 'O preço de um sobe e a demanda pelo outro <b>cai</b>, porque são consumidos juntos.' },
    { id: 'el-ce07', b: 'Cebraspe', tipo: 'CE', s: 'out', d: 3, k: 'el-c7', pg: 'x', q: 'Um bem cuja elasticidade-renda da demanda é igual a 0,6 é classificado como bem inferior.', gab: 'E', x: ['bem inferior', 'bem normal'], com: '<b>O correto seria:</b> bem <b>normal</b>, do tipo necessário. Só o valor <b>negativo</b> indica bem inferior.' },
    { id: 'el-ce08', b: 'Cebraspe', tipo: 'CE', s: 'trib', d: 2, k: 'el-c9', pg: 'r', q: 'O ônus de um imposto sobre a venda recai integralmente sobre quem a lei obriga a recolhê-lo.', gab: 'E', x: ['integralmente sobre quem a lei obriga a recolhê-lo', 'em maior parte sobre o lado do mercado menos elástico'], com: '<b>O correto seria:</b> a divisão depende das <b>elasticidades</b>. O lado mais inelástico suporta a maior parte, seja quem for o obrigado pela lei.' },
    { id: 'el-ce09', b: 'Cebraspe', tipo: 'CE', s: 'trib', d: 3, k: 'el-c10', q: 'Tudo o mais constante, o peso morto de um imposto sobre vendas é maior quando a demanda é mais elástica.', gab: 'C', com: 'Com mais elasticidade, a quantidade negociada cai mais. Deixam de ocorrer mais trocas que seriam vantajosas.' },
    { id: 'el-fgv01', b: 'FGV', tipo: 'ME', s: 'epd', d: 2, k: 'el-c1', pg: 'k-kkk', q: 'Uma loja aumentou o preço de um produto de R$ 50 para R$ 55. A quantidade vendida caiu de 200 para 150 unidades. Com base nos valores iniciais, a elasticidade-preço da demanda, em módulo, é igual a:',
      alt: ['0,4;', '2,5;', '3,3;', '5,0;', '10,0.'], gab: 1, com: 'Preço: +5 ÷ 50 = 10%. Quantidade: −50 ÷ 200 = 25%. EPD = 25 ÷ 10 = <b>2,5</b>.', ex: ['Dividiu a variação do preço pela da quantidade.', '', 'Calculou a variação da quantidade sobre 150, e não sobre 200.', 'É a variação do preço em reais, e não uma elasticidade.', 'É a variação de 50 unidades dividida por R$ 5, sem usar percentuais.'] },
    { id: 'el-fgv02', b: 'FGV', tipo: 'ME', s: 'rec', d: 2, k: 'el-c5', pg: 'i-kcx', q: 'Uma empresa de ônibus de turismo sabe que a demanda por suas viagens tem elasticidade-preço, em módulo, igual a 1,8. Se ela reduzir um pouco o preço, mantidos os demais fatores, a receita total:',
      alt: ['diminuirá, pois a demanda é elástica;', 'aumentará, pois a quantidade cresce em proporção maior que a queda do preço;', 'diminuirá 1,8% para cada 1% de queda no preço;', 'aumentará, pois a demanda é inelástica;', 'não se alterará, pois o preço não influencia a receita.'], gab: 1, com: 'A demanda é <b>elástica</b>. A quantidade sobe em proporção maior do que o preço cai, e a receita <b>aumenta</b>.', ex: ['Na demanda elástica, preço e receita andam em sentidos opostos.', '', 'O 1,8 mede a reação da quantidade, e não da receita.', 'Com módulo maior que 1, a demanda é elástica.', 'A receita só não muda na elasticidade unitária.'] },
    { id: 'el-fgv03', b: 'FGV', tipo: 'ME', s: 'out', d: 2, k: 'el-c8', pg: 'cckk-', q: 'O preço do produto X subiu 20%, e a quantidade demandada do produto Y aumentou 10%, com os demais fatores constantes. A elasticidade-preço cruzada e a relação entre os bens são, respectivamente:',
      alt: ['+0,5; complementares;', '−0,5; complementares;', '+2,0; substitutos;', '−2,0; complementares;', '+0,5; substitutos.'], gab: 4, com: 'A conta é 10 ÷ 20 = <b>+0,5</b>. O sinal positivo indica que Y tomou o lugar de X: são <b>substitutos</b>.', ex: ['A conta está certa, mas o sinal positivo indica substitutos.', 'Os dois variaram no mesmo sentido: o sinal é positivo.', 'A divisão foi invertida.', 'A divisão e o sinal estão trocados.', ''] },
    { id: 'el-fgv04', b: 'FGV', tipo: 'ME', s: 'trib', d: 3, k: 'el-c9', pg: 'ikk-k', q: 'Em um mercado competitivo, a elasticidade-preço da oferta é 2 e a da demanda, em módulo, é 0,5. O governo cria um pequeno imposto por unidade. A parcela do imposto suportada pelos consumidores é de:',
      alt: ['20%;', '25%;', '50%;', '80%;', '100%.'], gab: 3, com: 'Consumidor: Eo ÷ (Eo + Ed) = 2 ÷ 2,5 = <b>80%</b>. A demanda é o lado menos elástico, e por isso paga mais.', ex: ['É a parcela dos produtores.', 'É a divisão de 0,5 por 2, que não mede a parcela.', 'Só seria metade com elasticidades iguais.', '', 'Só ocorreria com demanda perfeitamente inelástica ou oferta perfeitamente elástica.'] },
    { id: 'el-fgv05', b: 'FGV', tipo: 'ME', s: 'fat', d: 2, k: 'el-c3', pg: 'ii-xi', q: 'Entre os bens a seguir, espera-se demanda mais elástica ao preço para:',
      alt: ['um remédio de uso contínuo sem similar;', 'o sal de cozinha;', 'determinada marca de biscoito, vendida ao lado de várias outras;', 'os alimentos em geral;', 'a água tratada em uma cidade com um só fornecedor.'], gab: 2, com: 'Uma <b>marca específica</b> tem muitos substitutos próximos: as outras marcas. Fica fácil trocar.', ex: ['Sem substituto, o consumidor quase não reage.', 'É essencial e pesa pouco no orçamento.', '', 'Categoria ampla tem poucos substitutos.', 'É essencial e não tem alternativa próxima.'] },
    { id: 'el-fgv06', b: 'FGV', tipo: 'ME', s: 'rec', d: 3, k: 'el-c6', pg: 'ik-kx', q: 'A demanda por um serviço é dada por Q = 100 − 2P. O preço que torna máxima a receita total é:',
      alt: ['R$ 10;', 'R$ 20;', 'R$ 25;', 'R$ 40;', 'R$ 50.'], gab: 2, com: 'RT = P × (100 − 2P) = 100P − 2P². O ponto máximo é P = 100 ÷ 4 = <b>25</b>, em que a elasticidade é unitária.', ex: ['A receita seria 10 × 80 = 800.', 'A receita seria 20 × 60 = 1.200, menor que 1.250.', '', 'A receita seria 40 × 20 = 800.', 'Nesse preço, a quantidade é zero.'] },
    { id: 'el-fgv07', b: 'FGV', tipo: 'ME', s: 'out', d: 3, k: 'el-c7', pg: '-cckc', q: 'A renda média de uma cidade subiu 5%, e a demanda por viagens aéreas subiu 12%, com os demais fatores constantes. Com base nesses dados, as viagens aéreas são, nessa cidade:',
      alt: ['bem normal de luxo, com elasticidade-renda de 2,4;', 'bem inferior, com elasticidade-renda de 2,4;', 'bem complementar à renda, com elasticidade de −2,4;', 'bem normal necessário, com elasticidade-renda de 0,42;', 'bem independente da renda, com elasticidade de zero.'], gab: 0, com: 'Elasticidade-renda: 12 ÷ 5 = <b>2,4</b>. Sendo maior que 1, trata-se de bem normal de <b>luxo</b>.', ex: ['', 'O bem inferior tem elasticidade-renda negativa.', 'Complementar é relação entre dois bens, e o sinal é positivo.', 'A divisão foi invertida.', 'A demanda reagiu à renda.'] },
    { id: 'el-fcc01', b: 'FCC', tipo: 'ME', s: 'epd', d: 2, k: 'el-c2', pg: 'cic-c', q: 'Quando a elasticidade-preço da demanda, em módulo, é igual a 1, um aumento de 1% no preço provoca, na quantidade demandada,',
      alt: ['nenhuma alteração.', 'aumento de 1%.', 'queda superior a 1%.', 'queda de 1%.', 'queda inferior a 1%.'], gab: 3, com: 'Na elasticidade <b>unitária</b>, as duas variações têm o mesmo tamanho e sentidos opostos.', ex: ['Isso ocorre na demanda perfeitamente inelástica.', 'Preço e quantidade demandada variam em sentidos opostos.', 'Isso ocorre na demanda elástica.', '', 'Isso ocorre na demanda inelástica.'] },
    { id: 'el-fcc02', b: 'FCC', tipo: 'ME', s: 'rec', d: 2, k: 'el-c4', pg: 'i-ccx', q: 'Uma safra ruim elevou o preço de um alimento básico, de demanda inelástica. Para o conjunto dos produtores, a receita total com a venda desse alimento',
      alt: ['diminuiu.', 'aumentou.', 'não se alterou.', 'caiu na mesma proporção da safra.', 'tornou-se nula.'], gab: 1, com: 'Na demanda inelástica, o preço sobe em proporção <b>maior</b> do que a queda da quantidade.', ex: ['Isso ocorreria com demanda elástica.', '', 'Isso ocorreria com elasticidade unitária.', 'A alta do preço compensou, com folga, a queda da quantidade.', 'Houve venda, a preço maior.'] },
    { id: 'el-fcc03', b: 'FCC', tipo: 'ME', s: 'fat', d: 2, k: 'el-c3', pg: 'iiii-', q: 'Torna a demanda por um bem mais elástica ao preço',
      alt: ['a ausência de substitutos.', 'o seu caráter essencial.', 'o seu pequeno peso no orçamento.', 'o prazo curto para adaptação.', 'a existência de muitos substitutos próximos.'], gab: 4, com: 'Quem tem <b>opções parecidas</b> troca de produto quando o preço sobe.', ex: ['Sem alternativa, o consumidor reage pouco.', 'O consumidor precisa comprar mesmo mais caro.', 'Gasto pequeno quase não muda a decisão.', 'Com pouco tempo, a reação é menor.', ''] },
    { id: 'el-fcc04', b: 'FCC', tipo: 'ME', s: 'out', d: 2, k: 'el-c8', pg: 'cc-cx', q: 'Se o aumento do preço do café reduz a demanda por açúcar, com os demais fatores constantes, a elasticidade-preço cruzada entre os dois bens é',
      alt: ['positiva, e os bens são substitutos.', 'negativa, e os bens são substitutos.', 'negativa, e os bens são complementares.', 'nula, e os bens são independentes.', 'positiva, e os bens são inferiores.'], gab: 2, com: 'A demanda de um <b>cai</b> quando o preço do outro sobe: o sinal é negativo e os bens são <b>complementares</b>.', ex: ['Substitutos variam no mesmo sentido.', 'O sinal está certo, mas a classificação, não.', '', 'Houve reação da demanda por açúcar.', 'Bem inferior é definido pela reação à renda.'] },
    { id: 'el-fcc05', b: 'FCC', tipo: 'ME', s: 'trib', d: 2, k: 'el-c9', pg: '-xxri', q: 'Em um mercado competitivo com oferta de elasticidade normal, a demanda por um medicamento é perfeitamente inelástica. O imposto por unidade criado sobre a venda será suportado',
      alt: ['integralmente pelos compradores.', 'metade por compradores e metade por vendedores.', 'em maior parte pelos vendedores.', 'por quem a lei indicar como contribuinte.', 'integralmente pelos vendedores.'], gab: 0, com: 'O consumidor não reduz a compra, qualquer que seja o preço. O vendedor <b>repassa tudo</b>.', ex: ['', 'A divisão igual exige elasticidades iguais.', 'O lado mais inelástico é o dos compradores.', 'A lei define quem recolhe, e não quem suporta.', 'Isso ocorreria com demanda perfeitamente elástica.'] },
    { id: 'el-fcc06', b: 'FCC', tipo: 'ME', s: 'epd', d: 3, k: 'el-c1', pg: 'kk-kk', q: 'O preço de um bem é R$ 20 e a quantidade demandada é dada por Q = 200 − 5P. Nesse ponto, a elasticidade-preço da demanda, em módulo, é',
      alt: ['0,2.', '0,5.', '1,0.', '2,0.', '5,0.'], gab: 2, com: 'Q = 200 − 100 = 100. Elasticidade = inclinação × P ÷ Q = 5 × 20 ÷ 100 = <b>1</b>.', ex: ['É 20 ÷ 100, sem multiplicar pela inclinação.', 'Trocou a quantidade 100 por 200.', '', 'Usou quantidade 50 em vez de 100.', 'É só a inclinação da função.'] },
    { id: 'el-fcc07', b: 'FCC', tipo: 'ME', s: 'trib', d: 3, k: 'el-c10', pg: 'ixi-r', q: 'Sobre os efeitos de um imposto por unidade em mercado competitivo, é correto afirmar que o peso morto',
      alt: ['é maior quanto menos elástica for a demanda.', 'corresponde ao valor arrecadado pelo governo.', 'é maior quanto menos elástica for a oferta.', 'é nulo se a demanda for perfeitamente inelástica.', 'independe das elasticidades de oferta e demanda.'], gab: 3, com: 'O peso morto vem da <b>queda da quantidade</b> negociada. Se um dos lados não reage, a quantidade não muda.', ex: ['É o contrário: cresce com a elasticidade.', 'A arrecadação é transferência, e não peso morto.', 'É o contrário: cresce com a elasticidade.', '', 'Ele depende diretamente delas.'] },
    { id: 'el-fcc08', b: 'FCC', tipo: 'ME', s: 'out', d: 3, k: 'el-c7', pg: 'x-cck', q: 'A elasticidade-renda da demanda por um bem é igual a −0,5. Se a renda dos consumidores aumentar 10%, com os demais fatores constantes, a quantidade demandada',
      alt: ['cairá 5%, por se tratar de bem normal necessário.', 'cairá 5%, por se tratar de bem inferior.', 'aumentará 5%, por se tratar de bem inferior.', 'aumentará 5%, por se tratar de bem normal.', 'cairá 20%, por se tratar de bem inferior.'], gab: 1, com: 'A variação é −0,5 × 10% = <b>−5%</b>. O sinal negativo indica bem <b>inferior</b>.', ex: ['A conta está certa, mas o bem é inferior.', '', 'O sinal negativo indica queda.', 'O sinal negativo indica bem inferior.', 'Dividiu 10 por 0,5, em vez de multiplicar.'] }
  ]
});
