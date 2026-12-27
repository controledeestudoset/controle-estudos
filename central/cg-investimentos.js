/* Central de Estudos — Contabilidade Geral › Investimentos e equivalência patrimonial. Conteúdo autoral; ids FIXOS. */
(() => {
const S = 'https://www.planalto.gov.br/ccivil_03/leis/l6404compilada.htm';
centralAdd({
  id: 'cg-investimentos', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Lei 6.404/1976, arts. 183, 243 e 248, conferidos no Planalto; CPC 18 (NBC TG 18), em resumo nosso; exemplos e questões próprios',
  resumo: [
    { t: '🧭 Que tipo de investimento é?', ini: 'tudo depende da força que a investidora tem sobre a investida.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Investida</th><th>Força da investidora</th></tr></thead><tbody>
      <tr><td><b>Contro&shy;lada</b></td><td><b>Manda</b>: decide e elege a maioria dos administradores</td></tr>
      <tr><td><b>Coligada</b></td><td><b>Influência significativa</b>: participa das decisões, mas não manda</td></tr>
      <tr><td><b>Outra</b></td><td><b>Pouca ou nenhuma</b></td></tr></tbody></table></div>
      <p><b>20% dos votos ou mais:</b> a influência é <b>presumida</b>.</p>
      <p><b>Menos de 20%?</b> Pode haver influência, mas é preciso <b>mostrar</b>. Sinais:</p>
      <ul><li>lugar no <b>conselho</b> ou na diretoria;</li><li>participação nas <b>políticas</b>;</li><li><b>negócios</b> importantes entre as duas;</li><li>troca de <b>diretores</b>;</li><li>fornecimento de <b>técnica</b> essencial.</li></ul>` },
    { t: '📈 Como funciona a equivalência', ini: 'o investimento sobe e desce junto com o patrimônio líquido da investida.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Na investida</th><th>Na inves&shy;tidora</th></tr></thead><tbody>
      <tr><td><b>Lucro</b></td><td>Investimento <b>sobe</b>; ganho no <b>resultado</b></td></tr>
      <tr><td><b>Prejuízo</b></td><td>Investimento <b>desce</b>; perda no <b>resultado</b></td></tr>
      <tr><td><b>Dividendo</b></td><td>Investimento <b>desce</b>; <b>não</b> é receita</td></tr>
      <tr><td><b>Outros resultados abrangentes</b></td><td>Vão para o <b>patrimônio líquido</b></td></tr></tbody></table></div>
      <p><b>Exemplo:</b> participação de 40%, comprada por 80.000. A investida lucrou 50.000 e distribuiu 10.000.</p>
      <ul><li>Ganho: 40% de 50.000 = <b>20.000</b>.</li><li>Dividendo: 40% de 10.000 = <b>4.000</b>.</li><li>Investimento: 80.000 + 20.000 − 4.000 = <b>96.000</b>.</li></ul>
      <p><b>Por que o dividendo não é receita?</b> O lucro já foi contado antes.</p>` },
    { t: '🏷️ Paguei mais do que valia no papel', ini: 'separe o preço em três partes.', h: `
      <p><b>Exemplo:</b> 30% de uma empresa por 200.000. O patrimônio líquido vale 400.000 no papel e 500.000 a <b>valor justo</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Parte</th><th>Conta</th><th>Valor</th></tr></thead><tbody>
      <tr><td><b>Patri&shy;monial</b></td><td>30% de 400.000</td><td>120.000</td></tr>
      <tr><td><b>Mais-valia</b></td><td>30% de 100.000</td><td>30.000</td></tr>
      <tr><td><b>Ágio</b></td><td>O que sobra</td><td>50.000</td></tr></tbody></table></div>
      <p><b>Mais-valia:</b> os bens valem mais do que está no papel. Ela é baixada quando esses bens são <b>usados ou vendidos</b>.</p>
      <p><b>Ágio</b> (<i>goodwill</i>): pago pela esperança de <b>lucro futuro</b>. Não é amortizado.</p>
      <p><b>Pagou menos que o valor justo?</b> É compra <b>vantajosa</b>: o ganho vai para o <b>resultado</b>.</p>` },
    { t: '✋ Dois cuidados na conta', ini: 'nem todo lucro da investida entra, e a perda tem limite.', h: `
      <p><b>1. Lucro não realizado.</b> A investida vendeu para a investidora, e a mercadoria <b>ainda está no estoque</b>. Tire esse lucro antes de aplicar o percentual.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Conta</th><th>Valor</th></tr></thead><tbody>
      <tr><td>Lucro da investida</td><td>60.000</td></tr>
      <tr><td>− Lucro ainda no estoque</td><td>− 20.000</td></tr>
      <tr><td>= Base</td><td>40.000</td></tr>
      <tr><td><b>25%</b> de parti&shy;cipação</td><td><b>10.000</b></td></tr></tbody></table></div>
      <p><b>2. Perda maior que o investimento.</b> Na coligada, a conta para no <b>zero</b>. Só continua se a investidora tiver <b>obrigação</b> de cobrir.</p>
      <p><b>Data do balanço:</b> pela lei, pode ser a mesma ou até <b>60 dias</b> antes.</p>` },
    { t: '🔀 Qual método usar', ini: 'o mesmo dividendo pode ser receita ou não. Depende do método.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Método</th><th>Quando</th><th>Dividendo</th></tr></thead><tbody>
      <tr><td><b>Equiva&shy;lência</b></td><td><b>Coligada</b>, contro&shy;lada e controle <b>conjunto</b></td><td><b>Reduz</b> o investi&shy;mento</td></tr>
      <tr><td><b>Valor justo</b></td><td>Sem influência</td><td><b>Receita</b></td></tr>
      <tr><td><b>Custo</b></td><td>Demais casos da <b>lei</b></td><td><b>Receita</b></td></tr></tbody></table></div>
      <p><b>A lei inclui também</b> as empresas do <b>mesmo grupo</b> ou sob <b>controle comum</b>.</p>
      <p><b>Vendeu parte e perdeu a influência?</b> A equivalência <b>para</b>. O que sobrou passa a <b>valor justo</b>.</p>
      <p><b>Ações para vender logo:</b> não são investimento permanente. Ficam nos <b>instrumentos financeiros</b>.</p>` }
  ],
  bizus: ['20% dos votos: influência presumida.', 'Lucro sobe, dividendo desce.', 'Papel, valor justo, preço: a cada degrau, um nome.', 'Coligada no prejuízo: a conta para no zero.', 'Na equivalência, dividendo não é receita.'],
  jogos: [
    { id: 'jq-j1', tipo: 'liga', t: 'Coligada ou controlada?', op: ['Coligada', 'Controlada'], itens: [
      { q: 'A investidora elege a maioria dos administradores', r: 1, e: 'Ela manda na empresa.' }, { q: 'A investidora participa das decisões, sem mandar', r: 0, e: 'É influência significativa.' }] },
    { id: 'jq-j2', tipo: 'liga', t: 'O investimento sobe ou desce?', op: ['Sobe', 'Desce'], itens: [
      { q: 'A investida distribuiu dividendos', r: 1, e: 'O patrimônio dela diminuiu.' }, { q: 'A investida teve lucro', r: 0, e: 'A investidora reconhece a sua parte.' }] },
    { id: 'jq-j3', tipo: 'liga', t: 'Mais-valia ou ágio?', op: ['Mais-valia', 'Ágio'], itens: [
      { q: 'Pago pela esperança de lucro futuro', r: 1, e: 'É o que sobra do preço.' }, { q: 'O terreno da investida vale mais que no papel', r: 0, e: 'Vem de um bem que se identifica.' }] },
    { id: 'jq-j4', tipo: 'liga', t: 'O lucro da venda para a investidora já conta?', op: ['Já conta', 'Ainda não'], itens: [
      { q: 'A mercadoria está no estoque dela', r: 1, e: 'O lucro ainda não se realizou.' }, { q: 'Ela já vendeu tudo a clientes', r: 0, e: 'O lucro se realizou.' }] },
    { id: 'jq-j5', tipo: 'liga', t: 'O dividendo é receita?', op: ['É receita', 'Reduz o investimento'], itens: [
      { q: 'Investimento em coligada', r: 1, e: 'Usa a equivalência.' }, { q: 'Investimento sem influência', r: 0, e: 'Vai para o resultado.' }] }
  ],
  fonte: {
    q243: { r: 'Lei 6.404/1976, art. 243, §§ 1º, 2º, 4º e 5º', u: S, t: '§ 1º São <b>coligadas</b> as sociedades nas quais a investidora tenha <b>influência significativa</b>. § 2º Considera-se <b>controlada</b> a sociedade na qual a controladora, diretamente ou através de outras controladas, é titular de direitos de sócio que lhe assegurem, de modo permanente, <b>preponderância nas deliberações sociais</b> e o poder de <b>eleger a maioria dos administradores</b>. […] § 4º Considera-se que há influência significativa quando a investidora detém ou exerce o poder de <b>participar nas decisões</b> das políticas financeira ou operacional da investida, <b>sem controlá-la</b>. § 5º É <b>presumida</b> influência significativa quando a investidora for titular de <b>20%</b> (vinte por cento) ou mais dos <b>votos</b> conferidos pelo capital da investida, sem controlá-la.' },
    q248: { r: 'Lei 6.404/1976, art. 248, caput, I e II', u: S, t: 'No balanço patrimonial da companhia, os investimentos em <b>coligadas</b> ou em <b>controladas</b> e em outras sociedades que façam parte de um <b>mesmo grupo</b> ou estejam sob <b>controle comum</b> serão avaliados pelo método da <b>equivalência patrimonial</b>, de acordo com as seguintes normas: I - o valor do patrimônio líquido da coligada ou da controlada será determinado com base em balanço patrimonial ou balancete de verificação levantado […] na mesma data, ou até <b>60 (sessenta) dias</b>, no máximo, antes da data do balanço da companhia; no valor de patrimônio líquido <b>não serão computados os resultados não realizados</b> decorrentes de negócios com a companhia […]; II - o valor do investimento será determinado mediante a aplicação, sobre o valor de patrimônio líquido […], da <b>porcentagem de participação</b> no capital da coligada ou controlada;' },
    q183: { r: 'Lei 6.404/1976, art. 183, III', u: S, t: 'III - os investimentos em participação no capital social de outras sociedades, <b>ressalvado</b> o disposto nos artigos 248 a 250, pelo <b>custo de aquisição</b>, deduzido de provisão para <b>perdas prováveis</b> na realização do seu valor, quando essa perda estiver comprovada como <b>permanente</b> […]' }
  },
  lei: [['q243'], ['q248'], [], ['q248'], ['q183']],
  subs: [['inf', 'Coligada e controlada'], ['mep', 'Como funciona a equivalência'], ['agi', 'Mais-valia e ágio'], ['cui', 'Lucro não realizado e perdas'], ['met', 'Qual método usar']],
  tec: [],
  cards: [
    { id: 'jq-c1', f: 'O que é coligada?', v: 'Investida em que há <b>influência significativa</b>, sem controle' },
    { id: 'jq-c2', f: 'O que é controlada?', v: 'A investidora <b>manda</b> e elege a maioria dos administradores' },
    { id: 'jq-c3', f: 'Quando a influência é presumida?', v: 'Com <b>20%</b> ou mais dos votos, sem controle' },
    { id: 'jq-c4', f: 'Menos de 20% pode ser coligada?', v: '<b>Sim</b><br>Se a influência for mostrada' },
    { id: 'jq-c5', f: 'Lucro da investida na equivalência?', v: 'Aumenta o investimento e vai para o <b>resultado</b>' },
    { id: 'jq-c6', f: 'Dividendo na equivalência?', v: '<b>Reduz</b> o investimento' },
    { id: 'jq-c7', f: 'O que é mais-valia?', v: 'Parte no <b>valor justo</b> − parte no valor do papel' },
    { id: 'jq-c8', f: 'O que é ágio na compra?', v: 'Preço − parte no <b>valor justo</b>' },
    { id: 'jq-c9', f: 'Pagou menos que o valor justo?', v: 'Compra <b>vantajosa</b><br>Ganho no resultado' },
    { id: 'jq-c10', f: 'Lucro não realizado?', v: 'É <b>tirado</b> antes de aplicar o percentual' },
    { id: 'jq-c11', f: 'Perda maior que o investimento na coligada?', v: 'Para no <b>zero</b>, salvo obrigação de cobrir' },
    { id: 'jq-c12', f: 'Data do balanço da investida, pela lei?', v: 'A mesma ou até <b>60 dias</b> antes' },
    { id: 'jq-c13', f: 'Dividendo de investimento a custo ou valor justo?', v: '<b>Receita</b>' },
    { id: 'jq-c14', f: 'Quem usa a equivalência?', v: 'Coligada, controlada, controle conjunto<br>Na lei: também o <b>mesmo grupo</b>' },
    { id: 'jq-c15', f: 'Perdeu a influência?', v: 'A equivalência <b>para</b><br>O resto vai a valor justo' }
  ],
  questoes: [
    { id: 'jq-ce01', b: 'Cebraspe', tipo: 'CE', s: 'inf', d: 3, k: 'jq-c4', l: ['q243'], pg: 'i', q: 'Uma participação de 15% dos votos não pode dar à investidora influência significativa.', gab: 'E', x: ['não pode', 'pode'], com: '<b>O correto seria:</b> os 20% só fazem a influência ser <b>presumida</b>; abaixo disso, ela precisa ser mostrada.' },
    { id: 'jq-ce02', b: 'Cebraspe', tipo: 'CE', s: 'inf', d: 2, k: 'jq-c1', l: ['q243'], q: 'Coligada é a sociedade em que a investidora tem influência significativa, sem controlá-la.', gab: 'C', com: 'Se houvesse controle, seria <b>controlada</b>.' },
    { id: 'jq-ce03', b: 'Cebraspe', tipo: 'CE', s: 'mep', d: 3, k: 'jq-c6', pg: 'x', q: 'Na equivalência patrimonial, os dividendos distribuídos pela investida são registrados pela investidora como receita do período.', gab: 'E', x: ['receita do período', 'redução do investimento'], com: '<b>O correto seria:</b> o lucro <b>já foi</b> reconhecido antes.' },
    { id: 'jq-ce04', b: 'Cebraspe', tipo: 'CE', s: 'mep', d: 3, k: 'jq-c5', q: 'Na equivalência patrimonial, a investidora reconhece a sua parte no lucro da investida mesmo que nada seja distribuído.', gab: 'C', com: 'Vale a <b>competência</b>, e não o recebimento.' },
    { id: 'jq-ce05', b: 'Cebraspe', tipo: 'CE', s: 'agi', d: 3, k: 'jq-c7', q: 'A mais-valia vem da diferença entre o valor justo e o valor contábil dos ativos líquidos da investida.', gab: 'C', com: 'O <b>ágio</b> é o que se paga além do valor justo.' },
    { id: 'jq-ce06', b: 'Cebraspe', tipo: 'CE', s: 'agi', d: 3, k: 'jq-c8', pg: 't', q: 'O ágio por rentabilidade futura é a diferença entre o preço pago e a parte da investidora no valor contábil dos ativos líquidos.', gab: 'E', x: ['valor contábil', 'valor justo'], com: '<b>O correto seria:</b> a distância entre o valor contábil e o valor justo é a <b>mais-valia</b>.' },
    { id: 'jq-ce07', b: 'Cebraspe', tipo: 'CE', s: 'cui', d: 3, k: 'jq-c12', l: ['q248'], q: 'Pela Lei 6.404, o balanço da investida usado na equivalência pode ser de até 60 dias antes da data do balanço da investidora.', gab: 'C', com: 'Também pode ser da <b>mesma</b> data.' },
    { id: 'jq-ce08', b: 'Cebraspe', tipo: 'CE', s: 'cui', d: 3, k: 'jq-c10', l: ['q248'], q: 'O lucro que a investida obteve ao vender para a investidora não entra na equivalência enquanto a mercadoria estiver no estoque desta.', gab: 'C', com: 'É resultado <b>não realizado</b>.' },
    { id: 'jq-ce09', b: 'Cebraspe', tipo: 'CE', s: 'met', d: 3, k: 'jq-c15', pg: 'c', q: 'Se a investidora perde a influência significativa, ela continua usando a equivalência patrimonial sobre as ações que restaram.', gab: 'E', x: ['continua usando', 'deixa de usar'], com: '<b>O correto seria:</b> o que restou passa a ser medido a <b>valor justo</b>.' },
    { id: 'jq-fgv01', b: 'FGV', tipo: 'ME', s: 'mep', d: 3, k: 'jq-c6', pg: 'cc-cc', q: 'Uma empresa comprou 30% de outra por R$ 120.000, valor igual à sua parte no patrimônio líquido, e passou a ter influência significativa. No ano, a investida lucrou R$ 100.000 e distribuiu R$ 40.000 em dividendos. O saldo do investimento passou a ser de:',
      alt: ['R$ 108.000;', 'R$ 120.000;', 'R$ 138.000;', 'R$ 150.000;', 'R$ 162.000.'], gab: 2, com: '120.000 + 30.000 − <b>12.000</b>.', ex: ['Esquece o lucro.', 'Esquece o lucro e os dividendos.', '', 'Esquece os dividendos.', 'Soma os dividendos em vez de subtrair.'] },
    { id: 'jq-fgv02', b: 'FGV', tipo: 'ME', s: 'mep', d: 3, k: 'jq-c5', pg: 'cc-cc', q: 'Uma companhia tem 25% de uma coligada, que lucrou R$ 80.000 e distribuiu R$ 20.000 em dividendos no ano. O ganho a registrar no resultado da companhia é de:',
      alt: ['R$ 5.000;', 'R$ 15.000;', 'R$ 20.000;', 'R$ 25.000;', 'R$ 80.000.'], gab: 2, com: 'Só o <b>lucro</b> da coligada gera ganho.', ex: ['É a parte nos dividendos, que reduz o investimento.', 'Subtrai os dividendos do ganho.', '', 'Soma os dividendos ao ganho.', 'É o lucro inteiro da coligada.'] },
    { id: 'jq-fgv03', b: 'FGV', tipo: 'ME', s: 'agi', d: 3, k: 'jq-c8', pg: 'c-ccc', q: 'Uma empresa pagou R$ 500.000 por 40% de uma coligada. O patrimônio líquido dela era de R$ 800.000 no balanço e de R$ 1.000.000 a valor justo. O ágio por rentabilidade futura é de:',
      alt: ['R$ 80.000;', 'R$ 100.000;', 'R$ 180.000;', 'R$ 200.000;', 'R$ 500.000.'], gab: 1, com: '500.000 menos 40% de <b>1.000.000</b>.', ex: ['É a mais-valia.', '', 'Soma a mais-valia e o ágio.', 'É a diferença total de valor da coligada.', 'É o preço todo.'] },
    { id: 'jq-fgv04', b: 'FGV', tipo: 'ME', s: 'cui', d: 3, k: 'jq-c10', l: ['q248'], pg: 'cc-cc', q: 'Uma coligada, da qual a investidora tem 20%, lucrou R$ 90.000. Desse lucro, R$ 10.000 vieram de venda à investidora, que ainda mantém toda a mercadoria em estoque. Sem considerar tributos, o ganho de equivalência é de:',
      alt: ['R$ 2.000;', 'R$ 8.000;', 'R$ 16.000;', 'R$ 18.000;', 'R$ 20.000.'], gab: 2, com: '20% de <b>80.000</b>.', ex: ['É só a parte no lucro não realizado.', 'Tira os 10.000 depois de aplicar o percentual.', '', 'Esquece o lucro não realizado.', 'Soma o lucro não realizado.'] },
    { id: 'jq-fgv05', b: 'FGV', tipo: 'ME', s: 'cui', d: 3, k: 'jq-c11', pg: 'c-ccc', q: 'O investimento em uma coligada, da qual a empresa tem 40%, está registrado por R$ 30.000. A coligada teve prejuízo de R$ 100.000. A empresa não tem obrigação de cobrir perdas nem outros valores a receber dela. A perda a reconhecer é de:',
      alt: ['R$ 10.000;', 'R$ 30.000;', 'R$ 40.000;', 'R$ 70.000;', 'R$ 100.000.'], gab: 1, com: 'O investimento para no <b>zero</b>.', ex: ['É o excesso, que não se reconhece.', '', 'Ignora o limite do investimento.', 'Soma o investimento e a parte no prejuízo.', 'É o prejuízo inteiro da coligada.'] },
    { id: 'jq-fgv06', b: 'FGV', tipo: 'ME', s: 'inf', d: 3, k: 'jq-c4', l: ['q243'], pg: 'c-ccc', q: 'Uma empresa tem 12% dos votos de outra. Ela indica um conselheiro e participa das decisões sobre preços e dividendos, sem ter o controle. O investimento deve ser avaliado:',
      alt: ['pelo custo, porque não chega a 20%;', 'pela equivalência patrimonial;', 'por consolidação, linha por linha;', 'pelo valor de venda dos bens da investida;', 'pelo valor nominal das ações.'], gab: 1, com: 'A influência foi <b>demonstrada</b>.', ex: ['Os 20% são só presunção.', '', 'Não há controle.', 'Não é o método da lei.', 'Não é o método da lei.'] },
    { id: 'jq-fgv07', b: 'FGV', tipo: 'ME', s: 'met', d: 3, k: 'jq-c13', pg: 'cccc-', q: 'Uma empresa tem 3% das ações de um banco, sem influência sobre ele. O banco declarou dividendos de lucros do ano. Na empresa, a sua parte nesses dividendos deve ser registrada como:',
      alt: ['ajuste no patrimônio líquido;', 'redução do investimento;', 'reserva de capital;', 'passivo com o banco;', 'receita no resultado.'], gab: 4, com: 'Sem equivalência, o lucro ainda <b>não</b> tinha sido reconhecido.', ex: ['Passa pelo resultado.', 'Isso vale na equivalência.', 'Não veio de sócios.', 'A empresa tem um direito, e não uma dívida.', ''] },
    { id: 'jq-fcc01', b: 'FCC', tipo: 'ME', s: 'inf', d: 2, k: 'jq-c3', l: ['q243'], pg: 'ccc-c', q: 'A influência significativa é presumida quando a investidora, sem controlar a investida, tem',
      alt: ['5% ou mais dos votos.', '10% ou mais dos votos.', '15% ou mais dos votos.', '20% ou mais dos votos.', '50% ou mais dos votos.'], gab: 3, com: 'A lei fala em <b>votos</b>, e não em capital total.', ex: ['O percentual é maior.', 'O percentual é maior.', 'O percentual é maior.', '', 'Nesse ponto, já se fala em controle.'] },
    { id: 'jq-fcc02', b: 'FCC', tipo: 'ME', s: 'inf', d: 2, k: 'jq-c2', l: ['q243'], pg: 'cc-cc', q: 'Pela Lei 6.404, é característica da sociedade controlada que a controladora possa, de modo permanente,',
      alt: ['vender produtos a ela.', 'receber dividendos todos os anos.', 'eleger a maioria dos administradores.', 'usar a mesma marca.', 'indicar um só conselheiro.'], gab: 2, com: 'É quem tem a <b>palavra final</b>.', ex: ['Isso não dá poder de decisão.', 'Qualquer acionista pode receber.', '', 'A marca não define o controle.', 'Pode indicar influência, e não controle.'] },
    { id: 'jq-fcc03', b: 'FCC', tipo: 'ME', s: 'met', d: 2, k: 'jq-c14', l: ['q248'], pg: '-cccc', q: 'No balanço da investidora, os investimentos em coligadas são avaliados',
      alt: ['pelo método da equivalência patrimonial.', 'pelo preço de reposição.', 'pelo valor do capital social da investida.', 'pelo valor de liquidação da investida.', 'pelo custo histórico, sem mudanças.'], gab: 0, com: 'O valor segue o <b>patrimônio líquido</b> da investida.', ex: ['', 'Não é o método da lei.', 'O capital é só uma parte do patrimônio líquido.', 'Não é o método da lei.', 'Vale para outros casos.'] },
    { id: 'jq-fcc04', b: 'FCC', tipo: 'ME', s: 'mep', d: 2, k: 'jq-c5', pg: 'ccc-c', q: 'Se a investida tem prejuízo, a investidora que usa a equivalência patrimonial deve',
      alt: ['registrar um passivo com a investida.', 'aumentar o investimento e reconhecer um ganho.', 'manter o investimento até a venda das ações.', 'reduzir o investimento e reconhecer a perda no resultado.', 'registrar apenas uma nota explicativa.'], gab: 3, com: 'O investimento <b>acompanha</b> o patrimônio da investida.', ex: ['A perda reduz o ativo.', 'É o efeito do lucro.', 'A equivalência não espera a venda.', '', 'Há registro contábil.'] },
    { id: 'jq-fcc05', b: 'FCC', tipo: 'ME', s: 'agi', d: 3, k: 'jq-c9', pg: 'c-ccc', q: 'Quando o preço pago pela participação é menor que a parte da investidora no valor justo dos ativos líquidos, há',
      alt: ['ágio por rentabilidade futura.', 'compra vantajosa, com ganho no resultado.', 'mais-valia, registrada no passivo.', 'reserva de capital.', 'perda por redução ao valor recuperável.'], gab: 1, com: 'A empresa pagou <b>menos</b> do que recebeu.', ex: ['Surge quando se paga mais.', '', 'A mais-valia é parte do ativo.', 'Ela vem de sócios.', 'Não há perda.'] },
    { id: 'jq-fcc06', b: 'FCC', tipo: 'ME', s: 'agi', d: 3, k: 'jq-c7', pg: 'c-ccc', q: 'Na compra de 30% de uma empresa, o terreno dela valia R$ 50.000 a mais que o valor contábil. Sem outras diferenças, a mais-valia registrada pela investidora é de',
      alt: ['R$ 10.000.', 'R$ 15.000.', 'R$ 35.000.', 'R$ 50.000.', 'R$ 65.000.'], gab: 1, com: '<b>30%</b> de 50.000.', ex: ['Usa 20%.', '', 'Usa os 70% dos outros sócios.', 'Usa a diferença inteira.', 'Soma a parte dela à diferença inteira.'] },
    { id: 'jq-fcc07', b: 'FCC', tipo: 'ME', s: 'met', d: 3, k: 'jq-c14', l: ['q248'], pg: 'cccc-', q: 'Segundo a Lei 6.404, também se avaliam pela equivalência patrimonial os investimentos em sociedades',
      alt: ['com ações na bolsa.', 'com sede no exterior.', 'compradas para vender logo.', 'em que não há influência nem grupo.', 'do mesmo grupo ou sob controle comum.'], gab: 4, com: 'A lei vai <b>além</b> de coligadas e controladas.', ex: ['A bolsa não define o método.', 'A sede não define o método.', 'São instrumentos financeiros.', 'Ficam fora do método.', ''] },
    { id: 'jq-fcc08', b: 'FCC', tipo: 'ME', s: 'cui', d: 1, k: 'jq-c10', l: ['q248'], pg: 'cc-cc', q: 'Na equivalência patrimonial, resultado não realizado é o lucro',
      alt: ['distribuído aos sócios no ano.', 'já recebido em dinheiro de um cliente de fora.', 'de negócio entre as empresas cuja mercadoria ainda está em estoque.', 'pago ao governo como imposto.', 'usado para aumentar o capital.'], gab: 2, com: 'Falta a venda para <b>fora</b>.', ex: ['Trata de dividendo.', 'Está realizado.', '', 'Imposto não é lucro.', 'Trata do destino do lucro.'] }
  ]
});
})();
