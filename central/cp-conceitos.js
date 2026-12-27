/* Central de Estudos — Contabilidade Pública › Aspectos introdutórios e NBC TSP. Conteúdo autoral; ids FIXOS. */
(() => {
const L = 'https://www.planalto.gov.br/ccivil_03/leis/l4320.htm';
centralAdd({
  id: 'cp-conceitos', revisado: '2026-12-26', conferido: '2026-12-26',
  fontes: 'Lei 4.320/1964, arts. 35, 83, 85, 86 e 89, conferidos no Planalto; NBC TSP Estrutura Conceitual, em resumo nosso, conferida em material de estudo; situações próprias',
  resumo: [
    { t: '🏛️ Para que serve e a quem se aplica', ini: 'a contabilidade pública conta à sociedade o que foi feito com o dinheiro dela. Ela não olha só para o orçamento.', h: `
      <p>Ela mostra os fatos <b>orçamentários</b>, <b>financeiros</b> e <b>patrimoniais</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Quem</th><th>Aplica as NBC TSP?</th></tr></thead><tbody>
      <tr><td>União, estados, DF e municípios</td><td><b>Obrigatório</b></td></tr>
      <tr><td>Autarquias, fundações públicas, fundos e consórcios públicos</td><td><b>Obrigatório</b></td></tr>
      <tr><td>Estatal <b>dependente</b></td><td><b>Obrigatório</b></td></tr>
      <tr><td>Estatal <b>independente</b></td><td><b>Facultativo</b>, em regra</td></tr></tbody></table></div>
      <p><b>Dependente</b> é a estatal que recebe do ente dinheiro para pagar pessoal, custeio ou capital.</p>
      <p><b>Conflito:</b> uma NBC TSP específica prevalece sobre a <b>Estrutura Conceitual</b>.</p>` },
    { t: '👥 Relatórios e usuários', ini: 'o relatório é feito para o público em geral, não para um órgão que quer um dado sob medida.', h: `
      <p>Os <b>relatórios contábeis de propósito geral</b> servem para <b>prestar contas</b> e <b>apoiar decisões</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Usuário</th><th>Exemplos</th></tr></thead><tbody>
      <tr><td><b>Primário</b></td><td>Quem <b>usa os serviços</b>, quem <b>fornece recursos</b> e seus representantes (Legislativo)</td></tr>
      <tr><td><b>Outros</b></td><td>Imprensa, analistas, agências de risco, auditoria</td></tr></tbody></table></div>
      <p>Esses outros podem usar o relatório, mas ele <b>não é feito</b> para as necessidades específicas deles.</p>` },
    { t: '✅ Qualidade da informação', ini: 'uma informação boa importa, é fiel, dá para entender, chega a tempo, permite comparar e pode ser conferida.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Característica</th><th>Ideia</th></tr></thead><tbody>
      <tr><td><b>Relevância</b></td><td>Pode <b>influenciar</b>: confirma ou ajuda a prever</td></tr>
      <tr><td><b>Representação fidedigna</b></td><td><b>Completa</b>, <b>neutra</b> e livre de erro material</td></tr>
      <tr><td><b>Compreensibilidade</b></td><td>O usuário <b>entende</b></td></tr>
      <tr><td><b>Tempestividade</b></td><td>Chega <b>a tempo</b></td></tr>
      <tr><td><b>Comparabilidade</b></td><td>Mostra <b>semelhanças e diferenças</b></td></tr>
      <tr><td><b>Verificabilidade</b></td><td>Pode ser <b>conferida</b></td></tr></tbody></table></div>
      <p><b>Três restrições:</b> <b>materialidade</b>, <b>custo-benefício</b> e <b>equilíbrio</b> entre as características.</p>
      <p><b>Cuidado:</b> usar sempre os mesmos critérios é <b>consistência</b>. Ela ajuda a chegar à comparabilidade.</p>` },
    { t: '🧱 Ativo, passivo e resultado', ini: 'uma praça não dá lucro, mas presta serviço à população. No setor público, isso basta para ela poder ser ativo.', h: `
      <ul><li><b>Ativo:</b> recurso <b>controlado</b> no presente, vindo de evento <b>passado</b>.</li><li><b>Passivo:</b> obrigação <b>presente</b>, vinda de evento <b>passado</b>, cuja extinção deve gerar <b>saída de recursos</b>.</li></ul>
      <p><b>Recurso</b> é o que tem <b>potencial de serviços</b> <b>ou</b> pode gerar <b>benefícios econômicos</b>.</p>
      <p><b>Não são exigidos</b> para haver ativo:</p>
      <ul><li><b>forma física</b>;</li><li><b>propriedade legal</b>. Ela é só um sinal de controle.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Elemento</th><th>Situação líquida</th></tr></thead><tbody>
      <tr><td><b>Receita</b></td><td><b>Aumenta</b>, sem vir de aporte dos proprietários</td></tr>
      <tr><td><b>Despesa</b></td><td><b>Diminui</b>, sem ser distribuição a proprietários</td></tr></tbody></table></div>` },
    { t: '⚖️ Registrar e medir', ini: 'para entrar na demonstração, o item precisa se encaixar na definição e ter um valor confiável.', h: `
      <p><b>Reconhecer exige:</b> atender à <b>definição</b> e poder ser <b>mensurado</b> com as qualidades da informação.</p>
      <p>Saída do item: <b>desreconhecimento</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Bases do ativo</th><th>Bases do passivo</th></tr></thead><tbody>
      <tr><td>Custo histórico</td><td>Custo histórico</td></tr>
      <tr><td>Valor de mercado</td><td>Valor de mercado</td></tr>
      <tr><td><b>Custo de reposição</b> ou substituição</td><td><b>Custo de cumprimento</b> da obrigação</td></tr>
      <tr><td><b>Preço líquido de venda</b></td><td><b>Custo de liberação</b></td></tr>
      <tr><td><b>Valor em uso</b></td><td><b>Preço presumido</b></td></tr></tbody></table></div>
      <p><b>Dois regimes convivem:</b></p>
      <ul><li><b>patrimonial:</b> competência;</li><li><b>orçamentário:</b> receita <b>arrecadada</b> e despesa <b>empenhada</b>.</li></ul>` }
  ],
  bizus: ['Dependente deve; independente escolhe.', 'Propósito geral não é sob medida.', 'Fidedigna é CNL: completa, neutra, livre de erro.', 'Controle vale mais que escritura.', 'Orçamento: arrecadou, empenhou. Patrimônio: competência.'],
  jogos: [
    { id: 'ec-j1', tipo: 'liga', t: 'Aplicar as NBC TSP é obrigatório?', op: ['Obrigatório', 'Facultativo'], itens: [
      { q: 'Município', r: 0, e: 'É entidade do setor público.' }, { q: 'Estatal independente', r: 1, e: 'Em regra, ela está fora do alcance.' }] },
    { id: 'ec-j2', tipo: 'liga', t: 'É usuário primário?', op: ['É', 'Não é'], itens: [
      { q: 'Quem usa os serviços públicos', r: 0, e: 'O relatório é feito para ele.' }, { q: 'Agência de classificação de risco', r: 1, e: 'Pode usar, mas não é o foco.' }] },
    { id: 'ec-j3', tipo: 'liga', t: 'Qual característica?', op: ['Tempestividade', 'Verificabilidade'], itens: [
      { q: 'A informação chega a tempo de ser útil', r: 0, e: 'Dado atrasado perde utilidade.' }, { q: 'Outra pessoa consegue conferir', r: 1, e: 'Observadores podem chegar a um consenso.' }] },
    { id: 'ec-j4', tipo: 'separa', t: 'É preciso para haver ativo?', op: ['Precisa', 'Não precisa'], itens: [
      { q: 'Controle do recurso', r: 0, e: 'Faz parte da definição.' }, { q: 'Forma física', r: 1, e: 'Um intangível pode ser ativo.' }] },
    { id: 'ec-j5', tipo: 'liga', t: 'Base de ativo ou de passivo?', op: ['Ativo', 'Passivo'], itens: [
      { q: 'Valor em uso', r: 0, e: 'Mede o que o bem ainda oferece.' }, { q: 'Custo de liberação', r: 1, e: 'Mede quanto custa se livrar da obrigação.' }] }
  ],
  fonte: {
    e85: { r: 'Lei 4.320/1964, arts. 85, 86 e 89', u: L, t: 'Artigo 85. Os serviços de contabilidade serão organizados de forma a permitirem o acompanhamento da <b>execução orçamentária</b>, o conhecimento da <b>composição patrimonial</b>, a determinação dos <b>custos dos serviços industriais</b>, o levantamento dos <b>balanços gerais</b>, a análise e a interpretação dos <b>resultados econômicos e financeiros</b>.<br>Artigo 86. A escrituração sintética das operações financeiras e patrimoniais efetuar-se-á pelo método das <b>partidas dobradas</b>.<br>Artigo 89. A contabilidade evidenciará os fatos ligados à administração <b>orçamentária, financeira patrimonial e industrial</b>.' },
    e83: { r: 'Lei 4.320/1964, art. 83', u: L, t: 'Artigo 83. A contabilidade evidenciará perante a Fazenda Pública a situação de <b>todos quantos, de qualquer modo, arrecadem receitas, efetuem despesas, administrem ou guardem bens</b> a ela pertencentes ou confiados.' },
    e35: { r: 'Lei 4.320/1964, art. 35', u: L, t: 'Artigo 35. Pertencem ao exercício financeiro: I - as receitas nêle <b>arrecadadas</b>; II - as despesas nêle legalmente <b>empenhadas</b>.' }
  },
  lei: [['e85', 'e83'], [], [], [], ['e35']],
  subs: [['alc', 'Finalidade e alcance'], ['usu', 'Relatórios e usuários'], ['qua', 'Características qualitativas'], ['ele', 'Elementos'], ['rec', 'Reconhecimento e mensuração']],
  tec: [],
  cards: [
    { id: 'ec-c1', f: 'NBC TSP: estatal dependente × independente?', v: '• Dependente: <b>obrigatório</b><br>• Independente: <b>facultativo</b>, em regra' },
    { id: 'ec-c2', f: 'Estrutura Conceitual × NBC TSP específica?', v: 'Prevalece a <b>específica</b>' },
    { id: 'ec-c3', f: 'Para que servem os relatórios de propósito geral?', v: '• <b>Prestar contas</b><br>• <b>Apoiar decisões</b>' },
    { id: 'ec-c4', f: 'Quem são os usuários primários?', v: '• Quem <b>usa serviços</b><br>• Quem <b>fornece recursos</b><br>• Seus <b>representantes</b>' },
    { id: 'ec-c5', f: 'Representação fidedigna?', v: '<b>Completa, neutra</b> e livre de erro material' },
    { id: 'ec-c6', f: 'Comparabilidade × consistência?', v: '• Comparabilidade: <b>objetivo</b><br>• Consistência: <b>meio</b>' },
    { id: 'ec-c7', f: 'Quais são as três restrições?', v: '• <b>Materialidade</b><br>• <b>Custo-benefício</b><br>• <b>Equilíbrio</b>' },
    { id: 'ec-c8', f: 'O que é ativo no setor público?', v: 'Recurso <b>controlado</b> no presente, de evento <b>passado</b>' },
    { id: 'ec-c9', f: 'O bem precisa gerar caixa para ser ativo?', v: '<b>Não</b><br>Basta o potencial de serviços' },
    { id: 'ec-c10', f: 'Propriedade legal é essencial ao ativo?', v: '<b>Não</b><br>É só sinal de controle' },
    { id: 'ec-c11', f: 'Bases só do passivo?', v: '• Custo de <b>cumprimento</b><br>• Custo de <b>liberação</b><br>• Preço <b>presumido</b>' },
    { id: 'ec-c12', f: 'Regime orçamentário × patrimonial?', v: '• Orçamentário: <b>arrecadação</b> e <b>empenho</b><br>• Patrimonial: <b>competência</b>' },
    { id: 'ec-c13', f: 'O que é passivo?', v: 'Obrigação <b>presente</b>, de evento passado, que exige <b>saída de recursos</b>' },
    { id: 'ec-c14', f: 'Existe limite único de materialidade?', v: '<b>Não</b><br>Depende da natureza e do valor' },
    { id: 'ec-c15', f: 'O que torna a informação relevante?', v: 'Valor <b>confirmatório</b>, <b>preditivo</b> ou ambos' }
  ],
  questoes: [
    { id: 'ec-ce01', b: 'Cebraspe', tipo: 'CE', s: 'alc', d: 2, k: 'ec-c1', pg: 'x', q: 'A aplicação da NBC TSP Estrutura Conceitual é facultativa para as empresas estatais dependentes.', gab: 'E', x: ['facultativa', 'obrigatória'], com: '<b>O correto seria:</b> a norma as inclui entre as <b>entidades do setor público</b>. A aplicação é facultativa, em regra, para as independentes.' },
    { id: 'ec-ce02', b: 'Cebraspe', tipo: 'CE', s: 'alc', d: 3, k: 'ec-c2', q: 'Se houver conflito entre a Estrutura Conceitual e uma NBC TSP específica, prevalecerá a norma específica.', gab: 'C', com: 'A Estrutura Conceitual é usada de forma <b>subsidiária</b>.' },
    { id: 'ec-ce03', b: 'Cebraspe', tipo: 'CE', s: 'usu', d: 2, k: 'ec-c4', q: 'Os membros do Poder Legislativo são usuários primários dos relatórios contábeis de propósito geral, como representantes dos usuários de serviços e dos provedores de recursos.', gab: 'C', com: 'Eles atuam em nome de quem <b>usa os serviços</b> e de quem <b>fornece os recursos</b>.' },
    { id: 'ec-ce04', b: 'Cebraspe', tipo: 'CE', s: 'qua', d: 3, k: 'ec-c6', pg: 'c', q: 'Segundo a Estrutura Conceitual, a utilização dos mesmos critérios contábeis de um período para outro é o conceito de comparabilidade.', gab: 'E', x: ['comparabilidade', 'consistência'], com: '<b>O correto seria:</b> a comparabilidade é o <b>objetivo</b>. A consistência ajuda a alcançá-lo.' },
    { id: 'ec-ce05', b: 'Cebraspe', tipo: 'CE', s: 'qua', d: 3, k: 'ec-c14', pg: 'r', q: 'A Estrutura Conceitual fixa um limite quantitativo uniforme a partir do qual a informação é considerada material.', gab: 'E', x: ['fixa', 'não fixa'], com: '<b>O correto seria:</b> a materialidade depende da <b>natureza</b> e do <b>valor</b> do item em cada entidade.' },
    { id: 'ec-ce06', b: 'Cebraspe', tipo: 'CE', s: 'ele', d: 2, k: 'ec-c9', q: 'Um bem público que não gera entrada de caixa pode ser ativo, desde que tenha potencial de serviços e atenda aos demais requisitos da definição.', gab: 'C', com: 'Recurso é o item com potencial de serviços <b>ou</b> capaz de gerar benefícios econômicos.' },
    { id: 'ec-ce07', b: 'Cebraspe', tipo: 'CE', s: 'ele', d: 3, k: 'ec-c10', pg: 'x', q: 'A propriedade legal do bem é característica essencial para que ele seja considerado ativo da entidade.', gab: 'E', x: ['é', 'não é'], com: '<b>O correto seria:</b> o que importa é o <b>controle</b>. A propriedade é apenas um dos seus indicadores.' },
    { id: 'ec-ce08', b: 'Cebraspe', tipo: 'CE', s: 'rec', d: 2, k: 'ec-c12', l: ['e35'], q: 'Sob o enfoque orçamentário, pertencem ao exercício financeiro as receitas nele arrecadadas e as despesas nele legalmente empenhadas.', gab: 'C', com: 'No enfoque <b>patrimonial</b>, vale a competência.' },
    { id: 'ec-ce09', b: 'Cebraspe', tipo: 'CE', s: 'rec', d: 3, k: 'ec-c11', pg: 'm', q: 'Custo de liberação e preço presumido são bases de mensuração aplicáveis aos ativos.', gab: 'E', x: ['ativos', 'passivos'], com: '<b>O correto seria:</b> para os <b>ativos</b>, há, por exemplo, o valor em uso e o preço líquido de venda.' },
    { id: 'ec-fgv01', b: 'FGV', tipo: 'ME', s: 'alc', d: 3, k: 'ec-c1', pg: 'x-xxx', q: 'Uma empresa controlada por um estado recebe dele, todo mês, dinheiro para pagar a folha de pessoal e as despesas de custeio. Quanto às NBC TSP, essa empresa:',
      alt: ['está fora do alcance, por ter personalidade de direito privado;', 'deve aplicá-las, por ser estatal dependente;', 'pode escolher se as aplica;', 'só as aplica se tiver prejuízo;', 'só as aplica se abrir seu capital.'], gab: 1, com: 'O dinheiro recebido para pessoal e custeio a torna estatal <b>dependente</b>.', ex: ['O critério é a dependência de recursos.', '', 'A escolha vale, em regra, para a independente.', 'O resultado não define o alcance.', 'A abertura de capital não é o critério.'] },
    { id: 'ec-fgv02', b: 'FGV', tipo: 'ME', s: 'usu', d: 3, k: 'ec-c3', pg: 'xxxx-', q: 'Uma agência de classificação de risco pediu que um município mudasse a estrutura do seu relatório contábil de propósito geral, para atender só ao modelo dela. À luz da Estrutura Conceitual, esse relatório:',
      alt: ['deve ser refeito, pois ela é usuária primária;', 'não pode apoiar decisões;', 'deve ser refeito, pois serve só a credores;', 'é sigiloso e não pode ser usado por ela;', 'não se destina a atender necessidades específicas de um usuário.'], gab: 4, com: 'A agência pode <b>usar</b> o relatório, mas não é usuária primária.', ex: ['A agência não é usuária primária.', 'Apoiar decisões é uma das suas finalidades.', 'Ele serve a usuários em geral.', 'Ele favorece a transparência.', ''] },
    { id: 'ec-fgv03', b: 'FGV', tipo: 'ME', s: 'qua', d: 3, k: 'ec-c5', pg: 'cc-cc', q: 'Um relatório omitiu de propósito uma dívida alta, para que a gestão parecesse melhor. A característica da informação mais diretamente ferida foi a:',
      alt: ['tempestividade;', 'comparabilidade;', 'representação fidedigna;', 'compreensibilidade;', 'consistência.'], gab: 2, com: 'A informação ficou <b>incompleta</b> e perdeu a <b>neutralidade</b>.', ex: ['Trata do prazo em que a informação chega.', 'Trata de ver semelhanças e diferenças.', '', 'Trata de entender o significado.', 'Trata do uso dos mesmos critérios.'] },
    { id: 'ec-fgv04', b: 'FGV', tipo: 'ME', s: 'ele', d: 3, k: 'ec-c10', pg: '-xxxx', q: 'Um hospital público usa um equipamento por arrendamento. Ele não é o proprietário, mas controla o uso do bem e recebe todo o potencial de serviços dele, com base em contrato já assinado. Pela definição da Estrutura Conceitual, o equipamento:',
      alt: ['pode ser ativo, pois há controle, potencial de serviços e evento passado;', 'não pode ser ativo, por não gerar lucro;', 'só será ativo quando for comprado;', 'não pode ser ativo, por falta de propriedade;', 'deve ser registrado como receita orçamentária.'], gab: 0, com: 'A existência de ativo não depende da <b>escritura</b>.', ex: ['', 'Basta o potencial de serviços.', 'O controle já existe.', 'A propriedade não é essencial.', 'O caso trata do reconhecimento de um bem.'] },
    { id: 'ec-fgv05', b: 'FGV', tipo: 'ME', s: 'ele', d: 3, k: 'ec-c13', pg: 'xxx-x', q: 'Em dezembro, uma prefeitura planejou comprar ambulâncias no ano seguinte. Não assinou contrato, não recebeu os veículos nem assumiu outra obrigação. No fim de dezembro, o valor planejado:',
      alt: ['é passivo, por constar do planejamento;', 'é passivo, por ser provável o gasto;', 'é ativo, por beneficiar a população;', 'não é passivo, por falta de obrigação presente vinda de evento passado;', 'é receita, por melhorar o serviço.'], gab: 3, com: 'O plano é só uma <b>intenção</b>.', ex: ['Planejar não cria obrigação presente.', 'Falta evento passado que gere a obrigação.', 'A prefeitura ainda não controla os veículos.', '', 'Não houve aumento da situação líquida.'] },
    { id: 'ec-fgv06', b: 'FGV', tipo: 'ME', s: 'rec', d: 3, k: 'ec-c12', l: ['e35'], pg: 'kkk-k', q: 'Em dezembro, um município empenhou R$ 100.000,00 de serviços. Até o fim do ano, o prestador havia executado R$ 60.000,00, e o município pagou R$ 40.000,00. Sob os enfoques orçamentário e patrimonial, os valores da despesa do ano são, na ordem:',
      alt: ['R$ 40.000,00 e R$ 40.000,00;', 'R$ 60.000,00 e R$ 40.000,00;', 'R$ 60.000,00 e R$ 100.000,00;', 'R$ 100.000,00 e R$ 60.000,00;', 'R$ 100.000,00 e R$ 100.000,00.'], gab: 3, com: 'No orçamento, vale o <b>empenho</b>. No patrimônio, vale o serviço <b>já prestado</b>.', ex: ['Usou só o valor pago.', 'Usou o serviço prestado e o valor pago.', 'Inverteu os enfoques.', '', 'Usou o empenho nos dois enfoques.'] },
    { id: 'ec-fgv07', b: 'FGV', tipo: 'ME', s: 'qua', d: 2, k: 'ec-c15', pg: 'x-ccc', q: 'Um relatório mostrou que a meta de atendimento do ano foi cumprida e ajudou a estimar a demanda do ano seguinte. A informação é:',
      alt: ['irrelevante, por tratar de dado não financeiro;', 'relevante, por ter valor confirmatório e preditivo;', 'apenas tempestiva, por tratar do passado;', 'apenas verificável, por conter números;', 'apenas comparável, por citar dois anos.'], gab: 1, com: 'Bastaria <b>um</b> dos dois valores para haver relevância.', ex: ['Dados não financeiros também podem ser relevantes.', '', 'O caso trata de confirmar e prever.', 'O caso trata da influência sobre os usuários.', 'O caso trata de confirmar e prever.'] },
    { id: 'ec-fcc01', b: 'FCC', tipo: 'ME', s: 'qua', d: 1, k: 'ec-c7', pg: 'cccc-', q: 'Constitui restrição à informação incluída nos relatórios contábeis de propósito geral',
      alt: ['a relevância.', 'a tempestividade.', 'a compreensibilidade.', 'a verificabilidade.', 'a materialidade.'], gab: 4, com: 'As outras duas são o <b>custo-benefício</b> e o <b>equilíbrio</b> entre as características.', ex: ['É característica qualitativa.', 'É característica qualitativa.', 'É característica qualitativa.', 'É característica qualitativa.', ''] },
    { id: 'ec-fcc02', b: 'FCC', tipo: 'ME', s: 'ele', d: 2, k: 'ec-c8', pg: 'xx-xx', q: 'De acordo com a Estrutura Conceitual, ativo é',
      alt: ['todo bem de propriedade legal da entidade.', 'todo bem com forma física.', 'o recurso controlado no presente pela entidade, como resultado de evento passado.', 'a obrigação que exige saída de recursos.', 'o recurso que a entidade pretende comprar.'], gab: 2, com: 'O recurso pode ter <b>potencial de serviços</b> ou gerar benefícios econômicos.', ex: ['A propriedade não é essencial.', 'A forma física não é exigida.', '', 'Essa é a ideia de passivo.', 'Falta o evento passado.'] },
    { id: 'ec-fcc03', b: 'FCC', tipo: 'ME', s: 'rec', d: 2, k: 'ec-c11', pg: '-mmmm', q: 'É base de mensuração de passivos, segundo a Estrutura Conceitual,',
      alt: ['o custo de cumprimento da obrigação.', 'o preço líquido de venda.', 'o custo de reposição.', 'o valor em uso.', 'o custo de substituição.'], gab: 0, com: 'O <b>custo histórico</b> e o <b>valor de mercado</b> servem aos dois lados.', ex: ['', 'Aplica-se a ativos.', 'Aplica-se a ativos.', 'Aplica-se a ativos.', 'Aplica-se a ativos.'] },
    { id: 'ec-fcc04', b: 'FCC', tipo: 'ME', s: 'alc', d: 2, k: 'ec-c12', l: ['e35'], pg: 'xxx-x', q: 'Pertencem ao exercício financeiro, nos termos da Lei 4.320/1964,',
      alt: ['as receitas lançadas e as despesas pagas.', 'as receitas lançadas e as despesas liquidadas.', 'as receitas previstas e as despesas fixadas.', 'as receitas nele arrecadadas e as despesas nele legalmente empenhadas.', 'as receitas arrecadadas e as despesas pagas.'], gab: 3, com: 'Esse é o regime <b>orçamentário</b>.', ex: ['A lei fala em arrecadação e em empenho.', 'A lei fala em arrecadação e em empenho.', 'Previsão e fixação são etapas anteriores.', '', 'Para a despesa, vale o empenho.'] },
    { id: 'ec-fcc05', b: 'FCC', tipo: 'ME', s: 'usu', d: 2, k: 'ec-c4', pg: 'x-xxx', q: 'São usuários primários dos relatórios contábeis de propósito geral das entidades do setor público',
      alt: ['a imprensa e os analistas.', 'os usuários dos serviços e os provedores de recursos.', 'as agências de risco e as entidades de auditoria.', 'os consultores financeiros e os grupos de interesse.', 'os órgãos centrais de orçamento, com exclusividade.'], gab: 1, com: 'Seus <b>representantes</b> também são usuários primários.', ex: ['Podem usar os relatórios, mas não são primários.', '', 'Podem usar os relatórios, mas não são primários.', 'Podem usar os relatórios, mas não são primários.', 'Eles não são usuários primários.'] },
    { id: 'ec-fcc06', b: 'FCC', tipo: 'ME', s: 'qua', d: 3, k: 'ec-c6', pg: 'cxxx-', q: 'Sobre a comparabilidade, é correto afirmar que',
      alt: ['é sinônimo de uniformidade.', 'exige que situações distintas pareçam iguais.', 'impede qualquer mudança de política contábil.', 'é qualidade de um item isolado.', 'permite identificar semelhanças e diferenças entre dois conjuntos de fenômenos.'], gab: 4, com: 'Coisas <b>iguais</b> devem parecer iguais, e coisas <b>diferentes</b>, diferentes.', ex: ['Os conceitos são diferentes.', 'Isso reduz a comparabilidade.', 'A política pode mudar, com explicação.', 'Ela envolve a relação entre itens.', ''] },
    { id: 'ec-fcc07', b: 'FCC', tipo: 'ME', s: 'ele', d: 3, k: 'ec-c13', pg: 'xx-xx', q: 'Para que uma obrigação seja passivo, na Estrutura Conceitual, é necessário que',
      alt: ['esteja empenhada no orçamento.', 'seja sempre prevista em lei.', 'seja presente, derive de evento passado e exija saída de recursos para se extinguir.', 'já tenha sido paga.', 'vença no mesmo exercício.'], gab: 2, com: 'A obrigação pode nascer da <b>lei</b> ou, em certos casos, de fora dela.', ex: ['O empenho é etapa orçamentária.', 'Há obrigações não legalmente vinculadas.', '', 'Paga, ela deixa de existir.', 'O prazo separa circulante de não circulante.'] },
    { id: 'ec-fcc08', b: 'FCC', tipo: 'ME', s: 'qua', d: 2, k: 'ec-c5', pg: '-xcxx', q: 'A representação fidedigna é alcançada quando a representação do fenômeno é',
      alt: ['completa, neutra e livre de erro material.', 'sigilosa, sucinta e neutra.', 'tempestiva, comparável e verificável.', 'completa, favorável à gestão e clara.', 'resumida, uniforme e definitiva.'], gab: 0, com: 'Sem erro <b>material</b> não quer dizer certeza absoluta.', ex: ['', 'O sigilo não faz parte do conceito.', 'São outras características.', 'Favorecer a gestão fere a neutralidade.', 'Esses termos não formam o conceito.'] }
  ]
});
})();
