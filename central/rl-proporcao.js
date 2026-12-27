/* Central de Estudos — Raciocínio Lógico › Razão, regra de três e porcentagem. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'rl-proporcao', revisado: '2026-12-27',
  fontes: 'Regras consagradas de proporção, regra de três e porcentagem; problemas próprios',
  resumo: [
    { t: '➗ Razão e divisão proporcional', ini: 'razão é uma divisão que compara dois números. Se há 2 gatos para 3 cães, a razão é 2/3.', h: `
      <p><b>Divisão direta:</b> some os números, divida o total pela soma e multiplique cada um.</p>
      <p><b>Ex.:</b> R$ 500,00 em partes proporcionais a 2 e 3. Soma 5; cada parte vale 100. Dá <b>R$ 200,00</b> e <b>R$ 300,00</b>.</p>
      <p><b>Divisão inversa:</b> troque cada número pelo <b>inverso</b> e siga igual. Quem tem o <b>menor</b> número recebe <b>mais</b>.</p>
      <p><b>Ex.:</b> R$ 500,00 inversamente a 2 e 3. Os pesos 1/2 e 1/3 viram <b>3 e 2</b>. Dá R$ 300,00 e R$ 200,00.</p>
      <p><b>Escala 1:1.000:</b> 1 cm no mapa são 1.000 cm no terreno.</p>` },
    { t: '⚖️ Regra de três simples', ini: 'você sabe três números e quer achar o quarto. Antes, pergunte se as duas coisas crescem juntas.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tipo</th><th>Uma dobra, e a outra…</th><th>Conta</th></tr></thead><tbody>
      <tr><td><b>Direta</b></td><td>dobra</td><td>Multiplica <b>em cruz</b></td></tr>
      <tr><td><b>Inversa</b></td><td>cai pela metade</td><td>Multiplica <b>na linha</b></td></tr></tbody></table></div>
      <p><b>Inversa:</b> 4 máquinas levam 6 dias. Com 8 máquinas: 4 × 6 = 8 × ? → <b>3 dias</b>.</p>
      <p><b>Torneiras juntas:</b> some o que cada uma enche em <b>1 hora</b>. Uma enche em 4 h (1/4) e a outra em 12 h (1/12). Juntas: 1/3 por hora → <b>3 horas</b>.</p>` },
    { t: '🏗️ Regra de três composta', ini: 'é a regra de três com três ou mais informações. O truque é contar o trabalho.', h: `
      <p><b>Método:</b> calcule o <b>trabalho total</b>: pessoas × horas por dia × dias.</p>
      <p><b>Mesma obra:</b> 6 pessoas, 8 h por dia, 5 dias = <b>240</b> horas de trabalho. Com 10 pessoas e 6 h por dia: 240 ÷ 60 = <b>4 dias</b>.</p>
      <p><b>Obra maior?</b> Ache quanto <b>uma</b> pessoa faz em uma hora e multiplique.</p>` },
    { t: '💯 Porcentagem', ini: 'por cento quer dizer “de cada cem”. 20% é o mesmo que 20/100, ou 0,20.', h: `
      <ul><li><b>De fração para %:</b> divida e multiplique por 100. Ex.: 1/8 = 0,125 = <b>12,5%</b>.</li><li><b>% de %:</b> <b>multiplique</b>. Ex.: 20% de 50% = 0,2 × 0,5 = <b>10%</b>.</li><li><b>Achar o todo:</b> <b>divida</b>. Ex.: 20% de um valor são 60. O valor é 60 ÷ 0,2 = <b>300</b>.</li></ul>
      <p><b>Cuidado com a base:</b> “dos presentes” não é o mesmo que “do total”.</p>` },
    { t: '📈 Aumentos e descontos', ini: 'cada aumento ou desconto vira um número que multiplica o preço.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>O que houve</th><th>Multiplique por</th></tr></thead><tbody>
      <tr><td>Aumento de 30%</td><td><b>1,30</b></td></tr>
      <tr><td>Desconto de 30%</td><td><b>0,70</b></td></tr></tbody></table></div>
      <p><b>Dois seguidos:</b> multiplique os fatores; <b>não some</b> as taxas. Ex.: dois aumentos de 10% → 1,1 × 1,1 = 1,21 → <b>21%</b>.</p>
      <p><b>Preço antes do desconto:</b> <b>divida</b> pelo fator. Ex.: pagou R$ 70,00 com 30% de desconto. Era 70 ÷ 0,7 = <b>R$ 100,00</b>.</p>
      <p><b>Variação:</b> diferença ÷ valor <b>inicial</b>.</p>` }
  ],
  bizus: ['Inversa: menor número, maior parte.', 'Mais gente, menos dias.', 'Conte o trabalho total.', 'Por cento de por cento, multiplique.', 'Aumentos seguidos não se somam.'],
  jogos: [
    { id: 'xg-j1', tipo: 'liga', t: 'R$ 100,00 divididos na proporção de 1 e 4', op: ['R$ 20,00', 'R$ 80,00'], itens: [
      { q: 'Divisão direta: parte do número 1', r: 0, e: '100 ÷ 5 = 20.' }, { q: 'Divisão inversa: parte do número 1', r: 1, e: 'O menor número recebe mais.' }] },
    { id: 'xg-j2', tipo: 'liga', t: 'Direta ou inversa?', op: ['Direta', 'Inversa'], itens: [
      { q: 'Quilos de arroz e preço pago', r: 0, e: 'O dobro de arroz custa o dobro.' }, { q: 'Velocidade e tempo da mesma viagem', r: 1, e: 'Mais rápido, menos tempo.' }] },
    { id: 'xg-j3', tipo: 'liga', t: 'Obra de 120 horas de trabalho', op: ['3 dias', '5 dias'], itens: [
      { q: '4 pessoas, 6 horas por dia', r: 1, e: '120 ÷ 24 = 5.' }, { q: '5 pessoas, 8 horas por dia', r: 0, e: '120 ÷ 40 = 3.' }] },
    { id: 'xg-j4', tipo: 'liga', t: 'Quanto é?', op: ['5%', '25%'], itens: [
      { q: '1/4 em porcentagem', r: 1, e: '1 ÷ 4 = 0,25.' }, { q: '10% de 50%', r: 0, e: '0,1 × 0,5 = 0,05.' }] },
    { id: 'xg-j5', tipo: 'liga', t: 'Por quanto se multiplica?', op: ['1,15', '0,85'], itens: [
      { q: 'Desconto de 15%', r: 1, e: '1 − 0,15.' }, { q: 'Aumento de 15%', r: 0, e: '1 + 0,15.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['raz', 'Razão e divisão proporcional'], ['dir', 'Regra de três simples'], ['com', 'Regra de três composta'], ['por', 'Porcentagem'], ['var', 'Aumentos e descontos']],
  tec: [],
  cards: [
    { id: 'xg-c1', f: 'Razão 3/5 e a soma é 80. Quais são?', v: '80 ÷ <b>8</b> = 10<br>São <b>30 e 50</b>' },
    { id: 'xg-c2', f: 'Como dividir em partes diretas?', v: 'Total ÷ <b>soma</b> dos números<br>Multiplique cada um' },
    { id: 'xg-c3', f: 'Como dividir em partes inversas?', v: 'Use os <b>inversos</b><br>O menor número recebe mais' },
    { id: 'xg-c4', f: 'O que é grandeza inversa?', v: 'Uma dobra, a outra cai pela <b>metade</b>' },
    { id: 'xg-c5', f: 'Regra de três: direta × inversa?', v: '• Direta: <b>em cruz</b><br>• Inversa: <b>na linha</b>' },
    { id: 'xg-c6', f: 'Como resolver a composta?', v: 'Trabalho = pessoas × horas × dias' },
    { id: 'xg-c7', f: 'Porcentagem de porcentagem?', v: '<b>Multiplique</b>' },
    { id: 'xg-c8', f: 'Dois aumentos ou descontos seguidos?', v: '<b>Multiplique</b> os fatores' },
    { id: 'xg-c9', f: 'Como achar o preço antes do desconto?', v: '<b>Divida</b> pelo fator' },
    { id: 'xg-c10', f: 'Como achar a variação percentual?', v: 'Diferença ÷ valor <b>inicial</b>' },
    { id: 'xg-c11', f: 'Duas torneiras juntas?', v: 'Some o que cada uma enche em <b>1 hora</b>' },
    { id: 'xg-c12', f: 'Escala 1:1.000?', v: '1 cm no mapa = <b>1.000 cm</b> reais' },
    { id: 'xg-c13', f: '20% de um valor são 60. E o valor?', v: '60 ÷ 0,2 = <b>300</b>' },
    { id: 'xg-c14', f: 'Fração para porcentagem?', v: 'Divida e multiplique por <b>100</b>' },
    { id: 'xg-c15', f: '“60% dos presentes” é sobre o quê?', v: 'Só sobre os <b>presentes</b>, não sobre o total' }
  ],
  questoes: [
    { id: 'xg-ce01', b: 'Cebraspe', tipo: 'CE', s: 'raz', d: 2, k: 'xg-c1', q: 'Em uma sala, a razão entre homens e mulheres é 3/5. Se há 24 homens, há 40 mulheres.', gab: 'C', com: '24 ÷ 3 = 8, e 8 × 5 = <b>40</b>.' },
    { id: 'xg-ce02', b: 'Cebraspe', tipo: 'CE', s: 'dir', d: 2, k: 'xg-c5', pg: 'i', q: 'Se 6 máquinas fazem um serviço em 10 dias, 12 máquinas iguais fazem o mesmo serviço em 20 dias.', gab: 'E', x: ['20', '5'], com: '<b>O correto seria:</b> o dobro de máquinas leva a <b>metade</b> do tempo.' },
    { id: 'xg-ce03', b: 'Cebraspe', tipo: 'CE', s: 'por', d: 2, k: 'xg-c7', pg: 'k', q: 'Trinta por cento de 40% de um valor equivalem a 70% desse valor.', gab: 'E', x: ['70%', '12%'], com: '<b>O correto seria:</b> 0,3 × 0,4 = <b>0,12</b>.' },
    { id: 'xg-ce04', b: 'Cebraspe', tipo: 'CE', s: 'var', d: 3, k: 'xg-c8', pg: 'x', q: 'Um preço que sobe 20% e, em seguida, cai 20% volta ao valor inicial.', gab: 'E', x: ['volta ao valor inicial', 'fica 4% abaixo do valor inicial'], com: '<b>O correto seria:</b> 1,2 × 0,8 = <b>0,96</b>.' },
    { id: 'xg-ce05', b: 'Cebraspe', tipo: 'CE', s: 'com', d: 3, k: 'xg-c6', q: 'Se 5 operários fazem 60 metros de muro em 4 dias, 10 operários, no mesmo ritmo e na mesma jornada, fazem 240 metros em 8 dias.', gab: 'C', com: 'O dobro de operários e o dobro de dias: 60 × <b>4</b> = 240.' },
    { id: 'xg-ce06', b: 'Cebraspe', tipo: 'CE', s: 'var', d: 2, k: 'xg-c10', q: 'Um preço que passou de R$ 80,00 para R$ 100,00 teve aumento de 25%.', gab: 'C', com: '20 ÷ <b>80</b> = 0,25.' },
    { id: 'xg-ce07', b: 'Cebraspe', tipo: 'CE', s: 'raz', d: 3, k: 'xg-c2', q: 'Dividindo-se R$ 900,00 em partes diretamente proporcionais a 2, 3 e 4, a maior parte é de R$ 400,00.', gab: 'C', com: '900 ÷ 9 = 100, e 100 × 4 = <b>400</b>.' },
    { id: 'xg-ce08', b: 'Cebraspe', tipo: 'CE', s: 'dir', d: 2, k: 'xg-c4', pg: 'i', q: 'Com velocidade constante, a distância percorrida e o tempo gasto são grandezas inversamente proporcionais.', gab: 'E', x: ['inversamente', 'diretamente'], com: '<b>O correto seria:</b> no dobro do tempo, percorre-se o <b>dobro</b> da distância.' },
    { id: 'xg-ce09', b: 'Cebraspe', tipo: 'CE', s: 'por', d: 2, k: 'xg-c13', q: 'Se 15% de um número é 45, esse número é 300.', gab: 'C', com: '45 ÷ 0,15 = <b>300</b>.' },
    { id: 'xg-fgv01', b: 'FGV', tipo: 'ME', s: 'var', d: 3, k: 'xg-c9', pg: 'k-kkk', q: 'Uma loja aumentou um preço em 25%. Agora quer dar um único desconto para que ele volte ao valor antigo. O desconto deve ser de:',
      alt: ['10%;', '20%;', '25%;', '50%;', '80%.'], gab: 1, com: 'De 125 para 100, a queda é de 25 ÷ <b>125</b> = 0,20.', ex: ['O preço ainda ficaria acima do antigo.', '', 'Calculou sobre o preço antigo.', 'O preço ficaria abaixo do antigo.', 'É quanto o preço antigo representa do novo.'] },
    { id: 'xg-fgv02', b: 'FGV', tipo: 'ME', s: 'raz', d: 3, k: 'xg-c3', pg: 'kkkk-', q: 'Um prêmio de R$ 2.600,00 será dividido entre três vendedores, em partes inversamente proporcionais às faltas: 2, 3 e 4. Quem faltou 2 vezes receberá:',
      alt: ['R$ 577,78;', 'R$ 600,00;', 'R$ 800,00;', 'R$ 866,67;', 'R$ 1.200,00.'], gab: 4, com: 'Os pesos 1/2, 1/3 e 1/4 viram <b>6, 4 e 3</b>: 2.600 ÷ 13 × 6.', ex: ['Fez a divisão direta.', 'É a parte de quem faltou 4 vezes.', 'É a parte de quem faltou 3 vezes.', 'Dividiu em partes iguais.', ''] },
    { id: 'xg-fgv03', b: 'FGV', tipo: 'ME', s: 'com', d: 3, k: 'xg-c6', pg: '-kkkk', q: 'Oito pedreiros, com 6 horas por dia, constroem um muro em 15 dias. No mesmo ritmo, dez pedreiros, com 9 horas por dia, construirão um muro igual em:',
      alt: ['8 dias;', '10 dias;', '12 dias;', '15 dias;', '20 dias.'], gab: 0, com: 'O trabalho é 8 × 6 × 15 = 720 horas, e 720 ÷ <b>90</b> = 8.', ex: ['', 'Considerou só a mudança das horas.', 'Considerou só a mudança dos pedreiros.', 'Não mudou o prazo.', 'Com mais gente e mais horas, o prazo diminui.'] },
    { id: 'xg-fgv04', b: 'FGV', tipo: 'ME', s: 'por', d: 3, k: 'xg-c15', pg: 'kkk-k', q: 'Em uma eleição com 800 inscritos, 15% faltaram. Dos presentes, 60% votaram na chapa A. A chapa A recebeu:',
      alt: ['72 votos;', '272 votos;', '360 votos;', '408 votos;', '480 votos.'], gab: 3, com: 'Presentes: 85% de 800 = <b>680</b>. E 60% de 680 = 408.', ex: ['Calculou 60% de quem faltou.', 'São os presentes que não votaram na chapa A.', 'Fez 60% − 15% e aplicou ao total.', '', 'Calculou 60% de todos os inscritos.'] },
    { id: 'xg-fgv05', b: 'FGV', tipo: 'ME', s: 'dir', d: 3, k: 'xg-c11', pg: 'k-kkk', q: 'Uma torneira enche um tanque em 6 horas. Outra enche o mesmo tanque em 3 horas. Abertas juntas, com o tanque vazio, elas o enchem em:',
      alt: ['1 hora;', '2 horas;', '3 horas;', '4 horas e 30 minutos;', '9 horas.'], gab: 1, com: 'Em 1 hora: 1/6 + 1/3 = <b>1/2</b> do tanque.', ex: ['Em 1 hora, só metade fica cheia.', '', 'É o tempo da mais rápida sozinha.', 'Tirou a média dos tempos.', 'Somou os tempos.'] },
    { id: 'xg-fgv06', b: 'FGV', tipo: 'ME', s: 'var', d: 3, k: 'xg-c8', pg: 'kk-kk', q: 'Uma tarifa subiu 10% em um ano e 30% no ano seguinte. O aumento acumulado foi de:',
      alt: ['3%;', '40%;', '43%;', '44%;', '143%.'], gab: 2, com: '1,10 × 1,30 = <b>1,43</b>.', ex: ['Multiplicou só as taxas.', 'Somou as taxas.', '', 'Usou dois aumentos de 20%.', 'Esqueceu de tirar os 100% iniciais.'] },
    { id: 'xg-fgv07', b: 'FGV', tipo: 'ME', s: 'raz', d: 3, k: 'xg-c12', pg: 'k-kkk', q: 'Em um mapa com escala de 1:250.000, duas cidades estão a 8 cm uma da outra. A distância real, em linha reta, é de:',
      alt: ['2 km;', '20 km;', '200 km;', '2.000 km;', '20.000 km.'], gab: 1, com: '8 × 250.000 = 2.000.000 cm. Para passar a quilômetros, divida por <b>100.000</b>.', ex: ['Dividiu por 1.000.000.', '', 'Dividiu por 10.000.', 'Dividiu por 1.000.', 'Dividiu por 100: esse valor está em metros.'] },
    { id: 'xg-fcc01', b: 'FCC', tipo: 'ME', s: 'raz', d: 2, k: 'xg-c1', pg: 'kk-kk', q: 'Dois números estão na razão de 4 para 7, e a soma deles é 132. O menor é',
      alt: ['12.', '33.', '48.', '66.', '84.'], gab: 2, com: '132 ÷ 11 = 12, e 12 × <b>4</b> = 48.', ex: ['É o valor de cada parte.', 'Dividiu a soma por 4.', '', 'Dividiu a soma por 2.', 'É o maior.'] },
    { id: 'xg-fcc02', b: 'FCC', tipo: 'ME', s: 'dir', d: 2, k: 'xg-c5', pg: '-kkkk', q: 'Uma impressora faz 15 páginas em 6 minutos. No mesmo ritmo, 50 páginas serão feitas em',
      alt: ['20 minutos.', '25 minutos.', '30 minutos.', '41 minutos.', '125 minutos.'], gab: 0, com: '15 × ? = 50 × 6, e 300 ÷ 15 = <b>20</b>.', ex: ['', 'Usou 2 páginas por minuto.', 'Usou 5 páginas a cada 3 minutos.', 'Somou as 35 páginas que faltavam aos 6 minutos.', 'Inverteu a razão entre páginas e minutos.'] },
    { id: 'xg-fcc03', b: 'FCC', tipo: 'ME', s: 'com', d: 3, k: 'xg-c6', pg: 'kkk-k', q: 'Quatro impressoras iguais fazem 1.200 páginas em 5 minutos. Seis delas farão 2.700 páginas em',
      alt: ['3,3 minutos.', '5 minutos.', '6 minutos.', '7,5 minutos.', '11,25 minutos.'], gab: 3, com: 'Cada uma faz 60 por minuto; seis fazem <b>360</b>. E 2.700 ÷ 360 = 7,5.', ex: ['Ignorou o aumento das páginas.', 'Não mudou o tempo.', 'Usou 450 páginas por minuto.', '', 'Ignorou o aumento das impressoras.'] },
    { id: 'xg-fcc04', b: 'FCC', tipo: 'ME', s: 'por', d: 2, k: 'xg-c14', pg: 'kkkk-', q: 'A fração 3/8 corresponde a',
      alt: ['3,8%.', '24%.', '26,7%.', '30%.', '37,5%.'], gab: 4, com: '3 ÷ 8 = <b>0,375</b>.', ex: ['Juntou os dois números.', 'Multiplicou os dois números.', 'Inverteu a divisão e errou a vírgula.', 'Usou 3/10.', ''] },
    { id: 'xg-fcc05', b: 'FCC', tipo: 'ME', s: 'var', d: 3, k: 'xg-c9', pg: 'kk-kk', q: 'Com desconto de 15%, um produto saiu por R$ 340,00. O preço sem desconto era',
      alt: ['R$ 355,00.', 'R$ 391,00.', 'R$ 400,00.', 'R$ 425,00.', 'R$ 490,00.'], gab: 2, com: '340 ÷ <b>0,85</b> = 400.', ex: ['Somou 15 reais.', 'Calculou 15% sobre o preço com desconto.', '', 'Usou desconto de 20%.', 'Somou 150 reais.'] },
    { id: 'xg-fcc06', b: 'FCC', tipo: 'ME', s: 'dir', d: 1, k: 'xg-c4', pg: 'cccc-', q: 'São grandezas inversamente proporcionais',
      alt: ['a quantidade comprada e o valor total, com preço fixo.', 'as horas trabalhadas e a produção, em ritmo constante.', 'o lado do quadrado e o seu perímetro.', 'a distância e o combustível gasto, com consumo constante.', 'a velocidade e o tempo gasto no mesmo percurso.'], gab: 4, com: 'Quem vai mais rápido gasta <b>menos tempo</b>.', ex: ['As duas crescem juntas.', 'As duas crescem juntas.', 'As duas crescem juntas.', 'As duas crescem juntas.', ''] },
    { id: 'xg-fcc07', b: 'FCC', tipo: 'ME', s: 'por', d: 3, k: 'xg-c7', pg: 'k-kkk', q: 'Em uma turma, 40% são homens, e os demais são mulheres. Usam óculos 25% dos homens e 50% das mulheres. Da turma toda, usam óculos',
      alt: ['37,5%.', '40%.', '50%.', '60%.', '75%.'], gab: 1, com: '0,4 × 0,25 + 0,6 × 0,5 = 0,10 + 0,30 = <b>0,40</b>.', ex: ['Tirou a média das duas taxas.', '', 'Usou só a taxa das mulheres.', 'É a parte que não usa óculos.', 'Somou as duas taxas.'] },
    { id: 'xg-fcc08', b: 'FCC', tipo: 'ME', s: 'com', d: 3, k: 'xg-c6', pg: '-kkkk', q: 'Um estoque de comida dura 20 dias para 12 pessoas. Depois de 5 dias, chegam mais 3 pessoas, com o mesmo consumo. O que restou durará',
      alt: ['12 dias.', '15 dias.', '16 dias.', '17 dias.', '20 dias.'], gab: 0, com: 'Restam 15 dias para 12 pessoas, ou 180 porções. E 180 ÷ <b>15</b> = 12.', ex: ['', 'Ignorou as pessoas que chegaram.', 'Ignorou os 5 dias já passados.', 'Somou os 5 dias já passados.', 'Não mudou nada.'] }
  ]
});
