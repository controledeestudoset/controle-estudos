/* Central de Estudos — Tecnologia da Informação › SQL. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'ti-sql', revisado: '2026-12-27',
  fontes: 'Comandos e cláusulas do SQL em resumo nosso, conferidos em material de estudo; tabelas, consultas e contas próprias',
  resumo: [
    { t: '🧱 Grupos de comandos', ini: 'SQL é a linguagem usada para conversar com o banco de dados: criar tabelas, gravar e consultar.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Grupo</th><th>Serve para</th><th>Comandos</th></tr></thead><tbody>
      <tr><td><b>DDL</b></td><td>A <b>estrutura</b></td><td>CREATE, ALTER, DROP, TRUNCATE</td></tr>
      <tr><td><b>DML</b></td><td>Os <b>dados</b></td><td>INSERT, UPDATE, DELETE</td></tr>
      <tr><td><b>DCL</b></td><td>As <b>permissões</b></td><td>GRANT, REVOKE</td></tr>
      <tr><td><b>TCL</b></td><td>As <b>transações</b></td><td>COMMIT, ROLLBACK</td></tr></tbody></table></div>
      <p><b>E o SELECT?</b> Muitas questões o põem na <b>DML</b>. Outras usam um grupo próprio, a <b>DQL</b>. Veja o que o enunciado adota.</p>
      <p><b>Três jeitos de apagar:</b></p>
      <ul><li><b>DELETE:</b> apaga <b>linhas</b>; aceita condição.</li><li><b>TRUNCATE:</b> apaga <b>todas as linhas</b>; a tabela continua.</li><li><b>DROP:</b> apaga a <b>própria tabela</b>.</li></ul>` },
    { t: '🔍 Consultar e filtrar', ini: 'a consulta diz três coisas: o que mostrar, de qual tabela e com qual filtro.', h: `
      <p><b>SELECT</b> colunas <b>FROM</b> tabela <b>WHERE</b> condição <b>ORDER BY</b> coluna.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Recurso</th><th>O que faz</th></tr></thead><tbody>
      <tr><td><b>DISTINCT</b></td><td>Tira linhas <b>repetidas</b> do resultado</td></tr>
      <tr><td><b>BETWEEN 5 AND 9</b></td><td>De 5 a 9, <b>com as pontas</b></td></tr>
      <tr><td><b>IN (2, 4)</b></td><td>Igual a 2 <b>ou</b> a 4</td></tr>
      <tr><td><b>LIKE</b></td><td>Compara com um <b>modelo de texto</b></td></tr>
      <tr><td><b>ORDER BY</b></td><td>Ordena; o padrão é <b>crescente</b> (ASC)</td></tr></tbody></table></div>
      <p><b>No LIKE:</b> <b>%</b> vale por <b>qualquer quantidade</b> de caracteres, até nenhum. <b>_</b> vale por <b>um só</b>.</p>
      <p><b>Cuidado:</b> UPDATE ou DELETE <b>sem WHERE</b> atinge <b>todas</b> as linhas.</p>` },
    { t: '🧮 Contar, somar e agrupar', ini: 'às vezes não interessa cada linha, e sim o total. Por exemplo, quanto cada cidade vendeu.', h: `
      <p><b>Funções:</b> COUNT (conta), SUM (soma), AVG (média), MIN (menor) e MAX (maior).</p>
      <ul><li><b>COUNT(*)</b> conta <b>todas as linhas</b>.</li><li><b>COUNT(coluna)</b> deixa de fora os valores <b>nulos</b>.</li><li>SUM e AVG também <b>ignoram</b> nulos.</li></ul>
      <p><b>GROUP BY:</b> forma os grupos. Sai <b>uma linha por grupo</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Filtro</th><th>Filtra</th><th>Quando</th></tr></thead><tbody>
      <tr><td><b>WHERE</b></td><td>Linhas</td><td><b>Antes</b> de agrupar</td></tr>
      <tr><td><b>HAVING</b></td><td>Grupos</td><td><b>Depois</b> de agrupar</td></tr></tbody></table></div>
      <p><b>Ordem de escrita:</b> SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.</p>` },
    { t: '🔗 Juntar tabelas', ini: 'os dados ficam em várias tabelas. A junção une as linhas que combinam, como cliente e pedido.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Junção</th><th>Traz</th></tr></thead><tbody>
      <tr><td><b>INNER JOIN</b></td><td>Só o que <b>combina</b> nas duas</td></tr>
      <tr><td><b>LEFT JOIN</b></td><td><b>Tudo da esquerda</b>, com ou sem par</td></tr>
      <tr><td><b>RIGHT JOIN</b></td><td><b>Tudo da direita</b>, com ou sem par</td></tr>
      <tr><td><b>FULL OUTER JOIN</b></td><td>Tudo <b>das duas</b></td></tr>
      <tr><td><b>CROSS JOIN</b></td><td><b>Todas as combinações</b></td></tr></tbody></table></div>
      <p><b>Sem par?</b> As colunas da outra tabela vêm com <b>NULL</b>.</p>
      <p><b>Qual é a esquerda?</b> A tabela escrita <b>antes</b> do JOIN.</p>
      <p><b>Exemplo:</b> 2 clientes. Ana tem 3 pedidos; Beto, nenhum. INNER traz <b>3</b> linhas. LEFT, a partir de clientes, traz <b>4</b>.</p>
      <p><b>CROSS:</b> 4 linhas × 5 linhas = <b>20</b>.</p>` },
    { t: '🛡️ Nulo, restrições e visões', ini: 'nulo quer dizer “sem valor informado”. Não é zero nem texto vazio.', h: `
      <p><b>Para achar nulos:</b> use <b>IS NULL</b>. Com <b>= NULL</b> não funciona, pois a comparação dá “desconhecido”.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Restrição</th><th>Garante</th></tr></thead><tbody>
      <tr><td><b>PRIMARY KEY</b></td><td>Valor único <b>e</b> não nulo</td></tr>
      <tr><td><b>FOREIGN KEY</b></td><td>Ligação com outra tabela</td></tr>
      <tr><td><b>UNIQUE</b></td><td>Valor sem repetição</td></tr>
      <tr><td><b>NOT NULL</b></td><td>Preenchimento obrigatório</td></tr>
      <tr><td><b>CHECK</b></td><td>Uma <b>condição</b>, como valor > 0</td></tr>
      <tr><td><b>DEFAULT</b></td><td>Valor <b>padrão</b>, se nada for informado</td></tr></tbody></table></div>
      <p><b>Visão (VIEW):</b> consulta <b>salva com nome</b>. Em regra, não guarda os dados: busca nas tabelas quando é usada.</p>` }
  ],
  bizus: ['DDL na estrutura; DML nos dados.', 'Sem WHERE, vai em todas.', 'WHERE filtra linha; HAVING filtra grupo.', 'LEFT guarda tudo da esquerda.', 'Nulo se procura com IS NULL.'],
  jogos: [
    { id: 'wo-j1', tipo: 'liga', t: 'De qual grupo é o comando?', op: ['DDL', 'DML', 'DCL'], itens: [
      { q: 'ALTER TABLE', r: 0, e: 'Muda a estrutura.' }, { q: 'UPDATE', r: 1, e: 'Muda os dados.' }, { q: 'GRANT', r: 2, e: 'Dá permissão.' }] },
    { id: 'wo-j2', tipo: 'liga', t: 'O filtro é BETWEEN 10 AND 20. Entra?', op: ['Entra', 'Não entra'], itens: [
      { q: 'Valor 20', r: 0, e: 'As pontas entram.' }, { q: 'Valor 21', r: 1, e: 'Passou da ponta.' }] },
    { id: 'wo-j3', tipo: 'liga', t: 'WHERE ou HAVING?', op: ['WHERE', 'HAVING'], itens: [
      { q: 'Só vendas do ano de 2026', r: 0, e: 'Filtra cada linha.' }, { q: 'Só cidades com soma acima de 1000', r: 1, e: 'Filtra o grupo já somado.' }] },
    { id: 'wo-j4', tipo: 'liga', t: 'Qual junção usar?', op: ['INNER JOIN', 'LEFT JOIN'], itens: [
      { q: 'Todos os clientes, mesmo sem pedido', r: 1, e: 'Mantém tudo da esquerda.' }, { q: 'Só clientes que têm pedido', r: 0, e: 'Traz só o que combina.' }] },
    { id: 'wo-j5', tipo: 'liga', t: 'Qual restrição usar?', op: ['CHECK', 'UNIQUE', 'DEFAULT'], itens: [
      { q: 'O preço deve ser maior que zero', r: 0, e: 'É uma condição.' }, { q: 'O e-mail não pode repetir', r: 1, e: 'Impede repetição.' }, { q: 'Sem informar, a situação será “ativo”', r: 2, e: 'É o valor padrão.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['gru', 'Grupos de comandos'], ['con', 'Consultar e filtrar'], ['agr', 'Contar, somar e agrupar'], ['jun', 'Juntar tabelas'], ['nul', 'Nulo, restrições e visões']],
  tec: [],
  cards: [
    { id: 'wo-c1', f: 'DDL × DML?', v: '• DDL: <b>estrutura</b><br>• DML: <b>dados</b>' },
    { id: 'wo-c2', f: 'Para que serve a DCL?', v: 'Dar e tirar <b>permissões</b><br>GRANT e REVOKE' },
    { id: 'wo-c3', f: 'DELETE, TRUNCATE e DROP?', v: '• DELETE: linhas, com condição<br>• TRUNCATE: todas as linhas<br>• DROP: a <b>tabela</b>' },
    { id: 'wo-c4', f: 'UPDATE sem WHERE?', v: 'Muda <b>todas</b> as linhas' },
    { id: 'wo-c5', f: 'BETWEEN inclui as pontas?', v: '<b>Sim</b>' },
    { id: 'wo-c6', f: 'No LIKE, % × _?', v: '• <b>%</b>: qualquer quantidade<br>• <b>_</b>: um caractere' },
    { id: 'wo-c7', f: 'O que faz o DISTINCT?', v: 'Tira linhas <b>repetidas</b>' },
    { id: 'wo-c8', f: 'COUNT(*) × COUNT(coluna)?', v: '• COUNT(*): todas as linhas<br>• COUNT(coluna): <b>sem os nulos</b>' },
    { id: 'wo-c9', f: 'WHERE × HAVING?', v: '• WHERE: <b>linhas</b><br>• HAVING: <b>grupos</b>' },
    { id: 'wo-c10', f: 'O que faz o GROUP BY?', v: '<b>Uma linha</b> por grupo' },
    { id: 'wo-c11', f: 'INNER × LEFT JOIN?', v: '• INNER: só o que combina<br>• LEFT: <b>tudo da esquerda</b>' },
    { id: 'wo-c12', f: 'CROSS JOIN: quantas linhas?', v: '<b>Multiplique</b> as linhas das tabelas' },
    { id: 'wo-c13', f: 'Como achar valores nulos?', v: '<b>IS NULL</b>' },
    { id: 'wo-c14', f: 'O que garante o CHECK?', v: 'Que o valor atende a uma <b>condição</b>' },
    { id: 'wo-c15', f: 'O que é uma VIEW?', v: 'Consulta <b>salva com nome</b>' },
    { id: 'wo-c16', f: 'COMMIT × ROLLBACK?', v: '• COMMIT: <b>confirma</b><br>• ROLLBACK: <b>desfaz</b>' },
    { id: 'wo-c17', f: 'UNIQUE × PRIMARY KEY?', v: 'As duas impedem repetição<br>A primária também <b>proíbe nulo</b>' },
    { id: 'wo-c18', f: 'ORDER BY sem mais nada?', v: 'Ordem <b>crescente</b>' }
  ],
  questoes: [
    { id: 'wo-ce01', b: 'Cebraspe', tipo: 'CE', s: 'gru', d: 2, k: 'wo-c1', q: 'Os comandos CREATE e ALTER pertencem à DDL, a linguagem de definição de dados.', gab: 'C', com: 'Eles mexem na <b>estrutura</b>, e não nas linhas gravadas.' },
    { id: 'wo-ce02', b: 'Cebraspe', tipo: 'CE', s: 'gru', d: 3, k: 'wo-c3', pg: 'c', q: 'O comando DROP TABLE apaga somente as linhas da tabela, que continua existindo.', gab: 'E', x: ['somente as linhas da tabela, que continua existindo', 'as linhas e a própria tabela'], com: '<b>O correto seria:</b> quem apaga todas as linhas e mantém a tabela é o <b>TRUNCATE</b>.' },
    { id: 'wo-ce03', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'wo-c4', pg: 'x', q: 'O comando UPDATE executado sem a cláusula WHERE altera apenas a primeira linha da tabela.', gab: 'E', x: ['apenas a primeira linha', 'todas as linhas'], com: '<b>O correto seria:</b> sem condição, <b>nenhuma linha</b> fica de fora.' },
    { id: 'wo-ce04', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 2, k: 'wo-c5', q: 'A condição BETWEEN 10 AND 20 inclui os valores 10 e 20.', gab: 'C', com: 'As duas <b>pontas</b> entram no resultado.' },
    { id: 'wo-ce05', b: 'Cebraspe', tipo: 'CE', s: 'agr', d: 3, k: 'wo-c9', pg: 'i', q: 'A cláusula HAVING filtra os dados antes do agrupamento.', gab: 'E', x: ['antes', 'depois'], com: '<b>O correto seria:</b> quem filtra antes do agrupamento é o <b>WHERE</b>.' },
    { id: 'wo-ce06', b: 'Cebraspe', tipo: 'CE', s: 'agr', d: 3, k: 'wo-c8', q: 'Se a coluna e-mail tiver valores nulos, COUNT(email) dará resultado menor do que COUNT(*).', gab: 'C', com: 'COUNT(email) <b>não conta</b> as linhas com e-mail nulo.' },
    { id: 'wo-ce07', b: 'Cebraspe', tipo: 'CE', s: 'jun', d: 3, k: 'wo-c11', q: 'Um LEFT JOIN de clientes com pedidos traz também os clientes que não fizeram pedido.', gab: 'C', com: 'Nesses clientes, as colunas do pedido vêm com <b>NULL</b>.' },
    { id: 'wo-ce08', b: 'Cebraspe', tipo: 'CE', s: 'nul', d: 3, k: 'wo-c13', pg: 'c', q: 'Para listar as linhas com telefone nulo, deve-se usar a condição telefone = NULL.', gab: 'E', x: ['telefone = NULL', 'telefone IS NULL'], com: '<b>O correto seria:</b> comparar algo com nulo, usando o sinal de igual, dá resultado <b>desconhecido</b>.' },
    { id: 'wo-ce09', b: 'Cebraspe', tipo: 'CE', s: 'nul', d: 2, k: 'wo-c15', q: 'Uma visão (VIEW) comum é uma consulta salva com nome, que busca os dados nas tabelas quando é usada.', gab: 'C', com: 'Por isso, ela mostra os dados <b>atuais</b> das tabelas.' },
    { id: 'wo-fgv01', b: 'FGV', tipo: 'ME', s: 'jun', d: 3, k: 'wo-c11', pg: 'kk-kk', q: 'A tabela Cliente tem 5 clientes. Três deles fizeram 2 pedidos cada um, e os outros dois não fizeram pedidos. Um LEFT JOIN de Cliente com Pedido, ligado pelo código do cliente, traz:',
      alt: ['5 linhas;', '6 linhas;', '8 linhas;', '10 linhas;', '30 linhas.'], gab: 2, com: '3 × 2 = 6 linhas com par, mais 2 sem par: <b>8</b>.', ex: ['Contou só os clientes.', 'Seria o resultado do INNER JOIN.', '', 'Contou 2 pedidos para cada um dos 5 clientes.', 'Multiplicou 5 clientes por 6 pedidos, como no CROSS JOIN.'] },
    { id: 'wo-fgv02', b: 'FGV', tipo: 'ME', s: 'agr', d: 3, k: 'wo-c9', pg: 'c-ccc', q: 'Uma tabela tem uma linha por venda, com cidade e valor. Um analista quer listar só as cidades cuja soma das vendas passou de 1000. A condição sobre a soma deve ficar na cláusula:',
      alt: ['WHERE;', 'HAVING;', 'GROUP BY;', 'ORDER BY;', 'FROM.'], gab: 1, com: 'O filtro é sobre o <b>grupo</b> já somado.', ex: ['Ela filtra linhas, antes do agrupamento.', '', 'Ela forma os grupos, mas não os filtra.', 'Ela só ordena.', 'Ela indica a tabela.'] },
    { id: 'wo-fgv03', b: 'FGV', tipo: 'ME', s: 'agr', d: 3, k: 'wo-c8', pg: 'kkkk-', q: 'Uma tabela tem 10 linhas. Na coluna nota, 3 linhas estão nulas, e as demais têm nota 6. O resultado de AVG(nota) é:',
      alt: ['4,2;', 'nulo;', '7;', '10;', '6.'], gab: 4, com: 'A média ignora os nulos: 42 ÷ 7 = <b>6</b>.', ex: ['Dividiu 42 por 10, contando os nulos.', 'Só daria nulo, se todas as notas fossem nulas.', 'É a quantidade de notas preenchidas.', 'É a quantidade de linhas.', ''] },
    { id: 'wo-fgv04', b: 'FGV', tipo: 'ME', s: 'con', d: 3, k: 'wo-c6', pg: 'cc-cc', q: 'Um servidor quer listar os códigos que começam com a letra A e têm exatamente três caracteres. Usando LIKE, o modelo correto é:',
      alt: ['A%;', '%A;', 'A__;', 'A_;', '_A_.'], gab: 2, com: 'Cada <b>_</b> vale por um caractere: A + dois.', ex: ['Aceita qualquer tamanho.', 'Procura os que terminam em A.', '', 'Só aceita dois caracteres.', 'Procura os que têm A no meio.'] },
    { id: 'wo-fgv05', b: 'FGV', tipo: 'ME', s: 'gru', d: 3, k: 'wo-c3', pg: '-cccc', q: 'Uma tabela de testes deve perder todas as linhas, mas sua estrutura precisa continuar pronta para receber novos dados. O comando da DDL que faz isso é:',
      alt: ['TRUNCATE TABLE;', 'DROP TABLE;', 'ALTER TABLE;', 'CREATE TABLE;', 'REVOKE.'], gab: 0, com: 'A tabela fica <b>vazia</b>, mas existe.', ex: ['', 'Apaga também a estrutura.', 'Muda a estrutura, sem apagar as linhas.', 'Cria uma tabela.', 'Tira uma permissão.'] },
    { id: 'wo-fgv06', b: 'FGV', tipo: 'ME', s: 'gru', d: 3, k: 'wo-c16', pg: 'ccc-c', q: 'Dentro de uma transação, um operador alterou valores errados e ainda não confirmou a operação. Para desfazer a alteração, ele deve usar:',
      alt: ['COMMIT;', 'GRANT;', 'DISTINCT;', 'ROLLBACK;', 'DROP.'], gab: 3, com: 'Ele volta ao estado <b>anterior</b> à transação.', ex: ['Confirma a alteração.', 'Dá uma permissão.', 'Tira repetidas do resultado de uma consulta.', '', 'Apaga um objeto do banco.'] },
    { id: 'wo-fgv07', b: 'FGV', tipo: 'ME', s: 'nul', d: 3, k: 'wo-c14', pg: 'c-ccc', q: 'Ao criar a tabela Produto, o analista quer que o próprio banco recuse preços menores ou iguais a zero. A restrição adequada é:',
      alt: ['DEFAULT;', 'CHECK;', 'FOREIGN KEY;', 'UNIQUE;', 'NOT NULL.'], gab: 1, com: 'Ela testa uma <b>condição</b> a cada gravação.', ex: ['Define um valor padrão.', '', 'Liga a outra tabela.', 'Impede valores repetidos.', 'Só obriga o preenchimento.'] },
    { id: 'wo-fcc01', b: 'FCC', tipo: 'ME', s: 'gru', d: 2, k: 'wo-c2', pg: 'cccc-', q: 'Para conceder a um usuário permissão de consultar uma tabela, usa-se o comando',
      alt: ['COMMIT.', 'SELECT.', 'INSERT.', 'ALTER.', 'GRANT.'], gab: 4, com: 'Para <b>retirar</b> a permissão, usa-se REVOKE.', ex: ['Confirma uma transação.', 'Consulta os dados.', 'Inclui linhas.', 'Muda a estrutura.', ''] },
    { id: 'wo-fcc02', b: 'FCC', tipo: 'ME', s: 'con', d: 2, k: 'wo-c7', pg: 'cc-cc', q: 'Para que o resultado de uma consulta não traga linhas repetidas, usa-se',
      alt: ['BETWEEN.', 'ORDER BY.', 'DISTINCT.', 'COUNT.', 'LIKE.'], gab: 2, com: 'Ele é escrito logo <b>depois do SELECT</b>.', ex: ['Filtra por intervalo.', 'Ordena o resultado.', '', 'Conta linhas ou valores.', 'Compara com um modelo de texto.'] },
    { id: 'wo-fcc03', b: 'FCC', tipo: 'ME', s: 'con', d: 1, k: 'wo-c18', pg: '-kkkk', q: 'Se nada mais for indicado, a cláusula ORDER BY apresenta os dados em ordem',
      alt: ['crescente.', 'aleatória.', 'de gravação.', 'de tamanho do texto.', 'decrescente.'], gab: 0, com: 'Para inverter, escreve-se <b>DESC</b>.', ex: ['', 'A cláusula existe para ordenar.', 'A cláusula usa os valores da coluna indicada.', 'A cláusula usa os valores da coluna indicada.', 'É preciso escrever DESC.'] },
    { id: 'wo-fcc04', b: 'FCC', tipo: 'ME', s: 'agr', d: 2, k: 'wo-c10', pg: 'ccc-c', q: 'A cláusula usada para formar grupos e obter um total por departamento é',
      alt: ['WHERE.', 'ORDER BY.', 'HAVING.', 'GROUP BY.', 'DISTINCT.'], gab: 3, com: 'Sai <b>uma linha</b> por departamento.', ex: ['Filtra linhas.', 'Ordena o resultado.', 'Filtra grupos já formados.', '', 'Tira linhas repetidas.'] },
    { id: 'wo-fcc05', b: 'FCC', tipo: 'ME', s: 'jun', d: 2, k: 'wo-c11', pg: 'c-ccc', q: 'A junção que traz somente as linhas com correspondência nas duas tabelas é',
      alt: ['LEFT JOIN.', 'INNER JOIN.', 'FULL OUTER JOIN.', 'RIGHT JOIN.', 'CROSS JOIN.'], gab: 1, com: 'Quem não tem par <b>fica de fora</b>.', ex: ['Traz também as da esquerda sem par.', '', 'Traz também as sem par das duas.', 'Traz também as da direita sem par.', 'Traz todas as combinações.'] },
    { id: 'wo-fcc06', b: 'FCC', tipo: 'ME', s: 'jun', d: 3, k: 'wo-c12', pg: 'kkk-k', q: 'Uma tabela tem 6 linhas, e outra tem 7. O CROSS JOIN entre elas resulta em',
      alt: ['6 linhas.', '7 linhas.', '13 linhas.', '42 linhas.', '49 linhas.'], gab: 3, com: '6 × 7 = <b>42</b> combinações.', ex: ['É só a primeira tabela.', 'É só a segunda tabela.', 'Somou, em vez de multiplicar.', '', 'Multiplicou 7 por 7.'] },
    { id: 'wo-fcc07', b: 'FCC', tipo: 'ME', s: 'nul', d: 3, k: 'wo-c17', pg: 'cccc-', q: 'Diferentemente da restrição UNIQUE, a PRIMARY KEY',
      alt: ['permite valores repetidos.', 'ordena o resultado das consultas.', 'só pode ser usada em coluna de texto.', 'apaga as linhas repetidas.', 'também impede valores nulos.'], gab: 4, com: 'Na tabela, só há <b>uma</b> chave primária.', ex: ['As duas impedem a repetição.', 'Quem ordena é o ORDER BY.', 'Não há essa limitação.', 'Ela recusa a gravação repetida.', ''] },
    { id: 'wo-fcc08', b: 'FCC', tipo: 'ME', s: 'gru', d: 2, k: 'wo-c1', pg: 'cc-cc', q: 'É comando da DML, a linguagem de manipulação de dados,',
      alt: ['DROP.', 'CREATE.', 'INSERT.', 'GRANT.', 'ALTER.'], gab: 2, com: 'Ele inclui <b>linhas</b> na tabela.', ex: ['É da DDL.', 'É da DDL.', '', 'É da DCL.', 'É da DDL.'] }
  ]
});
