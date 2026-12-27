/* Central de Estudos — Direito Administrativo › Responsabilidade civil do Estado. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm', N = 'https://www.planalto.gov.br/ccivil_03/leis/l9494.htm', D = 'https://www.planalto.gov.br/ccivil_03/decreto/antigos/d20910.htm';
centralAdd({
  id: 'adm-responsabilidade', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, arts. 5º, LXXV, e 37, § 6º; Lei 9.494/1997, art. 1º-C; e Decreto 20.910/1932, art. 1º, conferidos no Planalto; teorias e decisões do STF e do STJ em resumo nosso, conferidas em material de estudo; casos e questões próprios',
  resumo: [
    { t: '📈 Teorias', ini: 'antigamente, o rei não errava e não pagava nada. Hoje, o Estado paga pelo dano que causa.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Teoria</th><th>A vítima prova culpa?</th></tr></thead><tbody>
      <tr><td><b>Irrespon&shy;sabilidade</b></td><td>O Estado <b>não paga</b></td></tr>
      <tr><td><b>Culpa do agente</b></td><td><b>Sim</b>, do agente</td></tr>
      <tr><td><b>Culpa do serviço</b> (anônima)</td><td><b>Sim</b>, falha do serviço</td></tr>
      <tr><td><b>Risco adminis&shy;trativo</b></td><td><b>Não</b>; o Estado pode se defender</td></tr>
      <tr><td><b>Risco integral</b></td><td><b>Não</b>; quase <b>não há defesa</b></td></tr></tbody></table></div>
      <p><b>A regra no Brasil é o risco administrativo.</b></p>
      <p><b>Risco integral</b> é <b>exceção</b>. Exemplos: dano <b>nuclear</b> e dano <b>ambiental</b> (este, segundo o STJ).</p>
      <p><b>Culpa do serviço</b> é quando ele <b>não funciona</b>, funciona <b>mal</b> ou funciona <b>tarde</b>.</p>` },
    { t: '🎯 Responsabilidade objetiva', ini: 'se a viatura bate no seu carro, você não precisa provar que o motorista errou.', h: `
      <p><b>A vítima prova só três coisas:</b> a <b>conduta</b> do agente, o <b>dano</b> e o <b>nexo</b> (a ligação entre os dois).</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Responde assim</th><th>Não responde assim</th></tr></thead><tbody>
      <tr><td>União, estados, DF e municípios</td><td>Estatal que <b>explora ativi&shy;dade econômica</b></td></tr>
      <tr><td>Autarquias e fundações públicas</td><td>—</td></tr>
      <tr><td>Empresa que presta <b>serviço público</b></td><td>—</td></tr></tbody></table></div>
      <p><b>Vale também para quem não usa o serviço.</b> Exemplo: o ciclista atropelado pelo ônibus da concessionária.</p>
      <p><b>Ato lícito também pode gerar indenização:</b> basta que o dano seja <b>anormal</b> e atinja pessoa <b>específica</b>. Exemplo: obra regular que racha a casa vizinha.</p>
      <p><b>"Nessa qualidade":</b> o agente precisa estar atuando <b>como agente público</b>, ou se aproveitando dessa condição.</p>` },
    { t: '🛑 Quando o Estado não paga', ini: 'o Estado pode se defender. Ele precisa mostrar que não foi ele quem causou o dano.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Situação</th><th>Efeito</th></tr></thead><tbody>
      <tr><td>Culpa <b>só da vítima</b></td><td><b>Não</b> paga</td></tr>
      <tr><td>Culpa dos <b>dois</b></td><td>Paga <b>menos</b></td></tr>
      <tr><td>Caso fortuito ou <b>força maior</b></td><td>Em regra, <b>não</b> paga</td></tr>
      <tr><td>Fato <b>só de terceiro</b></td><td>Em regra, <b>não</b> paga</td></tr></tbody></table></div>
      <p><b>Quem prova?</b> O <b>Estado</b>.</p>
      <p><b>Por que essas situações afastam o dever de pagar?</b> Porque rompem o <b>nexo</b>: o dano não veio do Estado.</p>
      <p><b>Não confunda:</b> culpa <b>exclusiva</b> da vítima <b>afasta</b>. Culpa <b>concorrente</b> só <b>diminui</b> o valor.</p>` },
    { t: '😶 Quando o Estado se omite', ini: 'às vezes o dano ocorre porque o Estado deixou de agir. Aí a regra muda.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Omissão</th><th>Exemplo</th><th>Prova de culpa</th></tr></thead><tbody>
      <tr><td><b>Genérica</b></td><td>Enchente por bueiro sem limpeza</td><td><b>Sim</b> (falha do serviço)</td></tr>
      <tr><td><b>Específica</b></td><td>Preso morto na cela</td><td><b>Não</b></td></tr></tbody></table></div>
      <p><b>Omissão específica:</b> o Estado tinha o dever de <b>proteger aquela pessoa</b>. É o caso do <b>preso</b>, do <b>aluno</b> na escola e do <b>paciente</b> no hospital público.</p>
      <p><b>Preso:</b> o Estado pode não pagar se provar que era <b>impossível evitar</b> a morte.</p>
      <p><b>Preso foragido que comete crime:</b> segundo o STF, o Estado só responde se houver <b>ligação direta</b> entre a <b>fuga</b> e o <b>crime</b>.</p>` },
    { t: '🔁 Regresso, prazo e casos especiais', ini: 'o Estado paga a vítima e, depois, pode cobrar do servidor que errou.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Vítima × Estado</th><th>Estado × servidor</th></tr></thead><tbody>
      <tr><td><b>Responsa&shy;bilidade</b></td><td><b>Objetiva</b></td><td><b>Subjetiva</b></td></tr>
      <tr><td><b>Prova de culpa</b></td><td><b>Não</b></td><td><b>Sim</b>: dolo ou culpa</td></tr></tbody></table></div>
      <p><b>A vítima pode processar o servidor direto?</b> <b>Não</b>, segundo o STF. A ação é contra o <b>Estado</b> ou a <b>empresa</b> prestadora.</p>
      <p><b>Prazo da vítima:</b> <b>5 anos</b>.</p>
      <p><b>Exceção:</b> não prescreve a ação por <b>tortura</b> no regime militar, segundo o STJ.</p>
      <p><b>Casos especiais:</b></p>
      <ul><li><b>Decisão de juiz:</b> em regra, não gera. Gera no <b>erro judiciário</b> e na prisão <b>além do tempo</b> da sentença.</li><li><b>Lei:</b> em regra, não gera. Gera se for declarada <b>inconstitucional</b> ou se atingir <b>pessoa certa</b> (efeitos concretos).</li><li><b>Cartório:</b> o <b>Estado</b> responde de forma objetiva e cobra do tabelião depois.</li></ul>` }
  ],
  bizus: ['Risco administrativo aceita defesa; integral, não.', 'Conduta, dano e nexo: culpa não entra.', 'Culpa exclusiva afasta; concorrente reduz.', 'Preso e aluno: o Estado cuida e responde.', 'Vítima cobra do Estado; Estado cobra do servidor culpado.'],
  jogos: [
    { id: 'zf-j1', tipo: 'liga', t: 'Risco administrativo ou integral?', op: ['Administrativo', 'Integral'], itens: [
      { q: 'Dano nuclear', r: 1, e: 'É exceção.' }, { q: 'Batida de uma viatura', r: 0, e: 'É a regra.' }] },
    { id: 'zf-j2', tipo: 'liga', t: 'A responsabilidade é objetiva?', op: ['Sim', 'Não'], itens: [
      { q: 'Banco estatal que compete no mercado', r: 1, e: 'Explora atividade econômica.' }, { q: 'Concessionária de energia', r: 0, e: 'Presta serviço público.' }] },
    { id: 'zf-j3', tipo: 'liga', t: 'O Estado paga?', op: ['Paga tudo', 'Paga menos', 'Não paga'], itens: [
      { q: 'A culpa foi só da vítima', r: 2, e: 'Rompe o nexo.' }, { q: 'Os dois tiveram culpa', r: 1, e: 'O valor diminui.' }, { q: 'A culpa foi só do agente', r: 0, e: 'Não há o que descontar.' }] },
    { id: 'zf-j4', tipo: 'liga', t: 'Omissão genérica ou específica?', op: ['Genérica', 'Específica'], itens: [
      { q: 'Aluno ferido dentro da escola', r: 1, e: 'O Estado devia protegê-lo.' }, { q: 'Alagamento por falta de limpeza', r: 0, e: 'É preciso provar a falha.' }] },
    { id: 'zf-j5', tipo: 'liga', t: 'Precisa provar culpa?', op: ['Precisa', 'Não precisa'], itens: [
      { q: 'O Estado cobra do servidor', r: 0, e: 'É a ação de regresso.' }, { q: 'A vítima cobra do Estado por uma ação dele', r: 1, e: 'É objetiva.' }] }
  ],
  fonte: {
    c6: { r: 'CF, art. 37, § 6º', u: C, t: '§ 6º As pessoas jurídicas de <b>direito público</b> e as de direito privado <b>prestadoras de serviços públicos</b> responderão pelos danos que seus agentes, <b>nessa qualidade</b>, causarem a terceiros, assegurado o direito de <b>regresso</b> contra o responsável nos casos de <b>dolo ou culpa</b>.' },
    c75: { r: 'CF, art. 5º, LXXV', u: C, t: 'LXXV - o Estado indenizará o condenado por <b>erro judiciário</b>, assim como o que ficar preso <b>além do tempo fixado na sentença</b>;' },
    n1: { r: 'Lei 9.494/1997, art. 1º-C', u: N, t: 'Artigo 1º-C. Prescreverá em <b>cinco anos</b> o direito de obter indenização dos danos causados por agentes de pessoas jurídicas de direito público e de pessoas jurídicas de direito privado <b>prestadoras de serviços públicos</b>.' },
    d1: { r: 'Decreto 20.910/1932, art. 1º', u: D, t: 'Artigo 1º As dívidas passivas da União, dos Estados e dos Municípios, bem assim todo e qualquer direito ou ação contra a Fazenda federal, estadual ou municipal, seja qual for a sua natureza, prescrevem em <b>cinco anos</b> contados da data do ato ou fato do qual se originarem.' }
  },
  lei: [[], ['c6'], [], [], ['c6', 'c75', 'n1', 'd1']],
  subs: [['teo', 'Teorias'], ['obj', 'Responsabilidade objetiva'], ['exc', 'Quando o Estado não paga'], ['omi', 'Omissão'], ['reg', 'Regresso, prazo e casos especiais']],
  tec: [],
  cards: [
    { id: 'zf-c1', f: 'Qual é a teoria adotada como regra?', v: '<b>Risco administrativo</b><br>O Estado pode se defender' },
    { id: 'zf-c2', f: 'Risco integral: quando?', v: 'Exceção: dano <b>nuclear</b> e <b>ambiental</b>' },
    { id: 'zf-c3', f: 'O que é culpa do serviço?', v: 'O serviço <b>não</b> funciona, funciona <b>mal</b> ou <b>tarde</b>' },
    { id: 'zf-c4', f: 'O que a vítima precisa provar?', v: '<b>Conduta</b>, <b>dano</b> e <b>nexo</b>' },
    { id: 'zf-c5', f: 'Quem não usa o serviço também é protegido?', v: '<b>Sim</b><br>A regra vale para usuário e não usuário' },
    { id: 'zf-c6', f: 'Estatal de atividade econômica: objetiva?', v: '<b>Não</b><br>Só a que presta <b>serviço público</b>' },
    { id: 'zf-c7', f: 'Ato lícito pode gerar indenização?', v: '<b>Sim</b>, se o dano for <b>anormal</b> e específico' },
    { id: 'zf-c8', f: 'Culpa exclusiva × concorrente da vítima?', v: '• Exclusiva: <b>afasta</b><br>• Concorrente: <b>reduz</b>' },
    { id: 'zf-c9', f: 'Omissão genérica × específica?', v: '• Genérica: prova a <b>falha</b><br>• Específica: <b>objetiva</b>' },
    { id: 'zf-c10', f: 'Preso foragido comete crime: o Estado paga?', v: 'Só com <b>ligação direta</b> entre fuga e crime' },
    { id: 'zf-c11', f: 'A vítima pode processar o servidor direto?', v: '<b>Não</b><br>Só o Estado ou a empresa' },
    { id: 'zf-c12', f: 'Regresso contra o servidor: o que prova?', v: '<b>Dolo ou culpa</b>' },
    { id: 'zf-c13', f: 'Prazo para pedir indenização ao Estado?', v: '<b>5 anos</b>' },
    { id: 'zf-c14', f: 'Decisão judicial gera indenização?', v: 'Só no <b>erro judiciário</b> e na prisão <b>além do tempo</b>' },
    { id: 'zf-c15', f: 'Dano causado por cartório: quem responde?', v: 'O <b>Estado</b>, de forma objetiva' }
  ],
  questoes: [
    { id: 'zf-ce01', b: 'Cebraspe', tipo: 'CE', s: 'teo', d: 2, k: 'zf-c1', pg: 'c', q: 'A Constituição adota, como regra, a teoria do risco integral para a responsabilidade do Estado.', gab: 'E', x: ['integral', 'administrativo'], com: '<b>O correto seria:</b> na regra, o Estado pode provar causas que <b>afastam</b> o dever de pagar.' },
    { id: 'zf-ce02', b: 'Cebraspe', tipo: 'CE', s: 'obj', d: 3, k: 'zf-c5', l: ['c6'], pg: 'x', q: 'A responsabilidade objetiva da concessionária de transporte alcança apenas os usuários do serviço.', gab: 'E', x: ['apenas os usuários do serviço', 'os usuários e os não usuários do serviço'], com: '<b>O correto seria:</b> a Constituição fala em <b>terceiros</b>, sem distinguir.' },
    { id: 'zf-ce03', b: 'Cebraspe', tipo: 'CE', s: 'teo', d: 3, k: 'zf-c3', q: 'Na teoria da culpa do serviço, a vítima deve provar que o serviço não funcionou, funcionou mal ou funcionou tarde.', gab: 'C', com: 'Não é preciso apontar <b>qual agente</b> errou.' },
    { id: 'zf-ce04', b: 'Cebraspe', tipo: 'CE', s: 'obj', d: 3, k: 'zf-c7', q: 'O Estado pode ser obrigado a indenizar também por dano causado por ato lícito.', gab: 'C', com: 'O dano precisa ser <b>anormal</b> e atingir pessoa específica.' },
    { id: 'zf-ce05', b: 'Cebraspe', tipo: 'CE', s: 'exc', d: 2, k: 'zf-c8', pg: 'i', q: 'A culpa concorrente da vítima afasta o dever de indenizar do Estado.', gab: 'E', x: ['afasta', 'reduz'], com: '<b>O correto seria:</b> o que afasta é a culpa <b>exclusiva</b> da vítima.' },
    { id: 'zf-ce06', b: 'Cebraspe', tipo: 'CE', s: 'omi', d: 3, k: 'zf-c9', q: 'O Estado responde de forma objetiva pela morte de detento quando descumpre o seu dever específico de proteção.', gab: 'C', com: 'Ele pode se livrar se provar que era <b>impossível evitar</b> a morte.' },
    { id: 'zf-ce07', b: 'Cebraspe', tipo: 'CE', s: 'reg', d: 3, k: 'zf-c11', pg: 'r', q: 'Segundo o STF, a vítima pode ajuizar a ação de indenização diretamente contra o agente público causador do dano.', gab: 'E', x: ['pode', 'não pode'], com: '<b>O correto seria:</b> a ação é contra o <b>Estado</b> ou a empresa prestadora de serviço público.' },
    { id: 'zf-ce08', b: 'Cebraspe', tipo: 'CE', s: 'reg', d: 3, k: 'zf-c15', q: 'Segundo o STF, o Estado responde objetivamente pelos danos que tabeliães causarem a terceiros no exercício da função.', gab: 'C', com: 'Depois, o Estado deve <b>cobrar</b> do tabelião que agiu com dolo ou culpa.' },
    { id: 'zf-ce09', b: 'Cebraspe', tipo: 'CE', s: 'reg', d: 2, k: 'zf-c13', l: ['n1'], pg: 't', q: 'Prescreve em três anos o direito de obter indenização por dano causado por agente de pessoa jurídica de direito público.', gab: 'E', x: ['três', 'cinco'], com: '<b>O correto seria:</b> a regra especial afasta o prazo menor do <b>Código Civil</b>.' },
    { id: 'zf-fgv01', b: 'FGV', tipo: 'ME', s: 'exc', d: 3, k: 'zf-c8', pg: 'ccc-c', q: 'Uma pessoa atravessou de repente uma avenida, fora da faixa, e foi atropelada por um ônibus municipal que estava acima da velocidade. Ficou provado que os dois contribuíram para o acidente. O município:',
      alt: ['não deve pagar nada;', 'deve pagar todo o dano;', 'só paga se o motorista for condenado no crime;', 'deve pagar indenização reduzida;', 'só paga se houver dolo do motorista.'], gab: 3, com: 'Houve culpa <b>concorrente</b>.', ex: ['A culpa não foi só da vítima.', 'A participação da vítima reduz o valor.', 'As áreas são independentes.', '', 'A vítima não precisa provar dolo.'] },
    { id: 'zf-fgv02', b: 'FGV', tipo: 'ME', s: 'obj', d: 3, k: 'zf-c4', l: ['c6'], pg: 'c-ccc', q: 'Uma viatura estadual bateu em um carro estacionado. O dono pediu indenização, e o estado alegou que ele não provou a culpa do motorista. A alegação:',
      alt: ['procede, pois a culpa é sempre exigida;', 'não procede, pois bastam a conduta, o dano e o nexo;', 'procede, pois o carro estava parado;', 'não procede, pois se aplica o risco integral;', 'procede, pois a ação deveria ser contra o motorista.'], gab: 1, com: 'A responsabilidade é <b>objetiva</b>.', ex: ['A Constituição dispensa essa prova.', '', 'Isso não afasta o dever de pagar.', 'A regra é o risco administrativo.', 'A ação é contra o estado.'] },
    { id: 'zf-fgv03', b: 'FGV', tipo: 'ME', s: 'omi', d: 3, k: 'zf-c10', pg: 'cccc-', q: 'Um preso fugiu de um presídio e, meses depois, em outra cidade, assaltou uma loja. A dona da loja pediu indenização ao estado. Segundo o STF, o estado:',
      alt: ['sempre responde, por ser objetivo o dever;', 'responde, por risco integral;', 'responde só se a loja tiver seguro;', 'nunca responde por crime de foragido;', 'não responde, em regra, por falta de ligação direta entre a fuga e o crime.'], gab: 4, com: 'Faltou o <b>nexo direto</b> entre a fuga e o crime.', ex: ['A objetividade não dispensa o nexo.', 'Essa teoria é exceção e não se aplica aqui.', 'O seguro não é critério.', 'Pode responder, se houver nexo direto.', ''] },
    { id: 'zf-fgv04', b: 'FGV', tipo: 'ME', s: 'obj', d: 3, k: 'zf-c6', l: ['c6'], pg: 'cc-cc', q: 'Uma sociedade de economia mista que explora atividade econômica causou dano a um cliente. A regra da Constituição sobre a responsabilidade objetiva do Estado:',
      alt: ['aplica-se, por haver capital público;', 'aplica-se, por ser da administração indireta;', 'não se aplica, pois ela não presta serviço público;', 'não se aplica, pois estatal nunca indeniza;', 'aplica-se só se o dano for grande.'], gab: 2, com: 'Ela segue as regras do <b>direito privado</b>.', ex: ['O critério é a atividade, e não o capital.', 'O critério é a prestação de serviço público.', '', 'Ela pode ter de indenizar, por outras regras.', 'O valor não é critério.'] },
    { id: 'zf-fgv05', b: 'FGV', tipo: 'ME', s: 'reg', d: 3, k: 'zf-c14', l: ['c75'], pg: '-cccc', q: 'Um homem cumpriu toda a pena, mas ficou preso por mais quatro meses por falha do sistema. Ele pede indenização ao Estado. O pedido:',
      alt: ['procede, pois ele ficou preso além do tempo da sentença;', 'não procede, pois a decisão foi judicial;', 'procede só se ele provar que era inocente;', 'não procede, pois a prisão foi legal no início;', 'procede só contra o diretor do presídio.'], gab: 0, com: 'É uma garantia do <b>art. 5º</b>.', ex: ['', 'Esse caso está previsto na Constituição.', 'A prisão além do tempo já basta.', 'O excesso é que gera o direito.', 'O dever é do Estado.'] },
    { id: 'zf-fgv06', b: 'FGV', tipo: 'ME', s: 'reg', d: 3, k: 'zf-c12', l: ['c6'], pg: 'ccc-c', q: 'Um estado indenizou a vítima de um erro médico em hospital público e quer cobrar o valor da médica. Para isso, precisa provar que ela:',
      alt: ['causou o dano, sem mais nada;', 'agiu com dolo, pois a culpa não basta;', 'já foi condenada em processo criminal;', 'agiu com dolo ou culpa;', 'tem dinheiro para pagar.'], gab: 3, com: 'A responsabilidade do servidor é <b>subjetiva</b>.', ex: ['Falta a prova de dolo ou culpa.', 'A culpa também basta.', 'Isso não é exigido.', '', 'Isso não define a responsabilidade.'] },
    { id: 'zf-fgv07', b: 'FGV', tipo: 'ME', s: 'obj', d: 3, k: 'zf-c7', pg: 'c-ccc', q: 'Uma obra regular do metrô, feita com todos os cuidados, causou rachaduras em uma única casa vizinha. A moradora:',
      alt: ['não tem direito, pois a obra é lícita;', 'tem direito a indenização, mesmo sendo lícita a obra;', 'não tem direito, pois a obra beneficia a todos;', 'só tem direito se provar a culpa do engenheiro;', 'só tem direito se a casa for demolida.'], gab: 1, com: 'O dano foi <b>específico e anormal</b>.', ex: ['O ato lícito também pode gerar indenização.', '', 'Um só não deve suportar o prejuízo.', 'A prova de culpa é dispensada.', 'O dano já ocorreu.'] },
    { id: 'zf-fcc01', b: 'FCC', tipo: 'ME', s: 'teo', d: 2, k: 'zf-c2', pg: 'cccc-', q: 'A teoria que, em regra, não admite causas que afastem o dever do Estado de indenizar é a do',
      alt: ['risco administrativo.', 'dolo do agente.', 'Estado irresponsável.', 'serviço que funciona mal.', 'risco integral.'], gab: 4, com: 'É usada só em casos <b>excepcionais</b>.', ex: ['Ela admite essas causas.', 'Ela exige prova de dolo.', 'Nela, o Estado não paga.', 'Ela exige prova da falha.', ''] },
    { id: 'zf-fcc02', b: 'FCC', tipo: 'ME', s: 'obj', d: 2, k: 'zf-c4', l: ['c6'], pg: 'cc-cc', q: 'Na responsabilidade objetiva do Estado, a vítima deve provar',
      alt: ['o dolo, o dano e o nexo.', 'a culpa, o dano e o nexo.', 'a conduta, o dano e o nexo.', 'só o dano.', 'a condenação do agente.'], gab: 2, com: 'A <b>culpa</b> fica fora da lista.', ex: ['O dolo não é exigido.', 'A culpa não é exigida.', '', 'Faltam a conduta e o nexo.', 'Ela não é exigida.'] },
    { id: 'zf-fcc03', b: 'FCC', tipo: 'ME', s: 'exc', d: 2, k: 'zf-c8', pg: '-cccc', q: 'Afasta o dever do Estado de indenizar, no risco administrativo,',
      alt: ['a culpa exclusiva da vítima.', 'a culpa concorrente da vítima.', 'a falta de prova da culpa do agente.', 'a absolvição do agente por falta de provas.', 'a boa-fé do agente.'], gab: 0, com: 'Ela <b>rompe o nexo</b>.', ex: ['', 'Ela só reduz o valor.', 'Essa prova não é exigida.', 'Ela não atinge o dever do Estado.', 'O dever do Estado não depende disso.'] },
    { id: 'zf-fcc04', b: 'FCC', tipo: 'ME', s: 'reg', d: 2, k: 'zf-c12', l: ['c6'], pg: 'ccc-c', q: 'O direito de regresso do Estado contra o servidor depende de',
      alt: ['autorização da vítima.', 'dolo, apenas.', 'demissão do servidor.', 'dolo ou culpa do servidor.', 'acordo com o servidor.'], gab: 3, com: 'Primeiro, o Estado <b>responde</b> perante a vítima.', ex: ['Ela não participa dessa cobrança.', 'A culpa também basta.', 'A pena não é requisito.', '', 'O Estado pode cobrar sem acordo.'] },
    { id: 'zf-fcc05', b: 'FCC', tipo: 'ME', s: 'omi', d: 3, k: 'zf-c9', pg: 'c-ccc', q: 'Um aluno se feriu em uma briga dentro da escola pública, durante a aula. O estado',
      alt: ['não responde, pois o dano veio de outro aluno.', 'responde de forma objetiva, por ter o aluno sob a sua guarda.', 'não responde por omissão.', 'responde só se a família provar o dolo do diretor.', 'responde só se o professor agrediu.'], gab: 1, com: 'Havia o dever de <b>proteger</b> o aluno.', ex: ['O estado devia garantir a segurança.', '', 'A omissão também pode gerar o dever.', 'O dolo não é exigido.', 'A falha na proteção já basta.'] },
    { id: 'zf-fcc06', b: 'FCC', tipo: 'ME', s: 'reg', d: 3, k: 'zf-c14', pg: 'cccc-', q: 'Em regra, a edição de uma lei não gera dever de indenizar. Uma exceção é a lei',
      alt: ['aprovada por pequena maioria.', 'que aumenta tributos.', 'publicada no fim do ano.', 'que desagrada a população.', 'declarada inconstitucional, que causou dano.'], gab: 4, com: 'O <b>dano</b> precisa ser provado.', ex: ['O placar não importa.', 'Isso não basta para gerar o dever.', 'A data não é critério.', 'Isso não é critério.', ''] },
    { id: 'zf-fcc07', b: 'FCC', tipo: 'ME', s: 'teo', d: 3, k: 'zf-c3', pg: 'cc-cc', q: 'Uma ambulância pública chegou com atraso injustificado, e o paciente piorou. A falha que a vítima pode provar é a do serviço que',
      alt: ['não existiu.', 'foi delegado.', 'funcionou tarde.', 'foi gratuito.', 'funcionou bem.'], gab: 2, com: 'A ideia é a de <b>culpa anônima</b>.', ex: ['Ele existiu, mas atrasou.', 'O caso não fala em delegação.', '', 'A gratuidade não importa.', 'Houve atraso injustificado.'] },
    { id: 'zf-fcc08', b: 'FCC', tipo: 'ME', s: 'reg', d: 1, k: 'zf-c13', l: ['d1'], pg: 'c-ccc', q: 'As dívidas da Fazenda Pública, seja qual for a sua natureza, prescrevem, em regra, em',
      alt: ['3 anos.', '5 anos.', '10 anos.', '15 anos.', '20 anos.'], gab: 1, com: 'É a <b>prescrição quinquenal</b>.', ex: ['O prazo é maior.', '', 'O prazo é menor.', 'O prazo é menor.', 'O prazo é menor.'] }
  ]
});
})();
