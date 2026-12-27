/* Central de Estudos — Direito Tributário › Conceito e espécies de tributos. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm';
const F = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm';
centralAdd({
  id: 'trib-tributos', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'CTN, arts. 3º a 5º, 16 e 77 a 82, e Constituição, arts. 145 a 149-A, conferidos no Planalto; Súmulas Vinculantes 19, 29 e 41 do STF, em resumo nosso; exemplos e questões próprios',
  resumo: [
    { t: '🧩 O que é tributo', ini: 'é um pagamento obrigatório, criado por lei, que não é castigo.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Pedaço do conceito</th><th>Quer dizer</th></tr></thead><tbody>
      <tr><td><b>Pecu&shy;niária</b></td><td>Em <b>dinheiro</b></td></tr>
      <tr><td><b>Compul&shy;sória</b></td><td>Não depende da <b>vontade</b></td></tr>
      <tr><td><b>Não é sanção</b> de ato ilícito</td><td><b>Multa</b> não é tributo</td></tr>
      <tr><td><b>Instituída em lei</b></td><td>Contrato não cria</td></tr>
      <tr><td><b>Cobrança vinculada</b></td><td>O fiscal <b>não escolhe</b> se cobra</td></tr></tbody></table></div>
      <p><b>Renda de crime é tributada?</b> <b>Sim.</b> O tributo recai sobre o <b>ganho</b>, e não pune o crime.</p>
      <p><b>Trabalho obrigatório</b>, como o de mesário, <b>não</b> é tributo: não é pago em dinheiro.</p>` },
    { t: '🖐️ As cinco espécies', ini: 'o CTN fala em três. O STF, com base na Constituição, aceita cinco.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Espécie</th><th>Marca</th></tr></thead><tbody>
      <tr><td><b>Imposto</b></td><td><b>Não depende</b> de ação do Estado para o contri&shy;buinte</td></tr>
      <tr><td><b>Taxa</b></td><td>Serviço ou <b>fiscali&shy;zação</b></td></tr>
      <tr><td>Contribuição de <b>melhoria</b></td><td>Obra que <b>valoriza</b> o imóvel</td></tr>
      <tr><td><b>Empréstimo</b> compulsório</td><td>O dinheiro <b>volta</b></td></tr>
      <tr><td><b>Contri&shy;buições</b> especiais</td><td>Dinheiro para um <b>fim</b> certo</td></tr></tbody></table></div>
      <p><b>O nome não importa.</b> Pelo CTN, o que define o tributo é o <b>fato gerador</b>.</p>
      <p><b>Cuidado:</b> o CTN diz que a <b>destinação</b> do dinheiro também não importa. Isso <b>não</b> serve para separar empréstimos compulsórios e contribuições especiais.</p>
      <p><b>Imposto:</b> em regra, a receita <b>não</b> pode ser vinculada a um gasto certo.</p>` },
    { t: '🚒 Taxa', ini: 'só há taxa quando o Estado faz algo ligado ao contribuinte.', h: `
      <p><b>Dois motivos:</b></p>
      <ul><li><b>Poder de polícia:</b> fiscalizar, como dar um alvará. Precisa ser <b>exercido</b>.</li><li><b>Serviço público</b> específico <b>e</b> divisível. Pode ser só <b>posto à disposição</b>, se o uso for obrigatório.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Serviço</th><th>Taxa?</th></tr></thead><tbody>
      <tr><td>Coleta de <b>lixo</b> das casas</td><td><b>Pode</b></td></tr>
      <tr><td>Limpeza de <b>ruas</b> e praças</td><td><b>Não</b></td></tr>
      <tr><td><b>Iluminação</b> pública</td><td><b>Não</b></td></tr></tbody></table></div>
      <p><b>Base de cálculo:</b> não pode ser <b>própria de imposto</b>. Mas pode usar <b>um elemento</b> dela, sem ser <b>igual</b>.</p>
      <p><b>Taxa × tarifa:</b> a taxa é <b>obrigatória</b> e vem de lei. A tarifa vem de <b>contrato</b>.</p>` },
    { t: '🏗️ Obra e empréstimo', ini: 'duas espécies com limites bem marcados.', h: `
      <p><b>Contribuição de melhoria.</b> A obra pública precisa <b>valorizar</b> o imóvel. Obra sem valorização não basta.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Limite</th><th>Quanto</th></tr></thead><tbody>
      <tr><td><b>Total</b></td><td>O <b>gasto</b> com a obra</td></tr>
      <tr><td><b>Individual</b></td><td>A <b>valori&shy;zação</b> de cada imóvel</td></tr></tbody></table></div>
      <p><b>Exemplo:</b> a obra custou 1 milhão, e um terreno subiu 20.000. Do dono dele, cobra-se até <b>20.000</b>.</p>
      <p><b>Empréstimo compulsório.</b> Só a <b>União</b>, por <b>lei complementar</b>, em dois casos:</p>
      <ul><li>despesa extraordinária: <b>calamidade</b>, <b>guerra</b> externa ou iminência dela;</li><li><b>investimento</b> público urgente e de relevante interesse nacional. Aqui, espera o <b>ano seguinte</b>.</li></ul>
      <p><b>O dinheiro só vai</b> para a despesa que justificou o empréstimo.</p>` },
    { t: '🎯 Contribuições especiais', ini: 'existem para bancar uma finalidade. Em regra, são da União.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tipo</th><th>Quem cria</th></tr></thead><tbody>
      <tr><td><b>Sociais</b></td><td>União</td></tr>
      <tr><td><b>Interven&shy;ção</b> na economia (CIDE)</td><td>União</td></tr>
      <tr><td><b>Categorias</b> profis&shy;sionais</td><td>União</td></tr>
      <tr><td><b>Previdência</b> do servidor</td><td><b>Cada ente</b>, dos seus</td></tr>
      <tr><td><b>Iluminação</b> pública</td><td><b>Municípios</b> e DF</td></tr></tbody></table></div>
      <p><b>Exportação:</b> sociais e CIDE <b>não</b> incidem sobre essa receita. Na <b>importação</b>, incidem.</p>
      <p><b>Iluminação:</b> a contribuição também paga <b>câmeras</b> e outros sistemas de monitoramento. Pode vir na conta de <b>luz</b>.</p>
      <p><b>Novidade:</b> a EC 143, de dezembro de 2026, mandou a União criar uma CIDE para grandes empresas de <b>serviços digitais</b>. Veja se o seu edital já alcança essa regra.</p>` }
  ],
  bizus: ['Multa é castigo; tributo, não.', 'Imposto não espera nada do Estado; taxa espera.', 'Lixo de casa, taxa; rua e poste, não.', 'Melhoria: gasto total e ganho de cada um.', 'Contribuição é da União, salvo previdência e luz.'],
  jogos: [
    { id: 'jy-j1', tipo: 'liga', t: 'É tributo?', op: ['É', 'Não é'], itens: [
      { q: 'Multa de trânsito', r: 1, e: 'Pune um ato ilícito.' }, { q: 'Taxa de alvará', r: 0, e: 'É obrigatória, criada por lei e não pune.' }] },
    { id: 'jy-j2', tipo: 'liga', t: 'Qual espécie?', op: ['Imposto', 'Taxa', 'Empréstimo'], itens: [
      { q: 'Paga porque houve fiscalização', r: 1, e: 'O Estado agiu para aquele contribuinte.' }, { q: 'Paga por ter um carro', r: 0, e: 'O fato é só do contribuinte.' }, { q: 'O valor será devolvido', r: 2, e: 'A devolução é a sua marca.' }] },
    { id: 'jy-j3', tipo: 'liga', t: 'Pode ser pago por taxa?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Iluminação das ruas', r: 1, e: 'Não dá para dividir por usuário.' }, { q: 'Coleta do lixo de cada casa', r: 0, e: 'É específica e divisível.' }] },
    { id: 'jy-j4', tipo: 'liga', t: 'Limite na contribuição de melhoria', op: ['Total', 'Individual'], itens: [
      { q: 'Valorização do imóvel', r: 1, e: 'Vale para cada dono.' }, { q: 'Gasto com a obra', r: 0, e: 'Vale para a soma cobrada.' }] },
    { id: 'jy-j5', tipo: 'liga', t: 'Quem pode criar?', op: ['União', 'Municípios e DF'], itens: [
      { q: 'Contribuição de iluminação pública', r: 1, e: 'Está no artigo 149-A.' }, { q: 'CIDE', r: 0, e: 'Está no artigo 149.' }] }
  ],
  fonte: {
    y3: { r: 'CTN, art. 3º', u: C, t: 'Tributo é toda prestação <b>pecuniária compulsória</b>, em moeda ou cujo valor nela se possa exprimir, que <b>não constitua sanção de ato ilícito</b>, <b>instituída em lei</b> e cobrada mediante atividade administrativa <b>plenamente vinculada</b>.' },
    y4: { r: 'CTN, arts. 4º, 5º e 16', u: C, t: 'Artigo 4º A natureza jurídica específica do tributo é determinada pelo <b>fato gerador</b> da respectiva obrigação, sendo <b>irrelevantes</b> para qualificá-la: I - a <b>denominação</b> e demais características formais adotadas pela lei; II - a <b>destinação legal</b> do produto da sua arrecadação. Artigo 5º Os tributos são impostos, taxas e contribuições de melhoria. […] Artigo 16. Imposto é o tributo cuja obrigação tem por fato gerador uma situação <b>independente de qualquer atividade estatal específica</b>, relativa ao contribuinte.' },
    y145: { r: 'Constituição, art. 145, caput e § 2º', u: F, t: 'A União, os Estados, o Distrito Federal e os Municípios poderão instituir os seguintes tributos: I - <b>impostos</b>; II - <b>taxas</b>, em razão do exercício do <b>poder de polícia</b> ou pela utilização, <b>efetiva ou potencial</b>, de serviços públicos <b>específicos e divisíveis</b>, prestados ao contribuinte ou postos a sua disposição; III - <b>contribuição de melhoria</b>, decorrente de obras públicas. […] § 2º As taxas <b>não</b> poderão ter base de cálculo <b>própria de impostos</b>.' },
    y79: { r: 'CTN, art. 79', u: C, t: 'Os serviços públicos a que se refere o artigo 77 consideram-se: I - utilizados pelo contribuinte: a) <b>efetivamente</b>, quando por êle usufruídos a qualquer título; b) <b>potencialmente</b>, quando, sendo de <b>utilização compulsória</b>, sejam postos à sua disposição mediante atividade administrativa em efetivo funcionamento; II - <b>específicos</b>, quando possam ser destacados em unidades autônomas de intervenção, de utilidade, ou de necessidades públicas; III - <b>divisíveis</b>, quando suscetíveis de utilização, separadamente, por parte de <b>cada um</b> dos seus usuários.' },
    y81: { r: 'CTN, art. 81', u: C, t: 'A contribuição de melhoria […] é instituída para fazer face ao custo de obras públicas de que decorra <b>valorização imobiliária</b>, tendo como limite <b>total</b> a <b>despesa realizada</b> e como limite <b>individual</b> o <b>acréscimo de valor</b> que da obra resultar para cada imóvel beneficiado.' },
    y148: { r: 'Constituição, art. 148', u: F, t: 'A <b>União</b>, mediante <b>lei complementar</b>, poderá instituir empréstimos compulsórios: I - para atender a despesas extraordinárias, decorrentes de <b>calamidade pública</b>, de <b>guerra externa</b> ou sua iminência; II - no caso de <b>investimento público</b> de caráter <b>urgente</b> e de <b>relevante interesse nacional</b>, observado o disposto no artigo 150, III, "b". Parágrafo único. A aplicação dos recursos provenientes de empréstimo compulsório será <b>vinculada</b> à despesa que fundamentou sua instituição.' },
    y149: { r: 'Constituição, art. 149, caput e §§ 1º, 2º e 5º', u: F, t: 'Compete <b>exclusivamente à União</b> instituir contribuições <b>sociais</b>, de <b>intervenção no domínio econômico</b> e de interesse das <b>categorias profissionais ou econômicas</b> […]. § 1º A União, os Estados, o Distrito Federal e os Municípios instituirão, por meio de lei, contribuições para custeio de <b>regime próprio de previdência social</b>, cobradas dos servidores ativos, dos aposentados e dos pensionistas […]. § 2º As contribuições sociais e de intervenção no domínio econômico […]: I - <b>não incidirão</b> sobre as receitas decorrentes de <b>exportação</b>; II - incidirão também sobre a <b>importação</b> de produtos estrangeiros ou serviços; […] § 5º A União instituirá contribuição de intervenção no domínio econômico relativa a agentes econômicos de grande porte que prestem <b>serviços digitais</b> […]' },
    y149a: { r: 'Constituição, art. 149-A', u: F, t: 'Os <b>Municípios e o Distrito Federal</b> poderão instituir contribuição, na forma das respectivas leis, para o custeio, a expansão e a melhoria do serviço de <b>iluminação pública</b> e de sistemas de <b>monitoramento</b> para segurança e preservação de logradouros públicos, observado o disposto no artigo 150, I e III. Parágrafo único. É facultada a cobrança da contribuição a que se refere o caput, na <b>fatura de consumo de energia elétrica</b>.' }
  },
  lei: [['y3'], ['y4'], ['y145', 'y79'], ['y81', 'y148'], ['y149', 'y149a']],
  subs: [['con', 'Conceito de tributo'], ['esp', 'As cinco espécies'], ['tax', 'Taxas'], ['mel', 'Melhoria e empréstimo compulsório'], ['cto', 'Contribuições especiais']],
  tec: [],
  cards: [
    { id: 'jy-c1', f: 'Tributo × multa?', v: 'Só a multa é <b>sanção</b> de ato ilícito' },
    { id: 'jy-c2', f: 'Renda de crime é tributada?', v: '<b>Sim</b>' },
    { id: 'jy-c3', f: 'Atividade plenamente vinculada?', v: 'O fiscal <b>não escolhe</b> se cobra' },
    { id: 'jy-c4', f: 'O que define a natureza do tributo, no CTN?', v: 'O <b>fato gerador</b><br>Nome e destinação não importam' },
    { id: 'jy-c5', f: 'Quantas espécies de tributo?', v: '• CTN: <b>3</b><br>• STF: <b>5</b>' },
    { id: 'jy-c6', f: 'O que é imposto?', v: 'Tributo que <b>não depende</b> de ação do Estado para o contribuinte' },
    { id: 'jy-c7', f: 'Dois motivos para cobrar taxa?', v: '<b>Poder de polícia</b> e serviço específico <b>e</b> divisível' },
    { id: 'jy-c8', f: 'Taxa por serviço não usado?', v: '<b>Pode</b>, se o uso for obrigatório e o serviço existir' },
    { id: 'jy-c9', f: 'Taxa de iluminação pública?', v: '<b>Não</b> pode<br>Existe a contribuição' },
    { id: 'jy-c10', f: 'Taxa e base de cálculo de imposto?', v: 'Pode usar <b>elemento</b>, mas não ser <b>igual</b>' },
    { id: 'jy-c11', f: 'Limites da contribuição de melhoria?', v: '• Total: <b>gasto</b> da obra<br>• Individual: <b>valorização</b>' },
    { id: 'jy-c12', f: 'Empréstimo compulsório: quem e como?', v: '<b>União</b>, por <b>lei complementar</b>' },
    { id: 'jy-c13', f: 'Casos de empréstimo compulsório?', v: 'Calamidade, guerra externa, <b>investimento</b> urgente' },
    { id: 'jy-c14', f: 'Quem cria contribuições especiais?', v: 'Em regra, a <b>União</b>' },
    { id: 'jy-c15', f: 'Contribuição de iluminação pública?', v: '<b>Municípios e DF</b><br>Também paga monitoramento' },
    { id: 'jy-c16', f: 'Sociais e CIDE na exportação?', v: '<b>Não</b> incidem sobre a receita' }
  ],
  questoes: [
    { id: 'jy-ce01', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 2, k: 'jy-c1', l: ['y3'], q: 'A multa por infração não é tributo, porque constitui sanção de ato ilícito.', gab: 'C', com: 'Os dois são obrigatórios, mas só ela <b>pune</b>.' },
    { id: 'jy-ce02', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'jy-c2', l: ['y3'], q: 'A renda obtida com atividade ilícita pode ser tributada.', gab: 'C', com: 'O tributo recai sobre o <b>ganho</b>, e não sobre o crime.' },
    { id: 'jy-ce03', b: 'Cebraspe', tipo: 'CE', s: 'esp', d: 3, k: 'jy-c4', l: ['y4'], pg: 'i', q: 'Segundo o CTN, a natureza jurídica do tributo é definida pelo nome dado na lei.', gab: 'E', x: ['pelo nome dado na lei', 'pelo fato gerador'], com: '<b>O correto seria:</b> o <b>nome</b> é irrelevante para isso.' },
    { id: 'jy-ce04', b: 'Cebraspe', tipo: 'CE', s: 'tax', d: 3, k: 'jy-c8', l: ['y79'], q: 'A taxa pode ser cobrada por serviço de uso obrigatório posto à disposição do contribuinte, mesmo que ele não o use.', gab: 'C', com: 'É a utilização <b>potencial</b>.' },
    { id: 'jy-ce05', b: 'Cebraspe', tipo: 'CE', s: 'tax', d: 3, k: 'jy-c9', pg: 'x', q: 'O serviço de iluminação pública pode ser remunerado por taxa.', gab: 'E', x: ['pode', 'não pode'], com: '<b>O correto seria:</b> não dá para <b>dividir</b> o serviço por usuário; para isso, há a contribuição.' },
    { id: 'jy-ce06', b: 'Cebraspe', tipo: 'CE', s: 'tax', d: 3, k: 'jy-c10', l: ['y145'], pg: 't', q: 'A taxa não pode usar nenhum elemento da base de cálculo de um imposto.', gab: 'E', x: ['não pode usar nenhum', 'pode usar algum'], com: '<b>O correto seria:</b> o que se proíbe é a base <b>inteiramente igual</b>.' },
    { id: 'jy-ce07', b: 'Cebraspe', tipo: 'CE', s: 'mel', d: 3, k: 'jy-c11', l: ['y81'], q: 'Na contribuição de melhoria, o valor cobrado de cada dono não pode passar da valorização do seu imóvel.', gab: 'C', com: 'O total cobrado também não passa do <b>gasto</b> com a obra.' },
    { id: 'jy-ce08', b: 'Cebraspe', tipo: 'CE', s: 'cto', d: 3, k: 'jy-c16', l: ['y149'], q: 'As contribuições sociais e as de intervenção no domínio econômico não incidem sobre receitas de exportação.', gab: 'C', com: 'Na <b>importação</b>, elas incidem.' },
    { id: 'jy-ce09', b: 'Cebraspe', tipo: 'CE', s: 'mel', d: 3, k: 'jy-c12', l: ['y148'], pg: 'c', q: 'O empréstimo compulsório pode ser criado pela União por lei ordinária.', gab: 'E', x: ['lei ordinária', 'lei complementar'], com: '<b>O correto seria:</b> a Constituição <b>exige</b> essa espécie de lei no artigo 148.' },
    { id: 'jy-fgv01', b: 'FGV', tipo: 'ME', s: 'tax', d: 3, k: 'jy-c7', l: ['y145'], pg: 'cccc-', q: 'Um Município criou uma taxa para pagar a limpeza de ruas e praças, cobrada de todos os donos de imóveis. A cobrança é:',
      alt: ['válida, pois o serviço é público;', 'válida, pois basta criar a taxa por lei;', 'válida, se o valor for baixo;', 'inválida, pois Município não pode criar taxas;', 'inválida, pois o serviço não é divisível.'], gab: 4, com: 'Falta saber <b>quanto</b> cada um usa.', ex: ['Ele também precisa ser específico e divisível.', 'A lei não supre a falta de requisito.', 'O valor não muda a natureza do serviço.', 'Todos os entes podem.', ''] },
    { id: 'jy-fgv02', b: 'FGV', tipo: 'ME', s: 'mel', d: 3, k: 'jy-c11', l: ['y81'], pg: '-cccc', q: 'Uma obra pública custou R$ 900.000. O terreno de Lia valia R$ 200.000 e passou a valer R$ 230.000 por causa dela. Quanto ao limite individual, a contribuição de melhoria cobrada de Lia pode chegar a:',
      alt: ['R$ 30.000;', 'R$ 200.000;', 'R$ 230.000;', 'R$ 700.000;', 'R$ 900.000.'], gab: 0, com: 'É a <b>valorização</b> do terreno.', ex: ['', 'É o valor antigo do terreno.', 'É o valor novo do terreno.', 'Tira do custo o valor antigo.', 'É o limite total.'] },
    { id: 'jy-fgv03', b: 'FGV', tipo: 'ME', s: 'mel', d: 3, k: 'jy-c13', l: ['y148'], pg: 'cc-cc', q: 'Para pagar uma obra urgente e de relevante interesse nacional, a União quer criar um empréstimo compulsório. Ele depende de:',
      alt: ['medida provisória;', 'decreto do Presidente;', 'lei complementar;', 'lei ordinária e autorização dos Estados;', 'lei complementar e situação de guerra.'], gab: 2, com: 'Nesse caso, ainda espera o <b>ano seguinte</b>.', ex: ['Não pode tratar de matéria de lei complementar.', 'Tributo exige lei.', '', 'A espécie de lei é outra, e não há essa autorização.', 'A guerra é outro caso.'] },
    { id: 'jy-fgv04', b: 'FGV', tipo: 'ME', s: 'esp', d: 3, k: 'jy-c4', l: ['y4'], pg: '-cccc', q: 'Uma lei estadual criou uma “taxa de propriedade”, paga por quem tem carro, sem nenhum serviço nem fiscalização em troca. Essa cobrança tem natureza de:',
      alt: ['imposto;', 'taxa, por causa do nome;', 'contribuição de melhoria;', 'tarifa;', 'empréstimo compulsório.'], gab: 0, com: 'O fato gerador é só <b>ter o carro</b>.', ex: ['', 'O nome não importa.', 'Não há obra.', 'Não há contrato.', 'Não há devolução, e só a União pode criá-lo.'] },
    { id: 'jy-fgv05', b: 'FGV', tipo: 'ME', s: 'cto', d: 3, k: 'jy-c15', l: ['y149a'], pg: 'ccc-c', q: 'Uma cidade quer cobrar dos moradores para manter a iluminação das ruas e instalar câmeras de segurança. O caminho previsto na Constituição é:',
      alt: ['uma taxa de serviço público;', 'um imposto sobre energia;', 'uma contribuição de melhoria;', 'uma contribuição criada por lei municipal;', 'uma CIDE.'], gab: 3, com: 'O artigo 149-A inclui o <b>monitoramento</b>.', ex: ['O serviço não é divisível.', 'O Município não tem essa competência.', 'Não há obra que valorize imóveis.', '', 'É da União.'] },
    { id: 'jy-fgv06', b: 'FGV', tipo: 'ME', s: 'con', d: 3, k: 'jy-c2', l: ['y3'], pg: 'c-ccc', q: 'Um homem ganhou muito dinheiro com a venda de produtos falsificados. Quanto ao imposto sobre essa renda, o fisco:',
      alt: ['não pode cobrar, pois a atividade é ilícita;', 'pode cobrar, pois o ganho é o fato tributado;', 'só pode cobrar depois da condenação;', 'pode cobrar em dobro, como castigo;', 'deve trocar o imposto por multa.'], gab: 1, com: 'Quem lucra com o crime não fica em <b>vantagem</b>.', ex: ['A origem não afasta o tributo.', '', 'A cobrança não depende dela.', 'Tributo não é castigo.', 'São coisas diferentes.'] },
    { id: 'jy-fgv07', b: 'FGV', tipo: 'ME', s: 'esp', d: 3, k: 'jy-c6', l: ['y4'], pg: 'cccc-', q: 'Marta pagou imposto sobre a sua renda e exige que o governo asfalte a sua rua com esse dinheiro. O pedido não se sustenta no pagamento, porque o imposto:',
      alt: ['depende de obra que valorize o imóvel;', 'é devolvido no fim do ano;', 'só paga salários de servidores;', 'é cobrado por serviço específico;', 'não depende de atividade estatal ligada ao contribuinte.'], gab: 4, com: 'É tributo <b>não vinculado</b> a uma ação do Estado.', ex: ['Isso é a contribuição de melhoria.', 'A devolução é marca do empréstimo compulsório.', 'Ele paga gastos gerais.', 'Isso é a taxa.', ''] },
    { id: 'jy-fcc01', b: 'FCC', tipo: 'ME', s: 'con', d: 2, k: 'jy-c3', l: ['y3'], pg: 'cc-cc', q: 'A cobrança do tributo por atividade administrativa plenamente vinculada quer dizer que o fiscal',
      alt: ['pode perdoar a dívida por pena.', 'decide o valor caso a caso.', 'deve cobrar nos termos da lei, sem escolher.', 'só cobra se o contribuinte concordar.', 'precisa de ordem judicial para cobrar.'], gab: 2, com: 'Não há espaço para <b>conveniência</b>.', ex: ['Só a lei pode perdoar.', 'A lei define o valor.', '', 'O tributo é obrigatório.', 'A lei não exige isso.'] },
    { id: 'jy-fcc02', b: 'FCC', tipo: 'ME', s: 'esp', d: 2, k: 'jy-c5', l: ['y4'], pg: '-cccc', q: 'Pelo artigo 5º do CTN, os tributos são',
      alt: ['impostos, taxas e contribuições de melhoria.', 'impostos, taxas e tarifas.', 'impostos, multas e taxas.', 'só impostos e taxas.', 'impostos, preços públicos e multas.'], gab: 0, com: 'O CTN é de 1966 e usa a lista <b>curta</b>.', ex: ['', 'Tarifa não é tributo.', 'Multa não é tributo.', 'Falta uma espécie.', 'Os dois últimos não são tributos.'] },
    { id: 'jy-fcc03', b: 'FCC', tipo: 'ME', s: 'tax', d: 2, k: 'jy-c7', l: ['y145'], pg: 'ccc-c', q: 'É fato gerador de taxa',
      alt: ['a propriedade de imóvel urbano.', 'a renda do trabalho.', 'a valorização do imóvel por obra pública.', 'o exercício regular do poder de polícia.', 'a venda de mercadorias.'], gab: 3, com: 'É atividade do Estado <b>dirigida</b> ao contribuinte.', ex: ['É de imposto.', 'É de imposto.', 'É da contribuição de melhoria.', '', 'É de imposto.'] },
    { id: 'jy-fcc04', b: 'FCC', tipo: 'ME', s: 'tax', d: 3, k: 'jy-c8', l: ['y79'], pg: 'c-ccc', q: 'Serviço público divisível é aquele que',
      alt: ['é pago em parcelas.', 'pode ser utilizado separadamente por cada usuário.', 'é prestado por mais de um ente.', 'atende a toda a população, sem distinção.', 'funciona só em alguns dias.'], gab: 1, com: 'Dá para saber <b>quem</b> usou.', ex: ['A forma de pagar não importa.', '', 'O número de entes não importa.', 'Esse é o serviço geral.', 'O horário não importa.'] },
    { id: 'jy-fcc05', b: 'FCC', tipo: 'ME', s: 'mel', d: 3, k: 'jy-c13', l: ['y148'], pg: 'cccc-', q: 'Autoriza a criação de empréstimo compulsório',
      alt: ['o pagamento de juros da dívida pública.', 'a queda na arrecadação dos Estados.', 'o aumento de salário dos servidores.', 'a necessidade de reduzir o consumo.', 'a despesa extraordinária decorrente de calamidade pública.'], gab: 4, com: 'Está no inciso <b>I</b> do artigo 148.', ex: ['Não está na Constituição.', 'Não está na Constituição.', 'Não está na Constituição.', 'O CTN previa caso parecido, que a Constituição não manteve.', ''] },
    { id: 'jy-fcc06', b: 'FCC', tipo: 'ME', s: 'cto', d: 2, k: 'jy-c14', l: ['y149'], pg: 'cc-cc', q: 'As contribuições de intervenção no domínio econômico são de competência',
      alt: ['dos Estados.', 'dos Municípios.', 'exclusiva da União.', 'de todos os entes.', 'da União e do Distrito Federal.'], gab: 2, com: 'São conhecidas como <b>CIDE</b>.', ex: ['Eles não têm essa competência.', 'Eles não têm essa competência.', '', 'A regra é exclusiva.', 'A regra é exclusiva.'] },
    { id: 'jy-fcc07', b: 'FCC', tipo: 'ME', s: 'cto', d: 3, k: 'jy-c14', l: ['y149'], pg: '-cccc', q: 'Os Estados podem instituir contribuição para custear',
      alt: ['o regime próprio de previdência dos seus servidores.', 'os conselhos de profissões.', 'a seguridade social de todos os trabalhadores.', 'a iluminação pública das cidades.', 'a intervenção na economia.'], gab: 0, com: 'É a exceção para o <b>próprio</b> servidor.', ex: ['', 'É da União.', 'É da União.', 'É dos Municípios e do Distrito Federal.', 'É da União.'] },
    { id: 'jy-fcc08', b: 'FCC', tipo: 'ME', s: 'mel', d: 1, k: 'jy-c11', l: ['y81'], pg: 'ccc-c', q: 'A contribuição de melhoria tem como fato gerador',
      alt: ['a compra do imóvel.', 'a simples realização da obra.', 'a reforma feita pelo dono do imóvel.', 'a valorização imobiliária decorrente de obra pública.', 'a coleta de lixo.'], gab: 3, com: 'Sem o <b>ganho</b> de valor, não há cobrança.', ex: ['É fato de imposto.', 'Falta a valorização.', 'A obra precisa ser pública.', '', 'É serviço que permite taxa.'] }
  ]
});
})();
