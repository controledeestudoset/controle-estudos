/* Central de Estudos — Direito Administrativo › Serviços públicos e PPP. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm', L = 'https://www.planalto.gov.br/ccivil_03/leis/l8987compilada.htm', V = 'https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/lei/l11079.htm';
centralAdd({
  id: 'adm-servicos', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, art. 175; Lei 8.987/1995; e Lei 11.079/2004, conferidas no Planalto; classificações e entendimento do STJ sobre corte em resumo nosso, conferidos em material de estudo; casos e questões próprios',
  resumo: [
    { t: '🚰 O que é serviço público', ini: 'água, luz e ônibus são serviços que o Estado deve garantir. Mas uma empresa pode prestá-los no lugar dele.', h: `
      <p><b>Quem presta?</b> O poder público, <b>diretamente</b>, ou uma empresa, por <b>concessão ou permissão</b>, <b>sempre com licitação</b>.</p>
      <p><b>O que passa para a empresa</b> é só a <b>execução</b>. O <b>titular</b> do serviço continua sendo o Estado.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Geral <i>(uti universi)</i></th><th>Individual <i>(uti singuli)</i></th></tr></thead><tbody>
      <tr><td><b>Usuário</b></td><td><b>Não</b> dá para medir</td><td>Dá para <b>medir</b></td></tr>
      <tr><td><b>Exemplo</b></td><td>Iluminação de rua</td><td>Energia em casa</td></tr>
      <tr><td><b>Pago com</b></td><td><b>Impostos</b></td><td><b>Taxa ou tarifa</b></td></tr></tbody></table></div>
      <p><b>Taxa × tarifa:</b> a taxa é tributo e é obrigatória. A tarifa é o <b>preço</b> cobrado pela concessionária.</p>
      <p><b>Iluminação pública:</b> não pode ter <b>taxa</b>, mas o município pode cobrar uma <b>contribuição</b> própria.</p>` },
    { t: '✅ Serviço adequado e corte', ini: 'a empresa não pode prestar o serviço de qualquer jeito. A lei diz o que é um serviço adequado.', h: `
      <p><b>Serviço adequado tem:</b> regularidade, <b>continuidade</b>, eficiência, segurança, <b>atualidade</b>, generalidade, cortesia e <b>modicidade</b> das tarifas (preço acessível).</p>
      <p><b>Atualidade</b> é usar técnica moderna, conservar e <b>melhorar</b> o serviço.</p>
      <p><b>Pode interromper o serviço?</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Motivo</th><th>Precisa avisar?</th></tr></thead><tbody>
      <tr><td><b>Emergência</b></td><td><b>Não</b></td></tr>
      <tr><td><b>Técnico</b> ou de segurança</td><td><b>Sim</b></td></tr>
      <tr><td><b>Falta de pagamento</b></td><td><b>Sim</b></td></tr></tbody></table></div>
      <p><b>Por falta de pagamento,</b> o corte <b>não pode começar</b> na sexta, no sábado, no domingo, em feriado ou na <b>véspera</b> de feriado.</p>
      <p><b>STJ:</b> o corte de energia não vale quando puser em risco a <b>saúde</b> do usuário.</p>` },
    { t: '🤝 Concessão × permissão', ini: 'as duas passam o serviço para um particular. Elas mudam no contratado, no prazo e na firmeza do contrato.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Concessão</th><th>Permissão</th></tr></thead><tbody>
      <tr><td><b>Quem</b></td><td><b>Empresa</b> ou consórcio</td><td>Empresa ou <b>pessoa física</b></td></tr>
      <tr><td><b>Licitação</b></td><td><b>Concor&shy;rência</b> ou diálogo competitivo</td><td>A lei não fixa a modalidade</td></tr>
      <tr><td><b>Vínculo</b></td><td>Prazo <b>certo</b></td><td><b>Precário</b></td></tr></tbody></table></div>
      <p><b>Precário</b> quer dizer que o poder público pode <b>revogar</b> sozinho.</p>
      <p><b>As duas:</b></p>
      <ul><li>têm <b>contrato</b> (na permissão, de <b>adesão</b>);</li><li>são por <b>conta e risco</b> de quem presta;</li><li>são <b>fiscalizadas</b> pelo poder concedente.</li></ul>` },
    { t: '🏁 Fim da concessão', ini: 'a concessão pode acabar no prazo ou antes dele. Cada motivo tem um nome.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Nome</th><th>Motivo</th><th>Como</th></tr></thead><tbody>
      <tr><td><b>Termo</b></td><td>Fim do <b>prazo</b></td><td>Natural</td></tr>
      <tr><td><b>Encam&shy;pação</b></td><td><b>Interesse público</b></td><td><b>Lei</b> + indenização <b>antes</b></td></tr>
      <tr><td><b>Cadu&shy;cidade</b></td><td>Culpa da <b>empresa</b></td><td><b>Processo</b> + decreto</td></tr>
      <tr><td><b>Rescisão</b></td><td>Culpa do <b>governo</b></td><td>Ação <b>judicial</b> da empresa</td></tr>
      <tr><td><b>Anulação</b></td><td><b>Ilegalidade</b></td><td>Desfaz o contrato</td></tr></tbody></table></div>
      <p>Também acaba com a <b>falência</b> da empresa.</p>
      <p><b>Reversão:</b> os bens ligados ao serviço <b>voltam</b> para o poder público, como previsto no contrato.</p>
      <p><b>Na caducidade,</b> a empresa é avisada antes e tem prazo para corrigir. A indenização <b>não precisa ser prévia</b>.</p>` },
    { t: '🛣️ Parceria público-privada (PPP)', ini: 'às vezes a tarifa não basta para pagar a obra ou o serviço. Na PPP, o governo também paga.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Concessão</th><th>Quem paga</th></tr></thead><tbody>
      <tr><td><b>Comum</b> (não é PPP)</td><td>Só o <b>usuário</b></td></tr>
      <tr><td><b>Patrocinada</b> (PPP)</td><td>Usuário <b>+ governo</b></td></tr>
      <tr><td><b>Adminis&shy;trativa</b> (PPP)</td><td>Só o <b>governo</b>, que é o usuário</td></tr></tbody></table></div>
      <p><b>Novo (EC 143/2026):</b> o que o governo deve nos contratos de concessão e de PPP é pago no prazo do <b>contrato</b>, <b>sem precatório</b>.</p>
      <p><b>Limites da PPP:</b></p>
      <ul><li><b>valor:</b> no mínimo <b>R$ 10 milhões</b>;</li><li><b>prazo:</b> de <b>5 a 35 anos</b>, já com a prorrogação;</li><li><b>objeto:</b> não pode ser <b>só</b> mão de obra, <b>só</b> equipamento ou <b>só</b> obra.</li></ul>
      <p><b>Outras regras:</b></p>
      <ul><li>os <b>riscos são divididos</b> entre os dois;</li><li>o governo só paga <b>depois</b> que o serviço estiver disponível;</li><li>antes do contrato, cria-se uma <b>empresa só para a parceria</b> (sociedade de propósito específico);</li><li>nela, o governo <b>não pode</b> ter a maioria do capital votante.</li></ul>` }
  ],
  bizus: ['A empresa executa; o Estado continua dono do serviço.', 'Dívida não corta na sexta nem na véspera de feriado.', 'Permissão: pessoa física pode; vínculo precário.', 'Encampou, tem lei e paga antes. Caducou, a culpa é dela.', 'Patrocinada: usuário e governo. Administrativa: só governo.'],
  jogos: [
    { id: 'za-j1', tipo: 'liga', t: 'Geral ou individual?', op: ['Geral', 'Individual'], itens: [
      { q: 'Telefone', r: 1, e: 'Dá para medir o uso.' }, { q: 'Policiamento das ruas', r: 0, e: 'Atende a todos, sem medida.' }] },
    { id: 'za-j2', tipo: 'liga', t: 'O corte por dívida pode começar?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Na terça-feira comum, com aviso', r: 0, e: 'É dia útil e houve aviso.' }, { q: 'Na sexta-feira', r: 1, e: 'A lei proíbe.' }] },
    { id: 'za-j3', tipo: 'liga', t: 'Concessão ou permissão?', op: ['Concessão', 'Permissão'], itens: [
      { q: 'Aceita pessoa física', r: 1, e: 'A concessão exige empresa ou consórcio.' }, { q: 'Exige concorrência ou diálogo competitivo', r: 0, e: 'Está na definição da lei.' }] },
    { id: 'za-j4', tipo: 'liga', t: 'Qual o nome?', op: ['Encampação', 'Caducidade', 'Rescisão'], itens: [
      { q: 'O governo não cumpre, e a empresa vai à Justiça', r: 2, e: 'A iniciativa é da empresa.' }, { q: 'A empresa presta mal o serviço', r: 1, e: 'A culpa é dela.' }, { q: 'O governo retoma por interesse público', r: 0, e: 'Exige lei e indenização prévia.' }] },
    { id: 'za-j5', tipo: 'liga', t: 'Qual concessão?', op: ['Comum', 'Patrocinada', 'Administrativa'], itens: [
      { q: 'Pedágio + dinheiro do governo', r: 1, e: 'Os dois pagam.' }, { q: 'Presídio pago só pelo governo', r: 2, e: 'A Administração é a usuária.' }, { q: 'Só pedágio', r: 0, e: 'Não é PPP.' }] }
  ],
  fonte: {
    c175: { r: 'CF, art. 175, caput', u: C, t: 'Artigo 175. Incumbe ao Poder Público, na forma da lei, diretamente ou sob regime de concessão ou permissão, <b>sempre através de licitação</b>, a prestação de serviços públicos.' },
    l2: { r: 'Lei 8.987/1995, art. 2º, II e IV', u: L, t: 'II - <b>concessão</b> de serviço público: a delegação de sua prestação, feita pelo poder concedente, mediante licitação, na modalidade <b>concorrência ou diálogo competitivo</b>, a <b>pessoa jurídica ou consórcio de empresas</b> que demonstre capacidade para seu desempenho, por sua conta e risco e por <b>prazo determinado</b>; […] IV - <b>permissão</b> de serviço público: a delegação, <b>a título precário</b>, mediante licitação, da prestação de serviços públicos, feita pelo poder concedente à <b>pessoa física ou jurídica</b> que demonstre capacidade para seu desempenho, por sua conta e risco.' },
    l6: { r: 'Lei 8.987/1995, art. 6º, §§ 1º a 4º', u: L, t: '§ 1º Serviço adequado é o que satisfaz as condições de regularidade, <b>continuidade</b>, eficiência, segurança, atualidade, generalidade, cortesia na sua prestação e <b>modicidade das tarifas</b>. […] § 3º Não se caracteriza como descontinuidade do serviço a sua interrupção em situação de <b>emergência</b> ou após <b>prévio aviso</b>, quando: I - motivada por razões de ordem técnica ou de segurança das instalações; e, II - por <b>inadimplemento</b> do usuário, considerado o interesse da coletividade. § 4º A interrupção do serviço na hipótese prevista no inciso II do § 3º deste artigo <b>não poderá iniciar-se</b> na sexta-feira, no sábado ou no domingo, nem em feriado ou no dia anterior a feriado.' },
    l37: { r: 'Lei 8.987/1995, arts. 37, 38, §§ 2º e 4º, e 39', u: L, t: 'Artigo 37. Considera-se <b>encampação</b> a retomada do serviço pelo poder concedente durante o prazo da concessão, por motivo de <b>interesse público</b>, mediante <b>lei autorizativa específica</b> e após <b>prévio pagamento da indenização</b> […]. § 2º A declaração da <b>caducidade</b> da concessão deverá ser precedida da verificação da inadimplência da concessionária em <b>processo administrativo</b>, assegurado o direito de ampla defesa. […] § 4º […] a caducidade será declarada por <b>decreto</b> do poder concedente, independentemente de indenização prévia […]. Artigo 39. O contrato de concessão poderá ser <b>rescindido por iniciativa da concessionária</b>, no caso de descumprimento das normas contratuais pelo poder concedente, mediante <b>ação judicial</b> especialmente intentada para esse fim.' },
    l35: { r: 'Lei 8.987/1995, art. 35, § 1º', u: L, t: '§ 1º Extinta a concessão, <b>retornam ao poder concedente</b> todos os bens reversíveis, direitos e privilégios transferidos ao concessionário conforme previsto no edital e estabelecido no contrato.' },
    v2: { r: 'Lei 11.079/2004, art. 2º, §§ 1º, 2º e 4º', u: V, t: '§ 1º Concessão <b>patrocinada</b> é a concessão de serviços públicos ou de obras públicas […], quando envolver, <b>adicionalmente à tarifa</b> cobrada dos usuários contraprestação pecuniária do parceiro público ao parceiro privado. § 2º Concessão <b>administrativa</b> é o contrato de prestação de serviços de que a <b>Administração Pública seja a usuária</b> direta ou indireta […]. § 4º É vedada a celebração de contrato de parceria público-privada: I - cujo valor do contrato seja inferior a <b>R$ 10.000.000,00</b> (dez milhões de reais); II – cujo período de prestação do serviço seja inferior a <b>5 (cinco) anos</b>; ou III – que tenha como <b>objeto único</b> o fornecimento de mão-de-obra, o fornecimento e instalação de equipamentos ou a execução de obra pública.' },
    v5: { r: 'Lei 11.079/2004, arts. 5º, I e III, 7º e 9º, caput e § 4º', u: V, t: 'I – o prazo de vigência do contrato […] não inferior a 5 (cinco), nem superior a <b>35 (trinta e cinco) anos</b>, incluindo eventual prorrogação; […] III – a <b>repartição de riscos</b> entre as partes […]. Artigo 7º A contraprestação da Administração Pública será obrigatoriamente <b>precedida da disponibilização do serviço</b> […]. Artigo 9º Antes da celebração do contrato, deverá ser constituída <b>sociedade de propósito específico</b> […]. § 4º Fica <b>vedado</b> à Administração Pública ser titular da <b>maioria do capital votante</b> das sociedades de que trata este Capítulo.' }
  },
  lei: [['c175'], ['l6'], ['l2'], ['l37', 'l35'], ['v2', 'v5']],
  subs: [['con', 'O que é serviço público'], ['ade', 'Serviço adequado e corte'], ['cpe', 'Concessão e permissão'], ['fim', 'Fim da concessão'], ['ppp', 'Parceria público-privada']],
  tec: [],
  cards: [
    { id: 'za-c1', f: 'O que passa para a concessionária?', v: 'Só a <b>execução</b><br>O titular continua o Estado' },
    { id: 'za-c2', f: 'Serviço geral × individual?', v: '• Geral: não se mede, <b>impostos</b><br>• Individual: se mede, <b>taxa ou tarifa</b>' },
    { id: 'za-c3', f: 'O que é modicidade das tarifas?', v: 'Preço <b>acessível</b>' },
    { id: 'za-c4', f: 'O que é atualidade do serviço?', v: 'Técnica <b>moderna</b>, conservação e melhoria' },
    { id: 'za-c5', f: 'Corte por dívida: quando não pode começar?', v: 'Sexta, fim de semana, feriado e <b>véspera</b>' },
    { id: 'za-c6', f: 'Interrupção sem aviso: quando?', v: 'Só na <b>emergência</b>' },
    { id: 'za-c7', f: 'Concessão × permissão?', v: '• Concessão: <b>empresa</b>, prazo certo<br>• Permissão: aceita <b>pessoa física</b>, precária' },
    { id: 'za-c8', f: 'Licitação da concessão: qual modalidade?', v: '<b>Concorrência</b> ou <b>diálogo competitivo</b>' },
    { id: 'za-c9', f: 'O que é encampação?', v: 'Retomada por <b>interesse público</b><br>Exige <b>lei</b> e indenização <b>prévia</b>' },
    { id: 'za-c10', f: 'O que é caducidade?', v: 'Fim por culpa da <b>empresa</b><br>Processo + <b>decreto</b>' },
    { id: 'za-c11', f: 'Rescisão da concessão: quem pede?', v: 'A <b>empresa</b>, na <b>Justiça</b>' },
    { id: 'za-c12', f: 'O que é reversão dos bens?', v: 'Os bens do serviço <b>voltam</b> ao poder público' },
    { id: 'za-c13', f: 'PPP patrocinada × administrativa?', v: '• Patrocinada: usuário <b>+ governo</b><br>• Administrativa: só o <b>governo</b>' },
    { id: 'za-c14', f: 'PPP: valor e prazo?', v: '• Mínimo de <b>R$ 10 milhões</b><br>• De <b>5 a 35 anos</b>' },
    { id: 'za-c15', f: 'PPP: o governo pode mandar na sociedade criada?', v: '<b>Não</b><br>Não pode ter a maioria dos votos' }
  ],
  questoes: [
    { id: 'za-ce01', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'za-c1', pg: 'x', q: 'Na concessão, o poder público transfere à empresa a titularidade e a execução do serviço.', gab: 'E', x: ['a titularidade e a execução', 'apenas a execução'], com: '<b>O correto seria:</b> o Estado continua sendo o <b>titular</b>.' },
    { id: 'za-ce02', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 2, k: 'za-c2', q: 'A iluminação das ruas é serviço geral, pois não permite medir quanto cada pessoa usa.', gab: 'C', com: 'Por isso, não pode ser cobrada por <b>taxa</b>.' },
    { id: 'za-ce03', b: 'Cebraspe', tipo: 'CE', s: 'ade', d: 3, k: 'za-c5', l: ['l6'], q: 'A interrupção do serviço por falta de pagamento não pode começar no dia anterior a feriado.', gab: 'C', com: 'Também não pode começar na <b>sexta-feira</b> nem no fim de semana.' },
    { id: 'za-ce04', b: 'Cebraspe', tipo: 'CE', s: 'ade', d: 3, k: 'za-c6', l: ['l6'], pg: 'r', q: 'Em situação de emergência, a interrupção do serviço depende de prévio aviso ao usuário.', gab: 'E', x: ['depende', 'não depende'], com: '<b>O correto seria:</b> o aviso é exigido no corte por <b>motivo técnico</b> ou por falta de pagamento.' },
    { id: 'za-ce05', b: 'Cebraspe', tipo: 'CE', s: 'cpe', d: 3, k: 'za-c7', l: ['l2'], q: 'A permissão de serviço público pode ser dada a pessoa física, a título precário e mediante licitação.', gab: 'C', com: 'Já a concessão é só para <b>empresa ou consórcio</b>.' },
    { id: 'za-ce06', b: 'Cebraspe', tipo: 'CE', s: 'cpe', d: 2, k: 'za-c8', l: ['l2'], pg: 't', q: 'A concessão de serviço público deve ser licitada na modalidade pregão ou diálogo competitivo.', gab: 'E', x: ['pregão', 'concorrência'], com: '<b>O correto seria:</b> o pregão serve para bens e serviços <b>comuns</b>.' },
    { id: 'za-ce07', b: 'Cebraspe', tipo: 'CE', s: 'fim', d: 3, k: 'za-c10', l: ['l37'], pg: 'c', q: 'A retomada do serviço por descumprimento do contrato pela concessionária é chamada de encampação.', gab: 'E', x: ['encampação', 'caducidade'], com: '<b>O correto seria:</b> a encampação ocorre por <b>interesse público</b>, sem culpa da empresa.' },
    { id: 'za-ce08', b: 'Cebraspe', tipo: 'CE', s: 'ppp', d: 3, k: 'za-c13', l: ['v2'], q: 'Na concessão patrocinada, a tarifa paga pelos usuários é somada a um pagamento da Administração.', gab: 'C', com: 'Se só o usuário paga, a concessão é <b>comum</b>.' },
    { id: 'za-ce09', b: 'Cebraspe', tipo: 'CE', s: 'ppp', d: 3, k: 'za-c14', l: ['v5'], pg: 'k', q: 'O contrato de parceria público-privada pode ter prazo de até 50 anos, incluída a prorrogação.', gab: 'E', x: ['50 anos', '35 anos'], com: '<b>O correto seria:</b> o mínimo é de <b>5 anos</b>.' },
    { id: 'za-fgv01', b: 'FGV', tipo: 'ME', s: 'fim', d: 3, k: 'za-c9', l: ['l37'], pg: 'c-ccc', q: 'Uma prefeitura quer retomar o serviço de ônibus antes do fim do contrato, por interesse público. A empresa cumpriu todas as suas obrigações. Para isso, são necessários:',
      alt: ['processo administrativo e decreto;', 'lei autorizativa específica e indenização prévia;', 'só um decreto do prefeito;', 'ação judicial e nova licitação;', 'acordo com os usuários e aviso prévio.'], gab: 1, com: 'É a <b>encampação</b>.', ex: ['Isso se aplica à culpa da empresa.', '', 'Faltam a lei e a indenização.', 'A ação judicial é o caminho da empresa.', 'A lei não prevê isso.'] },
    { id: 'za-fgv02', b: 'FGV', tipo: 'ME', s: 'fim', d: 3, k: 'za-c11', l: ['l37'], pg: 'cccc-', q: 'O poder concedente deixou de cumprir as normas do contrato, e a concessionária quer encerrar a concessão. Ela deve:',
      alt: ['declarar a caducidade;', 'editar um decreto;', 'abandonar o serviço de imediato;', 'pedir a encampação ao Legislativo;', 'propor ação judicial própria para isso.'], gab: 4, com: 'É a <b>rescisão</b> por iniciativa da empresa.', ex: ['Só o poder concedente a declara.', 'Só o Executivo edita decreto.', 'Ela não pode parar por conta própria.', 'A encampação parte do poder concedente.', ''] },
    { id: 'za-fgv03', b: 'FGV', tipo: 'ME', s: 'ppp', d: 3, k: 'za-c14', l: ['v2'], pg: 'cc-cc', q: 'Um estado quer fazer uma PPP no valor de 80 milhões de reais, por 20 anos, só para construir uma ponte, sem outro serviço. O contrato é:',
      alt: ['permitido, pelo valor;', 'permitido, pelo prazo;', 'proibido, por ter como único objeto a obra;', 'proibido, pois passa de dez milhões;', 'proibido, pois passa de cinco anos.'], gab: 2, com: 'O problema é o <b>objeto único</b>.', ex: ['O valor atende, mas o objeto não.', 'O prazo atende, mas o objeto não.', '', 'Dez milhões é o mínimo.', 'Cinco anos é o mínimo.'] },
    { id: 'za-fgv04', b: 'FGV', tipo: 'ME', s: 'ppp', d: 3, k: 'za-c13', l: ['v2'], pg: '-cccc', q: 'Uma empresa vai construir e administrar um centro de dados usado só por órgãos do governo. Toda a remuneração virá do poder público, por 15 anos. Esse contrato é uma concessão:',
      alt: ['administrativa;', 'patrocinada;', 'comum;', 'de uso de bem público;', 'precária.'], gab: 0, com: 'A <b>Administração</b> é a usuária do serviço.', ex: ['', 'Nela, o usuário também paga tarifa.', 'Nela, só o usuário paga.', 'O objeto é a prestação de serviço.', 'A precariedade é própria da permissão.'] },
    { id: 'za-fgv05', b: 'FGV', tipo: 'ME', s: 'ade', d: 3, k: 'za-c5', l: ['l6'], pg: 'ccc-c', q: 'Uma família deixou de pagar a água e recebeu aviso prévio de corte. A empresa interrompeu o serviço em uma sexta-feira comum. O corte foi:',
      alt: ['regular, pois houve aviso;', 'regular, pois sexta-feira é dia útil;', 'irregular, pois água nunca pode ser cortada;', 'irregular, por causa do dia em que começou;', 'irregular, por falta de ordem judicial.'], gab: 3, com: 'A lei protege quem não teria <b>como resolver</b> no fim de semana.', ex: ['O aviso não basta: o dia é proibido.', 'A lei proíbe esse dia.', 'O corte é possível, com regras.', '', 'A lei não exige ordem judicial.'] },
    { id: 'za-fgv06', b: 'FGV', tipo: 'ME', s: 'fim', d: 3, k: 'za-c12', l: ['l35'], pg: 'c-ccc', q: 'O prazo de uma concessão de rodovia acabou. As praças de pedágio, previstas no contrato como bens reversíveis:',
      alt: ['ficam com a empresa para sempre;', 'voltam ao poder concedente;', 'são vendidas em leilão pela empresa;', 'devem ser demolidas;', 'passam aos usuários.'], gab: 1, com: 'Isso garante a <b>continuidade</b> do serviço.', ex: ['Elas são reversíveis.', '', 'Ela não pode vender esses bens.', 'O serviço continua.', 'Os usuários não recebem os bens.'] },
    { id: 'za-fgv07', b: 'FGV', tipo: 'ME', s: 'cpe', d: 3, k: 'za-c7', pg: 'cccc-', q: 'Um município pretende delegar o transporte em vans a motoristas autônomos, com vínculo precário. O instrumento adequado, depois de licitação, é a:',
      alt: ['concessão comum;', 'parceria com OSCIP;', 'concessão patrocinada;', 'encampação;', 'permissão de serviço público.'], gab: 4, com: 'Os motoristas são <b>pessoas físicas</b>.', ex: ['Ela não aceita pessoa física.', 'Ela é para entidade sem fins lucrativos.', 'Ela não aceita pessoa física.', 'Ela é a retomada do serviço.', ''] },
    { id: 'za-fcc01', b: 'FCC', tipo: 'ME', s: 'ade', d: 2, k: 'za-c3', l: ['l6'], pg: 'cc-cc', q: 'A exigência de que o preço cobrado do usuário seja acessível corresponde ao princípio da',
      alt: ['atualidade.', 'generalidade.', 'modicidade.', 'cortesia.', 'regularidade.'], gab: 2, com: 'A tarifa deve ser <b>razoável</b>.', ex: ['Ela trata da técnica moderna.', 'Ela trata de atender a todos.', '', 'Ela trata do bom atendimento.', 'Ela trata da prestação constante.'] },
    { id: 'za-fcc02', b: 'FCC', tipo: 'ME', s: 'con', d: 1, k: 'za-c2', pg: '-cccc', q: 'É exemplo de serviço público individual, pago conforme o uso,',
      alt: ['o fornecimento de energia elétrica às casas.', 'o policiamento das ruas.', 'a defesa nacional.', 'a iluminação pública.', 'a limpeza das praças.'], gab: 0, com: 'O medidor mostra o <b>consumo</b> de cada casa.', ex: ['', 'Ele atende a todos, sem medida.', 'Ela atende a todos, sem medida.', 'Ela atende a todos, sem medida.', 'Ela atende a todos, sem medida.'] },
    { id: 'za-fcc03', b: 'FCC', tipo: 'ME', s: 'cpe', d: 2, k: 'za-c8', l: ['l2'], pg: 'ccc-c', q: 'São modalidades de licitação previstas para a concessão de serviço público',
      alt: ['pregão e leilão.', 'concurso e pregão.', 'leilão e concurso.', 'concorrência e diálogo competitivo.', 'convite e tomada de preços.'], gab: 3, com: 'O diálogo competitivo foi incluído pela <b>Lei 14.133/2021</b>.', ex: ['A lei não as prevê para a concessão.', 'A lei não as prevê para a concessão.', 'A lei não as prevê para a concessão.', '', 'Essas modalidades deixaram de existir.'] },
    { id: 'za-fcc04', b: 'FCC', tipo: 'ME', s: 'fim', d: 2, k: 'za-c10', l: ['l37'], pg: 'c-ccc', q: 'A declaração de caducidade da concessão deve ser precedida de',
      alt: ['lei específica.', 'processo administrativo com ampla defesa.', 'indenização paga antes.', 'decisão do Congresso Nacional.', 'consulta aos usuários.'], gab: 1, com: 'A empresa precisa de chance de <b>defesa</b>.', ex: ['Ela é exigida na encampação.', '', 'Na caducidade, ela não precisa ser prévia.', 'A lei não exige isso.', 'A lei não exige isso.'] },
    { id: 'za-fcc05', b: 'FCC', tipo: 'ME', s: 'ppp', d: 3, k: 'za-c15', l: ['v5'], pg: 'cccc-', q: 'Na sociedade de propósito específico criada para a PPP, a Administração Pública',
      alt: ['deve ter todo o capital.', 'deve ter a maioria do capital votante.', 'escolhe sozinha os diretores.', 'não pode ter nenhuma ação.', 'não pode ter a maioria do capital votante.'], gab: 4, com: 'A gestão fica com o <b>parceiro privado</b>.', ex: ['A lei proíbe a maioria.', 'A lei proíbe.', 'A lei não prevê isso.', 'A proibição é só da maioria votante.', ''] },
    { id: 'za-fcc06', b: 'FCC', tipo: 'ME', s: 'ade', d: 3, k: 'za-c4', l: ['l6'], pg: 'cc-cc', q: 'O dever da concessionária de usar técnicas modernas e de melhorar o serviço corresponde à',
      alt: ['modicidade.', 'continuidade.', 'atualidade.', 'cortesia.', 'generalidade.'], gab: 2, com: 'Está na definição de <b>serviço adequado</b>.', ex: ['Ela trata do preço.', 'Ela trata de não parar.', '', 'Ela trata do atendimento.', 'Ela trata de atender a todos.'] },
    { id: 'za-fcc07', b: 'FCC', tipo: 'ME', s: 'ppp', d: 2, k: 'za-c14', l: ['v2'], pg: 'cc-cc', q: 'O valor mínimo de um contrato de PPP é de',
      alt: ['1 milhão de reais.', '5 milhões de reais.', '10 milhões de reais.', '20 milhões de reais.', '50 milhões de reais.'], gab: 2, com: 'Antes de 2017, o mínimo era <b>maior</b>.', ex: ['O mínimo é maior.', 'O mínimo é maior.', '', 'Era o valor antigo da lei.', 'O mínimo é menor.'] },
    { id: 'za-fcc08', b: 'FCC', tipo: 'ME', s: 'con', d: 2, k: 'za-c1', l: ['c175'], pg: '-cccc', q: 'Segundo a Constituição, a concessão e a permissão de serviços públicos dependem sempre de',
      alt: ['licitação.', 'autorização do Judiciário.', 'plebiscito.', 'emenda à Constituição.', 'gratuidade do serviço.'], gab: 0, com: 'A regra vale para as <b>duas</b>.', ex: ['', 'Ela não é exigida.', 'Ele não é exigido.', 'Ela não é exigida.', 'O serviço pode ser pago por tarifa.'] }
  ]
});
})();
