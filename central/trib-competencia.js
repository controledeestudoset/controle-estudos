/* Central de Estudos — Direito Tributário › Competência tributária. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm';
const F = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm';
centralAdd({
  id: 'trib-competencia', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, arts. 146, 146-A, 147 e 153 a 156-A, e CTN, arts. 6º a 8º, conferidos no Planalto; exemplos e questões próprios',
  resumo: [
    { t: '🗝️ O que é competência', ini: 'é o poder de criar o tributo por lei própria. A Constituição reparte esse poder.', h: `
      <p><b>A Constituição não cria tributo.</b> Ela diz quem pode criar. Quem cria é a <b>lei</b> do ente.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Marca</th><th>Quer dizer</th></tr></thead><tbody>
      <tr><td><b>Indele&shy;gável</b></td><td>Não passa a outro ente</td></tr>
      <tr><td><b>Irrenun&shy;ciável</b></td><td>O ente não abre mão dela</td></tr>
      <tr><td><b>Não caduca</b></td><td>Não usar não faz perder</td></tr>
      <tr><td><b>Faculta&shy;tiva</b></td><td>Em regra, o ente decide se cria</td></tr></tbody></table></div>
      <p><b>Exemplo:</b> a União nunca criou o imposto sobre grandes fortunas. Nem por isso um Estado pode criá-lo.</p>
      <p><b>Dividir o dinheiro não divide o poder.</b> O tributo com receita repartida continua sob a lei de quem recebeu a competência.</p>` },
    { t: '🤲 Criar × cobrar', ini: 'criar o tributo não se passa a ninguém. Cobrar pode ser passado.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tarefa</th><th>Pode passar?</th></tr></thead><tbody>
      <tr><td><b>Criar</b> o tributo</td><td><b>Não</b></td></tr>
      <tr><td><b>Arrecadar</b>, fiscalizar, executar leis</td><td><b>Sim</b>, a outra pessoa de direito <b>público</b></td></tr></tbody></table></div>
      <p><b>Quem recebe a tarefa</b> leva junto as <b>garantias</b> e os privilégios processuais.</p>
      <p><b>Quem passou pode tomar de volta</b> quando quiser, sozinho.</p>
      <p><b>Banco particular</b> que só recebe o pagamento não ganhou competência. Isso <b>não é delegação</b>.</p>` },
    { t: '🗺️ Imposto de cada um', ini: 'decore os três de Estados e os três de Municípios. O resto é, em regra, da União.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ente</th><th>Impostos</th></tr></thead><tbody>
      <tr><td><b>União</b></td><td>II, IE, IR, IPI, IOF, ITR, grandes fortunas e <b>Seletivo</b></td></tr>
      <tr><td><b>Estados</b></td><td>ITCMD, ICMS, IPVA</td></tr>
      <tr><td><b>Muni&shy;cípios</b></td><td>IPTU, ITBI, ISS</td></tr>
      <tr><td><b>DF</b></td><td>Os dos Estados <b>e</b> os dos Municípios</td></tr></tbody></table></div>
      <p><b>Imóvel mudou de dono?</b> De graça ou por herança, imposto do <b>Estado</b>. Por venda, do <b>Município</b>.</p>
      <p><b>Território Federal:</b> os estaduais são da <b>União</b>. Os municipais também, se ele <b>não</b> for dividido em Municípios.</p>
      <p><b>Reforma:</b> o <b>IBS</b> tem competência <b>compartilhada</b> entre Estados, DF e Municípios. Ele vai ocupar o lugar do ICMS e do ISS.</p>` },
    { t: '⚔️ Poderes extras da União', ini: 'só a União pode criar impostos além da lista.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Residual</th><th>De guerra</th></tr></thead><tbody>
      <tr><td><b>Quando</b></td><td>A qual&shy;quer tempo</td><td>Guerra <b>externa</b> ou iminência</td></tr>
      <tr><td><b>Lei</b></td><td><b>Comple&shy;mentar</b></td><td>Não exige comple&shy;mentar</td></tr>
      <tr><td><b>Fato</b></td><td>Tem de ser <b>novo</b></td><td>Pode ser de <b>outro ente</b></td></tr></tbody></table></div>
      <p><b>Residual:</b> deve ser <b>não cumulativo</b> e não usar fato gerador <b>nem</b> base de cálculo próprios dos impostos já previstos.</p>
      <p><b>De guerra:</b> acabada a causa, ele sai <b>aos poucos</b>.</p>` },
    { t: '⚖️ Conflitos', ini: 'às vezes, dois entes querem cobrar pelo mesmo fato.', h: `
      <p><b>Quem resolve:</b> a <b>lei complementar</b>. Ela também traz as <b>normas gerais</b>, como o fato gerador, a base e o contribuinte de cada imposto.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Nome</th><th>O que é</th></tr></thead><tbody>
      <tr><td><b>Bitribu&shy;tação</b></td><td><b>Dois entes</b> cobram pelo mesmo fato</td></tr>
      <tr><td><b>Bis in idem</b></td><td>O <b>mesmo ente</b> cobra duas vezes pelo mesmo fato</td></tr></tbody></table></div>
      <p><b>Bitributação</b> é, em regra, <b>proibida</b>. O imposto de guerra é uma exceção.</p>
      <p><b>Exemplo:</b> um Município cobra IPTU e a União cobra ITR pela mesma área. Só um dos dois está certo.</p>` }
  ],
  bizus: ['A Constituição reparte; a lei cria.', 'Criar não se passa; cobrar, sim.', 'Doou, Estado; vendeu, Município.', 'Residual é novo; guerra pode repetir.', 'Bi: dois entes. Bis: de novo, o mesmo.'],
  jogos: [
    { id: 'jo-j1', tipo: 'liga', t: 'Quem faz?', op: ['Constituição', 'Lei do ente'], itens: [
      { q: 'Diz quem pode criar cada imposto', r: 0, e: 'Ela reparte o poder.' }, { q: 'Cria o imposto', r: 1, e: 'É a lei que institui.' }] },
    { id: 'jo-j2', tipo: 'liga', t: 'Pode ser passado a outro ente?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Fiscalizar o tributo', r: 0, e: 'É função delegável.' }, { q: 'Criar o tributo', r: 1, e: 'A competência é indelegável.' }] },
    { id: 'jo-j3', tipo: 'liga', t: 'De quem é o imposto?', op: ['União', 'Estados', 'Municípios'], itens: [
      { q: 'Venda de um apartamento', r: 2, e: 'É o ITBI.' }, { q: 'Doação de um apartamento', r: 1, e: 'É o ITCMD.' }, { q: 'Propriedade de uma fazenda em área rural', r: 0, e: 'É o ITR.' }] },
    { id: 'jo-j4', tipo: 'liga', t: 'Residual ou de guerra?', op: ['Residual', 'De guerra'], itens: [
      { q: 'Precisa de lei complementar', r: 0, e: 'Está no artigo 154, I.' }, { q: 'Pode usar fato de imposto estadual', r: 1, e: 'Está no artigo 154, II.' }] },
    { id: 'jo-j5', tipo: 'liga', t: 'Qual é o nome?', op: ['Bitributação', 'Bis in idem'], itens: [
      { q: 'Dois Estados cobram pelo mesmo fato', r: 0, e: 'São entes diferentes.' }, { q: 'A União cobra duas vezes pelo mesmo fato', r: 1, e: 'É o mesmo ente.' }] }
  ],
  fonte: {
    o6: { r: 'CTN, art. 6º', u: C, t: 'A atribuição constitucional de competência tributária compreende a <b>competência legislativa plena</b>, ressalvadas as limitações contidas na Constituição Federal […]. Parágrafo único. Os tributos cuja <b>receita seja distribuída</b>, no todo ou em parte, a outras pessoas jurídicas de direito público pertencerá à competência legislativa <b>daquela a que tenham sido atribuídos</b>.' },
    o7: { r: 'CTN, art. 7º', u: C, t: 'A competência tributária é <b>indelegável</b>, salvo atribuição das funções de <b>arrecadar ou fiscalizar</b> tributos, ou de <b>executar</b> leis, serviços, atos ou decisões administrativas em matéria tributária, conferida por uma pessoa jurídica de direito <b>público</b> a outra […]. § 1º A atribuição compreende as <b>garantias e os privilégios processuais</b> […]. § 2º A atribuição pode ser <b>revogada, a qualquer tempo, por ato unilateral</b> […]. § 3º <b>Não constitui delegação</b> de competência o cometimento, a pessoas de direito <b>privado</b>, do encargo ou da função de arrecadar tributos.' },
    o8: { r: 'CTN, art. 8º', u: C, t: 'O <b>não-exercício</b> da competência tributária <b>não a defere</b> a pessoa jurídica de direito público diversa daquela a que a Constituição a tenha atribuído.' },
    o153: { r: 'Constituição, art. 153', u: F, t: 'Compete à <b>União</b> instituir impostos sobre: I - importação de produtos estrangeiros; II - exportação, para o exterior, de produtos nacionais ou nacionalizados; III - renda e proventos de qualquer natureza; IV - produtos industrializados; V - operações de crédito, câmbio e seguro, ou relativas a títulos ou valores mobiliários; VI - propriedade territorial <b>rural</b>; VII - <b>grandes fortunas</b>, nos termos de lei complementar. VIII - produção, extração, comercialização ou importação de bens e serviços <b>prejudiciais à saúde ou ao meio ambiente</b>, nos termos de lei complementar.' },
    o155: { r: 'Constituição, art. 155, caput', u: F, t: 'Compete aos <b>Estados e ao Distrito Federal</b> instituir impostos sobre: I - transmissão <b>causa mortis e doação</b>, de quaisquer bens ou direitos; II - operações relativas à <b>circulação de mercadorias</b> e sobre prestações de serviços de transporte interestadual e intermunicipal e de comunicação […]; III - propriedade de <b>veículos automotores</b>.' },
    o156: { r: 'Constituição, arts. 156, caput, e 156-A', u: F, t: 'Artigo 156. Compete aos <b>Municípios</b> instituir impostos sobre: I - propriedade <b>predial e territorial urbana</b>; II - transmissão "inter vivos", a qualquer título, por ato <b>oneroso</b>, de bens imóveis […]; III - <b>serviços</b> de qualquer natureza, não compreendidos no artigo 155, II […]. Artigo 156-A. Lei complementar instituirá imposto sobre <b>bens e serviços</b> de competência <b>compartilhada</b> entre Estados, Distrito Federal e Municípios.' },
    o147: { r: 'Constituição, art. 147', u: F, t: 'Competem à <b>União, em Território Federal</b>, os impostos <b>estaduais</b> e, se o Território <b>não for dividido em Municípios</b>, cumulativamente, os impostos <b>municipais</b>; ao <b>Distrito Federal</b> cabem os impostos <b>municipais</b>.' },
    o154: { r: 'Constituição, art. 154', u: F, t: 'A União poderá instituir: I - mediante <b>lei complementar</b>, impostos não previstos no artigo anterior, desde que sejam <b>não-cumulativos</b> e não tenham <b>fato gerador ou base de cálculo próprios</b> dos discriminados nesta Constituição; II - na iminência ou no caso de <b>guerra externa</b>, impostos extraordinários, <b>compreendidos ou não</b> em sua competência tributária, os quais serão suprimidos, <b>gradativamente</b>, cessadas as causas de sua criação.' },
    o146: { r: 'Constituição, art. 146, I a III, “a”', u: F, t: 'Cabe à <b>lei complementar</b>: I - dispor sobre <b>conflitos de competência</b>, em matéria tributária, entre a União, os Estados, o Distrito Federal e os Municípios; II - regular as <b>limitações constitucionais</b> ao poder de tributar; III - estabelecer <b>normas gerais</b> em matéria de legislação tributária, especialmente sobre: a) definição de tributos e de suas espécies, bem como, em relação aos impostos discriminados nesta Constituição, a dos respectivos <b>fatos geradores, bases de cálculo e contribuintes</b>; […]' }
  },
  lei: [['o6', 'o8'], ['o7'], ['o153', 'o155', 'o156', 'o147'], ['o154'], ['o146']],
  subs: [['con', 'Conceito e características'], ['del', 'Criar × cobrar'], ['imp', 'Impostos de cada ente'], ['res', 'Residual e de guerra'], ['cnf', 'Conflitos e lei complementar']],
  tec: [],
  cards: [
    { id: 'jo-c1', f: 'A Constituição cria tributos?', v: '<b>Não</b>: reparte o poder<br>Quem cria é a <b>lei</b> do ente' },
    { id: 'jo-c2', f: 'A competência pode ser delegada?', v: '<b>Não</b>' },
    { id: 'jo-c3', f: 'O que pode passar a outra pessoa pública?', v: '<b>Arrecadar, fiscalizar</b> e executar leis, com as garantias processuais' },
    { id: 'jo-c4', f: 'Dá para retomar a cobrança delegada?', v: 'Sim, <b>a qualquer tempo</b>, por ato unilateral' },
    { id: 'jo-c5', f: 'Banco privado que recebe o tributo?', v: '<b>Não</b> é delegação de competência' },
    { id: 'jo-c6', f: 'O ente não criou o imposto. Outro pode?', v: '<b>Não</b>' },
    { id: 'jo-c7', f: 'Três impostos dos Estados?', v: '• <b>ITCMD</b><br>• <b>ICMS</b><br>• <b>IPVA</b>' },
    { id: 'jo-c8', f: 'Três impostos dos Municípios?', v: '• <b>IPTU</b><br>• <b>ITBI</b><br>• <b>ISS</b>' },
    { id: 'jo-c9', f: 'Impostos do Distrito Federal?', v: 'Os <b>estaduais</b> e os <b>municipais</b>' },
    { id: 'jo-c10', f: 'Impostos em Território Federal?', v: '• Estaduais: <b>União</b><br>• Municipais: União, só se <b>não</b> houver Municípios' },
    { id: 'jo-c11', f: 'Imposto residual: quais exigências?', v: 'União, <b>lei complementar</b>, não cumulativo, fato e base <b>novos</b>' },
    { id: 'jo-c12', f: 'Imposto extraordinário de guerra?', v: 'Pode usar fato de <b>outro ente</b><br>Acaba <b>aos poucos</b>' },
    { id: 'jo-c13', f: 'Competência do IBS?', v: '<b>Compartilhada</b>: Estados, DF e Municípios' },
    { id: 'jo-c14', f: 'Bitributação × bis in idem?', v: '• Bitributação: <b>dois entes</b><br>• Bis in idem: o <b>mesmo</b> ente' },
    { id: 'jo-c15', f: 'O que cuida de conflitos e normas gerais?', v: '<b>Lei complementar</b>' },
    { id: 'jo-c16', f: 'Receita repartida muda a competência?', v: '<b>Não</b>' }
  ],
  questoes: [
    { id: 'jo-ce01', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 2, k: 'jo-c1', pg: 'c', q: 'A Constituição Federal cria diretamente os impostos de cada ente.', gab: 'E', x: ['cria diretamente os impostos de cada ente', 'reparte entre os entes o poder de criar impostos'], com: '<b>O correto seria:</b> quem cria o tributo é a <b>lei</b> do ente competente.' },
    { id: 'jo-ce02', b: 'Cebraspe', tipo: 'CE', s: 'del', d: 3, k: 'jo-c4', l: ['o7'], q: 'A função de arrecadar tributo passada a outra pessoa de direito público pode ser retomada a qualquer tempo, por ato unilateral de quem a passou.', gab: 'C', com: 'Não é preciso <b>acordo</b> entre as partes.' },
    { id: 'jo-ce03', b: 'Cebraspe', tipo: 'CE', s: 'del', d: 3, k: 'jo-c3', l: ['o7'], pg: 'x', q: 'Quem recebe a função de arrecadar o tributo não recebe as garantias processuais de quem a conferiu.', gab: 'E', x: ['não recebe', 'recebe também'], com: '<b>O correto seria:</b> elas <b>acompanham</b> a função, pelo artigo 7º, § 1º.' },
    { id: 'jo-ce04', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'jo-c6', l: ['o8'], q: 'Se a União não cria o imposto sobre grandes fortunas, os Estados não podem criá-lo em seu lugar.', gab: 'C', com: 'Não usar a competência <b>não a transfere</b>.' },
    { id: 'jo-ce05', b: 'Cebraspe', tipo: 'CE', s: 'imp', d: 2, k: 'jo-c9', l: ['o147'], q: 'Ao Distrito Federal cabem tanto os impostos estaduais quanto os municipais.', gab: 'C', com: 'Ele <b>não se divide</b> em Municípios.' },
    { id: 'jo-ce06', b: 'Cebraspe', tipo: 'CE', s: 'res', d: 3, k: 'jo-c11', l: ['o154'], pg: 'x', q: 'O imposto residual da União deve ser cumulativo.', gab: 'E', x: ['cumulativo', 'não cumulativo'], com: '<b>O correto seria:</b> essa é uma das <b>exigências</b> do artigo 154, I.' },
    { id: 'jo-ce07', b: 'Cebraspe', tipo: 'CE', s: 'res', d: 3, k: 'jo-c12', l: ['o154'], q: 'Em caso de guerra externa, a União pode criar imposto extraordinário sobre fato que pertence à competência dos Estados.', gab: 'C', com: 'É uma exceção à proibição de <b>bitributação</b>.' },
    { id: 'jo-ce08', b: 'Cebraspe', tipo: 'CE', s: 'cnf', d: 3, k: 'jo-c15', l: ['o146'], pg: 'c', q: 'Cabe à resolução do Senado dispor sobre conflitos de competência tributária entre os entes.', gab: 'E', x: ['resolução do Senado', 'lei complementar'], com: '<b>O correto seria:</b> a Constituição <b>reserva</b> esse tema a ela no artigo 146.' },
    { id: 'jo-ce09', b: 'Cebraspe', tipo: 'CE', s: 'cnf', d: 3, k: 'jo-c14', pg: 'i', q: 'Há bitributação quando um único ente cobra mais de um tributo pelo mesmo fato.', gab: 'E', x: ['um único ente cobra', 'entes diferentes cobram'], com: '<b>O correto seria:</b> se o ente é o <b>mesmo</b>, o nome é bis in idem.' },
    { id: 'jo-fgv01', b: 'FGV', tipo: 'ME', s: 'con', d: 3, k: 'jo-c16', l: ['o6'], pg: 'cccc-', q: 'Parte da receita do IPVA vai para os Municípios. Por isso, um Município quer aprovar lei própria para mudar a alíquota desse imposto. Ele:',
      alt: ['pode, pois fica com parte do dinheiro;', 'pode, se o Estado não se opuser;', 'pode, por decreto;', 'não pode, pois o IPVA é da União;', 'não pode, pois a competência continua com o Estado.'], gab: 4, com: 'Dividir a <b>receita</b> não divide a competência.', ex: ['Receber receita não dá poder de legislar.', 'A competência não passa por silêncio.', 'Nem por lei o Município poderia.', 'Ele é dos Estados e do DF.', ''] },
    { id: 'jo-fgv02', b: 'FGV', tipo: 'ME', s: 'con', d: 3, k: 'jo-c6', l: ['o8'], pg: 'cc-cc', q: 'Um Município nunca criou o ISS. O Estado, vendo isso, quer criar um imposto sobre os mesmos serviços dentro daquele Município. A ideia é:',
      alt: ['viável, depois de cinco anos sem cobrança;', 'viável, pois o Município renunciou ao imposto;', 'inviável, pois a falta de uso não passa a competência ao Estado;', 'inviável, pois o ISS é da União;', 'viável, com lei estadual.'], gab: 2, com: 'A competência <b>não caduca</b> nem muda de dono.', ex: ['Não há prazo para usar a competência.', 'A competência é irrenunciável.', '', 'Ele é dos Municípios.', 'A lei estadual não alcança imposto alheio.'] },
    { id: 'jo-fgv03', b: 'FGV', tipo: 'ME', s: 'imp', d: 3, k: 'jo-c10', l: ['o147'], pg: '-cccc', q: 'Em um Território Federal dividido em Municípios, o IPVA e o IPTU cabem, nessa ordem:',
      alt: ['à União e aos Municípios;', 'à União e à União;', 'ao Território e à União;', 'ao Território e aos Municípios;', 'aos Municípios e à União.'], gab: 0, com: 'O Território não tem impostos <b>próprios</b>.', ex: ['', 'Isso valeria sem divisão em Municípios.', 'O Território não os recebe.', 'Os estaduais são da União.', 'É a ordem contrária.'] },
    { id: 'jo-fgv04', b: 'FGV', tipo: 'ME', s: 'del', d: 3, k: 'jo-c5', l: ['o7'], pg: 'ccc-c', q: 'Um Município contratou um banco privado para receber os pagamentos do IPTU. Para o CTN, esse contrato:',
      alt: ['é nulo, pois só órgão público recebe tributo;', 'transfere ao banco o poder de mudar a alíquota;', 'transfere ao banco o poder de criar o imposto;', 'não é delegação de competência tributária;', 'depende de lei complementar federal.'], gab: 3, com: 'O banco só <b>recebe</b> o dinheiro.', ex: ['O CTN admite essa tarefa.', 'Isso depende de lei municipal.', 'Esse poder não se transfere.', '', 'O CTN não exige isso.'] },
    { id: 'jo-fgv05', b: 'FGV', tipo: 'ME', s: 'res', d: 3, k: 'jo-c11', l: ['o154'], pg: 'c-ccc', q: 'A União quer criar um imposto que não está na Constituição. Para isso, ele precisa:',
      alt: ['ser criado por lei ordinária e ser cumulativo;', 'vir de lei complementar e ter fato gerador e base novos;', 'ser aprovado pelos Estados;', 'existir só durante guerra externa;', 'repetir a base de cálculo de imposto estadual.'], gab: 1, com: 'São as exigências da competência <b>residual</b>.', ex: ['As duas exigências estão trocadas.', '', 'Não há essa aprovação.', 'Esse é o imposto extraordinário.', 'A base não pode ser de imposto já previsto.'] },
    { id: 'jo-fgv06', b: 'FGV', tipo: 'ME', s: 'imp', d: 3, k: 'jo-c7', l: ['o155'], pg: 'cccc-', q: 'Ana doou um apartamento à filha, sem receber nada. O imposto sobre essa transmissão é de competência:',
      alt: ['do Município, pois envolve imóvel;', 'da União, pois houve acréscimo de patrimônio;', 'de nenhum ente, pois não houve pagamento;', 'do Estado e do Município, juntos;', 'do Estado, pois houve doação.'], gab: 4, com: 'Doação é transmissão <b>gratuita</b>.', ex: ['O imposto municipal exige ato oneroso.', 'O imposto sobre doação não é dela.', 'A doação é tributada.', 'Só um ente tributa a transmissão.', ''] },
    { id: 'jo-fgv07', b: 'FGV', tipo: 'ME', s: 'res', d: 3, k: 'jo-c12', l: ['o154'], pg: 'cc-cc', q: 'Terminada a guerra externa que levou à criação de um imposto extraordinário, esse imposto deve ser:',
      alt: ['mantido como imposto permanente;', 'repassado aos Estados;', 'suprimido gradativamente;', 'extinto no mesmo dia;', 'devolvido aos contribuintes.'], gab: 2, com: 'A Constituição não fala em corte <b>imediato</b>.', ex: ['Ele depende da causa que o criou.', 'Não existe esse repasse.', '', 'A retirada é aos poucos.', 'A devolução é própria do empréstimo compulsório.'] },
    { id: 'jo-fcc01', b: 'FCC', tipo: 'ME', s: 'con', d: 2, k: 'jo-c2', l: ['o7'], pg: '-cccc', q: 'Segundo o CTN, a competência tributária é',
      alt: ['indelegável.', 'transferível a empresas privadas.', 'renunciável por lei do ente.', 'delegável por contrato.', 'perdida após cinco anos sem uso.'], gab: 0, com: 'O que se delega são <b>funções</b>, como fiscalizar.', ex: ['', 'Elas podem só receber pagamentos.', 'O ente não pode abrir mão dela.', 'Nem contrato nem lei a transferem.', 'Ela não caduca.'] },
    { id: 'jo-fcc02', b: 'FCC', tipo: 'ME', s: 'imp', d: 2, k: 'jo-c8', l: ['o156'], pg: 'ccc-c', q: 'Compete aos Municípios instituir imposto sobre',
      alt: ['a propriedade rural.', 'a doação de bens.', 'a propriedade de veículos.', 'a transmissão onerosa de imóveis entre vivos.', 'as operações de crédito.'], gab: 3, com: 'É o <b>ITBI</b>, quando há venda, por exemplo.', ex: ['É da União.', 'É dos Estados e do DF.', 'É dos Estados e do DF.', '', 'É da União.'] },
    { id: 'jo-fcc03', b: 'FCC', tipo: 'ME', s: 'del', d: 2, k: 'jo-c3', l: ['o7'], pg: 'c-ccc', q: 'Pode ser atribuída por uma pessoa jurídica de direito público a outra a função de',
      alt: ['criar tributo novo.', 'fiscalizar tributos.', 'majorar as alíquotas.', 'definir o fato gerador.', 'conceder isenção por lei.'], gab: 1, com: 'É uma das <b>exceções</b> do artigo 7º.', ex: ['A competência é indelegável.', '', 'Isso é legislar sobre o tributo.', 'Isso é legislar sobre o tributo.', 'Isso cabe ao ente competente.'] },
    { id: 'jo-fcc04', b: 'FCC', tipo: 'ME', s: 'imp', d: 2, k: 'jo-c13', l: ['o156'], pg: 'cccc-', q: 'O imposto sobre bens e serviços do artigo 156-A da Constituição é de competência',
      alt: ['exclusiva da União.', 'residual da União.', 'exclusiva dos Estados.', 'exclusiva dos Municípios.', 'compartilhada entre Estados, Distrito Federal e Municípios.'], gab: 4, com: 'A <b>lei complementar</b> institui esse imposto.', ex: ['Da União é a CBS, uma contribuição.', 'Ele está previsto no próprio texto.', 'Os Municípios também participam.', 'Os Estados também participam.', ''] },
    { id: 'jo-fcc05', b: 'FCC', tipo: 'ME', s: 'cnf', d: 2, k: 'jo-c15', l: ['o146'], pg: 'cc-cc', q: 'Em relação aos impostos previstos na Constituição, cabe à lei complementar definir',
      alt: ['o valor de cada cobrança.', 'o nome dos fiscais.', 'os fatos geradores, as bases de cálculo e os contribuintes.', 'a alíquota de todos os Municípios.', 'o prazo de cada auditoria.'], gab: 2, com: 'É tarefa de <b>norma geral</b>.', ex: ['Isso se faz no lançamento.', 'Não é matéria dessa lei.', '', 'Cada ente fixa a sua, dentro dos limites.', 'Não é o que o artigo 146 lista.'] },
    { id: 'jo-fcc06', b: 'FCC', tipo: 'ME', s: 'cnf', d: 2, k: 'jo-c14', pg: '-cccc', q: 'Ocorre bis in idem quando',
      alt: ['o mesmo ente tributa duas vezes o mesmo fato.', 'a União e um Estado cobram pelo mesmo fato.', 'o contribuinte paga em atraso.', 'dois Municípios cobram ISS pelo mesmo serviço.', 'um ente deixa de cobrar o imposto.'], gab: 0, com: 'A palavra-chave é <b>mesmo ente</b>.', ex: ['', 'São entes diferentes: bitributação.', 'Isso gera juros e multa.', 'São entes diferentes: bitributação.', 'Aí não há cobrança.'] },
    { id: 'jo-fcc07', b: 'FCC', tipo: 'ME', s: 'imp', d: 2, k: 'jo-c7', l: ['o155'], pg: 'ccc-c', q: 'São impostos de competência dos Estados',
      alt: ['ISS e ICMS.', 'IPTU e ITBI.', 'IOF e IPI.', 'ITCMD e IPVA.', 'ITR e IPVA.'], gab: 3, com: 'Eles também são do <b>DF</b>.', ex: ['O ISS é dos Municípios.', 'São dos Municípios.', 'São da União.', '', 'O ITR é da União.'] },
    { id: 'jo-fcc08', b: 'FCC', tipo: 'ME', s: 'con', d: 1, k: 'jo-c1', pg: 'c-ccc', q: 'O imposto previsto na Constituição passa a existir quando é instituído por',
      alt: ['decisão judicial.', 'lei do ente competente.', 'portaria do órgão de arrecadação.', 'contrato com o contribuinte.', 'costume da região.'], gab: 1, com: 'A Constituição só <b>autoriza</b> a criação.', ex: ['O juiz não cria tributo.', '', 'Portaria não cria tributo.', 'O tributo não depende de acordo.', 'O costume não cria tributo.'] }
  ]
});
})();
