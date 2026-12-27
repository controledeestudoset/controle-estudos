/* Central de Estudos — Tecnologia da Informação › Banco de dados e modelagem. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'ti-bd', revisado: '2026-12-26',
  fontes: 'Conceitos consagrados de banco de dados, modelo entidade-relacionamento, modelo relacional e formas normais; exemplos próprios',
  resumo: [
    { t: '🗄️ Banco de dados e SGBD', ini: 'banco de dados é o conjunto de informações organizadas. O SGBD é o programa que cuida delas, como um bibliotecário que guarda, acha e controla quem entra.', h: `
      <ul><li><b>Banco de dados:</b> dados <b>relacionados</b> e organizados.</li><li><b>SGBD:</b> o <b>software</b> que cria, consulta e protege o banco, como PostgreSQL, MySQL e Oracle.</li></ul>
      <p><b>O SGBD ajuda a:</b> reduzir <b>redundância</b>, controlar o <b>acesso</b>, permitir uso <b>simultâneo</b> e recuperar falhas.</p>
      <p><b>Transação: propriedades ACID</b></p>
      <ul><li><b>Atomicidade:</b> tudo ou nada.</li><li><b>Consistência:</b> respeita as regras do banco.</li><li><b>Isolamento:</b> uma não atrapalha a outra.</li><li><b>Durabilidade:</b> o confirmado permanece.</li></ul>` },
    { t: '🧭 Três níveis de modelagem', ini: 'antes de construir, faz-se o desenho. Primeiro a ideia geral, depois as tabelas e, por fim, como tudo fica gravado.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Modelo</th><th>Mostra</th><th>Depende de</th></tr></thead><tbody>
      <tr><td><b>Conceitual</b></td><td>Entidades e relacionamentos</td><td><b>Nada</b> de tecnologia</td></tr>
      <tr><td><b>Lógico</b></td><td>Tabelas, colunas e chaves</td><td><b>Tipo</b> de SGBD</td></tr>
      <tr><td><b>Físico</b></td><td>Tipos de dados, índices e armazenamento</td><td>SGBD <b>específico</b></td></tr></tbody></table></div>
      <p><b>Ordem:</b> conceitual → lógico → físico.</p>
      <p><b>Independência lógica:</b> mudar o nível lógico sem afetar as aplicações.<br><b>Independência física:</b> mudar o armazenamento sem afetar o nível lógico.</p>` },
    { t: '🔷 Entidade e relacionamento', ini: 'entidade é a coisa de que se guarda informação, como cliente. Atributo é a característica, como nome. Relacionamento é a ligação, como “cliente faz pedido”.', h: `
      <p><b>No desenho clássico:</b> entidade é <b>retângulo</b>, relacionamento é <b>losango</b> e atributo é <b>elipse</b>.</p>
      <p><b>Cardinalidade:</b></p>
      <ul><li><b>1:1</b> – um servidor tem um crachá, e cada crachá é de um servidor.</li><li><b>1:N</b> – um setor tem vários servidores, e cada servidor é de um setor.</li><li><b>N:N</b> – um aluno faz vários cursos, e cada curso tem vários alunos.</li></ul>
      <p><b>Ao virar tabela:</b></p>
      <ul><li><b>1:N:</b> a chave estrangeira fica no lado <b>N</b>.</li><li><b>N:N:</b> cria-se uma <b>tabela associativa</b>.</li></ul>
      <p><b>Entidade fraca:</b> depende de outra para ser identificada, como o dependente de um servidor.</p>` },
    { t: '🔑 Modelo relacional e chaves', ini: 'os dados ficam em tabelas. A chave é o campo que evita confusão, como o número de matrícula de cada pessoa.', h: `
      <p><b>Relação</b> é a tabela; <b>tupla</b>, a linha; <b>atributo</b>, a coluna; <b>domínio</b>, os valores permitidos.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Chave</th><th>Função</th></tr></thead><tbody>
      <tr><td><b>Primária</b></td><td>Identifica a linha: <b>única</b> e <b>não nula</b></td></tr>
      <tr><td><b>Candidata</b></td><td><b>Poderia</b> ser a primária</td></tr>
      <tr><td><b>Estrangeira</b></td><td><b>Aponta</b> para chave de outra tabela ou da própria</td></tr>
      <tr><td><b>Composta</b></td><td>Formada por <b>mais de um</b> atributo</td></tr></tbody></table></div>
      <ul><li><b>Integridade de entidade:</b> chave primária não pode ser nula.</li><li><b>Integridade referencial:</b> a estrangeira aponta para valor <b>existente</b> ou é <b>nula</b>, se permitido.</li></ul>` },
    { t: '🧹 Normalização', ini: 'é arrumar as tabelas para não repetir informação. Se o endereço do cliente está em dez linhas, na hora de mudar alguém esquece uma.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Forma</th><th>Exige</th></tr></thead><tbody>
      <tr><td><b>1FN</b></td><td>Valores <b>atômicos</b>, sem lista na célula</td></tr>
      <tr><td><b>2FN</b></td><td>1FN + sem dependência <b>parcial</b> da chave</td></tr>
      <tr><td><b>3FN</b></td><td>2FN + sem dependência <b>transitiva</b></td></tr></tbody></table></div>
      <ul><li><b>Parcial:</b> o atributo depende só de <b>parte</b> da chave composta.</li><li><b>Transitiva:</b> o atributo depende de outro que <b>não é chave</b>.</li></ul>
      <p><b>Exemplo de transitiva:</b> matrícula → setor → chefe do setor. O chefe vai para a tabela de setores.</p>
      <p><b>Ganho:</b> menos redundância e menos erro ao incluir, alterar e excluir. <b>Custo:</b> mais junções nas consultas.</p>` }
  ],
  bizus: ['ACID: tudo ou nada, regra, separação e permanência.', 'Conceitual é a ideia; lógico é a tabela; físico é o disco.', 'N:N pede tabela no meio.', 'Primária identifica; estrangeira aponta.', '1 atômico, 2 sem parcial, 3 sem transitiva.'],
  jogos: [
    { id: 'bd-j1', tipo: 'liga', t: 'Qual propriedade ACID?', op: ['Atomicidade', 'Isolamento', 'Durabilidade'], itens: [
      { q: 'Tudo ou nada', r: 0, e: 'A transação não fica pela metade.' }, { q: 'O que foi confirmado permanece', r: 2, e: 'Mesmo após uma falha.' }, { q: 'Uma transação não atrapalha a outra', r: 1, e: 'Importa no uso simultâneo.' }] },
    { id: 'bd-j2', tipo: 'liga', t: 'Qual modelo?', op: ['Conceitual', 'Lógico', 'Físico'], itens: [
      { q: 'Índices e armazenamento', r: 2, e: 'Depende do SGBD específico.' }, { q: 'Entidades e relacionamentos', r: 0, e: 'Não depende de tecnologia.' }, { q: 'Tabelas, colunas e chaves', r: 1, e: 'Depende do tipo de SGBD.' }] },
    { id: 'bd-j3', tipo: 'liga', t: 'Qual cardinalidade?', op: ['1:1', '1:N', 'N:N'], itens: [
      { q: 'Alunos e cursos', r: 2, e: 'Muitos dos dois lados.' }, { q: 'Setor e seus servidores', r: 1, e: 'Um setor, vários servidores.' }, { q: 'Servidor e seu crachá único', r: 0, e: 'Um para cada um.' }] },
    { id: 'bd-j4', tipo: 'separa', t: 'Chave primária ou estrangeira?', op: ['Primária', 'Estrangeira'], itens: [
      { q: 'Identifica cada linha', r: 0, e: 'Não se repete.' }, { q: 'Aponta para outra tabela', r: 1, e: 'Faz a ligação.' }, { q: 'Nunca pode ser nula', r: 0, e: 'É a integridade de entidade.' }] },
    { id: 'bd-j5', tipo: 'liga', t: 'O que cada forma normal resolve?', op: ['1FN', '2FN', '3FN'], itens: [
      { q: 'Três telefones na mesma célula', r: 0, e: 'O valor precisa ser atômico.' }, { q: 'Atributo depende de outro que não é chave', r: 2, e: 'É dependência transitiva.' }, { q: 'Atributo depende só de parte da chave', r: 1, e: 'É dependência parcial.' }] }
  ],
  lei: [],
  subs: [['sgbd', 'SGBD e transações'], ['mod', 'Níveis de modelagem'], ['mer', 'Entidade e relacionamento'], ['rel', 'Relacional e chaves'], ['nor', 'Normalização']],
  tec: [],
  cards: [
    { id: 'bd-c1', f: 'O que significa ACID?', v: '• <b>A</b>tomicidade<br>• <b>C</b>onsistência<br>• <b>I</b>solamento<br>• <b>D</b>urabilidade' },
    { id: 'bd-c2', f: 'Banco de dados × SGBD?', v: '• Banco: os <b>dados</b><br>• SGBD: o <b>software</b>' },
    { id: 'bd-c3', f: 'Conceitual, lógico e físico?', v: '• Conceitual: <b>entidades</b><br>• Lógico: <b>tabelas</b><br>• Físico: <b>armazenamento</b>' },
    { id: 'bd-c4', f: 'Como o N:N vira tabela?', v: 'Com uma <b>tabela associativa</b>.' },
    { id: 'bd-c5', f: 'No 1:N, onde fica a chave estrangeira?', v: 'No lado <b>N</b>.' },
    { id: 'bd-c6', f: 'Regras da chave primária?', v: '<b>Única</b> e <b>não nula</b>' },
    { id: 'bd-c7', f: 'O que é integridade referencial?', v: 'A estrangeira aponta para valor <b>existente</b>, ou é nula.' },
    { id: 'bd-c8', f: 'O que a 1FN exige?', v: 'Valores <b>atômicos</b>.' },
    { id: 'bd-c9', f: 'O que a 2FN elimina?', v: 'Dependência <b>parcial</b> da chave.' },
    { id: 'bd-c10', f: 'O que a 3FN elimina?', v: 'Dependência <b>transitiva</b>.' }
  ],
  questoes: [
    { id: 'bd-ce01', b: 'Cebraspe', tipo: 'CE', s: 'sgbd', d: 2, k: 'bd-c1', q: 'A atomicidade garante que uma transação seja executada por inteiro ou não produza efeito algum.', gab: 'C', com: 'É o <b>tudo ou nada</b>. Em uma transferência, não se debita uma conta sem creditar a outra.' },
    { id: 'bd-ce02', b: 'Cebraspe', tipo: 'CE', s: 'sgbd', d: 2, k: 'bd-c2', pg: 'c', q: 'O banco de dados é o software responsável por controlar o acesso aos dados, a concorrência entre usuários e a recuperação após falhas.', gab: 'E', x: ['banco de dados', 'sistema gerenciador de banco de dados'], com: '<b>O correto seria:</b> quem faz isso é o <b>SGBD</b>. O banco de dados é o conjunto organizado dos <b>dados</b>.' },
    { id: 'bd-ce03', b: 'Cebraspe', tipo: 'CE', s: 'sgbd', d: 3, k: 'bd-c1', pg: 'c', q: 'A propriedade que assegura que os efeitos de uma transação confirmada permaneçam, mesmo após uma queda de energia, é o isolamento.', gab: 'E', x: ['isolamento', 'a durabilidade'], com: '<b>O correto seria:</b> é a <b>durabilidade</b>. O isolamento evita que uma transação interfira em outra em andamento.' },
    { id: 'bd-ce04', b: 'Cebraspe', tipo: 'CE', s: 'mod', d: 2, k: 'bd-c3', pg: 'x', q: 'O modelo conceitual de dados depende do SGBD que será utilizado.', gab: 'E', x: ['depende do SGBD que será utilizado', 'independe do SGBD que será utilizado'], com: '<b>O correto seria:</b> ele <b>independe</b> da tecnologia. Quem depende do SGBD específico é o modelo <b>físico</b>.' },
    { id: 'bd-ce05', b: 'Cebraspe', tipo: 'CE', s: 'mer', d: 2, k: 'bd-c4', q: 'Na passagem do modelo conceitual para o relacional, o relacionamento muitos para muitos origina, em regra, uma nova tabela.', gab: 'C', com: 'É a <b>tabela associativa</b>, que guarda as chaves das duas entidades ligadas.' },
    { id: 'bd-ce06', b: 'Cebraspe', tipo: 'CE', s: 'rel', d: 2, k: 'bd-c6', pg: 'r', q: 'A chave primária de uma tabela pode conter valor nulo, desde que ele não se repita.', gab: 'E', x: ['pode conter valor nulo, desde que ele não se repita', 'não pode conter valor nulo nem repetido'], com: '<b>O correto seria:</b> a chave primária é <b>única</b> e <b>não nula</b>. É a regra da integridade de entidade.' },
    { id: 'bd-ce07', b: 'Cebraspe', tipo: 'CE', s: 'rel', d: 3, k: 'bd-c7', q: 'Uma chave estrangeira pode referenciar a chave primária da própria tabela em que está definida.', gab: 'C', com: 'É o <b>autorrelacionamento</b>. Na tabela de servidores, a coluna do chefe aponta para outro servidor da mesma tabela.' },
    { id: 'bd-ce08', b: 'Cebraspe', tipo: 'CE', s: 'nor', d: 3, k: 'bd-c9', pg: 'c', q: 'A segunda forma normal elimina as dependências transitivas em relação à chave primária.', gab: 'E', x: ['transitivas', 'parciais'], com: '<b>O correto seria:</b> a 2FN elimina a dependência <b>parcial</b>. A <b>transitiva</b> é eliminada na 3FN.' },
    { id: 'bd-ce09', b: 'Cebraspe', tipo: 'CE', s: 'nor', d: 2, k: 'bd-c8', q: 'Está fora da primeira forma normal a tabela que armazena vários telefones em uma mesma célula.', gab: 'C', com: 'A 1FN exige valores <b>atômicos</b>: um só valor em cada campo.' },
    { id: 'bd-fgv01', b: 'FGV', tipo: 'ME', s: 'mer', d: 2, k: 'bd-c5', pg: '-xxxx', q: 'Em um banco relacional, um setor tem vários servidores, e cada servidor pertence a um só setor. A forma adequada de representar esse relacionamento é incluir:',
      alt: ['a chave do setor na tabela de servidores;', 'a chave do servidor na tabela de setores;', 'uma tabela associativa obrigatória entre setor e servidor;', 'o nome de todos os servidores em uma coluna da tabela de setores;', 'a mesma chave primária nas duas tabelas.'], gab: 0, com: 'No relacionamento 1:N, a chave estrangeira fica no lado <b>N</b>, que aqui é o de servidores.', ex: ['', 'Cada setor precisaria de vários valores na mesma célula.', 'Ela é exigida no relacionamento N:N.', 'O campo deixaria de ser atômico.', 'Isso indicaria relacionamento 1:1.'] },
    { id: 'bd-fgv02', b: 'FGV', tipo: 'ME', s: 'rel', d: 2, k: 'bd-c7', pg: 'xcx-x', q: 'Uma tabela de processos tem a coluna id_orgao, chave estrangeira para a tabela de órgãos. O sistema recusou a inclusão de um processo com o órgão 99, que não existe na tabela de órgãos. A recusa decorre da:',
      alt: ['atomicidade da transação;', 'integridade de entidade;', 'primeira forma normal;', 'integridade referencial;', 'independência física de dados.'], gab: 3, com: 'A chave estrangeira precisa apontar para valor <b>existente</b>. É a <b>integridade referencial</b>.', ex: ['Trata da execução por inteiro ou de nenhum efeito.', 'Trata da chave primária não nula.', 'Trata de valores atômicos.', '', 'Trata da mudança no armazenamento.'] },
    { id: 'bd-fgv03', b: 'FGV', tipo: 'ME', s: 'nor', d: 3, k: 'bd-c10', pg: 'c-ccx', q: 'A tabela SERVIDOR tem matrícula (chave primária), nome, código do setor e nome do setor. O nome do setor depende do código do setor. Os valores são atômicos. Essa tabela:',
      alt: ['não está na 1FN, pois há atributos repetidos;', 'está na 2FN, mas não na 3FN, pois há dependência transitiva;', 'não está na 2FN, pois há dependência parcial;', 'está na 3FN, pois a chave primária é simples;', 'não pode ter chave primária, pois o setor se repete.'], gab: 1, com: 'O nome do setor depende da chave <b>por meio</b> de outro atributo. É dependência <b>transitiva</b>, proibida na 3FN.', ex: ['Os valores são atômicos.', '', 'A chave é simples: não há dependência parcial.', 'A chave simples garante a 2FN, mas não a 3FN.', 'A matrícula identifica cada linha.'] },
    { id: 'bd-fgv04', b: 'FGV', tipo: 'ME', s: 'nor', d: 3, k: 'bd-c9', pg: 'cxxx-', q: 'A tabela ITEM_PEDIDO tem chave primária composta por número do pedido e código do produto. Contém ainda a quantidade e a descrição do produto, que depende só do código do produto. Para levar a tabela à 2FN, deve-se:',
      alt: ['mover a quantidade para uma tabela de pedidos;', 'retirar o código do produto da chave;', 'juntar quantidade e descrição em uma só coluna;', 'repetir a descrição em todas as tabelas;', 'mover a descrição para uma tabela de produtos.'], gab: 4, com: 'A descrição depende só de <b>parte</b> da chave. Ela deve ir para uma tabela de <b>produtos</b>.', ex: ['A quantidade depende da chave inteira.', 'O pedido tem vários produtos, e a chave deixaria de identificar o item.', 'O valor deixaria de ser atômico.', 'Isso aumentaria a redundância.', ''] },
    { id: 'bd-fgv05', b: 'FGV', tipo: 'ME', s: 'mod', d: 2, k: 'bd-c3', pg: 'cc-xx', q: 'Uma equipe já desenhou as entidades e os relacionamentos com os usuários e definiu as tabelas e as chaves. Agora, escolherá os tipos de dados, os índices e a forma de armazenamento no SGBD adotado. Essa etapa corresponde ao modelo:',
      alt: ['conceitual;', 'lógico;', 'físico;', 'dimensional;', 'hierárquico.'], gab: 2, com: 'Índices e armazenamento, em SGBD específico, são decisões do modelo <b>físico</b>.', ex: ['Foi a etapa das entidades e relacionamentos.', 'Foi a etapa das tabelas e chaves.', '', 'É técnica usada em data warehouse.', 'É um tipo antigo de modelo de dados, em árvore.'] },
    { id: 'bd-fgv06', b: 'FGV', tipo: 'ME', s: 'sgbd', d: 2, k: 'bd-c1', pg: '-cccc', q: 'Dois usuários alteram ao mesmo tempo o estoque de um produto. O SGBD garante que uma transação não veja os dados ainda não confirmados da outra. A propriedade envolvida é:',
      alt: ['isolamento;', 'durabilidade;', 'consistência;', 'atomicidade;', 'redundância.'], gab: 0, com: 'Transações simultâneas não devem <b>interferir</b> umas nas outras: <b>isolamento</b>.', ex: ['', 'Trata de manter o que foi confirmado.', 'Trata de respeitar as regras do banco.', 'Trata de executar tudo ou nada.', 'Não é propriedade ACID.'] },
    { id: 'bd-fgv07', b: 'FGV', tipo: 'ME', s: 'mer', d: 3, k: 'bd-c4', pg: 'xxx-x', q: 'Cada aluno pode se matricular em várias disciplinas, e cada disciplina recebe vários alunos. É preciso guardar também a nota de cada matrícula. No modelo relacional, a solução adequada é:',
      alt: ['incluir a nota na tabela de disciplinas;', 'incluir a nota na tabela de alunos;', 'incluir a chave da disciplina na tabela de alunos;', 'criar a tabela matrícula, com as chaves de aluno e disciplina e a nota;', 'unir alunos e disciplinas em uma só tabela, com uma linha por aluno.'], gab: 3, com: 'O relacionamento é <b>N:N</b>. A tabela <b>associativa</b> guarda as duas chaves e o dado da ligação: a nota.', ex: ['A disciplina tem uma nota para cada aluno.', 'O aluno tem uma nota para cada disciplina.', 'O aluno tem várias disciplinas.', '', 'Haveria várias disciplinas na mesma linha.'] },
    { id: 'bd-fcc01', b: 'FCC', tipo: 'ME', s: 'rel', d: 2, k: 'bd-c6', pg: 'c-ccc', q: 'No modelo relacional, o atributo ou conjunto de atributos escolhido para identificar de forma única cada linha de uma tabela é a chave',
      alt: ['estrangeira.', 'primária.', 'parcial.', 'transitiva.', 'secundária.'], gab: 1, com: 'A <b>primária</b> é a candidata <b>escolhida</b>. Não se repete nem fica nula.', ex: ['Aponta para chave de outra tabela ou da própria.', '', 'Parcial é um tipo de dependência.', 'Transitiva é um tipo de dependência.', 'Serve para busca e pode se repetir.'] },
    { id: 'bd-fcc02', b: 'FCC', tipo: 'ME', s: 'mer', d: 2, k: 'bd-c3', pg: 'ccxc-', q: 'No diagrama entidade-relacionamento, na notação clássica, a entidade é representada por',
      alt: ['losango.', 'elipse.', 'seta dupla.', 'linha.', 'retângulo.'], gab: 4, com: 'Na notação de Peter Chen, <b>retângulo</b> é entidade, <b>losango</b> é relacionamento e <b>elipse</b> é atributo.', ex: ['Representa o relacionamento.', 'Representa o atributo.', 'Não representa entidade.', 'Liga os elementos do diagrama.', ''] },
    { id: 'bd-fcc03', b: 'FCC', tipo: 'ME', s: 'sgbd', d: 2, k: 'bd-c1', pg: 'xx-xx', q: 'As propriedades das transações representadas pela sigla ACID são',
      alt: ['autenticidade, confidencialidade, integridade e disponibilidade.', 'atomicidade, cardinalidade, integridade e domínio.', 'atomicidade, consistência, isolamento e durabilidade.', 'atributo, chave, índice e dado.', 'acesso, consulta, inclusão e deleção.'], gab: 2, com: 'São as quatro garantias de uma transação <b>confiável</b>.', ex: ['São princípios da segurança da informação.', 'Cardinalidade e domínio não são propriedades de transação.', '', 'São elementos do banco.', 'São operações sobre os dados.'] },
    { id: 'bd-fcc04', b: 'FCC', tipo: 'ME', s: 'nor', d: 2, k: 'bd-c8', pg: '-ixcc', q: 'Uma tabela está na primeira forma normal quando',
      alt: ['todos os seus atributos têm valores atômicos.', 'contém grupos de valores repetidos em um mesmo campo.', 'não tem chave primária.', 'não tem dependência transitiva.', 'não tem dependência parcial da chave.'], gab: 0, com: 'Cada célula guarda <b>um só valor</b>, sem listas nem grupos repetidos.', ex: ['', 'É justamente o que a 1FN proíbe.', 'A 1FN não dispensa a identificação das linhas.', 'É exigência da 3FN.', 'É exigência da 2FN.'] },
    { id: 'bd-fcc05', b: 'FCC', tipo: 'ME', s: 'rel', d: 2, k: 'bd-c7', pg: 'xcx-x', q: 'A regra segundo a qual o valor de uma chave estrangeira deve existir na tabela referenciada, ou ser nulo quando permitido, denomina-se integridade',
      alt: ['física.', 'de entidade.', 'de domínio.', 'referencial.', 'transacional.'], gab: 3, com: 'Ela impede o registro <b>órfão</b>, que aponta para algo que não existe.', ex: ['Trata da proteção do armazenamento.', 'Trata da chave primária não nula.', 'Trata dos valores permitidos em cada coluna.', '', 'Não é o nome dessa regra.'] },
    { id: 'bd-fcc06', b: 'FCC', tipo: 'ME', s: 'mod', d: 3, k: 'bd-c3', pg: 'c-cxx', q: 'A capacidade de alterar a forma de armazenamento dos dados sem modificar o esquema lógico é denominada independência',
      alt: ['lógica.', 'física.', 'funcional.', 'referencial.', 'transitiva.'], gab: 1, com: 'Muda-se o <b>armazenamento</b>, e as tabelas continuam iguais: independência <b>física</b>.', ex: ['É mudar o esquema lógico sem afetar as aplicações.', '', 'Dependência funcional é conceito de normalização.', 'Referencial é um tipo de integridade.', 'Transitiva é um tipo de dependência.'] },
    { id: 'bd-fcc07', b: 'FCC', tipo: 'ME', s: 'nor', d: 3, k: 'bd-c10', pg: 'ccxx-', q: 'Para passar da segunda para a terceira forma normal, é necessário',
      alt: ['eliminar os valores não atômicos.', 'eliminar as dependências parciais da chave.', 'transformar toda chave simples em composta.', 'retirar as chaves estrangeiras da tabela.', 'eliminar as dependências transitivas em relação à chave.'], gab: 4, com: 'Cada atributo deve depender <b>só da chave</b>, e não de outro atributo comum.', ex: ['É exigência da 1FN.', 'É exigência da 2FN.', 'A normalização não exige isso.', 'A normalização costuma até criar chaves estrangeiras.', ''] },
    { id: 'bd-fcc08', b: 'FCC', tipo: 'ME', s: 'mer', d: 3, k: 'bd-c5', pg: 'xx-xx', q: 'Um servidor pode ter vários dependentes. O dependente é identificado por um número sequencial combinado com a matrícula do servidor. No modelo entidade-relacionamento, dependente é',
      alt: ['um atributo simples do servidor.', 'um relacionamento de muitos para muitos.', 'uma entidade fraca, cuja identificação depende de outra entidade.', 'uma entidade forte, por ter número sequencial próprio.', 'um atributo derivado do servidor.'], gab: 2, com: 'Sem o servidor, o dependente <b>não é identificado</b>. É <b>entidade fraca</b>.', ex: ['O dependente tem identificação e dados próprios.', 'Dependente é entidade, e não ligação.', '', 'O número sozinho não identifica o dependente.', 'Derivado é o que se calcula, como a idade.'] }
  ]
});
