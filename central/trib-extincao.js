/* Central de Estudos — Direito Tributário › Extinção do crédito. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm';
const J = 'https://processo.stj.jus.br/SCON/sumstj/toc.jsp?tipo=(SUMULA+OU+SU)&l=680&ordenacao=@NUM';
centralAdd({
  id: 'trib-extincao', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'CTN, arts. 156 a 174, já com a LC 236/2026, conferidos no Planalto; Súmula 622, conferida no portal do STJ; exemplos e questões próprios',
  resumo: [
    { t: '🏁 O que apaga a dívida', ini: 'são treze casos no CTN. Agrupe para lembrar.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Grupo</th><th>Casos</th></tr></thead><tbody>
      <tr><td><b>Pagou</b> ou deu algo</td><td>Pagamento, conversão de depósito, consig&shy;nação, homolo&shy;gação, <b>imóvel</b></td></tr>
      <tr><td><b>Acertou</b></td><td>Compen&shy;sação, transação, <b>mediação</b> cumprida</td></tr>
      <tr><td><b>Perdoado</b></td><td>Remissão</td></tr>
      <tr><td><b>Perdeu o prazo</b></td><td>Decadência e prescrição</td></tr>
      <tr><td><b>Decisão</b> final</td><td>Adminis&shy;trativa, judicial ou <b>arbitral</b></td></tr></tbody></table></div>
      <p><b>Novidades da LC 236/2026:</b> a sentença <b>arbitral</b> a favor do contribuinte, transitada em julgado, e o acordo de <b>mediação</b> cumprido.</p>
      <p><b>Não misture:</b> isenção e anistia <b>excluem</b>. Moratória e parcelamento <b>suspendem</b>.</p>` },
    { t: '💵 Pagamento', ini: 'é o caso mais comum, e tem regras próprias.', h: `
      <ul><li>Pagar a <b>multa</b> não quita o <b>tributo</b>.</li><li>Pagar uma <b>parcela</b> não prova que as outras foram pagas.</li></ul>
      <p><b>Se a lei nada disser:</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ponto</th><th>Regra</th></tr></thead><tbody>
      <tr><td><b>Vencimento</b></td><td><b>30 dias</b> depois da noti&shy;ficação</td></tr>
      <tr><td><b>Juros</b> de mora</td><td><b>1%</b> ao mês</td></tr></tbody></table></div>
      <p><b>Várias dívidas vencidas com o mesmo ente?</b> Quita primeiro as <b>próprias</b>, depois as de responsável. Entre elas: <b>melhoria</b>, <b>taxa</b>, <b>imposto</b>.</p>
      <p><b>Consignação judicial:</b> o contribuinte quer pagar e não consegue. Serve quando o Fisco <b>recusa</b>, faz exigência indevida ou quando <b>dois entes</b> cobram o mesmo.</p>` },
    { t: '↩️ Pagou sem dever', ini: 'o contribuinte pode pedir de volta, sem precisar de protesto.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Pedido</th><th>Prazo</th></tr></thead><tbody>
      <tr><td><b>Restituição</b> do que pagou a mais</td><td><b>5 anos</b> da extinção do crédito</td></tr>
      <tr><td>Anular a decisão que <b>negou</b></td><td><b>2 anos</b></td></tr></tbody></table></div>
      <p><b>Tributo embutido no preço:</b> só recebe quem prova que <b>arcou</b> com o valor, ou quem tem <b>autorização</b> de quem arcou.</p>
      <p><b>Juros e multas</b> voltam na mesma proporção.</p>
      <p><b>Novidade:</b> o valor a devolver é corrigido pelo <b>mesmo índice</b> que corrige as dívidas do contribuinte (LC 236/2026).</p>` },
    { t: '🤝 Acertos e perdão', ini: 'todos dependem de lei.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Forma</th><th>O que é</th></tr></thead><tbody>
      <tr><td><b>Compen&shy;sação</b></td><td>Um deve ao outro, e as contas se <b>encontram</b></td></tr>
      <tr><td><b>Transação</b></td><td>Os dois <b>cedem</b> um pouco</td></tr>
      <tr><td><b>Remissão</b></td><td><b>Perdão</b> da dívida</td></tr>
      <tr><td><b>Dação</b></td><td>Entrega de <b>imóvel</b></td></tr></tbody></table></div>
      <p><b>Na compensação</b>, o crédito do contribuinte deve ser <b>líquido e certo</b>. Pode estar vencido ou <b>por vencer</b>.</p>
      <p><b>Discute o tributo na Justiça?</b> Só compensa depois do <b>trânsito em julgado</b>.</p>
      <p><b>Remissão</b> pode olhar a situação econômica, o erro desculpável ou o <b>valor pequeno</b> da dívida.</p>` },
    { t: '⌛ Decadência × prescrição', ini: 'as duas levam cinco anos. O que muda é o que o Fisco deixou de fazer.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Deca&shy;dência</th><th>Pres&shy;crição</th></tr></thead><tbody>
      <tr><td><b>Perde o prazo de</b></td><td><b>Lançar</b></td><td><b>Cobrar</b></td></tr>
      <tr><td><b>Conta de</b></td><td>Em regra, 1º dia do <b>ano seguinte</b></td><td>Consti&shy;tuição <b>definitiva</b></td></tr></tbody></table></div>
      <p><b>A prescrição recomeça do zero</b>, por exemplo, com:</p>
      <ul><li><b>despacho</b> do juiz que manda citar na execução fiscal;</li><li><b>protesto</b> da certidão de dívida ativa, até em cartório;</li><li>ato em que o devedor <b>reconhece</b> a dívida.</li></ul>
      <p><b>Desde 2026</b>, também com o início da <b>mediação</b>, da <b>arbitragem</b> e da execução fiscal <b>extrajudicial</b>.</p>
      <p><b>No tributo</b>, a prescrição apaga o próprio <b>crédito</b>, e não só a ação.</p>` }
  ],
  bizus: ['Pagou, acertou, perdoou, perdeu o prazo ou decidiu: acabou.', 'Multa paga não quita tributo.', 'Pedir de volta: 5 anos. Negaram: 2 anos.', 'Transação, os dois cedem; remissão, só o Fisco.', 'Decadência é de lançar; prescrição é de cobrar.'],
  jogos: [
    { id: 'ju-j1', tipo: 'liga', t: 'O que acontece com o crédito?', op: ['Extingue', 'Suspende', 'Exclui'], itens: [
      { q: 'Remissão', r: 0, e: 'É o perdão da dívida.' }, { q: 'Parcelamento', r: 1, e: 'A cobrança para, mas a dívida continua.' }, { q: 'Anistia', r: 2, e: 'É caso de exclusão.' }] },
    { id: 'ju-j2', tipo: 'liga', t: 'Verdade sobre pagamento?', op: ['Certo', 'Errado'], itens: [
      { q: 'Pagar a multa quita o tributo', r: 1, e: 'São dívidas diferentes.' }, { q: 'Sem prazo na lei, vence em 30 dias da notificação', r: 0, e: 'É o artigo 160.' }] },
    { id: 'ju-j3', tipo: 'liga', t: 'Qual é o prazo?', op: ['2 anos', '5 anos'], itens: [
      { q: 'Pedir a restituição', r: 1, e: 'É o artigo 168.' }, { q: 'Anular a decisão que negou a restituição', r: 0, e: 'É o artigo 169.' }] },
    { id: 'ju-j4', tipo: 'liga', t: 'Qual é a forma?', op: ['Compensação', 'Transação', 'Remissão'], itens: [
      { q: 'Fisco e contribuinte cedem um pouco', r: 1, e: 'São concessões mútuas.' }, { q: 'A lei permite perdoar dívida pequena', r: 2, e: 'É perdão.' }, { q: 'Cada um deve ao outro', r: 0, e: 'É encontro de contas.' }] },
    { id: 'ju-j5', tipo: 'liga', t: 'Decadência ou prescrição?', op: ['Decadência', 'Prescrição'], itens: [
      { q: 'O Fisco não lançou a tempo', r: 0, e: 'Perdeu o direito de constituir.' }, { q: 'O Fisco lançou, mas não cobrou a tempo', r: 1, e: 'Perdeu a cobrança.' }] }
  ],
  fonte: {
    j156: { r: 'CTN, art. 156', u: C, t: '<b>Extinguem</b> o crédito tributário: I - o <b>pagamento</b>; II - a <b>compensação</b>; III - a <b>transação</b>; IV - <b>remissão</b>; V - a <b>prescrição e a decadência</b>; VI - a conversão de depósito em renda; VII - o pagamento antecipado e a homologação do lançamento […]; VIII - a consignação em pagamento […]; IX - a decisão administrativa irreformável […]; X - a decisão judicial passada em julgado. XI – a <b>dação em pagamento em bens imóveis</b>, na forma e condições estabelecidas em lei. XII – a <b>sentença arbitral</b>, […] <b>favorável ao sujeito passivo</b> transitada em julgado; XIII – o <b>cumprimento do acordo de mediação</b>.' },
    j157: { r: 'CTN, arts. 157, 158, 160 e 161, § 1º', u: C, t: 'Artigo 157. A imposição de penalidade <b>não ilide</b> o pagamento integral do crédito tributário. Artigo 158. O pagamento de um crédito <b>não importa em presunção</b> de pagamento: I - quando parcial, das prestações em que se decomponha; II - quando total, de outros créditos […]. Artigo 160. Quando a legislação tributária não fixar o tempo do pagamento, o vencimento do crédito ocorre <b>trinta dias depois</b> da data em que se considera o sujeito passivo <b>notificado</b> do lançamento. […] Artigo 161, § 1º Se a lei não dispuser de modo diverso, os juros de mora são calculados à taxa de <b>um por cento ao mês</b>.' },
    j163: { r: 'CTN, arts. 163 e 164', u: C, t: 'Artigo 163. Existindo simultaneamente dois ou mais débitos vencidos […] para com a <b>mesma pessoa jurídica</b> de direito público […]: I - em primeiro lugar, aos débitos por <b>obrigação própria</b>, e em segundo lugar aos decorrentes de responsabilidade tributária; II - primeiramente, às <b>contribuições de melhoria</b>, depois às <b>taxas</b> e por fim aos <b>impostos</b>; III - na ordem crescente dos prazos de prescrição; IV - na ordem decrescente dos montantes. Artigo 164. A importância de crédito tributário pode ser <b>consignada judicialmente</b> pelo sujeito passivo, nos casos: I - de <b>recusa</b> de recebimento […]; II - de subordinação do recebimento ao cumprimento de exigências administrativas <b>sem fundamento legal</b>; III - de exigência, por <b>mais de uma pessoa jurídica</b> de direito público, de tributo idêntico sôbre um mesmo fato gerador.' },
    j165: { r: 'CTN, arts. 165, caput e I, 165-A e 166', u: C, t: 'Artigo 165. O sujeito passivo tem direito, <b>independentemente de prévio protesto</b>, à restituição total ou parcial do tributo […]: I - cobrança ou pagamento espontâneo de tributo <b>indevido ou maior que o devido</b> […]. Artigo 165-A. Os indébitos tributários serão atualizados pelos <b>mesmos índices</b> de atualização dos créditos tributários […]. Artigo 166. A restituição de tributos que comportem, por sua natureza, <b>transferência do respectivo encargo financeiro</b> sòmente será feita a quem prove haver <b>assumido</b> o referido encargo, ou, no caso de tê-lo transferido a terceiro, estar por êste <b>expressamente autorizado</b> a recebê-la.' },
    j168: { r: 'CTN, arts. 168, I, e 169', u: C, t: 'Artigo 168. O direito de pleitear a restituição extingue-se com o decurso do prazo de <b>5 (cinco) anos</b>, contados: I - nas hipótese dos incisos I e II do artigo 165, da data da <b>extinção do crédito</b> tributário; […] Artigo 169. Prescreve em <b>dois anos</b> a ação anulatória da decisão administrativa que <b>denegar</b> a restituição.' },
    j170: { r: 'CTN, arts. 170, 170-A e 171', u: C, t: 'Artigo 170. A <b>lei</b> pode […] autorizar a <b>compensação</b> de créditos tributários com créditos <b>líquidos e certos, vencidos ou vincendos</b>, do sujeito passivo contra a Fazenda Pública. Artigo 170-A. É vedada a compensação mediante o aproveitamento de tributo, objeto de contestação judicial pelo sujeito passivo, <b>antes do trânsito em julgado</b> da respectiva decisão judicial. Artigo 171. A lei pode facultar […] aos sujeitos ativo e passivo da obrigação tributária celebrar <b>transação</b> que, mediante <b>concessões mútuas</b>, importe em determinação de litígio e conseqüente extinção de crédito tributário.' },
    j172: { r: 'CTN, art. 172', u: C, t: 'A lei pode autorizar a autoridade administrativa a conceder, por <b>despacho fundamentado</b>, <b>remissão</b> total ou parcial do crédito tributário, atendendo: I - à <b>situação econômica</b> do sujeito passivo; II - ao <b>êrro ou ignorância excusáveis</b> do sujeito passivo, quanto a matéria de fato; III - à <b>diminuta importância</b> do crédito tributário; IV - a considerações de eqüidade […]; V - a condições peculiares a determinada região do território da entidade tributante.' },
    j173: { r: 'CTN, art. 173, I, e art. 174, caput', u: C, t: 'Artigo 173. O direito de a Fazenda Pública <b>constituir</b> o crédito tributário extingue-se após 5 (cinco) anos, contados: I - do <b>primeiro dia do exercício seguinte</b> àquele em que o lançamento poderia ter sido efetuado; […] Artigo 174. A ação para a <b>cobrança</b> do crédito tributário prescreve em cinco anos, contados da data da sua <b>constituição definitiva</b>.' },
    j174: { r: 'CTN, art. 174, § 1º (com a LC 236/2026)', u: C, t: 'A prescrição se <b>interrompe</b>: I – pelo <b>despacho do juiz que ordenar a citação</b> em execução fiscal; II – pelo <b>protesto extrajudicial da certidão de dívida ativa</b> ou pelo protesto judicial; III - por qualquer ato judicial que constitua em mora o devedor; IV - por qualquer ato inequívoco ainda que extrajudicial, que importe em <b>reconhecimento do débito</b> pelo devedor. V – pela instauração do procedimento de <b>mediação</b> […]; VI – pela instituição da <b>arbitragem</b> […]; IX – pelo ato inicial da <b>execução fiscal extrajudicial</b> […].' },
    j622: { r: 'STJ, Súmula 622', u: J, t: 'A <b>notificação do auto de infração</b> faz cessar a contagem da <b>decadência</b> para a constituição do crédito tributário; exaurida a instância administrativa com o decurso do prazo para a impugnação ou com a notificação de seu julgamento definitivo e esgotado o prazo concedido pela Administração para o pagamento voluntário, <b>inicia-se o prazo prescricional</b> para a cobrança judicial.' }
  },
  lei: [['j156'], ['j157', 'j163'], ['j165', 'j168'], ['j170', 'j172'], ['j173', 'j174', 'j622']],
  subs: [['lis', 'O que extingue'], ['pag', 'Pagamento'], ['ind', 'Pagamento indevido'], ['out', 'Compensação, transação e remissão'], ['pra', 'Decadência e prescrição']],
  tec: [],
  cards: [
    { id: 'ju-c1', f: 'Extinguem o crédito: cinco exemplos?', v: 'Pagamento, <b>compensação</b>, transação, <b>remissão</b> e prescrição' },
    { id: 'ju-c2', f: 'Pagar a multa quita o tributo?', v: '<b>Não</b>' },
    { id: 'ju-c3', f: 'Pagar uma parcela prova as outras?', v: '<b>Não</b>' },
    { id: 'ju-c4', f: 'Vencimento, se a lei nada disser?', v: '<b>30 dias</b> depois da notificação' },
    { id: 'ju-c5', f: 'Juros de mora, se a lei nada disser?', v: '<b>1%</b> ao mês' },
    { id: 'ju-c6', f: 'Dois entes cobram o mesmo tributo. O que fazer?', v: '<b>Consignação</b> judicial' },
    { id: 'ju-c7', f: 'Várias dívidas com o mesmo ente: qual primeiro?', v: 'As <b>próprias</b><br>Depois: melhoria → taxa → imposto' },
    { id: 'ju-c8', f: 'Prazo para pedir restituição?', v: '<b>5 anos</b> da extinção do crédito<br>Sem protesto prévio' },
    { id: 'ju-c9', f: 'Tributo embutido no preço: quem recebe de volta?', v: 'Quem <b>arcou</b> com ele ou tem <b>autorização</b>' },
    { id: 'ju-c10', f: 'Restituição negada: prazo da ação anulatória?', v: '<b>2 anos</b>' },
    { id: 'ju-c11', f: 'Compensar tributo discutido na Justiça?', v: 'Só depois do <b>trânsito em julgado</b>' },
    { id: 'ju-c12', f: 'Transação × remissão?', v: '• Transação: os dois <b>cedem</b><br>• Remissão: <b>perdão</b>' },
    { id: 'ju-c13', f: 'Dação em pagamento: com quais bens?', v: 'Só <b>imóveis</b>' },
    { id: 'ju-c14', f: 'Decadência × prescrição?', v: '• Decadência: prazo de <b>lançar</b><br>• Prescrição: prazo de <b>cobrar</b>, da constituição definitiva' },
    { id: 'ju-c15', f: 'O que interrompe a prescrição?', v: '• <b>Despacho</b> que manda citar<br>• <b>Protesto</b> da certidão<br>• Reconhecer a dívida' },
    { id: 'ju-c16', f: 'Casos novos de extinção (LC 236/2026)?', v: '• Sentença <b>arbitral</b> a favor do contribuinte<br>• <b>Mediação</b> cumprida' },
    { id: 'ju-c17', f: 'Na compensação, como é o crédito do contribuinte?', v: '<b>Líquido e certo</b>, vencido ou por vencer' }
  ],
  questoes: [
    { id: 'ju-ce01', b: 'Cebraspe', tipo: 'CE', s: 'lis', d: 2, k: 'ju-c1', l: ['j156'], pg: 'i', q: 'A remissão é causa de suspensão do crédito tributário.', gab: 'E', x: ['suspensão', 'extinção'], com: '<b>O correto seria:</b> ela é o <b>perdão</b> da dívida, e não uma pausa na cobrança.' },
    { id: 'ju-ce02', b: 'Cebraspe', tipo: 'CE', s: 'pag', d: 2, k: 'ju-c2', l: ['j157'], q: 'O pagamento da multa não dispensa o contribuinte de pagar todo o tributo.', gab: 'C', com: 'A penalidade <b>não substitui</b> a dívida.' },
    { id: 'ju-ce03', b: 'Cebraspe', tipo: 'CE', s: 'pag', d: 3, k: 'ju-c3', l: ['j157'], pg: 'x', q: 'O pagamento de uma parcela da dívida faz presumir o pagamento das outras parcelas.', gab: 'E', x: ['faz presumir', 'não faz presumir'], com: '<b>O correto seria:</b> no direito tributário, essa <b>presunção</b> não existe.' },
    { id: 'ju-ce04', b: 'Cebraspe', tipo: 'CE', s: 'ind', d: 3, k: 'ju-c9', l: ['j165'], q: 'O vendedor que embutiu o tributo no preço só pode receber a restituição se tiver autorização expressa de quem arcou com o valor.', gab: 'C', com: 'Sem isso, ele ganharia <b>duas vezes</b>.' },
    { id: 'ju-ce05', b: 'Cebraspe', tipo: 'CE', s: 'out', d: 3, k: 'ju-c11', l: ['j170'], pg: 'i', q: 'O tributo que o contribuinte contesta na Justiça pode ser usado em compensação antes do trânsito em julgado da decisão.', gab: 'E', x: ['antes', 'somente depois'], com: '<b>O correto seria:</b> até lá, o crédito dele ainda é <b>incerto</b>.' },
    { id: 'ju-ce06', b: 'Cebraspe', tipo: 'CE', s: 'pra', d: 3, k: 'ju-c14', l: ['j173'], pg: 'i', q: 'O prazo de cinco anos para cobrar o crédito já constituído é de decadência.', gab: 'E', x: ['decadência', 'prescrição'], com: '<b>O correto seria:</b> a <b>decadência</b> é a perda do prazo para lançar.' },
    { id: 'ju-ce07', b: 'Cebraspe', tipo: 'CE', s: 'pra', d: 3, k: 'ju-c15', l: ['j174'], q: 'O protesto extrajudicial da certidão de dívida ativa interrompe a prescrição do crédito tributário.', gab: 'C', com: 'O texto atual do CTN é da <b>LC 236/2026</b>.' },
    { id: 'ju-ce08', b: 'Cebraspe', tipo: 'CE', s: 'out', d: 3, k: 'ju-c13', l: ['j156'], pg: 'c', q: 'O CTN admite a extinção do crédito tributário pela dação em pagamento de bens móveis.', gab: 'E', x: ['bens móveis', 'bens imóveis'], com: '<b>O correto seria:</b> o inciso XI <b>só cita</b> esse tipo de bem.' },
    { id: 'ju-ce09', b: 'Cebraspe', tipo: 'CE', s: 'lis', d: 3, k: 'ju-c16', l: ['j156'], q: 'O cumprimento do acordo de mediação extingue o crédito tributário.', gab: 'C', com: 'É caso novo, da <b>LC 236/2026</b>.' },
    { id: 'ju-fgv01', b: 'FGV', tipo: 'ME', s: 'pag', d: 3, k: 'ju-c6', l: ['j163'], pg: 'ccc-c', q: 'Dois Municípios cobram de uma empresa o ISS sobre o mesmo serviço. Ela aceita pagar uma vez, mas não sabe a quem. Para se livrar da dívida com segurança, ela deve usar:',
      alt: ['a remissão;', 'a moratória;', 'a denúncia espontânea;', 'a consignação judicial do valor;', 'o pagamento em dobro.'], gab: 3, com: 'Os dois <b>entes</b> disputam o mesmo tributo.', ex: ['Ela depende do perdão do Fisco.', 'Ela só dá prazo.', 'Ela trata de infração.', '', 'Ela só deve uma vez.'] },
    { id: 'ju-fgv02', b: 'FGV', tipo: 'ME', s: 'pag', d: 3, k: 'ju-c4', l: ['j157'], pg: 'c-ccc', q: 'Um contribuinte foi notificado do lançamento em 10 de maio. A legislação daquele tributo não fixa data para pagar. O vencimento ocorre em:',
      alt: ['8 de agosto;', '9 de junho;', '10 de maio;', '25 de maio;', '31 de dezembro.'], gab: 1, com: 'O CTN preenche a falta com um prazo de <b>30 dias</b>.', ex: ['São 90 dias.', '', 'É o dia da notificação.', 'São só 15 dias.', 'O CTN não usa o fim do ano.'] },
    { id: 'ju-fgv03', b: 'FGV', tipo: 'ME', s: 'ind', d: 3, k: 'ju-c8', l: ['j168'], pg: 'c-ccc', q: 'Uma empresa pagou, por engano, um tributo que não devia. O prazo de cinco anos para pedir a restituição conta-se da data:',
      alt: ['em que ela percebeu o erro;', 'do pagamento indevido;', 'do fato gerador;', 'do protesto feito por ela;', 'do início do ano seguinte.'], gab: 1, com: 'O pagamento <b>extingue</b> o crédito.', ex: ['A descoberta não é o marco.', '', 'O marco é a extinção do crédito.', 'O protesto não é exigido.', 'Essa regra é da decadência.'] },
    { id: 'ju-fgv04', b: 'FGV', tipo: 'ME', s: 'ind', d: 3, k: 'ju-c10', l: ['j168'], pg: 'cccc-', q: 'A administração negou, em decisão final, o pedido de restituição de Marta. Ela quer anular essa decisão na Justiça. O prazo para a ação é de:',
      alt: ['um ano;', '120 dias;', 'cinco anos;', 'dez anos;', 'dois anos.'], gab: 4, com: 'É um prazo <b>próprio</b> do artigo 169.', ex: ['O CTN não traz esse prazo.', 'Esse prazo é o do mandado de segurança.', 'Esse é o prazo para pedir a restituição.', 'O CTN não traz esse prazo.', ''] },
    { id: 'ju-fgv05', b: 'FGV', tipo: 'ME', s: 'pra', d: 3, k: 'ju-c14', l: ['j173'], pg: 'cc-cc', q: 'Um crédito tributário foi constituído em definitivo em 10/02/2020. Nada suspendeu nem interrompeu o prazo. O Fisco só entrou com a execução em 20/03/2026. Esse crédito:',
      alt: ['pode ser cobrado, pois o lançamento foi feito a tempo;', 'foi extinto pela decadência;', 'foi extinto pela prescrição;', 'pode ser cobrado, pois o prazo é de dez anos;', 'está com a exigibilidade suspensa.'], gab: 2, com: 'Já haviam passado mais de <b>cinco anos</b>.', ex: ['O prazo de cobrar também conta.', 'O crédito já estava constituído.', '', 'São cinco anos.', 'Nada suspendeu o crédito.'] },
    { id: 'ju-fgv06', b: 'FGV', tipo: 'ME', s: 'out', d: 3, k: 'ju-c12', l: ['j170'], pg: '-cccc', q: 'Uma lei permitiu que o Fisco reduzisse a multa e que o contribuinte desistisse da ação. Com esse acordo, a disputa acabou, e o crédito foi extinto. A forma de extinção foi a:',
      alt: ['transação;', 'remissão;', 'compensação;', 'decadência;', 'consignação.'], gab: 0, com: 'Houve <b>concessões mútuas</b>.', ex: ['', 'O contribuinte também cedeu.', 'Não houve encontro de contas.', 'Não houve perda de prazo.', 'Não houve depósito judicial.'] },
    { id: 'ju-fgv07', b: 'FGV', tipo: 'ME', s: 'pag', d: 3, k: 'ju-c7', l: ['j163'], pg: 'ccc-c', q: 'Uma empresa tem quatro dívidas vencidas com o mesmo Município: IPTU, taxa e contribuição de melhoria, todas próprias, e um ISS como responsável. O valor pago deve quitar primeiro:',
      alt: ['o IPTU;', 'o ISS;', 'a taxa;', 'a contribuição de melhoria;', 'a dívida que o contribuinte escolher.'], gab: 3, com: 'Primeiro, as <b>próprias</b>; depois, o tipo de tributo.', ex: ['Entre as próprias, o imposto é o último.', 'Dívida de responsável vem depois das próprias.', 'Ela vem em segundo entre as próprias.', '', 'A ordem é da lei.'] },
    { id: 'ju-fcc01', b: 'FCC', tipo: 'ME', s: 'lis', d: 1, k: 'ju-c1', l: ['j156'], pg: 'c-ccc', q: 'Extingue o crédito tributário',
      alt: ['a moratória.', 'a compensação.', 'a isenção.', 'o parcelamento.', 'a anistia.'], gab: 1, com: 'Ela é um <b>encontro de contas</b>.', ex: ['Ela suspende.', '', 'Ela exclui.', 'Ele suspende.', 'Ela exclui.'] },
    { id: 'ju-fcc02', b: 'FCC', tipo: 'ME', s: 'pag', d: 2, k: 'ju-c5', l: ['j157'], pg: 'cccc-', q: 'Se a lei não dispuser de modo diverso, os juros de mora são calculados à taxa de',
      alt: ['cinco por cento ao mês.', 'dez por cento ao mês.', 'meio por cento ao dia.', 'um por cento ao ano.', 'um por cento ao mês.'], gab: 4, com: 'A lei do ente <b>pode</b> fixar outra.', ex: ['O CTN fixa um por cento.', 'O CTN fixa um por cento.', 'O cálculo é por mês.', 'O cálculo é por mês.', ''] },
    { id: 'ju-fcc03', b: 'FCC', tipo: 'ME', s: 'ind', d: 2, k: 'ju-c8', l: ['j165'], pg: 'cc-cc', q: 'O direito à restituição do tributo pago indevidamente',
      alt: ['exige protesto no ato do pagamento.', 'só existe se houver dolo do Fisco.', 'independe de prévio protesto.', 'depende de decisão criminal.', 'só alcança as taxas.'], gab: 2, com: 'Vale também para o pagamento <b>espontâneo</b>.', ex: ['O protesto é dispensado.', 'O dolo não é exigido.', '', 'Isso não é exigido.', 'Alcança qualquer tributo.'] },
    { id: 'ju-fcc04', b: 'FCC', tipo: 'ME', s: 'out', d: 2, k: 'ju-c12', l: ['j172'], pg: '-cccc', q: 'A lei pode autorizar a remissão do crédito tributário em atenção',
      alt: ['à diminuta importância do crédito.', 'à profissão do fiscal.', 'à amizade com o contribuinte.', 'ao partido do contribuinte.', 'ao dolo do contribuinte.'], gab: 0, com: 'É o <b>inciso III</b> do artigo 172.', ex: ['', 'Isso não está na lista.', 'Isso fere a impessoalidade.', 'Isso fere a impessoalidade.', 'O CTN fala em erro desculpável.'] },
    { id: 'ju-fcc05', b: 'FCC', tipo: 'ME', s: 'pra', d: 2, k: 'ju-c15', l: ['j174'], pg: 'ccc-c', q: 'Interrompe a prescrição para a cobrança do crédito tributário',
      alt: ['a mudança de endereço do devedor.', 'a troca do prefeito.', 'a simples cobrança por telefone.', 'o despacho do juiz que ordena a citação em execução fiscal.', 'a publicação de nova tabela de preços.'], gab: 3, com: 'Interrompida, ela <b>recomeça</b>.', ex: ['Isso não está na lista.', 'Isso não está na lista.', 'Falta um ato previsto no CTN.', '', 'Isso não está na lista.'] },
    { id: 'ju-fcc06', b: 'FCC', tipo: 'ME', s: 'pra', d: 2, k: 'ju-c14', l: ['j173'], pg: 'c-ccc', q: 'A ação para a cobrança do crédito tributário prescreve em cinco anos, contados',
      alt: ['do fato gerador.', 'da constituição definitiva do crédito.', 'da mudança de dono da empresa.', 'do primeiro dia do exercício seguinte ao fato.', 'da criação do tributo.'], gab: 1, com: 'Antes disso, o Fisco <b>ainda não pode</b> cobrar.', ex: ['Esse marco não é o da cobrança.', '', 'Isso não é marco no CTN.', 'Essa regra é da decadência.', 'A lei nova não abre esse prazo.'] },
    { id: 'ju-fcc07', b: 'FCC', tipo: 'ME', s: 'out', d: 2, k: 'ju-c17', l: ['j170'], pg: 'cccc-', q: 'A lei pode autorizar a compensação do crédito tributário com créditos do contribuinte contra a Fazenda que sejam',
      alt: ['prometidos por terceiros.', 'duvidosos, mas já vencidos.', 'líquidos, contra outro contribuinte.', 'certos, mas sem valor definido.', 'líquidos e certos, vencidos ou vincendos.'], gab: 4, com: 'Só a lei pode <b>autorizar</b> a compensação.', ex: ['Eles devem ser do próprio contribuinte.', 'Eles devem ser certos.', 'Eles devem ser contra a Fazenda.', 'Eles devem ser líquidos.', ''] },
    { id: 'ju-fcc08', b: 'FCC', tipo: 'ME', s: 'lis', d: 2, k: 'ju-c16', l: ['j156'], pg: 'cc-cc', q: 'Desde a LC 236/2026, extingue o crédito tributário a sentença arbitral transitada em julgado que seja',
      alt: ['publicada em jornal.', 'favorável ao Fisco.', 'favorável ao sujeito passivo.', 'contrária à Constituição.', 'dada por servidor do Fisco.'], gab: 2, com: 'Se o <b>Fisco</b> vence, a dívida continua até ser paga.', ex: ['O CTN não exige isso.', 'Nesse caso, a dívida se mantém.', '', 'Isso não faz sentido como requisito.', 'O CTN não exige isso.'] }
  ]
});
})();
