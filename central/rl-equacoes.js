/* Central de Estudos — Raciocínio Lógico › Equações e funções. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'rl-equacoes', revisado: '2026-12-27',
  fontes: 'Regras consagradas de equações, funções, exponencial e logaritmo; problemas próprios',
  resumo: [
    { t: '🟰 Primeiro grau e sistemas', ini: 'equação é uma balança com um número escondido. O que você faz de um lado, faz do outro.', h: `
      <ul><li><b>1.</b> Ponha os <b>x</b> de um lado e os números do outro.</li><li><b>2.</b> Quem muda de lado <b>troca de sinal</b>.</li><li><b>3.</b> Divida pelo número que está com o x.</li></ul>
      <p><b>Ex.:</b> 4x − 3 = x + 9 → 3x = 12 → <b>x = 4</b>.</p>
      <p><b>Sistema:</b> são duas equações com duas letras. <b>Some ou subtraia</b> uma da outra para uma letra sumir.</p>
      <p><b>Ex.:</b> x + y = 10 e x − y = 4. Somando: 2x = 14, x = <b>7</b> e y = <b>3</b>.</p>` },
    { t: '✖️ Segundo grau', ini: 'aparece um x ao quadrado. Por isso, pode haver duas respostas.', h: `
      <p><b>Forma:</b> ax² + bx + c = 0. Calcule <b>Δ = b² − 4ac</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Δ</th><th>Raízes reais</th></tr></thead><tbody>
      <tr><td>Positivo</td><td><b>Duas</b> diferentes</td></tr>
      <tr><td>Zero</td><td><b>Duas iguais</b></td></tr>
      <tr><td>Negativo</td><td><b>Nenhuma</b></td></tr></tbody></table></div>
      <p><b>Raízes:</b> x = (−b ± √Δ) ÷ 2a.</p>
      <p><b>Atalho:</b> soma = <b>−b/a</b> e produto = <b>c/a</b>. Ex.: x² − 7x + 10 = 0. Soma 7 e produto 10: <b>2 e 5</b>.</p>` },
    { t: '📈 Função do primeiro grau', ini: 'função é uma máquina: entra um número e sai outro. No primeiro grau, o desenho é uma reta.', h: `
      <p><b>f(x) = ax + b</b>, em que <b>a</b> é quanto muda a cada unidade e <b>b</b> é o valor fixo.</p>
      <ul><li><b>a positivo:</b> crescente.</li><li><b>a negativo:</b> decrescente.</li><li><b>Raiz:</b> onde f(x) = 0.</li></ul>
      <p><b>Ex.:</b> encanador cobra R$ 50,00 de visita e R$ 30,00 por hora. f(x) = 30x + 50. Em 2 horas: <b>R$ 110,00</b>.</p>
      <p><b>Com dois pontos:</b> a = variação de y ÷ variação de x.</p>` },
    { t: '🎢 Função do segundo grau', ini: 'o desenho é uma curva em forma de U, que pode estar de cabeça para baixo.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>f(x) = ax² + bx + c</th><th>Abre para</th><th>Tem</th></tr></thead><tbody>
      <tr><td><b>a positivo</b></td><td>cima</td><td>ponto de <b>mínimo</b></td></tr>
      <tr><td><b>a negativo</b></td><td>baixo</td><td>ponto de <b>máximo</b></td></tr></tbody></table></div>
      <p><b>Onde está:</b> x = <b>−b ÷ 2a</b>. Para achar o valor máximo ou mínimo, <b>ponha esse x na função</b>.</p>
      <p><b>Ex.:</b> f(x) = −x² + 6x. x = −6 ÷ −2 = 3. Máximo: −9 + 18 = <b>9</b>.</p>` },
    { t: '🚀 Exponencial e logaritmo', ini: 'na exponencial, o número escondido está no expoente. O logaritmo é justamente esse expoente.', h: `
      <p><b>Exponencial:</b> deixe as <b>bases iguais</b>. Ex.: 5ˣ = 125 = 5³ → <b>x = 3</b>.</p>
      <p><b>Logaritmo:</b> log₂ 8 = <b>3</b>, porque 2³ = 8.</p>
      <p><b>Na mesma base:</b></p>
      <ul><li>log do <b>produto</b> = <b>soma</b> dos logs;</li><li>log da <b>divisão</b> = <b>diferença</b> dos logs;</li><li>log da <b>potência</b>: o expoente desce <b>multiplicando</b>.</li></ul>
      <p><b>Crescimento que dobra:</b> valor inicial × 2 elevado ao <b>número de dobras</b>.</p>` }
  ],
  bizus: ['Mudou de lado, trocou de sinal.', 'Delta negativo, nenhuma raiz real.', 'O fixo é b; o que varia é a.', 'a negativo, curva triste, ponto máximo.', 'Logaritmo é expoente.'],
  jogos: [
    { id: 'xq-j1', tipo: 'liga', t: 'Quanto vale x?', op: ['3', '5'], itens: [
      { q: '2x + 1 = 11', r: 1, e: '2x = 10.' }, { q: '4x − 2 = 10', r: 0, e: '4x = 12.' }] },
    { id: 'xq-j2', tipo: 'liga', t: 'Quantas raízes reais?', op: ['Nenhuma', 'Duas diferentes'], itens: [
      { q: 'Δ = 16', r: 1, e: 'Delta positivo.' }, { q: 'Δ = −4', r: 0, e: 'Delta negativo.' }] },
    { id: 'xq-j3', tipo: 'liga', t: 'A reta sobe ou desce?', op: ['Sobe', 'Desce'], itens: [
      { q: 'f(x) = −3x + 20', r: 1, e: 'O número do x é negativo.' }, { q: 'f(x) = 2x − 50', r: 0, e: 'O número do x é positivo.' }] },
    { id: 'xq-j4', tipo: 'liga', t: 'Máximo ou mínimo?', op: ['Máximo', 'Mínimo'], itens: [
      { q: 'f(x) = −2x² + 8x', r: 0, e: 'a negativo: a curva abre para baixo.' }, { q: 'f(x) = x² − 9', r: 1, e: 'a positivo: a curva abre para cima.' }] },
    { id: 'xq-j5', tipo: 'liga', t: 'Quanto vale?', op: ['2', '4'], itens: [
      { q: 'log₃ 9', r: 0, e: '3² = 9.' }, { q: 'x, em 2ˣ = 16', r: 1, e: '16 = 2⁴.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['pri', 'Primeiro grau e sistemas'], ['seg', 'Segundo grau'], ['fun', 'Função do primeiro grau'], ['par', 'Função do segundo grau'], ['exp', 'Exponencial e logaritmo']],
  tec: [],
  cards: [
    { id: 'xq-c1', f: 'O que ocorre ao mudar de lado na equação?', v: 'Troca de <b>sinal</b>' },
    { id: 'xq-c2', f: 'Como resolver um sistema?', v: '<b>Some ou subtraia</b> as equações até uma letra sumir' },
    { id: 'xq-c3', f: 'O que o Δ diz sobre as raízes reais?', v: '• Positivo: <b>duas</b><br>• Zero: <b>iguais</b><br>• Negativo: <b>nenhuma</b>' },
    { id: 'xq-c4', f: 'Soma e produto das raízes?', v: '• Soma: <b>−b/a</b><br>• Produto: <b>c/a</b>' },
    { id: 'xq-c5', f: 'Quando f(x) = ax + b é decrescente?', v: 'Quando <b>a</b> é negativo' },
    { id: 'xq-c6', f: 'Preço fixo mais valor por unidade?', v: 'f(x) = <b>valor × x + fixo</b>' },
    { id: 'xq-c7', f: 'Parábola: quando há ponto máximo?', v: 'Quando <b>a</b> é negativo' },
    { id: 'xq-c8', f: 'Em que x está o máximo ou o mínimo?', v: '<b>−b ÷ 2a</b>' },
    { id: 'xq-c9', f: 'Como resolver 2ˣ = 32?', v: 'Iguale as <b>bases</b><br>32 = 2⁵, x = 5' },
    { id: 'xq-c10', f: 'O que é log₂ 8?', v: 'O <b>expoente</b>: 2³ = 8<br>Dá 3' },
    { id: 'xq-c11', f: 'Log de um produto?', v: '<b>Soma</b> dos logs' },
    { id: 'xq-c12', f: 'Algo que dobra a cada período?', v: 'Inicial × 2 elevado ao <b>número de dobras</b>' },
    { id: 'xq-c13', f: 'Como achar a de uma reta com dois pontos?', v: 'Variação de <b>y</b> ÷ variação de <b>x</b>' },
    { id: 'xq-c14', f: 'Retângulo de maior área, com perímetro fixo?', v: 'O <b>quadrado</b>' },
    { id: 'xq-c15', f: 'Problema de idades no futuro?', v: 'Some os <b>mesmos anos</b> a todos' }
  ],
  questoes: [
    { id: 'xq-ce01', b: 'Cebraspe', tipo: 'CE', s: 'pri', d: 2, k: 'xq-c1', q: 'Se o triplo de um número, menos 8, é igual a 19, então o número é 9.', gab: 'C', com: '3x = <b>27</b>, e x = 9.' },
    { id: 'xq-ce02', b: 'Cebraspe', tipo: 'CE', s: 'seg', d: 2, k: 'xq-c4', pg: 'i', q: 'As raízes da equação x² − 5x + 6 = 0 são −2 e −3.', gab: 'E', x: ['−2 e −3', '2 e 3'], com: '<b>O correto seria:</b> a soma é <b>5</b>, e o produto é <b>6</b>.' },
    { id: 'xq-ce03', b: 'Cebraspe', tipo: 'CE', s: 'seg', d: 2, k: 'xq-c3', pg: 't', q: 'Se o discriminante (Δ) de uma equação do segundo grau é negativo, a equação tem duas raízes reais iguais.', gab: 'E', x: ['tem duas raízes reais iguais', 'não tem raiz real'], com: '<b>O correto seria:</b> raízes reais iguais ocorrem com Δ igual a <b>zero</b>.' },
    { id: 'xq-ce04', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 2, k: 'xq-c5', q: 'A função f(x) = −2x + 10 é decrescente e se anula em x = 5.', gab: 'C', com: 'O número que multiplica o x é <b>negativo</b>, e −2 × 5 + 10 = 0.' },
    { id: 'xq-ce05', b: 'Cebraspe', tipo: 'CE', s: 'par', d: 3, k: 'xq-c7', pg: 'i', q: 'O gráfico da função f(x) = −x² + 4x tem ponto de mínimo.', gab: 'E', x: ['mínimo', 'máximo'], com: '<b>O correto seria:</b> com a negativo, a parábola abre para <b>baixo</b>.' },
    { id: 'xq-ce06', b: 'Cebraspe', tipo: 'CE', s: 'exp', d: 2, k: 'xq-c9', q: 'Se 2ˣ = 32, então x = 5.', gab: 'C', com: '32 = <b>2⁵</b>.' },
    { id: 'xq-ce07', b: 'Cebraspe', tipo: 'CE', s: 'exp', d: 2, k: 'xq-c11', pg: 't', q: 'Em uma mesma base, o logaritmo de um produto é igual ao produto dos logaritmos dos fatores.', gab: 'E', x: ['ao produto', 'à soma'], com: '<b>O correto seria:</b> ex.: log₂ (4 × 8) = 2 + 3 = <b>5</b>.' },
    { id: 'xq-ce08', b: 'Cebraspe', tipo: 'CE', s: 'par', d: 3, k: 'xq-c8', q: 'O lucro de uma loja, em reais, é L(x) = −x² + 20x − 50, em que x é a quantidade vendida. O lucro máximo ocorre com a venda de 10 unidades.', gab: 'C', com: 'x = −20 ÷ −2 = <b>10</b>.' },
    { id: 'xq-ce09', b: 'Cebraspe', tipo: 'CE', s: 'pri', d: 3, k: 'xq-c2', q: 'Em um pátio há 20 veículos, entre carros e motos, com 64 rodas no total. Então, há 12 carros.', gab: 'C', com: 'Se todos fossem motos, haveria 40 rodas. As 24 a mais vêm de <b>12 carros</b>, com 2 rodas extras cada um.' },
    { id: 'xq-fgv01', b: 'FGV', tipo: 'ME', s: 'pri', d: 3, k: 'xq-c15', pg: 'kk-kk', q: 'Um pai tem 40 anos, e a filha tem 10. A idade do pai será o dobro da idade da filha daqui a:',
      alt: ['10 anos;', '15 anos;', '20 anos;', '30 anos;', '40 anos.'], gab: 2, com: '40 + x = 2 × (10 + x), e x = <b>20</b>.', ex: ['Terão 50 e 20 anos.', 'Terão 55 e 25 anos.', '', 'Terão 70 e 40 anos.', 'Terão 80 e 50 anos.'] },
    { id: 'xq-fgv02', b: 'FGV', tipo: 'ME', s: 'fun', d: 3, k: 'xq-c6', pg: '-kkkk', q: 'Um táxi cobra R$ 6,00 fixos e mais R$ 2,50 por quilômetro. Uma corrida custou R$ 41,00. A distância foi de:',
      alt: ['14 km;', '16,4 km;', '18,8 km;', '35 km;', '41 km.'], gab: 0, com: '41 − 6 = 35, e 35 ÷ <b>2,50</b> = 14.', ex: ['', 'Esqueceu de tirar o valor fixo.', 'Somou o valor fixo, em vez de tirar.', 'É o valor pago pelos quilômetros, em reais.', 'É o preço total da corrida, em reais.'] },
    { id: 'xq-fgv03', b: 'FGV', tipo: 'ME', s: 'seg', d: 3, k: 'xq-c4', pg: 'kkk-k', q: 'Um lado de uma sala retangular tem 3 m a mais que o outro. A área é de 40 m². O perímetro da sala é de:',
      alt: ['13 m;', '16 m;', '20 m;', '26 m;', '32 m.'], gab: 3, com: 'x × (x + 3) = 40, e x = 5. Os lados são <b>5 m e 8 m</b>.', ex: ['Somou só dois lados.', 'Dobrou só o lado maior.', 'Considerou os quatro lados com 5 m.', '', 'Considerou os quatro lados com 8 m.'] },
    { id: 'xq-fgv04', b: 'FGV', tipo: 'ME', s: 'par', d: 3, k: 'xq-c8', pg: 'kkkk-', q: 'A altura de uma bola, em metros, é h(t) = −5t² + 20t, com t em segundos. A altura máxima que ela atinge é de:',
      alt: ['2 m;', '4 m;', '10 m;', '15 m;', '20 m.'], gab: 4, com: 'O máximo ocorre em t = 2, e −5 × 4 + 20 × 2 = <b>20</b>.', ex: ['É o instante do máximo, em segundos.', 'É o instante em que a bola volta ao chão, em segundos.', 'É só a metade da altura máxima.', 'É a altura em t = 1.', ''] },
    { id: 'xq-fgv05', b: 'FGV', tipo: 'ME', s: 'exp', d: 3, k: 'xq-c12', pg: 'k-kkk', q: 'Uma colônia tem 500 bactérias e dobra a cada 3 horas. Ela chegará a 16.000 bactérias em:',
      alt: ['5 horas;', '15 horas;', '18 horas;', '32 horas;', '96 horas.'], gab: 1, com: '16.000 ÷ 500 = 32 = 2⁵. São <b>5 dobras</b> de 3 horas.', ex: ['É o número de dobras.', '', 'Nesse tempo, já serão 32.000.', 'É quantas vezes a colônia cresceu.', 'Multiplicou 32 por 3.'] },
    { id: 'xq-fgv06', b: 'FGV', tipo: 'ME', s: 'exp', d: 3, k: 'xq-c11', pg: 'kkk-k', q: 'Considere log 2 = 0,30 e log 3 = 0,48, na base 10. O valor de log 72 é:',
      alt: ['1,08;', '1,38;', '1,56;', '1,86;', '2,16.'], gab: 3, com: '72 = 2³ × 3². Assim, 3 × 0,30 + 2 × 0,48 = <b>1,86</b>.', ex: ['É o log de 12.', 'É o log de 24.', 'É o log de 36.', '', 'É o log de 144.'] },
    { id: 'xq-fgv07', b: 'FGV', tipo: 'ME', s: 'pri', d: 3, k: 'xq-c2', pg: 'k-kkk', q: 'Três cafés e dois pães custam R$ 19,00. Um café e dois pães custam R$ 9,00. Um café e um pão custam:',
      alt: ['R$ 5,00;', 'R$ 7,00;', 'R$ 9,00;', 'R$ 12,00;', 'R$ 14,00.'], gab: 1, com: 'A diferença entre os pedidos é de dois cafés: 10 ÷ 2 = 5. O pão custa <b>2</b>.', ex: ['É o preço só do café.', '', 'É o preço de um café e dois pães.', 'É o preço de dois cafés e um pão.', 'É o preço de dois cafés e dois pães.'] },
    { id: 'xq-fcc01', b: 'FCC', tipo: 'ME', s: 'pri', d: 2, k: 'xq-c1', pg: 'kk-kk', q: 'A solução da equação 5x − 7 = 2x + 11 é',
      alt: ['1,33.', '2,57.', '6.', '9.', '18.'], gab: 2, com: '3x = <b>18</b>, e x = 6.', ex: ['Errou o sinal do 7.', 'Somou os termos com x, em vez de subtrair.', '', 'Dividiu 18 por 2.', 'Não dividiu por 3.'] },
    { id: 'xq-fcc02', b: 'FCC', tipo: 'ME', s: 'seg', d: 2, k: 'xq-c4', pg: 'kkk-k', q: 'A soma das raízes da equação 2x² − 10x + 8 = 0 é',
      alt: ['1.', '2.', '4.', '5.', '10.'], gab: 3, com: '−b/a = 10 ÷ 2 = <b>5</b>. As raízes são 1 e 4.', ex: ['É a menor raiz.', 'É o número que multiplica x².', 'É o produto das raízes.', '', 'Esqueceu de dividir por 2.'] },
    { id: 'xq-fcc03', b: 'FCC', tipo: 'ME', s: 'fun', d: 3, k: 'xq-c13', pg: 'k-kkk', q: 'Uma função do primeiro grau vale 3 quando x = 0 e vale 11 quando x = 2. Quando x = 5, ela vale',
      alt: ['20.', '23.', '27,5.', '43.', '55.'], gab: 1, com: 'a = 8 ÷ 2 = 4. Então f(5) = 4 × 5 + 3 = <b>23</b>.', ex: ['Esqueceu o valor fixo.', '', 'Fez regra de três com 11 e 2.', 'Usou 8 no lugar de 4.', 'Multiplicou 11 por 5.'] },
    { id: 'xq-fcc04', b: 'FCC', tipo: 'ME', s: 'par', d: 3, k: 'xq-c14', pg: 'kkkk-', q: 'Com 40 metros de cerca, a maior área retangular que se pode cercar é de',
      alt: ['75 m².', '84 m².', '96 m².', '99 m².', '100 m².'], gab: 4, com: 'A área é x × (20 − x), e o máximo ocorre em x = <b>10</b>.', ex: ['É a área de 15 m por 5 m.', 'É a área de 14 m por 6 m.', 'É a área de 12 m por 8 m.', 'É a área de 11 m por 9 m.', ''] },
    { id: 'xq-fcc05', b: 'FCC', tipo: 'ME', s: 'exp', d: 2, k: 'xq-c9', pg: '-kkkk', q: 'Se 3 elevado a (x + 1) é igual a 81, o valor de x é',
      alt: ['3.', '4.', '5.', '26.', '27.'], gab: 0, com: '81 = 3⁴, e x + 1 = <b>4</b>.', ex: ['', 'Esqueceu de tirar o 1.', 'Somou 1, em vez de tirar.', 'Dividiu 81 por 3 e tirou 1.', 'Dividiu 81 por 3.'] },
    { id: 'xq-fcc06', b: 'FCC', tipo: 'ME', s: 'exp', d: 2, k: 'xq-c10', pg: 'k-kkk', q: 'O valor de log₂ 64 é',
      alt: ['5.', '6.', '8.', '32.', '128.'], gab: 1, com: '2⁶ = <b>64</b>.', ex: ['2⁵ é 32.', '', '8² é 64, mas a base pedida é 2.', 'Dividiu 64 por 2.', 'Multiplicou 64 por 2.'] },
    { id: 'xq-fcc07', b: 'FCC', tipo: 'ME', s: 'par', d: 1, k: 'xq-c7', pg: 'i-iii', q: 'A parábola da função f(x) = ax² + bx + c tem ponto de mínimo quando',
      alt: ['a é negativo.', 'a é positivo.', 'b é negativo.', 'c é positivo.', 'c é igual a zero.'], gab: 1, com: 'Nesse caso, ela abre para <b>cima</b>.', ex: ['Nesse caso, há ponto de máximo.', '', 'O sinal de b não define a abertura.', 'O c mostra onde a curva corta o eixo vertical.', 'O c mostra onde a curva corta o eixo vertical.'] },
    { id: 'xq-fcc08', b: 'FCC', tipo: 'ME', s: 'seg', d: 3, k: 'xq-c3', pg: 'kkk-k', q: 'A equação x² − 6x + k = 0 tem duas raízes reais iguais quando k é igual a',
      alt: ['3.', '4.', '6.', '9.', '36.'], gab: 3, com: 'Δ = 36 − 4k = 0, e k = <b>9</b>.', ex: ['É o valor da raiz, e não de k.', 'Nesse caso, Δ = 20.', 'Nesse caso, Δ = 12.', '', 'Esqueceu de dividir por 4.'] }
  ]
});
