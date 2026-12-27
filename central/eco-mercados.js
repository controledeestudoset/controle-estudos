/* Central de Estudos — Economia e Finanças Públicas › Estruturas de mercado. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'eco-mercados', revisado: '2026-12-27',
  fontes: 'Estruturas de mercado em resumo nosso, conferidas em material de estudo; situações e contas próprias',
  resumo: [
    { t: '🗺️ Os tipos de mercado', ini: 'os mercados se diferenciam pelo número de vendedores e pelo tipo de produto.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Mercado</th><th>Vende&shy;dores</th><th>Produto</th></tr></thead><tbody>
      <tr><td><b>Concorrência perfeita</b></td><td>Muitos</td><td><b>Igual</b></td></tr>
      <tr><td><b>Concorrência monopolística</b></td><td>Muitos</td><td><b>Diferenciado</b></td></tr>
      <tr><td><b>Oligopólio</b></td><td><b>Poucos</b></td><td>Igual ou diferenciado</td></tr>
      <tr><td><b>Monopólio</b></td><td><b>Um</b></td><td>Sem substituto próximo</td></tr></tbody></table></div>
      <p><b>Do lado de quem compra:</b> monopsônio é <b>um só comprador</b>; oligopsônio, <b>poucos</b>.</p>` },
    { t: '⚖️ Concorrência perfeita', ini: 'há tanta gente vendendo o mesmo produto que ninguém consegue mudar o preço sozinho.', h: `
      <p><b>A empresa é tomadora de preço:</b> aceita o preço do mercado. Há livre entrada e saída, e informação completa.</p>
      <p><b>Lucro máximo, em qualquer mercado:</b> receita marginal = <b>custo marginal</b>, na parte em que o custo marginal sobe.</p>
      <p><b>Aqui, a receita marginal é o próprio preço.</b> Então: preço = custo marginal.</p>
      <p><b>Exemplo:</b> preço 30 e custo marginal 6 + 3q. 30 = 6 + 3q, e q = <b>8</b>.</p>
      <ul><li><b>Lucro:</b> (preço − custo médio) × quantidade.</li><li><b>Curto prazo:</b> pode ter lucro ou prejuízo. <b>Para de produzir</b> se o preço fica abaixo do custo <b>variável</b> médio mínimo.</li><li><b>Longo prazo:</b> a entrada e a saída levam o lucro econômico a <b>zero</b>.</li></ul>` },
    { t: '👑 Monopólio', ini: 'com um só vendedor, é ele quem escolhe o preço. Mas, se cobrar demais, vende menos.', h: `
      <p><b>Barreiras à entrada:</b> patente, licença do governo, dono do único insumo ou custo fixo muito alto.</p>
      <p><b>Receita marginal menor que o preço:</b> para vender mais uma, ele baixa o preço <b>de todas</b>.</p>
      <p><b>Demanda em reta:</b> a receita marginal tem o <b>dobro</b> da inclinação.</p>
      <p><b>Exemplo:</b> preço = 50 − q e custo marginal 10.</p>
      <ul><li>Receita marginal: 50 − 2q.</li><li>50 − 2q = 10, e q = <b>20</b>.</li><li>Preço, <b>na demanda</b>: 50 − 20 = <b>30</b>.</li></ul>
      <p><b>Comparado com a concorrência:</b> preço <b>maior</b>, quantidade <b>menor</b> e peso morto.</p>
      <p><b>Discriminação de preços:</b> cobrar valores diferentes pelo mesmo produto, sem que o custo explique a diferença.</p>` },
    { t: '🍕 Concorrência monopolística', ini: 'pense nas pizzarias do bairro. São muitas, mas cada uma tem o seu sabor e os seus clientes.', h: `
      <ul><li><b>Muitos</b> vendedores;</li><li>produto <b>diferenciado</b>, por marca, sabor ou local;</li><li><b>livre entrada</b> e saída.</li></ul>
      <p><b>Cada empresa tem algum poder</b> sobre o próprio preço.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>No longo prazo</th><th>Perfeita</th><th>Monopo&shy;lística</th></tr></thead><tbody>
      <tr><td><b>Lucro econômico</b></td><td>Zero</td><td><b>Zero</b></td></tr>
      <tr><td><b>Preço e custo marginal</b></td><td>Iguais</td><td>Preço <b>maior</b></td></tr>
      <tr><td><b>Custo médio</b></td><td>Mínimo</td><td><b>Acima</b> do mínimo</td></tr></tbody></table></div>
      <p>Por produzir menos que o ponto de custo médio mínimo, sobra <b>capacidade ociosa</b>.</p>` },
    { t: '♟️ Oligopólio e jogos', ini: 'com poucas empresas, cada uma olha o que a outra vai fazer, como em um jogo de xadrez.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Modelo</th><th>As empresas escolhem</th></tr></thead><tbody>
      <tr><td><b>Cournot</b></td><td><b>Quantidade</b>, ao mesmo tempo</td></tr>
      <tr><td><b>Bertrand</b></td><td><b>Preço</b>, ao mesmo tempo</td></tr>
      <tr><td><b>Stackelberg</b></td><td>Quantidade, com uma <b>líder</b> na frente</td></tr></tbody></table></div>
      <p><b>Bertrand com produto igual</b> e custo marginal igual e constante: o preço cai até o <b>custo marginal</b>.</p>
      <p><b>Cartel:</b> as empresas combinam agir como um <b>monopólio</b>. Ele é instável, pois cada uma ganha se <b>furar o acordo</b>.</p>
      <p><b>Equilíbrio de Nash:</b> ninguém melhora mudando <b>sozinho</b> a sua escolha. Ele nem sempre é o melhor resultado para o grupo.</p>` }
  ],
  bizus: ['Sônio compra; pólio vende.', 'Concorrência perfeita: preço igual ao custo marginal.', 'Monopólio: ache a quantidade e volte à demanda.', 'Monopolística: lucro zero, mas preço acima do custo marginal.', 'Cournot quantidade; Bertrand preço.'],
  jogos: [
    { id: 'yc-j1', tipo: 'liga', t: 'Qual é o mercado?', op: ['Monopólio', 'Oligopólio', 'Concorrência perfeita'], itens: [
      { q: 'Três empresas dominam as vendas', r: 1, e: 'São poucas.' }, { q: 'Uma só empresa vende', r: 0, e: 'É a única.' }, { q: 'Milhares vendem o mesmo grão', r: 2, e: 'São muitos, com produto igual.' }] },
    { id: 'yc-j2', tipo: 'liga', t: 'O preço é 20. O que a empresa competitiva faz?', op: ['Produz mais', 'Produz menos'], itens: [
      { q: 'O custo marginal é 15', r: 0, e: 'A próxima unidade dá ganho.' }, { q: 'O custo marginal é 26', r: 1, e: 'A última unidade dá perda.' }] },
    { id: 'yc-j3', tipo: 'liga', t: 'Monopólio ou concorrência perfeita?', op: ['Monopólio', 'Concorrência perfeita'], itens: [
      { q: 'Preço maior que o custo marginal', r: 0, e: 'Há poder de mercado.' }, { q: 'Preço igual ao custo marginal', r: 1, e: 'A empresa é tomadora de preço.' }] },
    { id: 'yc-j4', tipo: 'liga', t: 'É da concorrência monopolística?', op: ['É', 'Não é'], itens: [
      { q: 'Produto com marca própria', r: 0, e: 'O produto é diferenciado.' }, { q: 'Entrada proibida por lei', r: 1, e: 'Nela, a entrada é livre.' }] },
    { id: 'yc-j5', tipo: 'liga', t: 'Qual é o modelo?', op: ['Cournot', 'Bertrand', 'Stackelberg'], itens: [
      { q: 'Disputa por preço', r: 1, e: 'Cada uma escolhe o preço.' }, { q: 'Uma líder escolhe primeiro', r: 2, e: 'As outras seguem.' }, { q: 'Quantidades escolhidas juntas', r: 0, e: 'Ninguém escolhe antes.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['tip', 'Tipos de mercado'], ['con', 'Concorrência perfeita'], ['mon', 'Monopólio'], ['cmp', 'Concorrência monopolística'], ['oli', 'Oligopólio e jogos']],
  tec: [],
  cards: [
    { id: 'yc-c1', f: 'Monopólio × monopsônio?', v: '• Monopólio: um <b>vendedor</b><br>• Monopsônio: um <b>comprador</b>' },
    { id: 'yc-c2', f: 'O que é oligopólio?', v: '<b>Poucos</b> vendedores' },
    { id: 'yc-c3', f: 'O que é ser tomador de preço?', v: 'Aceitar o preço <b>do mercado</b>' },
    { id: 'yc-c4', f: 'Quando o lucro é máximo?', v: 'Receita marginal = <b>custo marginal</b>' },
    { id: 'yc-c5', f: 'Concorrência perfeita no longo prazo?', v: 'Lucro econômico <b>zero</b>' },
    { id: 'yc-c6', f: 'Quando a empresa para no curto prazo?', v: 'Preço abaixo do custo <b>variável</b> médio mínimo' },
    { id: 'yc-c7', f: 'Como calcular o lucro pelo custo médio?', v: '(preço − custo médio) <b>×</b> quantidade' },
    { id: 'yc-c8', f: 'Monopólio: preço e custo marginal?', v: 'Preço <b>maior</b>' },
    { id: 'yc-c9', f: 'Receita marginal do monopólio?', v: '<b>Menor</b> que o preço<br>Em reta: <b>dobro</b> da inclinação' },
    { id: 'yc-c10', f: 'Monopólio × concorrência?', v: 'Preço <b>maior</b> e quantidade <b>menor</b>' },
    { id: 'yc-c11', f: 'O que é discriminação de preços?', v: 'Mesmo produto, <b>preços diferentes</b>' },
    { id: 'yc-c12', f: 'Quais são as barreiras à entrada?', v: 'Patente, licença, insumo único ou custo fixo alto' },
    { id: 'yc-c13', f: 'O que é concorrência monopolística?', v: '• Muitos vendedores<br>• Produto <b>diferenciado</b><br>• <b>Livre</b> entrada' },
    { id: 'yc-c14', f: 'Monopolística no longo prazo?', v: 'Lucro <b>zero</b><br>Preço <b>acima</b> do custo marginal' },
    { id: 'yc-c15', f: 'Cournot, Bertrand e Stackelberg?', v: '• Cournot: <b>quantidade</b><br>• Bertrand: <b>preço</b><br>• Stackelberg: <b>líder</b>' },
    { id: 'yc-c16', f: 'Por que o cartel é instável?', v: 'Cada uma ganha se <b>furar</b> o acordo' },
    { id: 'yc-c17', f: 'O que é equilíbrio de Nash?', v: 'Ninguém melhora mudando <b>sozinho</b>' }
  ],
  questoes: [
    { id: 'yc-ce01', b: 'Cebraspe', tipo: 'CE', s: 'tip', d: 2, k: 'yc-c1', pg: 't', q: 'O monopsônio é a estrutura de mercado em que há um único vendedor.', gab: 'E', x: ['vendedor', 'comprador'], com: '<b>O correto seria:</b> um só vendedor caracteriza o <b>monopólio</b>.' },
    { id: 'yc-ce02', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 2, k: 'yc-c3', q: 'Em concorrência perfeita, cada empresa é tomadora de preço.', gab: 'C', com: 'Ela é <b>pequena demais</b> para mudar o preço do mercado.' },
    { id: 'yc-ce03', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'yc-c5', pg: 'x', q: 'No equilíbrio de longo prazo da concorrência perfeita, o lucro econômico das empresas é positivo.', gab: 'E', x: ['positivo', 'zero'], com: '<b>O correto seria:</b> a entrada de novas empresas <b>elimina</b> o lucro extra.' },
    { id: 'yc-ce04', b: 'Cebraspe', tipo: 'CE', s: 'mon', d: 2, k: 'yc-c8', q: 'No ponto de lucro máximo, o monopolista que cobra um só preço o fixa acima do custo marginal.', gab: 'C', com: 'Isso mostra o seu <b>poder de mercado</b>.' },
    { id: 'yc-ce05', b: 'Cebraspe', tipo: 'CE', s: 'mon', d: 3, k: 'yc-c9', pg: 'i', q: 'Para o monopolista que cobra um só preço de todos, com demanda decrescente e venda de mais de uma unidade, a receita marginal é igual ao preço.', gab: 'E', x: ['igual ao', 'menor que o'], com: '<b>O correto seria:</b> para vender mais, ele baixa o preço de <b>todas</b> as unidades.' },
    { id: 'yc-ce06', b: 'Cebraspe', tipo: 'CE', s: 'cmp', d: 2, k: 'yc-c13', q: 'A concorrência monopolística reúne muitos vendedores, produtos diferenciados e livre entrada.', gab: 'C', com: 'Exemplo: os <b>restaurantes</b> de uma cidade.' },
    { id: 'yc-ce07', b: 'Cebraspe', tipo: 'CE', s: 'oli', d: 3, k: 'yc-c15', pg: 'c', q: 'No modelo de Cournot, as empresas escolhem, ao mesmo tempo, os seus preços.', gab: 'E', x: ['preços', 'níveis de produção'], com: '<b>O correto seria:</b> a escolha simultânea de preços é do modelo de <b>Bertrand</b>.' },
    { id: 'yc-ce08', b: 'Cebraspe', tipo: 'CE', s: 'oli', d: 3, k: 'yc-c16', q: 'O cartel tende a ser instável, porque cada participante pode aumentar o seu lucro ao descumprir o acordo sozinho.', gab: 'C', com: 'Quem vende <b>mais que o combinado</b> ganha à custa dos outros.' },
    { id: 'yc-ce09', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'yc-c6', q: 'No curto prazo, a empresa em concorrência perfeita deixa de produzir se o preço for menor que o valor mínimo do seu custo variável médio.', gab: 'C', com: 'Produzir só <b>aumentaria</b> o prejuízo.' },
    { id: 'yc-fgv01', b: 'FGV', tipo: 'ME', s: 'con', d: 3, k: 'yc-c4', pg: 'k-kkk', q: 'Uma empresa em concorrência perfeita vende a 50 cada unidade. O seu custo marginal é 10 + 2q. A quantidade que maximiza o lucro é:',
      alt: ['5;', '20;', '25;', '30;', '40.'], gab: 1, com: '50 = 10 + 2q. Então, 2q = 40, e q = <b>20</b>.', ex: ['Dividiu 50 por 10.', '', 'Esqueceu o 10.', 'Somou 10, em vez de subtrair.', 'Esqueceu de dividir por 2.'] },
    { id: 'yc-fgv02', b: 'FGV', tipo: 'ME', s: 'mon', d: 3, k: 'yc-c9', pg: 'kkk-k', q: 'Um monopolista enfrenta a demanda P = 120 − 2q e tem custo marginal constante de 40. Se cobrar um só preço, o que maximiza o seu lucro é:',
      alt: ['20;', '40;', '60;', '80;', '120.'], gab: 3, com: 'Receita marginal: 120 − 4q = 40, e q = 20. Preço: 120 − 2 × 20 = <b>80</b>.', ex: ['É a quantidade.', 'É o preço da concorrência perfeita.', 'Dividiu 120 por 2.', '', 'É o preço em que ninguém compra.'] },
    { id: 'yc-fgv03', b: 'FGV', tipo: 'ME', s: 'mon', d: 3, k: 'yc-c10', pg: 'c-ccc', q: 'Um mercado competitivo passou a ser controlado por uma só empresa, que cobra um único preço. A demanda e os custos não mudaram. É esperado que:',
      alt: ['o preço caia e a quantidade suba;', 'o preço suba e a quantidade caia;', 'o preço e a quantidade subam;', 'o preço e a quantidade caiam;', 'nada mude, pois os custos são os mesmos.'], gab: 1, com: 'Ele restringe a venda para cobrar <b>mais caro</b>.', ex: ['É o contrário.', '', 'Com a mesma demanda, vender mais exige preço menor.', 'Com a mesma demanda, preço menor traz mais venda.', 'O poder de mercado muda o resultado.'] },
    { id: 'yc-fgv04', b: 'FGV', tipo: 'ME', s: 'oli', d: 3, k: 'yc-c17', pg: 'cccc-', q: 'Duas empresas decidem, ao mesmo tempo, manter ou baixar o preço. Se as duas mantiverem, cada uma ganha 10. Se só uma baixar, ela ganha 15, e a outra, 2. Se as duas baixarem, cada uma ganha 5. O equilíbrio de Nash é:',
      alt: ['as duas manterem, com ganho de 10 cada;', 'só a primeira baixar, com ganhos de 15 e 2;', 'só a segunda baixar, com ganhos de 2 e 15;', 'não haver equilíbrio;', 'as duas baixarem, com ganho de 5 cada.'], gab: 4, com: 'Baixar é melhor para cada uma, <b>seja qual for</b> a escolha da outra: 15 em vez de 10, e 5 em vez de 2.', ex: ['Cada uma melhoraria ao baixar sozinha.', 'A segunda melhoraria ao baixar também.', 'A primeira melhoraria ao baixar também.', 'Há um par de escolhas do qual ninguém quer sair sozinho.', ''] },
    { id: 'yc-fgv05', b: 'FGV', tipo: 'ME', s: 'cmp', d: 3, k: 'yc-c13', pg: 'cc-cc', q: 'Uma cidade tem centenas de salões de beleza. Cada um tem estilo próprio e clientes fiéis, e é fácil abrir um novo. Esse mercado se aproxima:',
      alt: ['do monopólio;', 'da concorrência perfeita;', 'da concorrência monopolística;', 'do monopsônio;', 'do oligopólio.'], gab: 2, com: 'São muitos, com serviço <b>diferenciado</b> e entrada livre.', ex: ['Há muitos vendedores.', 'O serviço não é igual em todos.', '', 'O termo trata de um só comprador.', 'Os vendedores não são poucos.'] },
    { id: 'yc-fgv06', b: 'FGV', tipo: 'ME', s: 'mon', d: 3, k: 'yc-c11', pg: '-cccc', q: 'Um cinema cobra menos de estudantes do que dos demais clientes, na mesma sessão e com assentos iguais. Essa prática é exemplo de:',
      alt: ['discriminação de preços;', 'cartel;', 'barreira à entrada;', 'economia de escala;', 'externalidade.'], gab: 0, com: 'O custo é igual; muda a <b>disposição a pagar</b> de cada grupo.', ex: ['', 'Ele é um acordo entre empresas.', 'Ela impede novos concorrentes.', 'Ela trata da queda do custo médio.', 'Ela trata de efeito sobre terceiros.'] },
    { id: 'yc-fgv07', b: 'FGV', tipo: 'ME', s: 'con', d: 3, k: 'yc-c7', pg: 'k-kkk', q: 'Uma empresa vende 100 unidades a 30 cada uma. O seu custo médio é 25. O lucro é:',
      alt: ['5;', '500;', '2.500;', '3.000;', '5.500.'], gab: 1, com: '(30 − 25) × 100 = <b>500</b>.', ex: ['É o lucro por unidade.', '', 'É o custo total.', 'É a receita total.', 'Somou a receita e o custo.'] },
    { id: 'yc-fcc01', b: 'FCC', tipo: 'ME', s: 'tip', d: 2, k: 'yc-c2', pg: 'ccc-c', q: 'O mercado com poucos vendedores, em que cada um considera a reação dos outros, é',
      alt: ['o monopólio.', 'a concorrência perfeita.', 'o monopsônio.', 'o oligopólio.', 'a concorrência monopolística.'], gab: 3, com: 'As decisões são <b>interdependentes</b>.', ex: ['Ele tem um só vendedor.', 'Ela tem muitos vendedores.', 'Ele tem um só comprador.', '', 'Ela tem muitos vendedores.'] },
    { id: 'yc-fcc02', b: 'FCC', tipo: 'ME', s: 'con', d: 2, k: 'yc-c4', pg: 'c-ccc', q: 'Para maximizar o lucro, a empresa que produz deve escolher a quantidade em que a receita marginal é igual',
      alt: ['ao custo fixo.', 'ao custo marginal.', 'à receita total.', 'ao custo total.', 'a zero.'], gab: 1, com: 'Vale para <b>qualquer</b> estrutura de mercado.', ex: ['Ele não depende da quantidade.', '', 'Ela é a soma de todas as vendas.', 'Comparam-se valores de mais uma unidade.', 'Esse ponto maximiza a receita, e não o lucro.'] },
    { id: 'yc-fcc03', b: 'FCC', tipo: 'ME', s: 'oli', d: 3, k: 'yc-c15', pg: 'kkkk-', q: 'Duas empresas com produto igual e o mesmo custo marginal, constante, disputam no modelo de Bertrand. No equilíbrio, o preço é',
      alt: ['o do monopólio.', 'zero.', 'o dobro do custo marginal.', 'igual ao custo fixo.', 'igual ao custo marginal.'], gab: 4, com: 'Se uma cobrar mais, a outra leva <b>todos os clientes</b>.', ex: ['Cada uma baixaria um pouco para vender tudo.', 'Abaixo do custo marginal, há prejuízo.', 'A rival cobraria menos.', 'Ele não define o preço nesse modelo.', ''] },
    { id: 'yc-fcc04', b: 'FCC', tipo: 'ME', s: 'oli', d: 2, k: 'yc-c15', pg: 'cc-cc', q: 'O modelo de oligopólio em que uma empresa líder escolhe primeiro a sua quantidade, e a outra a segue, é o de',
      alt: ['Cournot.', 'Bertrand.', 'Stackelberg.', 'Coase.', 'Pigou.'], gab: 2, com: 'A líder leva <b>vantagem</b> por escolher antes.', ex: ['Nele, a escolha é simultânea.', 'Nele, a escolha é de preço e simultânea.', '', 'O nome se liga à negociação de externalidades.', 'O nome se liga ao imposto sobre poluição.'] },
    { id: 'yc-fcc05', b: 'FCC', tipo: 'ME', s: 'mon', d: 2, k: 'yc-c12', pg: '-cccc', q: 'É exemplo de barreira legal à entrada que pode sustentar um monopólio',
      alt: ['a patente.', 'a propaganda de um concorrente.', 'a informação completa.', 'o produto igual em todas as empresas.', 'a livre entrada.'], gab: 0, com: 'Ela dá ao inventor o direito de explorar <b>sozinho</b> a invenção, por um prazo.', ex: ['', 'Ela mostra que há concorrência.', 'Ela é própria da concorrência perfeita.', 'Ele é próprio da concorrência perfeita.', 'Ela é o contrário de uma barreira.'] },
    { id: 'yc-fcc06', b: 'FCC', tipo: 'ME', s: 'cmp', d: 3, k: 'yc-c14', pg: 'ccc-c', q: 'No equilíbrio de longo prazo da concorrência monopolística, as empresas têm',
      alt: ['lucro positivo e preço igual ao custo marginal.', 'lucro zero e preço igual ao custo marginal.', 'prejuízo e preço menor que o custo marginal.', 'lucro zero e preço maior que o custo marginal.', 'lucro positivo e nenhuma entrada de rivais.'], gab: 3, com: 'A livre entrada <b>zera</b> o lucro, mas a diferenciação mantém o poder sobre o preço.', ex: ['A livre entrada elimina o lucro.', 'Essa é a concorrência perfeita.', 'Elas sairiam do mercado.', '', 'A entrada é livre.'] },
    { id: 'yc-fcc07', b: 'FCC', tipo: 'ME', s: 'mon', d: 3, k: 'yc-c9', pg: '-kkkk', q: 'Um monopolista enfrenta a demanda P = 80 − q. Quando ele vende 30 unidades a um só preço, a receita marginal é',
      alt: ['20.', '30.', '50.', '80.', '110.'], gab: 0, com: '80 − 2 × 30 = <b>20</b>.', ex: ['', 'É a quantidade.', 'É o preço.', 'É o ponto em que a demanda começa.', 'Somou 80 e 30.'] },
    { id: 'yc-fcc08', b: 'FCC', tipo: 'ME', s: 'tip', d: 1, k: 'yc-c1', pg: 'c-ccc', q: 'O mercado com um único vendedor é chamado de',
      alt: ['oligopólio.', 'monopólio.', 'concorrência perfeita.', 'monopsônio.', 'oligopsônio.'], gab: 1, com: 'O produto não tem <b>substituto próximo</b>.', ex: ['Ele tem poucos vendedores.', '', 'Ela tem muitos vendedores.', 'Ele tem um só comprador.', 'Ele tem poucos compradores.'] }
  ]
});
