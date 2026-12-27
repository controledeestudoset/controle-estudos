/* Central de Estudos — Administração Financeira e Orçamentária › Receita pública. Conteúdo autoral; ids FIXOS. */
(() => {
const L = 'https://www.planalto.gov.br/ccivil_03/leis/l4320.htm', R = 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm';
centralAdd({
  id: 'afo-receita', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Lei 4.320/1964, arts. 9º, 11, 35, 52, 53, 56 e 57, e LRF, arts. 11 a 13, conferidos no Planalto; classificações do MTO e da doutrina, em resumo nosso, conferidas em material de estudo; situações próprias',
  resumo: [
    { t: '💰 O que entra no cofre', ini: 'nem todo dinheiro que entra é do governo. Às vezes, ele só guarda para devolver.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Entrada</th><th>Marca</th><th>Exemplo</th></tr></thead><tbody>
      <tr><td><b>Orçamentária</b></td><td>Fica com o governo para pagar despesas</td><td>Imposto</td></tr>
      <tr><td><b>Extraorçamentária</b></td><td>É temporária e será devolvida</td><td>Caução em dinheiro</td></tr></tbody></table></div>
      <p><b>Não estava prevista na LOA?</b> A receita arrecadada é orçamentária <b>mesmo assim</b>, inclusive a de operação de crédito. A <b>antecipação de receita (ARO)</b> é extraorçamentária.</p>
      <p><b>De onde vem:</b></p>
      <ul><li><b>Originária:</b> do <b>patrimônio</b> do Estado. Ex.: aluguel.</li><li><b>Derivada:</b> da <b>força da lei</b>. Ex.: tributo e multa.</li></ul>` },
    { t: '🗂️ Corrente e de capital', ini: 'corrente é o dinheiro do dia a dia. De capital é o que vem de dívida ou de venda de bem.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Corrente</th><th>De capital</th></tr></thead><tbody>
      <tr><td>Impostos, taxas e contribuições</td><td><b>Operações de crédito</b></td></tr>
      <tr><td>Patrimonial, como aluguel</td><td><b>Venda de bens</b></td></tr>
      <tr><td>Serviços, indústria e agropecuária</td><td>Amortização de empréstimos <b>concedidos</b></td></tr>
      <tr><td>Transferências para despesas correntes</td><td>Transferências para despesas de capital</td></tr></tbody></table></div>
      <p><b>A transferência segue o destino:</b> recebeu para construir? É <b>de capital</b>.</p>
      <p><b>Pegadinha:</b> o <b>superávit do orçamento corrente</b> é receita de capital, mas <b>não é item</b> da receita orçamentária.</p>` },
    { t: '🪜 Estágios', ini: 'a receita dá passos até chegar ao cofre: calcular, cobrar, receber e guardar.', h: `
      <ul><li><b>1. Previsão:</b> estima-se quanto vai entrar.</li><li><b>2. Lançamento:</b> identifica-se <b>quem deve</b> e inscreve-se o débito.</li><li><b>3. Arrecadação:</b> o contribuinte <b>paga ao banco</b>.</li><li><b>4. Recolhimento:</b> o banco <b>repassa ao Tesouro</b>.</li></ul>
      <p><b>Nem toda receita passa por todos.</b> Uma doação em dinheiro não tem lançamento.</p>
      <p><b>De que ano é a receita?</b> Do ano da <b>arrecadação</b>, e não do recolhimento.</p>
      <p><b>Recolhimento:</b> segue a <b>unidade de tesouraria</b>. Não se criam caixas especiais.</p>` },
    { t: '⚖️ Primária, financeira e fonte', ini: 'uma parte do dinheiro vem do esforço de arrecadar. Outra vem de dívida ou de aplicação.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Receita</th><th>Entra no resultado primário?</th><th>Exemplo</th></tr></thead><tbody>
      <tr><td><b>Primária</b></td><td><b>Sim</b></td><td>Tributos, aluguéis, concessões</td></tr>
      <tr><td><b>Financeira</b></td><td><b>Não</b></td><td>Emissão de títulos, juros de aplicações</td></tr></tbody></table></div>
      <p><b>Fonte ou destinação de recursos:</b> liga a receita à despesa. Mostra se o dinheiro é <b>livre</b> ou <b>vinculado</b>, isto é, com uso já definido.</p>` },
    { t: '🔭 Previsão da receita', ini: 'antes de gastar, é preciso estimar quanto vai entrar. A LRF exige que essa conta seja séria.', h: `
      <p><b>A previsão considera:</b> mudanças na lei, <b>inflação</b>, <b>crescimento</b> da economia e outros fatores.</p>
      <p><b>E vem com:</b></p>
      <ul><li>a evolução dos <b>3 anos</b> anteriores;</li><li>a projeção para os <b>2 anos</b> seguintes;</li><li>a metodologia do cálculo.</li></ul>
      <p><b>O Legislativo pode refazer a conta?</b> Só se houver <b>erro ou omissão</b> técnica ou legal.</p>
      <p><b>Metas:</b> em até 30 dias da publicação do orçamento, a receita é dividida em metas <b>bimestrais</b>.</p>
      <p><b>Não cobrou seus impostos?</b> O ente <b>não recebe</b> transferência voluntária.</p>` }
  ],
  bizus: ['Tributo é derivada; aluguel é originária.', 'Dívida e venda de bem: capital.', 'Pagou ao banco, está arrecadada.', 'Dinheiro emprestado não melhora o primário.', 'Três anos atrás, dois à frente.'],
  jogos: [
    { id: 'wr-j1', tipo: 'liga', t: 'Originária ou derivada?', op: ['Originária', 'Derivada'], itens: [
      { q: 'Taxa de coleta de lixo', r: 1, e: 'É tributo, cobrado por força de lei.' }, { q: 'Aluguel de prédio público', r: 0, e: 'Vem do patrimônio do Estado.' }] },
    { id: 'wr-j2', tipo: 'liga', t: 'Corrente ou de capital?', op: ['Corrente', 'De capital'], itens: [
      { q: 'Empréstimo tomado em banco', r: 1, e: 'É operação de crédito.' }, { q: 'Imposto sobre serviços', r: 0, e: 'É receita tributária.' }] },
    { id: 'wr-j3', tipo: 'liga', t: 'Qual é o estágio?', op: ['Lançamento', 'Arrecadação', 'Recolhimento'], itens: [
      { q: 'A prefeitura calcula o IPTU de cada dono', r: 0, e: 'Identifica quem deve e quanto.' }, { q: 'O dono paga o boleto no banco', r: 1, e: 'O dinheiro foi entregue ao agente.' }, { q: 'O banco repassa o valor ao Tesouro', r: 2, e: 'O dinheiro chegou ao caixa único.' }] },
    { id: 'wr-j4', tipo: 'liga', t: 'Entra no resultado primário?', op: ['Entra', 'Não entra'], itens: [
      { q: 'Arrecadação de ICMS', r: 0, e: 'Tributo é receita primária.' }, { q: 'Dinheiro da emissão de títulos', r: 1, e: 'É receita financeira.' }] },
    { id: 'wr-j5', tipo: 'liga', t: 'Quantos anos, na previsão?', op: ['2 anos', '3 anos'], itens: [
      { q: 'Evolução passada', r: 1, e: 'São os três últimos anos.' }, { q: 'Projeção futura', r: 0, e: 'São os dois anos seguintes.' }] }
  ],
  fonte: {
    l9: { r: 'Lei 4.320/1964, arts. 9º e 57', u: L, t: 'Artigo 9º Tributo é a receita <b>derivada</b> instituída pelas entidades de direito público, compreendendo os impostos, as taxas e contribuições […].<br>Artigo 57. Ressalvado o disposto no parágrafo único do artigo 3º desta lei serão classificadas como <b>receita orçamentária</b>, sob as rubricas próprias, tôdas as receitas arrecadadas, <b>inclusive as provenientes de operações de crédito, ainda que não previstas no Orçamento</b>.' },
    l11: { r: 'Lei 4.320/1964, art. 11, §§ 2º e 3º', u: L, t: 'Artigo 11 […] § 2º São <b>Receitas de Capital</b> as provenientes da realização de recursos financeiros oriundos de <b>constituição de dívidas</b>; da <b>conversão em espécie, de bens e direitos</b>; os recursos recebidos de outras pessoas de direito público ou privado <b>destinados a atender despesas classificáveis em Despesas de Capital</b> e, ainda, o superávit do Orçamento Corrente.<br>§ 3º O <b>superávit do Orçamento Corrente</b> […] <b>não constituirá item da receita orçamentária</b>.' },
    l52: { r: 'Lei 4.320/1964, arts. 35, I, 52, 53 e 56', u: L, t: 'Artigo 35. Pertencem ao exercício financeiro: I - as receitas nêle <b>arrecadadas</b>; […]<br>Artigo 52. São objeto de lançamento os <b>impostos diretos</b> e quaisquer outras rendas com <b>vencimento determinado</b> em lei, regulamento ou contrato.<br>Artigo 53. O <b>lançamento</b> da receita é ato da repartição competente, que verifica a procedência do crédito fiscal e a <b>pessoa que lhe é devedora</b> e inscreve o débito desta.<br>Artigo 56. O <b>recolhimento</b> de tôdas as receitas far-se-á em estrita observância ao princípio de <b>unidade de tesouraria</b>, vedada qualquer fragmentação para criação de caixas especiais.' },
    r12: { r: 'LRF, arts. 11, parágrafo único, 12, caput e § 1º, e 13', u: R, t: 'Artigo 11 […] Parágrafo único. É <b>vedada a realização de transferências voluntárias</b> para o ente que não observe o disposto no caput, no que se refere aos <b>impostos</b>.<br>Artigo 12. As previsões de receita observarão as normas técnicas e legais, considerarão os efeitos das alterações na legislação, da variação do índice de preços, do crescimento econômico ou de qualquer outro fator relevante e serão acompanhadas de demonstrativo de sua evolução nos <b>últimos três anos</b>, da projeção para os <b>dois seguintes</b> àquele a que se referirem, e da metodologia de cálculo e premissas utilizadas.<br>§ 1º <b>Reestimativa</b> de receita por parte do Poder Legislativo só será admitida se comprovado <b>erro ou omissão de ordem técnica ou legal</b>.<br>Artigo 13. No prazo previsto no artigo 8º, as receitas previstas serão desdobradas, pelo Poder Executivo, em <b>metas bimestrais</b> de arrecadação […].' }
  },
  lei: [['l9'], ['l11'], ['l52'], [], ['r12']],
  subs: [['con', 'O que entra no cofre'], ['cat', 'Corrente e de capital'], ['est', 'Estágios'], ['pri', 'Primária, financeira e fonte'], ['pre', 'Previsão da receita']],
  tec: [],
  cards: [
    { id: 'wr-c1', f: 'Receita originária × derivada?', v: '• Originária: <b>patrimônio</b><br>• Derivada: <b>força da lei</b>' },
    { id: 'wr-c2', f: 'O que é receita extraorçamentária?', v: 'Entrada <b>temporária</b>, que será devolvida' },
    { id: 'wr-c3', f: 'Operação de crédito fora da LOA?', v: 'É <b>orçamentária</b><br>Exceção: antecipação de receita' },
    { id: 'wr-c4', f: 'O que é receita de capital?', v: '• Operação de crédito<br>• Venda de bens<br>• Transferência para obra' },
    { id: 'wr-c5', f: 'Superávit do orçamento corrente?', v: 'Receita de capital<br>Mas <b>não é item</b> da receita orçamentária' },
    { id: 'wr-c6', f: 'Quais são os estágios da receita?', v: '1. Previsão<br>2. Lançamento<br>3. Arrecadação<br>4. Recolhimento' },
    { id: 'wr-c7', f: 'O que é lançamento?', v: 'Verificar <b>quem deve</b> e inscrever o débito' },
    { id: 'wr-c8', f: 'Arrecadação × recolhimento?', v: '• Arrecadação: paga ao <b>banco</b><br>• Recolhimento: chega ao <b>Tesouro</b>' },
    { id: 'wr-c9', f: 'De que ano é a receita?', v: 'Do ano da <b>arrecadação</b>' },
    { id: 'wr-c10', f: 'Princípio do recolhimento?', v: '<b>Unidade de tesouraria</b>' },
    { id: 'wr-c11', f: 'Toda receita tem lançamento?', v: '<b>Não</b><br>Ex.: doação' },
    { id: 'wr-c12', f: 'Receita primária × financeira?', v: '• Primária: <b>entra</b> no resultado primário<br>• Financeira: <b>não entra</b>' },
    { id: 'wr-c13', f: 'Para que serve a fonte de recursos?', v: 'Mostrar se o dinheiro é <b>livre ou vinculado</b>' },
    { id: 'wr-c14', f: 'O Legislativo pode reestimar a receita?', v: 'Só com <b>erro ou omissão</b> técnica ou legal' },
    { id: 'wr-c15', f: 'Anos que acompanham a previsão?', v: '<b>3</b> passados e <b>2</b> seguintes' },
    { id: 'wr-c16', f: 'As metas de arrecadação são…', v: '<b>Bimestrais</b>' },
    { id: 'wr-c17', f: 'O ente não cobra seus impostos?', v: 'Não recebe <b>transferência voluntária</b>' },
    { id: 'wr-c18', f: 'O que é receita corrente?', v: '• Tributos<br>• Aluguéis<br>• Serviços' },
    { id: 'wr-c19', f: 'O que é objeto de lançamento?', v: '<b>Impostos diretos</b> e rendas com <b>vencimento</b> certo' }
  ],
  questoes: [
    { id: 'wr-ce01', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 2, k: 'wr-c1', l: ['l9'], pg: 't', q: 'A receita de tributos é originária, pois é cobrada por força da lei.', gab: 'E', x: ['originária', 'derivada'], com: '<b>O correto seria:</b> a <b>originária</b> vem do patrimônio do Estado, como o aluguel.' },
    { id: 'wr-ce02', b: 'Cebraspe', tipo: 'CE', s: 'cat', d: 3, k: 'wr-c5', l: ['l11'], q: 'O superávit do orçamento corrente é receita de capital, mas não constitui item da receita orçamentária.', gab: 'C', com: 'Assim, a mesma receita <b>não é contada duas vezes</b>.' },
    { id: 'wr-ce03', b: 'Cebraspe', tipo: 'CE', s: 'est', d: 2, k: 'wr-c8', pg: 't', q: 'A transferência dos valores, do banco arrecadador para a conta do Tesouro, corresponde ao estágio da arrecadação.', gab: 'E', x: ['da arrecadação', 'do recolhimento'], com: '<b>O correto seria:</b> na arrecadação, o contribuinte entrega o dinheiro ao <b>banco</b>.' },
    { id: 'wr-ce04', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'wr-c3', l: ['l9'], pg: 'c', q: 'A receita de um empréstimo de longo prazo que não estava previsto na lei orçamentária é classificada como extraorçamentária.', gab: 'E', x: ['extraorçamentária', 'orçamentária'], com: '<b>O correto seria:</b> a lei inclui as operações de crédito <b>ainda que não previstas</b>. A exceção é a antecipação de receita.' },
    { id: 'wr-ce05', b: 'Cebraspe', tipo: 'CE', s: 'pre', d: 3, k: 'wr-c14', l: ['r12'], q: 'O Poder Legislativo só pode reestimar a receita se for comprovado erro ou omissão de ordem técnica ou legal.', gab: 'C', com: 'A regra evita <b>inflar</b> a receita para caber mais despesa.' },
    { id: 'wr-ce06', b: 'Cebraspe', tipo: 'CE', s: 'pri', d: 2, k: 'wr-c12', q: 'O dinheiro obtido com a emissão de títulos da dívida é receita financeira e não entra no cálculo do resultado primário.', gab: 'C', com: 'Pegar dinheiro emprestado <b>não é</b> esforço de arrecadação.' },
    { id: 'wr-ce07', b: 'Cebraspe', tipo: 'CE', s: 'cat', d: 2, k: 'wr-c4', l: ['l11'], pg: 't', q: 'A venda de um imóvel público gera receita corrente.', gab: 'E', x: ['corrente', 'de capital'], com: '<b>O correto seria:</b> o bem foi <b>convertido em dinheiro</b>.' },
    { id: 'wr-ce08', b: 'Cebraspe', tipo: 'CE', s: 'est', d: 3, k: 'wr-c11', q: 'Nem toda receita orçamentária passa pelo estágio do lançamento.', gab: 'C', com: 'Uma <b>doação</b> em dinheiro, por exemplo, não é lançada.' },
    { id: 'wr-ce09', b: 'Cebraspe', tipo: 'CE', s: 'pre', d: 2, k: 'wr-c15', l: ['r12'], q: 'Segundo a LRF, as previsões de receita devem ser acompanhadas de sua evolução nos últimos três anos.', gab: 'C', com: 'Também se exige a projeção para os <b>dois anos</b> seguintes.' },
    { id: 'wr-fgv01', b: 'FGV', tipo: 'ME', s: 'con', d: 3, k: 'wr-c1', pg: 'ccc-c', q: 'Um município aluga a particulares as lojas de seu mercado público. A receita desses aluguéis é:',
      alt: ['derivada e corrente;', 'derivada e de capital;', 'originária e de capital;', 'originária e corrente;', 'extraorçamentária.'], gab: 3, com: 'Vem do <b>patrimônio</b> do município e é receita patrimonial.', ex: ['Não há cobrança por força de lei tributária.', 'Não é tributo, nem vem de dívida ou venda.', 'De capital seria a venda das lojas.', '', 'O valor não será devolvido.'] },
    { id: 'wr-fgv02', b: 'FGV', tipo: 'ME', s: 'con', d: 3, k: 'wr-c2', pg: 'c-ccc', q: 'Uma empresa entregou R$ 20.000,00 como garantia de um contrato com o Estado. O valor será devolvido ao fim, se tudo correr bem. Essa entrada é:',
      alt: ['receita tributária;', 'extraorçamentária;', 'operação de crédito;', 'receita patrimonial;', 'receita de serviços.'], gab: 1, com: 'O Estado apenas <b>guarda</b> o dinheiro.', ex: ['Não é tributo.', '', 'O Estado não pegou um empréstimo.', 'Não é renda de bem do Estado.', 'Não é pagamento por serviço do Estado.'] },
    { id: 'wr-fgv03', b: 'FGV', tipo: 'ME', s: 'est', d: 3, k: 'wr-c9', l: ['l52'], pg: 'x-xxx', q: 'Um morador pagou o IPTU no banco em 30 de dezembro de 2026. O banco repassou o valor ao município em 4 de janeiro de 2027. A receita pertence ao exercício de:',
      alt: ['2025, porque o imposto é sempre do ano anterior;', '2026, porque foi arrecadada nesse ano;', '2026 e 2027, em partes iguais;', '2027, porque foi recolhida nesse ano;', '2027, porque o banco é um particular.'], gab: 1, com: 'Vale o ano da <b>arrecadação</b>.', ex: ['O critério é a arrecadação.', '', 'A receita não é dividida.', 'O recolhimento não define o exercício.', 'O banco age como agente arrecadador.'] },
    { id: 'wr-fgv04', b: 'FGV', tipo: 'ME', s: 'pri', d: 3, k: 'wr-c12', pg: 'k-kkk', q: 'Em um mês, um Estado arrecadou, em milhões: tributos, 500; aluguéis, 40; emissão de títulos, 200; juros de aplicações, 30. As receitas primárias somaram, em milhões:',
      alt: ['500;', '540;', '570;', '740;', '770.'], gab: 1, com: 'Entram os tributos e os aluguéis: <b>500 + 40</b>.', ex: ['Esqueceu os aluguéis.', '', 'Incluiu os juros, que são receita financeira.', 'Incluiu a emissão de títulos, que é receita financeira.', 'Somou tudo.'] },
    { id: 'wr-fgv05', b: 'FGV', tipo: 'ME', s: 'cat', d: 3, k: 'wr-c4', l: ['l11'], pg: 'cccc-', q: 'Um Estado recebeu recursos da União para construir um hospital. Para o Estado, essa entrada é receita:',
      alt: ['corrente, por vir de outro ente;', 'corrente, por ser para a saúde;', 'extraorçamentária;', 'tributária;', 'de capital, por atender a uma despesa de capital.'], gab: 4, com: 'A classificação segue o <b>destino</b> do dinheiro: uma obra.', ex: ['A origem em outro ente não basta para definir.', 'Construir é despesa de capital, seja qual for a área.', 'O valor não será devolvido.', 'O Estado não cobrou tributo.', ''] },
    { id: 'wr-fgv06', b: 'FGV', tipo: 'ME', s: 'pre', d: 3, k: 'wr-c16', l: ['r12'], pg: 'kk-kk', q: 'Publicado o orçamento, a Secretaria de Fazenda deve dividir a receita prevista em metas de arrecadação. Segundo a LRF, essas metas são:',
      alt: ['semanais;', 'mensais;', 'bimestrais;', 'quadrimestrais;', 'anuais.'], gab: 2, com: 'O prazo é o mesmo da <b>programação financeira</b>: 30 dias.', ex: ['A LRF não prevê esse período.', 'Mensal é o cronograma de desembolso.', '', 'Esse é o período da avaliação das metas fiscais em audiência.', 'A previsão anual é justamente o que será dividido.'] },
    { id: 'wr-fgv07', b: 'FGV', tipo: 'ME', s: 'est', d: 3, k: 'wr-c7', l: ['l52'], pg: '-cccc', q: 'A prefeitura conferiu os dados de cada imóvel, identificou os donos e registrou quanto cada um deve de IPTU. Esse ato é:',
      alt: ['o lançamento;', 'a previsão;', 'a arrecadação;', 'o recolhimento;', 'o empenho.'], gab: 0, com: 'Ele verifica <b>quem deve</b> e inscreve o débito.', ex: ['', 'Ela estima a receita total no orçamento.', 'Ela ocorre quando o dono paga.', 'Ele ocorre quando o banco repassa o valor.', 'Ele é estágio da despesa.'] },
    { id: 'wr-fcc01', b: 'FCC', tipo: 'ME', s: 'con', d: 2, k: 'wr-c1', l: ['l9'], pg: 'ccc-c', q: 'É exemplo de receita pública derivada',
      alt: ['o aluguel de imóvel público.', 'o preço cobrado por serviço comercial.', 'a venda de produtos agrícolas.', 'a taxa de fiscalização.', 'o dividendo de empresa estatal.'], gab: 3, com: 'Ela é obtida pela <b>autoridade</b> do Estado.', ex: ['Vem do patrimônio do Estado.', 'Vem da atividade econômica do Estado.', 'Vem da atividade econômica do Estado.', '', 'Vem do patrimônio do Estado.'] },
    { id: 'wr-fcc02', b: 'FCC', tipo: 'ME', s: 'est', d: 2, k: 'wr-c6', pg: 'i-iii', q: 'A ordem dos estágios da receita é',
      alt: ['lançamento, previsão, arrecadação e recolhimento.', 'previsão, lançamento, arrecadação e recolhimento.', 'previsão, lançamento, recolhimento e arrecadação.', 'previsão, arrecadação, lançamento e recolhimento.', 'arrecadação, previsão, lançamento e recolhimento.'], gab: 1, com: 'Primeiro se <b>estima</b>; por último, o dinheiro chega ao <b>Tesouro</b>.', ex: ['A previsão vem primeiro.', '', 'A arrecadação vem antes do recolhimento.', 'O lançamento vem antes da arrecadação.', 'A previsão e o lançamento vêm antes.'] },
    { id: 'wr-fcc03', b: 'FCC', tipo: 'ME', s: 'cat', d: 2, k: 'wr-c4', l: ['l11'], pg: 'cccc-', q: 'São receitas de capital as provenientes de',
      alt: ['impostos e taxas.', 'aluguéis e dividendos.', 'multas e contribuições sociais.', 'serviços e venda de produtos industriais.', 'operações de crédito e alienação de bens.'], gab: 4, com: 'Vêm de <b>dívida</b> e de <b>venda de bens</b>.', ex: ['São correntes.', 'São correntes.', 'São correntes.', 'São correntes.', ''] },
    { id: 'wr-fcc04', b: 'FCC', tipo: 'ME', s: 'est', d: 3, k: 'wr-c10', l: ['l52'], pg: 'cc-cc', q: 'O recolhimento de todas as receitas deve observar o princípio da',
      alt: ['anualidade.', 'exclusividade.', 'unidade de tesouraria.', 'especificação.', 'não vinculação.'], gab: 2, com: 'É proibido criar <b>caixas especiais</b>.', ex: ['Trata do período do orçamento.', 'Trata do conteúdo da lei orçamentária.', '', 'Trata do detalhamento do orçamento.', 'Trata da receita de impostos.'] },
    { id: 'wr-fcc05', b: 'FCC', tipo: 'ME', s: 'pri', d: 2, k: 'wr-c13', pg: '-cccc', q: 'A classificação por fonte ou destinação de recursos serve para',
      alt: ['mostrar se o recurso é livre ou vinculado.', 'calcular a inflação do ano.', 'identificar o devedor do tributo.', 'indicar o órgão que gasta.', 'separar projeto de atividade.'], gab: 0, com: 'Ela liga a <b>receita</b> à <b>despesa</b>.', ex: ['', 'Ela não tem essa função.', 'Isso ocorre no lançamento.', 'É o papel da classificação institucional da despesa.', 'Isso ocorre na estrutura da despesa.'] },
    { id: 'wr-fcc06', b: 'FCC', tipo: 'ME', s: 'pre', d: 3, k: 'wr-c17', l: ['r12'], pg: 'rrr-r', q: 'O ente que não institui, não prevê ou não arrecada os impostos de sua competência fica',
      alt: ['sujeito à perda de sua autonomia.', 'proibido de receber qualquer transferência.', 'obrigado a devolver os impostos cobrados.', 'proibido de receber transferências voluntárias.', 'impedido de aprovar o orçamento.'], gab: 3, com: 'A regra não alcança as transferências <b>obrigatórias</b>.', ex: ['A LRF não prevê isso.', 'As transferências obrigatórias continuam.', 'A LRF não prevê isso.', '', 'A LRF não prevê isso.'] },
    { id: 'wr-fcc07', b: 'FCC', tipo: 'ME', s: 'cat', d: 1, k: 'wr-c18', pg: 'c-ccc', q: 'É receita corrente a',
      alt: ['operação de crédito.', 'receita tributária.', 'amortização de empréstimo concedido.', 'venda de imóvel.', 'transferência recebida para obra.'], gab: 1, com: 'É o dinheiro do <b>dia a dia</b> do governo.', ex: ['É de capital.', '', 'É de capital.', 'É de capital.', 'É de capital.'] },
    { id: 'wr-fcc08', b: 'FCC', tipo: 'ME', s: 'est', d: 3, k: 'wr-c19', l: ['l52'], pg: 'rrrr-', q: 'Segundo a Lei 4.320, são objeto de lançamento',
      alt: ['todas as receitas, sem exceção.', 'as doações e os legados.', 'só as receitas de capital.', 'só as operações de crédito.', 'os impostos diretos e as rendas com vencimento determinado.'], gab: 4, com: 'O <b>IPTU</b> é um exemplo comum.', ex: ['Há receitas que não são lançadas.', 'Eles não têm devedor a ser identificado.', 'A lei não traz essa regra.', 'A lei não traz essa regra.', ''] }
  ]
});
})();
