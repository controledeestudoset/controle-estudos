/* Central de Estudos — Contabilidade de Custos › Materiais e mão de obra. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'cc-materiais', revisado: '2026-12-26',
  fontes: 'CPC 16 (R1), em resumo nosso; doutrina consagrada de custos; exemplos e contas próprios, conferidos por cálculo',
  resumo: [
    { t: '🚚 Quanto custou o material', ini: 'some tudo o que foi preciso para o material chegar. Tire o que você vai receber de volta.', h: `
      <p><b>Custo de aquisição</b> = preço + frete e seguro da compra + tributos <b>não recuperáveis</b> − descontos comerciais e abatimentos − tributos <b>recuperáveis</b> que estejam no preço.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Entra</th><th>Não entra</th></tr></thead><tbody>
      <tr><td>Frete e seguro da <b>compra</b></td><td>Frete da <b>entrega</b> ao cliente</td></tr>
      <tr><td>Tributo <b>sem</b> direito a crédito</td><td>Tributo <b>recuperável</b></td></tr></tbody></table></div>
      <p><b>Exemplo:</b> preço de 10.000, com 1.800 de ICMS recuperável dentro. IPI recuperável de 1.000, à parte. Frete de 500.</p>
      <p>10.000 − 1.800 + 500 = <b>8.700</b>. O IPI fica fora.</p>` },
    { t: '📦 PEPS e média ponderada', ini: 'você comprou o mesmo material por preços diferentes. Qual preço usar quando ele sai? Depende do critério.', h: `
      <ul><li><b>PEPS:</b> o <b>primeiro</b> que entra é o <b>primeiro</b> que sai. O estoque fica com os preços <b>mais novos</b>.</li>
      <li><b>Média ponderada:</b> valor total ÷ quantidade total. Na média <b>móvel</b>, refaz-se a conta a <b>cada compra</b>.</li></ul>
      <p><b>Exemplo:</b> 100 unidades a R$ 10 e, depois, 100 a R$ 12. Saíram 150.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Critério</th><th>Consumo</th><th>Estoque final</th></tr></thead><tbody>
      <tr><td><b>PEPS</b></td><td>1.000 + 50 × 12 = <b>1.600</b></td><td>50 × 12 = <b>600</b></td></tr>
      <tr><td><b>Média</b> (R$ 11)</td><td>150 × 11 = <b>1.650</b></td><td>50 × 11 = <b>550</b></td></tr></tbody></table></div>` },
    { t: '📈 Quando os preços sobem', ini: 'no PEPS, sai primeiro o material antigo e barato. O custo fica menor, e o lucro, maior.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Preços em alta</th><th>PEPS</th><th>UEPS</th></tr></thead><tbody>
      <tr><td><b>Custo</b></td><td>Menor</td><td>Maior</td></tr><tr><td><b>Estoque final</b></td><td>Maior</td><td>Menor</td></tr>
      <tr><td><b>Lucro</b></td><td>Maior</td><td>Menor</td></tr></tbody></table></div>
      <p>A <b>média</b> fica <b>no meio</b>. Com preços em <b>queda</b>, tudo se <b>inverte</b>.</p>
      <p><b>UEPS</b> (último a entrar, primeiro a sair) <b>não é aceito</b> pelo CPC 16. A prova o usa para comparar.</p>` },
    { t: '👷 Mão de obra direta', ini: 'é o trabalho de quem põe a mão no produto, com tempo medido. O custo é maior que o salário.', h: `
      <p><b>Direta:</b> trabalho no produto, com <b>tempo medido</b>. <b>Indireta:</b> supervisão, limpeza, manutenção.</p>
      <p><b>Entram no custo:</b> salário, <b>encargos sociais</b>, <b>férias</b> e <b>13º</b>.</p>
      <p><b>Custo da hora</b> = custo total ÷ horas <b>efetivamente trabalhadas</b>.</p>
      <p><b>Exemplo:</b> salários e encargos de R$ 48.000 no ano e 1.920 horas de trabalho efetivo. 48.000 ÷ 1.920 = <b>R$ 25 por hora</b>.</p>` },
    { t: '💤 Tempo ocioso', ini: 'o operário recebeu, mas não produziu naquele tempo. O destino do valor depende do motivo.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tempo</th><th>Vai para</th></tr></thead><tbody>
      <tr><td><b>Trabalhado</b> no produto</td><td>Mão de obra <b>direta</b></td></tr>
      <tr><td>Ocioso <b>normal</b> (ajuste de máquina, pequenas esperas)</td><td>Custo <b>indireto</b></td></tr>
      <tr><td>Ocioso <b>anormal</b> (greve longa, acidente)</td><td><b>Resultado</b> do período, como perda</td></tr></tbody></table></div>
      <p><b>Exemplo:</b> 100 horas pagas a R$ 30. Foram 90 no produto, 6 de espera normal e 4 de parada por acidente.</p>
      <ul><li>Direta: <b>2.700</b>.</li><li>Indireto: <b>180</b>.</li><li>Perda: <b>120</b>.</li></ul>` }
  ],
  bizus: ['Volta para você? Não é custo.', 'PEPS: o estoque fica com o preço novo.', 'Preço sobe, PEPS lucra mais.', 'Hora custa mais que o salário.', 'Parada normal é indireto; anormal é perda.'],
  jogos: [
    { id: 'mm-j1', tipo: 'separa', t: 'Entra no custo do material?', op: ['Entra', 'Não entra'], itens: [
      { q: 'Tributo sem direito a crédito', r: 0, e: 'A empresa não o recupera.' }, { q: 'Tributo recuperável', r: 1, e: 'Volta para a empresa como crédito.' }, { q: 'Seguro do transporte da compra', r: 0, e: 'Foi preciso para o material chegar.' }] },
    { id: 'mm-j2', tipo: 'liga', t: '10 un. a R$ 1 e, depois, 10 a R$ 3. Saíram 10. Qual o custo?', op: ['R$ 10', 'R$ 20'], itens: [
      { q: 'Pela média ponderada', r: 1, e: 'Média de R$ 2: 10 × 2.' }, { q: 'Pelo PEPS', r: 0, e: 'Saem as 10 primeiras, de R$ 1.' }] },
    { id: 'mm-j3', tipo: 'separa', t: 'Preços em alta. Certo ou errado?', op: ['Certo', 'Errado'], itens: [
      { q: 'O PEPS dá lucro maior que a média', r: 0, e: 'O custo sai mais barato.' }, { q: 'O CPC 16 permite o UEPS', r: 1, e: 'Só o PEPS e a média são aceitos, além do custo específico.' }] },
    { id: 'mm-j4', tipo: 'separa', t: 'Mão de obra direta ou indireta?', op: ['Direta', 'Indireta'], itens: [
      { q: 'Costureira, com tempo medido por peça', r: 0, e: 'Trabalha no produto.' }, { q: 'Faxineiro da fábrica', r: 1, e: 'Não atua em um produto certo.' }] },
    { id: 'mm-j5', tipo: 'liga', t: 'Para onde vai o tempo ocioso?', op: ['Custo indireto', 'Resultado'], itens: [
      { q: 'Quinze dias parados por enchente', r: 1, e: 'É anormal.' }, { q: 'Troca de turno e pequenos ajustes', r: 0, e: 'É normal.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['aqu', 'Custo de aquisição'], ['cri', 'PEPS e média'], ['inf', 'Efeito dos preços e UEPS'], ['mod', 'Mão de obra direta'], ['oci', 'Tempo ocioso']],
  tec: [],
  cards: [
    { id: 'mm-c1', f: 'Tributo recuperável entra no custo?', v: '<b>Não.</b><br>A empresa o recebe de volta.' },
    { id: 'mm-c2', f: 'Frete da compra entra no custo do material?', v: '<b>Sim.</b>' },
    { id: 'mm-c3', f: 'PEPS: que preços ficam no estoque?', v: 'Os <b>mais recentes</b>' },
    { id: 'mm-c4', f: 'Média ponderada?', v: 'Valor total <b>÷ quantidade total</b>' },
    { id: 'mm-c5', f: 'Preços em alta: PEPS × média?', v: 'PEPS: custo <b>menor</b> e lucro <b>maior</b>' },
    { id: 'mm-c6', f: 'O CPC 16 aceita o UEPS?', v: '<b>Não.</b>' },
    { id: 'mm-c7', f: 'O que compõe o custo da mão de obra direta?', v: 'Salário + <b>encargos</b>, férias e 13º' },
    { id: 'mm-c8', f: 'Custo da hora?', v: 'Custo total ÷ horas <b>efetivas</b>' },
    { id: 'mm-c9', f: 'Ociosidade normal × anormal?', v: '• Normal: custo <b>indireto</b><br>• Anormal: <b>resultado</b>' },
    { id: 'mm-c10', f: 'O que faz a mão de obra ser direta?', v: 'Trabalho no produto, com <b>tempo medido</b>' }
  ],
  questoes: [
    { id: 'mm-ce01', b: 'Cebraspe', tipo: 'CE', s: 'aqu', d: 2, k: 'mm-c1', pg: 'x', q: 'Os tributos recuperáveis incidentes na compra integram o custo de aquisição da matéria-prima.', gab: 'E', x: ['integram', 'não integram'], com: '<b>O correto seria:</b> a empresa os recebe de volta como <b>crédito</b>. Só os não recuperáveis entram no custo.' },
    { id: 'mm-ce02', b: 'Cebraspe', tipo: 'CE', s: 'aqu', d: 2, k: 'mm-c2', q: 'O frete pago pela indústria na compra de matéria-prima integra o custo de aquisição do material.', gab: 'C', com: 'Foi necessário para o material <b>chegar</b>. O frete de entrega ao cliente é despesa.' },
    { id: 'mm-ce03', b: 'Cebraspe', tipo: 'CE', s: 'cri', d: 2, k: 'mm-c3', q: 'No PEPS, o estoque final é avaliado pelos preços das compras mais recentes.', gab: 'C', com: 'Os mais antigos <b>saem primeiro</b>.' },
    { id: 'mm-ce04', b: 'Cebraspe', tipo: 'CE', s: 'cri', d: 3, k: 'mm-c3', pg: 'k', q: 'Uma indústria comprou 100 unidades a R$ 10,00 e, depois, 100 a R$ 12,00. Sem estoque inicial, o consumo de 150 unidades, pelo PEPS, custou R$ 1.650,00.', gab: 'E', x: ['R$ 1.650,00', 'R$ 1.600,00'], com: '<b>O correto seria:</b> 100 × 10 + 50 × 12 = <b>1.600</b>. O valor de 1.650 é o da média ponderada.' },
    { id: 'mm-ce05', b: 'Cebraspe', tipo: 'CE', s: 'inf', d: 2, k: 'mm-c5', pg: 'i', q: 'Com preços de compra em alta e estoque final maior que zero, o PEPS leva a lucro menor do que o da média ponderada.', gab: 'E', x: ['menor', 'maior'], com: '<b>O correto seria:</b> saem primeiro os itens <b>mais baratos</b>. O custo é menor, e o lucro, maior.' },
    { id: 'mm-ce06', b: 'Cebraspe', tipo: 'CE', s: 'inf', d: 3, k: 'mm-c6', q: 'O CPC 16 não admite a avaliação de estoques pelo critério segundo o qual o último a entrar é o primeiro a sair.', gab: 'C', com: 'É o <b>UEPS</b>. São aceitos o PEPS, a média ponderada e, quando cabível, o custo específico.' },
    { id: 'mm-ce07', b: 'Cebraspe', tipo: 'CE', s: 'mod', d: 2, k: 'mm-c7', q: 'Os encargos sociais, as férias e o décimo terceiro salário do operário que trabalha diretamente no produto integram o custo da mão de obra direta.', gab: 'C', com: 'O custo da mão de obra é <b>maior</b> que o salário.' },
    { id: 'mm-ce08', b: 'Cebraspe', tipo: 'CE', s: 'mod', d: 3, k: 'mm-c10', pg: 'c', q: 'O salário do supervisor que acompanha a fabricação de vários produtos é classificado como mão de obra direta.', gab: 'E', x: ['direta', 'indireta'], com: '<b>O correto seria:</b> ele <b>não atua</b> em um produto determinado, com tempo medido. O custo é indireto.' },
    { id: 'mm-ce09', b: 'Cebraspe', tipo: 'CE', s: 'oci', d: 3, k: 'mm-c9', q: 'O custo do tempo ocioso normal dos operários é tratado como custo indireto de fabricação.', gab: 'C', com: 'A ociosidade <b>anormal</b> é que vai direto ao resultado, como perda.' },
    { id: 'mm-fgv01', b: 'FGV', tipo: 'ME', s: 'aqu', d: 3, k: 'mm-c1', pg: 'k-kkk', q: 'Uma indústria comprou matéria-prima por R$ 50.000,00, com R$ 9.000,00 de ICMS recuperável incluído nesse valor. Pagou, ainda, R$ 5.000,00 de IPI recuperável e R$ 2.000,00 de frete, sem direito a crédito. O custo de aquisição é de:',
      alt: ['R$ 41.000,00;', 'R$ 43.000,00;', 'R$ 48.000,00;', 'R$ 52.000,00;', 'R$ 57.000,00.'], gab: 1, com: '50.000 − 9.000 + 2.000 = <b>43.000</b>. O IPI recuperável fica fora.', ex: ['Esqueceu o frete.', '', 'Incluiu o IPI recuperável.', 'Não retirou o ICMS recuperável.', 'Somou tudo, sem retirar os tributos recuperáveis.'] },
    { id: 'mm-fgv02', b: 'FGV', tipo: 'ME', s: 'cri', d: 2, k: 'mm-c3', pg: 'k-cck', q: 'Uma fábrica tinha 200 kg de resina a R$ 10,00 o quilo. Comprou mais 300 kg a R$ 15,00 e, depois, consumiu 400 kg. Pelo PEPS, o custo do material consumido foi de:',
      alt: ['R$ 4.000,00;', 'R$ 5.000,00;', 'R$ 5.200,00;', 'R$ 5.500,00;', 'R$ 6.000,00.'], gab: 1, com: '200 × 10 + 200 × 15 = 2.000 + 3.000 = <b>5.000</b>.', ex: ['Usou R$ 10,00 para os 400 kg.', '', 'É o valor pela média ponderada, de R$ 13,00.', 'É o valor pelo UEPS.', 'Usou R$ 15,00 para os 400 kg.'] },
    { id: 'mm-fgv03', b: 'FGV', tipo: 'ME', s: 'cri', d: 3, k: 'mm-c4', pg: 'kkc-c', q: 'Um almoxarifado tinha 100 peças a R$ 20,00. No mês, nesta ordem: comprou 300 a R$ 24,00, consumiu 250 e comprou 50 a R$ 27,00. Pela média ponderada móvel, o estoque final é de:',
      alt: ['R$ 3.450,00;', 'R$ 4.600,00;', 'R$ 4.688,89;', 'R$ 4.800,00;', 'R$ 4.950,00.'], gab: 3, com: 'Média: 9.200 ÷ 400 = 23. Restam 150 × 23 = 3.450. Mais 50 × 27 = 1.350. Total: <b>4.800</b>.', ex: ['Esqueceu a última compra.', 'Avaliou as 200 peças a R$ 23,00.', 'Usou uma média única para o mês inteiro.', '', 'É o valor pelo PEPS.'] },
    { id: 'mm-fgv04', b: 'FGV', tipo: 'ME', s: 'mod', d: 2, k: 'mm-c8', pg: 'kk-kk', q: 'Um operário custa à empresa, por ano, R$ 36.000,00 de salários e R$ 24.000,00 de encargos, férias e 13º. Ele trabalha, de fato, 2.000 horas por ano. Uma encomenda tomou 30 horas dele. O custo da mão de obra direta da encomenda é de:',
      alt: ['R$ 540,00;', 'R$ 360,00;', 'R$ 900,00;', 'R$ 1.260,00;', 'R$ 30,00.'], gab: 2, com: '60.000 ÷ 2.000 = 30 por hora. 30 × 30 = <b>900</b>.', ex: ['Usou só os salários.', 'Usou só os encargos, as férias e o 13º.', '', 'Contou os encargos duas vezes.', 'É o custo de uma hora.'] },
    { id: 'mm-fgv05', b: 'FGV', tipo: 'ME', s: 'oci', d: 3, k: 'mm-c9', pg: 'cx-xx', q: 'Uma fábrica pagou 880 horas de operários, a R$ 40,00 cada. Foram 800 horas no produto, 50 de espera normal e 30 de parada por um acidente incomum. Os valores de mão de obra direta, de custo indireto e de perda do período são, respectivamente:',
      alt: ['R$ 32.000,00, R$ 1.200,00 e R$ 2.000,00;', 'R$ 32.000,00, R$ 3.200,00 e zero;', 'R$ 32.000,00, R$ 2.000,00 e R$ 1.200,00;', 'R$ 34.000,00, zero e R$ 1.200,00;', 'R$ 35.200,00, zero e zero.'], gab: 2, com: '800 × 40 = <b>32.000</b>. 50 × 40 = <b>2.000</b>. 30 × 40 = <b>1.200</b>.', ex: ['Trocou os destinos da espera normal e do acidente.', 'A parada por acidente é perda do período.', '', 'A espera normal é custo indireto.', 'Só as horas no produto são mão de obra direta.'] },
    { id: 'mm-fgv06', b: 'FGV', tipo: 'ME', s: 'inf', d: 2, k: 'mm-c5', pg: '-iixx', q: 'O preço do aço sobe todos os meses. Uma metalúrgica, que sempre tem estoque, compara o PEPS com a média ponderada. Com o PEPS, ela terá:',
      alt: ['custo menor e estoque final maior;', 'custo maior e estoque final maior;', 'custo maior e estoque final menor;', 'custo menor e estoque final menor;', 'os mesmos valores nos dois critérios.'], gab: 0, com: 'Sai o aço <b>antigo e barato</b>. Fica no estoque o <b>novo e caro</b>.', ex: ['', 'O custo é menor no PEPS.', 'Os dois efeitos estão invertidos.', 'O estoque fica com os preços mais altos.', 'Isso só ocorre com preço constante.'] },
    { id: 'mm-fgv07', b: 'FGV', tipo: 'ME', s: 'aqu', d: 2, k: 'mm-c2', pg: 'xxx-x', q: 'Uma confecção comprou tecido de outro Estado. Integra o custo de aquisição do tecido:',
      alt: ['a comissão do vendedor das roupas;', 'o frete de entrega das roupas aos clientes;', 'o tributo que a confecção recupera como crédito;', 'o seguro do transporte do tecido até a fábrica;', 'os juros cobrados pelo atraso no pagamento.'], gab: 3, com: 'O seguro foi necessário para o tecido <b>chegar</b> à empresa.', ex: ['É despesa de venda.', 'É despesa de venda.', 'O valor volta para a empresa.', '', 'São despesa financeira.'] },
    { id: 'mm-fcc01', b: 'FCC', tipo: 'ME', s: 'cri', d: 1, k: 'mm-c3', pg: 'c-ccc', q: 'O critério segundo o qual as primeiras unidades compradas são as primeiras a sair do estoque é o',
      alt: ['UEPS.', 'PEPS.', 'custo médio ponderado.', 'custo de reposição.', 'custo-padrão.'], gab: 1, com: 'A sigla descreve a regra: <b>P</b>rimeiro a <b>E</b>ntrar, <b>P</b>rimeiro a <b>S</b>air.', ex: ['Nele, saem primeiro as últimas unidades compradas.', '', 'Nele, todas as unidades têm o mesmo custo médio.', 'Usa o preço atual de compra.', 'Usa um custo definido como meta.'] },
    { id: 'mm-fcc02', b: 'FCC', tipo: 'ME', s: 'cri', d: 2, k: 'mm-c4', pg: 'kck-c', q: 'Um estoque tem 40 unidades a R$ 30,00 e 60 unidades a R$ 40,00. Pela média ponderada, a saída de 70 unidades custa',
      alt: ['R$ 1.080,00.', 'R$ 2.400,00.', 'R$ 2.450,00.', 'R$ 2.520,00.', 'R$ 2.700,00.'], gab: 3, com: 'Média: 3.600 ÷ 100 = 36. 70 × 36 = <b>2.520</b>.', ex: ['É o estoque final: 30 × 36.', 'É o valor pelo PEPS, se as de R$ 30,00 forem as mais antigas.', 'Usou a média simples dos preços, de R$ 35,00.', '', 'É o valor pelo UEPS, se as de R$ 40,00 forem as mais novas.'] },
    { id: 'mm-fcc03', b: 'FCC', tipo: 'ME', s: 'aqu', d: 2, k: 'mm-c1', pg: 'k-kkk', q: 'Uma compra de matéria-prima somou R$ 20.000,00, já com R$ 3.000,00 de tributos recuperáveis. Houve abatimento de R$ 1.000,00, sem efeito sobre os tributos, e frete de R$ 800,00, a cargo da compradora, sem crédito. O custo de aquisição é',
      alt: ['R$ 16.000,00.', 'R$ 16.800,00.', 'R$ 17.800,00.', 'R$ 18.800,00.', 'R$ 19.800,00.'], gab: 1, com: '20.000 − 3.000 − 1.000 + 800 = <b>16.800</b>.', ex: ['Esqueceu o frete.', '', 'Esqueceu o abatimento.', 'Somou o abatimento, em vez de subtrair.', 'Não retirou os tributos recuperáveis.'] },
    { id: 'mm-fcc04', b: 'FCC', tipo: 'ME', s: 'inf', d: 3, k: 'mm-c6', pg: 'xxxx-', q: 'Para a mensuração do custo de estoques, o CPC 16 veda o uso do critério',
      alt: ['PEPS.', 'da média ponderada móvel.', 'da média ponderada do período.', 'do custo específico, para itens não intercambiáveis.', 'UEPS.'], gab: 4, com: 'Para itens que se substituem entre si, a norma aceita só <b>PEPS e média ponderada</b>.', ex: ['É aceito.', 'É aceito.', 'É aceito.', 'É o indicado nesse caso.', ''] },
    { id: 'mm-fcc05', b: 'FCC', tipo: 'ME', s: 'mod', d: 2, k: 'mm-c10', pg: 'xx-xx', q: 'Considera-se mão de obra direta a que',
      alt: ['é paga por mês.', 'trabalha na administração da fábrica.', 'atua no produto e pode ser medida sem rateio.', 'cuida da limpeza e da manutenção.', 'recebe os maiores salários.'], gab: 2, com: 'Sem medida do tempo por produto, seria preciso <b>ratear</b>.', ex: ['A forma de pagamento não define a classificação.', 'É mão de obra indireta.', '', 'É mão de obra indireta.', 'O valor do salário não define a classificação.'] },
    { id: 'mm-fcc06', b: 'FCC', tipo: 'ME', s: 'mod', d: 3, k: 'mm-c8', pg: 'kkkk-', q: 'Um operário recebe R$ 3.300,00 por mês, e os encargos somam R$ 1.650,00. Ele é contratado para 220 horas mensais, mas trabalha, de fato, 165. O custo da hora efetiva é',
      alt: ['R$ 10,00.', 'R$ 15,00.', 'R$ 20,00.', 'R$ 22,50.', 'R$ 30,00.'], gab: 4, com: '4.950 ÷ 165 = <b>30</b>.', ex: ['Usou só os encargos.', 'Esqueceu os encargos e usou as horas contratadas.', 'Esqueceu os encargos.', 'Dividiu pelas horas contratadas.', ''] },
    { id: 'mm-fcc07', b: 'FCC', tipo: 'ME', s: 'oci', d: 2, k: 'mm-c9', pg: '-xxxx', q: 'O custo das horas de operários parados durante uma greve longa e incomum deve ser registrado como',
      alt: ['perda do período.', 'custo indireto rateado aos produtos.', 'acréscimo ao estoque de matéria-prima.', 'investimento.', 'mão de obra direta dos produtos.'], gab: 0, com: 'É ociosidade <b>anormal</b>: não faz parte do processo de produção.', ex: ['', 'Esse é o destino da ociosidade normal.', 'A greve não muda o custo do material.', 'Não há benefício futuro.', 'Só o tempo no produto é mão de obra direta.'] },
    { id: 'mm-fcc08', b: 'FCC', tipo: 'ME', s: 'inf', d: 2, k: 'mm-c5', pg: 'iii-x', q: 'Com preços de compra em queda e estoque final maior que zero, o PEPS, em comparação com a média ponderada, produz',
      alt: ['custo maior e lucro maior.', 'custo menor e lucro maior.', 'custo menor e lucro menor.', 'custo maior e lucro menor.', 'o mesmo custo e o mesmo lucro.'], gab: 3, com: 'Saem primeiro os itens antigos, que agora são os <b>mais caros</b>. É o inverso do que ocorre na alta.', ex: ['Custo maior reduz o lucro.', 'Isso ocorre com preços em alta.', 'Custo menor aumenta o lucro.', '', 'Isso só ocorre com preços constantes.'] }
  ]
});
