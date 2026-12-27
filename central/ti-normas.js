/* Central de Estudos — Tecnologia da Informação › LGPD e normas de segurança. Conteúdo autoral; ids FIXOS. */
(() => {
const L = 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm';
centralAdd({
  id: 'ti-normas', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'LGPD (Lei 13.709/2018), arts. 3º a 7º, 11, 14, 18, 41, 42, 48, 52 e 55-A, conferidos no Planalto, com a mudança da Lei 15.352/2026; ISO 27001 e 27002, versões de 2022, conferidas em material de estudo; situações próprias',
  resumo: [
    { t: '🪪 O que a LGPD protege', ini: 'a LGPD é a lei que diz como empresas e governos podem usar os dados das pessoas.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Dado</th><th>O que é</th></tr></thead><tbody>
      <tr><td><b>Pessoal</b></td><td>Identifica ou <b>pode identificar</b> uma pessoa natural</td></tr>
      <tr><td><b>Sensível</b></td><td>Raça, religião, opinião política, sindicato, <b>saúde</b>, vida sexual, genética, <b>biometria</b></td></tr>
      <tr><td><b>Anonimizado</b></td><td>Não permite mais <b>identificar</b> a pessoa</td></tr></tbody></table></div>
      <p><b>Vale também para dado em papel</b>, e não só para o digital.</p>
      <p><b>A LGPD não se aplica a:</b></p>
      <ul><li>uso <b>particular</b> e sem fim econômico, por pessoa natural;</li><li>fim só <b>jornalístico</b> ou artístico;</li><li>só <b>segurança pública</b>, defesa nacional ou investigação de crimes.</li></ul>` },
    { t: '👥 Quem é quem', ini: 'a lei dá nome a cada participante. Um decide, outro executa e outro atende as pessoas.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Quem</th><th>Papel</th></tr></thead><tbody>
      <tr><td><b>Titular</b></td><td>Pessoa natural <b>dona</b> dos dados</td></tr>
      <tr><td><b>Controlador</b></td><td><b>Decide</b> sobre o tratamento</td></tr>
      <tr><td><b>Operador</b></td><td>Trata os dados <b>em nome</b> do controlador</td></tr>
      <tr><td><b>Encarregado</b></td><td><b>Canal</b> entre controlador, titulares e ANPD</td></tr></tbody></table></div>
      <p><b>Agentes de tratamento:</b> só o <b>controlador</b> e o <b>operador</b>.</p>
      <p><b>ANPD:</b> fiscaliza a lei. Em 2026, a Lei 15.352 passou a chamá-la de <b>Agência</b> Nacional de Proteção de Dados, <b>autarquia</b> de natureza especial.</p>
      <p><b>Vazou, com risco ou dano relevante?</b> O controlador avisa a <b>ANPD</b> e o <b>titular</b>.</p>` },
    { t: '🧭 Princípios', ini: 'princípios são as regras gerais que valem para todo uso de dados.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Princípio</th><th>Ideia</th></tr></thead><tbody>
      <tr><td><b>Finalidade</b></td><td>Propósito <b>específico</b> e informado</td></tr>
      <tr><td><b>Adequação</b></td><td>O uso <b>combina</b> com o que foi informado</td></tr>
      <tr><td><b>Necessidade</b></td><td>Só o <b>mínimo</b> de dados</td></tr>
      <tr><td><b>Livre acesso</b></td><td>Consulta <b>fácil e gratuita</b></td></tr>
      <tr><td><b>Qualidade</b></td><td>Dados <b>exatos</b> e atualizados</td></tr>
      <tr><td><b>Segurança</b></td><td><b>Proteger</b> de acesso indevido</td></tr>
      <tr><td><b>Prevenção</b></td><td>Evitar o dano <b>antes</b></td></tr></tbody></table></div>
      <p><b>Também são princípios:</b> transparência, não discriminação e prestação de contas.</p>` },
    { t: '✅ Quando pode e quais direitos', ini: 'para usar dados pessoais, é preciso ter um motivo aceito pela lei. O consentimento é só um deles.', h: `
      <p><b>São 10 hipóteses para o dado comum.</b> Entre elas:</p>
      <ul><li><b>consentimento</b> do titular;</li><li>cumprir <b>obrigação legal</b>;</li><li>executar <b>políticas públicas</b>;</li><li>executar <b>contrato</b>;</li><li>proteger a <b>vida</b>;</li><li><b>interesse legítimo</b>;</li><li>proteger o <b>crédito</b>.</li></ul>
      <p><b>Dado sensível:</b> a lista é menor. <b>Não</b> traz interesse legítimo nem proteção do crédito. O consentimento é <b>específico e destacado</b>.</p>
      <p><b>Criança:</b> em regra, consentimento de <b>um dos pais</b> ou do responsável.</p>
      <p><b>Direitos do titular:</b> confirmar o tratamento, acessar, corrigir, levar a outro fornecedor (<b>portabilidade</b>) e <b>revogar</b> o consentimento.</p>` },
    { t: '🛡️ Sanções e normas ISO', ini: 'quem descumpre a lei pode ser punido. As normas ISO ajudam a organizar a segurança.', h: `
      <p><b>Sanções da ANPD:</b></p>
      <ul><li>advertência;</li><li><b>multa</b> de até <b>2%</b> do faturamento, limitada a <b>R$ 50 milhões</b> por infração;</li><li>divulgação da infração;</li><li>bloqueio ou eliminação dos dados;</li><li>suspensão ou proibição da atividade.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Norma</th><th>Traz</th></tr></thead><tbody>
      <tr><td><b>ISO 27001</b></td><td><b>Requisitos</b> do sistema de gestão (SGSI); dá <b>certificação</b></td></tr>
      <tr><td><b>ISO 27002</b></td><td><b>Orientações</b> sobre os controles</td></tr></tbody></table></div>
      <p><b>Versão 2022:</b> <b>93 controles</b>, em <b>4 temas</b>: organizacionais, de pessoas, físicos e tecnológicos.</p>` }
  ],
  bizus: ['Saúde e biometria: dado sensível.', 'Controlador decide; operador executa.', 'Necessidade é o mínimo.', 'Consentimento não é o único caminho.', '27001 exige; 27002 orienta.'],
  jogos: [
    { id: 'wh-j1', tipo: 'liga', t: 'O dado pessoal é sensível?', op: ['Sensível', 'Comum'], itens: [
      { q: 'Impressão digital', r: 0, e: 'É dado biométrico.' }, { q: 'Endereço de casa', r: 1, e: 'Não está na lista dos sensíveis.' }] },
    { id: 'wh-j2', tipo: 'liga', t: 'Quem é?', op: ['Controlador', 'Operador', 'Encarregado'], itens: [
      { q: 'Loja que decide usar os dados dos clientes', r: 0, e: 'Ela toma as decisões.' }, { q: 'Empresa contratada que processa os dados da loja', r: 1, e: 'Age em nome da loja.' }, { q: 'Quem recebe as reclamações dos titulares', r: 2, e: 'É o canal de comunicação.' }] },
    { id: 'wh-j3', tipo: 'liga', t: 'Qual princípio foi violado?', op: ['Necessidade', 'Qualidade'], itens: [
      { q: 'Pedir a religião para vender um sapato', r: 0, e: 'Pediu mais do que o preciso.' }, { q: 'Manter endereço errado, mesmo avisado', r: 1, e: 'O dado precisa ser exato.' }] },
    { id: 'wh-j4', tipo: 'liga', t: 'É hipótese válida para dado sensível?', op: ['É', 'Não é'], itens: [
      { q: 'Proteger a vida do titular', r: 0, e: 'Está na lista do dado sensível.' }, { q: 'Proteger o crédito', r: 1, e: 'Só vale para o dado comum.' }] },
    { id: 'wh-j5', tipo: 'liga', t: 'ISO 27001 ou 27002?', op: ['27001', '27002'], itens: [
      { q: 'Certificar o sistema de gestão', r: 0, e: 'Traz os requisitos.' }, { q: 'Orientar como aplicar um controle', r: 1, e: 'É guia de controles.' }] }
  ],
  fonte: {
    h4: { r: 'LGPD, art. 4º, I a III', u: L, t: 'Artigo 4º Esta Lei <b>não se aplica</b> ao tratamento de dados pessoais: I - realizado por pessoa natural para fins exclusivamente <b>particulares e não econômicos</b>; II - realizado para fins exclusivamente: a) <b>jornalístico e artísticos</b>; ou b) acadêmicos, aplicando-se a esta hipótese os artigos 7º e 11 desta Lei; III - realizado para fins exclusivos de: a) <b>segurança pública</b>; b) defesa nacional; c) segurança do Estado; ou d) atividades de investigação e repressão de infrações penais; […]' },
    h5: { r: 'LGPD, art. 5º, I a III', u: L, t: 'Artigo 5º […] I - dado pessoal: informação relacionada a pessoa natural <b>identificada ou identificável</b>; II - dado pessoal <b>sensível</b>: dado pessoal sobre origem racial ou étnica, convicção religiosa, opinião política, filiação a sindicato ou a organização de caráter religioso, filosófico ou político, dado referente à <b>saúde</b> ou à vida sexual, dado genético ou <b>biométrico</b>, quando vinculado a uma pessoa natural; III - dado <b>anonimizado</b>: dado relativo a titular que não possa ser identificado, considerando a utilização de meios técnicos razoáveis e disponíveis na ocasião de seu tratamento; […]' },
    h5q: { r: 'LGPD, arts. 5º, V a IX, e 48, caput', u: L, t: 'Artigo 5º […] V - <b>titular</b>: pessoa natural a quem se referem os dados pessoais que são objeto de tratamento; VI - <b>controlador</b>: pessoa natural ou jurídica, de direito público ou privado, a quem competem as <b>decisões</b> referentes ao tratamento de dados pessoais; VII - <b>operador</b>: pessoa natural ou jurídica, de direito público ou privado, que realiza o tratamento de dados pessoais <b>em nome do controlador</b>; VIII - <b>encarregado</b>: pessoa indicada pelo controlador e operador para atuar como <b>canal de comunicação</b> entre o controlador, os titulares dos dados e a <b>Agência</b> Nacional de Proteção de Dados (ANPD); IX - agentes de tratamento: o <b>controlador e o operador</b>; […]<br>Artigo 48. O controlador deverá <b>comunicar à autoridade nacional e ao titular</b> a ocorrência de incidente de segurança que possa acarretar risco ou dano relevante aos titulares.' },
    h6: { r: 'LGPD, art. 6º, I a V, VII e VIII', u: L, t: 'Artigo 6º […] I - <b>finalidade</b>: realização do tratamento para propósitos legítimos, específicos, explícitos e informados ao titular […]; II - <b>adequação</b>: compatibilidade do tratamento com as finalidades informadas ao titular […]; III - <b>necessidade</b>: limitação do tratamento ao mínimo necessário para a realização de suas finalidades […]; IV - <b>livre acesso</b>: garantia, aos titulares, de consulta facilitada e gratuita […]; V - <b>qualidade dos dados</b>: garantia, aos titulares, de exatidão, clareza, relevância e atualização dos dados […]; VII - <b>segurança</b>: utilização de medidas técnicas e administrativas aptas a proteger os dados pessoais de acessos não autorizados […]; VIII - <b>prevenção</b>: adoção de medidas para prevenir a ocorrência de danos em virtude do tratamento de dados pessoais; […]' },
    h7: { r: 'LGPD, arts. 7º (trechos) e 11, I', u: L, t: 'Artigo 7º O tratamento de dados pessoais somente poderá ser realizado nas seguintes hipóteses: I - mediante o fornecimento de <b>consentimento</b> pelo titular; II - para o cumprimento de <b>obrigação legal</b> ou regulatória pelo controlador; […] V - quando necessário para a execução de <b>contrato</b> […]; VII - para a proteção da <b>vida</b> ou da incolumidade física do titular ou de terceiro; […] IX - quando necessário para atender aos <b>interesses legítimos</b> do controlador ou de terceiro […]; ou X - para a proteção do <b>crédito</b> […].<br>Artigo 11. O tratamento de dados pessoais <b>sensíveis</b> somente poderá ocorrer nas seguintes hipóteses: I - quando o titular ou seu responsável legal consentir, de forma <b>específica e destacada</b>, para finalidades específicas; […]' },
    h18: { r: 'LGPD, arts. 14, § 1º, e 18 (trechos)', u: L, t: 'Artigo 14 […] § 1º O tratamento de dados pessoais de <b>crianças</b> deverá ser realizado com o consentimento específico e em destaque dado por pelo menos <b>um dos pais ou pelo responsável legal</b>.<br>Artigo 18. O titular dos dados pessoais tem direito a obter do controlador […]: I - <b>confirmação</b> da existência de tratamento; II - <b>acesso</b> aos dados; III - <b>correção</b> de dados incompletos, inexatos ou desatualizados; […] V - <b>portabilidade</b> dos dados a outro fornecedor de serviço ou produto […]; IX - <b>revogação</b> do consentimento […].' },
    h52: { r: 'LGPD, art. 52, I a VI', u: L, t: 'Artigo 52. Os agentes de tratamento de dados […] ficam sujeitos às seguintes sanções administrativas aplicáveis pela autoridade nacional: I - <b>advertência</b>, com indicação de prazo para adoção de medidas corretivas; II - <b>multa simples, de até 2%</b> (dois por cento) do faturamento da pessoa jurídica de direito privado, grupo ou conglomerado no Brasil no seu último exercício, excluídos os tributos, limitada, no total, a <b>R$ 50.000.000,00</b> (cinquenta milhões de reais) por infração; III - multa diária […]; IV - publicização da infração […]; V - bloqueio dos dados pessoais […]; VI - eliminação dos dados pessoais a que se refere a infração; […]' }
  },
  lei: [['h4', 'h5'], ['h5q'], ['h6'], ['h7', 'h18'], ['h52']],
  subs: [['con', 'O que a LGPD protege'], ['que', 'Quem é quem'], ['pri', 'Princípios'], ['dir', 'Quando pode e quais direitos'], ['san', 'Sanções e normas ISO']],
  tec: [],
  cards: [
    { id: 'wh-c1', f: 'O que é dado pessoal?', v: 'O que identifica ou <b>pode identificar</b> pessoa natural' },
    { id: 'wh-c2', f: 'Quais dados são sensíveis?', v: '• Raça, religião, política<br>• <b>Saúde</b>, vida sexual<br>• Genética, <b>biometria</b>' },
    { id: 'wh-c3', f: 'Quando a LGPD não se aplica?', v: '• Uso <b>particular</b>, sem fim econômico<br>• Jornalismo e arte<br>• <b>Segurança pública</b>' },
    { id: 'wh-c4', f: 'Controlador × operador?', v: '• Controlador: <b>decide</b><br>• Operador: age <b>em nome</b> dele' },
    { id: 'wh-c5', f: 'O que faz o encarregado?', v: '<b>Canal</b> entre controlador, titular e ANPD' },
    { id: 'wh-c6', f: 'Quem são os agentes de tratamento?', v: '<b>Controlador</b> e <b>operador</b>' },
    { id: 'wh-c7', f: 'O que é o princípio da necessidade?', v: 'Usar só o <b>mínimo</b> de dados' },
    { id: 'wh-c8', f: 'O que é o princípio da finalidade?', v: 'Propósito <b>específico</b> e informado' },
    { id: 'wh-c9', f: 'Consentimento é sempre obrigatório?', v: '<b>Não</b><br>Há outras hipóteses na lei' },
    { id: 'wh-c10', f: 'O que não vale para dado sensível?', v: '• Interesse legítimo<br>• Proteção do crédito' },
    { id: 'wh-c11', f: 'Dados de criança: quem consente?', v: '<b>Um dos pais</b> ou o responsável' },
    { id: 'wh-c12', f: 'O que é portabilidade?', v: 'Levar os dados a <b>outro fornecedor</b>' },
    { id: 'wh-c13', f: 'Qual é o limite da multa da LGPD?', v: '<b>2%</b> do faturamento<br>Até <b>R$ 50 milhões</b> por infração' },
    { id: 'wh-c14', f: 'ISO 27001 × 27002?', v: '• 27001: <b>requisitos</b><br>• 27002: <b>orientações</b>' },
    { id: 'wh-c15', f: 'ISO 27002 de 2022: quais são os temas?', v: '• Organizacionais<br>• Pessoas<br>• Físicos<br>• Tecnológicos' },
    { id: 'wh-c16', f: 'Vazamento relevante: quem deve ser avisado?', v: 'A <b>ANPD</b> e o <b>titular</b>' },
    { id: 'wh-c17', f: 'O que é a ANPD?', v: '<b>Agência</b>, autarquia especial<br>Fiscaliza a LGPD' },
    { id: 'wh-c18', f: 'O que é dado anonimizado?', v: 'Não permite <b>identificar</b> a pessoa' }
  ],
  questoes: [
    { id: 'wh-ce01', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 2, k: 'wh-c2', l: ['h5'], q: 'A impressão digital vinculada a uma pessoa natural é dado pessoal sensível.', gab: 'C', com: 'Ela é dado <b>biométrico</b>.' },
    { id: 'wh-ce02', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'wh-c3', l: ['h4'], pg: 'x', q: 'A LGPD se aplica ao tratamento de dados feito por pessoa natural para fins só particulares e não econômicos.', gab: 'E', x: ['se aplica', 'não se aplica'], com: '<b>O correto seria:</b> a agenda de contatos da família, por exemplo, está <b>fora</b> da lei.' },
    { id: 'wh-ce03', b: 'Cebraspe', tipo: 'CE', s: 'que', d: 2, k: 'wh-c4', l: ['h5q'], pg: 'c', q: 'Pela LGPD, cabem ao operador as decisões sobre o tratamento dos dados pessoais.', gab: 'E', x: ['operador', 'controlador'], com: '<b>O correto seria:</b> quem trata os dados <b>em nome de outro</b> é o operador.' },
    { id: 'wh-ce04', b: 'Cebraspe', tipo: 'CE', s: 'que', d: 3, k: 'wh-c16', l: ['h5q'], q: 'O controlador deve comunicar à ANPD e ao titular o incidente de segurança que possa causar risco ou dano relevante aos titulares.', gab: 'C', com: 'A comunicação vai para <b>os dois</b>.' },
    { id: 'wh-ce05', b: 'Cebraspe', tipo: 'CE', s: 'pri', d: 2, k: 'wh-c7', l: ['h6'], q: 'O princípio da necessidade limita o tratamento ao mínimo de dados exigido pela finalidade.', gab: 'C', com: 'Pedir dado <b>a mais</b> viola esse princípio.' },
    { id: 'wh-ce06', b: 'Cebraspe', tipo: 'CE', s: 'dir', d: 3, k: 'wh-c9', l: ['h7'], pg: 'x', q: 'O tratamento de dados pessoais depende sempre de consentimento do titular.', gab: 'E', x: ['depende sempre', 'nem sempre depende'], com: '<b>O correto seria:</b> a lei traz outras hipóteses, como o cumprimento de <b>obrigação legal</b>.' },
    { id: 'wh-ce07', b: 'Cebraspe', tipo: 'CE', s: 'dir', d: 3, k: 'wh-c10', l: ['h7'], q: 'A proteção do crédito é hipótese prevista para o tratamento de dado pessoal comum, mas não para o de dado sensível.', gab: 'C', com: 'A lista do dado sensível é <b>mais curta</b>.' },
    { id: 'wh-ce08', b: 'Cebraspe', tipo: 'CE', s: 'san', d: 3, k: 'wh-c13', l: ['h52'], pg: 'k', q: 'A multa simples da LGPD é de até 5% do faturamento, limitada a R$ 50 milhões por infração.', gab: 'E', x: ['5%', '2%'], com: '<b>O correto seria:</b> a lei fixou o percentual em <b>dois</b> por cento.' },
    { id: 'wh-ce09', b: 'Cebraspe', tipo: 'CE', s: 'san', d: 2, k: 'wh-c14', q: 'A ISO 27001 traz os requisitos do sistema de gestão de segurança da informação.', gab: 'C', com: 'A <b>27002</b> orienta sobre os controles.' },
    { id: 'wh-fgv01', b: 'FGV', tipo: 'ME', s: 'que', d: 3, k: 'wh-c4', l: ['h5q'], pg: 'c-ccc', q: 'Uma loja contratou uma empresa de tecnologia para guardar e processar os dados de seus clientes, seguindo as ordens da loja. Pela LGPD, a empresa contratada é:',
      alt: ['titular;', 'operadora;', 'encarregada;', 'controladora;', 'autoridade nacional.'], gab: 1, com: 'Ela trata os dados <b>em nome</b> da loja.', ex: ['O titular é o cliente, pessoa natural.', '', 'O encarregado é o canal de comunicação.', 'A loja toma as decisões.', 'Essa é a ANPD.'] },
    { id: 'wh-fgv02', b: 'FGV', tipo: 'ME', s: 'pri', d: 3, k: 'wh-c7', l: ['h6'], pg: 'cccc-', q: 'Para vender um par de tênis, uma loja passou a exigir a religião e o tipo sanguíneo do cliente. A exigência viola, sobretudo, o princípio:',
      alt: ['da segurança;', 'do livre acesso;', 'da qualidade dos dados;', 'da prevenção;', 'da necessidade.'], gab: 4, com: 'Os dados são <b>excessivos</b> para a venda.', ex: ['Ele trata de proteger contra acesso indevido.', 'Ele trata da consulta pelo titular.', 'Ele trata da exatidão.', 'Ele trata de evitar danos.', ''] },
    { id: 'wh-fgv03', b: 'FGV', tipo: 'ME', s: 'pri', d: 3, k: 'wh-c8', l: ['h6'], pg: 'cc-cc', q: 'Um hospital coletou telefones para confirmar consultas. Depois, sem avisar, usou-os para vender planos de viagem. Houve desrespeito ao princípio:',
      alt: ['da qualidade dos dados;', 'do livre acesso;', 'da finalidade;', 'da prevenção;', 'da não discriminação.'], gab: 2, com: 'O novo uso é <b>incompatível</b> com o propósito informado.', ex: ['Os números estavam corretos.', 'Ninguém teve a consulta negada.', '', 'O caso não trata de medida contra danos.', 'Não houve tratamento discriminatório.'] },
    { id: 'wh-fgv04', b: 'FGV', tipo: 'ME', s: 'dir', d: 3, k: 'wh-c9', l: ['h7'], pg: '-rrrr', q: 'Uma empresa envia ao governo dados dos empregados, porque uma lei obriga. Um empregado diz que nunca autorizou. O tratamento é:',
      alt: ['regular, por cumprir obrigação legal;', 'ilegal, pois a empresa é privada;', 'ilegal, pois falta o consentimento;', 'regular só após autorização da ANPD;', 'regular só se houver contrato com o governo.'], gab: 0, com: 'A <b>obrigação legal</b> é hipótese própria, ao lado do consentimento.', ex: ['', 'A hipótese vale para qualquer controlador.', 'Ele não é a única hipótese.', 'A lei não exige isso.', 'A lei não exige isso.'] },
    { id: 'wh-fgv05', b: 'FGV', tipo: 'ME', s: 'dir', d: 3, k: 'wh-c11', l: ['h18'], pg: 'rrr-r', q: 'Um aplicativo de jogos quer coletar dados pessoais de uma criança de 8 anos. Em regra, precisa do consentimento:',
      alt: ['da própria criança;', 'da escola;', 'de ambos os pais, sempre;', 'de pelo menos um dos pais ou do responsável legal;', 'do Conselho Tutelar.'], gab: 3, com: 'Ele deve ser <b>específico e em destaque</b>.', ex: ['Ela não consente sozinha.', 'A lei não indica a escola.', 'Basta um deles.', '', 'A lei não o indica.'] },
    { id: 'wh-fgv06', b: 'FGV', tipo: 'ME', s: 'san', d: 3, k: 'wh-c13', l: ['h52'], pg: 'kk-kk', q: 'Uma empresa privada faturou no Brasil, sem tributos, R$ 1 bilhão no último exercício. Por uma infração à LGPD, a multa simples pode chegar a:',
      alt: ['R$ 2 milhões;', 'R$ 10 milhões;', 'R$ 20 milhões;', 'R$ 50 milhões;', 'R$ 100 milhões.'], gab: 2, com: '2% de 1 bilhão = <b>20 milhões</b>, abaixo do limite de 50 milhões.', ex: ['Usou 0,2%.', 'Usou 1%.', '', 'É o limite, mas 2% dá menos.', 'Usou 10% e passou do limite.'] },
    { id: 'wh-fgv07', b: 'FGV', tipo: 'ME', s: 'san', d: 3, k: 'wh-c15', pg: 'c-ccc', q: 'Uma organização instalou catracas e câmeras na entrada da sala dos servidores. Na ISO 27002 de 2022, esses controles pertencem ao tema:',
      alt: ['organizacional;', 'físico;', 'tecnológico;', 'jurídico;', 'de pessoas.'], gab: 1, com: 'Eles protegem o <b>espaço</b> e os objetos.', ex: ['Ele reúne políticas e regras.', '', 'Ele trata, por exemplo, de criptografia.', 'Não é um dos quatro temas.', 'Ele trata, por exemplo, de treinamento.'] },
    { id: 'wh-fcc01', b: 'FCC', tipo: 'ME', s: 'con', d: 2, k: 'wh-c1', l: ['h5'], pg: 'cccc-', q: 'Dado pessoal, para a LGPD, é a informação relacionada a',
      alt: ['empresa com CNPJ.', 'pessoa que não pode ser identificada.', 'qualquer objeto.', 'órgão público.', 'pessoa natural identificada ou identificável.'], gab: 4, com: 'Basta que a pessoa seja <b>identificável</b>.', ex: ['A lei protege a pessoa natural.', 'Esse é o dado anonimizado.', 'É preciso ligação com pessoa natural.', 'A lei protege a pessoa natural.', ''] },
    { id: 'wh-fcc02', b: 'FCC', tipo: 'ME', s: 'con', d: 3, k: 'wh-c18', l: ['h5'], pg: 'cc-cc', q: 'O dado que não permite identificar o titular, por meios técnicos razoáveis e disponíveis, é chamado de',
      alt: ['biométrico.', 'sensível.', 'anonimizado.', 'público.', 'pessoal.'], gab: 2, com: 'Exemplo: só o <b>total</b> de pacientes por cidade.', ex: ['Ele identifica pelo corpo.', 'Ele trata de temas como saúde e religião.', '', 'A publicidade não impede a identificação.', 'Ele permite a identificação.'] },
    { id: 'wh-fcc03', b: 'FCC', tipo: 'ME', s: 'que', d: 2, k: 'wh-c5', l: ['h5q'], pg: '-cccc', q: 'O canal de comunicação entre o controlador, os titulares e a ANPD é o',
      alt: ['encarregado.', 'titular.', 'auditor.', 'operador.', 'juiz.'], gab: 0, com: 'Seu contato deve ser <b>divulgado</b>.', ex: ['', 'Ele é a pessoa a quem os dados se referem.', 'A lei não lhe dá esse papel.', 'Ele trata dados em nome do controlador.', 'A lei não lhe dá esse papel.'] },
    { id: 'wh-fcc04', b: 'FCC', tipo: 'ME', s: 'que', d: 3, k: 'wh-c6', l: ['h5q'], pg: 'ccc-c', q: 'Na LGPD, são agentes de tratamento',
      alt: ['o titular e o operador.', 'o controlador e o titular.', 'o encarregado e o operador.', 'o controlador e o operador.', 'o encarregado e a ANPD.'], gab: 3, com: 'O <b>encarregado</b> fica fora dessa definição.', ex: ['O titular não é agente.', 'O titular não é agente.', 'O encarregado não é agente.', '', 'Nenhum dos dois é agente.'] },
    { id: 'wh-fcc05', b: 'FCC', tipo: 'ME', s: 'dir', d: 2, k: 'wh-c12', l: ['h18'], pg: 'c-ccc', q: 'O direito de levar os dados pessoais a outro fornecedor de serviço é chamado de',
      alt: ['anonimização.', 'portabilidade.', 'bloqueio.', 'eliminação.', 'confirmação.'], gab: 1, com: 'Lembra a troca de operadora mantendo o <b>número</b>.', ex: ['Ela impede a identificação.', '', 'Ele suspende o tratamento.', 'Ela exclui os dados.', 'Ela informa se há tratamento.'] },
    { id: 'wh-fcc06', b: 'FCC', tipo: 'ME', s: 'san', d: 2, k: 'wh-c14', pg: 'cccc-', q: 'A norma que orienta a escolha e a aplicação dos controles de segurança da informação é a',
      alt: ['ISO 9001.', 'ISO 14001.', 'ISO 31000.', 'ISO 27001.', 'ISO 27002.'], gab: 4, com: 'Os requisitos para certificação estão na <b>27001</b>.', ex: ['Ela trata de qualidade.', 'Ela trata de meio ambiente.', 'Ela trata de riscos em geral.', 'Ela traz os requisitos do sistema de gestão.', ''] },
    { id: 'wh-fcc07', b: 'FCC', tipo: 'ME', s: 'que', d: 2, k: 'wh-c17', pg: 'rr-rr', q: 'A fiscalização do cumprimento da LGPD em todo o território nacional cabe à',
      alt: ['Receita Federal.', 'Anatel.', 'ANPD.', 'Polícia Federal.', 'Controladoria-Geral da União.'], gab: 2, com: 'Desde 2026, a lei a chama de <b>Agência</b>.', ex: ['A lei não lhe dá essa função.', 'A lei não lhe dá essa função.', '', 'A lei não lhe dá essa função.', 'A lei não lhe dá essa função.'] },
    { id: 'wh-fcc08', b: 'FCC', tipo: 'ME', s: 'con', d: 1, k: 'wh-c2', l: ['h5'], pg: '-cccc', q: 'É dado pessoal sensível o que trata',
      alt: ['da saúde da pessoa.', 'do telefone.', 'do e-mail.', 'do endereço.', 'da profissão.'], gab: 0, com: 'A <b>saúde</b> está na lista da lei.', ex: ['', 'É dado pessoal comum.', 'É dado pessoal comum.', 'É dado pessoal comum.', 'É dado pessoal comum.'] }
  ]
});
})();
