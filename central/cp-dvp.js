/* Central de Estudos — Contabilidade Pública › DVP, DFC e DMPL. Conteúdo autoral; ids FIXOS. */
(() => {
const L = 'https://www.planalto.gov.br/ccivil_03/leis/l4320.htm', F = 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm';
centralAdd({
  id: 'cp-dvp', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Lei 4.320/1964, arts. 100 e 104, e LC 101/2000, art. 50, II e VI, conferidos no Planalto; MCASP e NBC TSP 11 e 12, em resumo nosso, conferidos em material de estudo; situações próprias',
  resumo: [
    { t: '📊 O que a DVP mostra', ini: 'a DVP conta por que o patrimônio do governo cresceu ou diminuiu no ano.', h: `
      <p><b>Resultado patrimonial = VPA − VPD</b></p>
      <ul><li><b>VPA</b> maior: superávit.</li><li><b>VPD</b> maior: déficit.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ponto</th><th>Regra</th></tr></thead><tbody>
      <tr><td><b>Classes do PCASP</b></td><td><b>3</b> (VPD) e <b>4</b> (VPA)</td></tr>
      <tr><td><b>Compensar VPA com VPD</b></td><td>Em regra, <b>não pode</b></td></tr>
      <tr><td><b>LRF</b></td><td>Destaque para o dinheiro da <b>venda de ativos</b></td></tr></tbody></table></div>
      <p><b>Parece a DRE, mas não é igual:</b> no setor público, o resultado <b>não</b> é indicador de desempenho.</p>` },
    { t: '🧭 Grupos e termos antigos', ini: 'superveniência é algo que surge. Insubsistência é algo que some. Falta ver se isso é bom ou ruim.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Termo</th><th>O que houve</th><th>PL</th></tr></thead><tbody>
      <tr><td>Superveniência <b>do ativo</b></td><td>Surge um bem</td><td><b>Aumenta</b></td></tr>
      <tr><td>Insubsistência <b>do passivo</b></td><td>Some uma dívida</td><td><b>Aumenta</b></td></tr>
      <tr><td>Superveniência <b>do passivo</b></td><td>Surge uma dívida</td><td><b>Diminui</b></td></tr>
      <tr><td>Insubsistência <b>do ativo</b></td><td>Some um bem</td><td><b>Diminui</b></td></tr></tbody></table></div>
      <p><b>Depreciação</b> fica no grupo de VPD “<b>uso de bens, serviços e consumo de capital fixo</b>”.</p>` },
    { t: '💧 DFC: os três fluxos', ini: 'a DFC separa o dinheiro em três partes: o dia a dia, os bens duráveis e as dívidas.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Fluxo</th><th>Entra</th><th>Sai</th></tr></thead><tbody>
      <tr><td><b>Operacional</b></td><td>Tributos, serviços</td><td>Pessoal, fornecedores</td></tr>
      <tr><td><b>Investimento</b></td><td>Venda de bens</td><td>Compra de bens</td></tr>
      <tr><td><b>Financiamento</b></td><td>Empréstimo tomado</td><td>Amortização da dívida</td></tr></tbody></table></div>
      <p><b>Caixa final</b> = caixa inicial + soma dos três fluxos.</p>
      <p><b>Equivalentes de caixa:</b> aplicações de <b>curto prazo</b>, <b>alta liquidez</b> e risco <b>insignificante</b>.</p>` },
    { t: '🧮 DFC: regras do MCASP', ini: 'só entra na DFC o que mexe com dinheiro. Trocar um bem por uma dívida, sem caixa, fica fora.', h: `
      <p><b>Método direto:</b> obrigatório pelo MCASP. A NBC TSP 12 aceita também o indireto, mas incentiva o direto.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Item</th><th>Fluxo no MCASP</th></tr></thead><tbody>
      <tr><td><b>Juros</b> pagos ou recebidos</td><td><b>Operacional</b></td></tr>
      <tr><td><b>Dividendos recebidos</b></td><td><b>Investimento</b></td></tr>
      <tr><td><b>Dividendos pagos</b></td><td><b>Financiamento</b></td></tr></tbody></table></div>
      <p><b>Sem movimento de caixa?</b> Fica fora da DFC e vai para as <b>notas explicativas</b>.</p>` },
    { t: '📝 DMPL e notas explicativas', ini: 'a DMPL mostra o caminho do patrimônio líquido no ano. As notas explicam o que os quadros não dizem.', h: `
      <p><b>DMPL:</b> mostra a evolução do <b>patrimônio líquido</b>.</p>
      <ul><li><b>Obrigatória:</b> estatais dependentes que sejam <b>sociedades anônimas</b>.</li><li><b>Facultativa:</b> demais órgãos e entidades.</li></ul>
      <p><b>Notas explicativas:</b> são <b>parte integrante</b> das demonstrações.</p>
      <p><b>Cuidado:</b> mudar o <b>método de avaliação</b> é mudar a <b>política contábil</b>, e não a estimativa.</p>` }
  ],
  bizus: ['VPA menos VPD: esse é o resultado.', 'Dívida que some, alegria no PL.', 'Dia a dia, bens e dívidas: três fluxos.', 'Dividendo que vem é investimento; o que vai é financiamento.', 'DMPL obriga estatal dependente S.A.'],
  jogos: [
    { id: 'vd-j1', tipo: 'liga', t: 'Entra no resultado patrimonial?', op: ['Entra', 'Não entra'], itens: [
      { q: 'Depreciação do período', r: 0, e: 'É VPD.' }, { q: 'Empréstimo obtido', r: 1, e: 'Entra dinheiro e nasce uma dívida: é variação qualitativa.' }] },
    { id: 'vd-j2', tipo: 'liga', t: 'O que acontece com o PL?', op: ['Aumenta', 'Diminui'], itens: [
      { q: 'Insubsistência do passivo', r: 0, e: 'Uma dívida desapareceu.' }, { q: 'Insubsistência do ativo', r: 1, e: 'Um bem desapareceu.' }] },
    { id: 'vd-j3', tipo: 'liga', t: 'Qual é o fluxo?', op: ['Operacional', 'Investimento', 'Financiamento'], itens: [
      { q: 'Pagamento de pessoal', r: 0, e: 'É a atividade do dia a dia.' }, { q: 'Compra de um prédio', r: 1, e: 'É ativo de longo prazo.' }, { q: 'Amortização da dívida', r: 2, e: 'Mexe com o endividamento.' }] },
    { id: 'vd-j4', tipo: 'liga', t: 'Qual fluxo no MCASP?', op: ['Operacional', 'Investimento', 'Financiamento'], itens: [
      { q: 'Juros pagos', r: 0, e: 'Eles entram no resultado do período.' }, { q: 'Dividendos recebidos', r: 1, e: 'São retorno de um investimento.' }, { q: 'Dividendos pagos', r: 2, e: 'São custo de obter recursos.' }] },
    { id: 'vd-j5', tipo: 'liga', t: 'A DMPL é obrigatória?', op: ['Obrigatória', 'Facultativa'], itens: [
      { q: 'Estatal dependente que é S.A.', r: 0, e: 'É o único caso obrigatório.' }, { q: 'Autarquia', r: 1, e: 'Ela pode elaborar, se quiser.' }] }
  ],
  fonte: {
    v104: { r: 'Lei 4.320/1964, art. 104', u: L, t: 'Artigo 104. A Demonstração das Variações Patrimoniais evidenciará as <b>alterações verificadas no patrimônio</b>, <b>resultantes ou independentes</b> da execução orçamentária, e indicará o <b>resultado patrimonial</b> do exercício.' },
    v100: { r: 'Lei 4.320/1964, art. 100', u: L, t: 'Artigo 100 As alterações da situação líquida patrimonial, que abrangem os resultados da execução orçamentária, bem como as variações independentes dessa execução e as <b>superveniências e insubsistências ativas e passivas</b>, constituirão elementos da conta patrimonial.' },
    v50: { r: 'LC 101/2000 (LRF), art. 50, II e VI', u: F, t: 'Artigo 50. Além de obedecer às demais normas de contabilidade pública, a escrituração das contas públicas observará as seguintes:<br>II - a despesa e a assunção de compromisso serão registradas segundo o <b>regime de competência</b>, apurando-se, em caráter complementar, o resultado dos <b>fluxos financeiros pelo regime de caixa</b>;<br>VI - a demonstração das variações patrimoniais dará destaque à <b>origem e ao destino</b> dos recursos provenientes da <b>alienação de ativos</b>.' }
  },
  lei: [['v104', 'v50'], ['v100'], [], [], []],
  subs: [['dvp', 'DVP e resultado patrimonial'], ['var', 'Grupos e termos antigos'], ['dfc', 'DFC: os três fluxos'], ['met', 'DFC: regras do MCASP'], ['dmp', 'DMPL e notas explicativas']],
  tec: [],
  cards: [
    { id: 'vd-c1', f: 'O que a DVP evidencia?', v: 'As <b>alterações no patrimônio</b> e o <b>resultado patrimonial</b>' },
    { id: 'vd-c2', f: 'Como se apura o resultado patrimonial?', v: '<b>VPA − VPD</b>' },
    { id: 'vd-c3', f: 'Classes do PCASP usadas na DVP?', v: '• <b>3</b>: VPD<br>• <b>4</b>: VPA' },
    { id: 'vd-c4', f: 'VPA e VPD podem ser compensadas?', v: 'Em regra, <b>não</b>' },
    { id: 'vd-c5', f: 'Resultado patrimonial mede desempenho?', v: '<b>Não</b><br>Mostra quanto o patrimônio mudou' },
    { id: 'vd-c6', f: 'Superveniência × insubsistência?', v: '• Superveniência: algo <b>surge</b><br>• Insubsistência: algo <b>some</b>' },
    { id: 'vd-c7', f: 'Insubsistência do passivo?', v: 'Some uma dívida<br>O PL <b>aumenta</b>' },
    { id: 'vd-c8', f: 'Quais são os três fluxos da DFC?', v: '• <b>Operacional</b><br>• <b>Investimento</b><br>• <b>Financiamento</b>' },
    { id: 'vd-c9', f: 'Compra e venda de imobilizado na DFC?', v: 'Fluxo de <b>investimento</b>' },
    { id: 'vd-c10', f: 'Empréstimo tomado: principal × juros?', v: 'No MCASP:<br>• Principal: <b>financiamento</b><br>• Juros: <b>operacional</b>' },
    { id: 'vd-c11', f: 'Dividendos na DFC, pelo MCASP?', v: '• Recebidos: <b>investimento</b><br>• Pagos: <b>financiamento</b>' },
    { id: 'vd-c12', f: 'Método da DFC no MCASP?', v: '<b>Direto</b>, obrigatório' },
    { id: 'vd-c13', f: 'Compra de bem sem mexer no caixa?', v: 'Fora da DFC<br>Vai para as <b>notas</b>' },
    { id: 'vd-c14', f: 'Quem é obrigado a elaborar a DMPL?', v: 'Estatal <b>dependente</b> que seja <b>S.A.</b>' },
    { id: 'vd-c15', f: 'Notas explicativas integram as demonstrações?', v: '<b>Sim</b>, são parte integrante' },
    { id: 'vd-c16', f: 'Mudar o método de avaliação é o quê?', v: 'Mudança de <b>política contábil</b>' },
    { id: 'vd-c17', f: 'O que são equivalentes de caixa?', v: 'Aplicações de:<br>• <b>curto prazo</b><br>• <b>alta liquidez</b><br>• risco <b>insignificante</b>' },
    { id: 'vd-c18', f: 'Destaque que a LRF exige na DVP?', v: 'Origem e destino do dinheiro da <b>alienação de ativos</b>' },
    { id: 'vd-c19', f: 'Em que grupo da DVP fica a depreciação?', v: 'Uso de bens, serviços e <b>consumo de capital fixo</b>' }
  ],
  questoes: [
    { id: 'vd-ce01', b: 'Cebraspe', tipo: 'CE', s: 'dvp', d: 2, k: 'vd-c3', q: 'A Demonstração das Variações Patrimoniais é elaborada com as contas das classes 3 e 4 do Plano de Contas Aplicado ao Setor Público.', gab: 'C', com: 'A classe <b>3</b> traz as diminutivas e a <b>4</b>, as aumentativas.' },
    { id: 'vd-ce02', b: 'Cebraspe', tipo: 'CE', s: 'dvp', d: 3, k: 'vd-c5', pg: 'x', q: 'No setor público, o resultado patrimonial é um indicador de desempenho equivalente ao lucro das empresas.', gab: 'E', x: ['é', 'não é'], com: '<b>O correto seria:</b> ele mostra quanto o serviço prestado <b>alterou o patrimônio</b>. O fim do Estado não é o lucro.' },
    { id: 'vd-ce03', b: 'Cebraspe', tipo: 'CE', s: 'var', d: 3, k: 'vd-c7', l: ['v100'], pg: 'i', q: 'O cancelamento de uma dívida do ente, por perdão do credor, diminui o patrimônio líquido.', gab: 'E', x: ['diminui', 'aumenta'], com: '<b>O correto seria:</b> é uma <b>insubsistência do passivo</b>: a dívida desaparece.' },
    { id: 'vd-ce04', b: 'Cebraspe', tipo: 'CE', s: 'dfc', d: 2, k: 'vd-c9', q: 'O dinheiro recebido com a venda de um prédio público integra o fluxo de caixa das atividades de investimento.', gab: 'C', com: 'Compra e venda de ativos de <b>longo prazo</b> ficam nesse fluxo.' },
    { id: 'vd-ce05', b: 'Cebraspe', tipo: 'CE', s: 'met', d: 3, k: 'vd-c11', pg: 'c', q: 'Segundo o MCASP, os dividendos pagos pela entidade são classificados no fluxo de caixa das atividades de investimento.', gab: 'E', x: ['de investimento', 'de financiamento'], com: '<b>O correto seria:</b> eles são custo de <b>obter recursos</b>. Os dividendos recebidos é que ficam em investimento.' },
    { id: 'vd-ce06', b: 'Cebraspe', tipo: 'CE', s: 'met', d: 3, k: 'vd-c13', q: 'A aquisição de um equipamento em troca da assunção direta de uma dívida, sem uso de caixa, não aparece na Demonstração dos Fluxos de Caixa.', gab: 'C', com: 'A operação deve ser divulgada em <b>nota explicativa</b>.' },
    { id: 'vd-ce07', b: 'Cebraspe', tipo: 'CE', s: 'dmp', d: 2, k: 'vd-c15', q: 'As notas explicativas são consideradas parte integrante das demonstrações contábeis.', gab: 'C', com: 'Elas trazem informações que os <b>quadros</b> não mostram.' },
    { id: 'vd-ce08', b: 'Cebraspe', tipo: 'CE', s: 'dmp', d: 3, k: 'vd-c14', pg: 'r', q: 'Para as autarquias, a elaboração da Demonstração das Mutações do Patrimônio Líquido é obrigatória.', gab: 'E', x: ['obrigatória', 'facultativa'], com: '<b>O correto seria:</b> a obrigação é da <b>estatal dependente</b> que seja sociedade anônima.' },
    { id: 'vd-ce09', b: 'Cebraspe', tipo: 'CE', s: 'dfc', d: 2, k: 'vd-c17', pg: 't', q: 'São equivalentes de caixa as aplicações financeiras de curto prazo, de alta liquidez e com risco relevante de mudança de valor.', gab: 'E', x: ['relevante', 'insignificante'], com: '<b>O correto seria:</b> quem oscila muito, como uma <b>ação</b>, não funciona como dinheiro em caixa.' },
    { id: 'vd-fgv01', b: 'FGV', tipo: 'ME', s: 'dvp', d: 3, k: 'vd-c2', pg: 'k-kkk', q: 'Em um exercício, um município registrou: impostos lançados, R$ 400.000,00; transferências recebidas, R$ 150.000,00; pessoal, R$ 300.000,00; depreciação, R$ 50.000,00; juros da dívida, R$ 30.000,00; empréstimo obtido, R$ 200.000,00; e compra de imóvel à vista, R$ 100.000,00. O resultado patrimonial foi um superávit de:',
      alt: ['R$ 70.000,00;', 'R$ 170.000,00;', 'R$ 200.000,00;', 'R$ 220.000,00;', 'R$ 370.000,00.'], gab: 1, com: 'VPA de 550 menos VPD de 380 = <b>170 mil</b>. Empréstimo e compra de imóvel são qualitativos.', ex: ['Subtraiu a compra do imóvel.', '', 'Esqueceu os juros.', 'Esqueceu a depreciação.', 'Somou o empréstimo.'] },
    { id: 'vd-fgv02', b: 'FGV', tipo: 'ME', s: 'dfc', d: 3, k: 'vd-c10', pg: 'kkk-k', q: 'No ano, um ente recebeu R$ 500.000,00 de tributos e R$ 100.000,00 de um empréstimo. Pagou R$ 280.000,00 de pessoal, R$ 20.000,00 de juros, R$ 60.000,00 de amortização da dívida e R$ 90.000,00 na compra de equipamentos. Segundo o MCASP, o fluxo de caixa líquido das atividades operacionais foi de:',
      alt: ['R$ 110.000,00;', 'R$ 140.000,00;', 'R$ 150.000,00;', 'R$ 200.000,00;', 'R$ 220.000,00.'], gab: 3, com: '500 − 280 − 20 = <b>200 mil</b>. Juros são operacionais; a amortização é financiamento.', ex: ['Incluiu a compra de equipamentos.', 'Incluiu a amortização da dívida.', 'Somou os três fluxos.', '', 'Não descontou os juros.'] },
    { id: 'vd-fgv03', b: 'FGV', tipo: 'ME', s: 'dfc', d: 2, k: 'vd-c8', pg: 'kkk-k', q: 'Um estado começou o ano com R$ 40 milhões em caixa. A atividade operacional gerou R$ 120 milhões, a de investimento consumiu R$ 90 milhões e a de financiamento gerou R$ 30 milhões. O caixa no fim do ano foi de:',
      alt: ['R$ 20 milhões;', 'R$ 60 milhões;', 'R$ 70 milhões;', 'R$ 100 milhões;', 'R$ 280 milhões.'], gab: 3, com: '40 + 120 − 90 + 30 = <b>100 milhões</b>.', ex: ['Subtraiu o caixa inicial.', 'Esqueceu o caixa inicial.', 'Esqueceu o financiamento.', '', 'Somou o investimento em vez de subtrair.'] },
    { id: 'vd-fgv04', b: 'FGV', tipo: 'ME', s: 'var', d: 3, k: 'vd-c7', l: ['v100'], pg: '-iicc', q: 'Um banco perdoou uma dívida que um município tinha com ele. Nos termos tradicionais da contabilidade pública, o fato é uma:',
      alt: ['insubsistência do passivo, que aumenta o patrimônio líquido;', 'insubsistência do ativo, que diminui o patrimônio líquido;', 'superveniência do passivo, que diminui o patrimônio líquido;', 'superveniência do ativo, que aumenta o patrimônio líquido;', 'variação qualitativa, que não altera o patrimônio líquido.'], gab: 0, com: 'Uma dívida <b>desapareceu</b>, e isso é bom para o município.', ex: ['', 'Nenhum bem do município desapareceu.', 'Ela seria o surgimento de uma dívida.', 'Não surgiu um bem novo.', 'O passivo cai sem que o ativo caia.'] },
    { id: 'vd-fgv05', b: 'FGV', tipo: 'ME', s: 'met', d: 3, k: 'vd-c13', pg: 'xxx-x', q: 'Uma autarquia trocou um terreno seu por um prédio de mesmo valor, sem usar dinheiro. Quanto à Demonstração dos Fluxos de Caixa, a troca:',
      alt: ['aparece como entrada e saída de investimento;', 'aparece como fluxo operacional;', 'aparece como fluxo de financiamento;', 'fica fora dela e deve ser divulgada em nota explicativa;', 'fica fora dela e dispensa qualquer divulgação.'], gab: 3, com: 'Só entra na DFC o que <b>movimenta caixa</b>.', ex: ['Não houve entrada nem saída de caixa.', 'Não houve movimento de caixa.', 'Não houve caixa nem mudança na dívida.', '', 'A operação deve ser divulgada em nota.'] },
    { id: 'vd-fgv06', b: 'FGV', tipo: 'ME', s: 'dfc', d: 3, k: 'vd-c17', pg: 'kk-kk', q: 'No fim do ano, um município tinha: R$ 10.000,00 em espécie; R$ 90.000,00 em conta bancária livre; R$ 50.000,00 em aplicação de curto prazo, alta liquidez e risco insignificante; R$ 200.000,00 em ações; e R$ 30.000,00 em tributos a receber. O total de caixa e equivalentes de caixa é de:',
      alt: ['R$ 60.000,00;', 'R$ 100.000,00;', 'R$ 150.000,00;', 'R$ 180.000,00;', 'R$ 350.000,00.'], gab: 2, com: '10 + 90 + 50 = <b>150 mil</b>.', ex: ['Esqueceu a conta bancária.', 'Esqueceu a aplicação de curto prazo.', '', 'Incluiu os tributos a receber.', 'Incluiu as ações.'] },
    { id: 'vd-fgv07', b: 'FGV', tipo: 'ME', s: 'dmp', d: 3, k: 'vd-c16', pg: 'c-xxx', q: 'Uma entidade pública deixou de avaliar as saídas de estoque pelo critério “primeiro a entrar, primeiro a sair” e passou a usar o custo médio ponderado. Essa mudança é:',
      alt: ['de estimativa contábil, a ser divulgada em nota;', 'de política contábil, a ser divulgada em nota;', 'de política contábil, sem necessidade de divulgação;', 'de estimativa contábil, sem necessidade de divulgação;', 'correção de erro de exercício anterior.'], gab: 1, com: 'Mudou o <b>método</b> de avaliação, e não um cálculo de valor provável.', ex: ['Trocar o método é mudar a política.', '', 'A mudança deve ser divulgada.', 'É política contábil e deve ser divulgada.', 'O critério anterior não era um erro.'] },
    { id: 'vd-fcc01', b: 'FCC', tipo: 'ME', s: 'dvp', d: 2, k: 'vd-c1', l: ['v104'], pg: 'xxxx-', q: 'De acordo com a Lei nº 4.320/1964, a Demonstração das Variações Patrimoniais evidencia as alterações no patrimônio',
      alt: ['apenas quando resultantes da execução orçamentária.', 'apenas quando independentes da execução orçamentária.', 'somente quando houver saída de dinheiro.', 'previstas na lei orçamentária para o ano seguinte.', 'resultantes ou independentes da execução orçamentária.'], gab: 4, com: 'Ela também indica o <b>resultado patrimonial</b> do exercício.', ex: ['As independentes também aparecem.', 'As resultantes também aparecem.', 'A depreciação, por exemplo, não tem saída de dinheiro.', 'Ela mostra o que já ocorreu.', ''] },
    { id: 'vd-fcc02', b: 'FCC', tipo: 'ME', s: 'dvp', d: 3, k: 'vd-c4', pg: 'rr-rr', q: 'Na elaboração da Demonstração das Variações Patrimoniais, os itens de variação aumentativa e diminutiva',
      alt: ['são compensados quando têm valores iguais.', 'devem ser sempre compensados.', 'não devem ser compensados, salvo exigência ou permissão de norma específica.', 'são compensados no fim de cada mês.', 'nunca podem ser compensados, nem se a norma exigir.'], gab: 2, com: 'Mostrar só a <b>diferença</b> esconderia informação do leitor.', ex: ['Valor igual não autoriza a compensação.', 'A regra é a apresentação separada.', '', 'Não existe essa regra.', 'A norma específica pode exigir ou permitir.'] },
    { id: 'vd-fcc03', b: 'FCC', tipo: 'ME', s: 'dvp', d: 2, k: 'vd-c18', l: ['v50'], pg: '-mmmm', q: 'Conforme a Lei de Responsabilidade Fiscal, a demonstração das variações patrimoniais dará destaque à origem e ao destino dos recursos provenientes',
      alt: ['da alienação de ativos.', 'da arrecadação de impostos.', 'da contratação de pessoal.', 'da antecipação de receita orçamentária.', 'da cobrança de multas de trânsito.'], gab: 0, com: 'A regra ajuda a vigiar o uso do dinheiro da venda do <b>patrimônio</b>.', ex: ['', 'A lei não cita impostos nesse ponto.', 'Pessoal é gasto, e não fonte de recursos.', 'A lei não cita essa operação nesse ponto.', 'A lei não cita multas nesse ponto.'] },
    { id: 'vd-fcc04', b: 'FCC', tipo: 'ME', s: 'var', d: 2, k: 'vd-c6', l: ['v100'], pg: 'ccc-c', q: 'Um incêndio destruiu um veículo oficial sem seguro. Nos termos tradicionais da contabilidade pública, houve',
      alt: ['superveniência do ativo.', 'superveniência do passivo.', 'insubsistência do passivo.', 'insubsistência do ativo.', 'mutação ativa.'], gab: 3, com: 'Um bem <b>desapareceu</b>, e o patrimônio líquido caiu.', ex: ['Seria o surgimento de um bem.', 'Seria o surgimento de uma dívida.', 'Seria o desaparecimento de uma dívida.', '', 'Seria, por exemplo, a compra de um bem.'] },
    { id: 'vd-fcc05', b: 'FCC', tipo: 'ME', s: 'var', d: 3, k: 'vd-c19', pg: 'c-ccc', q: 'Na estrutura do MCASP, a depreciação do período aparece na Demonstração das Variações Patrimoniais no grupo',
      alt: ['pessoal e encargos.', 'uso de bens, serviços e consumo de capital fixo.', 'variações patrimoniais diminutivas financeiras.', 'desvalorização e perda de ativos.', 'transferências e delegações concedidas.'], gab: 1, com: 'Ficam nele também as diárias e o <b>material de consumo</b>.', ex: ['Reúne a remuneração e os encargos do pessoal.', '', 'Reúne juros e descontos concedidos, entre outros.', 'Reúne, por exemplo, a redução ao valor recuperável.', 'Reúne valores repassados a outros.'] },
    { id: 'vd-fcc06', b: 'FCC', tipo: 'ME', s: 'dfc', d: 1, k: 'vd-c8', pg: 'mmmm-', q: 'A Demonstração dos Fluxos de Caixa classifica os fluxos em atividades',
      alt: ['correntes, de capital e extraorçamentárias.', 'orçamentárias, patrimoniais e de controle.', 'aumentativas, diminutivas e qualitativas.', 'financeiras, permanentes e compensadas.', 'operacionais, de investimento e de financiamento.'], gab: 4, com: 'Juntos, eles explicam a <b>variação do caixa</b> no período.', ex: ['É linguagem do orçamento.', 'São as naturezas da informação do PCASP.', 'É classificação das variações patrimoniais.', 'Lembra os grupos do balanço na Lei 4.320.', ''] },
    { id: 'vd-fcc07', b: 'FCC', tipo: 'ME', s: 'met', d: 3, k: 'vd-c12', pg: 'xx-xx', q: 'Segundo o MCASP, a Demonstração dos Fluxos de Caixa deve ser elaborada pelo método',
      alt: ['indireto, para todos os entes.', 'direto ou indireto, à escolha do ente.', 'direto, para todos os entes da Federação.', 'direto, só para a União.', 'indireto, só para os municípios pequenos.'], gab: 2, com: 'O padrão único facilita a <b>consolidação</b> das contas dos entes.', ex: ['O manual escolheu o direto.', 'Essa abertura é da NBC TSP 12, não do MCASP.', '', 'A regra alcança todos os entes.', 'Não existe essa separação.'] },
    { id: 'vd-fcc08', b: 'FCC', tipo: 'ME', s: 'dmp', d: 2, k: 'vd-c14', pg: '-xxxx', q: 'A Demonstração das Mutações do Patrimônio Líquido é obrigatória para as',
      alt: ['empresas estatais dependentes constituídas como sociedades anônimas.', 'secretarias estaduais.', 'fundações públicas municipais.', 'autarquias federais.', 'prefeituras de capitais.'], gab: 0, com: 'Para os demais órgãos e entidades, ela é <b>facultativa</b>.', ex: ['', 'Para elas, é facultativa.', 'Para elas, é facultativa.', 'Para elas, é facultativa.', 'Para elas, é facultativa.'] }
  ]
});
})();
