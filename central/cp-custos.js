/* Central de Estudos — Contabilidade Pública › Custos no setor público. Conteúdo autoral; ids FIXOS. */
(() => {
const F = 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm', L = 'https://www.planalto.gov.br/ccivil_03/leis/l4320.htm';
centralAdd({
  id: 'cp-custos', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'LC 101/2000, arts. 4º, I, “e”, e 50, § 3º, e Lei 4.320/1964, art. 99, conferidos no Planalto; NBC TSP 34 e Manual de Informações de Custos, em resumo nosso, conferidos em material de estudo; situações próprias',
  resumo: [
    { t: '🏛️ Por que medir custos', ini: 'saber quanto custa cada atendimento ajuda o governo a comparar, corrigir e prestar contas.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Norma</th><th>O que diz</th></tr></thead><tbody>
      <tr><td><b>LRF, art. 50, § 3º</b></td><td>A Administração <b>manterá</b> sistema de custos</td></tr>
      <tr><td><b>LRF, art. 4º</b></td><td>A <b>LDO</b> traz normas de controle de custos</td></tr>
      <tr><td><b>NBC TSP 34</b></td><td>Diretrizes do sistema, com foco <b>gerencial</b></td></tr></tbody></table></div>
      <p><b>Regime de competência:</b> o custo é do período do <b>consumo</b>. Não importa quando se paga nem quando se empenha.</p>
      <p><b>Principais usuários:</b> os <b>gestores</b>.</p>` },
    { t: '📖 Gasto, custo e perda', ini: 'comprar papel não é custo ainda. O custo aparece quando o papel é usado para prestar o serviço.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Termo</th><th>Ideia</th></tr></thead><tbody>
      <tr><td><b>Gasto</b></td><td>Sai um ativo ou nasce um passivo</td></tr>
      <tr><td><b>Desembolso</b></td><td><b>Pagamento</b> do gasto</td></tr>
      <tr><td><b>Investimento</b></td><td>Vai para o <b>ativo</b>, por benefício futuro</td></tr>
      <tr><td><b>Custo</b></td><td><b>Consumo</b> para gerar bem ou serviço</td></tr>
      <tr><td><b>Perda</b></td><td>Consumo <b>anormal e imprevisível</b></td></tr></tbody></table></div>
      <p><b>Perda não é custo.</b> Estragos de uma enchente ficam fora do custo do serviço.</p>` },
    { t: '🏷️ Tipos de custo', ini: 'o salário da professora liga-se direto à turma. A luz da escola precisa ser dividida entre as turmas.', h: `
      <ul><li><b>Direto:</b> ligado ao objeto de forma objetiva.</li><li><b>Indireto:</b> precisa de <b>direcionador</b> ou, em último caso, de rateio.</li><li><b>Fixo:</b> não varia com o volume, dentro de certo intervalo.</li><li><b>Variável:</b> acompanha o volume.</li><li><b>Controlável:</b> o gestor consegue <b>influenciar</b>.</li></ul>
      <p><b>Direcionador:</b> mostra a relação de <b>causa e efeito</b>. Ex.: a área ocupada, para a limpeza.</p>
      <p><b>Objeto de custo:</b> aquilo que se quer medir. É <b>final</b> quando é o bem ou serviço <b>entregue à sociedade</b>.</p>
      <p><b>Centro de responsabilidade:</b> unidade que conduz atividades e cujo gestor <b>presta contas</b>.</p>` },
    { t: '🧮 Métodos de custeio', ini: 'método de custeio é a escolha de quais custos entram na conta de cada serviço.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Método</th><th>O que entra</th></tr></thead><tbody>
      <tr><td><b>Variável</b></td><td>Só os custos <b>variáveis</b></td></tr>
      <tr><td><b>Absorção</b></td><td>Também os <b>fixos</b></td></tr>
      <tr><td><b>Absorção integral (pleno)</b></td><td><b>Tudo</b>: finalísticos e de suporte</td></tr></tbody></table></div>
      <p><b>A entidade escolhe o método</b> e o usa de forma consistente.</p>
      <ul><li><b>Modelo no início:</b> a norma recomenda o custeio <b>direto</b>.</li><li><b>Modelo maduro:</b> recomenda a <b>absorção</b>.</li><li><b>ABC:</b> é incentivado para modelos maduros, mas <b>não obrigatório</b>.</li></ul>` },
    { t: '🛠️ Modelo e comparação', ini: 'antes de calcular, é preciso planejar o que medir, com quais dados e para quê.', h: `
      <ol><li><b>Planejamento:</b> define finalidade, objetos e centros.</li><li><b>Estruturação:</b> escolhe método e mapeia os dados.</li><li><b>Implantação:</b> mede e evidencia os custos.</li><li><b>Gestão:</b> usa a informação para decidir.</li></ol>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Acumulação</th><th>Quando usar</th></tr></thead><tbody>
      <tr><td><b>Por ordem</b></td><td>Demanda específica e com prazo. Ex.: <b>obra</b></td></tr>
      <tr><td><b>Contínua</b></td><td>Demanda permanente. Ex.: atendimento diário</td></tr></tbody></table></div>
      <p><b>Comparar o custo final entre órgãos?</b> Use o custeio <b>pleno</b>, para não deixar custos de fora.</p>` }
  ],
  bizus: ['Custo é consumo, não pagamento.', 'Perda é susto: fica fora do custo.', 'Indireto pede direcionador; rateio é o último recurso.', 'Começou agora? Custeio direto.', 'Plane-estru-implan-gestão.'],
  jogos: [
    { id: 'cu-j1', tipo: 'liga', t: 'Quando o custo aparece?', op: ['É custo do mês', 'Ainda não é'], itens: [
      { q: 'Material usado em maio e pago em junho: em maio…', r: 0, e: 'Vale o mês do consumo.' }, { q: 'Material comprado em maio e guardado: em maio…', r: 1, e: 'Está no estoque.' }] },
    { id: 'cu-j2', tipo: 'liga', t: 'Qual é o termo?', op: ['Custo', 'Perda', 'Desembolso'], itens: [
      { q: 'Vacina aplicada', r: 0, e: 'Foi consumida para prestar o serviço.' }, { q: 'Vacina destruída por incêndio', r: 1, e: 'É consumo anormal e imprevisível.' }, { q: 'Pagamento ao fornecedor', r: 2, e: 'É a saída do dinheiro.' }] },
    { id: 'cu-j3', tipo: 'liga', t: 'Fixo ou variável?', op: ['Fixo', 'Variável'], itens: [
      { q: 'Aluguel do posto de saúde', r: 0, e: 'Não depende do número de atendimentos.' }, { q: 'Vacina aplicada em cada pessoa', r: 1, e: 'Acompanha o número de pessoas.' }] },
    { id: 'cu-j4', tipo: 'liga', t: 'Custos fixos entram?', op: ['Entram', 'Não entram'], itens: [
      { q: 'Custeio variável', r: 1, e: 'Só os variáveis entram.' }, { q: 'Custeio por absorção', r: 0, e: 'Fixos e variáveis entram.' }] },
    { id: 'cu-j5', tipo: 'liga', t: 'Qual forma de acumulação?', op: ['Por ordem', 'Contínua'], itens: [
      { q: 'Construção de uma ponte', r: 0, e: 'Tem especificação própria e prazo.' }, { q: 'Atendimento diário em um posto', r: 1, e: 'É demanda permanente.' }] }
  ],
  fonte: {
    v50: { r: 'LC 101/2000 (LRF), art. 50, § 3º', u: F, t: 'Artigo 50. […] § 3º A Administração Pública <b>manterá sistema de custos</b> que permita a <b>avaliação e o acompanhamento</b> da gestão <b>orçamentária, financeira e patrimonial</b>.' },
    v4: { r: 'LC 101/2000 (LRF), art. 4º, I, “e”', u: F, t: 'Artigo 4º A <b>lei de diretrizes orçamentárias</b> atenderá o disposto no § 2º do art. 165 da Constituição e:<br>I - disporá também sobre: […]<br>e) normas relativas ao <b>controle de custos</b> e à <b>avaliação dos resultados</b> dos programas financiados com recursos dos orçamentos;' },
    v99: { r: 'Lei 4.320/1964, art. 99', u: L, t: 'Artigo 99. Os <b>serviços públicos industriais</b>, ainda que não organizados como emprêsa pública ou autárquica, manterão <b>contabilidade especial</b> para determinação dos <b>custos, ingressos e resultados</b>, sem prejuízo da escrituração patrimonial e financeira comum.' }
  },
  lei: [['v50', 'v4', 'v99'], [], [], [], []],
  subs: [['obr', 'Obrigação e regime'], ['con', 'Gasto, custo e perda'], ['cla', 'Tipos de custo e objetos'], ['met', 'Métodos de custeio'], ['sis', 'Modelo, acumulação e comparação']],
  tec: [],
  cards: [
    { id: 'cu-c1', f: 'O sistema de custos é obrigatório?', v: '<b>Sim</b><br>LRF, art. 50, § 3º' },
    { id: 'cu-c2', f: 'Regime de apuração dos custos?', v: '<b>Competência</b><br>Conta o momento do consumo' },
    { id: 'cu-c3', f: 'O que é custo?', v: '<b>Consumo de recursos</b> para gerar bem ou serviço' },
    { id: 'cu-c4', f: 'Gasto × desembolso?', v: '• Gasto: sai ativo ou nasce passivo<br>• Desembolso: <b>pagamento</b>' },
    { id: 'cu-c5', f: 'Perda entra no custo do serviço?', v: '<b>Não</b><br>É consumo anormal e imprevisível' },
    { id: 'cu-c6', f: 'Como se aloca o custo indireto?', v: '1. <b>Direcionador</b><br>2. Em último caso, <b>rateio</b>' },
    { id: 'cu-c7', f: 'Custo fixo × variável?', v: '• Fixo: <b>não varia</b> com o volume<br>• Variável: <b>acompanha</b> o volume' },
    { id: 'cu-c8', f: 'O que é custo controlável?', v: 'Aquele que o <b>gestor influencia</b>' },
    { id: 'cu-c9', f: 'O que é direcionador de custo?', v: 'Indicador de <b>causa e efeito</b><br>Ex.: área, para a limpeza' },
    { id: 'cu-c10', f: 'O que é objeto de custo final?', v: 'Bem ou serviço <b>entregue à sociedade</b>' },
    { id: 'cu-c11', f: 'O que é centro de responsabilidade?', v: 'Unidade que conduz atividades e cujo gestor <b>presta contas</b>' },
    { id: 'cu-c12', f: 'O que entra no custeio variável?', v: 'Só os custos <b>variáveis</b>' },
    { id: 'cu-c13', f: 'O que entra no custeio pleno?', v: '<b>Todos</b> os custos: finalísticos e de suporte' },
    { id: 'cu-c14', f: 'Modelo de custos no início: qual custeio?', v: 'O <b>direto</b><br>Depois, absorção' },
    { id: 'cu-c15', f: 'Comparar o custo final entre órgãos?', v: 'Custeio <b>pleno</b>' },
    { id: 'cu-c16', f: 'Acumulação por ordem × contínua?', v: '• Por ordem: <b>obra ou projeto</b><br>• Contínua: serviço <b>permanente</b>' },
    { id: 'cu-c17', f: 'Etapas do modelo de custos?', v: '<b>Planejamento → estruturação → implantação → gestão</b>' },
    { id: 'cu-c18', f: 'O custeio ABC é obrigatório?', v: '<b>Não</b>, só incentivado' },
    { id: 'cu-c19', f: 'Qual lei traz normas de controle de custos?', v: 'A <b>LDO</b>' }
  ],
  questoes: [
    { id: 'cu-ce01', b: 'Cebraspe', tipo: 'CE', s: 'obr', d: 2, k: 'cu-c2', pg: 't', q: 'Segundo a NBC TSP 34, o custo do período é apurado pelo regime de caixa, independentemente da execução orçamentária.', gab: 'E', x: ['caixa', 'competência'], com: '<b>O correto seria:</b> o que define o período é o momento do <b>consumo</b> do recurso.' },
    { id: 'cu-ce02', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'cu-c5', pg: 'i', q: 'Os medicamentos destruídos por uma enchente devem ser atribuídos ao custo dos atendimentos do hospital.', gab: 'E', x: ['devem', 'não devem'], com: '<b>O correto seria:</b> são uma <b>perda</b>, porque o consumo foi anormal e imprevisível.' },
    { id: 'cu-ce03', b: 'Cebraspe', tipo: 'CE', s: 'cla', d: 2, k: 'cu-c6', q: 'O custo indireto é alocado ao objeto de custo por direcionadores ou, em última instância, por bases de rateio razoáveis e consistentes.', gab: 'C', com: 'Ele <b>não se liga</b> ao objeto de forma direta e objetiva.' },
    { id: 'cu-ce04', b: 'Cebraspe', tipo: 'CE', s: 'met', d: 3, k: 'cu-c18', pg: 'r', q: 'A NBC TSP 34 obriga as entidades com modelos de custos maduros a adotar o custeio baseado em atividades (ABC).', gab: 'E', x: ['obriga', 'não obriga'], com: '<b>O correto seria:</b> ela <b>incentiva</b> essas entidades a avaliar o custo-benefício do ABC.' },
    { id: 'cu-ce05', b: 'Cebraspe', tipo: 'CE', s: 'sis', d: 2, k: 'cu-c16', q: 'O sistema de acumulação contínua atende a demandas de caráter continuado, com custos acumulados período a período.', gab: 'C', com: 'Serve, por exemplo, ao <b>atendimento diário</b> de um posto de saúde.' },
    { id: 'cu-ce06', b: 'Cebraspe', tipo: 'CE', s: 'cla', d: 3, k: 'cu-c8', q: 'Um custo pode ser não controlável para o chefe de um setor e, ao mesmo tempo, controlável para um gestor de nível hierárquico superior.', gab: 'C', com: 'O critério é a <b>influência</b> de cada gestor. O aluguel do prédio é um exemplo comum.' },
    { id: 'cu-ce07', b: 'Cebraspe', tipo: 'CE', s: 'met', d: 3, k: 'cu-c14', pg: 'i', q: 'Para entidades nos estágios iniciais do modelo de gerenciamento de custos, a NBC TSP 34 recomenda o custeio por absorção integral.', gab: 'E', x: ['por absorção integral', 'direto'], com: '<b>O correto seria:</b> a <b>absorção</b> é recomendada para modelos mais maduros.' },
    { id: 'cu-ce08', b: 'Cebraspe', tipo: 'CE', s: 'obr', d: 3, k: 'cu-c1', l: ['v50'], q: 'A Lei de Responsabilidade Fiscal determina que a Administração Pública mantenha sistema de custos.', gab: 'C', com: 'A lei usa o termo “<b>manterá</b>”. É dever, e não opção.' },
    { id: 'cu-ce09', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'cu-c4', q: 'Pode haver gasto em um mês e desembolso apenas no mês seguinte.', gab: 'C', com: 'Na compra <b>a prazo</b>, o gasto cria um passivo. O desembolso é o pagamento.' },
    { id: 'cu-fgv01', b: 'FGV', tipo: 'ME', s: 'obr', d: 3, k: 'cu-c2', pg: 'kkk-k', q: 'Em maio, um posto de saúde comprou R$ 90.000,00 em materiais e usou R$ 35.000,00 deles. A folha de maio, de R$ 60.000,00, foi paga em junho. A depreciação de maio foi de R$ 5.000,00. O custo dos serviços em maio foi de:',
      alt: ['R$ 35.000,00;', 'R$ 65.000,00;', 'R$ 95.000,00;', 'R$ 100.000,00;', 'R$ 155.000,00.'], gab: 3, com: '35 + 60 + 5 = <b>100 mil</b>. Conta o que foi consumido, mesmo que pago depois.', ex: ['Contou só o material usado.', 'Esqueceu o material usado.', 'Esqueceu a depreciação.', '', 'Usou o material comprado, e não o consumido.'] },
    { id: 'cu-fgv02', b: 'FGV', tipo: 'ME', s: 'met', d: 3, k: 'cu-c12', pg: 'kk-kk', q: 'Uma unidade fez 5.000 atendimentos no mês. Os custos variáveis foram de R$ 12,00 por atendimento e os fixos, de R$ 40.000,00 no total. Pelo custeio variável, o custo atribuído aos atendimentos do mês é de:',
      alt: ['R$ 20.000,00;', 'R$ 40.000,00;', 'R$ 60.000,00;', 'R$ 80.000,00;', 'R$ 100.000,00.'], gab: 2, com: '5.000 × 12 = <b>60 mil</b>. Os custos fixos ficam fora.', ex: ['Tirou os fixos dos variáveis.', 'São os custos fixos.', '', 'Contou os custos fixos em dobro, sem os variáveis.', 'Somou os fixos: é o custeio por absorção.'] },
    { id: 'cu-fgv03', b: 'FGV', tipo: 'ME', s: 'met', d: 3, k: 'cu-c13', pg: 'kkk-k', q: 'Um hospital público fez 4.000 atendimentos. Teve custos finalísticos diretos de R$ 180.000,00, custos finalísticos indiretos de R$ 60.000,00, custos de suporte de R$ 40.000,00 e perda de R$ 20.000,00 por um incêndio. Pelo custeio por absorção integral, cada atendimento custou:',
      alt: ['R$ 45,00;', 'R$ 55,00;', 'R$ 60,00;', 'R$ 70,00;', 'R$ 75,00.'], gab: 3, com: '(180 + 60 + 40) ÷ 4 = <b>70</b>. A perda não entra no custo.', ex: ['Usou só os custos diretos.', 'Esqueceu os finalísticos indiretos.', 'Esqueceu os custos de suporte.', '', 'Incluiu a perda do incêndio.'] },
    { id: 'cu-fgv04', b: 'FGV', tipo: 'ME', s: 'cla', d: 3, k: 'cu-c9', pg: 'k-kkk', q: 'O custo mensal de limpeza de um prédio, de R$ 30.000,00, é alocado pela área ocupada: setor A, 200 m²; setor B, 300 m²; setor C, 500 m². O valor alocado ao setor B é de:',
      alt: ['R$ 6.000,00;', 'R$ 9.000,00;', 'R$ 10.000,00;', 'R$ 15.000,00;', 'R$ 18.000,00.'], gab: 1, com: '300 ÷ 1.000 = 30%. Logo, 30% de 30 mil = <b>9 mil</b>.', ex: ['É a parte do setor A.', '', 'Dividiu o valor em partes iguais.', 'É a parte do setor C.', 'Deixou o setor C fora da base.'] },
    { id: 'cu-fgv05', b: 'FGV', tipo: 'ME', s: 'con', d: 3, k: 'cu-c5', pg: 'cccc-', q: 'Um incêndio destruiu parte das vacinas guardadas em um posto. Ao calcular o custo de cada vacinação do mês, o gestor deve tratar o valor destruído como:',
      alt: ['custo direto da vacinação;', 'custo indireto, a ser rateado;', 'desembolso do mês do incêndio;', 'custo de suporte;', 'perda, fora do custo das vacinações.'], gab: 4, com: 'O consumo foi <b>anormal e imprevisível</b> e não gerou serviço.', ex: ['As vacinas destruídas não foram aplicadas.', 'Perda não se rateia entre os serviços.', 'Desembolso é pagamento.', 'Suporte é atividade que ajuda a atividade-fim.', ''] },
    { id: 'cu-fgv06', b: 'FGV', tipo: 'ME', s: 'sis', d: 3, k: 'cu-c16', pg: 'xc-cc', q: 'Uma prefeitura quer apurar o custo da construção de uma escola, com projeto próprio e prazo definido. A forma de acumulação de custos mais adequada é a:',
      alt: ['contínua, porque a obra dura vários meses;', 'contínua, porque a escola prestará serviço permanente;', 'por ordem de serviço ou produção;', 'por absorção parcial;', 'por custeio variável.'], gab: 2, com: 'A obra tem <b>especificação</b> própria e duração limitada.', ex: ['Durar meses não torna a demanda permanente.', 'O objeto aqui é a obra, não o ensino.', '', 'É método de custeio, não forma de acumulação.', 'É método de custeio, não forma de acumulação.'] },
    { id: 'cu-fgv07', b: 'FGV', tipo: 'ME', s: 'sis', d: 3, k: 'cu-c15', pg: '-xxxx', q: 'Um estado quer comparar o custo por aluno em suas escolas, sendo o ensino o objeto de custo final. Para não deixar de fora parte dos recursos consumidos, a NBC TSP 34 recomenda o custeio:',
      alt: ['por absorção integral;', 'direto, por dispensar rateio;', 'variável, por ser o mais simples;', 'por absorção parcial em metade das escolas;', 'escolhido livremente por cada escola.'], gab: 0, com: 'Os custos <b>finalísticos e de suporte</b> entram na conta.', ex: ['', 'Deixaria os custos indiretos de fora.', 'Deixaria os custos fixos de fora.', 'A comparação exige o mesmo método em todas.', 'Métodos diferentes impedem a comparação.'] },
    { id: 'cu-fcc01', b: 'FCC', tipo: 'ME', s: 'obr', d: 2, k: 'cu-c1', l: ['v50'], pg: 'xxx-x', q: 'Conforme a Lei de Responsabilidade Fiscal, a Administração Pública manterá sistema de custos que permita a avaliação e o acompanhamento da gestão',
      alt: ['financeira, apenas.', 'patrimonial, apenas.', 'orçamentária e de pessoal.', 'orçamentária, financeira e patrimonial.', 'tributária e previdenciária.'], gab: 3, com: 'A regra está no <b>art. 50, § 3º</b>.', ex: ['A lei cita também a orçamentária e a patrimonial.', 'A lei cita também a orçamentária e a financeira.', 'A lei não cita a gestão de pessoal nesse ponto.', '', 'A lei não cita essas gestões nesse ponto.'] },
    { id: 'cu-fcc02', b: 'FCC', tipo: 'ME', s: 'obr', d: 3, k: 'cu-c19', l: ['v4'], pg: 'c-ccc', q: 'De acordo com a Lei de Responsabilidade Fiscal, as normas relativas ao controle de custos dos programas financiados com recursos dos orçamentos devem constar',
      alt: ['do plano plurianual.', 'da lei de diretrizes orçamentárias.', 'da lei orçamentária anual.', 'do relatório de gestão fiscal.', 'do relatório resumido da execução orçamentária.'], gab: 1, com: 'A mesma lei trata da <b>avaliação dos resultados</b> dos programas.', ex: ['A lei atribui o tema à LDO.', '', 'Ela prevê receitas e fixa despesas.', 'Ele acompanha limites, como o de pessoal.', 'Ele mostra a execução a cada bimestre.'] },
    { id: 'cu-fcc03', b: 'FCC', tipo: 'ME', s: 'con', d: 1, k: 'cu-c3', pg: 'cccc-', q: 'Segundo a NBC TSP 34, custo é',
      alt: ['o pagamento resultante do gasto.', 'o bem reconhecido no ativo pelo benefício futuro.', 'o consumo de recursos de forma anormal e imprevisível.', 'a verba autorizada na lei orçamentária.', 'o consumo ou a utilização de recursos para gerar bens ou serviços.'], gab: 4, com: 'O foco está no <b>uso</b> do recurso.', ex: ['É o desembolso.', 'É o investimento.', 'É a perda.', 'É a dotação.', ''] },
    { id: 'cu-fcc04', b: 'FCC', tipo: 'ME', s: 'cla', d: 2, k: 'cu-c7', pg: 'mm-mm', q: 'Em uma unidade de vacinação, é custo fixo',
      alt: ['a dose aplicada em cada pessoa.', 'a seringa descartável.', 'o aluguel mensal do prédio.', 'o algodão usado em cada aplicação.', 'o cartão de vacina entregue a cada novo paciente.'], gab: 2, com: 'Ele não muda com o <b>número de vacinas</b> aplicadas no mês.', ex: ['Varia com o número de pessoas.', 'Varia com o número de aplicações.', '', 'Varia com o número de aplicações.', 'Varia com o número de pacientes.'] },
    { id: 'cu-fcc05', b: 'FCC', tipo: 'ME', s: 'cla', d: 3, k: 'cu-c10', pg: '-xxxx', q: 'É objeto de custo final de uma secretaria de saúde',
      alt: ['a consulta médica prestada à população.', 'o setor de contabilidade da secretaria.', 'a folha de pagamento processada.', 'o treinamento interno de servidores.', 'a manutenção dos computadores do órgão.'], gab: 0, com: 'Ele é <b>entregue à sociedade</b>.', ex: ['', 'É unidade interna, de suporte.', 'É atividade interna.', 'É apoio à atividade-fim.', 'É atividade de suporte.'] },
    { id: 'cu-fcc06', b: 'FCC', tipo: 'ME', s: 'cla', d: 2, k: 'cu-c11', pg: 'ccc-c', q: 'A unidade que conduz atividades, disponibiliza bens ou serviços e cujo gestor presta contas à alta administração é chamada de',
      alt: ['sistema de acumulação.', 'objeto de custo.', 'direcionador de custo.', 'centro de responsabilidade.', 'método de custeio.'], gab: 3, com: 'Os custos e as entregas de cada centro medem o seu <b>desempenho</b>.', ex: ['É a forma de acumular os custos.', 'É aquilo cujo custo se quer medir.', 'É o indicador de causa e efeito.', '', 'Define quais custos são atribuídos.'] },
    { id: 'cu-fcc07', b: 'FCC', tipo: 'ME', s: 'met', d: 2, k: 'cu-c14', pg: 'x-xxx', q: 'Quanto ao método de custeio, a NBC TSP 34 recomenda, conforme a maturidade do modelo de custos,',
      alt: ['a absorção integral no início e o direto depois.', 'o direto no início e a absorção depois.', 'o mesmo método para sempre, sem mudança.', 'a absorção para todos, em qualquer estágio.', 'o abandono dos métodos quando o modelo amadurece.'], gab: 1, com: 'A entidade <b>começa simples</b> e avança aos poucos.', ex: ['A ordem está invertida.', '', 'A mudança é possível, se documentada e explicada.', 'No início, recomenda-se o direto.', 'O modelo sempre usa algum método.'] },
    { id: 'cu-fcc08', b: 'FCC', tipo: 'ME', s: 'sis', d: 3, k: 'cu-c17', pg: 'cccc-', q: 'A alta administração define os centros de responsabilidade, os objetos de custo e a finalidade do modelo de gerenciamento de custos. A etapa descrita é',
      alt: ['a gestão.', 'a implantação.', 'a estruturação.', 'a liquidação.', 'o planejamento.'], gab: 4, com: 'É a <b>primeira</b> das quatro etapas.', ex: ['Nela, a informação é usada para decidir.', 'Nela, os custos são medidos e evidenciados.', 'Nela, escolhe-se o método e mapeiam-se os dados.', 'É etapa da despesa pública.', ''] }
  ]
});
})();
