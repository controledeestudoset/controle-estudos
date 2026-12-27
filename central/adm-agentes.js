/* Central de Estudos — Direito Administrativo › Agentes públicos e Lei 8.112/1990. Conteúdo autoral; ids FIXOS. */
(() => {
const S = 'https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm';
centralAdd({
  id: 'adm-agentes', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Lei 8.112/1990, conferida no Planalto; classificação dos agentes, decisão do STF sobre o regime jurídico único e estágio de três anos em resumo nosso, conferidos em material de estudo; casos e questões próprios',
  resumo: [
    { t: '👥 Quem são os agentes públicos', ini: 'agente público é toda pessoa que exerce uma função pública, mesmo por pouco tempo e sem receber.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Grupo</th><th>Exemplo</th></tr></thead><tbody>
      <tr><td><b>Agente político</b></td><td>Prefeito, deputado</td></tr>
      <tr><td><b>Servidor</b> (cargo)</td><td>Auditor concursado</td></tr>
      <tr><td><b>Empregado</b> (emprego)</td><td>Bancário da Caixa, pela <b>CLT</b></td></tr>
      <tr><td><b>Temporário</b> (função)</td><td>Recenseador contratado</td></tr>
      <tr><td><b>Particular em colaboração</b></td><td>Jurado, mesário</td></tr></tbody></table></div>
      <p><b>Lei 8.112/1990:</b> vale para os servidores <b>federais</b> da União, das autarquias e das fundações públicas. Os estados e municípios têm as <b>suas</b> leis.</p>
      <p><b>Regime jurídico único:</b> em 2024, o STF validou a emenda que <b>retirou a obrigação</b> de um regime único. Quem já era estatutário não muda de regime.</p>
      <p><b>Requisitos para o cargo:</b> nacionalidade brasileira, direitos políticos, quitação militar e eleitoral, escolaridade, <b>18 anos</b> e aptidão física e mental.</p>` },
    { t: '🚪 Provimento', ini: 'provimento é o ato que coloca alguém em um cargo público.', h: `
      <p><b>Originário</b> (primeiro vínculo): só a <b>nomeação</b>. Os demais são <b>derivados</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Forma</th><th>Quem volta ou muda</th></tr></thead><tbody>
      <tr><td><b>Readap&shy;tação</b></td><td>Quem teve <b>limitação</b> de saúde</td></tr>
      <tr><td><b>Reversão</b></td><td>O <b>aposentado</b></td></tr>
      <tr><td><b>Reinte&shy;gração</b></td><td>O demitido, com a <b>demissão anulada</b></td></tr>
      <tr><td><b>Recondução</b></td><td>O estável que <b>retorna ao cargo anterior</b></td></tr>
      <tr><td><b>Aprovei&shy;tamento</b></td><td>Quem estava em <b>disponi&shy;bilidade</b></td></tr>
      <tr><td><b>Promoção</b></td><td>Quem <b>sobe</b> na carreira</td></tr></tbody></table></div>
      <p><b>Não confunda:</b> na reintegração, a <b>demissão</b> foi desfeita. Na reversão, foi a <b>aposentadoria</b>.</p>
      <p><b>Prazos:</b></p>
      <ul><li><b>posse:</b> <b>30 dias</b> depois da nomeação. Perdeu? A nomeação fica <b>sem efeito</b>;</li><li><b>exercício:</b> <b>15 dias</b> depois da posse. Perdeu? É <b>exonerado</b>.</li></ul>
      <p><b>Posse por procuração</b> é possível, se ela for específica.</p>
      <p><b>Estágio probatório:</b> a lei ainda diz 24 meses, mas vale o prazo de <b>3 anos</b>, igual ao da estabilidade.</p>` },
    { t: '🔀 Vacância, remoção e redistribuição', ini: 'vacância é quando o cargo fica vago. Já a remoção apenas muda o servidor de lugar.', h: `
      <p><b>Deixa o cargo vago:</b> exoneração, demissão, aposentadoria, falecimento, posse em outro cargo que <b>não se acumula</b>, <b>promoção</b> e <b>readaptação</b>.</p>
      <p><b>Promoção e readaptação</b> são vacância e provimento <b>ao mesmo tempo</b>: deixam um cargo e ocupam outro.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Exoneração</th><th>Demissão</th></tr></thead><tbody>
      <tr><td><b>É punição?</b></td><td><b>Não</b></td><td><b>Sim</b></td></tr></tbody></table></div>
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Remoção</th><th>Redistribuição</th></tr></thead><tbody>
      <tr><td><b>Muda</b></td><td>O <b>servidor</b></td><td>O servidor <b>com o cargo</b></td></tr>
      <tr><td><b>Para</b></td><td>O <b>mesmo</b> quadro</td><td><b>Outro</b> órgão do mesmo Poder</td></tr></tbody></table></div>
      <p>A remoção pode ser <b>de ofício</b> ou <b>a pedido</b>. Não é punição.</p>` },
    { t: '⚖️ Responsabilidade e penas', ini: 'o servidor que erra pode responder em três áreas: civil, penal e administrativa.', h: `
      <p><b>As três são independentes</b> e podem se somar.</p>
      <p><b>A absolvição criminal só afasta</b> a punição administrativa se disser que o fato <b>não existiu</b> ou que o servidor <b>não foi o autor</b>. Falta de provas <b>não basta</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Pena</th><th>Quando</th><th>Prescreve em</th></tr></thead><tbody>
      <tr><td><b>Adver&shy;tência</b></td><td>Falta leve, por escrito</td><td><b>180 dias</b></td></tr>
      <tr><td><b>Suspensão</b></td><td>Reincidência; até <b>90 dias</b></td><td><b>2 anos</b></td></tr>
      <tr><td><b>Demissão</b></td><td>Falta grave</td><td><b>5 anos</b></td></tr></tbody></table></div>
      <p>O prazo conta de quando o fato <b>ficou conhecido</b>.</p>
      <p><b>Dão demissão, por exemplo:</b> corrupção, improbidade, <b>abandono</b> de cargo (mais de 30 dias seguidos, de propósito) e <b>inassiduidade habitual</b> (60 faltas em 12 meses).</p>
      <p><b>Suspensão pode virar multa</b> de <b>50%</b> por dia, e o servidor continua trabalhando.</p>
      <p><b>Outras penas:</b> cassação de aposentadoria ou disponibilidade e destituição de cargo em comissão ou função.</p>` },
    { t: '🔎 Sindicância e processo disciplinar', ini: 'antes de punir, é preciso apurar. O tipo de apuração depende da gravidade.', h: `
      <p><b>A autoridade que sabe</b> de uma irregularidade é <b>obrigada</b> a apurar.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Sindicância</th><th>PAD</th></tr></thead><tbody>
      <tr><td><b>Serve para</b></td><td>Advertência ou suspensão até <b>30 dias</b></td><td><b>Qualquer</b> pena; obrigatório nas mais graves</td></tr>
      <tr><td><b>Prazo</b></td><td><b>30</b> + 30 dias</td><td><b>60</b> + 60 dias</td></tr></tbody></table></div>
      <p><b>PAD</b> é o processo administrativo disciplinar.</p>
      <p><b>A sindicância pode acabar em:</b> arquivamento, pena leve ou abertura de PAD.</p>
      <p><b>Afastamento preventivo:</b> até <b>60 dias</b>, mais 60, <b>com</b> salário. Não é pena: serve para o servidor não atrapalhar a apuração.</p>
      <p><b>Defesa:</b> a falta de advogado no PAD <b>não anula</b> o processo (Súmula Vinculante 5).</p>` }
  ],
  bizus: ['Mesário e jurado também são agentes públicos.', 'Posse em 30, exercício em 15.', 'Remove a pessoa; redistribui o cargo.', '180 dias, 2 anos e 5 anos: da leve à grave.', 'Sindicância pune até 30 dias; acima disso, PAD.'],
  jogos: [
    { id: 'zb-j1', tipo: 'liga', t: 'Qual grupo?', op: ['Agente político', 'Empregado', 'Colaborador'], itens: [
      { q: 'Mesário', r: 2, e: 'É particular em colaboração.' }, { q: 'Governadora', r: 0, e: 'Exerce mandato.' }, { q: 'Carteiro dos Correios', r: 1, e: 'Segue a CLT.' }] },
    { id: 'zb-j2', tipo: 'liga', t: 'Qual forma de provimento?', op: ['Reversão', 'Reintegração', 'Recondução'], itens: [
      { q: 'A demissão foi anulada', r: 1, e: 'O demitido volta.' }, { q: 'O aposentado retorna', r: 0, e: 'É a volta do aposentado.' }, { q: 'Reprovou no estágio do novo cargo', r: 2, e: 'O estável volta ao cargo anterior.' }] },
    { id: 'zb-j3', tipo: 'liga', t: 'Remoção ou redistribuição?', op: ['Remoção', 'Redistribuição'], itens: [
      { q: 'O cargo vai junto para outro órgão', r: 1, e: 'Muda o quadro.' }, { q: 'O servidor troca de cidade no mesmo quadro', r: 0, e: 'Só a pessoa muda.' }] },
    { id: 'zb-j4', tipo: 'liga', t: 'A absolvição criminal afasta a pena?', op: ['Afasta', 'Não afasta'], itens: [
      { q: 'Por falta de provas', r: 1, e: 'As áreas são independentes.' }, { q: 'Porque o fato não existiu', r: 0, e: 'A lei manda afastar.' }] },
    { id: 'zb-j5', tipo: 'liga', t: 'A sindicância basta?', op: ['Basta', 'Precisa de PAD'], itens: [
      { q: 'Suspensão de 60 dias', r: 1, e: 'Passa de 30 dias.' }, { q: 'Advertência', r: 0, e: 'É pena leve.' }] }
  ],
  fonte: {
    s8: { r: 'Lei 8.112/1990, art. 8º', u: S, t: 'Artigo 8º São formas de provimento de cargo público: I - <b>nomeação</b>; II - <b>promoção</b>; […] V - <b>readaptação</b>; VI - <b>reversão</b>; VII - <b>aproveitamento</b>; VIII - <b>reintegração</b>; IX - <b>recondução</b>.' },
    s13: { r: 'Lei 8.112/1990, arts. 13, §§ 1º e 3º, e 15, §§ 1º e 2º', u: S, t: '§ 1º A posse ocorrerá no prazo de <b>trinta dias</b> contados da publicação do ato de provimento. […] § 3º A posse poderá dar-se mediante <b>procuração específica</b>. […] § 1º É de <b>quinze dias</b> o prazo para o servidor empossado em cargo público entrar em exercício, contados da data da posse. § 2º O servidor será <b>exonerado</b> do cargo […], se não entrar em exercício nos prazos previstos neste artigo […]' },
    s28: { r: 'Lei 8.112/1990, arts. 24, 28 e 29', u: S, t: 'Artigo 24. <b>Readaptação</b> é a investidura do servidor em cargo de atribuições e responsabilidades compatíveis com a <b>limitação</b> que tenha sofrido em sua capacidade física ou mental […]. Artigo 28. A <b>reintegração</b> é a reinvestidura do servidor estável no cargo anteriormente ocupado […], quando <b>invalidada a sua demissão</b> por decisão administrativa ou judicial, com ressarcimento de todas as vantagens. […] Artigo 29. <b>Recondução</b> é o retorno do servidor estável ao cargo anteriormente ocupado e decorrerá de: I - <b>inabilitação em estágio probatório</b> relativo a outro cargo; II - <b>reintegração do anterior ocupante</b>.' },
    s33: { r: 'Lei 8.112/1990, art. 33', u: S, t: 'Artigo 33. A <b>vacância</b> do cargo público decorrerá de: I - exoneração; II - demissão; III - <b>promoção</b>; […] VI - <b>readaptação</b>; VII - aposentadoria; VIII - posse em outro cargo inacumulável; IX - falecimento.' },
    s36: { r: 'Lei 8.112/1990, arts. 36 e 37', u: S, t: 'Artigo 36. <b>Remoção</b> é o deslocamento do <b>servidor</b>, a pedido ou de ofício, no âmbito do <b>mesmo quadro</b>, com ou sem mudança de sede. […] Artigo 37. <b>Redistribuição</b> é o deslocamento de <b>cargo</b> de provimento efetivo, ocupado ou vago no âmbito do quadro geral de pessoal, para <b>outro órgão ou entidade do mesmo Poder</b> […]' },
    s125: { r: 'Lei 8.112/1990, arts. 125 e 126', u: S, t: 'Artigo 125. As sanções civis, penais e administrativas poderão cumular-se, sendo <b>independentes</b> entre si. Artigo 126. A responsabilidade administrativa do servidor será afastada no caso de absolvição criminal que <b>negue a existência do fato ou sua autoria</b>.' },
    s130: { r: 'Lei 8.112/1990, art. 130, caput e § 2º', u: S, t: 'Artigo 130. A suspensão será aplicada em caso de <b>reincidência</b> das faltas punidas com advertência e de violação das demais proibições que não tipifiquem infração sujeita a penalidade de demissão, não podendo exceder de <b>90 (noventa) dias</b>. […] § 2º Quando houver conveniência para o serviço, a penalidade de suspensão poderá ser convertida em <b>multa</b>, na base de <b>50%</b> (cinquenta por cento) por dia de vencimento ou remuneração, ficando o servidor obrigado a <b>permanecer em serviço</b>.' },
    s142: { r: 'Lei 8.112/1990, art. 142, caput e § 1º', u: S, t: 'Artigo 142. A ação disciplinar prescreverá: I - em <b>5 (cinco) anos</b>, quanto às infrações puníveis com demissão, cassação de aposentadoria ou disponibilidade e destituição de cargo em comissão; II - em <b>2 (dois) anos</b>, quanto à suspensão; III - em <b>180 (cento e oitenta) dias</b>, quanto à advertência. § 1º O prazo de prescrição começa a correr da data em que o fato se tornou <b>conhecido</b>.' },
    s145: { r: 'Lei 8.112/1990, arts. 143, 145, 147 e 152', u: S, t: 'Artigo 143. A autoridade que tiver ciência de irregularidade no serviço público é <b>obrigada a promover a sua apuração</b> imediata […]. Artigo 145. Da sindicância poderá resultar: I - arquivamento do processo; II - aplicação de penalidade de advertência ou suspensão de até <b>30 (trinta) dias</b>; III - instauração de processo disciplinar. […] Artigo 147. […] a autoridade instauradora do processo disciplinar poderá determinar o seu <b>afastamento</b> do exercício do cargo, pelo prazo de até <b>60 (sessenta) dias, sem prejuízo da remuneração</b>. […] Artigo 152. O prazo para a conclusão do processo disciplinar não excederá <b>60 (sessenta) dias</b> […], admitida a sua prorrogação por igual prazo […]' }
  },
  lei: [[], ['s8', 's13', 's28'], ['s33', 's36'], ['s125', 's130', 's142'], ['s145']],
  subs: [['qua', 'Quem são os agentes'], ['pro', 'Provimento'], ['vac', 'Vacância, remoção e redistribuição'], ['pen', 'Responsabilidade e penas'], ['pad', 'Sindicância e processo disciplinar']],
  tec: [],
  cards: [
    { id: 'zb-c1', f: 'Mesário é agente público?', v: '<b>Sim</b><br>É particular em colaboração' },
    { id: 'zb-c2', f: 'Lei 8.112: vale para quem?', v: 'Servidores <b>federais</b>: União, autarquias e fundações públicas' },
    { id: 'zb-c3', f: 'Qual é o provimento originário?', v: 'Só a <b>nomeação</b>' },
    { id: 'zb-c4', f: 'Posse e exercício: quais prazos?', v: '• Posse: <b>30 dias</b><br>• Exercício: <b>15 dias</b>' },
    { id: 'zb-c5', f: 'Reintegração × reversão?', v: '• Reintegração: <b>demissão anulada</b><br>• Reversão: <b>aposentado</b> volta' },
    { id: 'zb-c6', f: 'O que é recondução?', v: 'O estável volta ao cargo <b>anterior</b>' },
    { id: 'zb-c7', f: 'O que é readaptação?', v: 'Cargo compatível com a <b>limitação</b> de saúde' },
    { id: 'zb-c8', f: 'Vacância e provimento ao mesmo tempo?', v: '<b>Promoção</b> e <b>readaptação</b>' },
    { id: 'zb-c9', f: 'Exoneração × demissão?', v: '• Exoneração: <b>não</b> é pena<br>• Demissão: é <b>pena</b>' },
    { id: 'zb-c10', f: 'Remoção × redistribuição?', v: '• Remoção: vai o <b>servidor</b><br>• Redistribuição: vai o <b>cargo</b>' },
    { id: 'zb-c11', f: 'Absolvição criminal afasta a pena administrativa?', v: 'Só se negar o <b>fato</b> ou a <b>autoria</b>' },
    { id: 'zb-c12', f: 'Prescrição: advertência, suspensão e demissão?', v: '<b>180 dias</b>, <b>2 anos</b> e <b>5 anos</b>' },
    { id: 'zb-c13', f: 'Suspensão: máximo e conversão?', v: '• Até <b>90 dias</b><br>• Pode virar multa de <b>50%</b> por dia' },
    { id: 'zb-c14', f: 'Sindicância pune até quanto?', v: 'Advertência ou suspensão de até <b>30 dias</b>' },
    { id: 'zb-c15', f: 'Afastamento preventivo: prazo e salário?', v: 'Até <b>60 dias</b>, mais 60<br><b>Com</b> remuneração' }
  ],
  questoes: [
    { id: 'zb-ce01', b: 'Cebraspe', tipo: 'CE', s: 'qua', d: 2, k: 'zb-c1', q: 'O jurado, mesmo sem remuneração e por pouco tempo, é considerado agente público.', gab: 'C', com: 'Ele é um <b>particular em colaboração</b> com o poder público.' },
    { id: 'zb-ce02', b: 'Cebraspe', tipo: 'CE', s: 'qua', d: 3, k: 'zb-c2', pg: 'x', q: 'A Lei 8.112/1990 aplica-se diretamente aos servidores federais, estaduais e municipais.', gab: 'E', x: ['federais, estaduais e municipais', 'federais'], com: '<b>O correto seria:</b> estados e municípios têm as <b>suas próprias leis</b>.' },
    { id: 'zb-ce03', b: 'Cebraspe', tipo: 'CE', s: 'pro', d: 3, k: 'zb-c4', l: ['s13'], pg: 't', q: 'O servidor empossado tem o prazo de trinta dias para entrar em exercício.', gab: 'E', x: ['trinta', 'quinze'], com: '<b>O correto seria:</b> os trinta dias são o prazo para a <b>posse</b>.' },
    { id: 'zb-ce04', b: 'Cebraspe', tipo: 'CE', s: 'pro', d: 3, k: 'zb-c6', l: ['s28'], q: 'O servidor estável reprovado no estágio probatório de outro cargo será reconduzido ao cargo anterior.', gab: 'C', com: 'A recondução também ocorre com a <b>reintegração</b> do antigo ocupante.' },
    { id: 'zb-ce05', b: 'Cebraspe', tipo: 'CE', s: 'vac', d: 3, k: 'zb-c8', l: ['s33'], q: 'A readaptação é, ao mesmo tempo, forma de vacância e de provimento.', gab: 'C', com: 'O mesmo ocorre com a <b>promoção</b>.' },
    { id: 'zb-ce06', b: 'Cebraspe', tipo: 'CE', s: 'vac', d: 2, k: 'zb-c9', pg: 'c', q: 'A exoneração é penalidade aplicada ao servidor que comete falta grave.', gab: 'E', x: ['exoneração', 'demissão'], com: '<b>O correto seria:</b> a exoneração <b>não é punição</b>.' },
    { id: 'zb-ce07', b: 'Cebraspe', tipo: 'CE', s: 'pen', d: 3, k: 'zb-c11', l: ['s125'], pg: 'r', q: 'A absolvição criminal por falta de provas afasta a responsabilidade administrativa do servidor.', gab: 'E', x: ['afasta', 'não afasta'], com: '<b>O correto seria:</b> ela só seria afastada se a sentença negasse o <b>fato</b> ou a <b>autoria</b>.' },
    { id: 'zb-ce08', b: 'Cebraspe', tipo: 'CE', s: 'pen', d: 3, k: 'zb-c13', l: ['s130'], q: 'A suspensão pode ser convertida em multa, caso em que o servidor permanece em serviço.', gab: 'C', com: 'A multa é de <b>50%</b> por dia de remuneração.' },
    { id: 'zb-ce09', b: 'Cebraspe', tipo: 'CE', s: 'pad', d: 3, k: 'zb-c15', l: ['s145'], pg: 'i', q: 'O afastamento preventivo do servidor durante o processo disciplinar ocorre com prejuízo da remuneração.', gab: 'E', x: ['com prejuízo', 'sem prejuízo'], com: '<b>O correto seria:</b> ele é uma medida <b>cautelar</b>, e não uma pena.' },
    { id: 'zb-fgv01', b: 'FGV', tipo: 'ME', s: 'pro', d: 3, k: 'zb-c5', l: ['s28'], pg: 'ccc-c', q: 'Um servidor federal estável foi demitido, mas a Justiça anulou a demissão dois anos depois. Ele deve voltar ao cargo por meio de:',
      alt: ['reversão;', 'recondução;', 'aproveitamento;', 'reintegração;', 'readaptação.'], gab: 3, com: 'Ele recebe também as <b>vantagens</b> do período.', ex: ['Ela é a volta do aposentado.', 'Ela é a volta ao cargo anterior.', 'Ele é a volta de quem estava em disponibilidade.', '', 'Ela decorre de limitação de saúde.'] },
    { id: 'zb-fgv02', b: 'FGV', tipo: 'ME', s: 'pad', d: 3, k: 'zb-c14', l: ['s145'], pg: 'c-ccc', q: 'Depois de uma sindicância, a autoridade concluiu que a falta de um servidor merece suspensão de 45 dias. Para aplicar essa pena, ela deve:',
      alt: ['aplicá-la de imediato;', 'instaurar processo administrativo disciplinar;', 'trocar por duas suspensões menores;', 'pedir autorização judicial;', 'aposentar o servidor.'], gab: 1, com: 'A pena passa de <b>30 dias</b>.', ex: ['A sindicância não basta para essa pena.', '', 'Isso burlaria a exigência do processo.', 'A lei não exige isso.', 'A aposentadoria não é pena.'] },
    { id: 'zb-fgv03', b: 'FGV', tipo: 'ME', s: 'vac', d: 3, k: 'zb-c10', l: ['s36'], pg: 'cccc-', q: 'Uma servidora federal passou a trabalhar em outra cidade, no mesmo órgão e no mesmo quadro, a seu pedido. O cargo dela não mudou. Houve:',
      alt: ['promoção;', 'redistribuição;', 'reversão;', 'vacância;', 'remoção.'], gab: 4, com: 'Mudou só o <b>lugar</b> de trabalho.', ex: ['Ela não subiu na carreira.', 'Nela, o cargo vai para outro órgão.', 'Ela é a volta do aposentado.', 'O cargo não ficou vago.', ''] },
    { id: 'zb-fgv04', b: 'FGV', tipo: 'ME', s: 'pen', d: 3, k: 'zb-c12', l: ['s142'], pg: 'cc-cc', q: 'Um chefe soube, em março de 2024, de uma falta punível com advertência. Nada foi feito até março de 2025, quando ele quis aplicar a pena. Nesse caso:',
      alt: ['a pena pode ser aplicada, pois o prazo é de dois anos;', 'a pena pode ser aplicada, pois o prazo é de cinco anos;', 'a ação disciplinar já prescreveu;', 'a falta passa a ser punida com suspensão;', 'a pena pode ser aplicada, pois faltas não prescrevem.'], gab: 2, com: 'Passaram mais de <b>180 dias</b> desde que o fato ficou conhecido.', ex: ['Esse prazo é o da suspensão.', 'Esse prazo é o da demissão.', '', 'O tempo não agrava a pena.', 'A lei fixa prazos.'] },
    { id: 'zb-fgv05', b: 'FGV', tipo: 'ME', s: 'pro', d: 3, k: 'zb-c7', l: ['s28'], pg: '-cccc', q: 'Um motorista de um órgão federal perdeu parte da visão. A perícia concluiu que ele não pode dirigir, mas pode trabalhar em outra função. A solução prevista na lei é a:',
      alt: ['readaptação;', 'demissão;', 'recondução;', 'reintegração;', 'exoneração de ofício.'], gab: 0, com: 'O novo cargo deve ser <b>compatível</b> com a limitação.', ex: ['', 'Ele não cometeu falta.', 'Ela não trata de saúde.', 'Ela supõe demissão anulada.', 'Há como aproveitá-lo em outro cargo.'] },
    { id: 'zb-fgv06', b: 'FGV', tipo: 'ME', s: 'pro', d: 3, k: 'zb-c4', l: ['s13'], pg: 'ccc-c', q: 'Um candidato foi nomeado para cargo federal e não tomou posse em trinta dias. Não havia nenhuma situação que alterasse o prazo. A consequência é que:',
      alt: ['ele será demitido;', 'ele será exonerado;', 'ele terá mais trinta dias;', 'a nomeação ficará sem efeito;', 'ele irá para o fim da fila.'], gab: 3, com: 'Sem posse, ele <b>ainda não era</b> servidor.', ex: ['A demissão pune quem é servidor.', 'Isso ocorre com quem tomou posse e não entrou em exercício.', 'A lei atual não prevê prorrogação.', '', 'A lei não prevê isso.'] },
    { id: 'zb-fgv07', b: 'FGV', tipo: 'ME', s: 'qua', d: 3, k: 'zb-c2', pg: 'c-ccc', q: 'Uma pessoa foi aprovada em concurso para a Caixa Econômica Federal, que é empresa pública. Quanto ao seu vínculo, ela será:',
      alt: ['servidora estatutária federal;', 'empregada pública;', 'agente política;', 'particular em colaboração;', 'servidora temporária.'], gab: 1, com: 'Ela segue a <b>CLT</b>, e não a Lei 8.112/1990.', ex: ['Esse regime vale para União, autarquias e fundações públicas.', '', 'Ela não exerce mandato nem direção política.', 'Ela tem vínculo de emprego.', 'A contratação não é por tempo limitado.'] },
    { id: 'zb-fcc01', b: 'FCC', tipo: 'ME', s: 'pro', d: 2, k: 'zb-c3', l: ['s8'], pg: 'cccc-', q: 'É forma de provimento originário de cargo público a',
      alt: ['promoção.', 'reversão.', 'readaptação.', 'recondução.', 'nomeação.'], gab: 4, com: 'É o <b>primeiro vínculo</b> com o cargo.', ex: ['É provimento derivado.', 'É provimento derivado.', 'É provimento derivado.', 'É provimento derivado.', ''] },
    { id: 'zb-fcc02', b: 'FCC', tipo: 'ME', s: 'pen', d: 2, k: 'zb-c12', l: ['s142'], pg: 'ccc-c', q: 'A ação disciplinar relativa às infrações puníveis com demissão prescreve em',
      alt: ['1 ano.', '2 anos.', '3 anos.', '5 anos.', '10 anos.'], gab: 3, com: 'Conta-se de quando o fato ficou <b>conhecido</b>.', ex: ['Não há esse prazo na lei.', 'É o prazo da suspensão.', 'Não há esse prazo na lei para punir.', '', 'O prazo é menor.'] },
    { id: 'zb-fcc03', b: 'FCC', tipo: 'ME', s: 'pro', d: 2, k: 'zb-c5', l: ['s8'], pg: 'cc-cc', q: 'O retorno à atividade do servidor aposentado é chamado de',
      alt: ['reintegração.', 'recondução.', 'reversão.', 'aproveitamento.', 'remoção.'], gab: 2, com: 'A aposentadoria é <b>desfeita</b>.', ex: ['É a volta do demitido.', 'É a volta ao cargo anterior.', '', 'É a volta de quem estava em disponibilidade.', 'É a mudança de lugar.'] },
    { id: 'zb-fcc04', b: 'FCC', tipo: 'ME', s: 'vac', d: 2, k: 'zb-c10', l: ['s36'], pg: '-cccc', q: 'O deslocamento do cargo efetivo, ocupado ou vago, para outro órgão do mesmo Poder é a',
      alt: ['redistribuição.', 'remoção.', 'readaptação.', 'promoção.', 'vacância.'], gab: 0, com: 'Quem muda é o <b>cargo</b>.', ex: ['', 'Ela desloca o servidor no mesmo quadro.', 'Ela trata de limitação de saúde.', 'Ela é a subida na carreira.', 'Ela é a situação do cargo vago.'] },
    { id: 'zb-fcc05', b: 'FCC', tipo: 'ME', s: 'pen', d: 2, k: 'zb-c13', l: ['s130'], pg: 'cccc-', q: 'A pena de suspensão não pode passar de',
      alt: ['10 dias.', '15 dias.', '30 dias.', '60 dias.', '90 dias.'], gab: 4, com: 'Ela pune, por exemplo, a <b>reincidência</b> em falta leve.', ex: ['O limite é maior.', 'É o limite para quem recusa inspeção médica.', 'É o limite para aplicar por sindicância.', 'O limite é maior.', ''] },
    { id: 'zb-fcc06', b: 'FCC', tipo: 'ME', s: 'pad', d: 3, k: 'zb-c15', l: ['s145'], pg: 'c-ccc', q: 'O afastamento preventivo do servidor, no processo disciplinar, pode durar até',
      alt: ['15 dias, sem remuneração.', '60 dias, prorrogáveis por igual prazo, com remuneração.', '60 dias, sem prorrogação e sem remuneração.', '90 dias, com metade da remuneração.', '180 dias, com remuneração.'], gab: 1, com: 'A finalidade é proteger a <b>apuração</b>.', ex: ['O prazo é maior, e há remuneração.', '', 'Há prorrogação e remuneração.', 'Essa metade se parece com a multa da suspensão.', 'O prazo é menor.'] },
    { id: 'zb-fcc07', b: 'FCC', tipo: 'ME', s: 'pen', d: 3, k: 'zb-c11', l: ['s125'], pg: 'ccc-c', q: 'As responsabilidades civil, penal e administrativa do servidor são',
      alt: ['sempre alternativas.', 'decididas pelo mesmo juiz.', 'aplicadas só depois da sentença penal.', 'independentes entre si, e podem se acumular.', 'excluídas pela aposentadoria.'], gab: 3, com: 'Uma mesma conduta pode ter <b>três consequências</b>.', ex: ['Elas podem se somar.', 'Cada área tem a sua autoridade.', 'Não é preciso esperar.', '', 'A aposentadoria pode até ser cassada.'] },
    { id: 'zb-fcc08', b: 'FCC', tipo: 'ME', s: 'vac', d: 1, k: 'zb-c9', l: ['s33'], pg: 'c-ccc', q: 'O cargo fica vago, sem que haja punição, quando o servidor',
      alt: ['é demitido por corrupção.', 'pede exoneração.', 'é removido.', 'é suspenso.', 'recebe advertência.'], gab: 1, com: 'O <b>pedido</b> é do próprio servidor.', ex: ['A demissão é punição.', '', 'Ele continua no cargo.', 'Ele continua no cargo.', 'Ele continua no cargo.'] }
  ]
});
})();
