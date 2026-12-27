/* Central de Estudos — Administração Financeira e Orçamentária › LRF: despesa com pessoal. Conteúdo autoral; ids FIXOS. */
(() => {
const R = 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm';
centralAdd({
  id: 'afo-lrf-despesa', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'LRF (LC 101/2000), arts. 16 a 23, conferidos no Planalto, com as mudanças da LC 173/2020 e da LC 178/2021; limite de alerta de 90% e decisão do STF na ADI 2.238 sobre o art. 23, conferidos em material de estudo; situações próprias',
  resumo: [
    { t: '➕ Criar ou aumentar despesa', ini: 'antes de assumir um gasto novo, o governo precisa mostrar que ele cabe no orçamento.', h: `
      <p><b>Ação nova, ampliada ou melhorada, com aumento de despesa.</b> Exige:</p>
      <ul><li><b>estimativa do impacto</b> no ano de início e nos <b>2 seguintes</b>;</li><li><b>declaração do ordenador</b> de que cabe na LOA e combina com PPA e LDO.</li></ul>
      <p><b>Quando?</b> <b>Antes</b> do empenho e da licitação.</p>
      <p><b>Dispensa:</b> despesa <b>irrelevante</b>, como definida na LDO.</p>` },
    { t: '🔁 Despesa obrigatória continuada', ini: 'alguns gastos, depois de criados, se repetem por anos. Por isso, a lei pede mais cuidado.', h: `
      <p><b>O que é:</b> despesa <b>corrente</b>, criada por lei, medida provisória ou ato normativo, com obrigação por <b>mais de 2 exercícios</b>.</p>
      <p><b>Para criar ou aumentar:</b></p>
      <ul><li>estimar o impacto;</li><li>mostrar a <b>origem dos recursos</b>;</li><li>provar que <b>não afeta as metas</b>;</li><li>compensar com aumento <b>permanente</b> de receita ou redução <b>permanente</b> de despesa.</li></ul>
      <p><b>Prorrogar</b> despesa com prazo certo também é <b>aumento</b>.</p>
      <p><b>A regra da origem e da compensação não vale para:</b> serviço da dívida e <b>revisão geral anual</b> dos salários.</p>
      <p><b>Novo (EC 143/2026):</b> a estimativa e a compensação agora também estão na <b>Constituição</b> (art. 164-B), com exceções. A norma que não cumprir é <b>nula</b>.</p>` },
    { t: '📏 Limites de pessoal', ini: 'há um teto para gastar com salários. Ele é uma parte da receita corrente líquida (RCL).', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>União</th><th>Estado</th><th>Município</th></tr></thead><tbody>
      <tr><td><b>Total</b></td><td><b>50%</b></td><td><b>60%</b></td><td><b>60%</b></td></tr>
      <tr><td><b>Executivo</b></td><td>40,9%</td><td>49%</td><td>54%</td></tr>
      <tr><td><b>Legislativo*</b></td><td>2,5%</td><td>3%</td><td>6%</td></tr>
      <tr><td><b>Judiciário</b></td><td>6%</td><td>6%</td><td>–</td></tr>
      <tr><td><b>Ministério Público</b></td><td>0,6%</td><td>2%</td><td>–</td></tr></tbody></table></div>
      <p>* Inclui o <b>Tribunal de Contas</b>.</p>
      <p><b>Período:</b> 12 meses, por <b>competência</b>, mesmo sem empenho.</p>
      <p><b>Entra na conta:</b> ativos, inativos, pensionistas e a <b>terceirização que substitui servidor</b>.</p>
      <p><b>Não entra:</b> indenização por demissão e incentivo à <b>demissão voluntária</b>.</p>` },
    { t: '🚦 Alerta, prudencial e excesso', ini: 'a lei avisa antes de o limite estourar. São três sinais.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Sinal</th><th>Do limite</th><th>O que acontece</th></tr></thead><tbody>
      <tr><td><b>Alerta</b></td><td>Mais de 90%</td><td>O Tribunal de Contas <b>avisa</b></td></tr>
      <tr><td><b>Prudencial</b></td><td>Mais de <b>95%</b></td><td>Começam as <b>proibições</b></td></tr>
      <tr><td><b>Excesso</b></td><td>Mais de 100%</td><td>É preciso <b>reduzir</b></td></tr></tbody></table></div>
      <p><b>Proibições no prudencial:</b> dar aumento, criar cargo, contratar pessoal e pagar hora extra, com exceções. Uma delas: <b>repor</b> quem se aposentou ou morreu em <b>educação, saúde e segurança</b>.</p>
      <p><b>Verificação:</b> ao fim de cada <b>quadrimestre</b>.</p>` },
    { t: '↩️ Volta ao limite e fim de mandato', ini: 'quem passou do limite tem prazo para voltar. E, no fim do mandato, a regra aperta.', h: `
      <p><b>Prazo:</b> 2 quadrimestres. Pelo menos <b>1/3</b> do excesso sai no <b>primeiro</b>.</p>
      <p><b>Não reduziu?</b> O Poder ou órgão não pode:</p>
      <ul><li>receber <b>transferência voluntária</b>;</li><li>obter <b>garantia</b> de outro ente;</li><li>contratar <b>operação de crédito</b>, com exceções.</li></ul>
      <p><b>Cortar salário e jornada do servidor efetivo para voltar ao limite?</b> O <b>STF</b> não permite.</p>
      <p><b>Fim de mandato:</b> é <b>nulo</b> o aumento de despesa com pessoal nos últimos <b>180 dias</b>, ou com parcelas para depois do mandato.</p>` }
  ],
  bizus: ['Gasto novo: impacto e declaração.', 'Passou de dois exercícios, é continuada.', 'União 50; os outros, 60.', '90 avisa, 95 proíbe, 100 corta.', 'Um terço já no primeiro quadrimestre.'],
  jogos: [
    { id: 'wp-j1', tipo: 'liga', t: 'Precisa vir com a ação que aumenta despesa?', op: ['Precisa', 'Não precisa'], itens: [
      { q: 'Estimativa do impacto', r: 0, e: 'Alcança três anos.' }, { q: 'Aprovação do Tribunal de Contas', r: 1, e: 'A LRF não a exige.' }] },
    { id: 'wp-j2', tipo: 'liga', t: 'É obrigatória de caráter continuado?', op: ['É', 'Não é'], itens: [
      { q: 'Benefício mensal criado por lei, sem prazo', r: 0, e: 'É corrente e passa de dois exercícios.' }, { q: 'Construção de uma ponte', r: 1, e: 'É despesa de capital.' }] },
    { id: 'wp-j3', tipo: 'liga', t: 'Qual é o limite total?', op: ['50%', '60%'], itens: [
      { q: 'União', r: 0, e: 'É o menor dos limites.' }, { q: 'Município', r: 1, e: 'É igual ao dos Estados.' }] },
    { id: 'wp-j4', tipo: 'liga', t: 'O limite é 100. Qual é o sinal?', op: ['Alerta', 'Prudencial', 'Excesso'], itens: [
      { q: 'Gasto de 92', r: 0, e: 'Passou de 90.' }, { q: 'Gasto de 97', r: 1, e: 'Passou de 95.' }, { q: 'Gasto de 103', r: 2, e: 'Passou do limite.' }] },
    { id: 'wp-j5', tipo: 'liga', t: 'Mandato no fim. O ato é nulo?', op: ['Nulo', 'Não é nulo por esse motivo'], itens: [
      { q: 'Aumento salarial 60 dias antes do fim', r: 0, e: 'Está dentro dos 180 dias.' }, { q: 'Compra de cadeiras 60 dias antes do fim', r: 1, e: 'Não é despesa com pessoal.' }] }
  ],
  fonte: {
    p16: { r: 'LRF, art. 16, caput e §§ 3º e 4º, I', u: R, t: 'Artigo 16. A <b>criação, expansão ou aperfeiçoamento</b> de ação governamental que acarrete aumento da despesa será acompanhado de: I - <b>estimativa do impacto</b> orçamentário-financeiro no exercício em que deva entrar em vigor e nos <b>dois subseqüentes</b>; II - <b>declaração do ordenador</b> da despesa de que o aumento tem adequação orçamentária e financeira com a lei orçamentária anual e compatibilidade com o plano plurianual e com a lei de diretrizes orçamentárias.<br>§ 3º Ressalva-se do disposto neste artigo a despesa considerada <b>irrelevante</b>, nos termos em que dispuser a lei de diretrizes orçamentárias.<br>§ 4º As normas do caput constituem <b>condição prévia</b> para: I - <b>empenho e licitação</b> de serviços, fornecimento de bens ou execução de obras; […]' },
    p17: { r: 'LRF, art. 17, caput e §§ 1º, 2º, 6º e 7º', u: R, t: 'Artigo 17. Considera-se obrigatória de caráter continuado a despesa <b>corrente</b> derivada de lei, medida provisória ou ato administrativo normativo que fixem para o ente a obrigação legal de sua execução por um período <b>superior a dois exercícios</b>.<br>§ 1º Os atos que criarem ou aumentarem despesa de que trata o caput deverão ser instruídos com a estimativa prevista no inciso I do artigo 16 e demonstrar a <b>origem dos recursos</b> para seu custeio.<br>§ 2º […] a despesa criada ou aumentada <b>não afetará as metas</b> de resultados fiscais […], devendo seus efeitos financeiros, nos períodos seguintes, ser compensados pelo <b>aumento permanente de receita ou pela redução permanente de despesa</b>.<br>§ 6º O disposto no § 1º não se aplica às despesas destinadas ao <b>serviço da dívida</b> nem ao reajustamento de remuneração de pessoal de que trata o inciso X do artigo 37 da Constituição.<br>§ 7º Considera-se <b>aumento de despesa a prorrogação</b> daquela criada por prazo determinado.' },
    p18: { r: 'LRF, arts. 18, §§ 1º e 2º, e 19, caput e § 1º, I e II', u: R, t: 'Artigo 18 […] § 1º Os valores dos contratos de <b>terceirização</b> de mão-de-obra que se referem à <b>substituição de servidores</b> e empregados públicos serão contabilizados como “Outras Despesas de Pessoal”.<br>§ 2º A despesa total com pessoal será apurada somando-se a realizada no mês em referência com as dos <b>11 (onze) imediatamente anteriores</b>, adotando-se o <b>regime de competência</b>, independentemente de empenho.<br>Artigo 19 […] não poderá exceder os percentuais da receita corrente líquida, a seguir discriminados: I - <b>União: 50%</b>; II - <b>Estados: 60%</b>; III - <b>Municípios: 60%</b>.<br>§ 1º Na verificação do atendimento dos limites definidos neste artigo, <b>não serão computadas</b> as despesas: I - de <b>indenização por demissão</b> de servidores ou empregados; II - relativas a incentivos à <b>demissão voluntária</b>; […]' },
    p20: { r: 'LRF, art. 20, I a III', u: R, t: 'Artigo 20 […]: I - na esfera <b>federal</b>: a) <b>2,5%</b> […] para o Legislativo, incluído o Tribunal de Contas da União; b) <b>6%</b> […] para o Judiciário; c) <b>40,9%</b> […] para o Executivo […]; d) <b>0,6%</b> […] para o Ministério Público da União; II - na esfera <b>estadual</b>: a) <b>3%</b> […] para o Legislativo, incluído o Tribunal de Contas do Estado; b) <b>6%</b> […] para o Judiciário; c) <b>49%</b> […] para o Executivo; d) <b>2%</b> […] para o Ministério Público dos Estados; III - na esfera <b>municipal</b>: a) <b>6%</b> […] para o Legislativo, incluído o Tribunal de Contas do Município, quando houver; b) <b>54%</b> […] para o Executivo.' },
    p22: { r: 'LRF, art. 22', u: R, t: 'Artigo 22. A verificação do cumprimento dos limites estabelecidos nos artigos 19 e 20 será realizada ao final de cada <b>quadrimestre</b>.<br>Parágrafo único. Se a despesa total com pessoal exceder a <b>95%</b> (noventa e cinco por cento) do limite, são <b>vedados</b> ao Poder ou órgão […]: I - concessão de vantagem, <b>aumento</b>, reajuste ou adequação de remuneração a qualquer título, salvo os derivados de sentença judicial ou de determinação legal ou contratual, ressalvada a revisão prevista no inciso X do artigo 37 da Constituição; II - <b>criação de cargo</b>, emprego ou função; […] IV - provimento de cargo público, admissão ou contratação de pessoal a qualquer título, <b>ressalvada a reposição</b> decorrente de aposentadoria ou falecimento de servidores das áreas de <b>educação, saúde e segurança</b>; V - contratação de <b>hora extra</b>, salvo […].' },
    p23: { r: 'LRF, arts. 21, II e III, e 23, caput e § 3º', u: R, t: 'Artigo 21. É <b>nulo</b> de pleno direito: […] II - o ato de que resulte aumento da despesa com pessoal nos <b>180 (cento e oitenta) dias</b> anteriores ao final do mandato do titular de Poder ou órgão referido no artigo 20; III - o ato de que resulte aumento da despesa com pessoal que preveja <b>parcelas</b> a serem implementadas em períodos <b>posteriores ao final do mandato</b> […].<br>Artigo 23. Se a despesa total com pessoal […] ultrapassar os limites […], o percentual excedente terá de ser eliminado nos <b>dois quadrimestres seguintes</b>, sendo pelo menos <b>um terço no primeiro</b> […].<br>§ 3º Não alcançada a redução no prazo estabelecido e enquanto perdurar o excesso, o Poder ou órgão referido no artigo 20 <b>não poderá</b>: I - receber <b>transferências voluntárias</b>; II - obter <b>garantia</b>, direta ou indireta, de outro ente; III - contratar <b>operações de crédito</b>, ressalvadas as destinadas ao pagamento da dívida mobiliária e as que visem à redução das despesas com pessoal.' }
  },
  lei: [['p16'], ['p17'], ['p18', 'p20'], ['p22'], ['p23']],
  subs: [['ger', 'Criar ou aumentar despesa'], ['con', 'Despesa obrigatória continuada'], ['lim', 'Limites de pessoal'], ['sin', 'Alerta, prudencial e excesso'], ['vol', 'Volta ao limite e fim de mandato']],
  tec: [],
  cards: [
    { id: 'wp-c1', f: 'O que exige a ação que aumenta despesa?', v: '• Estimativa do <b>impacto</b><br>• <b>Declaração</b> do ordenador' },
    { id: 'wp-c2', f: 'Impacto da despesa: quantos anos?', v: 'O de início e os <b>2 seguintes</b>' },
    { id: 'wp-c3', f: 'O que é despesa obrigatória continuada?', v: 'Despesa <b>corrente</b> por <b>mais de 2 exercícios</b>' },
    { id: 'wp-c4', f: 'Como se compensa a despesa continuada?', v: '• Mais receita <b>permanente</b><br>• Menos despesa <b>permanente</b>' },
    { id: 'wp-c5', f: 'Prorrogar despesa temporária é aumento?', v: '<b>Sim</b>' },
    { id: 'wp-c6', f: 'Limite total de pessoal?', v: '• União: <b>50%</b><br>• Estados e Municípios: <b>60%</b>' },
    { id: 'wp-c7', f: 'Limite do Executivo?', v: '• União: 40,9%<br>• Estado: <b>49%</b><br>• Município: <b>54%</b>' },
    { id: 'wp-c8', f: 'Limite do Legislativo?', v: '• União: 2,5%<br>• Estado: 3%<br>• Município: <b>6%</b>' },
    { id: 'wp-c9', f: 'Terceirização entra no limite?', v: 'Sim, se <b>substitui servidor</b>' },
    { id: 'wp-c10', f: 'Demissão voluntária entra no limite?', v: 'O incentivo <b>não</b> entra' },
    { id: 'wp-c11', f: 'O que é limite prudencial?', v: '<b>95%</b> do limite' },
    { id: 'wp-c12', f: 'Contratar acima do prudencial?', v: 'Só <b>repor</b> aposentado ou falecido<br>Educação, saúde e segurança' },
    { id: 'wp-c13', f: 'Quando se verificam os limites?', v: 'Ao fim de cada <b>quadrimestre</b>' },
    { id: 'wp-c14', f: 'Prazo para eliminar o excesso?', v: '<b>2 quadrimestres</b><br>1/3 no primeiro' },
    { id: 'wp-c15', f: 'Não voltou ao limite. O que perde?', v: '• Transferência voluntária<br>• Garantia<br>• Operação de crédito' },
    { id: 'wp-c16', f: 'Aumento de pessoal no fim do mandato?', v: '<b>Nulo</b> nos últimos <b>180 dias</b>' },
    { id: 'wp-c17', f: 'Pode cortar salário para voltar ao limite?', v: '<b>Não</b><br>Decisão do STF' },
    { id: 'wp-c18', f: 'A despesa com pessoal segue qual regime?', v: '<b>Competência</b><br>Mesmo sem empenho' },
    { id: 'wp-c19', f: 'O que é limite de alerta?', v: '<b>90%</b> do limite<br>O Tribunal de Contas avisa' }
  ],
  questoes: [
    { id: 'wp-ce01', b: 'Cebraspe', tipo: 'CE', s: 'ger', d: 2, k: 'wp-c1', l: ['p16'], q: 'A criação de ação governamental que aumente a despesa deve vir com a estimativa do impacto e com a declaração do ordenador da despesa.', gab: 'C', com: 'Os dois documentos vêm <b>antes</b> do empenho e da licitação.' },
    { id: 'wp-ce02', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'wp-c3', l: ['p17'], pg: 'k', q: 'Considera-se obrigatória de caráter continuado a despesa corrente que o ente deva executar, por força de lei, por período superior a um exercício.', gab: 'E', x: ['um exercício', 'dois exercícios'], com: '<b>O correto seria:</b> a LRF exige <b>mais de dois</b> exercícios.' },
    { id: 'wp-ce03', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'wp-c5', l: ['p17'], q: 'A prorrogação de despesa criada por prazo determinado é considerada aumento de despesa.', gab: 'C', com: 'Sem a prorrogação, o gasto <b>acabaria</b>.' },
    { id: 'wp-ce04', b: 'Cebraspe', tipo: 'CE', s: 'lim', d: 2, k: 'wp-c6', l: ['p18'], pg: 'k', q: 'A despesa total com pessoal dos Municípios não pode passar de 50% da receita corrente líquida.', gab: 'E', x: ['50%', '60%'], com: '<b>O correto seria:</b> o limite de 50% é o da <b>União</b>.' },
    { id: 'wp-ce05', b: 'Cebraspe', tipo: 'CE', s: 'lim', d: 3, k: 'wp-c9', l: ['p18'], q: 'Os contratos de terceirização de mão de obra que substituem servidores são contabilizados como outras despesas de pessoal.', gab: 'C', com: 'Assim, o ente não <b>escapa do limite</b> só por terceirizar.' },
    { id: 'wp-ce06', b: 'Cebraspe', tipo: 'CE', s: 'lim', d: 3, k: 'wp-c10', l: ['p18'], pg: 'i', q: 'Os gastos com incentivo à demissão voluntária são computados na verificação do limite de despesa com pessoal.', gab: 'E', x: ['são computados', 'não são computados'], com: '<b>O correto seria:</b> a lei os exclui, como exclui a <b>indenização por demissão</b>.' },
    { id: 'wp-ce07', b: 'Cebraspe', tipo: 'CE', s: 'sin', d: 3, k: 'wp-c12', l: ['p22'], q: 'Acima do limite prudencial, ainda se admite repor servidor da área de saúde que se aposentou.', gab: 'C', com: 'A exceção alcança também <b>educação e segurança</b>.' },
    { id: 'wp-ce08', b: 'Cebraspe', tipo: 'CE', s: 'vol', d: 2, k: 'wp-c14', l: ['p23'], pg: 'k', q: 'O excesso de despesa com pessoal deve ser eliminado em dois quadrimestres, com redução de pelo menos metade no primeiro.', gab: 'E', x: ['metade', 'um terço'], com: '<b>O correto seria:</b> o restante sai no <b>segundo</b> quadrimestre.' },
    { id: 'wp-ce09', b: 'Cebraspe', tipo: 'CE', s: 'vol', d: 3, k: 'wp-c17', q: 'Segundo o STF, o ente não pode reduzir temporariamente a jornada e o salário de servidores para voltar ao limite de despesa com pessoal.', gab: 'C', com: 'A decisão protege a <b>irredutibilidade</b> dos salários.' },
    { id: 'wp-fgv01', b: 'FGV', tipo: 'ME', s: 'lim', d: 3, k: 'wp-c7', l: ['p20'], pg: 'kkk-k', q: 'A receita corrente líquida de um Município é de R$ 200 milhões. O limite de despesa com pessoal do Poder Executivo é de:',
      alt: ['R$ 12 milhões;', 'R$ 98 milhões;', 'R$ 100 milhões;', 'R$ 108 milhões;', 'R$ 120 milhões.'], gab: 3, com: '54% de 200 milhões = <b>108 milhões</b>.', ex: ['É o limite do Legislativo: 6%.', 'Usou 49%, que é o limite do Executivo estadual.', 'Usou 50%, que é o limite total da União.', '', 'É o limite total do Município: 60%.'] },
    { id: 'wp-fgv02', b: 'FGV', tipo: 'ME', s: 'sin', d: 3, k: 'wp-c11', l: ['p22'], pg: 'k-kkk', q: 'O limite de despesa com pessoal de um Poder é de R$ 400 milhões. As proibições do limite prudencial começam quando o gasto passa de:',
      alt: ['R$ 360 milhões;', 'R$ 380 milhões;', 'R$ 390 milhões;', 'R$ 400 milhões;', 'R$ 420 milhões.'], gab: 1, com: '95% de 400 milhões = <b>380 milhões</b>.', ex: ['É o limite de alerta: 90%.', '', 'Usou 97,5%, que a lei não prevê.', 'É o próprio limite.', 'Somou 5%, em vez de tirar.'] },
    { id: 'wp-fgv03', b: 'FGV', tipo: 'ME', s: 'vol', d: 3, k: 'wp-c14', l: ['p23'], pg: 'kk-kk', q: 'Ao fim de um quadrimestre, a despesa com pessoal de um Poder passou R$ 90 milhões do limite. No primeiro quadrimestre seguinte, a redução mínima deve ser de:',
      alt: ['R$ 9 milhões;', 'R$ 22,5 milhões;', 'R$ 30 milhões;', 'R$ 45 milhões;', 'R$ 90 milhões.'], gab: 2, com: 'Um terço de 90 = <b>30 milhões</b>.', ex: ['Usou 10%.', 'Usou 25%, que é a regra da dívida.', '', 'Usou metade.', 'O restante pode sair no segundo quadrimestre.'] },
    { id: 'wp-fgv04', b: 'FGV', tipo: 'ME', s: 'vol', d: 3, k: 'wp-c16', l: ['p23'], pg: 'c-ccc', q: 'O mandato de um governador termina em 5 de janeiro. Em outubro do ano anterior, foi sancionada, a pedido dele, uma lei que aumenta salários do Executivo. Esse aumento é:',
      alt: ['válido, por ter sido feito em lei;', 'nulo de pleno direito;', 'válido, por faltar mais de um mês para o fim;', 'anulável, só se o sucessor pedir;', 'válido, se houver receita suficiente.'], gab: 1, com: 'Faltavam <b>menos de 180 dias</b> para o fim do mandato.', ex: ['A LRF alcança também a sanção da lei.', '', 'O prazo é de 180 dias.', 'A lei fala em nulidade de pleno direito.', 'A receita não afasta essa proibição.'] },
    { id: 'wp-fgv05', b: 'FGV', tipo: 'ME', s: 'ger', d: 3, k: 'wp-c2', l: ['p16'], pg: 'kkkk-', q: 'Um Município criará, em 2028, um novo programa de esportes, com aumento de despesa. A estimativa do impacto deve abranger:',
      alt: ['só 2028;', '2028 a 2032;', '2027 e 2028;', '2028 e 2029;', '2028, 2029 e 2030.'], gab: 4, com: 'É o ano de início <b>e os dois seguintes</b>.', ex: ['Faltam os dois anos seguintes.', 'A lei não pede cinco anos.', 'A lei não pede o ano anterior.', 'Falta mais um ano.', ''] },
    { id: 'wp-fgv06', b: 'FGV', tipo: 'ME', s: 'con', d: 3, k: 'wp-c4', l: ['p17'], pg: 'rr-rr', q: 'Uma lei criou um benefício mensal sem prazo para acabar. Para compensar os efeitos dessa despesa nos anos seguintes, o ente pode:',
      alt: ['vender um imóvel;', 'usar a sobra de caixa do ano;', 'reduzir outra despesa de forma permanente;', 'fazer uma antecipação de receita;', 'adiar o pagamento de fornecedores.'], gab: 2, com: 'A compensação precisa ser <b>permanente</b>, como a despesa.', ex: ['A receita da venda entra uma só vez.', 'A sobra não é permanente.', '', 'Ela é empréstimo e deve ser paga no ano.', 'Isso só empurra a dívida.'] },
    { id: 'wp-fgv07', b: 'FGV', tipo: 'ME', s: 'sin', d: 3, k: 'wp-c19', pg: '-cccc', q: 'O gasto com pessoal de um órgão chegou a 91% de seu limite. Nessa situação, a consequência prevista é:',
      alt: ['o alerta do Tribunal de Contas;', 'a perda das transferências voluntárias;', 'a demissão de servidores estáveis;', 'a proibição de criar cargos;', 'a nulidade da folha de pagamento.'], gab: 0, com: 'Passou de <b>90%</b>, mas não de 95%.', ex: ['', 'Ela vem depois do prazo, com o limite estourado.', 'Ela supõe limite ultrapassado e outras medidas antes.', 'Ela começa acima de 95%.', 'A lei não prevê isso.'] },
    { id: 'wp-fcc01', b: 'FCC', tipo: 'ME', s: 'lim', d: 2, k: 'wp-c6', l: ['p18'], pg: 'k-kkk', q: 'Na União, a despesa total com pessoal não pode passar, em relação à receita corrente líquida, de',
      alt: ['40,9%.', '50%.', '54%.', '60%.', '95%.'], gab: 1, com: 'Estados e Municípios têm limite <b>maior</b>: 60%.', ex: ['É a parte do Executivo federal.', '', 'É a parte do Executivo municipal.', 'É o limite de Estados e Municípios.', 'É a parte do limite que define o prudencial.'] },
    { id: 'wp-fcc02', b: 'FCC', tipo: 'ME', s: 'lim', d: 3, k: 'wp-c8', l: ['p20'], pg: 'kk-kk', q: 'Nos Municípios, o limite de despesa com pessoal do Legislativo, em relação à receita corrente líquida, é de',
      alt: ['2,5%.', '3%.', '6%.', '49%.', '54%.'], gab: 2, com: 'Inclui o <b>Tribunal de Contas do Município</b>, onde houver.', ex: ['É o do Legislativo federal.', 'É o do Legislativo estadual.', '', 'É o do Executivo estadual.', 'É o do Executivo municipal.'] },
    { id: 'wp-fcc03', b: 'FCC', tipo: 'ME', s: 'sin', d: 2, k: 'wp-c13', l: ['p22'], pg: 'kkk-k', q: 'O cumprimento dos limites de despesa com pessoal é verificado ao final de cada',
      alt: ['mês.', 'bimestre.', 'trimestre.', 'quadrimestre.', 'ano.'], gab: 3, com: 'Municípios <b>pequenos</b> podem optar pelo semestre.', ex: ['A lei usa outro período.', 'É o período do relatório da execução.', 'A lei usa outro período.', '', 'A lei usa período menor.'] },
    { id: 'wp-fcc04', b: 'FCC', tipo: 'ME', s: 'sin', d: 3, k: 'wp-c12', l: ['p22'], pg: 'x-xxx', q: 'Ultrapassado o limite prudencial, é permitido',
      alt: ['criar cargos novos na área de cultura.', 'repor professor falecido.', 'mudar a carreira com aumento de despesa.', 'dar aumento por decisão do gestor.', 'contratar pessoal para qualquer área.'], gab: 1, com: 'A lei abre exceção para <b>educação, saúde e segurança</b>.', ex: ['A criação de cargo é proibida.', '', 'Essa mudança é proibida.', 'O aumento é proibido.', 'Só há exceção para três áreas.'] },
    { id: 'wp-fcc05', b: 'FCC', tipo: 'ME', s: 'vol', d: 2, k: 'wp-c15', l: ['p23'], pg: 'rrrr-', q: 'Vencido o prazo sem que o excesso de despesa com pessoal seja eliminado, o Poder ou órgão fica proibido de',
      alt: ['realizar licitações.', 'arrecadar impostos.', 'receber transferências constitucionais.', 'pagar salários.', 'receber transferências voluntárias.'], gab: 4, com: 'A lei também restringe <b>garantias e operações de crédito</b>.', ex: ['A lei não prevê isso.', 'A lei não prevê isso.', 'A proibição alcança só as voluntárias.', 'A lei não prevê isso.', ''] },
    { id: 'wp-fcc06', b: 'FCC', tipo: 'ME', s: 'lim', d: 3, k: 'wp-c18', l: ['p18'], pg: 'cc-cc', q: 'A despesa total com pessoal é apurada',
      alt: ['pelo regime de caixa, em doze meses.', 'só com as despesas já pagas.', 'pelo regime de competência, mesmo sem empenho.', 'só com as despesas empenhadas.', 'pelo valor líquido dos salários.'], gab: 2, com: 'Somam-se o mês atual e os <b>11 anteriores</b>.', ex: ['O regime é o de competência.', 'O pagamento não é o critério.', '', 'A lei dispensa o empenho para essa conta.', 'A lei usa a remuneração bruta.'] },
    { id: 'wp-fcc07', b: 'FCC', tipo: 'ME', s: 'ger', d: 1, k: 'wp-c1', l: ['p16'], pg: '-rrrr', q: 'O aumento de despesa causado por nova ação do governo deve vir acompanhado',
      alt: ['de estimativa do impacto e declaração do ordenador.', 'de aprovação em plebiscito.', 'de autorização do Banco Central.', 'de decisão judicial.', 'de parecer do Senado Federal.'], gab: 0, com: 'Ele deve caber na <b>LOA</b> e combinar com PPA e LDO.', ex: ['', 'A lei não faz essa exigência.', 'A lei não faz essa exigência.', 'A lei não faz essa exigência.', 'A lei não faz essa exigência.'] },
    { id: 'wp-fcc08', b: 'FCC', tipo: 'ME', s: 'con', d: 2, k: 'wp-c3', l: ['p17'], pg: 'ccc-c', q: 'É despesa obrigatória de caráter continuado',
      alt: ['a construção de um hospital.', 'o contrato de seis meses para um evento.', 'a compra de um terreno.', 'a pensão especial vitalícia criada por lei.', 'a amortização da dívida.'], gab: 3, com: 'Ela é <b>corrente</b>, vem de lei e passa de dois exercícios.', ex: ['É despesa de capital.', 'Não passa de dois exercícios.', 'É despesa de capital.', '', 'É despesa de capital.'] }
  ]
});
})();
