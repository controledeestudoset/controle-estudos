/* Central de Estudos — Tecnologia da Informação › BI, DW e modelagem multidimensional. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'ti-bi', revisado: '2026-12-27',
  fontes: 'Conceitos de BI, Data Warehouse, ETL e OLAP em resumo nosso, conferidos em material de estudo; situações e contas próprias',
  resumo: [
    { t: '📊 BI e os dois tipos de sistema', ini: 'BI é usar os dados da organização para decidir melhor. Por exemplo, ver onde a arrecadação caiu.', h: `
      <p><b>BI (Business Intelligence):</b> métodos e ferramentas que transformam <b>dados</b> em informação para a <b>decisão</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>OLTP</th><th>OLAP</th></tr></thead><tbody>
      <tr><td><b>Para quê</b></td><td>Operar o <b>dia a dia</b></td><td><b>Analisar</b></td></tr>
      <tr><td><b>Dados</b></td><td>Atuais e detalhados</td><td>Históricos e resumidos</td></tr>
      <tr><td><b>Uso típico</b></td><td>Muitas gravações curtas</td><td>Consultas grandes</td></tr>
      <tr><td><b>Modelo</b></td><td>Normalizado</td><td>Multidimensional</td></tr></tbody></table></div>
      <p><b>Exemplo:</b> emitir a nota é OLTP. Comparar as vendas de cinco anos é OLAP.</p>` },
    { t: '🏛️ Data Warehouse e Data Mart', ini: 'o Data Warehouse é um grande depósito de dados, feito só para análise.', h: `
      <p><b>As quatro características do DW:</b></p>
      <ul><li><b>Orientado por assunto:</b> clientes, vendas, tributos.</li><li><b>Integrado:</b> fontes diferentes, em um <b>padrão único</b>.</li><li><b>Variável no tempo:</b> guarda o <b>histórico</b>.</li><li><b>Não volátil:</b> carregado, o dado em regra <b>não é alterado nem apagado</b>.</li></ul>
      <p><b>Data Mart:</b> parte menor, voltada a <b>um setor ou assunto</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Autor</th><th>Começa por</th><th>Caminho</th></tr></thead><tbody>
      <tr><td><b>Inmon</b></td><td>O <b>DW</b> da organização</td><td>De cima para baixo (top-down)</td></tr>
      <tr><td><b>Kimball</b></td><td>Os <b>Data Marts</b></td><td>De baixo para cima (bottom-up)</td></tr></tbody></table></div>` },
    { t: '🚚 ETL, ELT e Data Lake', ini: 'os dados saem dos sistemas de origem, são arrumados e só então chegam ao depósito.', h: `
      <p><b>ETL, na ordem:</b></p>
      <ul><li><b>Extrair:</b> buscar nas fontes.</li><li><b>Transformar:</b> limpar, padronizar e combinar.</li><li><b>Carregar:</b> gravar no destino.</li></ul>
      <p><b>ELT:</b> carrega <b>antes</b> e transforma <b>depois</b>, já no destino.</p>
      <p><b>Staging area:</b> área <b>temporária</b>, entre as fontes e o DW.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>DW</th><th>Data Lake</th></tr></thead><tbody>
      <tr><td><b>Dado</b></td><td>Já <b>tratado</b></td><td><b>Bruto</b>, de qualquer formato</td></tr>
      <tr><td><b>Estrutura definida</b></td><td>Ao <b>gravar</b></td><td>Ao <b>ler</b></td></tr></tbody></table></div>` },
    { t: '⭐ Fatos, dimensões e esquemas', ini: 'o fato é o que se mede, como o valor da venda. A dimensão diz quando, onde e de quem foi.', h: `
      <ul><li><b>Tabela fato:</b> guarda as <b>medidas</b> e as chaves das dimensões. Costuma ter <b>muitas linhas</b>.</li><li><b>Tabela dimensão:</b> guarda as <b>descrições</b>, como produto, loja e data.</li></ul>
      <p><b>Granularidade:</b> nível de detalhe. Venda por <b>dia</b> é mais detalhada do que por <b>mês</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Esquema</th><th>Dimensões</th><th>Efeito</th></tr></thead><tbody>
      <tr><td><b>Estrela</b></td><td><b>Não</b> normalizadas</td><td>Menos junções</td></tr>
      <tr><td><b>Floco de neve</b></td><td><b>Normalizadas</b></td><td>Menos repetição, mais junções</td></tr></tbody></table></div>
      <p><b>Medida aditiva:</b> pode ser somada em todas as dimensões, como o valor vendido. <b>Semiaditiva:</b> só em algumas. Saldo de conta, por exemplo, não se soma <b>no tempo</b>.</p>` },
    { t: '🎲 Operações OLAP', ini: 'imagine um cubo com produto, lugar e tempo. As operações são formas de girar, cortar e aproximar esse cubo.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Operação</th><th>O que faz</th><th>Exemplo</th></tr></thead><tbody>
      <tr><td><b>Drill down</b></td><td><b>Mais</b> detalhe</td><td>De ano para mês</td></tr>
      <tr><td><b>Roll up</b> ou drill up</td><td><b>Menos</b> detalhe</td><td>De cidade para Estado</td></tr>
      <tr><td><b>Slice</b></td><td>Fixa <b>um valor</b> de uma dimensão</td><td>Só 2026</td></tr>
      <tr><td><b>Dice</b></td><td>Filtra <b>várias</b> dimensões</td><td>2025 e 2026, em duas lojas</td></tr>
      <tr><td><b>Pivot</b></td><td><b>Gira</b> os eixos</td><td>Troca linha por coluna</td></tr></tbody></table></div>
      <p><b>Onde ficam os dados?</b></p>
      <ul><li><b>ROLAP:</b> em banco <b>relacional</b>.</li><li><b>MOLAP:</b> em <b>cubos</b> multidimensionais, com resumos prontos.</li><li><b>HOLAP:</b> <b>mistura</b> os dois.</li></ul>` }
  ],
  bizus: ['OLTP opera; OLAP analisa.', 'Inmon desce; Kimball sobe.', 'No ETL, arruma antes de guardar.', 'Fato mede; dimensão descreve.', 'Down detalha; up resume.'],
  jogos: [
    { id: 'wb-j1', tipo: 'liga', t: 'OLTP ou OLAP?', op: ['OLTP', 'OLAP'], itens: [
      { q: 'Registrar o pagamento de uma guia', r: 0, e: 'É operação do dia a dia.' }, { q: 'Comparar a arrecadação de dez anos', r: 1, e: 'É análise de histórico.' }] },
    { id: 'wb-j2', tipo: 'liga', t: 'Qual característica do DW?', op: ['Integrado', 'Não volátil', 'Variável no tempo'], itens: [
      { q: '“M” e “Masc.” viram um só código', r: 0, e: 'As fontes seguem um padrão.' }, { q: 'O dado carregado não é apagado', r: 1, e: 'Ele permanece estável.' }, { q: 'Guarda dados de vários anos', r: 2, e: 'Mantém o histórico.' }] },
    { id: 'wb-j3', tipo: 'liga', t: 'Qual é a etapa do ETL?', op: ['Extrair', 'Transformar', 'Carregar'], itens: [
      { q: 'Ler os dados do sistema de vendas', r: 0, e: 'Busca na fonte.' }, { q: 'Padronizar as datas', r: 1, e: 'Arruma o dado.' }, { q: 'Gravar no DW', r: 2, e: 'Põe no destino.' }] },
    { id: 'wb-j4', tipo: 'liga', t: 'Vai no fato ou na dimensão?', op: ['Fato', 'Dimensão'], itens: [
      { q: 'Quantidade vendida', r: 0, e: 'É uma medida.' }, { q: 'Cor do produto', r: 1, e: 'É uma descrição.' }] },
    { id: 'wb-j5', tipo: 'liga', t: 'Qual é a operação?', op: ['Drill down', 'Roll up', 'Pivot'], itens: [
      { q: 'De trimestre para dia', r: 0, e: 'Ganhou detalhe.' }, { q: 'De dia para ano', r: 1, e: 'Perdeu detalhe.' }, { q: 'Trocar linhas por colunas', r: 2, e: 'Girou os eixos.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['sis', 'BI e tipos de sistema'], ['dw', 'Data Warehouse e Data Mart'], ['etl', 'ETL, ELT e Data Lake'], ['fat', 'Fatos, dimensões e esquemas'], ['ola', 'Operações OLAP']],
  tec: [],
  cards: [
    { id: 'wb-c1', f: 'OLTP × OLAP?', v: '• OLTP: <b>opera</b> o dia a dia<br>• OLAP: <b>analisa</b>' },
    { id: 'wb-c2', f: 'Quais são as 4 características do DW?', v: '• Por assunto<br>• Integrado<br>• Variável no tempo<br>• Não volátil' },
    { id: 'wb-c3', f: 'O que é DW não volátil?', v: 'O dado carregado <b>não é alterado nem apagado</b>, em regra' },
    { id: 'wb-c4', f: 'O que é Data Mart?', v: 'Parte do DW para <b>um setor ou assunto</b>' },
    { id: 'wb-c5', f: 'Inmon × Kimball?', v: '• Inmon: começa pelo <b>DW</b><br>• Kimball: começa pelos <b>Data Marts</b>' },
    { id: 'wb-c6', f: 'ETL × ELT?', v: '• ETL: transforma <b>antes</b> de carregar<br>• ELT: transforma <b>depois</b>' },
    { id: 'wb-c7', f: 'O que se faz na transformação?', v: '<b>Limpar</b>, padronizar e combinar' },
    { id: 'wb-c8', f: 'O que é staging area?', v: 'Área <b>temporária</b> entre a fonte e o DW' },
    { id: 'wb-c9', f: 'O que guarda o Data Lake?', v: 'Dados <b>brutos</b>, de qualquer formato' },
    { id: 'wb-c10', f: 'Fato × dimensão?', v: '• Fato: <b>medidas</b><br>• Dimensão: <b>descrições</b>' },
    { id: 'wb-c11', f: 'Estrela × floco de neve?', v: 'No floco, as dimensões são <b>normalizadas</b>' },
    { id: 'wb-c12', f: 'O que é granularidade?', v: 'Nível de <b>detalhe</b> dos dados' },
    { id: 'wb-c13', f: 'Drill down × roll up?', v: '• Down: <b>mais</b> detalhe<br>• Up: <b>menos</b> detalhe' },
    { id: 'wb-c14', f: 'Slice × dice?', v: '• Slice: fixa <b>um valor</b><br>• Dice: filtra <b>várias</b> dimensões' },
    { id: 'wb-c15', f: 'O que faz o pivot?', v: '<b>Gira</b> os eixos do cubo' },
    { id: 'wb-c16', f: 'ROLAP × MOLAP?', v: '• ROLAP: banco <b>relacional</b><br>• MOLAP: <b>cubos</b>' },
    { id: 'wb-c17', f: 'O que é medida semiaditiva?', v: 'Só se soma em <b>algumas</b> dimensões<br>Ex.: saldo de conta' }
  ],
  questoes: [
    { id: 'wb-ce01', b: 'Cebraspe', tipo: 'CE', s: 'sis', d: 2, k: 'wb-c1', pg: 'i', q: 'Os sistemas OLTP são voltados à análise de dados históricos.', gab: 'E', x: ['à análise de dados históricos', 'às operações do dia a dia'], com: '<b>O correto seria:</b> a análise de dados históricos cabe ao <b>OLAP</b>.' },
    { id: 'wb-ce02', b: 'Cebraspe', tipo: 'CE', s: 'dw', d: 3, k: 'wb-c3', q: 'Dizer que o Data Warehouse é não volátil significa que os dados carregados, em regra, não são alterados nem apagados.', gab: 'C', com: 'As novas cargas <b>acrescentam</b> dados.' },
    { id: 'wb-ce03', b: 'Cebraspe', tipo: 'CE', s: 'dw', d: 3, k: 'wb-c5', pg: 'c', q: 'A abordagem que começa pelos Data Marts, de baixo para cima, é atribuída a Inmon.', gab: 'E', x: ['Inmon', 'Kimball'], com: '<b>O correto seria:</b> Inmon começa pelo <b>Data Warehouse</b> da organização.' },
    { id: 'wb-ce04', b: 'Cebraspe', tipo: 'CE', s: 'etl', d: 2, k: 'wb-c6', q: 'No ELT, os dados são carregados no destino antes de serem transformados.', gab: 'C', com: 'A ordem das letras mostra: <b>L antes de T</b>.' },
    { id: 'wb-ce05', b: 'Cebraspe', tipo: 'CE', s: 'etl', d: 3, k: 'wb-c9', pg: 'x', q: 'O Data Lake armazena somente dados já tratados e estruturados.', gab: 'E', x: ['somente dados já tratados e estruturados', 'dados brutos, em diversos formatos'], com: '<b>O correto seria:</b> o dado já tratado é típico do <b>Data Warehouse</b>.' },
    { id: 'wb-ce06', b: 'Cebraspe', tipo: 'CE', s: 'fat', d: 2, k: 'wb-c10', q: 'Na modelagem multidimensional, as medidas numéricas do negócio ficam na tabela fato.', gab: 'C', com: 'As <b>descrições</b> ficam nas dimensões.' },
    { id: 'wb-ce07', b: 'Cebraspe', tipo: 'CE', s: 'fat', d: 3, k: 'wb-c11', pg: 'i', q: 'No esquema floco de neve, as tabelas de dimensão são desnormalizadas.', gab: 'E', x: ['desnormalizadas', 'normalizadas'], com: '<b>O correto seria:</b> as dimensões sem normalização são do esquema <b>estrela</b>.' },
    { id: 'wb-ce08', b: 'Cebraspe', tipo: 'CE', s: 'ola', d: 2, k: 'wb-c13', q: 'Passar da visão das vendas por ano para a visão das vendas por mês é uma operação de drill down.', gab: 'C', com: 'O nível de <b>detalhe</b> aumentou.' },
    { id: 'wb-ce09', b: 'Cebraspe', tipo: 'CE', s: 'ola', d: 3, k: 'wb-c16', q: 'Na arquitetura ROLAP, os dados analisados ficam armazenados em banco de dados relacional.', gab: 'C', com: 'Já o <b>MOLAP</b> usa cubos multidimensionais.' },
    { id: 'wb-fgv01', b: 'FGV', tipo: 'ME', s: 'dw', d: 3, k: 'wb-c2', pg: 'ccc-c', q: 'Um órgão recebeu dados de três sistemas. Em um, a situação do contribuinte era “A”; em outro, “ativo”; no terceiro, “1”. No Data Warehouse, tudo passou a usar um só código. A característica atendida foi a de ser:',
      alt: ['não volátil;', 'variável no tempo;', 'orientado por assunto;', 'integrado;', 'normalizado.'], gab: 3, com: 'Fontes diferentes passaram a seguir um <b>padrão único</b>.', ex: ['Ela trata da permanência do dado.', 'Ela trata do histórico.', 'Ela trata dos temas do negócio.', '', 'Não é uma das quatro características do DW.'] },
    { id: 'wb-fgv02', b: 'FGV', tipo: 'ME', s: 'etl', d: 3, k: 'wb-c7', pg: 'c-ccc', q: 'Durante a carga de um Data Warehouse, uma rotina corrige datas em formatos diferentes e elimina cadastros repetidos. Essa atividade faz parte da etapa de:',
      alt: ['extração;', 'transformação;', 'carga;', 'visualização;', 'mineração.'], gab: 1, com: 'É a hora de <b>limpar e padronizar</b>.', ex: ['Ela busca os dados nas fontes.', '', 'Ela grava no destino.', 'Ela mostra os dados ao usuário.', 'Ela procura padrões nos dados.'] },
    { id: 'wb-fgv03', b: 'FGV', tipo: 'ME', s: 'fat', d: 3, k: 'wb-c10', pg: 'cccc-', q: 'Em um modelo estrela sobre vendas, o analista precisa decidir onde ficará o campo “valor vendido”. Ele deve ficar:',
      alt: ['na dimensão Tempo;', 'na dimensão Produto;', 'na dimensão Loja;', 'na staging area;', 'na tabela fato.'], gab: 4, com: 'É uma <b>medida</b>, que será somada e comparada.', ex: ['Ela descreve as datas.', 'Ela descreve o produto.', 'Ela descreve a loja.', 'Ela é só uma área de passagem.', ''] },
    { id: 'wb-fgv04', b: 'FGV', tipo: 'ME', s: 'ola', d: 3, k: 'wb-c14', pg: 'cc-cc', q: 'Em um cubo com produto, loja e ano, a gestora fixou apenas o ano de 2026 e analisou todos os produtos em todas as lojas. A operação feita foi:',
      alt: ['drill down;', 'roll up;', 'slice;', 'pivot;', 'dice.'], gab: 2, com: 'Fixou <b>um valor</b> de uma só dimensão.', ex: ['Ela aumenta o detalhe.', 'Ela diminui o detalhe.', '', 'Ela gira os eixos.', 'Ela filtra várias dimensões.'] },
    { id: 'wb-fgv05', b: 'FGV', tipo: 'ME', s: 'fat', d: 3, k: 'wb-c12', pg: '-cccc', q: 'Dois Data Warehouses guardam vendas. O primeiro tem uma linha por produto e por dia. O segundo tem uma linha por produto e por mês. Em relação ao segundo, o primeiro permite:',
      alt: ['análise mais detalhada no tempo;', 'análise menos detalhada no tempo;', 'o mesmo detalhe no tempo;', 'só consultas por ano;', 'guardar menos linhas.'], gab: 0, com: 'Por dia, há <b>mais detalhe</b> do que por mês.', ex: ['', 'O dia é mais detalhado do que o mês.', 'Os níveis são diferentes.', 'Do dia se chega ao mês e ao ano.', 'Mais detalhe costuma exigir mais linhas.'] },
    { id: 'wb-fgv06', b: 'FGV', tipo: 'ME', s: 'fat', d: 3, k: 'wb-c17', pg: 'rrr-r', q: 'Uma conta teve saldo de R$ 100 em janeiro, R$ 100 em fevereiro e R$ 100 em março, sem movimentos. Um relatório somou os três e mostrou saldo de R$ 300. O erro ocorreu porque o saldo:',
      alt: ['só pode ser guardado em dimensão;', 'não pode ser somado entre contas diferentes;', 'precisa ser gravado como texto;', 'não deve ser somado ao longo do tempo;', 'só existe em sistemas OLTP.'], gab: 3, com: 'O saldo é medida <b>semiaditiva</b>.', ex: ['O saldo é medida e fica no fato.', 'Entre contas, na mesma data, a soma é possível.', 'O saldo é número.', '', 'Ele também pode estar no DW.'] },
    { id: 'wb-fgv07', b: 'FGV', tipo: 'ME', s: 'sis', d: 3, k: 'wb-c1', pg: 'c-ccc', q: 'Uma secretaria quer comparar a arrecadação de dez anos, por região e por tributo, sem atrapalhar o sistema que emite guias. A solução mais adequada é usar:',
      alt: ['o próprio sistema de emissão, de tipo OLTP;', 'um Data Warehouse, com ferramentas OLAP;', 'uma planilha por guia emitida;', 'a staging area como fonte dos relatórios;', 'um backup do sistema.'], gab: 1, com: 'É ambiente <b>separado</b>, próprio para análise.', ex: ['A consulta pesada atrapalharia a emissão.', '', 'Não integra os dados.', 'Ela é só uma área de passagem.', 'Ele serve para recuperar dados perdidos.'] },
    { id: 'wb-fcc01', b: 'FCC', tipo: 'ME', s: 'dw', d: 2, k: 'wb-c4', pg: 'cccc-', q: 'O subconjunto do Data Warehouse voltado a um setor ou assunto específico é o',
      alt: ['metadado.', 'Data Lake.', 'OLTP.', 'ETL.', 'Data Mart.'], gab: 4, com: 'Exemplo: um só para o setor de <b>compras</b>.', ex: ['É dado sobre outro dado.', 'Ele guarda dados brutos.', 'É o sistema do dia a dia.', 'É o processo de carga.', ''] },
    { id: 'wb-fcc02', b: 'FCC', tipo: 'ME', s: 'etl', d: 2, k: 'wb-c6', pg: 'cc-cc', q: 'As etapas do ETL ocorrem na seguinte ordem:',
      alt: ['carga, extração e transformação.', 'transformação, extração e carga.', 'extração, transformação e carga.', 'extração, carga e transformação.', 'carga, transformação e extração.'], gab: 2, com: 'As letras vêm do inglês: <b>extract, transform, load</b>.', ex: ['A carga é a última.', 'A extração é a primeira.', '', 'Essa é a ordem do ELT.', 'A ordem está invertida.'] },
    { id: 'wb-fcc03', b: 'FCC', tipo: 'ME', s: 'etl', d: 2, k: 'wb-c8', pg: '-cccc', q: 'A área temporária onde os dados ficam entre as fontes e o Data Warehouse é chamada de',
      alt: ['staging area.', 'cubo.', 'dimensão.', 'tabela fato.', 'Data Mart.'], gab: 0, com: 'Nela, os dados <b>esperam</b> ou passam pelo tratamento.', ex: ['', 'Ele organiza os dados para análise.', 'Ela guarda as descrições.', 'Ela guarda as medidas.', 'Ele atende a um setor.'] },
    { id: 'wb-fcc04', b: 'FCC', tipo: 'ME', s: 'fat', d: 2, k: 'wb-c11', pg: 'ccc-c', q: 'O esquema com uma tabela fato no centro, ligada diretamente a dimensões não normalizadas, é o',
      alt: ['hierárquico.', 'floco de neve.', 'em rede.', 'estrela.', 'orientado a objetos.'], gab: 3, com: 'O desenho lembra uma <b>estrela</b>.', ex: ['Ele tem forma de árvore.', 'As dimensões são normalizadas.', 'Não é esquema dimensional.', '', 'Não é esquema dimensional.'] },
    { id: 'wb-fcc05', b: 'FCC', tipo: 'ME', s: 'ola', d: 2, k: 'wb-c13', pg: 'c-ccc', q: 'A operação OLAP que resume os dados, como ao passar de cidade para Estado, é o',
      alt: ['drill down.', 'roll up.', 'pivot.', 'slice.', 'dice.'], gab: 1, com: 'O nível de detalhe <b>diminui</b>.', ex: ['Ela aumenta o detalhe.', '', 'Ela gira os eixos.', 'Ela fixa um valor.', 'Ela filtra várias dimensões.'] },
    { id: 'wb-fcc06', b: 'FCC', tipo: 'ME', s: 'ola', d: 2, k: 'wb-c15', pg: 'cccc-', q: 'A operação OLAP que troca a posição dos eixos, como linhas por colunas, é o',
      alt: ['dice.', 'slice.', 'drill down.', 'roll up.', 'pivot.'], gab: 4, com: 'Muda a <b>visão</b>, sem mudar os dados.', ex: ['Ela filtra várias dimensões.', 'Ela fixa um valor.', 'Ela aumenta o detalhe.', 'Ela diminui o detalhe.', ''] },
    { id: 'wb-fcc07', b: 'FCC', tipo: 'ME', s: 'dw', d: 3, k: 'wb-c2', pg: 'rr-rr', q: 'É característica do Data Warehouse',
      alt: ['guardar só os dados do dia.', 'ser alterado a cada operação do usuário.', 'ser orientado por assunto.', 'manter cada fonte em seu formato original.', 'substituir o sistema que registra as vendas.'], gab: 2, com: 'As outras são: <b>integrado</b>, variável no tempo e não volátil.', ex: ['Ele guarda o histórico.', 'Ele é não volátil.', '', 'Ele é integrado.', 'Ele serve para análise.'] },
    { id: 'wb-fcc08', b: 'FCC', tipo: 'ME', s: 'sis', d: 1, k: 'wb-c1', pg: '-rrrr', q: 'As ferramentas OLAP servem principalmente para',
      alt: ['analisar dados por várias dimensões.', 'criar senhas de usuários.', 'fazer cópia de segurança.', 'registrar vendas no caixa.', 'enviar mensagens.'], gab: 0, com: 'Elas permitem ver os dados por <b>vários ângulos</b>.', ex: ['', 'Não é função do OLAP.', 'Não é função do OLAP.', 'É função de sistema OLTP.', 'Não é função do OLAP.'] }
  ]
});
