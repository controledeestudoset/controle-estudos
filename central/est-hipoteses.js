/* Central de Estudos — Estatística › Testes de hipóteses. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'est-hipoteses', revisado: '2026-12-27',
  fontes: 'Regras e fórmulas dos testes de hipóteses em resumo nosso, conferidas em material de estudo; dados e contas próprios',
  resumo: [
    { t: '⚖️ As duas hipóteses', ini: 'o teste funciona como um julgamento. O réu é inocente até que haja prova forte contra ele.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Nula (H₀)</th><th>Alternativa (H₁)</th></tr></thead><tbody>
      <tr><td><b>Papel</b></td><td>Presumida <b>verdadeira</b></td><td>O que se quer <b>provar</b></td></tr>
      <tr><td><b>Sinal</b></td><td>Tem a <b>igualdade</b></td><td>≠, > ou &lt;</td></tr></tbody></table></div>
      <p><b>O sinal de H₁ diz o lado do teste:</b></p>
      <ul><li><b>></b> unilateral à <b>direita</b>;</li><li><b>&lt;</b> unilateral à <b>esquerda</b>;</li><li><b>≠</b> <b>bilateral</b>.</li></ul>
      <p><b>As hipóteses falam da população</b>, e não da amostra.</p>
      <p><b>Não rejeitar H₀</b> não prova que ela é verdadeira. Só faltou evidência contra ela.</p>` },
    { t: '🚨 Erros e poder do teste', ini: 'todo teste pode errar de dois jeitos: condenar um inocente ou soltar um culpado.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Decisão</th><th>H₀ verdadeira</th><th>H₀ falsa</th></tr></thead><tbody>
      <tr><td><b>Rejeitar</b></td><td>Erro tipo <b>I</b> (α)</td><td>Acerto: <b>poder</b></td></tr>
      <tr><td><b>Não rejeitar</b></td><td>Acerto</td><td>Erro tipo <b>II</b> (β)</td></tr></tbody></table></div>
      <ul><li><b>Nível de significância:</b> é o <b>α</b>.</li><li><b>Poder do teste:</b> 1 − <b>β</b>.</li></ul>
      <p><b>Cuidado:</b> α e β <b>não</b> somam 1.</p>
      <p><b>O poder cresce com:</b> amostra maior, α maior ou diferença real maior.</p>` },
    { t: '📏 Teste da média', ini: 'a conta mostra a quantos erros padrão a média da amostra está do valor de H₀.', h: `
      <p><b>z = (média da amostra − valor de H₀) ÷ (σ ÷ raiz de n)</b></p>
      <p><b>Exemplo:</b> H₀ diz 70. A amostra de 16 deu 73, com σ = 8. Erro padrão: 8 ÷ 4 = 2. Então, z = 3 ÷ 2 = <b>1,5</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Teste a 5%</th><th>Rejeita H₀ se</th></tr></thead><tbody>
      <tr><td><b>À direita</b></td><td>z maior que <b>1,64</b></td></tr>
      <tr><td><b>À esquerda</b></td><td>z menor que <b>−1,64</b></td></tr>
      <tr><td><b>Bilateral</b></td><td>z fora de <b>−1,96 a 1,96</b></td></tr></tbody></table></div>
      <p><b>Desvio da população desconhecido,</b> com dados normais: use o desvio da amostra e a <b>t de Student</b>, com <b>n − 1</b> graus de liberdade.</p>` },
    { t: '🎯 Valor-p', ini: 'o valor-p mede o quanto o resultado seria raro se H₀ fosse verdadeira.', h: `
      <p><b>Valor-p:</b> chance de obter um resultado <b>tão extremo quanto</b> o observado, ou mais, <b>supondo H₀ verdadeira</b>.</p>
      <ul><li>Valor-p <b>menor</b> que α: <b>rejeita</b> H₀.</li><li>Valor-p <b>maior</b> que α: <b>não rejeita</b> H₀.</li></ul>
      <p><b>Exemplo:</b> valor-p de 0,08. Rejeita a 10%, mas não rejeita a 5%.</p>
      <p><b>O valor-p não é</b> a chance de H₀ ser verdadeira. Essa troca cai muito.</p>` },
    { t: '🧮 Qui-quadrado', ini: 'este teste compara o que foi observado com o que seria esperado. Serve para contagens.', h: `
      <p><b>Conta:</b> para cada célula, (observado − esperado)² ÷ <b>esperado</b>. Depois, some tudo.</p>
      <p><b>Teste de independência</b>, em uma tabela:</p>
      <ul><li><b>Esperado:</b> total da linha × total da coluna ÷ total geral.</li><li><b>Graus de liberdade:</b> (linhas − 1) × (colunas − 1).</li><li><b>H₀:</b> as variáveis são <b>independentes</b>.</li></ul>
      <p><b>Exemplo:</b> linha com 40, coluna com 30 e total 100. Esperado: 40 × 30 ÷ 100 = <b>12</b>.</p>
      <p><b>Valor alto</b> indica que o observado ficou <b>longe</b> do esperado. Isso leva a rejeitar H₀.</p>` }
  ],
  bizus: ['A igualdade fica na nula.', 'Tipo I: condena inocente. Tipo II: solta culpado.', 'Um lado: 1,64. Dois lados: 1,96.', 'Valor-p pequeno: rejeite a nula.', 'Qui-quadrado: observado contra esperado.'],
  jogos: [
    { id: 'wy-j1', tipo: 'liga', t: 'Qual é o lado do teste?', op: ['Direita', 'Esquerda', 'Bilateral'], itens: [
      { q: 'H₁: média maior que 8', r: 0, e: 'O sinal aponta para valores altos.' }, { q: 'H₁: média menor que 8', r: 1, e: 'O sinal aponta para valores baixos.' }, { q: 'H₁: média diferente de 8', r: 2, e: 'Vale para os dois lados.' }] },
    { id: 'wy-j2', tipo: 'liga', t: 'Qual é o erro?', op: ['Tipo I', 'Tipo II'], itens: [
      { q: 'Rejeitar H₀ verdadeira', r: 0, e: 'Condena um inocente.' }, { q: 'Não rejeitar H₀ falsa', r: 1, e: 'Solta um culpado.' }] },
    { id: 'wy-j3', tipo: 'liga', t: 'Teste bilateral a 5%. Rejeita H₀?', op: ['Rejeita', 'Não rejeita'], itens: [
      { q: 'z = 2,5', r: 0, e: 'Passou de 1,96.' }, { q: 'z = 1,2', r: 1, e: 'Ficou entre −1,96 e 1,96.' }] },
    { id: 'wy-j4', tipo: 'liga', t: 'O nível é de 5%. O que fazer com H₀?', op: ['Rejeitar', 'Não rejeitar'], itens: [
      { q: 'Valor-p de 0,01', r: 0, e: 'É menor que 0,05.' }, { q: 'Valor-p de 0,20', r: 1, e: 'É maior que 0,05.' }] },
    { id: 'wy-j5', tipo: 'liga', t: 'Quantos graus de liberdade tem a tabela?', op: ['1', '2', '4'], itens: [
      { q: '2 linhas e 2 colunas', r: 0, e: '1 × 1.' }, { q: '3 linhas e 3 colunas', r: 2, e: '2 × 2.' }, { q: '2 linhas e 3 colunas', r: 1, e: '1 × 2.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['hip', 'As duas hipóteses'], ['err', 'Erros e poder do teste'], ['med', 'Teste da média'], ['pv', 'Valor-p'], ['qui', 'Qui-quadrado']],
  tec: [],
  cards: [
    { id: 'wy-c1', f: 'Hipótese nula × alternativa?', v: '• Nula: <b>presumida</b> verdadeira, com igualdade<br>• Alternativa: o que se quer <b>provar</b>' },
    { id: 'wy-c2', f: 'O que define o lado do teste?', v: 'O sinal de <b>H₁</b><br>• >: direita<br>• &lt;: esquerda<br>• ≠: bilateral' },
    { id: 'wy-c3', f: 'O que é o erro tipo I?', v: '<b>Rejeitar</b> H₀ <b>verdadeira</b>' },
    { id: 'wy-c4', f: 'O que é o erro tipo II?', v: '<b>Não rejeitar</b> H₀ <b>falsa</b>' },
    { id: 'wy-c5', f: 'O que é nível de significância?', v: 'A chance do <b>erro tipo I</b> (α)' },
    { id: 'wy-c6', f: 'O que é o poder do teste?', v: 'Chance de rejeitar H₀ <b>falsa</b><br><b>1 − β</b>' },
    { id: 'wy-c7', f: 'O que aumenta o poder do teste?', v: 'Amostra maior, α maior ou diferença maior' },
    { id: 'wy-c8', f: 'Teste da média com σ conhecido?', v: '(média − valor de H₀) ÷ <b>erro padrão</b>' },
    { id: 'wy-c9', f: 'Teste da média com σ desconhecido?', v: 'Use a <b>t</b>, com <b>n − 1</b> graus' },
    { id: 'wy-c10', f: 'Limites do z a 5%?', v: '• Um lado: <b>1,64</b><br>• Dois lados: <b>1,96</b>' },
    { id: 'wy-c11', f: 'Valor-p: quando rejeitar H₀?', v: 'Valor-p <b>menor</b> que α' },
    { id: 'wy-c12', f: 'O que é o valor-p?', v: 'Chance de resultado <b>tão extremo ou mais</b>, se H₀ for verdadeira' },
    { id: 'wy-c13', f: 'Qui-quadrado: graus de liberdade?', v: '(linhas − 1) <b>×</b> (colunas − 1)' },
    { id: 'wy-c14', f: 'Qui-quadrado: valor esperado?', v: 'linha × coluna <b>÷</b> total' },
    { id: 'wy-c15', f: 'Qui-quadrado: qual é a conta?', v: 'Some (observado − esperado)² <b>÷ esperado</b>' }
  ],
  questoes: [
    { id: 'wy-ce01', b: 'Cebraspe', tipo: 'CE', s: 'hip', d: 2, k: 'wy-c1', q: 'Em um teste de hipóteses, a hipótese nula é presumida verdadeira até que a amostra traga evidência suficiente contra ela.', gab: 'C', com: 'É como a <b>presunção de inocência</b>.' },
    { id: 'wy-ce02', b: 'Cebraspe', tipo: 'CE', s: 'hip', d: 2, k: 'wy-c2', pg: 'i', q: 'Se a hipótese alternativa afirma que a média é maior que 50, o teste é unilateral à esquerda.', gab: 'E', x: ['esquerda', 'direita'], com: '<b>O correto seria:</b> a região de rejeição fica do lado dos valores <b>altos</b>.' },
    { id: 'wy-ce03', b: 'Cebraspe', tipo: 'CE', s: 'err', d: 2, k: 'wy-c3', q: 'Rejeitar a hipótese nula quando ela é verdadeira é cometer o erro tipo I.', gab: 'C', com: 'É <b>condenar</b> um inocente.' },
    { id: 'wy-ce04', b: 'Cebraspe', tipo: 'CE', s: 'err', d: 3, k: 'wy-c6', pg: 'k', q: 'Se a probabilidade do erro tipo II é 0,15, o poder do teste é igual a 0,15.', gab: 'E', x: ['igual a 0,15', 'igual a 0,85'], com: '<b>O correto seria:</b> o poder é 1 − β, ou seja, <b>1 − 0,15</b>.' },
    { id: 'wy-ce05', b: 'Cebraspe', tipo: 'CE', s: 'med', d: 3, k: 'wy-c8', q: 'Uma amostra de 100 elementos tem média 52, e o desvio padrão da população é 10. Se a hipótese nula afirma que a média é 50, a estatística do teste é igual a 2.', gab: 'C', com: 'Erro padrão: 10 ÷ 10 = 1. Então, (52 − 50) ÷ 1 = <b>2</b>.' },
    { id: 'wy-ce06', b: 'Cebraspe', tipo: 'CE', s: 'med', d: 3, k: 'wy-c9', pg: 'c', q: 'Para testar a média de uma população normal com variância desconhecida, a partir de amostra pequena, usa-se a distribuição normal padrão.', gab: 'E', x: ['normal padrão', 't de Student'], com: '<b>O correto seria:</b> a normal padrão exige o desvio da <b>população</b>.' },
    { id: 'wy-ce07', b: 'Cebraspe', tipo: 'CE', s: 'pv', d: 2, k: 'wy-c11', q: 'Se o valor-p é 0,03, a hipótese nula é rejeitada ao nível de significância de 5%.', gab: 'C', com: '0,03 é <b>menor</b> que 0,05.' },
    { id: 'wy-ce08', b: 'Cebraspe', tipo: 'CE', s: 'pv', d: 3, k: 'wy-c12', pg: 'c', q: 'O valor-p é a probabilidade de a hipótese nula ser verdadeira.', gab: 'E', x: ['a hipótese nula ser verdadeira', 'se obter um resultado tão extremo quanto o observado, ou mais, se a hipótese nula for verdadeira'], com: '<b>O correto seria:</b> ele parte da <b>suposição</b> de que a nula é verdadeira; não mede a chance disso.' },
    { id: 'wy-ce09', b: 'Cebraspe', tipo: 'CE', s: 'qui', d: 3, k: 'wy-c13', q: 'No teste qui-quadrado de independência, uma tabela com 3 linhas e 4 colunas tem 6 graus de liberdade.', gab: 'C', com: '(3 − 1) × (4 − 1) = <b>6</b>.' },
    { id: 'wy-fgv01', b: 'FGV', tipo: 'ME', s: 'err', d: 3, k: 'wy-c3', pg: 'c-ccc', q: 'Um teste tem como hipótese nula que uma empresa está regular. O fiscal rejeita essa hipótese, mas a empresa estava, de fato, regular. Ocorreu:',
      alt: ['um erro tipo II;', 'um erro tipo I;', 'uma decisão correta;', 'um aumento do poder do teste;', 'um erro não amostral.'], gab: 1, com: 'A nula era <b>verdadeira</b> e foi rejeitada.', ex: ['Nele, a nula é falsa e não é rejeitada.', '', 'A empresa estava regular.', 'O poder trata de rejeitar nula falsa.', 'Ele vem de falha na execução da pesquisa.'] },
    { id: 'wy-fgv02', b: 'FGV', tipo: 'ME', s: 'med', d: 3, k: 'wy-c8', pg: 'k-kkk', q: 'A hipótese nula afirma que a média é 100. Uma amostra de 25 elementos teve média 106, e o desvio padrão da população é 15. A estatística z do teste é:',
      alt: ['0,4;', '2;', '3;', '6;', '10.'], gab: 1, com: 'Erro padrão: 15 ÷ 5 = 3. Então, 6 ÷ 3 = <b>2</b>.', ex: ['Dividiu por 15, sem usar a raiz de n.', '', 'É o erro padrão.', 'É só a diferença das médias.', 'Dividiu 15 por 25, sem a raiz.'] },
    { id: 'wy-fgv03', b: 'FGV', tipo: 'ME', s: 'pv', d: 3, k: 'wy-c11', pg: 'cccc-', q: 'Um teste teve valor-p igual a 0,03. Sobre a hipótese nula, a decisão correta é:',
      alt: ['rejeitar a 1% e a 5%;', 'não rejeitar a 1% nem a 5%;', 'rejeitar a 1% e não rejeitar a 5%;', 'não rejeitar em nenhum nível;', 'rejeitar a 5% e não rejeitar a 1%.'], gab: 4, com: '0,03 é menor que 0,05, mas é maior que 0,01.', ex: ['A 1%, o valor-p é maior que o nível.', 'A 5%, o valor-p é menor que o nível.', 'Está invertido.', 'A 5%, ela é rejeitada.', ''] },
    { id: 'wy-fgv04', b: 'FGV', tipo: 'ME', s: 'hip', d: 3, k: 'wy-c1', pg: 'cc-cc', q: 'Uma associação suspeita que pacotes vendidos como de 500 gramas têm, em média, peso menor. No teste, a hipótese alternativa deve afirmar que:',
      alt: ['a média dos pacotes é igual a 500;', 'a média dos pacotes é maior que 500;', 'a média dos pacotes é menor que 500;', 'a média da amostra é menor que 500;', 'a média dos pacotes é diferente de 500.'], gab: 2, com: 'Ela traz a <b>suspeita</b> e fala da população.', ex: ['Essa é a hipótese nula.', 'A suspeita é de peso menor.', '', 'A hipótese trata da população.', 'A suspeita tem um lado definido.'] },
    { id: 'wy-fgv05', b: 'FGV', tipo: 'ME', s: 'qui', d: 3, k: 'wy-c14', pg: 'k-kkk', q: 'Em uma tabela com 200 pessoas, uma linha tem total 80, e uma coluna tem total 50. No teste qui-quadrado de independência, o valor esperado da célula em que elas se cruzam é:',
      alt: ['12,5;', '20;', '30;', '32;', '130.'], gab: 1, com: '80 × 50 ÷ 200 = 4.000 ÷ 200 = <b>20</b>.', ex: ['Usou 50 × 50.', '', 'Subtraiu 50 de 80.', 'Usou 80 × 80.', 'Somou 80 e 50.'] },
    { id: 'wy-fgv06', b: 'FGV', tipo: 'ME', s: 'err', d: 3, k: 'wy-c7', pg: '-cccc', q: 'Um pesquisador aumentou o tamanho da amostra e manteve o nível de significância. Com isso, é esperado que:',
      alt: ['a chance do erro tipo II diminua;', 'o poder do teste diminua;', 'a chance do erro tipo I aumente;', 'a chance do erro tipo II aumente;', 'o teste deixe de ter erro.'], gab: 0, com: 'Mais dados facilitam <b>perceber</b> que a nula é falsa.', ex: ['', 'Ele tende a crescer.', 'Ela é o nível de significância, que foi mantido.', 'Ela tende a cair.', 'O risco de erro continua.'] },
    { id: 'wy-fgv07', b: 'FGV', tipo: 'ME', s: 'med', d: 3, k: 'wy-c10', pg: 'ccc-c', q: 'Um teste para a média teve z calculado igual a 1,80. Use os limites de 1,64 para um lado e 1,96 para os dois lados, ambos a 5%. A hipótese nula:',
      alt: ['é rejeitada nos dois testes;', 'não é rejeitada em nenhum dos testes;', 'é rejeitada só no teste bilateral;', 'é rejeitada no teste à direita, mas não no bilateral;', 'é rejeitada só no teste à esquerda.'], gab: 3, com: '1,80 passa de 1,64, mas não passa de 1,96.', ex: ['No bilateral, 1,80 não passa de 1,96.', 'À direita, 1,80 passa de 1,64.', 'Está invertido.', '', 'Nele, o z teria de ser menor que −1,64.'] },
    { id: 'wy-fcc01', b: 'FCC', tipo: 'ME', s: 'err', d: 2, k: 'wy-c5', pg: 'c-ccc', q: 'O nível de significância de um teste é a probabilidade de',
      alt: ['não rejeitar a hipótese nula falsa.', 'rejeitar a hipótese nula verdadeira.', 'rejeitar a hipótese nula falsa.', 'não rejeitar a hipótese nula verdadeira.', 'a hipótese nula ser verdadeira.'], gab: 1, com: 'É o risco do <b>erro tipo I</b>.', ex: ['É a chance do erro tipo II.', '', 'É o poder do teste.', 'É o nível de confiança.', 'O teste não calcula essa chance.'] },
    { id: 'wy-fcc02', b: 'FCC', tipo: 'ME', s: 'err', d: 2, k: 'wy-c4', pg: 'cccc-', q: 'Não rejeitar uma hipótese nula falsa caracteriza',
      alt: ['o erro tipo I.', 'o nível de significância.', 'o poder do teste.', 'uma decisão correta.', 'o erro tipo II.'], gab: 4, com: 'É <b>soltar</b> um culpado.', ex: ['Ele rejeita uma nula verdadeira.', 'Ele é a chance do erro tipo I.', 'Ele é a chance de acertar nesse caso.', 'A nula era falsa.', ''] },
    { id: 'wy-fcc03', b: 'FCC', tipo: 'ME', s: 'med', d: 3, k: 'wy-c9', pg: 'k-kkk', q: 'Uma amostra de 9 elementos de uma população normal tem média 53 e desvio padrão amostral 6. Se a hipótese nula afirma média 50, a estatística t é',
      alt: ['0,5.', '1,5.', '2,0.', '3,0.', '4,5.'], gab: 1, com: 'Erro padrão: 6 ÷ 3 = 2. Então, 3 ÷ 2 = <b>1,5</b>.', ex: ['Dividiu por 6, sem a raiz de n.', '', 'É o erro padrão.', 'É só a diferença das médias.', 'Dividiu 6 por 9, sem a raiz.'] },
    { id: 'wy-fcc04', b: 'FCC', tipo: 'ME', s: 'qui', d: 3, k: 'wy-c15', pg: 'kk-kk', q: 'Em 50 lançamentos de uma moeda, saíram 30 caras e 20 coroas. Para testar se ela é honesta, o valor do qui-quadrado é',
      alt: ['0.', '1.', '2.', '10.', '50.'], gab: 2, com: 'Esperado: 25 e 25. Então, 25 ÷ 25 + 25 ÷ 25 = <b>2</b>.', ex: ['Somou as diferenças sem elevar ao quadrado.', 'Usou só um dos resultados.', '', 'Somou as diferenças sem o sinal e parou.', 'Esqueceu de dividir pelo esperado.'] },
    { id: 'wy-fcc05', b: 'FCC', tipo: 'ME', s: 'pv', d: 2, k: 'wy-c11', pg: 'cc-cc', q: 'Pelo critério do valor-p, rejeita-se a hipótese nula quando ele é',
      alt: ['maior que 1.', 'igual a 1.', 'menor que o nível de significância.', 'maior que o nível de significância.', 'igual ao tamanho da amostra.'], gab: 2, com: 'Resultado <b>raro</b> sob a nula é evidência contra ela.', ex: ['Uma probabilidade não passa de 1.', 'Seria o caso mais favorável à nula.', '', 'Nesse caso, ela não é rejeitada.', 'Um não depende do outro dessa forma.'] },
    { id: 'wy-fcc06', b: 'FCC', tipo: 'ME', s: 'hip', d: 2, k: 'wy-c2', pg: '-cccc', q: 'Se a hipótese alternativa afirma que a média é diferente de 30, o teste é',
      alt: ['bilateral.', 'unilateral à esquerda.', 'de independência.', 'sem região de rejeição.', 'unilateral à direita.'], gab: 0, com: 'Há região de rejeição <b>nos dois lados</b>.', ex: ['', 'A alternativa diria menor que 30.', 'Ele compara duas variáveis em uma tabela.', 'Todo teste tem essa região.', 'A alternativa diria maior que 30.'] },
    { id: 'wy-fcc07', b: 'FCC', tipo: 'ME', s: 'err', d: 3, k: 'wy-c6', pg: 'ccc-c', q: 'O poder de um teste é a probabilidade de',
      alt: ['não rejeitar a hipótese nula verdadeira.', 'rejeitar a hipótese nula verdadeira.', 'não rejeitar a hipótese nula falsa.', 'rejeitar a hipótese nula falsa.', 'a hipótese alternativa ser falsa.'], gab: 3, com: 'É <b>acertar</b> quando a nula é falsa.', ex: ['É o nível de confiança.', 'É o erro tipo I.', 'É o erro tipo II.', '', 'O teste não calcula essa chance.'] },
    { id: 'wy-fcc08', b: 'FCC', tipo: 'ME', s: 'hip', d: 1, k: 'wy-c1', pg: 'c-ccc', q: 'A hipótese que o teste presume verdadeira no início é a',
      alt: ['alternativa.', 'nula.', 'crítica.', 'amostral.', 'bilateral.'], gab: 1, com: 'Ela é indicada por <b>H₀</b>.', ex: ['Ela é o que se quer provar.', '', 'O termo se usa para a região de rejeição.', 'A hipótese trata da população.', 'O termo indica o lado do teste.'] }
  ]
});
