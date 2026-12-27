/* Central de Estudos — Economia › Oferta, demanda e equilíbrio. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'eco-demanda', revisado: '2026-12-26',
  fontes: 'Teoria microeconômica consagrada; exemplos e contas próprios, conferidos por cálculo',
  resumo: [
    { t: '🛒 Demanda', ini: 'demanda é quanto as pessoas querem e podem comprar. Quando o preço sobe, elas compram menos. Quando cai, compram mais.', h: `
      <p><b>Lei da demanda:</b> preço e quantidade demandada andam em sentidos <b>opostos</b>, com o resto constante.</p>
      <p><b>A distinção que mais cai:</b></p>
      <ul><li>Mudou o <b>preço do próprio bem</b>: movimento <b>ao longo</b> da curva. Muda a <b>quantidade demandada</b>.</li>
      <li>Mudou <b>outro fator</b>: a curva inteira se <b>desloca</b>. Muda a <b>demanda</b>.</li></ul>
      <p><b>O que desloca a demanda:</b> renda, preço de bens relacionados, gostos, expectativas e número de compradores.</p>` },
    { t: '🏭 Oferta', ini: 'oferta é quanto os produtores querem vender. Com preço maior, vender fica mais atraente, e eles oferecem mais.', h: `
      <p><b>Lei da oferta:</b> preço e quantidade ofertada andam no <b>mesmo</b> sentido.</p>
      <ul><li>Preço do próprio bem: movimento <b>ao longo</b> da curva.</li><li>Outros fatores: <b>deslocamento</b>.</li></ul>
      <p><b>O que desloca a oferta:</b> custo dos insumos, tecnologia, tributos e subsídios, expectativas e número de vendedores.</p>
      <p><b>Exemplo:</b> insumo mais caro desloca a oferta para a <b>esquerda</b>: menos produto a cada preço.</p>` },
    { t: '🔗 Tipos de bens', ini: 'alguns produtos competem entre si, como manteiga e margarina. Outros são usados juntos, como carro e gasolina. E há os que você deixa de comprar quando ganha mais.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tipo</th><th>Regra</th></tr></thead><tbody>
      <tr><td><b>Substitutos</b></td><td>Preço de um <b>sobe</b>, demanda do outro <b>sobe</b></td></tr>
      <tr><td><b>Complementares</b></td><td>Preço de um <b>sobe</b>, demanda do outro <b>cai</b></td></tr>
      <tr><td><b>Normal</b></td><td>Renda <b>sobe</b>, demanda <b>sobe</b></td></tr>
      <tr><td><b>Inferior</b></td><td>Renda <b>sobe</b>, demanda <b>cai</b></td></tr></tbody></table></div>
      <p><b>“Inferior” não quer dizer ruim:</b> descreve só a reação à renda.</p>` },
    { t: '🎯 Equilíbrio de mercado', ini: 'é o preço em que a quantidade que querem comprar é igual à que querem vender. Ninguém fica sem comprar e nada sobra.', h: `
      <p><b>Conta:</b> iguale demanda e oferta. Com Qd = 100 − 2P e Qo = 20 + 2P:</p>
      <p>100 − 2P = 20 + 2P → <b>P = 20</b> e <b>Q = 60</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Deslocamento</th><th>Preço</th><th>Quantidade</th></tr></thead><tbody>
      <tr><td>Demanda <b>aumenta</b></td><td>↑</td><td>↑</td></tr><tr><td>Demanda <b>diminui</b></td><td>↓</td><td>↓</td></tr>
      <tr><td>Oferta <b>aumenta</b></td><td>↓</td><td>↑</td></tr><tr><td>Oferta <b>diminui</b></td><td>↑</td><td>↓</td></tr></tbody></table></div>
      <p><b>As duas ao mesmo tempo:</b> um dos resultados fica <b>indeterminado</b>. Se ambas aumentam, a quantidade sobe com certeza, mas o preço depende de qual deslocou mais.</p>` },
    { t: '🚧 Controle de preços', ini: 'às vezes o governo proíbe vender acima ou abaixo de certo valor. Se o limite atrapalha o preço de equilíbrio, surge falta ou sobra de produto.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Preço máximo (teto)</th><th>Preço mínimo (piso)</th></tr></thead><tbody>
      <tr><td><b>Só tem efeito se</b></td><td>ficar <b>abaixo</b> do equilíbrio</td><td>ficar <b>acima</b> do equilíbrio</td></tr>
      <tr><td><b>Gera</b></td><td><b>Escassez</b></td><td><b>Excesso</b> de oferta</td></tr>
      <tr><td><b>Exemplo</b></td><td>Limite de aluguel</td><td>Salário mínimo</td></tr></tbody></table></div>
      <p><b>No mesmo mercado</b> (equilíbrio em 20):</p>
      <ul><li>Teto de 15: Qd = 70 e Qo = 50 → faltam <b>20</b>.</li><li>Piso de 25: Qd = 50 e Qo = 70 → sobram <b>20</b>.</li></ul>` }
  ],
  bizus: ['Preço próprio anda NA curva; o resto anda COM a curva.', 'Insumo caro empurra a oferta para a esquerda.', 'Substituto sobe junto; complementar vai contra.', 'Duas curvas mexendo, uma resposta fica em aberto.', 'Teto só pega se for baixo; piso só pega se for alto.'],
  jogos: [
    { id: 'ed-j1', tipo: 'separa', t: 'O que acontece na demanda por café?', op: ['Movimento na curva', 'Deslocamento da curva'], itens: [
      { q: 'O preço do café sobe', r: 0, e: 'É o preço do próprio bem.' }, { q: 'A renda dos consumidores sobe', r: 1, e: 'Outro fator.' }, { q: 'O preço do chá sobe', r: 1, e: 'É um bem relacionado.' }] },
    { id: 'ed-j2', tipo: 'separa', t: 'Para onde vai a curva de oferta?', op: ['Direita (aumenta)', 'Esquerda (diminui)'], itens: [
      { q: 'Tecnologia mais eficiente', r: 0, e: 'Produzir ficou mais barato.' }, { q: 'Insumo mais caro', r: 1, e: 'Produzir ficou mais caro.' }, { q: 'Novo subsídio à produção', r: 0, e: 'Reduz o custo do produtor.' }] },
    { id: 'ed-j3', tipo: 'liga', t: 'Que tipo de bem?', op: ['Substitutos', 'Complementares', 'Inferior'], itens: [
      { q: 'A renda sobe e a demanda cai', r: 2, e: 'Reação inversa à renda.' }, { q: 'O preço de A sobe e a demanda de B sobe', r: 0, e: 'B toma o lugar de A.' }, { q: 'O preço de A sobe e a demanda de B cai', r: 1, e: 'São usados juntos.' }] },
    { id: 'ed-j4', tipo: 'separa', t: 'O preço de equilíbrio sobe ou cai?', op: ['Sobe', 'Cai'], itens: [
      { q: 'A demanda aumenta', r: 0, e: 'Preço e quantidade sobem.' }, { q: 'A oferta aumenta', r: 1, e: 'Preço cai e quantidade sobe.' }, { q: 'A oferta diminui', r: 0, e: 'Preço sobe e quantidade cai.' }] },
    { id: 'ed-j5', tipo: 'liga', t: 'O equilíbrio é R$ 20. O que ocorre?', op: ['Escassez', 'Excesso de oferta', 'Nenhum efeito'], itens: [
      { q: 'Preço máximo de R$ 15', r: 0, e: 'Teto abaixo do equilíbrio.' }, { q: 'Preço máximo de R$ 30', r: 2, e: 'O mercado já fica abaixo do teto.' }, { q: 'Preço mínimo de R$ 25', r: 1, e: 'Piso acima do equilíbrio.' }] }
  ],
  lei: [],
  subs: [['dem', 'Demanda e tipos de bens'], ['of', 'Oferta'], ['eq', 'Equilíbrio'], ['ctrl', 'Controle de preços']],
  tec: [],
  cards: [
    { id: 'ed-c1', f: 'Quando a curva de demanda <b>não</b> se desloca?', v: 'Quando muda só o <b>preço do próprio bem</b>.' },
    { id: 'ed-c2', f: 'O que desloca a demanda?', v: '• Renda<br>• Bens relacionados<br>• Gostos<br>• Expectativas<br>• Nº de compradores' },
    { id: 'ed-c3', f: 'Substitutos × complementares: preço de um sobe?', v: '• Substituto: demanda do outro <b>sobe</b><br>• Complementar: <b>cai</b>' },
    { id: 'ed-c4', f: 'O que é bem inferior?', v: 'Renda sobe, demanda <b>cai</b>.' },
    { id: 'ed-c5', f: 'Como achar o preço de equilíbrio?', v: 'Igualar <b>Qd = Qo</b>.' },
    { id: 'ed-c6', f: 'A oferta aumenta: o que ocorre?', v: '• Preço <b>cai</b><br>• Quantidade <b>sobe</b>' },
    { id: 'ed-c7', f: 'Quando o preço máximo tem efeito?', v: '<b>Abaixo</b> do equilíbrio: gera <b>escassez</b>.' },
    { id: 'ed-c8', f: 'Quando o preço mínimo tem efeito?', v: '<b>Acima</b> do equilíbrio: gera <b>excesso</b>.' },
    { id: 'ed-c9', f: 'Demanda e oferta aumentam juntas?', v: '• Quantidade <b>sobe</b><br>• Preço <b>indeterminado</b>' }
  ],
  questoes: [
    { id: 'ed-ce01', b: 'Cebraspe', tipo: 'CE', s: 'dem', d: 1, k: 'ed-c1', pg: 'c', q: 'O aumento do preço de um bem, mantidos constantes os demais fatores, desloca para a esquerda a sua curva de demanda.', gab: 'E', x: ['desloca para a esquerda a sua curva de demanda', 'provoca um movimento ao longo da sua curva de demanda'], com: '<b>O correto seria:</b> <b>movimento ao longo</b> da curva. O preço do próprio bem não desloca a curva.' },
    { id: 'ed-ce02', b: 'Cebraspe', tipo: 'CE', s: 'dem', d: 1, k: 'ed-c3', q: 'Se dois bens são substitutos, o aumento do preço de um deles tende a elevar a demanda pelo outro.', gab: 'C', com: 'O consumidor troca o bem que ficou mais caro pelo outro.' },
    { id: 'ed-ce03', b: 'Cebraspe', tipo: 'CE', s: 'ctrl', d: 2, k: 'ed-c7', pg: 'i', q: 'A fixação de preço máximo acima do preço de equilíbrio de um mercado competitivo gera escassez do produto.', gab: 'E', x: ['acima do preço de equilíbrio', 'abaixo do preço de equilíbrio'], com: '<b>O correto seria:</b> <b>abaixo</b>. Um teto acima do equilíbrio não tem efeito, pois o mercado já opera com preço menor.' },
    { id: 'ed-ce04', b: 'Cebraspe', tipo: 'CE', s: 'of', d: 1, k: 'ed-c6', q: 'Em um mercado competitivo, uma inovação que reduz o custo de produção tende a diminuir o preço e a aumentar a quantidade de equilíbrio.', gab: 'C', com: 'A oferta se desloca para a <b>direita</b>.' },
    { id: 'ed-ce05', b: 'Cebraspe', tipo: 'CE', s: 'eq', d: 3, k: 'ed-c9', pg: 'r', q: 'Se a demanda e a oferta de um bem aumentam simultaneamente, o preço de equilíbrio necessariamente aumenta.', gab: 'E', x: ['necessariamente aumenta', 'pode aumentar, diminuir ou não se alterar'], com: '<b>O correto seria:</b> o preço é <b>indeterminado</b>: depende da intensidade dos deslocamentos. Certo é o aumento da <b>quantidade</b>.' },
    { id: 'ed-ce06', b: 'Cebraspe', tipo: 'CE', s: 'dem', d: 2, k: 'ed-c4', q: 'Quando a renda dos consumidores diminui, a demanda por um bem inferior tende a aumentar.', gab: 'C', com: 'No bem inferior, renda e demanda andam em sentidos <b>opostos</b>.' },
    { id: 'ed-fgv01', b: 'FGV', tipo: 'ME', s: 'eq', d: 2, k: 'ed-c5', pg: 'kk-kk', q: 'Em um mercado competitivo, a demanda é Qd = 180 − 3P e a oferta é Qo = 30 + 2P. O preço e a quantidade de equilíbrio são, respectivamente:',
      alt: ['R$ 25 e 80;', 'R$ 42 e 54;', 'R$ 30 e 90;', 'R$ 150 e 330;', 'R$ 30 e 60.'], gab: 2, com: '180 − 3P = 30 + 2P → 150 = 5P → <b>P = 30</b>. Q = 180 − 90 = <b>90</b>.', ex: ['Com P = 25, a demanda seria 105 e a oferta, 80.', 'Soma 30 em vez de subtrair.', '', 'Subtrai os coeficientes do preço em vez de somar.', 'Esquece de somar 30 na oferta.'] },
    { id: 'ed-fgv02', b: 'FGV', tipo: 'ME', s: 'ctrl', d: 2, k: 'ed-c7', pg: 'ikx-k', q: 'No mercado em que Qd = 100 − 2P e Qo = 20 + 2P, o governo fixou o preço máximo de R$ 10. O resultado é:',
      alt: ['excesso de oferta de 40 unidades;', 'escassez de 20 unidades;', 'nenhum efeito, pois o teto está abaixo do equilíbrio;', 'escassez de 40 unidades;', 'escassez de 80 unidades.'], gab: 3, com: 'O equilíbrio é R$ 20, então o teto <b>tem efeito</b>. Qd = 80 e Qo = 40: faltam <b>40</b>.', ex: ['Com preço baixo, falta produto.', 'Esse seria o resultado com teto de R$ 15.', 'É justamente abaixo do equilíbrio que o teto tem efeito.', '', 'É a quantidade demandada, e não a escassez.'] },
    { id: 'ed-fgv03', b: 'FGV', tipo: 'ME', s: 'eq', d: 3, k: 'ed-c3', pg: 'i-icx', q: 'Carros e gasolina são bens complementares. Um aumento no preço dos carros, com os demais fatores constantes, tende a provocar, no mercado competitivo de gasolina:',
      alt: ['aumento do preço e da quantidade de equilíbrio;', 'redução do preço e da quantidade de equilíbrio;', 'aumento do preço e redução da quantidade;', 'redução do preço e aumento da quantidade;', 'apenas um movimento ao longo da curva de demanda, sem deslocamento.'], gab: 1, com: 'Com carros mais caros, a demanda por gasolina <b>diminui</b>. A curva vai para a esquerda: preço e quantidade <b>caem</b>.', ex: ['Seria assim se fossem substitutos.', '', 'Seria uma redução da oferta.', 'Seria um aumento da oferta.', 'Mudou o preço de outro bem, então a curva se desloca.'] },
    { id: 'ed-fcc01', b: 'FCC', tipo: 'ME', s: 'dem', d: 1, k: 'ed-c2', pg: 'ccc-x', q: 'Desloca a curva de demanda de um bem normal para a direita',
      alt: ['a redução do preço do próprio bem.', 'a redução do custo dos insumos.', 'a melhoria da tecnologia de produção.', 'o aumento da renda dos consumidores.', 'a redução do número de compradores.'], gab: 3, com: 'No bem <b>normal</b>, mais renda significa mais demanda.', ex: ['Gera movimento ao longo da curva.', 'Desloca a oferta.', 'Desloca a oferta.', '', 'Desloca a demanda, mas para a esquerda.'] },
    { id: 'ed-fcc02', b: 'FCC', tipo: 'ME', s: 'ctrl', d: 1, k: 'ed-c8', pg: 'ixxx-', q: 'Em um mercado competitivo, a fixação de preço mínimo acima do preço de equilíbrio provoca',
      alt: ['escassez do produto.', 'aumento da quantidade demandada.', 'redução da quantidade ofertada.', 'nenhum efeito sobre o mercado.', 'excesso de oferta.'], gab: 4, com: 'O preço mais alto estimula a venda e desestimula a compra: <b>sobra</b> produto.', ex: ['Escassez vem do preço máximo.', 'A quantidade demandada diminui.', 'A quantidade ofertada aumenta.', 'Não teria efeito se ficasse abaixo do equilíbrio.', ''] },
    { id: 'ed-fcc03', b: 'FCC', tipo: 'ME', s: 'of', d: 2, k: 'ed-c6', pg: '-iicx', q: 'Uma seca prolongada reduz a produção de feijão. Com a demanda constante, o novo equilíbrio desse mercado terá',
      alt: ['preço maior e quantidade menor.', 'preço menor e quantidade maior.', 'preço menor e quantidade menor.', 'preço maior e quantidade maior.', 'o mesmo preço e quantidade menor.'], gab: 0, com: 'A oferta se desloca para a <b>esquerda</b>: preço sobe e quantidade cai.', ex: ['', 'Seria um aumento da oferta.', 'Seria uma redução da demanda.', 'Seria um aumento da demanda.', 'Com menos oferta, o preço tende a subir.'] },
    { id: 'ed-ce07', b: 'Cebraspe', tipo: 'CE', s: 'dem', d: 2, k: 'ed-c1', pg: 'c', q: 'A redução do preço de um bem, com os demais fatores constantes, aumenta a demanda por esse bem, o que se representa por um movimento ao longo da curva.', gab: 'E', x: ['demanda', 'quantidade demandada'], com: '<b>O correto seria:</b> aumenta a <b>quantidade demandada</b>. A <b>demanda</b> é a curva inteira, que só se desloca por outros fatores.' },
    { id: 'ed-ce08', b: 'Cebraspe', tipo: 'CE', s: 'eq', d: 3, k: 'ed-c9', q: 'Se a demanda por um bem aumenta e, ao mesmo tempo, a sua oferta diminui, o preço de equilíbrio sobe, mas o efeito sobre a quantidade é indeterminado.', gab: 'C', com: 'Os dois deslocamentos <b>elevam o preço</b>. Na quantidade, um puxa para cima e o outro, para baixo.' },
    { id: 'ed-fgv04', b: 'FGV', tipo: 'ME', s: 'dem', d: 2, k: 'ed-c4', pg: 'cx-xi', q: 'A renda média de um bairro aumentou, e as vendas de macarrão instantâneo caíram, com os demais fatores constantes. Nesse bairro, o macarrão instantâneo é um bem:',
      alt: ['normal, pois a demanda reagiu à renda;', 'complementar, pois a demanda variou;', 'inferior, pois a demanda caiu com o aumento da renda;', 'substituto, pois houve troca de consumo;', 'de luxo, pois a demanda caiu com o aumento da renda.'], gab: 2, com: 'A renda <b>subiu</b> e a demanda <b>caiu</b>. É a definição de bem <b>inferior</b>.', ex: ['No bem normal, a demanda sobe com a renda.', 'Complementar é relação entre dois bens.', '', 'Substituto é relação entre dois bens.', 'No bem de luxo, a demanda sobe mais do que a renda.'] },
    { id: 'ed-fgv05', b: 'FGV', tipo: 'ME', s: 'ctrl', d: 3, k: 'ed-c8', pg: '-kkik', q: 'Em um mercado, Qd = 120 − 2P e Qo = 4P. O governo fixou preço mínimo de R$ 30. Nesse preço, ocorre:',
      alt: ['excesso de oferta de 60 unidades;', 'equilíbrio, com 80 unidades negociadas;', 'excesso de oferta de 120 unidades;', 'escassez de 60 unidades;', 'excesso de oferta de 40 unidades.'], gab: 0, com: 'Qd = 120 − 60 = 60. Qo = 4 × 30 = 120. Sobra: 120 − 60 = <b>60</b>. O equilíbrio seria P = 20.', ex: ['', 'O equilíbrio ocorre com P = 20.', 'É a oferta total, sem descontar a demanda.', 'A oferta supera a demanda nesse preço.', 'Comparou 120 com a quantidade de equilíbrio, 80.'] },
    { id: 'ed-fgv06', b: 'FGV', tipo: 'ME', s: 'of', d: 2, k: 'ed-c6', pg: 'xix-i', q: 'O governo concedeu subsídio aos produtores de trigo. Em um mercado competitivo, com a demanda constante, o efeito esperado é:',
      alt: ['deslocamento da demanda para a direita, com alta do preço;', 'deslocamento da oferta para a esquerda, com alta do preço;', 'movimento ao longo da curva de oferta, sem mudar o preço;', 'deslocamento da oferta para a direita, com queda do preço;', 'deslocamento da oferta para a direita, com alta do preço.'], gab: 3, com: 'O subsídio reduz o custo e desloca a <b>oferta</b> para a <b>direita</b>: preço menor e quantidade maior.', ex: ['O subsídio foi dado ao produtor.', 'O custo menor aumenta a oferta.', 'A curva inteira se desloca.', '', 'Mais oferta reduz o preço.'] },
    { id: 'ed-fcc04', b: 'FCC', tipo: 'ME', s: 'dem', d: 2, k: 'ed-c3', pg: 'i-ixx', q: 'Margarina e manteiga são bens substitutos. Se o preço da manteiga aumentar, com os demais fatores constantes, a curva de demanda por margarina',
      alt: ['se desloca para a esquerda.', 'se desloca para a direita.', 'não se desloca, mas a quantidade demandada cai.', 'torna-se vertical.', 'passa a ser crescente.'], gab: 1, com: 'Quem achou a manteiga cara passa a comprar <b>margarina</b>. A demanda por ela aumenta.', ex: ['Isso ocorreria com bens complementares.', '', 'O preço da margarina não mudou; a curva é que se desloca.', 'A inclinação não é determinada por esse fato.', 'A lei da demanda continua valendo.'] },
    { id: 'ed-fcc05', b: 'FCC', tipo: 'ME', s: 'eq', d: 2, k: 'ed-c5', pg: 'kk-kk', q: 'Em um mercado competitivo, Qd = 90 − 2P e Qo = 10 + 2P. A quantidade de equilíbrio é',
      alt: ['20.', '40.', '50.', '70.', '80.'], gab: 2, com: '90 − 2P = 10 + 2P. Então 4P = 80 e P = 20. Q = 90 − 40 = <b>50</b>.', ex: ['É o preço de equilíbrio.', 'É 2P, e não a quantidade.', '', 'Calculou a demanda com P = 10.', 'É a diferença entre 90 e 10.'] },
    { id: 'ed-fcc06', b: 'FCC', tipo: 'ME', s: 'ctrl', d: 2, k: 'ed-c7', pg: 'xiix-', q: 'A fixação de preço máximo abaixo do preço de equilíbrio, em mercado competitivo, tende a provocar',
      alt: ['deslocamento da curva de demanda para a esquerda.', 'excesso de oferta, pois a quantidade ofertada supera a demandada.', 'aumento da quantidade ofertada.', 'nenhum efeito, pois o limite está abaixo do equilíbrio.', 'escassez, pois a quantidade demandada supera a ofertada.'], gab: 4, com: 'O preço baixo atrai compradores e desanima vendedores. Falta produto: <b>escassez</b>.', ex: ['O preço do próprio bem não desloca a curva.', 'Isso ocorre com preço mínimo acima do equilíbrio.', 'Com preço menor, a quantidade ofertada cai.', 'Sem efeito é o preço máximo acima do equilíbrio.', ''] },
    { id: 'ed-fcc07', b: 'FCC', tipo: 'ME', s: 'eq', d: 3, k: 'ed-c9', pg: 'xx-xx', q: 'Se a demanda e a oferta de um bem diminuem ao mesmo tempo, sem informação sobre a intensidade de cada mudança, é possível afirmar que',
      alt: ['o preço cai e a quantidade é indeterminada.', 'o preço sobe e a quantidade cai.', 'a quantidade cai e o efeito sobre o preço é indeterminado.', 'o preço cai e a quantidade sobe.', 'o preço e a quantidade não se alteram.'], gab: 2, com: 'As duas mudanças <b>reduzem a quantidade</b>. No preço, uma puxa para baixo e a outra, para cima.', ex: ['A quantidade cai com certeza.', 'O efeito sobre o preço é indeterminado.', '', 'A quantidade cai, e o preço é indeterminado.', 'A quantidade cai.'] }
  ]
});
