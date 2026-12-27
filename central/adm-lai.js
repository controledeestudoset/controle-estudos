/* Central de Estudos — Direito Administrativo › Acesso à informação. Conteúdo autoral; ids FIXOS. */
(() => {
const L = 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm', C = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';
centralAdd({
  id: 'adm-lai', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Lei 12.527/2011 e Constituição, art. 5º, XXXIII, conferidas no Planalto; decisão do STF sobre a remuneração de servidores em resumo nosso, conferida em material de estudo; casos e questões próprios',
  resumo: [
    { t: '📂 Regra geral e quem deve cumprir', ini: 'a informação pública é sua. O órgão só guarda para você.', h: `
      <p><b>A publicidade é a regra. O sigilo é a exceção.</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Quem</th><th>Cumpre a lei?</th></tr></thead><tbody>
      <tr><td>União, estados, DF e municípios</td><td><b>Sim</b>, os três Poderes</td></tr>
      <tr><td>Tribunal de Contas e Ministério Público</td><td><b>Sim</b></td></tr>
      <tr><td>Autarquias, fundações e <b>estatais</b></td><td><b>Sim</b></td></tr>
      <tr><td>ONG que recebe <b>dinheiro público</b></td><td><b>Só</b> sobre a parte que recebeu</td></tr></tbody></table></div>
      <p><b>É lei nacional:</b> vale para todos os entes, e não só para a União.</p>
      <p><b>Salário de servidor:</b> segundo o STF, pode ser divulgado <b>com o nome</b> da pessoa. Desde a <b>EC 143/2026</b>, a Constituição <b>obriga</b> a divulgar cada valor recebido, de forma <b>individualizada</b>.</p>` },
    { t: '📢 Transparência ativa e passiva', ini: 'às vezes o órgão publica sozinho. Às vezes ele responde a quem pergunta.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Ativa</th><th>Passiva</th></tr></thead><tbody>
      <tr><td><b>Como</b></td><td>O órgão divulga <b>sem pedido</b></td><td>O órgão <b>responde</b> a um pedido</td></tr>
      <tr><td><b>Exemplo</b></td><td>Gastos no site</td><td>Cópia pedida por um morador</td></tr></tbody></table></div>
      <p><b>O que deve ser publicado sem pedido:</b></p>
      <ul><li>estrutura, endereço e telefone do órgão;</li><li><b>repasses</b> e <b>despesas</b>;</li><li><b>licitações</b> e <b>contratos</b>;</li><li>dados de programas e obras;</li><li>perguntas mais frequentes.</li></ul>
      <p><b>Site oficial:</b> é <b>obrigatório</b>. Município com até <b>10 mil habitantes</b> é dispensado da internet para essa lista, mas ainda deve divulgar os dados de receita e despesa exigidos pela Lei de Responsabilidade Fiscal.</p>` },
    { t: '✉️ O pedido', ini: 'qualquer pessoa pode pedir. Não precisa dizer por quê.', h: `
      <p><b>O pedido precisa ter só duas coisas:</b> <b>quem</b> pede e <b>o que</b> pede.</p>
      <p><b>O órgão não pode exigir o motivo</b> do pedido de informação de interesse público.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Etapa</th><th>Prazo</th></tr></thead><tbody>
      <tr><td>Informação <b>disponível</b></td><td><b>Na hora</b></td></tr>
      <tr><td>Não dá para entregar na hora</td><td>Até <b>20 dias</b></td></tr>
      <tr><td>Prorrogação, com <b>justifi&shy;cativa</b></td><td>Mais <b>10 dias</b></td></tr></tbody></table></div>
      <p><b>Custo:</b> a busca é <b>gratuita</b>. Só pode ser cobrado o custo da <b>reprodução</b> (cópia). Quem não pode pagar é <b>isento</b>.</p>
      <p><b>Se uma parte for sigilosa,</b> o órgão entrega a <b>outra parte</b>.</p>` },
    { t: '🚪 Negou? Recurso', ini: 'se o órgão disser não, ele precisa explicar. E você pode recorrer.', h: `
      <p><b>A negativa deve ter motivo.</b> A pessoa tem direito a receber a <b>decisão completa</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Passo</th><th>Prazo</th></tr></thead><tbody>
      <tr><td>Pessoa <b>recorre</b> ao superior</td><td><b>10 dias</b></td></tr>
      <tr><td>Superior <b>decide</b></td><td><b>5 dias</b></td></tr></tbody></table></div>
      <p><b>No Executivo federal,</b> ainda há a <b>CGU</b>, que decide em <b>5 dias</b>. Depois dela, cabe recurso à <b>Comissão Mista de Reavaliação de Informações</b>.</p>
      <p><b>Nunca podem ser negadas:</b></p>
      <ul><li>a informação <b>necessária à defesa de direitos fundamentais</b>;</li><li>a informação sobre <b>violação de direitos humanos</b> praticada por agente público.</li></ul>
      <p><b>Servidor que recusa ou atrasa de propósito</b> comete <b>conduta ilícita</b>.</p>` },
    { t: '🔒 Sigilo e dados pessoais', ini: 'alguns dados podem ficar guardados por um tempo. Mas não para sempre.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Grau</th><th>Prazo máximo</th></tr></thead><tbody>
      <tr><td><b>Ultrassecreta</b></td><td><b>25 anos</b></td></tr>
      <tr><td><b>Secreta</b></td><td><b>15 anos</b></td></tr>
      <tr><td><b>Reservada</b></td><td><b>5 anos</b></td></tr></tbody></table></div>
      <p><b>O prazo conta</b> da <b>produção</b> da informação. Quando acaba, ela fica pública <b>automaticamente</b>.</p>
      <p><b>Renovação:</b> só a <b>ultrassecreta</b>, <b>uma vez</b>.</p>
      <p><b>Quem classifica como ultrassecreta?</b> No governo federal: <b>presidente</b>, <b>vice</b>, <b>ministros</b>, <b>comandantes militares</b> e <b>chefes de missões</b> permanentes no exterior.</p>
      <p><b>Dado pessoal íntimo:</b> fica restrito por até <b>100 anos</b>, mesmo sem classificação. Terceiros só veem com <b>lei</b> ou <b>consentimento</b>.</p>
      <p><b>O consentimento é dispensado,</b> por exemplo, em <b>ordem judicial</b> e na defesa de <b>direitos humanos</b>.</p>` }
  ],
  bizus: ['Publicidade é regra; sigilo é exceção.', 'Ativa: sem pedido. Passiva: com pedido.', 'Pedido: 20 dias, mais 10.', 'Recorre em 10, decide em 5.', 'Ultra 25, secreta 15, reservada 5.'],
  jogos: [
    { id: 'zh-j1', tipo: 'liga', t: 'A lei se aplica?', op: ['Toda', 'Só em parte'], itens: [
      { q: 'ONG que recebeu verba pública', r: 1, e: 'Só sobre a verba recebida.' }, { q: 'Tribunal de Contas', r: 0, e: 'Está na lista da lei.' }] },
    { id: 'zh-j2', tipo: 'liga', t: 'Ativa ou passiva?', op: ['Ativa', 'Passiva'], itens: [
      { q: 'Resposta a um pedido por e-mail', r: 1, e: 'Houve pedido.' }, { q: 'Contratos publicados no site', r: 0, e: 'Ninguém precisou pedir.' }] },
    { id: 'zh-j3', tipo: 'liga', t: 'O órgão pode?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Cobrar o custo das cópias', r: 0, e: 'A lei permite o ressarcimento.' }, { q: 'Perguntar o motivo do pedido', r: 1, e: 'Essa exigência é proibida.' }] },
    { id: 'zh-j4', tipo: 'liga', t: 'Qual o prazo?', op: ['10 dias', '5 dias'], itens: [
      { q: 'O superior decide o recurso', r: 1, e: 'É o prazo da autoridade.' }, { q: 'A pessoa entra com o recurso', r: 0, e: 'Conta da ciência da negativa.' }] },
    { id: 'zh-j5', tipo: 'liga', t: 'Até quantos anos?', op: ['5', '15', '25'], itens: [
      { q: 'Secreta', r: 1, e: 'É o grau do meio.' }, { q: 'Reservada', r: 0, e: 'É o grau mais baixo.' }, { q: 'Ultrassecreta', r: 2, e: 'É o grau mais alto.' }] }
  ],
  fonte: {
    c33: { r: 'CF, art. 5º, XXXIII', u: C, t: 'XXXIII - todos têm direito a receber dos órgãos públicos informações de seu <b>interesse particular, ou de interesse coletivo ou geral</b>, que serão prestadas no prazo da lei, sob pena de responsabilidade, ressalvadas aquelas cujo <b>sigilo</b> seja imprescindível à <b>segurança da sociedade e do Estado</b>;' },
    l1: { r: 'Lei 12.527/2011, arts. 1º, parágrafo único, e 2º', u: L, t: 'Parágrafo único. Subordinam-se ao regime desta Lei: I - os órgãos públicos integrantes da administração direta dos Poderes Executivo, Legislativo, incluindo as <b>Cortes de Contas</b>, e Judiciário e do <b>Ministério Público</b>; II - as autarquias, as fundações públicas, as empresas públicas, as sociedades de economia mista […]. Artigo 2º Aplicam-se as disposições desta Lei, no que couber, às <b>entidades privadas sem fins lucrativos que recebam</b> […] recursos públicos […]. Parágrafo único. A publicidade […] refere-se à <b>parcela dos recursos públicos recebidos</b> e à sua destinação […]' },
    l8: { r: 'Lei 12.527/2011, arts. 3º, I, e 8º, caput', u: L, t: 'I - observância da <b>publicidade como preceito geral e do sigilo como exceção</b>; […] Artigo 8º É dever dos órgãos e entidades públicas promover, <b>independentemente de requerimentos</b>, a divulgação em local de fácil acesso, no âmbito de suas competências, de informações de interesse coletivo ou geral por eles produzidas ou custodiadas.' },
    l10: { r: 'Lei 12.527/2011, arts. 10, caput e § 3º, 11, §§ 1º e 2º, e 12', u: L, t: 'Artigo 10. <b>Qualquer interessado</b> poderá apresentar pedido de acesso […]. § 3º São <b>vedadas quaisquer exigências relativas aos motivos</b> determinantes da solicitação de informações de interesse público. […] Artigo 11. […] § 1º Não sendo possível conceder o acesso imediato, […] deverá, em prazo não superior a <b>20 (vinte) dias</b>: […] § 2º O prazo referido no § 1º poderá ser prorrogado por mais <b>10 (dez) dias</b>, mediante justificativa expressa […]. Artigo 12. O serviço de busca e de fornecimento de informação é <b>gratuito</b>.' },
    l15: { r: 'Lei 12.527/2011, arts. 15, 16 e 21', u: L, t: 'Artigo 15. No caso de indeferimento […], poderá o interessado interpor recurso contra a decisão no prazo de <b>10 (dez) dias</b> a contar da sua ciência. Parágrafo único. O recurso será dirigido à autoridade <b>hierarquicamente superior</b> […], que deverá se manifestar no prazo de <b>5 (cinco) dias</b>. Artigo 16. Negado o acesso a informação pelos órgãos ou entidades do <b>Poder Executivo Federal</b>, o requerente poderá recorrer à <b>Controladoria-Geral da União</b> […]. Artigo 21. Não poderá ser negado acesso à informação necessária à tutela judicial ou administrativa de <b>direitos fundamentais</b>.' },
    l24: { r: 'Lei 12.527/2011, art. 24, §§ 1º e 4º', u: L, t: '§ 1º Os prazos máximos de restrição de acesso à informação, […] vigoram a partir da data de sua <b>produção</b> e são os seguintes: I - ultrassecreta: <b>25 (vinte e cinco) anos</b>; II - secreta: <b>15 (quinze) anos</b>; e III - reservada: <b>5 (cinco) anos</b>. […] § 4º Transcorrido o prazo de classificação […], a informação tornar-se-á, <b>automaticamente, de acesso público</b>.' },
    l27: { r: 'Lei 12.527/2011, art. 27, I e II', u: L, t: 'Artigo 27. A classificação do sigilo de informações no âmbito da administração pública federal é de competência: I - no grau de <b>ultrassecreto</b>, das seguintes autoridades: a) Presidente da República; b) Vice-Presidente da República; c) Ministros de Estado e autoridades com as mesmas prerrogativas; d) Comandantes da Marinha, do Exército e da Aeronáutica; e e) Chefes de Missões Diplomáticas e Consulares permanentes no exterior; II - no grau de <b>secreto</b>, das autoridades referidas no inciso I, dos titulares de autarquias, fundações ou empresas públicas e sociedades de economia mista;' },
    l31: { r: 'Lei 12.527/2011, art. 31, § 1º', u: L, t: '§ 1º As informações pessoais, a que se refere este artigo, relativas à intimidade, vida privada, honra e imagem: I - terão seu acesso restrito, <b>independentemente de classificação de sigilo</b> e pelo prazo máximo de <b>100 (cem) anos</b> a contar da sua data de produção […]; e II - poderão ter autorizada sua divulgação ou acesso por terceiros diante de <b>previsão legal ou consentimento expresso</b> da pessoa a que elas se referirem.' }
  },
  lei: [['c33', 'l1'], ['l8'], ['l10'], ['l15'], ['l24', 'l27', 'l31']],
  subs: [['reg', 'Regra geral e alcance'], ['atv', 'Transparência ativa e passiva'], ['ped', 'Pedido'], ['rec', 'Negativa e recurso'], ['sig', 'Sigilo e dados pessoais']],
  tec: [],
  cards: [
    { id: 'zh-c1', f: 'Regra e exceção na Lei de Acesso?', v: '• Regra: <b>publicidade</b><br>• Exceção: <b>sigilo</b>' },
    { id: 'zh-c2', f: 'ONG com dinheiro público cumpre a lei?', v: 'Sim, só sobre a <b>parte recebida</b>' },
    { id: 'zh-c3', f: 'A lei vale para quem?', v: '<b>Todos</b> os entes e Poderes<br>Inclui estatais, TC e MP' },
    { id: 'zh-c4', f: 'Transparência ativa × passiva?', v: '• Ativa: <b>sem</b> pedido<br>• Passiva: <b>com</b> pedido' },
    { id: 'zh-c5', f: 'O órgão pode exigir o motivo do pedido?', v: '<b>Não</b>' },
    { id: 'zh-c6', f: 'Prazo para responder ao pedido?', v: '<b>20 dias</b>, mais <b>10</b> com justificativa' },
    { id: 'zh-c7', f: 'O que pode ser cobrado?', v: 'Só o custo da <b>cópia</b>' },
    { id: 'zh-c8', f: 'Recurso contra a negativa: prazos?', v: '• Recorrer: <b>10 dias</b><br>• Decidir: <b>5 dias</b>' },
    { id: 'zh-c9', f: 'Executivo federal negou o recurso: a quem ir?', v: 'À <b>CGU</b>' },
    { id: 'zh-c10', f: 'Qual informação não pode ser negada?', v: 'A necessária à defesa de <b>direitos fundamentais</b>' },
    { id: 'zh-c11', f: 'Prazos de sigilo?', v: '• Ultrassecreta: <b>25</b><br>• Secreta: <b>15</b><br>• Reservada: <b>5</b> anos' },
    { id: 'zh-c12', f: 'O que ocorre quando o sigilo vence?', v: 'Fica pública <b>automaticamente</b>' },
    { id: 'zh-c13', f: 'Dado pessoal íntimo: restrito por quanto tempo?', v: 'Até <b>100 anos</b><br>Mesmo sem classificação' },
    { id: 'zh-c14', f: 'Quem classifica como ultrassecreta?', v: 'Presidente, vice, ministros, comandantes militares e chefes de missão no exterior' },
    { id: 'zh-c15', f: 'Salário de servidor com nome: pode divulgar?', v: '<b>Sim</b>, segundo o STF' }
  ],
  questoes: [
    { id: 'zh-ce01', b: 'Cebraspe', tipo: 'CE', s: 'reg', d: 2, k: 'zh-c1', l: ['l8'], q: 'Na Lei de Acesso à Informação, a publicidade é a regra e o sigilo é a exceção.', gab: 'C', com: 'É a primeira <b>diretriz</b> da lei.' },
    { id: 'zh-ce02', b: 'Cebraspe', tipo: 'CE', s: 'reg', d: 3, k: 'zh-c2', l: ['l1'], pg: 'x', q: 'A entidade privada sem fins lucrativos que recebe recursos públicos deve dar publicidade a todos os seus recursos.', gab: 'E', x: ['a todos os seus recursos', 'à parcela de recursos públicos recebida e à sua destinação'], com: '<b>O correto seria:</b> o dinheiro <b>particular</b> da entidade fica fora dessa regra.' },
    { id: 'zh-ce03', b: 'Cebraspe', tipo: 'CE', s: 'atv', d: 3, k: 'zh-c4', l: ['l8'], pg: 'c', q: 'A divulgação de contratos no site do órgão, sem que ninguém peça, é exemplo de transparência passiva.', gab: 'E', x: ['passiva', 'ativa'], com: '<b>O correto seria:</b> na passiva, o órgão <b>responde</b> a um pedido.' },
    { id: 'zh-ce04', b: 'Cebraspe', tipo: 'CE', s: 'ped', d: 3, k: 'zh-c5', l: ['l10'], pg: 'r', q: 'O órgão público pode exigir que o interessado informe o motivo do pedido de informação de interesse público.', gab: 'E', x: ['pode exigir', 'não pode exigir'], com: '<b>O correto seria:</b> bastam a <b>identificação</b> da pessoa e a descrição da informação.' },
    { id: 'zh-ce05', b: 'Cebraspe', tipo: 'CE', s: 'ped', d: 3, k: 'zh-c7', l: ['l10'], q: 'Pode ser cobrado do interessado o custo da reprodução dos documentos, salvo se ele não tiver condições de pagar.', gab: 'C', com: 'A <b>busca</b> da informação é gratuita.' },
    { id: 'zh-ce06', b: 'Cebraspe', tipo: 'CE', s: 'rec', d: 3, k: 'zh-c9', l: ['l15'], q: 'Negado o acesso por órgão do Poder Executivo federal, o interessado pode recorrer à Controladoria-Geral da União nos casos previstos na lei.', gab: 'C', com: 'A CGU deve decidir em <b>5 dias</b>.' },
    { id: 'zh-ce07', b: 'Cebraspe', tipo: 'CE', s: 'rec', d: 3, k: 'zh-c10', l: ['l15'], pg: 'i', q: 'Pode ser negado o acesso à informação necessária à defesa judicial de direitos fundamentais.', gab: 'E', x: ['Pode ser negado', 'Não pode ser negado'], com: '<b>O correto seria:</b> a proibição está no <b>art. 21</b> da lei.' },
    { id: 'zh-ce08', b: 'Cebraspe', tipo: 'CE', s: 'sig', d: 3, k: 'zh-c12', l: ['l24'], q: 'Vencido o prazo de classificação, a informação torna-se pública de forma automática.', gab: 'C', com: '<b>Não é preciso</b> novo ato da autoridade.' },
    { id: 'zh-ce09', b: 'Cebraspe', tipo: 'CE', s: 'sig', d: 2, k: 'zh-c11', l: ['l24'], pg: 't', q: 'O prazo máximo de restrição da informação secreta é de vinte e cinco anos.', gab: 'E', x: ['vinte e cinco', 'quinze'], com: '<b>O correto seria:</b> o prazo maior é o da informação <b>ultrassecreta</b>.' },
    { id: 'zh-fgv01', b: 'FGV', tipo: 'ME', s: 'ped', d: 3, k: 'zh-c6', l: ['l10'], pg: 'ccc-c', q: 'Um jornalista pediu a uma prefeitura dados que ainda precisam ser reunidos. A prefeitura avisou, com justificativa, que usará todo o prazo e a prorrogação. O tempo máximo total é de:',
      alt: ['10 dias;', '15 dias;', '20 dias;', '30 dias;', '45 dias.'], gab: 3, com: 'São <b>20 dias</b>, mais 10.', ex: ['Esse é só o tempo da prorrogação.', 'A lei não traz esse prazo.', 'Falta somar a prorrogação.', '', 'A lei não permite tanto tempo.'] },
    { id: 'zh-fgv02', b: 'FGV', tipo: 'ME', s: 'sig', d: 3, k: 'zh-c13', l: ['l31'], pg: 'c-ccc', q: 'Um curioso pediu a um hospital público o prontuário de um vizinho, sem autorização dele. O hospital deve:',
      alt: ['entregar, pois todo documento público é aberto;', 'negar o acesso, por se tratar de informação pessoal;', 'entregar, se o vizinho pagar as cópias;', 'negar, só se o prontuário for ultrassecreto;', 'entregar depois de 5 anos.'], gab: 1, com: 'O dado é <b>íntimo</b> e fica restrito mesmo sem classificação.', ex: ['A lei protege a intimidade.', '', 'O pagamento não autoriza o acesso.', 'A proteção não depende de classificação.', 'A restrição pode durar até 100 anos.'] },
    { id: 'zh-fgv03', b: 'FGV', tipo: 'ME', s: 'rec', d: 3, k: 'zh-c8', l: ['l15'], pg: 'c-ccc', q: 'Uma moradora teve o pedido negado por uma secretaria e soube disso hoje. Ela quer recorrer dentro da própria Administração. O prazo e o destino do recurso são:',
      alt: ['5 dias, à mesma autoridade;', '10 dias, à autoridade superior;', '10 dias, à Câmara Municipal;', '20 dias, ao Tribunal de Contas;', '30 dias, ao juiz.'], gab: 1, com: 'O superior terá <b>5 dias</b> para decidir.', ex: ['O prazo e o destino são outros.', '', 'O recurso é interno.', 'O recurso é interno.', 'O recurso é administrativo.'] },
    { id: 'zh-fgv04', b: 'FGV', tipo: 'ME', s: 'reg', d: 3, k: 'zh-c15', pg: 'cccc-', q: 'Um município publicou no site o nome e o salário de cada servidor. Um deles pediu a retirada, alegando invasão da vida privada. Segundo o STF, a divulgação é:',
      alt: ['ilegal, pois o salário é dado íntimo;', 'legítima, só para cargos em comissão;', 'legítima, só se não tiver nome;', 'ilegal, sem autorização do servidor;', 'legítima, mesmo com o nome do servidor.'], gab: 4, com: 'O interesse público <b>prevalece</b> nesse caso.', ex: ['O dinheiro que paga o salário é público.', 'Ela alcança os servidores em geral.', 'O STF aceitou a forma nominal.', 'A autorização não é exigida.', ''] },
    { id: 'zh-fgv05', b: 'FGV', tipo: 'ME', s: 'sig', d: 3, k: 'zh-c14', l: ['l27'], pg: 'cc-cc', q: 'Uma informação federal precisa ser classificada como ultrassecreta. Entre as opções abaixo, a autoridade competente é:',
      alt: ['o presidente de uma autarquia;', 'o chefe de uma seção;', 'o ministro de Estado;', 'o prefeito da capital;', 'o diretor de uma empresa pública.'], gab: 2, com: 'Os demais <b>titulares</b> só chegam ao grau secreto.', ex: ['Ele pode ir até o grau secreto.', 'Ele não tem competência para esse grau.', '', 'Ele não atua no âmbito federal.', 'Ele não está na lista desse grau.'] },
    { id: 'zh-fgv06', b: 'FGV', tipo: 'ME', s: 'ped', d: 3, k: 'zh-c5', l: ['l10'], pg: '-cccc', q: 'Um órgão respondeu que só entregará os dados sobre gastos com viagens se o cidadão provar que tem interesse direto no assunto. A exigência é:',
      alt: ['inválida, pois a lei proíbe exigir o motivo;', 'válida, por envolver dinheiro público;', 'válida, pois o pedido precisa de motivo;', 'inválida, pois o pedido pode ser anônimo;', 'válida, só se for feita por escrito.'], gab: 0, com: 'Qualquer <b>interessado</b> pode pedir.', ex: ['', 'Isso reforça a publicidade.', 'A lei proíbe pedir o motivo.', 'A lei exige a identificação.', 'A forma não corrige o erro.'] },
    { id: 'zh-fgv07', b: 'FGV', tipo: 'ME', s: 'atv', d: 3, k: 'zh-c4', l: ['l8'], pg: 'ccc-c', q: 'Um tribunal publica todos os meses, por conta própria, as suas despesas e licitações. Um advogado pediu cópia de um processo administrativo e foi atendido. As duas situações são, nesta ordem:',
      alt: ['transparência passiva e ativa;', 'as duas de transparência ativa;', 'as duas de transparência passiva;', 'transparência ativa e passiva;', 'publicidade e sigilo.'], gab: 3, com: 'Só na segunda houve <b>pedido</b>.', ex: ['A ordem está invertida.', 'Na segunda houve pedido.', 'Na primeira não houve pedido.', '', 'Nas duas houve acesso à informação.'] },
    { id: 'zh-fcc01', b: 'FCC', tipo: 'ME', s: 'sig', d: 2, k: 'zh-c11', l: ['l24'], pg: '-cccc', q: 'O prazo máximo de restrição de acesso à informação classificada como reservada é de',
      alt: ['5 anos.', '10 anos.', '15 anos.', '25 anos.', '100 anos.'], gab: 0, com: 'Conta da data de <b>produção</b> da informação.', ex: ['', 'A lei não traz esse prazo.', 'É o prazo da secreta.', 'É o prazo da ultrassecreta.', 'É o prazo dos dados pessoais íntimos.'] },
    { id: 'zh-fcc02', b: 'FCC', tipo: 'ME', s: 'reg', d: 2, k: 'zh-c3', l: ['l1'], pg: 'c-ccc', q: 'Subordinam-se à Lei de Acesso à Informação',
      alt: ['só os órgãos do Poder Executivo.', 'os três Poderes, os Tribunais de Contas e o Ministério Público.', 'só os órgãos federais.', 'só as autarquias e fundações.', 'todas as empresas privadas.'], gab: 1, com: 'Ela alcança <b>todos os entes</b> e Poderes.', ex: ['Ela alcança os três Poderes.', '', 'Ela alcança todos os entes.', 'Ela alcança também a administração direta e as estatais.', 'A lei não alcança qualquer empresa.'] },
    { id: 'zh-fcc03', b: 'FCC', tipo: 'ME', s: 'rec', d: 2, k: 'zh-c8', l: ['l15'], pg: 'ccc-c', q: 'O recurso contra a negativa de acesso à informação deve ser apresentado no prazo de',
      alt: ['2 dias.', '5 dias.', '8 dias.', '10 dias.', '20 dias.'], gab: 3, com: 'Conta da <b>ciência</b> da decisão.', ex: ['A lei não traz esse prazo.', 'É o prazo para o superior decidir.', 'A lei não traz esse prazo.', '', 'É o prazo para responder ao pedido.'] },
    { id: 'zh-fcc04', b: 'FCC', tipo: 'ME', s: 'atv', d: 3, k: 'zh-c4', l: ['l8'], pg: 'cccc-', q: 'Deve ser divulgado pelos órgãos públicos, independentemente de requerimento,',
      alt: ['o endereço da casa dos servidores.', 'o prontuário médico dos pacientes.', 'o plano secreto de segurança do presidente.', 'a senha dos sistemas do órgão.', 'o registro das despesas.'], gab: 4, com: 'É um dever de <b>transparência ativa</b>.', ex: ['É dado pessoal.', 'É dado pessoal íntimo.', 'É informação que pode ser classificada.', 'A divulgação traria risco à segurança.', ''] },
    { id: 'zh-fcc05', b: 'FCC', tipo: 'ME', s: 'ped', d: 2, k: 'zh-c7', l: ['l10'], pg: 'cc-cc', q: 'O serviço de busca e fornecimento de informação é',
      alt: ['pago, conforme a renda.', 'pago, em qualquer caso.', 'gratuito, com possível cobrança do custo das cópias.', 'gratuito só para servidores.', 'pago por meio de taxa anual.'], gab: 2, com: 'Só a <b>reprodução</b> de documentos pode ter custo.', ex: ['A regra não é essa.', 'A lei diz o contrário.', '', 'Vale para todos.', 'A lei não cria essa taxa.'] },
    { id: 'zh-fcc06', b: 'FCC', tipo: 'ME', s: 'sig', d: 3, k: 'zh-c13', l: ['l31'], pg: '-cccc', q: 'O acesso de terceiros à informação pessoal relativa à intimidade depende de',
      alt: ['previsão legal ou consentimento expresso da pessoa.', 'pagamento de taxa.', 'decisão do Tribunal de Contas.', 'autorização do sindicato.', 'simples pedido por escrito.'], gab: 0, com: 'Há casos em que o consentimento é <b>dispensado</b>, como na ordem judicial.', ex: ['', 'O pagamento não autoriza o acesso.', 'A lei não prevê isso.', 'A lei não prevê isso.', 'O pedido não basta nesse caso.'] },
    { id: 'zh-fcc07', b: 'FCC', tipo: 'ME', s: 'rec', d: 3, k: 'zh-c10', l: ['l15'], pg: 'ccc-c', q: 'Não pode ter o acesso restrito a informação sobre',
      alt: ['a intimidade de terceiros.', 'os planos militares em curso.', 'as negociações internacionais sigilosas.', 'a violação de direitos humanos praticada por agente público.', 'a investigação policial em andamento.'], gab: 3, com: 'A regra protege os <b>direitos humanos</b>.', ex: ['Ela tem proteção especial.', 'Eles podem ser classificados.', 'Elas podem ser classificadas.', '', 'Ela pode ser classificada.'] },
    { id: 'zh-fcc08', b: 'FCC', tipo: 'ME', s: 'reg', d: 1, k: 'zh-c1', l: ['l8'], pg: 'c-ccc', q: 'É diretriz da Lei de Acesso à Informação tratar o sigilo como',
      alt: ['regra.', 'exceção.', 'direito do servidor.', 'escolha livre do chefe.', 'dever em todo documento.'], gab: 1, com: 'A <b>publicidade</b> é o preceito geral.', ex: ['A regra é a publicidade.', '', 'Ele protege a sociedade e o Estado.', 'Ele depende dos casos da lei.', 'O dever é o de divulgar.'] }
  ]
});
})();
