/* Central de Estudos — Tecnologia da Informação › Mineração de dados e Big Data. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'ti-mineracao', revisado: '2026-12-27',
  fontes: 'Conceitos de mineração de dados, CRISP-DM, Big Data e NoSQL em resumo nosso, conferidos em material de estudo; situações e contas próprias',
  resumo: [
    { t: '⛏️ O que é minerar dados', ini: 'é procurar, em muitos dados, padrões que ninguém tinha visto. Por exemplo, notas fiscais com comportamento estranho.', h: `
      <p><b>Mineração de dados:</b> descobrir <b>padrões úteis</b> em grande volume de dados.</p>
      <p><b>CRISP-DM: as seis fases</b></p>
      <ol><li>Entender o <b>negócio</b>.</li><li>Entender os <b>dados</b>.</li><li><b>Preparar</b> os dados.</li><li><b>Modelar</b>.</li><li><b>Avaliar</b>.</li><li><b>Implantar</b>.</li></ol>
      <ul><li>É um ciclo: dá para <b>voltar</b> a uma fase anterior.</li><li>A <b>preparação</b> costuma ser a que mais toma tempo.</li><li>A <b>avaliação</b> confere se o modelo atende ao <b>objetivo do negócio</b>.</li></ul>` },
    { t: '🎯 Tarefas de mineração', ini: 'cada pergunta pede um tipo de tarefa. Prever um valor é diferente de formar grupos.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tarefa</th><th>Responde</th><th>Exemplo</th></tr></thead><tbody>
      <tr><td><b>Classificação</b></td><td>Em qual <b>classe</b> entra?</td><td>Fraude ou não</td></tr>
      <tr><td><b>Regressão</b></td><td>Qual será o <b>número</b>?</td><td>Valor da venda</td></tr>
      <tr><td><b>Agrupamento</b></td><td>Quem se <b>parece</b>?</td><td>Grupos de clientes</td></tr>
      <tr><td><b>Associação</b></td><td>O que ocorre <b>junto</b>?</td><td>Pão e manteiga</td></tr></tbody></table></div>
      <ul><li><b>Supervisionadas:</b> aprendem com exemplos que já têm a <b>resposta</b>. São a classificação e a regressão.</li><li><b>Não supervisionadas:</b> <b>sem</b> resposta pronta. São o agrupamento e a associação.</li></ul>
      <p><b>Detecção de anomalias:</b> acha o que <b>foge do padrão</b> (outlier).</p>` },
    { t: '🧪 Algoritmos e medidas', ini: 'algoritmo é a receita que o computador segue. Cada tarefa tem as suas.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Algoritmo</th><th>Tarefa</th></tr></thead><tbody>
      <tr><td><b>Árvore de decisão</b></td><td>Classificação e regressão</td></tr>
      <tr><td><b>K-means</b></td><td>Agrupamento, em <b>k</b> grupos definidos antes</td></tr>
      <tr><td><b>Apriori</b></td><td>Associação</td></tr></tbody></table></div>
      <p><b>Regra “quem leva A leva B”:</b></p>
      <ul><li><b>Suporte:</b> compras com A <b>e</b> B ÷ <b>total</b> de compras.</li><li><b>Confiança:</b> compras com A <b>e</b> B ÷ compras <b>com A</b>.</li></ul>
      <p><b>Exemplo:</b> 100 compras; 20 com café; 15 com café e açúcar. Café → açúcar: suporte de 15 ÷ 100 = <b>15%</b>; confiança de 15 ÷ 20 = <b>75%</b>.</p>` },
    { t: '🌊 Big Data', ini: 'são dados em tamanho, rapidez e variedade que as ferramentas comuns não dão conta de tratar.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>V</th><th>Ideia</th></tr></thead><tbody>
      <tr><td><b>Volume</b></td><td>Quantidade</td></tr>
      <tr><td><b>Velocidade</b></td><td>Rapidez com que são gerados e tratados</td></tr>
      <tr><td><b>Variedade</b></td><td>Formatos diferentes</td></tr>
      <tr><td><b>Veracidade</b></td><td>Confiança no dado</td></tr>
      <tr><td><b>Valor</b></td><td>Utilidade para quem usa</td></tr></tbody></table></div>
      <ul><li><b>Estruturado:</b> tabela, com campos fixos.</li><li><b>Semiestruturado:</b> tem marcações, como <b>XML</b> e <b>JSON</b>.</li><li><b>Não estruturado:</b> foto, vídeo, áudio, texto livre.</li></ul>
      <p><b>Hadoop:</b> trabalha com vários computadores juntos. <b>HDFS</b> guarda, <b>YARN</b> gerencia os recursos e <b>MapReduce</b> processa.</p>` },
    { t: '🧩 NoSQL', ini: 'são bancos que não dependem só de tabelas. Servem bem para dados grandes ou de formato variável.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tipo</th><th>Guarda</th><th>Exemplo</th></tr></thead><tbody>
      <tr><td><b>Documento</b></td><td>Documentos, como JSON</td><td>MongoDB</td></tr>
      <tr><td><b>Chave-valor</b></td><td>Uma chave e seu valor</td><td>Redis</td></tr>
      <tr><td><b>Colunas</b></td><td>Famílias de colunas</td><td>Cassandra</td></tr>
      <tr><td><b>Grafo</b></td><td><b>Ligações</b> entre itens</td><td>Neo4j</td></tr></tbody></table></div>
      <ul><li><b>Esquema flexível:</b> os registros podem ter campos diferentes.</li><li><b>Escala horizontal:</b> cresce com <b>mais máquinas</b>. A vertical usa uma máquina <b>mais forte</b>.</li></ul>
      <p><b>Teorema CAP:</b> <b>consistência</b>, <b>disponibilidade</b> e <b>tolerância a partição</b> não são garantidas todas ao mesmo tempo.</p>
      <p><b>Consistência eventual:</b> as cópias ficam iguais <b>depois de um tempo</b>.</p>` }
  ],
  bizus: ['Negócio vem antes dos dados.', 'Classe classifica; número pede regressão.', 'Suporte olha o total; confiança olha só quem tem A.', 'Cinco Vs: volume, velocidade, variedade, veracidade, valor.', 'Ligação entre pessoas? Pense em grafo.'],
  jogos: [
    { id: 'wm-j1', tipo: 'liga', t: 'O que vem antes?', op: ['Vem antes', 'Vem depois'], itens: [
      { q: 'Preparar os dados, em relação a modelar', r: 0, e: 'O modelo usa dados já preparados.' }, { q: 'Implantar, em relação a avaliar', r: 1, e: 'Só se implanta o que foi avaliado.' }] },
    { id: 'wm-j2', tipo: 'liga', t: 'Qual é a tarefa?', op: ['Classificação', 'Regressão', 'Agrupamento'], itens: [
      { q: 'Dizer se o e-mail é spam', r: 0, e: 'Escolhe entre classes.' }, { q: 'Prever a temperatura de amanhã', r: 1, e: 'O resultado é um número.' }, { q: 'Separar lojas parecidas, sem rótulo', r: 2, e: 'Junta por semelhança.' }] },
    { id: 'wm-j3', tipo: 'liga', t: 'Qual algoritmo combina?', op: ['K-means', 'Apriori'], itens: [
      { q: 'Formar 4 grupos de municípios', r: 0, e: 'Agrupa em k grupos.' }, { q: 'Achar produtos comprados juntos', r: 1, e: 'Busca associações.' }] },
    { id: 'wm-j4', tipo: 'liga', t: 'Que tipo de dado é?', op: ['Estruturado', 'Semiestruturado', 'Não estruturado'], itens: [
      { q: 'Arquivo XML da nota fiscal', r: 1, e: 'Tem marcações.' }, { q: 'Vídeo de uma câmera', r: 2, e: 'Não tem campos.' }, { q: 'Tabela de um banco relacional', r: 0, e: 'Tem campos fixos.' }] },
    { id: 'wm-j5', tipo: 'liga', t: 'Qual tipo de banco NoSQL?', op: ['Documento', 'Chave-valor', 'Grafo'], itens: [
      { q: 'Rede de amigos', r: 2, e: 'O que importa é a ligação.' }, { q: 'Cadastro em JSON', r: 0, e: 'Guarda documentos.' }, { q: 'Código da sessão e seu conteúdo', r: 1, e: 'Uma chave leva a um valor.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['min', 'O que é minerar dados'], ['tar', 'Tarefas de mineração'], ['alg', 'Algoritmos e medidas'], ['big', 'Big Data'], ['nos', 'NoSQL']],
  tec: [],
  cards: [
    { id: 'wm-c1', f: 'O que é mineração de dados?', v: 'Descobrir <b>padrões úteis</b> em muitos dados' },
    { id: 'wm-c2', f: 'Quais são as fases do CRISP-DM?', v: '1. Negócio<br>2. Dados<br>3. Preparar<br>4. Modelar<br>5. Avaliar<br>6. Implantar' },
    { id: 'wm-c3', f: 'O que faz a fase de avaliação?', v: 'Confere se o modelo atende ao <b>negócio</b>' },
    { id: 'wm-c4', f: 'Classificação × regressão?', v: '• Classificação: <b>classe</b><br>• Regressão: <b>número</b>' },
    { id: 'wm-c6', f: 'O que é associação?', v: 'Achar o que ocorre <b>junto</b>' },
    { id: 'wm-c7', f: 'Supervisionado × não supervisionado?', v: '• Supervisionado: <b>com</b> resposta nos exemplos<br>• Não: <b>sem</b> resposta' },
    { id: 'wm-c8', f: 'O que é outlier?', v: 'Dado que <b>foge do padrão</b>' },
    { id: 'wm-c9', f: 'Como se calcula o suporte?', v: 'A e B ÷ <b>total</b>' },
    { id: 'wm-c10', f: 'Como se calcula a confiança?', v: 'A e B ÷ <b>quem tem A</b>' },
    { id: 'wm-c11', f: 'K-means faz o quê?', v: 'Forma <b>k grupos</b><br>O k é definido antes' },
    { id: 'wm-c12', f: 'Quais são os 5 Vs?', v: '• Volume<br>• Velocidade<br>• Variedade<br>• Veracidade<br>• Valor' },
    { id: 'wm-c13', f: 'XML e JSON são dados de que tipo?', v: '<b>Semiestruturados</b>' },
    { id: 'wm-c14', f: 'Quais são as partes do Hadoop?', v: '• HDFS: <b>guarda</b><br>• YARN: <b>gerencia</b><br>• MapReduce: <b>processa</b>' },
    { id: 'wm-c15', f: 'Quais são os 4 tipos de NoSQL?', v: '• Documento<br>• Chave-valor<br>• Colunas<br>• Grafo' },
    { id: 'wm-c16', f: 'O que diz o teorema CAP?', v: 'Não se garantem <b>os três ao mesmo tempo</b>:<br>• Consistência<br>• Disponibilidade<br>• Tolerância a partição' },
    { id: 'wm-c17', f: 'Escala horizontal × vertical?', v: '• Horizontal: <b>mais máquinas</b><br>• Vertical: máquina <b>mais forte</b>' },
    { id: 'wm-c18', f: 'O que é consistência eventual?', v: 'As cópias ficam iguais <b>depois de um tempo</b>' }
  ],
  questoes: [
    { id: 'wm-ce01', b: 'Cebraspe', tipo: 'CE', s: 'min', d: 2, k: 'wm-c2', q: 'No CRISP-DM, a preparação dos dados vem antes da modelagem.', gab: 'C', com: 'O modelo é construído com os dados <b>já tratados</b>.' },
    { id: 'wm-ce02', b: 'Cebraspe', tipo: 'CE', s: 'min', d: 3, k: 'wm-c2', pg: 'r', q: 'As fases do CRISP-DM devem ser seguidas uma única vez, sem retorno.', gab: 'E', x: ['devem ser seguidas uma única vez, sem retorno', 'admitem retorno a fases anteriores'], com: '<b>O correto seria:</b> o modelo é um <b>ciclo</b>: um resultado ruim pode pedir novos dados.' },
    { id: 'wm-ce03', b: 'Cebraspe', tipo: 'CE', s: 'tar', d: 3, k: 'wm-c4', pg: 'c', q: 'Prever o valor, em reais, das vendas do próximo mês é uma tarefa de classificação.', gab: 'E', x: ['classificação', 'regressão'], com: '<b>O correto seria:</b> o resultado buscado é um <b>número</b>, e não uma classe.' },
    { id: 'wm-ce04', b: 'Cebraspe', tipo: 'CE', s: 'tar', d: 2, k: 'wm-c7', q: 'O agrupamento é tarefa não supervisionada, pois não depende de exemplos com a resposta conhecida.', gab: 'C', com: 'Os grupos surgem da <b>semelhança</b> entre os dados.' },
    { id: 'wm-ce05', b: 'Cebraspe', tipo: 'CE', s: 'alg', d: 3, k: 'wm-c10', pg: 't', q: 'Na regra “quem leva A leva B”, a proporção de compras com B entre as compras que têm A é chamada de suporte.', gab: 'E', x: ['suporte', 'confiança'], com: '<b>O correto seria:</b> o suporte compara com o <b>total</b> de compras.' },
    { id: 'wm-ce06', b: 'Cebraspe', tipo: 'CE', s: 'big', d: 2, k: 'wm-c13', q: 'Arquivos XML e JSON são exemplos de dados semiestruturados.', gab: 'C', com: 'Eles têm <b>marcações</b>, mas não a rigidez de uma tabela.' },
    { id: 'wm-ce07', b: 'Cebraspe', tipo: 'CE', s: 'big', d: 3, k: 'wm-c12', pg: 'c', q: 'No Big Data, a confiança que se pode ter nos dados corresponde ao “V” de variedade.', gab: 'E', x: ['variedade', 'veracidade'], com: '<b>O correto seria:</b> variedade trata dos diferentes <b>formatos</b>.' },
    { id: 'wm-ce08', b: 'Cebraspe', tipo: 'CE', s: 'nos', d: 3, k: 'wm-c16', q: 'Pelo teorema CAP, um sistema distribuído não garante ao mesmo tempo consistência, disponibilidade e tolerância a partição.', gab: 'C', com: 'Em uma falha de rede, é preciso <b>escolher</b> entre consistência e disponibilidade.' },
    { id: 'wm-ce09', b: 'Cebraspe', tipo: 'CE', s: 'nos', d: 2, k: 'wm-c17', pg: 'i', q: 'Na escala horizontal, a capacidade cresce com a troca por uma máquina mais potente.', gab: 'E', x: ['a troca por uma máquina mais potente', 'o acréscimo de mais máquinas'], com: '<b>O correto seria:</b> trocar por uma máquina mais potente é escala <b>vertical</b>.' },
    { id: 'wm-fgv01', b: 'FGV', tipo: 'ME', s: 'alg', d: 3, k: 'wm-c9', pg: 'k-kkk', q: 'Em 200 compras, 50 têm leite, 80 têm pão e 40 têm leite e pão. O suporte da regra “quem leva leite leva pão” é de:',
      alt: ['10%;', '20%;', '25%;', '50%;', '80%.'], gab: 1, com: '40 ÷ 200 = <b>20%</b>.', ex: ['Dividiu 20 por 200.', '', 'Dividiu 50 por 200, olhando só o leite.', 'Dividiu 40 por 80.', 'Dividiu 40 por 50, que é a confiança.'] },
    { id: 'wm-fgv02', b: 'FGV', tipo: 'ME', s: 'alg', d: 3, k: 'wm-c10', pg: 'kkk-k', q: 'Em 500 compras, 100 têm fralda, 150 têm lenço e 60 têm fralda e lenço. A confiança da regra “quem leva fralda leva lenço” é de:',
      alt: ['12%;', '20%;', '40%;', '60%;', '67%.'], gab: 3, com: '60 ÷ 100 = <b>60%</b>.', ex: ['Dividiu 60 por 500, que é o suporte.', 'Dividiu 100 por 500.', 'Dividiu 60 por 150, invertendo a regra.', '', 'Dividiu 100 por 150.'] },
    { id: 'wm-fgv03', b: 'FGV', tipo: 'ME', s: 'tar', d: 3, k: 'wm-c4', pg: 'cc-cc', q: 'Um fisco tem milhares de empresas já fiscalizadas, cada uma marcada como “sonegou” ou “não sonegou”. Com elas, quer indicar em qual das duas situações uma empresa nova deve se encaixar. A tarefa é de:',
      alt: ['agrupamento;', 'associação;', 'classificação;', 'visualização;', 'regressão.'], gab: 2, com: 'Escolhe entre <b>classes</b>, com exemplos já respondidos.', ex: ['Ele não usa rótulos prontos.', 'Ela busca itens que ocorrem juntos.', '', 'Ela só mostra os dados.', 'Ela prevê um número.'] },
    { id: 'wm-fgv04', b: 'FGV', tipo: 'ME', s: 'alg', d: 3, k: 'wm-c11', pg: '-cccc', q: 'Uma equipe quer separar 853 municípios em 6 grupos parecidos, sem ter rótulos prévios. O algoritmo próprio para isso é:',
      alt: ['o K-means;', 'o Apriori;', 'a regressão linear;', 'a árvore de decisão;', 'o MapReduce.'], gab: 0, com: 'A equipe define <b>antes</b> o número de grupos: k = 6.', ex: ['', 'Ele busca associações.', 'Ela prevê um número.', 'Ela aprende com exemplos rotulados.', 'É modelo de processamento, e não de agrupamento.'] },
    { id: 'wm-fgv05', b: 'FGV', tipo: 'ME', s: 'nos', d: 3, k: 'wm-c15', pg: 'ccc-c', q: 'Um sistema de investigação precisa percorrer rapidamente as ligações entre pessoas, empresas e contas. O tipo de banco NoSQL mais adequado é:',
      alt: ['o de chave-valor;', 'o de documento;', 'o de colunas;', 'o de grafo;', 'o relacional.'], gab: 3, com: 'O que importa ali é a <b>ligação</b> entre os itens.', ex: ['Ele é bom para achar um valor pela chave.', 'Ele guarda documentos.', 'Ele é bom para grande volume por colunas.', '', 'Não é um tipo de NoSQL.'] },
    { id: 'wm-fgv06', b: 'FGV', tipo: 'ME', s: 'min', d: 3, k: 'wm-c3', pg: 'c-ccc', q: 'Um modelo ficou pronto e com boa precisão técnica. Antes de usá-lo, a equipe confere se ele de fato responde ao objetivo definido pelo órgão. No CRISP-DM, essa é a fase de:',
      alt: ['entendimento dos dados;', 'avaliação;', 'modelagem;', 'preparação dos dados;', 'implantação.'], gab: 1, com: 'Ela vem <b>depois</b> da modelagem e <b>antes</b> da implantação.', ex: ['Ela conhece e explora os dados.', '', 'Ela constrói o modelo.', 'Ela trata os dados.', 'Ela põe o modelo em uso.'] },
    { id: 'wm-fgv07', b: 'FGV', tipo: 'ME', s: 'nos', d: 3, k: 'wm-c18', pg: 'cccc-', q: 'Em um banco distribuído, um usuário mudou a foto do perfil. Durante alguns segundos, amigos ainda viram a foto antiga. Depois, todos passaram a ver a nova. Esse comportamento é chamado de:',
      alt: ['integridade referencial;', 'escala vertical;', 'atomicidade;', 'normalização;', 'consistência eventual.'], gab: 4, com: 'As cópias se igualam <b>com o tempo</b>.', ex: ['Ela trata das ligações entre tabelas.', 'Ela é o uso de máquina mais forte.', 'Ela é o “tudo ou nada” da transação.', 'Ela organiza tabelas.', ''] },
    { id: 'wm-fcc01', b: 'FCC', tipo: 'ME', s: 'min', d: 2, k: 'wm-c1', pg: 'rr-rr', q: 'A mineração de dados tem por finalidade',
      alt: ['proteger o banco contra invasores.', 'digitar dados em tabelas.', 'descobrir padrões úteis em muitos dados.', 'fazer cópias de segurança.', 'trocar o equipamento de rede.'], gab: 2, com: 'Os padrões ajudam a <b>decidir ou prever</b>.', ex: ['É papel da segurança.', 'É registro de dados.', '', 'É papel do backup.', 'Não tem relação com a mineração.'] },
    { id: 'wm-fcc02', b: 'FCC', tipo: 'ME', s: 'min', d: 2, k: 'wm-c2', pg: '-cccc', q: 'A primeira fase do CRISP-DM é o entendimento',
      alt: ['do negócio.', 'dos dados.', 'do modelo.', 'da rede.', 'do código.'], gab: 0, com: 'Antes de tudo, é preciso saber <b>qual problema</b> resolver.', ex: ['', 'É a segunda fase.', 'A modelagem é a quarta fase.', 'Não é uma fase.', 'Não é uma fase.'] },
    { id: 'wm-fcc03', b: 'FCC', tipo: 'ME', s: 'tar', d: 2, k: 'wm-c6', pg: 'ccc-c', q: 'Descobrir que clientes que compram café costumam levar também açúcar é tarefa de',
      alt: ['regressão.', 'classificação.', 'agrupamento.', 'associação.', 'normalização.'], gab: 3, com: 'O exemplo clássico é a <b>cesta de compras</b>.', ex: ['Ela prevê um número.', 'Ela indica uma classe.', 'Ele junta itens parecidos.', '', 'Ela organiza tabelas.'] },
    { id: 'wm-fcc04', b: 'FCC', tipo: 'ME', s: 'tar', d: 2, k: 'wm-c8', pg: 'c-ccc', q: 'O valor que foge muito do padrão dos demais dados é chamado de',
      alt: ['cluster.', 'outlier.', 'atributo.', 'metadado.', 'rótulo.'], gab: 1, com: 'Pode ser <b>erro</b> ou sinal de fraude.', ex: ['É um grupo de itens parecidos.', '', 'É uma característica do dado.', 'É dado sobre outro dado.', 'É a resposta conhecida do exemplo.'] },
    { id: 'wm-fcc05', b: 'FCC', tipo: 'ME', s: 'big', d: 2, k: 'wm-c12', pg: 'cccc-', q: 'No Big Data, o “V” que trata dos diferentes formatos de dados é',
      alt: ['volume.', 'velocidade.', 'veracidade.', 'valor.', 'variedade.'], gab: 4, com: 'Texto, foto, tabela e áudio podem vir <b>juntos</b>.', ex: ['Trata da quantidade.', 'Trata da rapidez.', 'Trata da confiança no dado.', 'Trata da utilidade.', ''] },
    { id: 'wm-fcc06', b: 'FCC', tipo: 'ME', s: 'big', d: 3, k: 'wm-c14', pg: 'cc-cc', q: 'No Hadoop, o armazenamento distribuído dos arquivos cabe ao',
      alt: ['MapReduce.', 'YARN.', 'HDFS.', 'MongoDB.', 'Apriori.'], gab: 2, com: 'O arquivo é dividido em <b>blocos</b>, em várias máquinas.', ex: ['Ele processa.', 'Ele gerencia os recursos.', '', 'É banco NoSQL, fora do núcleo do Hadoop.', 'É algoritmo de associação.'] },
    { id: 'wm-fcc07', b: 'FCC', tipo: 'ME', s: 'big', d: 1, k: 'wm-c13', pg: '-cccc', q: 'É exemplo de dado não estruturado',
      alt: ['o vídeo de uma câmera.', 'a tabela de um banco relacional.', 'a planilha com colunas fixas.', 'o arquivo XML.', 'o arquivo JSON.'], gab: 0, com: 'Ele <b>não tem campos</b> definidos.', ex: ['', 'É estruturado.', 'É estruturado.', 'É semiestruturado.', 'É semiestruturado.'] },
    { id: 'wm-fcc08', b: 'FCC', tipo: 'ME', s: 'nos', d: 2, k: 'wm-c15', pg: 'ccc-c', q: 'O banco NoSQL que guarda registros em formato semelhante ao JSON é o orientado a',
      alt: ['grafos.', 'colunas.', 'chave-valor.', 'documentos.', 'tabelas relacionais.'], gab: 3, com: 'Exemplo: <b>MongoDB</b>.', ex: ['Eles guardam ligações.', 'Eles usam famílias de colunas.', 'Eles guardam pares de chave e valor.', '', 'Não é um tipo de NoSQL.'] }
  ]
});
