/* Central de Estudos — Direito Tributário › Suspensão do crédito. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm';
const J = 'https://processo.stj.jus.br/SCON/sumstj/toc.jsp?tipo=(SUMULA+OU+SU)&l=680&ordenacao=@NUM';
centralAdd({
  id: 'trib-suspensao', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'CTN, arts. 142, 151 a 155-A e 161, já com a LC 236/2026, conferidos no Planalto; Súmula 112, conferida no portal do STJ; exemplos e questões próprios',
  resumo: [
    { t: '⏸️ O que é suspender', ini: 'a dívida continua a existir, mas a cobrança fica parada.', h: `
      <p><b>Seis casos antigos:</b></p>
      <ul><li><b>moratória</b>;</li><li><b>parcelamento</b>;</li><li><b>depósito</b> do valor integral;</li><li>impugnação e <b>recurso</b> administrativo;</li><li><b>liminar</b> em mandado de segurança;</li><li>liminar ou <b>tutela provisória</b> em outra ação.</li></ul>
      <p><b>Em 2026</b>, a LC 236 trouxe mais quatro. Eles estão no último bloco.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Com o crédito suspenso</th><th></th></tr></thead><tbody>
      <tr><td>Fisco pode <b>cobrar</b>?</td><td><b>Não</b></td></tr>
      <tr><td>Fisco pode <b>lançar</b>?</td><td><b>Sim</b>, para não perder o prazo</td></tr>
      <tr><td>Obrigação <b>acessória</b> para?</td><td><b>Não</b></td></tr></tbody></table></div>
      <p><b>Lançou só para não perder o prazo?</b> Vai sem multa de ofício ou de mora, se o depósito ou a decisão judicial veio <b>antes</b> da fiscalização.</p>` },
    { t: '📆 Moratória', ini: 'é um prazo maior para pagar, dado com base em lei.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Geral</th><th>Indivi&shy;dual</th></tr></thead><tbody>
      <tr><td><b>Vem de</b></td><td>Lei</td><td><b>Despacho</b>, com lei que autorize</td></tr>
      <tr><td><b>Alcança</b></td><td>Todos do grupo</td><td>Quem cumpre as condições</td></tr></tbody></table></div>
      <p><b>Individual não dá direito adquirido.</b> Quem não cumpre as condições perde o favor e paga <b>juros</b>. A <b>multa</b> só vem se houve <b>dolo ou simulação</b>.</p>
      <p><b>Alcança, em regra:</b> crédito já constituído ou com lançamento já iniciado e <b>notificado</b>.</p>
      <p><b>Não aproveita</b> a quem agiu com dolo, fraude ou simulação.</p>
      <p><b>A União</b> só pode dar moratória de tributo dos outros se fizer o mesmo, na mesma hora, com os <b>federais</b> e com as obrigações de <b>direito privado</b>.</p>` },
    { t: '🧾 Parcelamento', ini: 'é pagar em partes, como manda uma lei específica.', h: `
      <ul><li><b>Em regra</b>, não tira juros nem multas.</li><li>O que faltar na regra dele se completa com a da <b>moratória</b>.</li></ul>
      <p><b>Empresa em recuperação judicial:</b> tem direito a lei própria.</p>
      <p><b>O Estado não fez essa lei?</b> Usa a sua lei <b>geral</b>, mas com prazo <b>não menor</b> do que o da lei federal específica.</p>` },
    { t: '🏦 Depósito e recurso', ini: 'são duas formas de discutir a dívida sem ser cobrado.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Depósito</th><th>Suspende?</th></tr></thead><tbody>
      <tr><td><b>Tudo</b>, em <b>dinheiro</b></td><td><b>Sim</b></td></tr>
      <tr><td>Uma parte</td><td><b>Não</b></td></tr>
      <tr><td>Tudo, em títulos</td><td><b>Não</b></td></tr></tbody></table></div>
      <p><b>Impugnação e recurso</b> no processo administrativo suspendem sozinhos.</p>
      <p><b>É proibido exigir</b> garantia ou depósito para aceitar a defesa ou o recurso.</p>` },
    { t: '⚖️ Juiz e novidades', ini: 'a decisão provisória do juiz suspende. E há casos novos desde setembro de 2026.', h: `
      <p><b>Casos novos da LC 236/2026:</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Caso</th><th>Detalhe</th></tr></thead><tbody>
      <tr><td><b>Arbitra&shy;gem</b> tributária</td><td>A partir da insti&shy;tuição</td></tr>
      <tr><td><b>Transação</b></td><td>Proposta já <b>aceita</b> pelo Fisco</td></tr>
      <tr><td><b>Mediação</b></td><td>Até o acordo se desfazer</td></tr>
      <tr><td><b>Seguro</b> ou <b>fiança</b> bancária</td><td><b>Aceito</b> pelo credor na execução fiscal</td></tr></tbody></table></div>
      <p><b>Ganhou liminar e depois perdeu?</b> A multa de mora fica parada até <b>30 dias</b> depois de publicada a decisão que disse que o tributo é devido.</p>
      <p><b>Não confunda:</b> seguro e fiança não são <b>depósito</b>. São um caso à parte.</p>` }
  ],
  bizus: ['Suspender é pausar, não apagar.', 'Moratória é prazo; quem descumpre perde.', 'Parcelar não perdoa: juros e multa ficam.', 'Depósito: tudo e em dinheiro.', 'Liminar, tutela, acordo e garantia aceita: cobrança parada.'],
  jogos: [
    { id: 'zz-j1', tipo: 'liga', t: 'Com o crédito suspenso, pode?', op: ['Pode', 'Não pode'], itens: [
      { q: 'O Fisco cobrar na Justiça', r: 1, e: 'A exigibilidade está parada.' }, { q: 'O Fisco lançar para evitar a decadência', r: 0, e: 'Lançar não é cobrar.' }] },
    { id: 'zz-j2', tipo: 'liga', t: 'Moratória geral ou individual?', op: ['Geral', 'Individual'], itens: [
      { q: 'Depende de despacho da autoridade', r: 1, e: 'E de lei que a autorize.' }, { q: 'A lei já alcança todos de uma região', r: 0, e: 'A lei pode limitar a uma região.' }] },
    { id: 'zz-j3', tipo: 'liga', t: 'Sobre o parcelamento', op: ['Certo', 'Errado'], itens: [
      { q: 'Em regra, elimina os juros', r: 1, e: 'Juros e multas continuam.' }, { q: 'Precisa de lei específica', r: 0, e: 'Está no artigo 155-A.' }] },
    { id: 'zz-j4', tipo: 'liga', t: 'Suspende?', op: ['Suspende', 'Não suspende'], itens: [
      { q: 'Depósito de 70% da dívida', r: 1, e: 'Precisa ser integral.' }, { q: 'Recurso administrativo sem garantia', r: 0, e: 'A garantia não pode ser exigida.' }] },
    { id: 'zz-j5', tipo: 'liga', t: 'É caso novo, da LC 236/2026?', op: ['Novo', 'Antigo'], itens: [
      { q: 'Proposta de transação aceita', r: 0, e: 'É o inciso VIII.' }, { q: 'Liminar em mandado de segurança', r: 1, e: 'É o inciso IV.' }] }
  ],
  fonte: {
    z151: { r: 'CTN, art. 151, I a VI', u: C, t: '<b>Suspendem a exigibilidade</b> do crédito tributário: I - <b>moratória</b>; II - o <b>depósito do seu montante integral</b>; III – as <b>impugnações, os recursos</b> e a manifestação de inconformidade, nos termos das leis reguladoras do processo tributário administrativo; IV - a concessão de medida <b>liminar em mandado de segurança</b>. V – a concessão de medida liminar ou de <b>tutela provisória, em outras espécies</b> de ação judicial; VI – o <b>parcelamento</b>.' },
    z151b: { r: 'CTN, art. 151, VII a X (LC 236/2026)', u: C, t: 'VII – a instituição da <b>arbitragem</b> especial tributária e aduaneira […]; VIII – a proposta de <b>transação aceita</b> pela administração […]; IX – o acordo decorrente de <b>mediação</b>, até a sua eventual <b>dissolução</b> […]; X – a <b>aceitação, pelo credor</b>, […] de apólice de <b>seguro garantia</b> ou de carta de <b>fiança bancária</b> oferecidas em <b>execução fiscal</b> […], enquanto estiverem em conformidade com as normas que regem sua aceitação e enquanto não caracterizada hipótese de sinistro.' },
    z151c: { r: 'CTN, art. 151, §§ 1º e 2º', u: C, t: '§ 1º O disposto neste artigo <b>não dispensa</b> o cumprimento das obrigações [acessórias] dependentes da obrigação principal cujo crédito seja suspenso, ou dela conseqüentes. § 2º É <b>vedada a exigência de caução ou garantia de depósito</b> para apresentação de impugnações, recursos ou pedidos, nos termos do inciso III do caput deste artigo.' },
    z142: { r: 'CTN, art. 142, §§ 2º e 3º (LC 236/2026)', u: C, t: '§ 2º No lançamento destinado a <b>prevenir a decadência</b> de crédito tributário cuja exigibilidade houver sido suspensa na forma dos incisos II, IV e V do caput do artigo 151 desta Lei, <b>não será cominada multa</b> de ofício ou multa de mora a ele relativo. § 3º O disposto no § 2º deste artigo aplica-se, exclusivamente, aos casos em que a suspensão da exigibilidade do crédito tenha ocorrido <b>antes do início</b> de qualquer procedimento de ofício a ele relativo.' },
    z152: { r: 'CTN, art. 152, I e II', u: C, t: 'A moratória somente pode ser concedida: I - em <b>caráter geral</b>: a) pela pessoa jurídica de direito público <b>competente</b> para instituir o tributo a que se refira; b) pela <b>União</b>, quanto a tributos de competência dos Estados, do Distrito Federal ou dos Municípios, quando <b>simultâneamente</b> concedida quanto aos tributos de competência <b>federal</b> e às obrigações de <b>direito privado</b>; II - em <b>caráter individual</b>, por <b>despacho</b> da autoridade administrativa, desde que <b>autorizada por lei</b> […].' },
    z154: { r: 'CTN, arts. 154 e 155', u: C, t: 'Artigo 154. Salvo disposição de lei em contrária, a moratória sòmente abrange os créditos <b>definitivamente constituídos</b> à data da lei ou do despacho que a conceder, ou cujo lançamento já tenha sido <b>iniciado</b> àquela data por ato regularmente <b>notificado</b> ao sujeito passivo. Parágrafo único. A moratória <b>não aproveita</b> aos casos de <b>dolo, fraude ou simulação</b> […]. Artigo 155. A concessão da moratória em caráter individual <b>não gera direito adquirido</b> […], cobrando-se o crédito acrescido de <b>juros de mora</b>: I - <b>com</b> imposição da penalidade cabível, nos casos de <b>dolo ou simulação</b> […]; II - <b>sem</b> imposição de penalidade, nos demais casos.' },
    z155: { r: 'CTN, art. 155-A', u: C, t: 'O parcelamento será concedido na forma e condição estabelecidas em <b>lei específica</b>. § 1º Salvo disposição de lei em contrário, o parcelamento do crédito tributário <b>não exclui a incidência de juros e multas</b>. § 2º Aplicam-se, <b>subsidiariamente</b>, ao parcelamento as disposições desta Lei, relativas à <b>moratória</b>. […] § 4º A inexistência da lei específica a que se refere o § 3º deste artigo importa na aplicação das <b>leis gerais de parcelamento</b> do ente da Federação ao devedor em <b>recuperação judicial</b>, não podendo, neste caso, ser o prazo de parcelamento <b>inferior</b> ao concedido pela lei federal específica.' },
    z161: { r: 'CTN, art. 161, § 3º (LC 236/2026)', u: C, t: 'A propositura de ação judicial na qual foi concedida medida <b>liminar ou tutela provisória interrompe a incidência da multa de mora</b>, desde a concessão da medida judicial, até <b>30 (trinta) dias após</b> a data de <b>publicação</b> da decisão judicial que considerar devido o tributo.' },
    z112: { r: 'STJ, Súmula 112', u: J, t: 'O depósito somente suspende a exigibilidade do crédito tributário se for <b>integral e em dinheiro</b>.' }
  },
  lei: [['z151', 'z142'], ['z152', 'z154'], ['z155'], ['z112', 'z151c'], ['z151b', 'z161']],
  subs: [['ide', 'O que é suspender'], ['mor', 'Moratória'], ['par', 'Parcelamento'], ['dep', 'Depósito e recursos'], ['jud', 'Decisão judicial e casos novos']],
  tec: [],
  cards: [
    { id: 'zz-c1', f: 'O que a suspensão faz?', v: 'Para a <b>cobrança</b><br>A dívida continua' },
    { id: 'zz-c2', f: 'E as obrigações acessórias?', v: '<b>Continuam</b>' },
    { id: 'zz-c3', f: 'Com liminar, o Fisco pode lançar?', v: '<b>Sim</b>, para evitar a decadência<br>Sem multa, se a liminar veio antes da fiscalização' },
    { id: 'zz-c4', f: 'O que é moratória?', v: 'Prazo <b>maior</b> para pagar, com base em <b>lei</b>' },
    { id: 'zz-c5', f: 'Perdeu a moratória individual. Paga o quê?', v: 'Dívida e <b>juros</b><br>Multa, só com <b>dolo ou simulação</b>' },
    { id: 'zz-c6', f: 'Moratória para quem fraudou?', v: '<b>Não</b> aproveita' },
    { id: 'zz-c7', f: 'Quais créditos a moratória alcança, em regra?', v: 'Constituídos ou com lançamento <b>iniciado e notificado</b>' },
    { id: 'zz-c8', f: 'Parcelamento tira juros e multas?', v: 'Em regra, <b>não</b>' },
    { id: 'zz-c9', f: 'Recuperação judicial sem lei própria de parcelamento?', v: 'Vale a lei <b>geral</b> do ente<br>Prazo não menor que o <b>federal</b>' },
    { id: 'zz-c10', f: 'Depósito que suspende?', v: '<b>Integral</b> e em <b>dinheiro</b>' },
    { id: 'zz-c11', f: 'Recurso administrativo exige garantia?', v: '<b>Não</b>, e ele suspende o crédito' },
    { id: 'zz-c12', f: 'Tutela provisória suspende o crédito?', v: '<b>Sim</b>, em qualquer espécie de ação' },
    { id: 'zz-c13', f: 'Casos novos da LC 236/2026?', v: 'Arbitragem, <b>transação aceita</b>, mediação e <b>garantia aceita</b>' },
    { id: 'zz-c14', f: 'Liminar caiu: e a multa de mora?', v: 'Parada até <b>30 dias</b> depois de publicada a decisão' },
    { id: 'zz-c15', f: 'Quem concede a moratória?', v: '• Geral: lei do ente <b>competente</b><br>• Individual: <b>despacho</b> autorizado em lei' },
    { id: 'zz-c16', f: 'Seguro garantia suspende o crédito?', v: '<b>Sim</b>, se <b>aceito</b> pelo credor na execução fiscal' },
    { id: 'zz-c17', f: 'O que completa a regra do parcelamento?', v: 'As normas da <b>moratória</b>' }
  ],
  questoes: [
    { id: 'zz-ce01', b: 'Cebraspe', tipo: 'CE', s: 'ide', d: 2, k: 'zz-c2', l: ['z151c'], pg: 'x', q: 'A suspensão da exigibilidade do crédito dispensa o contribuinte de entregar as declarações exigidas pelo Fisco.', gab: 'E', x: ['dispensa', 'não dispensa'], com: '<b>O correto seria:</b> elas são obrigações <b>acessórias</b> e continuam.' },
    { id: 'zz-ce02', b: 'Cebraspe', tipo: 'CE', s: 'ide', d: 3, k: 'zz-c3', l: ['z142'], q: 'Se a liminar foi concedida antes de qualquer fiscalização, o lançamento feito só para evitar a decadência não terá multa de ofício.', gab: 'C', com: 'A regra entrou no CTN com a <b>LC 236/2026</b>.' },
    { id: 'zz-ce03', b: 'Cebraspe', tipo: 'CE', s: 'mor', d: 3, k: 'zz-c5', l: ['z154'], pg: 'x', q: 'A moratória concedida em caráter individual gera direito adquirido.', gab: 'E', x: ['gera', 'não gera'], com: '<b>O correto seria:</b> ela é <b>revogada</b> se as condições não forem cumpridas.' },
    { id: 'zz-ce04', b: 'Cebraspe', tipo: 'CE', s: 'mor', d: 3, k: 'zz-c7', l: ['z154'], q: 'Salvo lei em contrário, a moratória pode abranger crédito cujo lançamento já tenha sido iniciado e notificado ao contribuinte.', gab: 'C', com: 'Também abrange o crédito já <b>constituído</b> em definitivo.' },
    { id: 'zz-ce05', b: 'Cebraspe', tipo: 'CE', s: 'par', d: 3, k: 'zz-c8', l: ['z155'], pg: 'x', q: 'Se a lei nada disser, o parcelamento exclui os juros e as multas.', gab: 'E', x: ['exclui', 'não exclui'], com: '<b>O correto seria:</b> a lei específica <b>pode</b> prever o desconto.' },
    { id: 'zz-ce06', b: 'Cebraspe', tipo: 'CE', s: 'dep', d: 3, k: 'zz-c10', l: ['z112'], pg: 'c', q: 'O depósito do valor integral suspende a exigibilidade do crédito quando feito em títulos públicos.', gab: 'E', x: ['em títulos públicos', 'em dinheiro'], com: '<b>O correto seria:</b> é o que diz a <b>Súmula 112</b> do STJ.' },
    { id: 'zz-ce07', b: 'Cebraspe', tipo: 'CE', s: 'dep', d: 3, k: 'zz-c11', l: ['z151c'], q: 'O recurso no processo administrativo tributário suspende a exigibilidade do crédito, mesmo sem garantia.', gab: 'C', com: 'Exigir <b>caução</b> ou depósito para recorrer é proibido.' },
    { id: 'zz-ce08', b: 'Cebraspe', tipo: 'CE', s: 'jud', d: 3, k: 'zz-c12', l: ['z151'], q: 'A tutela provisória concedida em ação diferente do mandado de segurança suspende a exigibilidade do crédito tributário.', gab: 'C', com: 'Está no <b>inciso V</b> do artigo 151.' },
    { id: 'zz-ce09', b: 'Cebraspe', tipo: 'CE', s: 'jud', d: 3, k: 'zz-c16', l: ['z151b'], q: 'O seguro garantia aceito pelo credor em execução fiscal suspende a exigibilidade do crédito tributário.', gab: 'C', com: 'É caso novo, da <b>LC 236/2026</b>.' },
    { id: 'zz-fgv01', b: 'FGV', tipo: 'ME', s: 'ide', d: 3, k: 'zz-c1', l: ['z151'], pg: 'cccc-', q: 'Uma empresa parcelou sua dívida tributária e paga tudo em dia. Mesmo assim, o Estado quer entrar com a execução fiscal dessa dívida. A execução:',
      alt: ['é cabível, pois a dívida ainda existe;', 'é cabível, se o juiz concordar;', 'é cabível, mas só pelos juros;', 'não é cabível, pois a dívida foi extinta;', 'não é cabível enquanto durar a suspensão.'], gab: 4, com: 'A exigibilidade está <b>suspensa</b>.', ex: ['Ela existe, mas não pode ser exigida.', 'O juiz não afasta a suspensão legal.', 'Nada pode ser exigido agora.', 'O parcelamento não extingue.', ''] },
    { id: 'zz-fgv02', b: 'FGV', tipo: 'ME', s: 'dep', d: 3, k: 'zz-c10', l: ['z112'], pg: 'cc-cc', q: 'Uma empresa discute na Justiça um tributo de R$ 100.000. Para evitar a cobrança, depositou R$ 80.000 em dinheiro. Esse depósito:',
      alt: ['suspende todo o crédito, pois foi em dinheiro;', 'suspende todo o crédito, pois passou da metade;', 'não suspende a exigibilidade do crédito;', 'extingue a dívida;', 'suspende o crédito por 80 dias.'], gab: 2, com: 'Faltou ser <b>integral</b>.', ex: ['Faltaram R$ 20.000.', 'Não existe esse critério.', '', 'Depósito não é pagamento.', 'Não existe esse prazo.'] },
    { id: 'zz-fgv03', b: 'FGV', tipo: 'ME', s: 'mor', d: 3, k: 'zz-c6', l: ['z154'], pg: '-cccc', q: 'Uma lei concedeu moratória aos contribuintes de uma região. Um deles havia fraudado notas para esconder o tributo. Quanto a esse crédito, a moratória:',
      alt: ['não aproveita ao contribuinte;', 'vale, com prazo pela metade;', 'vale, mas sem os juros;', 'transforma a dívida em anistia;', 'vale, pois ele mora na região.'], gab: 0, com: 'A lei não protege quem <b>fraudou</b>.', ex: ['', 'Não há essa redução.', 'A fraude afasta o favor inteiro.', 'São figuras diferentes.', 'A fraude afasta o favor.'] },
    { id: 'zz-fgv04', b: 'FGV', tipo: 'ME', s: 'par', d: 3, k: 'zz-c9', l: ['z155'], pg: 'ccc-c', q: 'Um Estado não tem lei de parcelamento própria para empresas em recuperação judicial. Uma empresa nessa situação pede para parcelar o ICMS. Aplica-se:',
      alt: ['a lei geral do Estado, sempre com o menor prazo;', 'nenhuma lei, e o pedido é negado;', 'a lei de outro Estado;', 'a lei geral do Estado, com prazo não menor que o da lei federal específica;', 'a decisão livre do juiz.'], gab: 3, com: 'Há uma <b>proteção</b> quanto ao prazo.', ex: ['O prazo tem um piso.', 'O CTN traz uma saída.', 'Vale a lei do próprio ente.', '', 'O CTN manda aplicar a lei geral.'] },
    { id: 'zz-fgv05', b: 'FGV', tipo: 'ME', s: 'jud', d: 3, k: 'zz-c14', l: ['z161'], pg: 'c-ccc', q: 'Uma empresa obteve liminar e deixou de pagar um tributo. Depois, foi publicada a decisão que considerou o tributo devido. Pelo CTN atual, a multa de mora:',
      alt: ['incide desde o vencimento original;', 'só volta a incidir depois de 30 dias dessa publicação;', 'incide desde o dia da liminar;', 'nunca mais incide;', 'volta a incidir no dia da publicação.'], gab: 1, com: 'A empresa ganha um <b>tempo</b> para pagar.', ex: ['A liminar interrompe a incidência.', '', 'É nesse dia que ela para.', 'A interrupção tem fim.', 'Ainda há 30 dias.'] },
    { id: 'zz-fgv06', b: 'FGV', tipo: 'ME', s: 'mor', d: 3, k: 'zz-c15', l: ['z152'], pg: 'cccc-', q: 'A União quer conceder moratória geral do ICMS, que é imposto estadual. Isso é possível:',
      alt: ['sempre, pois a União está acima dos Estados;', 'nunca, pois o imposto é estadual;', 'se for só para uma empresa;', 'se os Municípios autorizarem;', 'se ela der o mesmo, ao mesmo tempo, aos tributos federais e às obrigações privadas.'], gab: 4, com: 'São exigências que valem <b>juntas</b>.', ex: ['Não há essa hierarquia.', 'O CTN prevê uma exceção.', 'Aí a moratória não seria geral.', 'O CTN não exige isso.', ''] },
    { id: 'zz-fgv07', b: 'FGV', tipo: 'ME', s: 'mor', d: 3, k: 'zz-c5', l: ['z154'], pg: 'cc-cc', q: 'João recebeu moratória individual, mas deixou de cumprir uma condição, sem dolo nem simulação. O favor foi revogado. Da dívida, ele deve pagar:',
      alt: ['só o tributo;', 'o tributo com juros de mora e multa;', 'o tributo com juros de mora, sem multa;', 'só a multa;', 'nada, pois tinha direito adquirido.'], gab: 2, com: 'Sem má-fé, não há <b>penalidade</b>.', ex: ['Os juros também são devidos.', 'A multa exige dolo ou simulação.', '', 'A dívida continua.', 'Esse direito não existe aqui.'] },
    { id: 'zz-fcc01', b: 'FCC', tipo: 'ME', s: 'mor', d: 1, k: 'zz-c4', l: ['z151'], pg: '-cccc', q: 'Suspende a exigibilidade do crédito tributário',
      alt: ['a moratória.', 'a isenção.', 'o pagamento.', 'a remissão.', 'a prescrição.'], gab: 0, com: 'Ela dá mais <b>prazo</b> para pagar.', ex: ['', 'Ela exclui o crédito.', 'Ele extingue o crédito.', 'Ela extingue o crédito.', 'Ela extingue o crédito.'] },
    { id: 'zz-fcc02', b: 'FCC', tipo: 'ME', s: 'par', d: 2, k: 'zz-c8', l: ['z155'], pg: 'ccc-c', q: 'O parcelamento do crédito tributário será concedido na forma e condição estabelecidas em',
      alt: ['decisão do contribuinte.', 'contrato verbal.', 'portaria do Tribunal de Contas.', 'lei específica.', 'costume local.'], gab: 3, com: 'Está no <b>artigo 155-A</b>.', ex: ['Ele adere ao que a lei prevê.', 'O CTN exige lei.', 'O CTN exige lei.', '', 'O CTN exige lei.'] },
    { id: 'zz-fcc03', b: 'FCC', tipo: 'ME', s: 'dep', d: 2, k: 'zz-c11', l: ['z151c'], pg: 'c-ccc', q: 'Para receber impugnação ou recurso administrativo do contribuinte, é vedado ao Fisco exigir',
      alt: ['a assinatura do interessado.', 'caução ou garantia de depósito.', 'o respeito ao prazo.', 'a identificação do contribuinte.', 'a indicação do ato contestado.'], gab: 1, com: 'A regra protege o direito de <b>defesa</b>.', ex: ['Isso identifica quem recorre.', '', 'O prazo pode ser exigido.', 'Ela é necessária.', 'Isso é parte do recurso.'] },
    { id: 'zz-fcc04', b: 'FCC', tipo: 'ME', s: 'jud', d: 2, k: 'zz-c13', l: ['z151b'], pg: 'cccc-', q: 'Com a LC 236/2026, passou a suspender a exigibilidade do crédito tributário',
      alt: ['o simples envio de proposta de transação.', 'o depósito parcial.', 'a consulta de um advogado.', 'a venda da empresa.', 'a proposta de transação aceita pela administração.'], gab: 4, com: 'Só <b>propor</b> não basta.', ex: ['Ela precisa ser aceita.', 'O depósito deve ser integral.', 'Isso não está no CTN.', 'Isso não está no CTN.', ''] },
    { id: 'zz-fcc05', b: 'FCC', tipo: 'ME', s: 'mor', d: 2, k: 'zz-c15', l: ['z152'], pg: 'cc-cc', q: 'A moratória em caráter individual é concedida por',
      alt: ['sentença arbitral.', 'lei com o nome do contribuinte.', 'despacho da autoridade administrativa, autorizado por lei.', 'decreto do Presidente, sem lei.', 'acordo entre contribuintes.'], gab: 2, com: 'A lei vem <b>antes</b>, com a autorização.', ex: ['Ela depende de ato da administração.', 'A lei só autoriza.', '', 'É preciso lei.', 'Ela depende do poder público.'] },
    { id: 'zz-fcc06', b: 'FCC', tipo: 'ME', s: 'dep', d: 2, k: 'zz-c10', l: ['z112'], pg: '-cccc', q: 'O depósito judicial suspende a exigibilidade do crédito tributário desde que seja',
      alt: ['integral e em dinheiro.', 'integral e em ações.', 'feito por fiador.', 'parcial e em dinheiro.', 'parcial e em imóveis.'], gab: 0, com: 'As duas exigências valem <b>juntas</b>.', ex: ['', 'Ele deve ser em dinheiro.', 'Isso não é exigido.', 'Ele deve ser integral.', 'Falta ser integral e em dinheiro.'] },
    { id: 'zz-fcc07', b: 'FCC', tipo: 'ME', s: 'jud', d: 2, k: 'zz-c13', l: ['z151b'], pg: 'ccc-c', q: 'O acordo decorrente de mediação tributária suspende a exigibilidade do crédito até',
      alt: ['o pedido do contribuinte.', 'o fim do mês.', 'a morte do mediador.', 'a sua eventual dissolução.', 'a troca do governo.'], gab: 3, com: 'Cumprido o acordo, o crédito é <b>extinto</b>.', ex: ['O acordo já foi feito.', 'O CTN não traz esse prazo.', 'O CTN não prevê isso.', '', 'O CTN não prevê isso.'] },
    { id: 'zz-fcc08', b: 'FCC', tipo: 'ME', s: 'par', d: 2, k: 'zz-c17', l: ['z155'], pg: 'c-ccc', q: 'Aplicam-se subsidiariamente ao parcelamento as regras do CTN sobre',
      alt: ['a anistia.', 'a moratória.', 'a compensação.', 'a isenção.', 'a decadência.'], gab: 1, com: 'As duas figuras dão mais <b>tempo</b> para pagar.', ex: ['Ela perdoa infrações.', '', 'Ela é encontro de contas.', 'Ela dispensa o tributo.', 'Ela é perda de prazo do Fisco.'] }
  ]
});
})();
