/* Central de Estudos — Tecnologia da Informação › Python e R. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'ti-python', revisado: '2026-12-27',
  fontes: 'Sintaxe e bibliotecas de Python e de R em resumo nosso, conferidas em material de estudo; códigos e contas próprios',
  resumo: [
    { t: '🐍 Python: o básico', ini: 'Python é uma linguagem para dar ordens ao computador, com escrita próxima da língua comum.', h: `
      <ul><li><b>Recuo (indentação):</b> é <b>obrigatório</b> e marca o que está dentro de cada bloco.</li><li><b>Tipagem dinâmica:</b> não se declara o tipo; ele vem do <b>valor</b>.</li><li><b>Tipagem forte:</b> somar texto com número, como <b>"2" + 3</b>, dá <b>erro</b>.</li><li><b>#</b> inicia comentário.</li><li><b>=</b> guarda um valor; <b>==</b> compara.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Operador</th><th>Faz</th><th>Exemplo</th></tr></thead><tbody>
      <tr><td><b>/</b></td><td>Divisão</td><td>9 / 2 = 4.5</td></tr>
      <tr><td><b>//</b></td><td>Divisão <b>arredondada para baixo</b></td><td>9 // 2 = 4</td></tr>
      <tr><td><b>%</b></td><td><b>Resto</b></td><td>9 % 2 = 1</td></tr>
      <tr><td><b>**</b></td><td><b>Potência</b></td><td>3 ** 2 = 9</td></tr></tbody></table></div>` },
    { t: '🧺 Coleções', ini: 'para guardar vários valores juntos, há quatro tipos principais de coleção.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Coleção</th><th>Escreve-se</th><th>Dá para mudar?</th></tr></thead><tbody>
      <tr><td><b>Lista</b></td><td>[1, 2, 2]</td><td><b>Sim</b></td></tr>
      <tr><td><b>Tupla</b></td><td>(1, 2, 2)</td><td><b>Não</b></td></tr>
      <tr><td><b>Conjunto</b> (set)</td><td>{1, 2}</td><td>Sim, e <b>não repete</b> valores</td></tr>
      <tr><td><b>Dicionário</b></td><td>{"uf": "SP"}</td><td>Sim; guarda <b>chave e valor</b></td></tr></tbody></table></div>
      <p><b>Funções e métodos úteis:</b></p>
      <ul><li><b>len(x)</b> dá a <b>quantidade</b> de itens.</li><li><b>x.append(5)</b> põe o 5 no <b>fim</b> da lista.</li></ul>` },
    { t: '🔢 Posições, laços e funções', ini: 'em Python, a contagem das posições começa no zero, e não no um.', h: `
      <p><b>Seja x = [10, 20, 30, 40]:</b></p>
      <ul><li><b>x[0]</b> é 10, o <b>primeiro</b>.</li><li><b>x[-1]</b> é 40, o <b>último</b>.</li><li><b>x[1:3]</b> é [20, 30]. O <b>fim não entra</b>.</li></ul>
      <p><b>range(4)</b> gera 0, 1, 2, 3. O <b>4 não entra</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Palavra</th><th>Serve para</th></tr></thead><tbody>
      <tr><td><b>if / elif / else</b></td><td>Escolher um caminho</td></tr>
      <tr><td><b>for</b></td><td>Repetir para <b>cada item</b></td></tr>
      <tr><td><b>while</b></td><td>Repetir <b>enquanto</b> a condição valer</td></tr>
      <tr><td><b>break</b></td><td><b>Sair</b> do laço</td></tr>
      <tr><td><b>continue</b></td><td><b>Pular</b> para a próxima volta</td></tr>
      <tr><td><b>def</b></td><td>Criar uma <b>função</b></td></tr></tbody></table></div>` },
    { t: '📚 Bibliotecas do Python', ini: 'biblioteca é um conjunto de ferramentas prontas. Basta importar e usar.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Biblioteca</th><th>Para quê</th></tr></thead><tbody>
      <tr><td><b>pandas</b></td><td>Tabelas de dados (<b>DataFrame</b>)</td></tr>
      <tr><td><b>NumPy</b></td><td><b>Vetores e matrizes</b> de números</td></tr>
      <tr><td><b>Matplotlib</b></td><td><b>Gráficos</b></td></tr>
      <tr><td><b>scikit-learn</b></td><td><b>Aprendizado de máquina</b></td></tr>
      <tr><td><b>TensorFlow</b></td><td><b>Redes neurais</b></td></tr></tbody></table></div>
      <p><b>No pandas:</b></p>
      <ul><li><b>read_csv()</b> <b>lê</b> um arquivo CSV; <b>to_csv()</b> <b>grava</b>.</li><li><b>head()</b> mostra as <b>primeiras</b> linhas; o padrão são 5.</li><li><b>groupby()</b> <b>agrupa</b>.</li></ul>
      <p><b>DataFrame</b> tem linhas e colunas. <b>Series</b> é <b>uma só</b> coluna.</p>` },
    { t: '📈 Linguagem R', ini: 'R foi criada para estatística e gráficos. Algumas regras são o oposto das do Python.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Python</th><th>R</th></tr></thead><tbody>
      <tr><td><b>Primeira posição</b></td><td>0</td><td><b>1</b></td></tr>
      <tr><td><b>Guardar valor</b></td><td>x = 5</td><td>x <b>&lt;-</b> 5</td></tr>
      <tr><td><b>Bloco</b></td><td>Recuo</td><td><b>Chaves</b> { }</td></tr></tbody></table></div>
      <ul><li><b>c(4, 7, 9)</b> cria um <b>vetor</b>, com valores do <b>mesmo tipo</b>.</li><li><b>data.frame</b> é a tabela; cada coluna pode ter um tipo.</li><li><b>NA</b> indica valor <b>ausente</b>.</li><li><b>mean(x, na.rm = TRUE)</b> calcula a média <b>sem os ausentes</b>. Sem isso, o resultado é NA.</li></ul>
      <p><b>Pacotes:</b> <b>ggplot2</b> faz gráficos; <b>dplyr</b> trata dados.</p>` }
  ],
  bizus: ['O recuo faz parte do código.', 'Tupla é trancada; lista é livre.', 'Começa no zero, e o fim não entra.', 'pandas para tabela; Matplotlib para gráfico.', 'No R, o primeiro é o 1.'],
  jogos: [
    { id: 'wf-j1', tipo: 'liga', t: 'Quanto dá em Python?', op: ['3', '1', '9'], itens: [
      { q: '10 // 3', r: 0, e: 'É a divisão arredondada para baixo.' }, { q: '10 % 3', r: 1, e: 'É o resto.' }, { q: '3 ** 2', r: 2, e: 'É a potência.' }] },
    { id: 'wf-j2', tipo: 'liga', t: 'Qual coleção usar?', op: ['Tupla', 'Conjunto', 'Dicionário'], itens: [
      { q: 'Valores que não podem mudar', r: 0, e: 'Tupla é imutável.' }, { q: 'Tirar os repetidos', r: 1, e: 'Conjunto não repete.' }, { q: 'Achar o nome pelo CPF', r: 2, e: 'O CPF é a chave.' }] },
    { id: 'wf-j3', tipo: 'liga', t: 'x = [7, 8, 9]. Quanto vale?', op: ['7', '8', '9'], itens: [
      { q: 'x[0]', r: 0, e: 'O zero é o primeiro.' }, { q: 'x[1]', r: 1, e: 'O um é o segundo.' }, { q: 'x[-1]', r: 2, e: 'O menos um é o último.' }] },
    { id: 'wf-j4', tipo: 'liga', t: 'Qual biblioteca?', op: ['pandas', 'Matplotlib', 'scikit-learn'], itens: [
      { q: 'Fazer um gráfico de linhas', r: 1, e: 'Ela desenha gráficos.' }, { q: 'Ler uma tabela de arquivo CSV', r: 0, e: 'Usa read_csv().' }, { q: 'Treinar um classificador', r: 2, e: 'É de aprendizado de máquina.' }] },
    { id: 'wf-j5', tipo: 'liga', t: 'É do Python ou do R?', op: ['Python', 'R'], itens: [
      { q: 'A primeira posição é a 1', r: 1, e: 'No Python, é a 0.' }, { q: 'O bloco é marcado pelo recuo', r: 0, e: 'No R, usam-se chaves.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['bas', 'Python: o básico'], ['col', 'Coleções'], ['pos', 'Posições, laços e funções'], ['bib', 'Bibliotecas do Python'], ['r', 'Linguagem R']],
  tec: [],
  cards: [
    { id: 'wf-c1', f: 'O que marca o bloco em Python?', v: 'O <b>recuo</b> (indentação)' },
    { id: 'wf-c2', f: 'Como é a tipagem do Python?', v: '<b>Dinâmica</b> e <b>forte</b>' },
    { id: 'wf-c3', f: 'O que fazem //, % e **?', v: '• //: divisão para baixo<br>• %: <b>resto</b><br>• **: <b>potência</b>' },
    { id: 'wf-c4', f: 'Lista × tupla?', v: '• Lista: dá para mudar<br>• Tupla: <b>não muda</b>' },
    { id: 'wf-c5', f: 'O que é dicionário?', v: 'Pares de <b>chave e valor</b>' },
    { id: 'wf-c6', f: 'O que o conjunto (set) não aceita?', v: 'Valores <b>repetidos</b>' },
    { id: 'wf-c7', f: 'Qual é a primeira posição em Python?', v: 'A <b>zero</b>' },
    { id: 'wf-c8', f: 'x[1:3] pega quais posições?', v: 'A 1 e a 2<br>O <b>fim não entra</b>' },
    { id: 'wf-c9', f: 'range(4) gera o quê?', v: '0, 1, 2, <b>3</b>' },
    { id: 'wf-c10', f: 'break × continue?', v: '• break: <b>sai</b> do laço<br>• continue: <b>pula</b> a volta' },
    { id: 'wf-c11', f: 'Para que serve o pandas?', v: '<b>Tabelas</b> de dados (DataFrame)' },
    { id: 'wf-c12', f: 'NumPy, Matplotlib e scikit-learn?', v: '• NumPy: vetores e matrizes<br>• Matplotlib: gráficos<br>• scikit-learn: aprendizado' },
    { id: 'wf-c13', f: 'O que faz o read_csv()?', v: '<b>Lê</b> o CSV e cria um DataFrame' },
    { id: 'wf-c14', f: 'Qual é a primeira posição no R?', v: 'A <b>um</b>' },
    { id: 'wf-c15', f: 'O que faz c() no R?', v: 'Cria um <b>vetor</b>' },
    { id: 'wf-c16', f: 'O que é NA no R?', v: 'Valor <b>ausente</b>' },
    { id: 'wf-c17', f: 'Para que serve o ggplot2?', v: 'Fazer <b>gráficos</b> no R' }
  ],
  questoes: [
    { id: 'wf-ce01', b: 'Cebraspe', tipo: 'CE', s: 'bas', d: 2, k: 'wf-c1', q: 'Em Python, o recuo das linhas é obrigatório para indicar os comandos que pertencem a um bloco.', gab: 'C', com: 'Recuo errado gera <b>erro</b> ou muda o sentido do código.' },
    { id: 'wf-ce02', b: 'Cebraspe', tipo: 'CE', s: 'bas', d: 3, k: 'wf-c2', pg: 'x', q: 'Em Python, é obrigatório declarar o tipo da variável antes de usá-la.', gab: 'E', x: ['obrigatório', 'desnecessário'], com: '<b>O correto seria:</b> a tipagem é <b>dinâmica</b>: o tipo vem do valor guardado.' },
    { id: 'wf-ce03', b: 'Cebraspe', tipo: 'CE', s: 'col', d: 2, k: 'wf-c4', pg: 'i', q: 'Em Python, a tupla é uma coleção mutável.', gab: 'E', x: ['mutável', 'imutável'], com: '<b>O correto seria:</b> a coleção que aceita mudança é a <b>lista</b>.' },
    { id: 'wf-ce04', b: 'Cebraspe', tipo: 'CE', s: 'col', d: 3, k: 'wf-c6', q: 'Em Python, converter a lista [3, 3, 5] em conjunto (set) resulta em uma coleção com dois elementos.', gab: 'C', com: 'O conjunto guarda o 3 <b>uma só vez</b>.' },
    { id: 'wf-ce05', b: 'Cebraspe', tipo: 'CE', s: 'pos', d: 3, k: 'wf-c9', pg: 'k', q: 'Em Python, range(5) gera os números de 1 a 5.', gab: 'E', x: ['1 a 5', '0 a 4'], com: '<b>O correto seria:</b> a contagem começa no zero, e o número final <b>não entra</b>.' },
    { id: 'wf-ce06', b: 'Cebraspe', tipo: 'CE', s: 'pos', d: 2, k: 'wf-c10', q: 'Em Python, o comando break encerra o laço em que está.', gab: 'C', com: 'Já o continue só <b>pula</b> para a próxima volta.' },
    { id: 'wf-ce07', b: 'Cebraspe', tipo: 'CE', s: 'bib', d: 2, k: 'wf-c11', q: 'A biblioteca pandas trabalha com o DataFrame, estrutura organizada em linhas e colunas.', gab: 'C', com: 'Ela lembra uma <b>planilha</b>.' },
    { id: 'wf-ce08', b: 'Cebraspe', tipo: 'CE', s: 'r', d: 3, k: 'wf-c14', pg: 'c', q: 'Na linguagem R, o primeiro elemento de um vetor ocupa a posição zero.', gab: 'E', x: ['zero', 'um'], com: '<b>O correto seria:</b> a contagem a partir do zero é do <b>Python</b>.' },
    { id: 'wf-ce09', b: 'Cebraspe', tipo: 'CE', s: 'r', d: 3, k: 'wf-c16', q: 'Na linguagem R, a função mean aplicada a um vetor com valor NA resulta em NA, salvo se for pedido que os ausentes sejam ignorados.', gab: 'C', com: 'O pedido é feito com <b>na.rm = TRUE</b>.' },
    { id: 'wf-fgv01', b: 'FGV', tipo: 'ME', s: 'pos', d: 3, k: 'wf-c8', pg: '-cccc', q: 'Em Python, x = [5, 10, 15, 20, 25]. A expressão x[1:4] resulta em:',
      alt: ['[10, 15, 20];', '[5, 10, 15, 20];', '[10, 15];', '[5, 10, 15];', '[10, 15, 20, 25].'], gab: 0, com: 'Entram as posições <b>1, 2 e 3</b>.', ex: ['', 'São as posições de 0 a 3.', 'Faltou a posição 3.', 'São as posições 0, 1 e 2.', 'Incluiu a posição 4, que não entra.'] },
    { id: 'wf-fgv02', b: 'FGV', tipo: 'ME', s: 'bas', d: 3, k: 'wf-c3', pg: 'k-kkk', q: 'Em Python, o resultado da expressão 17 // 5 + 17 % 5 é:',
      alt: ['3;', '5;', '6;', '5.4;', '6.8.'], gab: 1, com: '17 // 5 = 3 e 17 % 5 = 2. Soma: <b>5</b>.', ex: ['É só o valor de 17 // 5.', '', 'Multiplicou 3 por 2.', 'Somou 3.4 e 2, usando a divisão comum.', 'Somou 3.4 duas vezes.'] },
    { id: 'wf-fgv03', b: 'FGV', tipo: 'ME', s: 'pos', d: 3, k: 'wf-c9', pg: 'kk-kk', q: 'Em Python, a variável total começa em 0. O laço for i in range(1, 5) soma i a total em cada volta. Ao final, total vale:',
      alt: ['4;', '6;', '10;', '15;', '20.'], gab: 2, com: 'Entram 1, 2, 3 e 4: soma <b>10</b>.', ex: ['É o número de voltas.', 'Parou no 3.', '', 'Incluiu o 5, que não entra.', 'Multiplicou 4 por 5.'] },
    { id: 'wf-fgv04', b: 'FGV', tipo: 'ME', s: 'col', d: 3, k: 'wf-c5', pg: 'ccc-c', q: 'Um programa em Python precisa guardar o nome de cada contribuinte e achá-lo rapidamente pelo CPF. A estrutura mais adequada é:',
      alt: ['a string;', 'o conjunto;', 'a tupla;', 'o dicionário;', 'o número inteiro.'], gab: 3, com: 'O CPF é a <b>chave</b>, e o nome é o valor.', ex: ['Ela guarda um texto.', 'Ele não liga um valor a outro.', 'Ela não busca por chave.', '', 'Ele guarda um só valor.'] },
    { id: 'wf-fgv05', b: 'FGV', tipo: 'ME', s: 'bib', d: 3, k: 'wf-c13', pg: 'c-ccc', q: 'Uma analista recebeu a base de arrecadação em um arquivo CSV e quer carregá-la em um DataFrame do pandas. A função usada para isso é:',
      alt: ['to_csv()', 'read_csv()', 'groupby()', 'append()', 'head()'], gab: 1, com: 'Ela <b>lê</b> o arquivo e monta a tabela.', ex: ['Ela grava o CSV.', '', 'Ela agrupa os dados.', 'Ela acrescenta item a uma lista.', 'Ela mostra as primeiras linhas.'] },
    { id: 'wf-fgv06', b: 'FGV', tipo: 'ME', s: 'bib', d: 3, k: 'wf-c12', pg: 'cccc-', q: 'Um projeto em Python precisa treinar um modelo que classifique empresas por risco. A biblioteca voltada a essa tarefa é:',
      alt: ['a Matplotlib;', 'a ggplot2;', 'a math;', 'a dplyr;', 'a scikit-learn.'], gab: 4, com: 'Ela reúne algoritmos de <b>aprendizado de máquina</b>.', ex: ['Ela faz gráficos.', 'Ela é do R e faz gráficos.', 'Ela oferece funções matemáticas.', 'Ela é do R e trata dados.', ''] },
    { id: 'wf-fgv07', b: 'FGV', tipo: 'ME', s: 'r', d: 3, k: 'wf-c15', pg: 'cc-cc', q: 'Em R, o vetor v foi criado com c(8, 6, 4, 2). O valor de v[2] é:',
      alt: ['2;', '4;', '6;', '8;', '14.'], gab: 2, com: 'No R, a contagem começa no <b>um</b>.', ex: ['Leu o próprio número da posição, e não o conteúdo.', 'Contou a partir do zero, como no Python.', '', 'É o valor de v[1].', 'Somou os dois primeiros.'] },
    { id: 'wf-fcc01', b: 'FCC', tipo: 'ME', s: 'bas', d: 2, k: 'wf-c3', pg: 'cc-cc', q: 'Em Python, o operador usado para potência é',
      alt: ['//.', '%.', '**.', '==.', '+.'], gab: 2, com: 'Exemplo: 2 ** 3 = <b>8</b>.', ex: ['Faz a divisão arredondada para baixo.', 'Dá o resto.', '', 'Compara valores.', 'Soma.'] },
    { id: 'wf-fcc02', b: 'FCC', tipo: 'ME', s: 'pos', d: 2, k: 'wf-c7', pg: '-cccc', q: 'Em Python, o primeiro elemento da lista x é obtido com',
      alt: ['x[0].', 'x[1].', 'x[-1].', 'x(0)', 'x[2].'], gab: 0, com: 'O <b>zero</b> é a primeira posição.', ex: ['', 'É o segundo elemento.', 'É o último elemento.', 'Lista não usa parênteses para a posição.', 'É o terceiro elemento.'] },
    { id: 'wf-fcc03', b: 'FCC', tipo: 'ME', s: 'col', d: 2, k: 'wf-c4', pg: 'ccc-c', q: 'Em Python, a coleção que não pode ser alterada depois de criada é',
      alt: ['a lista.', 'o dicionário.', 'o conjunto (set)', 'a tupla.', 'o DataFrame.'], gab: 3, com: 'Ela costuma ser escrita entre <b>parênteses</b>.', ex: ['Ela aceita mudança.', 'Ele aceita mudança.', 'Ele aceita inclusão e retirada.', '', 'Ele aceita mudança.'] },
    { id: 'wf-fcc04', b: 'FCC', tipo: 'ME', s: 'bib', d: 2, k: 'wf-c12', pg: 'c-ccc', q: 'A biblioteca do Python usada principalmente para fazer gráficos é a',
      alt: ['NumPy.', 'Matplotlib.', 'pandas.', 'scikit-learn.', 'TensorFlow.'], gab: 1, com: 'Ela faz gráficos de <b>linhas</b>, barras e pontos.', ex: ['Ela trata vetores e matrizes.', '', 'Seu foco são as tabelas de dados.', 'Ela é de aprendizado de máquina.', 'Ela é de redes neurais.'] },
    { id: 'wf-fcc05', b: 'FCC', tipo: 'ME', s: 'r', d: 2, k: 'wf-c17', pg: 'cccc-', q: 'O pacote da linguagem R usado para fazer gráficos é o',
      alt: ['pandas.', 'NumPy.', 'dplyr.', 'scikit-learn.', 'ggplot2.'], gab: 4, com: 'Ele monta o gráfico em <b>camadas</b>.', ex: ['Ele é do Python e trata tabelas.', 'Ele é do Python e trata vetores.', 'Ele é do R, mas trata dados.', 'Ele é do Python e treina modelos.', ''] },
    { id: 'wf-fcc06', b: 'FCC', tipo: 'ME', s: 'pos', d: 1, k: 'wf-c10', pg: 'cc-cc', q: 'Em Python, a palavra que encerra o laço imediatamente é',
      alt: ['continue.', 'def.', 'break.', 'if.', 'import.'], gab: 2, com: 'O programa segue <b>depois</b> do laço.', ex: ['Pula para a próxima volta.', 'Cria uma função.', '', 'Testa uma condição.', 'Traz uma biblioteca.'] },
    { id: 'wf-fcc07', b: 'FCC', tipo: 'ME', s: 'bas', d: 3, k: 'wf-c2', pg: '-cccc', q: 'Em Python, a expressão "5" + 2 resulta em',
      alt: ['erro.', '7.', '52.', '5.', '10.'], gab: 0, com: 'A tipagem é <b>forte</b>: texto e número não se somam.', ex: ['', 'O texto não vira número sozinho.', 'O número não vira texto sozinho.', 'O 2 não é ignorado.', 'O sinal não é de multiplicação.'] },
    { id: 'wf-fcc08', b: 'FCC', tipo: 'ME', s: 'r', d: 3, k: 'wf-c16', pg: 'ccc-c', q: 'Na linguagem R, o valor ausente é representado por',
      alt: ['c()', '0.', 'TRUE.', 'NA.', 'break.'], gab: 3, com: 'Vem de “not <b>available</b>”, não disponível.', ex: ['Cria um vetor.', 'O zero é um valor.', 'Indica verdadeiro.', '', 'Encerra um laço.'] }
  ]
});
