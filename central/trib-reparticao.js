/* Central de Estudos — Direito Tributário › Repartição de receitas. Conteúdo autoral; ids FIXOS. */
(() => {
const F = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm';
centralAdd({
  id: 'trib-reparticao', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, arts. 153, § 5º, e 157 a 162, conferidos no Planalto; exemplos e questões próprios',
  resumo: [
    { t: '⬇️ A ideia', ini: 'o dinheiro desce: do ente maior para o menor. Nunca sobe.', h: `
      <p><b>A União</b> reparte com Estados, DF e Municípios. <b>Os Estados</b> repartem com os seus Municípios. <b>O Município</b> não reparte com ninguém.</p>
      <p><b>Repartir a receita não muda a competência.</b> Quem recebe parte do IPVA não passa a poder legislar sobre ele.</p>
      <p><b>Imposto de renda na fonte:</b> o valor retido dos pagamentos que o Estado ou o Município faz <b>fica com ele</b>. O mesmo vale para as suas <b>autarquias e fundações</b>.</p>
      <p><b>Exemplo:</b> a prefeitura paga o salário de Rui e retém R$ 300 de imposto de renda. Os R$ 300 são <b>da prefeitura</b>.</p>` },
    { t: '🏘️ O que vai ao Município', ini: 'decore estes percentuais. Eles aparecem em quase toda prova.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Imposto</th><th>Parte do Município</th></tr></thead><tbody>
      <tr><td><b>ITR</b>, da União</td><td><b>50%</b>, ou <b>100%</b> se ele fiscaliza e cobra</td></tr>
      <tr><td><b>IPVA</b>, do Estado</td><td><b>50%</b></td></tr>
      <tr><td><b>ICMS</b>, do Estado</td><td><b>25%</b></td></tr>
      <tr><td><b>IBS</b> do Estado</td><td><b>25%</b></td></tr></tbody></table></div>
      <p><b>IPVA:</b> conta o lugar do <b>licenciamento</b>. Para barco e avião, conta o <b>domicílio</b> do dono.</p>
      <p><b>ITCMD não é repartido.</b> Fica todo com o Estado.</p>` },
    { t: '📐 Divisão entre os Municípios', ini: 'os 25% são divididos entre as cidades por critérios diferentes.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>ICMS</th><th>IBS</th></tr></thead><tbody>
      <tr><td>Mínimo de <b>65%</b> pelo valor adicio&shy;nado</td><td><b>80%</b> pela <b>popu&shy;lação</b></td></tr>
      <tr><td>Até 35% por lei estadual. Nela, ao menos <b>10 pontos</b> pela educação</td><td><b>10%</b> pela <b>educação</b></td></tr>
      <tr><td></td><td><b>5%</b> pelo <b>meio ambiente</b></td></tr>
      <tr><td></td><td><b>5%</b> em partes <b>iguais</b></td></tr></tbody></table></div>
      <p><b>Mudança de lógica:</b> no ICMS, ganha mais a cidade que <b>produz</b>. No IBS, a cidade com mais <b>gente</b>.</p>` },
    { t: '🧮 Os fundos', ini: 'a União entrega metade do imposto de renda, do IPI e do Imposto Seletivo.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Destino</th><th>Parte</th></tr></thead><tbody>
      <tr><td>Fundo dos <b>Estados</b> e do DF</td><td><b>21,5%</b></td></tr>
      <tr><td>Fundo dos <b>Municípios</b></td><td><b>25,5%</b></td></tr>
      <tr><td><b>Norte, Nordeste e Centro-Oeste</b></td><td><b>3%</b></td></tr>
      <tr><td><b>Total</b></td><td><b>50%</b></td></tr></tbody></table></div>
      <p><b>De onde vêm os 25,5%?</b> São 22,5% mais três parcelas de 1%, entregues em <b>julho, setembro e dezembro</b>.</p>
      <p><b>Além dos fundos:</b></p>
      <ul><li><b>10%</b> do IPI e do Seletivo vão aos Estados, pelas <b>exportações</b>;</li><li><b>29%</b> da Cide-combustíveis vão aos Estados.</li></ul>
      <p><b>O Estado repassa 25%</b> do que recebe nesses dois casos.</p>` },
    { t: '🔒 Garantias da entrega', ini: 'quem arrecada não pode segurar a parte do outro.', h: `
      <p><b>Regra:</b> é <b>proibido</b> reter ou restringir a entrega.</p>
      <p><b>A União e os Estados podem condicionar</b> a entrega:</p>
      <ul><li>ao pagamento de <b>créditos</b> deles e das suas autarquias;</li><li>à aplicação do mínimo em <b>saúde</b>.</li></ul>
      <p><b>Quem calcula as cotas dos fundos?</b> O <b>Tribunal de Contas da União</b>.</p>
      <p><b>Quem fixa os critérios de rateio?</b> A <b>lei complementar</b>.</p>
      <p><b>Transparência:</b> os entes divulgam os valores até o <b>último dia do mês seguinte</b> ao da arrecadação.</p>
      <p><b>Ouro como ativo financeiro:</b> o IOF vai <b>30%</b> para o Estado e <b>70%</b> para o Município de origem.</p>` }
  ],
  bizus: ['O dinheiro desce; nunca sobe.', 'IPVA metade, ICMS um quarto, ITR metade ou tudo.', 'ICMS segue a produção; IBS segue a população.', 'Metade do IR vai embora: 21,5 e 25,5 e 3.', 'Não pode segurar, salvo dívida e saúde.'],
  jogos: [
    { id: 'hq-j1', tipo: 'liga', t: 'É repartido com o Município?', op: ['É', 'Não é'], itens: [
      { q: 'IPVA', r: 0, e: 'Metade vai ao Município.' }, { q: 'ITCMD', r: 1, e: 'Fica todo com o Estado.' }] },
    { id: 'hq-j2', tipo: 'liga', t: 'Qual é a parte do Município?', op: ['25%', '50%'], itens: [
      { q: 'ICMS', r: 0, e: 'É um quarto.' }, { q: 'IPVA', r: 1, e: 'É a metade.' }] },
    { id: 'hq-j3', tipo: 'liga', t: 'De qual imposto é o critério principal?', op: ['ICMS', 'IBS'], itens: [
      { q: 'População', r: 1, e: 'Vale 80%.' }, { q: 'Valor adicionado', r: 0, e: 'Vale ao menos 65%.' }] },
    { id: 'hq-j4', tipo: 'liga', t: 'Entra na conta dos fundos de participação?', op: ['Entra', 'Não entra'], itens: [
      { q: 'Imposto de renda', r: 0, e: 'Está no artigo 159, I.' }, { q: 'Imposto de importação', r: 1, e: 'A União fica com ele.' }] },
    { id: 'hq-j5', tipo: 'liga', t: 'A União pode condicionar a entrega?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Ao apoio político do prefeito', r: 1, e: 'A Constituição não permite.' }, { q: 'Ao pagamento de dívida com a União', r: 0, e: 'Está no artigo 160, § 1º.' }] }
  ],
  fonte: {
    q157: { r: 'CF, arts. 157, I, e 158, I', u: F, t: 'Artigo 157. Pertencem aos <b>Estados e ao Distrito Federal</b>: I - o produto da arrecadação do imposto da União sobre renda e proventos de qualquer natureza, incidente <b>na fonte</b>, sobre rendimentos <b>pagos, a qualquer título, por eles, suas autarquias e pelas fundações</b> que instituírem e mantiverem; […] Artigo 158. Pertencem aos <b>Municípios</b>: I - o produto da arrecadação do imposto da União sobre renda […] incidente na fonte, sobre rendimentos pagos, a qualquer título, por eles, suas autarquias e pelas fundações […];' },
    q158: { r: 'CF, art. 158, II a IV', u: F, t: 'II - <b>cinqüenta por cento</b> do produto da arrecadação do imposto da União sobre a propriedade territorial <b>rural</b> […], cabendo a <b>totalidade</b> na hipótese da opção a que se refere o artigo 153, § 4º, III; III - <b>50%</b> (cinquenta por cento) do produto da arrecadação do imposto do Estado sobre a propriedade de <b>veículos automotores licenciados</b> em seus territórios e, em relação a veículos aquáticos e aéreos, cujos proprietários sejam <b>domiciliados</b> em seus territórios; IV - <b>25%</b> (vinte e cinco por cento): a) do produto da arrecadação do imposto do Estado sobre operações relativas à <b>circulação de mercadorias</b> […]; b) do produto da arrecadação do imposto previsto no <b>artigo 156-A</b> distribuída aos Estados.' },
    q1581: { r: 'CF, art. 158, §§ 1º e 2º', u: F, t: '§ 1º […] I - <b>65%</b> (sessenta e cinco por cento), no mínimo, na proporção do <b>valor adicionado</b> […]; II - até 35% (trinta e cinco por cento), de acordo com o que dispuser <b>lei estadual</b>, observada, obrigatoriamente, a distribuição de, no mínimo, <b>10 (dez) pontos percentuais</b> com base em indicadores de melhoria nos resultados de <b>aprendizagem</b> […]. § 2º […] I - <b>80%</b> (oitenta por cento) na proporção da <b>população</b>; II - <b>10%</b> (dez por cento) com base em indicadores de melhoria nos resultados de aprendizagem […]; III - <b>5%</b> (cinco por cento) com base em indicadores de <b>preservação ambiental</b> […]; IV - 5% (cinco por cento) em montantes <b>iguais</b> para todos os Municípios do Estado.' },
    q159: { r: 'CF, art. 159, I', u: F, t: 'I - do produto da arrecadação dos impostos sobre <b>renda</b> […] e sobre <b>produtos industrializados</b> e do imposto previsto no <b>artigo 153, VIII</b>, <b>50%</b> (cinquenta por cento), da seguinte forma: a) <b>vinte e um inteiros e cinco décimos</b> por cento ao Fundo de Participação dos <b>Estados</b> e do Distrito Federal; b) <b>vinte e dois inteiros e cinco décimos</b> por cento ao Fundo de Participação dos <b>Municípios</b>; c) <b>três por cento</b>, para aplicação em programas de financiamento ao setor produtivo das Regiões <b>Norte, Nordeste e Centro-Oeste</b> […]; d) um por cento ao Fundo de Participação dos Municípios, […] <b>dezembro</b> de cada ano; e) 1% […] <b>julho</b> de cada ano; f) 1% […] <b>setembro</b> de cada ano;' },
    q1592: { r: 'CF, art. 159, II e III, e §§ 3º e 4º', u: F, t: 'II - do produto da arrecadação do imposto sobre produtos industrializados e do imposto previsto no artigo 153, VIII, <b>10%</b> (dez por cento) aos Estados e ao Distrito Federal, proporcionalmente ao valor das respectivas <b>exportações</b> de produtos industrializados; III - do produto da arrecadação da contribuição de intervenção no domínio econômico prevista no artigo 177, § 4º, <b>29%</b> (vinte e nove por cento) para os Estados e o Distrito Federal […]. § 3º Os Estados entregarão aos respectivos Municípios <b>25%</b> (vinte e cinco por cento) dos recursos que receberem nos termos do inciso II […]. § 4º Do montante de recursos de que trata o inciso III que cabe a cada Estado, <b>vinte e cinco por cento</b> serão destinados aos seus Municípios […].' },
    q160: { r: 'CF, art. 160, caput e § 1º', u: F, t: 'É <b>vedada a retenção</b> ou qualquer restrição à entrega e ao emprego dos recursos atribuídos, nesta seção, aos Estados, ao Distrito Federal e aos Municípios […]. § 1º A vedação prevista neste artigo não impede a União e os Estados de <b>condicionarem</b> a entrega de recursos: I – ao pagamento de <b>seus créditos</b>, inclusive de suas autarquias; II – ao cumprimento do disposto no artigo 198, § 2º, incisos II e III.' },
    q161: { r: 'CF, arts. 161 e 162', u: F, t: 'Artigo 161. Cabe à <b>lei complementar</b>: […] II - estabelecer normas sobre a entrega dos recursos de que trata o artigo 159, especialmente sobre os <b>critérios de rateio</b> dos fundos […]. Parágrafo único. O <b>Tribunal de Contas da União</b> efetuará o cálculo das quotas referentes aos fundos de participação […]. Artigo 162. A União, os Estados, o Distrito Federal e os Municípios <b>divulgarão</b>, até o <b>último dia do mês subseqüente</b> ao da arrecadação, os montantes de cada um dos tributos arrecadados, os recursos recebidos […].' },
    q153: { r: 'CF, art. 153, § 5º', u: F, t: '[…] assegurada a transferência do montante da arrecadação nos seguintes termos: I - <b>trinta por cento</b> para o Estado, o Distrito Federal ou o Território, conforme a origem; II - <b>setenta por cento</b> para o <b>Município</b> de origem.' }
  },
  lei: [['q157'], ['q158'], ['q1581'], ['q159', 'q1592'], ['q160', 'q161', 'q153']],
  subs: [['ide', 'A ideia e o IR na fonte'], ['mun', 'Parte dos Municípios'], ['cri', 'Critérios de divisão'], ['fun', 'Fundos de participação'], ['gar', 'Garantias da entrega']],
  tec: [],
  cards: [
    { id: 'hq-c1', f: 'O Município reparte receita com alguém?', v: '<b>Não</b><br>O dinheiro só desce' },
    { id: 'hq-c2', f: 'IR retido do servidor municipal: de quem?', v: 'Do próprio <b>Município</b>' },
    { id: 'hq-c3', f: 'Repartir muda quem legisla?', v: '<b>Não</b>' },
    { id: 'hq-c4', f: 'ITR: parte do Município?', v: '<b>50%</b><br>Ou <b>100%</b>, se fiscaliza e cobra' },
    { id: 'hq-c5', f: 'IPVA: parte do Município?', v: '<b>50%</b>' },
    { id: 'hq-c6', f: 'ICMS e IBS estadual: parte dos Municípios?', v: '<b>25%</b> de cada' },
    { id: 'hq-c7', f: 'O ITCMD é repartido?', v: '<b>Não</b>: fica com o Estado' },
    { id: 'hq-c8', f: 'ICMS: maior critério de divisão?', v: '<b>Valor adicionado</b>, no mínimo 65%' },
    { id: 'hq-c9', f: 'IBS: maior critério de divisão?', v: '<b>População</b>, 80%' },
    { id: 'hq-c10', f: 'Quanto a União entrega de IR, IPI e Seletivo?', v: '<b>50%</b>' },
    { id: 'hq-c11', f: 'Fundo dos Estados × fundo dos Municípios?', v: '• Estados: <b>21,5%</b><br>• Municípios: <b>25,5%</b>' },
    { id: 'hq-c12', f: 'Para onde vão os 3%?', v: '<b>Norte, Nordeste e Centro-Oeste</b>' },
    { id: 'hq-c13', f: 'Repasse de 10% do IPI: qual é o critério?', v: 'As <b>exportações</b> de cada Estado' },
    { id: 'hq-c14', f: 'A entrega pode ser condicionada?', v: 'Só a <b>dívida</b> com o ente e ao mínimo da <b>saúde</b>' },
    { id: 'hq-c15', f: 'Quem calcula as cotas dos fundos?', v: 'O <b>Tribunal de Contas da União</b>' },
    { id: 'hq-c16', f: 'IOF sobre o ouro: como se divide?', v: '<b>30%</b> Estado<br><b>70%</b> Município de origem' }
  ],
  questoes: [
    { id: 'hq-ce01', b: 'Cebraspe', tipo: 'CE', s: 'ide', d: 3, k: 'hq-c2', l: ['q157'], pg: 'i', q: 'O imposto de renda retido na fonte sobre o salário pago por autarquia estadual pertence à União.', gab: 'E', x: ['à União', 'ao Estado'], com: '<b>O correto seria:</b> o valor <b>fica</b> com o ente cuja entidade fez o pagamento.' },
    { id: 'hq-ce02', b: 'Cebraspe', tipo: 'CE', s: 'mun', d: 3, k: 'hq-c4', l: ['q158'], q: 'O Município que opta por fiscalizar e cobrar o ITR fica com toda a arrecadação relativa aos imóveis do seu território.', gab: 'C', com: 'Sem a opção, ele recebe <b>metade</b>.' },
    { id: 'hq-ce03', b: 'Cebraspe', tipo: 'CE', s: 'mun', d: 3, k: 'hq-c6', l: ['q158'], q: 'Pertencem aos Municípios 25% da parcela do IBS distribuída aos Estados.', gab: 'C', com: 'É o mesmo percentual do <b>ICMS</b>.' },
    { id: 'hq-ce04', b: 'Cebraspe', tipo: 'CE', s: 'mun', d: 3, k: 'hq-c7', pg: 'x', q: 'O Estado deve entregar aos Municípios metade do que arrecada com o ITCMD.', gab: 'E', x: ['deve', 'não deve'], com: '<b>O correto seria:</b> a Constituição <b>não</b> manda repartir esse imposto.' },
    { id: 'hq-ce05', b: 'Cebraspe', tipo: 'CE', s: 'cri', d: 3, k: 'hq-c9', l: ['q1581'], pg: 'c', q: 'A maior parte da parcela municipal do IBS é dividida na proporção do valor adicionado.', gab: 'E', x: ['do valor adicionado', 'da população'], com: '<b>O correto seria:</b> o outro critério é o principal do <b>ICMS</b>.' },
    { id: 'hq-ce06', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 3, k: 'hq-c13', l: ['q1592'], q: 'A União entrega 10% do IPI aos Estados, na proporção das suas exportações de produtos industrializados.', gab: 'C', com: 'É uma forma de <b>compensar</b> quem exporta.' },
    { id: 'hq-ce07', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 3, k: 'hq-c11', l: ['q159'], pg: 't', q: 'A Constituição destina parcela maior ao Fundo de Participação dos Estados do que ao dos Municípios.', gab: 'E', x: ['Estados do que ao dos Municípios', 'Municípios do que ao dos Estados'], com: '<b>O correto seria:</b> são <b>25,5%</b> contra 21,5%.' },
    { id: 'hq-ce08', b: 'Cebraspe', tipo: 'CE', s: 'gar', d: 3, k: 'hq-c14', l: ['q160'], q: 'A União pode condicionar a entrega de recursos do fundo de participação ao pagamento de dívida do Estado com ela.', gab: 'C', com: 'É uma <b>exceção</b> à proibição de reter.' },
    { id: 'hq-ce09', b: 'Cebraspe', tipo: 'CE', s: 'gar', d: 3, k: 'hq-c15', l: ['q161'], q: 'O cálculo das cotas dos fundos de participação cabe ao Tribunal de Contas da União.', gab: 'C', com: 'Os <b>critérios</b> vêm de lei complementar.' },
    { id: 'hq-fgv01', b: 'FGV', tipo: 'ME', s: 'mun', d: 3, k: 'hq-c5', l: ['q158'], pg: 'cc-cc', q: 'O Estado arrecadou R$ 600.000 de IPVA sobre carros licenciados em um Município. Desse valor, pertence ao Município:',
      alt: ['R$ 150.000;', 'R$ 200.000;', 'R$ 300.000;', 'R$ 420.000;', 'R$ 600.000.'], gab: 2, com: 'A parte dele é de <b>metade</b>.', ex: ['Esse seria o cálculo com 25%.', 'A parte não é de um terço.', '', 'A parte não é de 70%.', 'O Estado fica com a outra metade.'] },
    { id: 'hq-fgv02', b: 'FGV', tipo: 'ME', s: 'ide', d: 3, k: 'hq-c2', l: ['q157'], pg: '-cccc', q: 'Uma prefeitura contratou um professor e reteve R$ 500 de imposto de renda do salário. Esse valor:',
      alt: ['pertence ao próprio Município;', 'deve ser enviado ao Estado;', 'deve ser dividido com a União;', 'deve ser enviado à União;', 'deve ser devolvido ao professor de imediato.'], gab: 0, com: 'O imposto é <b>federal</b>, mas a receita tem outro dono.', ex: ['', 'O Estado não participa.', 'O Município fica com tudo.', 'A receita é do Município.', 'A retenção é devida.'] },
    { id: 'hq-fgv03', b: 'FGV', tipo: 'ME', s: 'ide', d: 3, k: 'hq-c3', l: ['q158'], pg: 'ccc-c', q: 'Um Município, que recebe parte do ICMS, aprovou lei própria para reduzir a alíquota do imposto nas lojas da cidade. A lei municipal é:',
      alt: ['válida, se o governador não se opuser;', 'válida, pois ele tem parte da receita;', 'válida só para a parte dele;', 'inválida, pois a repartição não muda a competência;', 'inválida, pois só a União legisla sobre o ICMS.'], gab: 3, com: 'Receber não dá o poder de <b>legislar</b>.', ex: ['O silêncio não a transfere.', 'A receita não traz a competência.', 'A competência não se divide assim.', '', 'O imposto é dos Estados e do DF.'] },
    { id: 'hq-fgv04', b: 'FGV', tipo: 'ME', s: 'cri', d: 3, k: 'hq-c8', l: ['q1581'], pg: 'c-ccc', q: 'Duas cidades têm a mesma população e o mesmo resultado na educação. Uma tem muitas fábricas e gera maior valor adicionado. Na divisão do ICMS, a cidade das fábricas tende a receber:',
      alt: ['o mesmo, pois a população é igual;', 'mais, por causa do valor adicionado;', 'nada, pois fábricas pagam IPI;', 'o mesmo, pois a divisão é em partes iguais;', 'menos, pois já é rica.'], gab: 1, com: 'O valor adicionado pesa, no mínimo, <b>65%</b>.', ex: ['População não é o critério principal do ICMS.', '', 'O IPI não afasta a parcela.', 'Partes iguais são regra de parcela do IBS.', 'A Constituição não traz essa regra.'] },
    { id: 'hq-fgv05', b: 'FGV', tipo: 'ME', s: 'gar', d: 3, k: 'hq-c14', l: ['q160'], pg: 'cccc-', q: 'A União atrasou, de propósito, o repasse do fundo de participação a um Município porque o prefeito criticou o governo. Não há dívida, e o mínimo em saúde foi cumprido. O atraso é:',
      alt: ['válido, pois o recurso é da União;', 'inválido só se o Município for pequeno;', 'válido, por até um ano;', 'válido, se houver decreto;', 'inválido, pois é proibido reter a entrega.'], gab: 4, com: 'Os casos de condição estão no <b>§ 1º</b> do artigo 160.', ex: ['A parcela pertence ao Município.', 'A regra vale para todos.', 'Não há esse prazo.', 'O decreto não autoriza isso.', ''] },
    { id: 'hq-fgv06', b: 'FGV', tipo: 'ME', s: 'fun', d: 3, k: 'hq-c10', l: ['q159'], pg: 'cc-cc', q: 'A União arrecadou mais em três impostos: renda, importação e exportação. O aumento que faz crescer os fundos de participação dos Estados e dos Municípios é o do imposto sobre:',
      alt: ['importação;', 'exportação;', 'renda;', 'importação e exportação;', 'os três.'], gab: 2, com: 'Também contam o <b>IPI</b> e o Imposto Seletivo.', ex: ['Ele fica com a União.', 'Ele fica com a União.', '', 'Nenhum dos dois entra na conta.', 'Só um deles entra na conta.'] },
    { id: 'hq-fgv07', b: 'FGV', tipo: 'ME', s: 'gar', d: 3, k: 'hq-c16', l: ['q153'], pg: 'ccc-c', q: 'Uma operação com ouro, usado como ativo financeiro, gerou R$ 10.000 de IOF. O ouro veio de um só Município. Cabem a esse Município:',
      alt: ['R$ 2.500;', 'R$ 3.000;', 'R$ 5.000;', 'R$ 7.000;', 'R$ 10.000.'], gab: 3, com: 'A parte dele é de <b>70%</b>.', ex: ['A parte não é de 25%.', 'Essa é a parte do Estado.', 'A parte não é de metade.', '', 'O Estado fica com 30%.'] },
    { id: 'hq-fcc01', b: 'FCC', tipo: 'ME', s: 'mun', d: 2, k: 'hq-c6', l: ['q158'], pg: 'c-ccc', q: 'Do produto da arrecadação do ICMS, pertencem aos Municípios',
      alt: ['10%.', '25%.', '29%.', '50%.', '70%.'], gab: 1, com: 'O Estado fica com os <b>outros 75%</b>.', ex: ['Esse é o percentual do IPI por exportação.', '', 'Esse é o percentual da Cide-combustíveis.', 'Esse é o percentual do IPVA.', 'Esse é o percentual do IOF sobre o ouro.'] },
    { id: 'hq-fcc02', b: 'FCC', tipo: 'ME', s: 'mun', d: 1, k: 'hq-c5', l: ['q158'], pg: '-cccc', q: 'Pertencem aos Municípios 50% da arrecadação do imposto estadual sobre',
      alt: ['a propriedade de veículos automotores.', 'a herança.', 'a doação.', 'o transporte entre Estados.', 'a comunicação.'], gab: 0, com: 'Para carros, conta o lugar do <b>licenciamento</b>.', ex: ['', 'Ela não é repartida.', 'Ela não é repartida.', 'É ICMS, com 25%.', 'É ICMS, com 25%.'] },
    { id: 'hq-fcc03', b: 'FCC', tipo: 'ME', s: 'fun', d: 2, k: 'hq-c12', l: ['q159'], pg: 'ccc-c', q: 'Dos impostos citados no artigo 159, I, 3% destinam-se a programas de financiamento ao setor produtivo das regiões',
      alt: ['Sul e Sudeste.', 'Norte e Sul.', 'Sudeste e Centro-Oeste.', 'Norte, Nordeste e Centro-Oeste.', 'de fronteira, em todo o país.'], gab: 3, com: 'O objetivo é reduzir <b>desigualdades</b>.', ex: ['Elas não estão na regra.', 'O Sul não está na regra.', 'O Sudeste não está na regra.', '', 'A regra cita três regiões.'] },
    { id: 'hq-fcc04', b: 'FCC', tipo: 'ME', s: 'gar', d: 2, k: 'hq-c15', l: ['q161'], pg: 'c-ccc', q: 'O cálculo das quotas dos fundos de participação cabe ao',
      alt: ['Banco Central.', 'Tribunal de Contas da União.', 'Supremo Tribunal Federal.', 'Ministério Público.', 'Senado Federal.'], gab: 1, com: 'É um órgão de <b>controle externo</b>.', ex: ['Ele não tem essa função.', '', 'Ele julga as disputas.', 'Ele não tem essa função.', 'Ele não faz esse cálculo.'] },
    { id: 'hq-fcc05', b: 'FCC', tipo: 'ME', s: 'cri', d: 2, k: 'hq-c9', l: ['q1581'], pg: 'cccc-', q: 'Da parcela do IBS que o Estado repassa aos Municípios, 80% são creditados na proporção',
      alt: ['da área de cada Município.', 'do número de fábricas.', 'da frota de veículos.', 'da distância até a capital.', 'da população.'], gab: 4, com: 'Outros <b>5%</b> vão em partes iguais.', ex: ['Não é esse o critério.', 'Não é esse o critério.', 'Não é esse o critério.', 'Não é esse o critério.', ''] },
    { id: 'hq-fcc06', b: 'FCC', tipo: 'ME', s: 'fun', d: 2, k: 'hq-c11', l: ['q159'], pg: 'cc-cc', q: 'Entre as destinações do artigo 159, I, cabem ao Fundo de Participação dos Estados e do Distrito Federal',
      alt: ['3%.', '10%.', '21,5%.', '29%.', '50%.'], gab: 2, com: 'O fundo dos Municípios soma <b>25,5%</b>.', ex: ['Esse é o valor das regiões.', 'Esse é o repasse pelas exportações.', '', 'Esse é o da Cide-combustíveis.', 'Esse é o total entregue.'] },
    { id: 'hq-fcc07', b: 'FCC', tipo: 'ME', s: 'ide', d: 2, k: 'hq-c1', pg: 'cc-cc', q: 'Na repartição constitucional de receitas, é correto afirmar que os Municípios',
      alt: ['entregam metade do IPTU ao Estado.', 'entregam parte do ISS à União.', 'não repartem os seus impostos com outros entes.', 'só recebem recursos da União.', 'só recebem recursos do Estado.'], gab: 2, com: 'Eles estão no <b>fim</b> do caminho do dinheiro.', ex: ['Eles ficam com todo o IPTU.', 'O ISS não é repartido.', '', 'Eles também recebem do Estado.', 'Eles também recebem da União.'] },
    { id: 'hq-fcc08', b: 'FCC', tipo: 'ME', s: 'gar', d: 2, k: 'hq-c14', l: ['q160'], pg: '-cccc', q: 'A entrega dos recursos repartidos pode ser condicionada',
      alt: ['ao pagamento de créditos do ente que faz a entrega.', 'à aprovação do orçamento da União.', 'à criação de novos impostos.', 'ao número de servidores.', 'ao partido do governador.'], gab: 0, com: 'A regra geral é a <b>proibição</b> de reter.', ex: ['', 'A Constituição não prevê isso.', 'A Constituição não prevê isso.', 'A Constituição não prevê isso.', 'Isso é proibido.'] }
  ]
});
})();
