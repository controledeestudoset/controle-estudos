/* Central de Estudos — Administração Financeira e Orçamentária › Despesa pública. Conteúdo autoral; ids FIXOS. */
(() => {
const L = 'https://www.planalto.gov.br/ccivil_03/leis/l4320.htm';
centralAdd({
  id: 'afo-despesa', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Lei 4.320/1964, arts. 12 e 58 a 64, conferidos no Planalto; classificações institucional, funcional e programática (MTO e Portaria 42/1999), em resumo nosso, conferidas em material de estudo; situações próprias',
  resumo: [
    { t: '🏢 Quem gasta e em que área', ini: 'cada gasto tem um endereço. Ele diz quem gasta e em que assunto.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Classificação</th><th>Responde</th><th>Partes</th></tr></thead><tbody>
      <tr><td><b>Institucional</b></td><td><b>Quem</b> é o responsável?</td><td>Órgão e unidade orçamentária</td></tr>
      <tr><td><b>Funcional</b></td><td>Em que <b>área</b>?</td><td>Função e subfunção</td></tr></tbody></table></div>
      <p><b>Função:</b> a área maior, como Saúde. <b>Subfunção:</b> uma parte dela, como Atenção Básica.</p>
      <p><b>A funcional é igual</b> para União, Estados, DF e Municípios. Assim, dá para somar os gastos do país todo.</p>` },
    { t: '🎯 Programa e ações', ini: 'programa é um conjunto de ações para resolver um problema.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ação</th><th>Marca</th><th>Exemplo</th></tr></thead><tbody>
      <tr><td><b>Projeto</b></td><td>Tem <b>fim</b>; cria ou melhora algo</td><td>Construir uma escola</td></tr>
      <tr><td><b>Atividade</b></td><td>É <b>contínua</b>; mantém o serviço</td><td>Limpar as escolas</td></tr>
      <tr><td><b>Operação especial</b></td><td><b>Não gera</b> produto nem serviço</td><td>Pagar dívida e sentença judicial</td></tr></tbody></table></div>` },
    { t: '🧾 Natureza da despesa', ini: 'aqui se pergunta o que se compra e que efeito isso tem.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Corrente</th><th>De capital</th></tr></thead><tbody>
      <tr><td>Pessoal e encargos</td><td><b>Investimentos</b></td></tr>
      <tr><td><b>Juros</b> da dívida</td><td><b>Inversões financeiras</b></td></tr>
      <tr><td>Material de consumo e serviços</td><td><b>Amortização</b> da dívida</td></tr></tbody></table></div>
      <p><b>Investimento:</b> cria algo <b>novo</b>. Ex.: obra, equipamento.</p>
      <p><b>Inversão financeira:</b> compra o que <b>já existe</b>. Ex.: prédio já em uso.</p>
      <p><b>Cuidado:</b> o imóvel necessário para fazer uma <b>obra</b> é <b>investimento</b>.</p>` },
    { t: '🪜 Estágios', ini: 'o gasto também dá passos: reservar, conferir e pagar.', h: `
      <ul><li><b>1. Fixação:</b> a lei autoriza o gasto.</li><li><b>2. Empenho:</b> a autoridade <b>cria a obrigação</b> de pagamento.</li><li><b>3. Liquidação:</b> confere-se se o credor <b>tem direito</b>, com contrato, nota de empenho e prova da entrega.</li><li><b>4. Pagamento:</b> o credor recebe.</li></ul>
      <p><b>Ordem de pagamento:</b> é o <b>despacho</b> da autoridade que manda pagar.</p>
      <p><b>Nunca:</b> despesa <b>sem prévio empenho</b>, nem pagamento <b>antes da liquidação</b>.</p>` },
    { t: '📌 Tipos de empenho', ini: 'empenhar é separar parte do dinheiro autorizado para uma conta que virá.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tipo</th><th>Quando</th><th>Exemplo</th></tr></thead><tbody>
      <tr><td><b>Ordinário</b></td><td>Valor certo, pago de <b>uma vez</b></td><td>Compra de uma mesa</td></tr>
      <tr><td><b>Estimativa</b></td><td>Valor <b>não se sabe</b> antes</td><td>Conta de luz</td></tr>
      <tr><td><b>Global</b></td><td>Valor certo, pago em <b>parcelas</b></td><td>Aluguel do ano</td></tr></tbody></table></div>
      <p><b>Limite:</b> o empenho não passa do <b>crédito concedido</b>.</p>
      <p><b>Nota de empenho</b> é o documento. A lei pode dispensar a <b>nota</b> em casos especiais; o <b>empenho</b>, não.</p>` }
  ],
  bizus: ['Institucional: quem. Funcional: onde.', 'Projeto acaba; atividade continua.', 'Novo é investimento; pronto é inversão.', 'Empenha, liquida, paga.', 'Dispensa-se a nota, não o empenho.'],
  jogos: [
    { id: 'wd-j1', tipo: 'liga', t: 'Qual é a classificação?', op: ['Institucional', 'Funcional'], itens: [
      { q: 'Ministério da Educação', r: 0, e: 'Mostra quem gasta.' }, { q: 'Área de Educação', r: 1, e: 'Mostra em que assunto se gasta.' }] },
    { id: 'wd-j2', tipo: 'liga', t: 'Que ação é essa?', op: ['Projeto', 'Atividade', 'Operação especial'], itens: [
      { q: 'Construir uma ponte', r: 0, e: 'Tem fim e cria algo.' }, { q: 'Manter o posto de saúde aberto', r: 1, e: 'É contínua.' }, { q: 'Amortizar a dívida', r: 2, e: 'Não gera produto nem serviço.' }] },
    { id: 'wd-j3', tipo: 'liga', t: 'Investimento ou inversão?', op: ['Investimento', 'Inversão financeira'], itens: [
      { q: 'Comprar prédio já em uso', r: 1, e: 'O bem já existia.' }, { q: 'Construir um prédio', r: 0, e: 'Cria um bem novo.' }] },
    { id: 'wd-j4', tipo: 'liga', t: 'Qual é o estágio?', op: ['Empenho', 'Liquidação', 'Pagamento'], itens: [
      { q: 'Conferir se o material chegou', r: 1, e: 'Verifica o direito do credor.' }, { q: 'Criar a obrigação de pagar', r: 0, e: 'Vem antes de tudo.' }, { q: 'Transferir o dinheiro ao credor', r: 2, e: 'É o último passo.' }] },
    { id: 'wd-j5', tipo: 'liga', t: 'Qual é o tipo de empenho?', op: ['Ordinário', 'Estimativa', 'Global'], itens: [
      { q: 'Conta de água', r: 1, e: 'O valor muda a cada mês.' }, { q: 'Contrato de vigilância com 12 parcelas certas', r: 2, e: 'Valor certo e parcelado.' }, { q: 'Uma cadeira, paga de uma vez', r: 0, e: 'Valor certo e pagamento único.' }] }
  ],
  fonte: {
    d12: { r: 'Lei 4.320/1964, art. 12, §§ 1º, 4º, 5º, I, e 6º', u: L, t: 'Artigo 12 […] § 1º Classificam-se como <b>Despesas de Custeio</b> as dotações para <b>manutenção de serviços</b> anteriormente criados, inclusive as destinadas a atender a obras de conservação e adaptação de bens imóveis.<br>§ 4º Classificam-se como <b>investimentos</b> as dotações para o planejamento e a execução de <b>obras</b>, inclusive as destinadas à aquisição de imóveis considerados <b>necessários à realização destas</b> últimas, bem como para […] aquisição de instalações, <b>equipamentos e material permanente</b> […].<br>§ 5º Classificam-se como <b>Inversões Financeiras</b> as dotações destinadas a: I - aquisição de imóveis, ou de bens de capital <b>já em utilização</b>; […]<br>§ 6º São <b>Transferências de Capital</b> […] as dotações para <b>amortização da dívida pública</b>.' },
    d60: { r: 'Lei 4.320/1964, arts. 58, 59, caput, e 60', u: L, t: 'Artigo 58. O <b>empenho</b> de despesa é o ato emanado de autoridade competente que <b>cria para o Estado obrigação de pagamento</b> pendente ou não de implemento de condição.<br>Artigo 59 - O empenho da despesa <b>não poderá exceder o limite dos créditos concedidos</b>.<br>Artigo 60. É <b>vedada a realização de despesa sem prévio empenho</b>.<br>§ 1º Em casos especiais previstos na legislação específica será dispensada a emissão da <b>nota</b> de empenho.<br>§ 2º Será feito por <b>estimativa</b> o empenho da despesa cujo montante não se possa determinar.<br>§ 3º É permitido o empenho <b>global</b> de despesas contratuais e outras, <b>sujeitas a parcelamento</b>.' },
    d63: { r: 'Lei 4.320/1964, arts. 62, 63, caput e § 2º, e 64, caput', u: L, t: 'Artigo 62. O pagamento da despesa só será efetuado quando ordenado <b>após sua regular liquidação</b>.<br>Artigo 63. A <b>liquidação</b> da despesa consiste na <b>verificação do direito adquirido pelo credor</b> tendo por base os títulos e documentos comprobatórios do respectivo crédito.<br>§ 2º A liquidação da despesa por fornecimentos feitos ou serviços prestados terá por base: I - o <b>contrato</b>, ajuste ou acôrdo respectivo; II - a <b>nota de empenho</b>; III - os <b>comprovantes da entrega</b> do material ou da prestação efetiva do serviço.<br>Artigo 64. A <b>ordem de pagamento</b> é o <b>despacho</b> exarado por autoridade competente, determinando que a despesa seja paga.' }
  },
  lei: [[], [], ['d12'], ['d63'], ['d60']],
  subs: [['cls', 'Quem gasta e em que área'], ['prg', 'Programa e ações'], ['nat', 'Natureza da despesa'], ['est', 'Estágios'], ['emp', 'Tipos de empenho']],
  tec: [],
  cards: [
    { id: 'wd-c1', f: 'O que mostra a classificação institucional?', v: '<b>Quem</b> gasta: órgão e unidade' },
    { id: 'wd-c2', f: 'O que mostra a classificação funcional?', v: 'Em que <b>área</b> se gasta' },
    { id: 'wd-c3', f: 'Função × subfunção?', v: '• Função: área <b>maior</b><br>• Subfunção: <b>parte</b> dela' },
    { id: 'wd-c4', f: 'Quem usa a classificação funcional?', v: '<b>Todos</b> os entes' },
    { id: 'wd-c5', f: 'O que é projeto?', v: 'Ação com <b>fim</b>, que cria ou melhora algo' },
    { id: 'wd-c6', f: 'O que é atividade?', v: 'Ação <b>contínua</b>, que mantém o serviço' },
    { id: 'wd-c7', f: 'O que é operação especial?', v: 'Gasto que <b>não gera</b> produto nem serviço' },
    { id: 'wd-c8', f: 'Quais são os estágios da despesa?', v: '1. Fixação<br>2. Empenho<br>3. Liquidação<br>4. Pagamento' },
    { id: 'wd-c9', f: 'Pode dispensar o empenho?', v: '<b>Não</b><br>Só a <b>nota</b>, em casos especiais' },
    { id: 'wd-c10', f: 'O que é liquidação?', v: 'Verificar o <b>direito do credor</b>' },
    { id: 'wd-c11', f: 'Pode pagar antes de liquidar?', v: 'Em regra, <b>não</b>' },
    { id: 'wd-c12', f: 'O que é ordem de pagamento?', v: '<b>Despacho</b> que manda pagar' },
    { id: 'wd-c13', f: 'Empenho por estimativa?', v: 'Quando <b>não se sabe</b> o valor antes' },
    { id: 'wd-c14', f: 'Empenho global?', v: 'Valor certo, em <b>parcelas</b>' },
    { id: 'wd-c15', f: 'Qual é o limite do empenho?', v: 'O <b>crédito concedido</b>' },
    { id: 'wd-c16', f: 'Investimento × inversão financeira?', v: '• Investimento: <b>novo</b><br>• Inversão: <b>já existe</b>' },
    { id: 'wd-c17', f: 'Juros × amortização da dívida?', v: '• Juros: <b>corrente</b><br>• Amortização: <b>capital</b>' },
    { id: 'wd-c18', f: 'Salários são despesa corrente ou de capital?', v: '<b>Corrente</b>' },
    { id: 'wd-c19', f: 'Liquidada e não paga: como calcular?', v: 'Liquidado <b>−</b> pago' }
  ],
  questoes: [
    { id: 'wd-ce01', b: 'Cebraspe', tipo: 'CE', s: 'cls', d: 2, k: 'wd-c1', pg: 't', q: 'A classificação institucional da despesa mostra a área de governo em que se gasta.', gab: 'E', x: ['a área de governo em que se gasta', 'o órgão e a unidade responsáveis pelo gasto'], com: '<b>O correto seria:</b> a área de governo aparece na classificação <b>funcional</b>.' },
    { id: 'wd-ce02', b: 'Cebraspe', tipo: 'CE', s: 'prg', d: 2, k: 'wd-c5', q: 'A construção de uma escola é exemplo de projeto, pois tem prazo para terminar e amplia a ação do governo.', gab: 'C', com: 'Projeto tem <b>fim</b>; atividade é contínua.' },
    { id: 'wd-ce03', b: 'Cebraspe', tipo: 'CE', s: 'emp', d: 3, k: 'wd-c9', l: ['d60'], q: 'Em casos especiais previstos em lei, pode-se dispensar a emissão da nota de empenho, mas não o próprio empenho.', gab: 'C', com: 'A nota é só o <b>documento</b>.' },
    { id: 'wd-ce04', b: 'Cebraspe', tipo: 'CE', s: 'est', d: 2, k: 'wd-c11', l: ['d63'], pg: 'i', q: 'O pagamento da despesa deve ser ordenado antes de sua regular liquidação.', gab: 'E', x: ['antes', 'depois'], com: '<b>O correto seria:</b> primeiro se confere o <b>direito do credor</b>.' },
    { id: 'wd-ce05', b: 'Cebraspe', tipo: 'CE', s: 'nat', d: 3, k: 'wd-c16', l: ['d12'], pg: 't', q: 'A compra de um prédio já em uso, para instalar uma repartição, classifica-se como investimento.', gab: 'E', x: ['investimento', 'inversão financeira'], com: '<b>O correto seria:</b> o investimento cria um bem <b>novo</b> ou se liga a uma obra.' },
    { id: 'wd-ce06', b: 'Cebraspe', tipo: 'CE', s: 'emp', d: 2, k: 'wd-c13', l: ['d60'], q: 'A despesa com energia elétrica, cujo valor não se pode determinar antes, deve ter empenho por estimativa.', gab: 'C', com: 'O valor <b>varia</b> a cada mês.' },
    { id: 'wd-ce07', b: 'Cebraspe', tipo: 'CE', s: 'prg', d: 3, k: 'wd-c6', pg: 't', q: 'A limpeza diária das escolas é exemplo de projeto.', gab: 'E', x: ['projeto', 'atividade'], com: '<b>O correto seria:</b> ela é <b>contínua</b> e mantém o serviço funcionando.' },
    { id: 'wd-ce08', b: 'Cebraspe', tipo: 'CE', s: 'nat', d: 3, k: 'wd-c17', l: ['d12'], q: 'Os juros da dívida pública são despesa corrente, e a amortização da dívida é despesa de capital.', gab: 'C', com: 'Amortizar é devolver o <b>valor principal</b> emprestado.' },
    { id: 'wd-ce09', b: 'Cebraspe', tipo: 'CE', s: 'cls', d: 3, k: 'wd-c4', q: 'A classificação funcional da despesa é de uso obrigatório pela União, pelos Estados, pelo Distrito Federal e pelos Municípios.', gab: 'C', com: 'Assim, é possível <b>somar</b> os gastos de todo o país.' },
    { id: 'wd-fgv01', b: 'FGV', tipo: 'ME', s: 'emp', d: 3, k: 'wd-c14', l: ['d60'], pg: 'c-ccc', q: 'Uma prefeitura alugou um prédio por um ano, com 12 parcelas mensais de R$ 5.000,00. Para empenhar de uma vez o valor de todo o contrato, deve usar o empenho:',
      alt: ['ordinário;', 'global;', 'por estimativa;', 'extraordinário;', 'suplementar.'], gab: 1, com: 'O valor é <b>certo</b>, e o pagamento é <b>parcelado</b>.', ex: ['Ele serve para pagamento único.', '', 'O valor já é conhecido.', 'Esse é um tipo de crédito adicional.', 'Esse é um tipo de crédito adicional.'] },
    { id: 'wd-fgv02', b: 'FGV', tipo: 'ME', s: 'est', d: 3, k: 'wd-c10', l: ['d63'], pg: 'cccc-', q: 'Um servidor reúne o contrato, a nota de empenho e o recibo de entrega. Com eles, confirma quanto se deve e a quem. Esse estágio da despesa é:',
      alt: ['a fixação;', 'o empenho;', 'o pagamento;', 'o lançamento;', 'a liquidação.'], gab: 4, com: 'Ele verifica o <b>direito adquirido</b> pelo credor.', ex: ['Ela ocorre na lei orçamentária.', 'Ele já foi feito, pois há a nota.', 'Ele vem depois dessa conferência.', 'Ele é estágio da receita.', ''] },
    { id: 'wd-fgv03', b: 'FGV', tipo: 'ME', s: 'prg', d: 3, k: 'wd-c7', pg: 'cc-cc', q: 'O governo pagará uma sentença judicial e parte da dívida pública. Desses gastos não resulta produto nem serviço. Na estrutura programática, eles são:',
      alt: ['projetos;', 'atividades;', 'operações especiais;', 'subfunções;', 'investimentos.'], gab: 2, com: 'Eles não ajudam a manter nem a ampliar a <b>ação do governo</b>.', ex: ['Projeto cria ou melhora algo.', 'Atividade mantém um serviço.', '', 'Subfunção é parte da classificação funcional.', 'Investimento é classificação por natureza.'] },
    { id: 'wd-fgv04', b: 'FGV', tipo: 'ME', s: 'est', d: 3, k: 'wd-c19', pg: '-kkkk', q: 'Uma dotação é de R$ 100.000,00. Até agora, foram empenhados R$ 80.000,00, liquidados R$ 60.000,00 e pagos R$ 45.000,00. A despesa liquidada e ainda não paga é de:',
      alt: ['R$ 15.000,00;', 'R$ 20.000,00;', 'R$ 35.000,00;', 'R$ 40.000,00;', 'R$ 55.000,00.'], gab: 0, com: '60.000 − 45.000 = <b>15.000</b>.', ex: ['', 'É a despesa empenhada e não liquidada.', 'É a despesa empenhada e não paga.', 'É a dotação menos o valor liquidado.', 'É a dotação menos o valor pago.'] },
    { id: 'wd-fgv05', b: 'FGV', tipo: 'ME', s: 'nat', d: 3, k: 'wd-c16', l: ['d12'], pg: '-cccc', q: 'Um Estado comprou aparelhos de raio X novos para um hospital público. Pela Lei 4.320, essa despesa é de:',
      alt: ['investimento;', 'custeio;', 'inversão financeira;', 'transferência corrente;', 'amortização.'], gab: 0, com: 'Trata-se de <b>equipamento</b> novo.', ex: ['', 'Custeio mantém serviços, sem comprar bem durável novo.', 'Ela alcança bens já em utilização.', 'O Estado recebeu os aparelhos em troca.', 'Ela é o pagamento do principal da dívida.'] },
    { id: 'wd-fgv06', b: 'FGV', tipo: 'ME', s: 'cls', d: 3, k: 'wd-c3', pg: 'ccc-c', q: 'No orçamento de um município, uma despesa aparece ligada a “Saúde”, a maior área, e a “Atenção Básica”, que é parte dela. “Saúde” e “Atenção Básica” são, respectivamente:',
      alt: ['órgão e unidade orçamentária;', 'programa e projeto;', 'subfunção e função;', 'função e subfunção;', 'categoria e elemento.'], gab: 3, com: 'A área maior <b>reúne</b> as menores.', ex: ['Eles mostram quem gasta.', 'Eles pertencem à estrutura programática.', 'A ordem está invertida.', '', 'Eles pertencem à natureza da despesa.'] },
    { id: 'wd-fgv07', b: 'FGV', tipo: 'ME', s: 'emp', d: 3, k: 'wd-c15', l: ['d60'], pg: 'r-rrr', q: 'O saldo de um crédito orçamentário é de R$ 50.000,00. O gestor quer empenhar, nele, uma compra de R$ 70.000,00. Sem crédito adicional, ele:',
      alt: ['pode, se pagar em parcelas;', 'não pode empenhar esse valor;', 'pode, se dispensar a nota de empenho;', 'pode, se o empenho for por estimativa;', 'pode, se liquidar a despesa antes.'], gab: 1, com: 'O limite é o <b>crédito concedido</b>.', ex: ['O parcelamento não aumenta o crédito.', '', 'A nota não muda o limite.', 'O limite vale para todo empenho.', 'A liquidação vem depois do empenho.'] },
    { id: 'wd-fcc01', b: 'FCC', tipo: 'ME', s: 'est', d: 2, k: 'wd-c8', pg: 'iiii-', q: 'A ordem dos estágios da despesa pública é',
      alt: ['liquidação, empenho, fixação e pagamento.', 'empenho, fixação, liquidação e pagamento.', 'fixação, liquidação, empenho e pagamento.', 'fixação, empenho, pagamento e liquidação.', 'fixação, empenho, liquidação e pagamento.'], gab: 4, com: 'A lei <b>autoriza</b>; depois se reserva, se confere e se paga.', ex: ['A fixação e o empenho vêm antes.', 'A fixação vem primeiro.', 'O empenho vem antes da liquidação.', 'A liquidação vem antes do pagamento.', ''] },
    { id: 'wd-fcc02', b: 'FCC', tipo: 'ME', s: 'est', d: 2, k: 'wd-c10', l: ['d63'], pg: 'cc-cc', q: 'A liquidação da despesa consiste',
      alt: ['na entrega do dinheiro ao credor.', 'na criação da obrigação de pagamento.', 'na verificação do direito adquirido pelo credor.', 'no despacho que manda pagar.', 'na autorização do gasto em lei.'], gab: 2, com: 'Ela usa o contrato, a nota de empenho e a <b>prova da entrega</b>.', ex: ['É o pagamento.', 'É o empenho.', '', 'É a ordem de pagamento.', 'É a fixação.'] },
    { id: 'wd-fcc03', b: 'FCC', tipo: 'ME', s: 'emp', d: 2, k: 'wd-c13', l: ['d60'], pg: '-cccc', q: 'Quando não se pode determinar o montante da despesa, o empenho será feito',
      alt: ['por estimativa.', 'de forma ordinária.', 'após o pagamento.', 'de forma global.', 'por decreto do Legislativo.'], gab: 0, com: 'É o caso das contas de <b>água e luz</b>.', ex: ['', 'Ela é para valor certo e pagamento único.', 'O empenho é sempre prévio.', 'Ele é para valor certo e parcelado.', 'A lei não prevê isso.'] },
    { id: 'wd-fcc04', b: 'FCC', tipo: 'ME', s: 'nat', d: 1, k: 'wd-c18', l: ['d12'], pg: 'ccc-c', q: 'É despesa corrente',
      alt: ['a construção de uma ponte.', 'a compra de um prédio em uso.', 'a amortização da dívida.', 'o pagamento de salários.', 'a compra de equipamento durável.'], gab: 3, com: 'Ela mantém os <b>serviços</b> funcionando.', ex: ['É de capital.', 'É de capital.', 'É de capital.', '', 'É de capital.'] },
    { id: 'wd-fcc05', b: 'FCC', tipo: 'ME', s: 'prg', d: 3, k: 'wd-c6', pg: 'c-ccc', q: 'A ação que se realiza de modo contínuo e permanente, para manter a ação do governo, chama-se',
      alt: ['projeto.', 'atividade.', 'operação especial.', 'função.', 'inversão financeira.'], gab: 1, com: 'Ela <b>não tem</b> data para acabar.', ex: ['Ele é limitado no tempo.', '', 'Ela não gera produto nem serviço.', 'Ela é a área maior de atuação.', 'Ela é classificação por natureza.'] },
    { id: 'wd-fcc06', b: 'FCC', tipo: 'ME', s: 'cls', d: 2, k: 'wd-c2', pg: 'cccc-', q: 'A classificação que responde “em que área de atuação do governo a despesa será feita” é a',
      alt: ['institucional.', 'econômica.', 'por modalidade de aplicação.', 'por elemento.', 'funcional.'], gab: 4, com: 'Saúde, Educação e Segurança são <b>exemplos</b> dessas áreas.', ex: ['Ela responde quem gasta.', 'Ela separa corrente e capital.', 'Ela mostra se o gasto é direto ou por outra entidade.', 'Ela mostra o que se compra.', ''] },
    { id: 'wd-fcc07', b: 'FCC', tipo: 'ME', s: 'est', d: 3, k: 'wd-c12', l: ['d63'], pg: 'cc-cc', q: 'A ordem de pagamento é',
      alt: ['o documento que cria a obrigação de pagar.', 'a conferência do direito do credor.', 'o despacho da autoridade que determina o pagamento.', 'o recibo assinado pelo credor.', 'a reserva de valor na dotação.'], gab: 2, com: 'Ela só é dada <b>depois da liquidação</b>.', ex: ['Quem cria a obrigação é o empenho.', 'É a liquidação.', '', 'Ele comprova que o valor foi recebido.', 'Ela ocorre com o empenho.'] },
    { id: 'wd-fcc08', b: 'FCC', tipo: 'ME', s: 'nat', d: 2, k: 'wd-c17', l: ['d12'], pg: '-cccc', q: 'É despesa de capital',
      alt: ['a amortização da dívida pública.', 'o pagamento de aposentadorias.', 'a compra de material de consumo.', 'a pintura de conservação de um prédio.', 'o pagamento de juros.'], gab: 0, com: 'Ela reduz o <b>principal</b> da dívida.', ex: ['', 'É corrente.', 'É corrente.', 'É custeio, uma despesa corrente.', 'É corrente.'] }
  ]
});
})();
