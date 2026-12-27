/* Central de Estudos — Estatística › Amostragem. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'est-amostragem', revisado: '2026-12-27',
  fontes: 'Técnicas de amostragem e distribuição amostral em resumo nosso, conferidas em material de estudo; situações e contas próprias',
  resumo: [
    { t: '🥄 População, amostra e erros', ini: 'para saber se a sopa está salgada, basta provar uma colher. A sopa é a população; a colher é a amostra.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>População</th><th>Amostra</th></tr></thead><tbody>
      <tr><td><b>É</b></td><td>O grupo <b>todo</b></td><td>Uma <b>parte</b></td></tr>
      <tr><td><b>Medida</b></td><td><b>Parâmetro</b></td><td><b>Estatística</b></td></tr></tbody></table></div>
      <p><b>Censo:</b> pesquisa com <b>todos</b> os elementos.</p>
      <ul><li><b>Erro amostral:</b> surge porque só uma <b>parte</b> foi vista. Tende a cair com amostra maior.</li><li><b>Erro não amostral:</b> falha de <b>execução</b>, como digitação errada ou pergunta confusa. Pode ocorrer até no censo.</li></ul>` },
    { t: '🎲 Amostragem probabilística', ini: 'é probabilística quando há sorteio, e cada elemento tem uma chance conhecida de entrar.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tipo</th><th>Como se faz</th></tr></thead><tbody>
      <tr><td><b>Simples</b></td><td>Sorteio direto, com a <b>mesma chance</b></td></tr>
      <tr><td><b>Sistemática</b></td><td>Um a cada <b>k</b>, com início sorteado</td></tr>
      <tr><td><b>Estratificada</b></td><td>Sorteia <b>dentro de todos</b> os grupos</td></tr>
      <tr><td><b>Conglo&shy;merados</b></td><td>Sorteia <b>alguns grupos</b> e pesquisa neles</td></tr></tbody></table></div>
      <p><b>Diferença que mais cai:</b></p>
      <ul><li><b>Estratos:</b> iguais <b>por dentro</b> e diferentes entre si. Exemplo: faixas de renda.</li><li><b>Conglomerados:</b> variados <b>por dentro</b>, como uma miniatura da população. Exemplo: quarteirões.</li></ul>
      <p><b>Estratificada proporcional:</b> cada grupo entra com a <b>mesma fatia</b> que tem na população. Se é 20% dela, é 20% da amostra.</p>` },
    { t: '🙋 Amostragem não probabilística', ini: 'aqui não há sorteio. Quem pesquisa, ou o próprio entrevistado, decide quem entra.', h: `
      <ul><li><b>Conveniência:</b> quem está mais <b>fácil</b> de alcançar.</li><li><b>Julgamento:</b> quem o pesquisador <b>considera</b> adequado.</li><li><b>Cotas:</b> imita as proporções da população, mas <b>sem sorteio</b>.</li><li><b>Voluntários:</b> quem se <b>oferece</b>.</li><li><b>Bola de neve:</b> um participante <b>indica</b> outro.</li></ul>
      <p><b>Problema:</b> não se conhece a chance de cada um entrar. Por isso, não dá para medir o erro amostral <b>pelas regras de probabilidade</b>.</p>
      <p><b>Cotas × estratificada:</b> as duas respeitam proporções. Só a estratificada <b>sorteia</b>.</p>` },
    { t: '🎯 Distribuição da média da amostra', ini: 'cada amostra dá uma média um pouco diferente. Essas médias também têm centro e dispersão.', h: `
      <p>Para uma população com média μ e desvio σ, e amostra de tamanho n:</p>
      <ul><li><b>Média das médias:</b> é a própria <b>μ</b>.</li><li><b>Variância da média:</b> σ² ÷ <b>n</b>.</li><li><b>Erro padrão:</b> σ ÷ <b>raiz de n</b>.</li></ul>
      <p><b>Exemplo:</b> σ = 10 e n = 4. Erro padrão: 10 ÷ 2 = <b>5</b>.</p>
      <p><b>Quer metade do erro padrão?</b> A amostra precisa ser <b>4 vezes</b> maior, por causa da raiz.</p>
      <p><b>Para achar probabilidade:</b> calcule o Z usando o <b>erro padrão</b>, e não o desvio σ.</p>` },
    { t: '🍰 Proporção e população finita', ini: 'proporção é a fatia da amostra que tem uma característica, como 20% de notas com erro.', h: `
      <p>Se a proporção na população é p:</p>
      <ul><li><b>Média</b> da proporção amostral: <b>p</b>.</li><li><b>Variância:</b> p × (1 − p) ÷ <b>n</b>.</li><li><b>Erro padrão:</b> raiz da variância.</li></ul>
      <p><b>Exemplo:</b> p = 0,1 e n = 9. Variância: 0,1 × 0,9 ÷ 9 = 0,01. Erro padrão: <b>0,1</b>.</p>
      <p><b>População finita, sem reposição:</b> multiplique a <b>variância</b> por (N − n) ÷ (N − 1).</p>
      <p>Esse é o <b>fator de correção</b>. Para amostra maior que 1, ele é <b>menor que 1</b> e reduz a variância.</p>` }
  ],
  bizus: ['Parâmetro é da população.', 'Estrato: todos os grupos. Conglomerado: alguns grupos.', 'Cotas não têm sorteio.', 'Metade do erro, quatro vezes a amostra.', 'Sem reposição: use o fator de correção.'],
  jogos: [
    { id: 'wu-j1', tipo: 'liga', t: 'Erro amostral ou não amostral?', op: ['Amostral', 'Não amostral'], itens: [
      { q: 'Diferença por só ver uma parte', r: 0, e: 'Vem do sorteio da amostra.' }, { q: 'Resposta anotada errada', r: 1, e: 'É falha de execução.' }] },
    { id: 'wu-j2', tipo: 'liga', t: 'Qual é o tipo?', op: ['Sistemática', 'Estratificada', 'Conglomerados'], itens: [
      { q: 'Uma nota a cada 30', r: 0, e: 'Segue um intervalo fixo.' }, { q: 'Sorteio dentro de cada cargo', r: 1, e: 'Todos os cargos participam.' }, { q: 'Sorteio de 5 escolas inteiras', r: 2, e: 'Só alguns grupos participam.' }] },
    { id: 'wu-j3', tipo: 'liga', t: 'Há sorteio?', op: ['Há', 'Não há'], itens: [
      { q: 'Estratificada', r: 0, e: 'Sorteia em cada grupo.' }, { q: 'Cotas', r: 1, e: 'O pesquisador escolhe.' }] },
    { id: 'wu-j4', tipo: 'liga', t: 'O desvio é 30. Qual é o erro padrão?', op: ['10', '5', '3'], itens: [
      { q: 'n = 9', r: 0, e: '30 ÷ 3.' }, { q: 'n = 36', r: 1, e: '30 ÷ 6.' }, { q: 'n = 100', r: 2, e: '30 ÷ 10.' }] },
    { id: 'wu-j5', tipo: 'liga', t: 'Usa o fator de correção?', op: ['Usa', 'Não usa'], itens: [
      { q: 'População pequena, sem reposição', r: 0, e: 'Cada retirada muda o grupo.' }, { q: 'Sorteio com reposição', r: 1, e: 'O grupo é sempre o mesmo.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['ini', 'População, amostra e erros'], ['pro', 'Amostragem probabilística'], ['nao', 'Amostragem não probabilística'], ['dis', 'Distribuição da média'], ['prp', 'Proporção e população finita']],
  tec: [],
  cards: [
    { id: 'wu-c1', f: 'População, amostra e censo?', v: '• População: o <b>todo</b><br>• Amostra: uma <b>parte</b><br>• Censo: pesquisa com todos' },
    { id: 'wu-c2', f: 'Parâmetro × estatística?', v: '• Parâmetro: <b>população</b><br>• Estatística: <b>amostra</b>' },
    { id: 'wu-c3', f: 'Erro amostral × não amostral?', v: '• Amostral: viu só uma <b>parte</b><br>• Não amostral: falha de <b>execução</b>' },
    { id: 'wu-c4', f: 'O que é amostragem aleatória simples?', v: 'Sorteio direto, com a <b>mesma chance</b>' },
    { id: 'wu-c5', f: 'O que é amostragem sistemática?', v: 'Um a cada <b>k</b><br>k = população ÷ amostra' },
    { id: 'wu-c6', f: 'O que é amostragem estratificada?', v: 'Sorteio em <b>todos</b> os grupos<br>Grupos <b>iguais por dentro</b>' },
    { id: 'wu-c7', f: 'O que é amostragem por conglomerados?', v: 'Sorteio de <b>alguns</b> grupos<br>Grupos <b>variados por dentro</b>' },
    { id: 'wu-c8', f: 'Estratificada proporcional: quantos de cada grupo?', v: 'A <b>mesma fatia</b> da população' },
    { id: 'wu-c9', f: 'Cotas é amostragem probabilística?', v: '<b>Não</b><br>Imita proporções, mas não sorteia' },
    { id: 'wu-c10', f: 'O que é amostra por conveniência?', v: 'Quem está mais <b>fácil</b> de alcançar' },
    { id: 'wu-c11', f: 'O que é amostra bola de neve?', v: 'Um participante <b>indica</b> outro' },
    { id: 'wu-c12', f: 'Variância e erro padrão da média?', v: '• Variância: σ² ÷ <b>n</b><br>• Erro padrão: σ ÷ <b>raiz de n</b>' },
    { id: 'wu-c13', f: 'Como reduzir o erro padrão à metade?', v: 'Amostra <b>4 vezes</b> maior' },
    { id: 'wu-c14', f: 'Proporção amostral: qual é a variância?', v: 'p × (1 − p) <b>÷ n</b>' },
    { id: 'wu-c15', f: 'Qual é o fator de correção da variância?', v: '(N − n) ÷ (N − 1)<br>População finita, <b>sem reposição</b>' }
  ],
  questoes: [
    { id: 'wu-ce01', b: 'Cebraspe', tipo: 'CE', s: 'ini', d: 2, k: 'wu-c2', q: 'O parâmetro descreve uma característica da população, e a estatística descreve uma característica da amostra.', gab: 'C', com: 'Lembre do <b>P</b>: parâmetro é da população.' },
    { id: 'wu-ce02', b: 'Cebraspe', tipo: 'CE', s: 'ini', d: 3, k: 'wu-c3', pg: 'c', q: 'A digitação errada das respostas de uma pesquisa é exemplo de erro amostral.', gab: 'E', x: ['amostral', 'não amostral'], com: '<b>O correto seria:</b> é falha de <b>execução</b>, que pode ocorrer até em um censo.' },
    { id: 'wu-ce03', b: 'Cebraspe', tipo: 'CE', s: 'pro', d: 2, k: 'wu-c6', q: 'Na amostragem estratificada, há sorteio de elementos dentro de todos os estratos.', gab: 'C', com: 'Nenhum grupo fica <b>de fora</b>.' },
    { id: 'wu-ce04', b: 'Cebraspe', tipo: 'CE', s: 'pro', d: 3, k: 'wu-c7', pg: 'i', q: 'Na amostragem por conglomerados, o ideal é que os elementos de cada grupo sejam parecidos entre si.', gab: 'E', x: ['parecidos', 'variados'], com: '<b>O correto seria:</b> cada grupo deve ser uma <b>miniatura</b> da população.' },
    { id: 'wu-ce05', b: 'Cebraspe', tipo: 'CE', s: 'pro', d: 2, k: 'wu-c5', q: 'Para tirar uma amostra sistemática de 50 elementos de uma população de 1.000, seleciona-se um elemento a cada 20.', gab: 'C', com: '1.000 ÷ 50 = <b>20</b>.' },
    { id: 'wu-ce06', b: 'Cebraspe', tipo: 'CE', s: 'nao', d: 3, k: 'wu-c9', q: 'A amostragem por cotas é não probabilística, ainda que respeite as proporções da população.', gab: 'C', com: 'Falta o <b>sorteio</b>.' },
    { id: 'wu-ce07', b: 'Cebraspe', tipo: 'CE', s: 'dis', d: 3, k: 'wu-c12', pg: 'k', q: 'Em uma população com desvio padrão 12, o erro padrão da média de amostras de 36 elementos é igual a 0,33.', gab: 'E', x: ['0,33', '2'], com: '<b>O correto seria:</b> a conta é 12 ÷ 6. O resultado 0,33 vem de dividir por 36, <b>sem a raiz</b>.' },
    { id: 'wu-ce08', b: 'Cebraspe', tipo: 'CE', s: 'dis', d: 3, k: 'wu-c13', pg: 'k', q: 'Para reduzir o erro padrão da média à metade, é preciso dobrar o tamanho da amostra.', gab: 'E', x: ['dobrar', 'quadruplicar'], com: '<b>O correto seria:</b> a amostra entra na conta pela sua <b>raiz quadrada</b>.' },
    { id: 'wu-ce09', b: 'Cebraspe', tipo: 'CE', s: 'prp', d: 3, k: 'wu-c14', q: 'Se a proporção na população é 0,2 e a amostra tem 100 elementos, a variância da proporção amostral é 0,0016.', gab: 'C', com: '0,2 × 0,8 ÷ 100 = 0,16 ÷ 100 = <b>0,0016</b>.' },
    { id: 'wu-fgv01', b: 'FGV', tipo: 'ME', s: 'pro', d: 3, k: 'wu-c6', pg: 'cccc-', q: 'Um auditor separou as empresas em pequenas, médias e grandes. Depois, sorteou algumas em cada um dos três grupos. A amostragem usada foi:',
      alt: ['sistemática;', 'por conveniência;', 'por conglomerados;', 'por cotas;', 'estratificada.'], gab: 4, com: 'Houve sorteio em <b>todos</b> os grupos.', ex: ['Não houve intervalo fixo.', 'Nela, não há sorteio.', 'Nela, só alguns grupos são sorteados.', 'Nela, não há sorteio.', ''] },
    { id: 'wu-fgv02', b: 'FGV', tipo: 'ME', s: 'pro', d: 3, k: 'wu-c7', pg: 'cc-cc', q: 'Um instituto dividiu a cidade em 400 quarteirões, sorteou 10 deles e entrevistou os moradores de todas as casas desses quarteirões. A amostragem usada foi:',
      alt: ['aleatória simples;', 'estratificada;', 'por conglomerados;', 'por cotas;', 'bola de neve.'], gab: 2, com: 'Foram sorteados <b>grupos inteiros</b>, e não pessoas.', ex: ['Nela, o sorteio é direto entre os moradores.', 'Nela, todos os quarteirões participariam.', '', 'Nela, não há sorteio.', 'Nela, um participante indica outro.'] },
    { id: 'wu-fgv03', b: 'FGV', tipo: 'ME', s: 'pro', d: 3, k: 'wu-c8', pg: 'k-kkk', q: 'Um cadastro tem 600 empresas pequenas, 300 médias e 100 grandes. Será feita uma amostra estratificada proporcional com 50 empresas. O número de empresas médias na amostra será:',
      alt: ['5;', '15;', '17;', '30;', '45.'], gab: 1, com: 'Elas são 300 em 1.000, ou 30%. Então, 30% de 50 = <b>15</b>.', ex: ['É o número de grandes.', '', 'Dividiu 50 em partes quase iguais.', 'É o número de pequenas.', 'Somou pequenas e médias.'] },
    { id: 'wu-fgv04', b: 'FGV', tipo: 'ME', s: 'nao', d: 3, k: 'wu-c11', pg: '-rrrr', q: 'Para estudar um grupo difícil de localizar, uma pesquisadora entrevistou uma pessoa, que indicou outras duas, e assim por diante. A amostragem usada foi:',
      alt: ['bola de neve;', 'sistemática;', 'estratificada;', 'por conglomerados;', 'por cotas.'], gab: 0, com: 'A amostra <b>cresce por indicação</b>.', ex: ['', 'Ela segue um intervalo fixo.', 'Ela sorteia dentro de grupos.', 'Ela sorteia grupos inteiros.', 'Ela fixa proporções a cumprir.'] },
    { id: 'wu-fgv05', b: 'FGV', tipo: 'ME', s: 'dis', d: 3, k: 'wu-c12', pg: '-kkkk', q: 'O valor de um serviço tem distribuição normal, com média 200 e desvio padrão 30. Na normal padrão, a probabilidade entre 0 e 2 é 0,477. A probabilidade de a média de uma amostra de 100 serviços ser maior que 206 é:',
      alt: ['0,023;', '0,046;', '0,421;', '0,477;', '0,977.'], gab: 0, com: 'Erro padrão: 30 ÷ 10 = 3. Z = 6 ÷ 3 = 2. A cauda é 0,5 − 0,477 = <b>0,023</b>.', ex: ['', 'Somou as duas caudas.', 'Usou o desvio 30, sem dividir pela raiz de n.', 'É a chance entre 200 e 206.', 'É a chance abaixo de 206.'] },
    { id: 'wu-fgv06', b: 'FGV', tipo: 'ME', s: 'dis', d: 3, k: 'wu-c12', pg: 'kk-kk', q: 'Uma população tem variância 64. Para amostras com 16 elementos, tiradas com reposição, a variância da média da amostra é:',
      alt: ['0,5;', '2;', '4;', '8;', '16.'], gab: 2, com: '64 ÷ 16 = <b>4</b>.', ex: ['Dividiu o desvio padrão, 8, por 16.', 'É o erro padrão.', '', 'É o desvio padrão da população.', 'Dividiu 64 pela raiz de 16.'] },
    { id: 'wu-fgv07', b: 'FGV', tipo: 'ME', s: 'prp', d: 3, k: 'wu-c14', pg: 'k-kkk', q: 'Em uma grande população, metade das pessoas aprova uma medida. Para amostras de 400 pessoas, o erro padrão da proporção de aprovação é:',
      alt: ['0,00125;', '0,025;', '0,05;', '0,25;', '0,5.'], gab: 1, com: 'Raiz de (0,5 × 0,5 ÷ 400) = 0,5 ÷ 20 = <b>0,025</b>.', ex: ['Dividiu 0,5 por 400, sem a raiz.', '', 'Dividiu 1 por 20.', 'É p × (1 − p).', 'É a proporção.'] },
    { id: 'wu-fcc01', b: 'FCC', tipo: 'ME', s: 'ini', d: 2, k: 'wu-c1', pg: 'ccc-c', q: 'A pesquisa que examina todos os elementos da população é chamada de',
      alt: ['amostra.', 'estimativa.', 'estrato.', 'censo.', 'parâmetro.'], gab: 3, com: 'Exemplo: a contagem da população do país.', ex: ['Ela é só uma parte.', 'Ela é o valor calculado com a amostra.', 'Ele é um grupo da população.', '', 'Ele é uma medida da população.'] },
    { id: 'wu-fcc02', b: 'FCC', tipo: 'ME', s: 'pro', d: 2, k: 'wu-c5', pg: 'c-ccc', q: 'Sortear um início e, a partir dele, escolher uma nota fiscal a cada 10 é usar a amostragem',
      alt: ['estratificada.', 'sistemática.', 'por conglomerados.', 'por julgamento.', 'por voluntários.'], gab: 1, com: 'O intervalo entre as notas é <b>fixo</b>.', ex: ['Ela sorteia dentro de grupos.', '', 'Ela sorteia grupos inteiros.', 'Ela depende da escolha do pesquisador.', 'Ela depende de quem se oferece.'] },
    { id: 'wu-fcc03', b: 'FCC', tipo: 'ME', s: 'pro', d: 2, k: 'wu-c4', pg: 'cccc-', q: 'O sorteio direto de elementos de uma lista, todos com a mesma chance, caracteriza a amostragem',
      alt: ['por cotas.', 'estratificada.', 'por conglomerados.', 'por julgamento.', 'aleatória simples.'], gab: 4, com: 'É como tirar nomes de uma <b>urna</b>.', ex: ['Nela, não há sorteio.', 'Nela, a população é dividida antes.', 'Nela, sorteiam-se grupos.', 'Nela, não há sorteio.', ''] },
    { id: 'wu-fcc04', b: 'FCC', tipo: 'ME', s: 'nao', d: 2, k: 'wu-c10', pg: 'cc-cc', q: 'Entrevistar as pessoas que estão passando em frente ao órgão, por serem mais fáceis de alcançar, é usar a amostragem',
      alt: ['sistemática.', 'aleatória simples.', 'por conveniência.', 'bola de neve.', 'estratificada.'], gab: 2, com: 'O critério é a <b>facilidade</b>.', ex: ['Ela exige um intervalo e um início sorteado.', 'Ela exige sorteio.', '', 'Ela depende de indicação.', 'Ela exige sorteio em cada grupo.'] },
    { id: 'wu-fcc05', b: 'FCC', tipo: 'ME', s: 'dis', d: 2, k: 'wu-c12', pg: 'k-kkk', q: 'Uma população tem desvio padrão 20. Para amostras de 25 elementos, o erro padrão da média é',
      alt: ['0,8.', '4.', '5.', '20.', '100.'], gab: 1, com: '20 ÷ 5 = <b>4</b>.', ex: ['Dividiu por 25, sem a raiz.', '', 'É a raiz de 25.', 'É o desvio da população.', 'Multiplicou 20 por 5.'] },
    { id: 'wu-fcc06', b: 'FCC', tipo: 'ME', s: 'dis', d: 3, k: 'wu-c13', pg: 'k-kkk', q: 'O erro padrão da média é 6 para amostras de 50 elementos. Para amostras de 200 elementos da mesma população, ele será',
      alt: ['1,5.', '3.', '6.', '12.', '24.'], gab: 1, com: 'A amostra ficou 4 vezes maior, e a raiz de 4 é 2: 6 ÷ 2 = <b>3</b>.', ex: ['Dividiu por 4, sem a raiz.', '', 'Ignorou a mudança.', 'Multiplicou por 2.', 'Multiplicou por 4.'] },
    { id: 'wu-fcc07', b: 'FCC', tipo: 'ME', s: 'prp', d: 3, k: 'wu-c15', pg: 'kkk-k', q: 'De uma população com 101 elementos, tira-se uma amostra de 21, sem reposição. O fator de correção da variância da média é',
      alt: ['0,20.', '0,21.', '0,79.', '0,80.', '1,25.'], gab: 3, com: '(101 − 21) ÷ (101 − 1) = 80 ÷ 100 = <b>0,80</b>.', ex: ['É o que falta para 1.', 'Dividiu 21 por 101.', 'Dividiu 80 por 101.', '', 'Inverteu a divisão.'] },
    { id: 'wu-fcc08', b: 'FCC', tipo: 'ME', s: 'ini', d: 1, k: 'wu-c1', pg: '-cccc', q: 'Em Estatística, amostra é',
      alt: ['uma parte da população.', 'o conjunto de todos os elementos.', 'a medida da população.', 'o erro de digitação.', 'a média de todos os dados.'], gab: 0, com: 'Ela serve para tirar conclusões sobre o <b>todo</b>.', ex: ['', 'Essa é a população.', 'Esse é o parâmetro.', 'Esse é um erro não amostral.', 'Ela é uma medida, e não um grupo.'] }
  ]
});
