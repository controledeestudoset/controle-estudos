/* Central de Estudos — Contabilidade Geral › Ativo intangível. Conteúdo autoral; ids FIXOS. */
(() => {
const S = 'https://www.planalto.gov.br/ccivil_03/leis/l6404compilada.htm';
centralAdd({
  id: 'cg-intangivel', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Lei 6.404/1976, arts. 179 e 183, conferidos no Planalto; CPC 04 (NBC TG 04), em resumo nosso; exemplos e questões próprios',
  resumo: [
    { t: '👻 O que é um intangível', ini: 'é um bem que não se toca, mas que a empresa controla e que gera benefício.', h: `
      <p><b>Três testes:</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Teste</th><th>Pergunta</th></tr></thead><tbody>
      <tr><td><b>Identi&shy;ficável</b></td><td>Dá para <b>separar</b> e vender? Ou vem de <b>contrato</b> ou lei?</td></tr>
      <tr><td><b>Contro&shy;lado</b></td><td>A empresa fica com os <b>benefícios</b>?</td></tr>
      <tr><td>Traz <b>benefício</b></td><td>Vai gerar receita ou <b>economia</b>?</td></tr></tbody></table></div>
      <p><b>Basta um caminho</b> no primeiro teste: ser separável <b>ou</b> vir de contrato ou lei.</p>
      <p><b>Exemplos:</b> marca comprada, patente, software, licença, direito de franquia.</p>
      <p><b>Equipe bem treinada não entra.</b> Em regra, a empresa não <b>controla</b> as pessoas: elas podem sair.</p>` },
    { t: '🛍️ Quando a empresa compra', ini: 'o custo segue a mesma lógica do imobilizado: tudo para deixar pronto para uso.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Entra no custo</th><th>Não entra</th></tr></thead><tbody>
      <tr><td><b>Preço</b>, menos descontos</td><td>Imposto que se <b>recupera</b></td></tr>
      <tr><td>Imposto <b>não</b> recu&shy;perável</td><td><b>Treina&shy;mento</b></td></tr>
      <tr><td>Adaptação e <b>testes</b></td><td><b>Propa&shy;ganda</b></td></tr>
      <tr><td><b>Honorários</b> ligados à compra</td><td>Gastos <b>admi&shy;nistrativos</b></td></tr></tbody></table></div>
      <p><b>Exemplo:</b> licença de 20.000, imposto não recuperável de 1.000, adaptação de 3.000 e curso para a equipe de 2.000. Custo: 20.000 + 1.000 + 3.000 = <b>24.000</b>. O curso é <b>despesa</b>.</p>` },
    { t: '🔬 Quando a empresa cria', ini: 'separe o projeto em duas fases.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Fase</th><th>O que é</th><th>Vai para</th></tr></thead><tbody>
      <tr><td><b>Pesquisa</b></td><td><b>Buscar</b> conhe&shy;cimento</td><td><b>Despesa</b></td></tr>
      <tr><td><b>Desenvol&shy;vimento</b></td><td><b>Aplicar</b> em um produto</td><td><b>Ativo</b>, se cumprir os requisitos</td></tr></tbody></table></div>
      <p><b>Requisitos do desenvolvimento.</b> A empresa mostra que:</p>
      <ul><li>é <b>viável</b> terminar;</li><li>tem <b>intenção</b> e <b>recursos</b> para isso;</li><li>pode <b>usar ou vender</b>;</li><li>haverá <b>benefício</b>;</li><li>consegue <b>medir</b> os gastos.</li></ul>
      <p><b>Não dá para separar as fases?</b> Tudo é <b>pesquisa</b>.</p>
      <p><b>Já virou despesa?</b> O gasto <b>não volta</b> para o ativo depois.</p>` },
    { t: '⏳ Vida útil e amortização', ini: 'a pergunta é se dá para prever até quando o ativo vai render.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Vida útil</th><th>Amortiza?</th><th>Teste de perda</th></tr></thead><tbody>
      <tr><td><b>Definida</b></td><td><b>Sim</b></td><td>Se houver sinal</td></tr>
      <tr><td><b>Indefinida</b></td><td><b>Não</b></td><td><b>Todo ano</b></td></tr></tbody></table></div>
      <p><b>Indefinida não é infinita.</b> Só não dá para prever o fim.</p>
      <p><b>Prazo do contrato:</b> a vida útil <b>não passa</b> dele, mas pode ser <b>menor</b>, se a empresa for usar por menos tempo.</p>
      <p><b>Valor residual:</b> em regra, <b>zero</b>.</p>
      <p><b>Método:</b> o que mostrar melhor o consumo. Na <b>dúvida</b>, o <b>linear</b>.</p>
      <p><b>Começa</b> quando o ativo está <b>disponível</b> para uso.</p>` },
    { t: '🚫 O que nunca entra', ini: 'alguns itens valem muito, mas não vão para o balanço.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Item</th><th>Comprado</th><th>Criado dentro</th></tr></thead><tbody>
      <tr><td><b>Marca</b></td><td><b>Ativo</b></td><td><b>Despesa</b></td></tr>
      <tr><td><b>Lista de clientes</b></td><td><b>Ativo</b></td><td><b>Despesa</b></td></tr>
      <tr><td><b>Ágio</b> (<i>goodwill</i>)</td><td><b>Ativo</b></td><td><b>Não</b> se registra</td></tr></tbody></table></div>
      <p><b>Por quê?</b> No que é criado dentro, não dá para <b>separar</b> o gasto com a marca do gasto com o negócio todo.</p>
      <p><b>Também são despesa:</b></p>
      <ul><li><b>publicidade</b>;</li><li>gastos para <b>abrir</b> a empresa;</li><li><b>treinamento</b>;</li><li><b>mudança</b> ou reorganização.</li></ul>
      <p><b>O ágio comprado</b> aparece na compra de outro <b>negócio</b>. Pelas normas contábeis, ele <b>não</b> se amortiza.</p>` }
  ],
  bizus: ['Separa ou tem contrato? É identificável.', 'Curso e propaganda: despesa.', 'Pesquisa é despesa; desenvolvimento pode ser ativo.', 'Indefinida: não amortiza, mas testa todo ano.', 'Marca da casa não vai para o balanço.'],
  jogos: [
    { id: 'jl-j1', tipo: 'liga', t: 'É intangível da empresa?', op: ['É', 'Não é'], itens: [
      { q: 'Funcionários talentosos', r: 1, e: 'A empresa não controla as pessoas.' }, { q: 'Patente comprada', r: 0, e: 'É um direito controlado.' }] },
    { id: 'jl-j2', tipo: 'liga', t: 'Entra no custo do software?', op: ['Entra', 'Não entra'], itens: [
      { q: 'Curso para os usuários', r: 1, e: 'É despesa.' }, { q: 'Imposto não recuperável', r: 0, e: 'Faz parte do preço pago.' }] },
    { id: 'jl-j3', tipo: 'liga', t: 'Pesquisa ou desenvolvimento?', op: ['Pesquisa', 'Desenvolvimento'], itens: [
      { q: 'Construir e testar um protótipo', r: 1, e: 'Aplica o que já se descobriu.' }, { q: 'Procurar um conhecimento novo', r: 0, e: 'Ainda não há produto.' }] },
    { id: 'jl-j4', tipo: 'liga', t: 'Amortiza?', op: ['Amortiza', 'Não amortiza'], itens: [
      { q: 'Marca com vida útil indefinida', r: 1, e: 'Faz o teste todo ano.' }, { q: 'Licença de 5 anos', r: 0, e: 'Tem prazo certo.' }] },
    { id: 'jl-j5', tipo: 'liga', t: 'Ativo ou despesa?', op: ['Ativo', 'Despesa'], itens: [
      { q: 'Marca criada pela própria empresa', r: 1, e: 'Não se separa do negócio.' }, { q: 'Marca comprada de outra empresa', r: 0, e: 'Tem custo conhecido.' }] }
  ],
  fonte: {
    l179: { r: 'Lei 6.404/1976, art. 179, VI', u: S, t: 'VI – no <b>intangível</b>: os direitos que tenham por objeto <b>bens incorpóreos</b> destinados à manutenção da companhia ou exercidos com essa finalidade, inclusive o <b>fundo de comércio adquirido</b>.' },
    l183: { r: 'Lei 6.404/1976, art. 183, VII e § 2º, b', u: S, t: 'VII – os direitos classificados no intangível, pelo <b>custo incorrido na aquisição deduzido</b> do saldo da respectiva conta de <b>amortização</b>; […] § 2º […] b) <b>amortização</b>, quando corresponder à perda do valor do capital aplicado na aquisição de direitos da propriedade industrial ou comercial e quaisquer outros com existência ou exercício de <b>duração limitada</b>, ou cujo objeto sejam bens de utilização por <b>prazo legal ou contratualmente limitado</b>;' }
  },
  lei: [['l179'], [], [], ['l183'], ['l179']],
  subs: [['oqe', 'O que é'], ['com', 'Comprado'], ['ger', 'Criado pela empresa'], ['vid', 'Vida útil e amortização'], ['nun', 'O que não entra']],
  tec: [],
  cards: [
    { id: 'jl-c1', f: 'Quando o intangível é identificável?', v: 'Se é <b>separável</b> ou vem de <b>contrato</b> ou lei' },
    { id: 'jl-c2', f: 'Equipe treinada é intangível?', v: 'Em regra, <b>não</b><br>Falta controle' },
    { id: 'jl-c3', f: 'O que entra no custo do intangível comprado?', v: 'Preço, imposto <b>não recuperável</b> e preparo' },
    { id: 'jl-c4', f: 'Treinamento e publicidade?', v: 'Sempre <b>despesa</b>' },
    { id: 'jl-c5', f: 'Gasto com pesquisa?', v: '<b>Despesa</b>' },
    { id: 'jl-c6', f: 'Gasto com desenvolvimento?', v: '<b>Ativo</b>, se cumprir todos os requisitos' },
    { id: 'jl-c7', f: 'Não dá para separar pesquisa e desenvolvimento?', v: 'Tudo é <b>pesquisa</b>' },
    { id: 'jl-c8', f: 'Gasto que já virou despesa volta para o ativo?', v: '<b>Não</b>' },
    { id: 'jl-c9', f: 'Vida útil definida × indefinida?', v: '• Definida: <b>amortiza</b><br>• Indefinida: <b>testa</b> todo ano' },
    { id: 'jl-c10', f: 'Contrato de 10 anos, uso previsto de 6?', v: 'Amortiza em <b>6</b>' },
    { id: 'jl-c11', f: 'Valor residual do intangível?', v: 'Em regra, <b>zero</b>' },
    { id: 'jl-c12', f: 'Quando começa a amortização?', v: 'Quando está <b>disponível</b> para uso' },
    { id: 'jl-c13', f: 'Marca criada pela própria empresa?', v: '<b>Despesa</b>' },
    { id: 'jl-c14', f: 'Ágio criado dentro da empresa?', v: '<b>Não</b> se registra' },
    { id: 'jl-c15', f: 'Ágio comprado amortiza?', v: 'Pelas normas contábeis, <b>não</b>' }
  ],
  questoes: [
    { id: 'jl-ce01', b: 'Cebraspe', tipo: 'CE', s: 'oqe', d: 3, k: 'jl-c1', q: 'Um direito que nasce de contrato pode ser identificável mesmo que não possa ser vendido em separado.', gab: 'C', com: 'Basta <b>um</b> dos dois caminhos: ser separável ou vir de contrato ou lei.' },
    { id: 'jl-ce02', b: 'Cebraspe', tipo: 'CE', s: 'com', d: 3, k: 'jl-c3', q: 'O imposto não recuperável pago na compra de uma licença faz parte do custo do intangível.', gab: 'C', com: 'A lógica é a mesma do <b>imobilizado</b>.' },
    { id: 'jl-ce03', b: 'Cebraspe', tipo: 'CE', s: 'ger', d: 2, k: 'jl-c5', pg: 'i', q: 'Os gastos da fase de pesquisa de um projeto interno são registrados como ativo intangível.', gab: 'E', x: ['ativo intangível', 'despesa'], com: '<b>O correto seria:</b> nessa fase, ainda não se pode mostrar que haverá <b>benefício</b>.' },
    { id: 'jl-ce04', b: 'Cebraspe', tipo: 'CE', s: 'ger', d: 3, k: 'jl-c8', pg: 'x', q: 'O gasto de projeto interno já lançado como despesa pode ser levado ao ativo quando o produto der certo.', gab: 'E', x: ['pode ser levado', 'não pode ser levado'], com: '<b>O correto seria:</b> o que virou despesa <b>não volta</b>.' },
    { id: 'jl-ce05', b: 'Cebraspe', tipo: 'CE', s: 'vid', d: 3, k: 'jl-c9', q: 'O intangível com vida útil indefinida não é amortizado, mas passa por teste de recuperação todos os anos.', gab: 'C', com: 'O teste vale <b>mesmo sem</b> sinal de perda.' },
    { id: 'jl-ce06', b: 'Cebraspe', tipo: 'CE', s: 'vid', d: 3, k: 'jl-c10', pg: 't', q: 'Se o contrato dá direito de uso por 10 anos, mas a empresa só vai usar por 6, a amortização é feita em 10 anos.', gab: 'E', x: ['feita em 10 anos', 'feita em 6 anos'], com: '<b>O correto seria:</b> o contrato é o <b>máximo</b>, e o uso previsto é menor.' },
    { id: 'jl-ce07', b: 'Cebraspe', tipo: 'CE', s: 'oqe', d: 3, k: 'jl-c2', q: 'A habilidade da equipe, em regra, não é reconhecida como intangível, porque a empresa não controla os benefícios que ela traz.', gab: 'C', com: 'As pessoas podem <b>sair</b>.' },
    { id: 'jl-ce08', b: 'Cebraspe', tipo: 'CE', s: 'nun', d: 3, k: 'jl-c14', q: 'O ágio por rentabilidade futura gerado pela própria empresa não é reconhecido como ativo.', gab: 'C', com: 'Só o <b>comprado</b>, junto com um negócio, é registrado.' },
    { id: 'jl-ce09', b: 'Cebraspe', tipo: 'CE', s: 'nun', d: 3, k: 'jl-c13', pg: 'c', q: 'Uma empresa que gastou anos para tornar sua marca famosa deve registrar esses gastos no intangível.', gab: 'E', x: ['deve registrar', 'não deve registrar'], com: '<b>O correto seria:</b> a marca <b>criada dentro</b> da empresa não vai para o balanço.' },
    { id: 'jl-fgv01', b: 'FGV', tipo: 'ME', s: 'com', d: 3, k: 'jl-c3', pg: 'ccc-c', q: 'Uma clínica comprou um software por R$ 36.000. Pagou R$ 2.000 de imposto não recuperável, R$ 4.000 para adaptá-lo e R$ 3.000 em curso para a equipe. O valor do intangível é de:',
      alt: ['R$ 36.000;', 'R$ 38.000;', 'R$ 40.000;', 'R$ 42.000;', 'R$ 45.000.'], gab: 3, com: '36.000 + 2.000 + 4.000.', ex: ['Esquece o imposto e a adaptação.', 'Esquece a adaptação.', 'Esquece o imposto.', '', 'Inclui o curso.'] },
    { id: 'jl-fgv02', b: 'FGV', tipo: 'ME', s: 'ger', d: 3, k: 'jl-c6', pg: '-cccc', q: 'Um laboratório gastou R$ 50.000 em pesquisa. No desenvolvimento, gastou R$ 20.000 antes de cumprir os requisitos da norma e R$ 90.000 depois. Pagou ainda R$ 15.000 de propaganda. O intangível deve ser registrado por:',
      alt: ['R$ 90.000;', 'R$ 105.000;', 'R$ 110.000;', 'R$ 160.000;', 'R$ 175.000.'], gab: 0, com: 'Só entra o que foi gasto <b>depois</b> dos requisitos.', ex: ['', 'Inclui a propaganda.', 'Inclui o gasto anterior aos requisitos.', 'Inclui também a pesquisa.', 'Inclui tudo.'] },
    { id: 'jl-fgv03', b: 'FGV', tipo: 'ME', s: 'vid', d: 3, k: 'jl-c10', pg: 'ccc-c', q: 'Uma empresa comprou por R$ 80.000 uma patente com 20 anos de proteção legal. Ela pretende usá-la por 8 anos, sem valor residual. A amortização linear anual é de:',
      alt: ['R$ 2.857;', 'R$ 4.000;', 'R$ 8.000;', 'R$ 10.000;', 'R$ 80.000.'], gab: 3, com: '80.000 ÷ <b>8</b>.', ex: ['Soma os dois prazos e divide por 28.', 'Usa o prazo legal.', 'Usa 10 anos, que não estão no caso.', '', 'Lança tudo em um ano.'] },
    { id: 'jl-fgv04', b: 'FGV', tipo: 'ME', s: 'vid', d: 3, k: 'jl-c12', pg: 'cc-cc', q: 'Uma licença de R$ 30.000, com prazo de 5 anos e sem valor residual, ficou disponível para uso em 1º de setembro. O exercício termina em 31 de dezembro. A amortização linear desse primeiro ano é de:',
      alt: ['R$ 500;', 'R$ 1.500;', 'R$ 2.000;', 'R$ 2.500;', 'R$ 6.000.'], gab: 2, com: 'São <b>4 meses</b> de R$ 500.', ex: ['Conta um só mês.', 'Conta três meses.', '', 'Conta cinco meses.', 'Conta o ano inteiro.'] },
    { id: 'jl-fgv05', b: 'FGV', tipo: 'ME', s: 'nun', d: 3, k: 'jl-c13', pg: 'c-ccc', q: 'Uma rede de cafés tem duas marcas: a que criou há dez anos e a que comprou de um concorrente. Quanto ao intangível, a rede deve:',
      alt: ['registrar as duas pelo valor de mercado;', 'registrar só a marca comprada;', 'registrar as duas pelo gasto com propaganda;', 'deixar as duas fora do balanço;', 'registrar só a marca criada por ela.'], gab: 1, com: 'Só a <b>comprada</b> tem custo separado do negócio.', ex: ['O registro é pelo custo, e a criada fica de fora.', '', 'Propaganda é despesa.', 'A comprada entra.', 'É o contrário.'] },
    { id: 'jl-fgv06', b: 'FGV', tipo: 'ME', s: 'ger', d: 3, k: 'jl-c7', pg: 'cccc-', q: 'Uma empresa criou um aplicativo, mas não consegue dizer quais gastos foram de pesquisa e quais foram de desenvolvimento. A norma manda:',
      alt: ['dividir os gastos em partes iguais;', 'tratar tudo como desenvolvimento;', 'registrar tudo no intangível, com nota explicativa;', 'esperar o lucro do aplicativo para decidir;', 'tratar tudo como pesquisa.'], gab: 4, com: 'Sem separação, vale a fase mais <b>rígida</b>.', ex: ['A norma não aceita essa divisão.', 'Seria a escolha mais favorável, que a norma não permite.', 'A nota não resolve a falta de separação.', 'O gasto é registrado quando ocorre.', ''] },
    { id: 'jl-fgv07', b: 'FGV', tipo: 'ME', s: 'oqe', d: 3, k: 'jl-c1', l: ['l179'], pg: 'cc-cc', q: 'Entre os itens abaixo, atende à definição de ativo intangível de uma editora:',
      alt: ['o talento de seus revisores;', 'a impressora usada na produção;', 'o direito de publicar uma obra, obtido em contrato;', 'os livros à venda;', 'a esperança de vender mais no próximo ano.'], gab: 2, com: 'É um direito <b>contratual</b> que ela controla.', ex: ['A editora não controla as pessoas.', 'É bem corpóreo: imobilizado.', '', 'São estoque.', 'Não é recurso controlado.'] },
    { id: 'jl-fcc01', b: 'FCC', tipo: 'ME', s: 'ger', d: 2, k: 'jl-c5', pg: '-cccc', q: 'Segundo o CPC 04, os gastos com a fase de pesquisa de um projeto interno são',
      alt: ['reconhecidos como despesa quando incorridos.', 'registrados no imobilizado.', 'registrados no intangível.', 'guardados em reserva de lucros.', 'lançados no passivo.'], gab: 0, com: 'A pesquisa vem <b>antes</b> de haver um ativo.', ex: ['', 'Não há bem corpóreo de uso.', 'A pesquisa não gera ativo.', 'Reserva não recebe gastos.', 'Isso registraria uma dívida, e não o gasto.'] },
    { id: 'jl-fcc02', b: 'FCC', tipo: 'ME', s: 'vid', d: 2, k: 'jl-c9', l: ['l183'], pg: 'ccc-c', q: 'O intangível com vida útil definida deve ser',
      alt: ['mantido sempre pelo custo inicial.', 'exaurido.', 'reavaliado para cima todo ano.', 'amortizado.', 'levado a despesa no dia da compra.'], gab: 3, com: 'O custo é dividido pelo <b>tempo</b> de uso.', ex: ['O custo é reduzido pela amortização.', 'A exaustão é de minas e florestas.', 'A reavaliação espontânea é proibida.', '', 'O benefício dura mais de um período.'] },
    { id: 'jl-fcc03', b: 'FCC', tipo: 'ME', s: 'com', d: 3, k: 'jl-c4', pg: 'c-ccc', q: 'Na compra de um software, não entra no custo do ativo',
      alt: ['o preço pago.', 'o treinamento dos usuários.', 'o serviço de instalação.', 'o teste antes do uso.', 'o imposto não recuperável.'], gab: 1, com: 'Ele prepara as <b>pessoas</b>, e não o software.', ex: ['Entra no custo.', '', 'Entra no custo.', 'Entra no custo.', 'Entra no custo.'] },
    { id: 'jl-fcc04', b: 'FCC', tipo: 'ME', s: 'ger', d: 3, k: 'jl-c6', pg: 'cccc-', q: 'Para registrar no ativo os gastos de desenvolvimento, a empresa deve demonstrar, entre outros requisitos,',
      alt: ['que o produto já foi vendido.', 'que o projeto terminou.', 'que não haverá concorrentes.', 'o registro da marca do produto.', 'a viabilidade técnica de concluir o ativo.'], gab: 4, com: 'São requisitos de <b>viabilidade</b>, intenção, recursos, benefício e medida.', ex: ['A venda pode vir depois.', 'O gasto pode ser ativado durante o projeto.', 'A norma não exige isso.', 'A norma não exige isso.', ''] },
    { id: 'jl-fcc05', b: 'FCC', tipo: 'ME', s: 'oqe', d: 2, k: 'jl-c1', l: ['l179'], pg: 'cc-cc', q: 'A Lei 6.404 classifica no intangível os direitos que tenham por objeto bens',
      alt: ['corpóreos destinados à atividade.', 'destinados à venda.', 'incorpóreos destinados à manutenção da companhia.', 'de terceiros guardados na empresa.', 'móveis usados na atividade.'], gab: 2, com: 'É a palavra oposta a <b>corpóreos</b>.', ex: ['São do imobilizado.', 'São do estoque.', '', 'Não são ativos da empresa.', 'São do imobilizado.'] },
    { id: 'jl-fcc06', b: 'FCC', tipo: 'ME', s: 'vid', d: 3, k: 'jl-c11', pg: '-cccc', q: 'Em regra, o valor residual de um intangível com vida útil definida é',
      alt: ['zero.', 'igual à metade do custo.', 'igual ao custo.', 'igual ao lucro esperado.', 'igual ao imposto pago.'], gab: 0, com: 'Há exceção se houver <b>compromisso</b> de compra ou mercado ativo.', ex: ['', 'A norma não usa essa fração.', 'Não haveria nada a amortizar.', 'O lucro não define o residual.', 'O imposto não define o residual.'] },
    { id: 'jl-fcc07', b: 'FCC', tipo: 'ME', s: 'nun', d: 3, k: 'jl-c15', pg: 'ccc-c', q: 'O ágio por rentabilidade futura registrado na compra de um negócio, pelas normas contábeis,',
      alt: ['é amortizado pelo prazo da empresa compradora.', 'é amortizado em cinco anos.', 'é levado a despesa no dia da compra.', 'não é amortizado, e é testado ao menos uma vez por ano.', 'só é testado na venda do negócio.'], gab: 3, com: 'Ele não tem prazo certo, então o <b>teste</b> substitui a amortização.', ex: ['Não há amortização.', 'As normas atuais não permitem.', 'Ele é registrado no ativo.', '', 'O teste é anual.'] },
    { id: 'jl-fcc08', b: 'FCC', tipo: 'ME', s: 'nun', d: 1, k: 'jl-c4', pg: 'c-ccc', q: 'Os gastos com publicidade de um produto são',
      alt: ['parte do custo da marca.', 'despesa.', 'ágio por rentabilidade futura.', 'ativo com vida útil indefinida.', 'redução do patrimônio líquido sem passar pelo resultado.'], gab: 1, com: 'A propaganda <b>nunca</b> vira ativo intangível.', ex: ['A marca criada dentro também não entra.', '', 'O ágio vem da compra de um negócio.', 'Não há ativo.', 'Passam pelo resultado.'] }
  ]
});
})();
