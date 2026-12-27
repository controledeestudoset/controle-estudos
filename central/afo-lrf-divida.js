/* Central de Estudos — Administração Financeira e Orçamentária › LRF: dívida e transparência. Conteúdo autoral; ids FIXOS. */
(() => {
const R = 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm';
centralAdd({
  id: 'afo-lrf-divida', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'LRF (LC 101/2000), arts. 29 a 31, 35 a 38, 40, 44, 48, 48-A, 52, 54, 55 e 63, conferidos no Planalto, com as mudanças posteriores; situações próprias',
  resumo: [
    { t: '🏦 Que dívida é essa', ini: 'o governo também pega empréstimo. A lei dá nome a cada tipo de dívida.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Nome</th><th>O que é</th></tr></thead><tbody>
      <tr><td><b>Consolidada</b> ou fundada</td><td>Obrigações para pagar em <b>mais de 12 meses</b></td></tr>
      <tr><td><b>Mobiliária</b></td><td>Dívida em <b>títulos</b></td></tr>
      <tr><td><b>Operação de crédito</b></td><td>Empréstimo, compra financiada e semelhantes</td></tr></tbody></table></div>
      <p><b>Também entram na consolidada:</b></p>
      <ul><li>operação <b>abaixo de 12 meses</b> cuja receita esteve no orçamento;</li><li><b>precatório não pago</b> no ano em que foi incluído no orçamento, para fins de limite.</li></ul>
      <p><b>Confessar uma dívida</b> equivale a operação de crédito.</p>` },
    { t: '📉 Limite e volta ao limite', ini: 'a dívida também tem teto. Quem passa dele precisa reduzir aos poucos.', h: `
      <p><b>Limite da dívida consolidada:</b> é fixado pelo <b>Senado Federal</b>, em percentual da <b>RCL</b>.</p>
      <p><b>Verificação:</b> ao fim de cada <b>quadrimestre</b>.</p>
      <p><b>Passou do limite?</b> Há <b>3 quadrimestres</b> para voltar, com redução de pelo menos <b>25%</b> do excesso no primeiro.</p>
      <p><b>Enquanto houver excesso, o ente:</b></p>
      <ul><li>não faz operação de crédito, salvo para pagar dívida mobiliária;</li><li>deve obter resultado primário e <b>limitar empenhos</b>.</li></ul>
      <p><b>Venceu o prazo?</b> Também não recebe <b>transferência voluntária</b>.</p>` },
    { t: '🚷 Operações proibidas e ARO', ini: 'alguns empréstimos são proibidos. Outros só podem ser feitos em certo período do ano.', h: `
      <p><b>É proibido:</b></p>
      <ul><li>um ente emprestar a <b>outro ente</b>, com exceções para bancos estatais;</li><li>o banco estatal emprestar ao <b>ente que o controla</b>.</li></ul>
      <p><b>Antecipação de receita (ARO):</b> empréstimo para cobrir <b>falta de caixa</b> no ano.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Regra da ARO</th><th>Data ou limite</th></tr></thead><tbody>
      <tr><td>Pode começar</td><td>No <b>10º dia</b> do ano</td></tr>
      <tr><td>Deve ser paga</td><td>Até <b>10 de dezembro</b></td></tr>
      <tr><td>Outra ARO</td><td>Só depois de pagar a anterior</td></tr>
      <tr><td>Último ano de mandato</td><td><b>Proibida</b></td></tr></tbody></table></div>` },
    { t: '🤝 Garantia e venda de bens', ini: 'um ente pode prometer pagar a dívida de outro, se ele não pagar. Para isso, pede uma proteção.', h: `
      <p><b>Garantia:</b> é essa promessa. <b>Contragarantia:</b> é a proteção de quem a deu.</p>
      <ul><li>A contragarantia tem valor <b>igual ou maior</b> que o da garantia.</li><li>Ela <b>não é exigida</b> de órgão do próprio ente.</li><li>A garantia acima do limite do Senado é <b>nula</b>.</li></ul>
      <p><b>Alguém pagou a dívida no lugar do devedor?</b> O devedor fica <b>sem novos créditos</b> até quitar.</p>
      <p><b>Vendeu bens públicos?</b> O dinheiro não paga despesa corrente, <b>salvo</b> se a lei o destinar à <b>previdência</b>.</p>` },
    { t: '📰 Transparência e relatórios', ini: 'as contas públicas precisam ser mostradas a todos, e com prazo.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>RREO</th><th>RGF</th></tr></thead><tbody>
      <tr><td><b>Nome</b></td><td>Resumido da <b>Execução</b> Orçamentária</td><td>de <b>Gestão Fiscal</b></td></tr>
      <tr><td><b>Período</b></td><td><b>Bimestre</b></td><td><b>Quadrimestre</b></td></tr>
      <tr><td><b>Mostra</b></td><td>Receitas e despesas realizadas</td><td>Cumprimento dos <b>limites</b></td></tr></tbody></table></div>
      <p><b>Prazo dos dois:</b> até <b>30 dias</b> após o fim do período.</p>
      <p><b>Município com menos de 50 mil habitantes:</b> pode divulgar o RGF por <b>semestre</b>.</p>
      <p><b>Também se exige:</b> dados da execução <b>em tempo real</b>, na internet, e audiências públicas.</p>` }
  ],
  bizus: ['Mais de doze meses: consolidada.', 'Dívida: três quadrimestres e 25%.', 'ARO: do dia 10 ao 10 de dezembro.', 'Garantia pede contragarantia.', 'RREO no bimestre; RGF no quadrimestre.'],
  jogos: [
    { id: 'wv-j1', tipo: 'liga', t: 'Que dívida é essa?', op: ['Mobiliária', 'Contratual'], itens: [
      { q: 'Títulos vendidos a investidores', r: 0, e: 'É dívida em títulos.' }, { q: 'Contrato de empréstimo com banco', r: 1, e: 'Vem de contrato, e não de título.' }] },
    { id: 'wv-j2', tipo: 'liga', t: 'O excesso é de pessoal ou de dívida?', op: ['Pessoal', 'Dívida'], itens: [
      { q: 'Reduzir 1/3 no primeiro quadrimestre', r: 0, e: 'São dois quadrimestres ao todo.' }, { q: 'Reduzir 25% no primeiro quadrimestre', r: 1, e: 'São três quadrimestres ao todo.' }] },
    { id: 'wv-j3', tipo: 'liga', t: 'A ARO é permitida?', op: ['Permitida', 'Proibida'], itens: [
      { q: 'Em 5 de janeiro', r: 1, e: 'Só a partir do décimo dia do ano.' }, { q: 'Em março do primeiro ano de mandato, sem outra ARO', r: 0, e: 'Está no período permitido.' }] },
    { id: 'wv-j4', tipo: 'liga', t: 'O dinheiro da venda de um prédio pode pagar?', op: ['Pode', 'Não pode'], itens: [
      { q: 'A construção de uma escola', r: 0, e: 'É despesa de capital.' }, { q: 'A conta de luz', r: 1, e: 'É despesa corrente.' }] },
    { id: 'wv-j5', tipo: 'liga', t: 'RREO ou RGF?', op: ['RREO', 'RGF'], itens: [
      { q: 'Sai a cada bimestre', r: 0, e: 'Mostra a execução do orçamento.' }, { q: 'Compara a despesa de pessoal com o limite', r: 1, e: 'Mostra o cumprimento dos limites.' }] }
  ],
  fonte: {
    v29: { r: 'LRF, arts. 29, I a III e §§ 1º e 3º, e 30, § 7º', u: R, t: 'Artigo 29 […] I - dívida pública <b>consolidada ou fundada</b>: montante total, apurado sem duplicidade, das obrigações financeiras do ente da Federação, assumidas em virtude de leis, contratos, convênios ou tratados e da realização de operações de crédito, para amortização em prazo <b>superior a doze meses</b>; II - dívida pública <b>mobiliária</b>: dívida pública representada por <b>títulos</b> emitidos pela União, inclusive os do Banco Central do Brasil, Estados e Municípios; III - operação de crédito: compromisso financeiro assumido em razão de mútuo, abertura de crédito, emissão e aceite de título, <b>aquisição financiada de bens</b> […].<br>§ 1º <b>Equipara-se a operação de crédito</b> a assunção, o reconhecimento ou a <b>confissão de dívidas</b> pelo ente da Federação […].<br>§ 3º Também integram a dívida pública consolidada as operações de crédito de prazo <b>inferior a doze meses cujas receitas tenham constado do orçamento</b>.<br>Artigo 30 […] § 7º Os <b>precatórios judiciais não pagos</b> durante a execução do orçamento em que houverem sido incluídos integram a dívida consolidada, para fins de aplicação dos limites.' },
    v31: { r: 'LRF, art. 31, caput e §§ 1º e 2º', u: R, t: 'Artigo 31. Se a dívida consolidada de um ente da Federação ultrapassar o respectivo limite ao final de um quadrimestre, deverá ser a ele reconduzida até o término dos <b>três subseqüentes</b>, reduzindo o excedente em pelo menos <b>25%</b> (vinte e cinco por cento) no primeiro.<br>§ 1º Enquanto perdurar o excesso, o ente que nele houver incorrido: I - estará <b>proibido de realizar operação de crédito</b> interna ou externa, inclusive por antecipação de receita, ressalvadas as para pagamento de dívidas mobiliárias; II - obterá <b>resultado primário</b> necessário à recondução da dívida ao limite, promovendo, entre outras medidas, limitação de empenho, na forma do artigo 9º.<br>§ 2º Vencido o prazo para retorno da dívida ao limite, e enquanto perdurar o excesso, o ente ficará também <b>impedido de receber transferências voluntárias</b> da União ou do Estado.' },
    v36: { r: 'LRF, arts. 35, caput, e 36, caput', u: R, t: 'Artigo 35. É <b>vedada a realização de operação de crédito entre um ente da Federação</b>, diretamente ou por intermédio de fundo, autarquia, fundação ou empresa estatal dependente, <b>e outro</b>, inclusive suas entidades da administração indireta, ainda que sob a forma de novação, refinanciamento ou postergação de dívida contraída anteriormente.<br>Artigo 36. É proibida a operação de crédito entre uma <b>instituição financeira estatal e o ente da Federação que a controle</b>, na qualidade de beneficiário do empréstimo.' },
    v38: { r: 'LRF, art. 38, caput, I, II e IV', u: R, t: 'Artigo 38. A operação de crédito por antecipação de receita destina-se a atender <b>insuficiência de caixa durante o exercício financeiro</b> e cumprirá as exigências mencionadas no artigo 32 e mais as seguintes: I - realizar-se-á somente a partir do <b>décimo dia do início do exercício</b>; II - deverá ser liquidada, com juros e outros encargos incidentes, até o dia <b>dez de dezembro</b> de cada ano; […] IV - estará <b>proibida</b>: a) enquanto existir operação anterior da mesma natureza não integralmente resgatada; b) no <b>último ano de mandato</b> do Presidente, Governador ou Prefeito Municipal.' },
    v40: { r: 'LRF, arts. 40, §§ 1º, I, 5º e 10, e 44', u: R, t: 'Artigo 40 […] § 1º A garantia estará condicionada ao oferecimento de <b>contragarantia, em valor igual ou superior</b> ao da garantia a ser concedida, e à adimplência da entidade que a pleitear […], observado o seguinte: I - <b>não será exigida</b> contragarantia de órgãos e entidades do <b>próprio ente</b>; […]<br>§ 5º É <b>nula</b> a garantia concedida acima dos limites fixados pelo <b>Senado Federal</b>.<br>§ 10. O ente da Federação cuja dívida tiver sido honrada pela União ou por Estado, em decorrência de garantia prestada em operação de crédito, terá <b>suspenso o acesso a novos créditos</b> ou financiamentos até a total liquidação da mencionada dívida.<br>Artigo 44. É <b>vedada</b> a aplicação da receita de capital derivada da <b>alienação de bens</b> e direitos que integram o patrimônio público para o financiamento de <b>despesa corrente</b>, salvo se destinada por lei aos regimes de <b>previdência social</b>, geral e próprio dos servidores públicos.' },
    v52: { r: 'LRF, arts. 48, § 1º, II, 52, caput, 54, caput, 55, § 2º, e 63, II, b', u: R, t: 'Artigo 48 […] § 1º A transparência será assegurada também mediante: […] II - liberação ao pleno conhecimento e acompanhamento da sociedade, <b>em tempo real</b>, de informações pormenorizadas sobre a execução orçamentária e financeira, em meios eletrônicos de acesso público; […]<br>Artigo 52. O relatório a que se refere o § 3º do artigo 165 da Constituição abrangerá todos os Poderes e o Ministério Público, será publicado até <b>trinta dias após o encerramento de cada bimestre</b> […].<br>Artigo 54. Ao final de cada <b>quadrimestre</b> será emitido pelos titulares dos Poderes e órgãos referidos no artigo 20 <b>Relatório de Gestão Fiscal</b> […].<br>Artigo 55 […] § 2º O relatório será publicado até <b>trinta dias</b> após o encerramento do período a que corresponder […].<br>Artigo 63. É facultado aos Municípios com população <b>inferior a cinqüenta mil habitantes</b> optar por: […] II - divulgar <b>semestralmente</b>: […] b) o Relatório de Gestão Fiscal; […]' }
  },
  lei: [['v29'], ['v31'], ['v36', 'v38'], ['v40'], ['v52']],
  subs: [['tip', 'Que dívida é essa'], ['lim', 'Limite e volta ao limite'], ['aro', 'Operações proibidas e ARO'], ['gar', 'Garantia e venda de bens'], ['tra', 'Transparência e relatórios']],
  tec: [],
  cards: [
    { id: 'wv-c1', f: 'O que é dívida consolidada?', v: 'Para pagar em <b>mais de 12 meses</b>' },
    { id: 'wv-c2', f: 'O que é dívida mobiliária?', v: 'Dívida em <b>títulos</b>' },
    { id: 'wv-c3', f: 'Operação curta que esteve no orçamento?', v: 'Entra na dívida <b>consolidada</b>' },
    { id: 'wv-c4', f: 'Precatório não pago no ano?', v: 'Entra na dívida <b>consolidada</b>, para o limite' },
    { id: 'wv-c5', f: 'Quem fixa o limite da dívida consolidada?', v: '<b>Senado Federal</b>' },
    { id: 'wv-c6', f: 'Prazo para a dívida voltar ao limite?', v: '<b>3 quadrimestres</b><br>25% no primeiro' },
    { id: 'wv-c7', f: 'Dívida com excesso: o que é proibido?', v: '<b>Operação de crédito</b><br>Salvo pagar dívida mobiliária' },
    { id: 'wv-c8', f: 'Banco estatal pode emprestar ao dono?', v: '<b>Não</b>' },
    { id: 'wv-c9', f: 'Para que serve a ARO?', v: 'Cobrir <b>falta de caixa</b> no ano' },
    { id: 'wv-c10', f: 'Datas da ARO?', v: '• Começa no <b>10º dia</b> do ano<br>• Paga até <b>10 de dezembro</b>' },
    { id: 'wv-c11', f: 'ARO no último ano de mandato?', v: '<b>Proibida</b>' },
    { id: 'wv-c12', f: 'Qual é o valor da contragarantia?', v: '<b>Igual ou maior</b> que a garantia' },
    { id: 'wv-c13', f: 'Venda de bens paga despesa corrente?', v: '<b>Não</b><br>Salvo previdência, por lei' },
    { id: 'wv-c14', f: 'RREO: qual é o período?', v: '<b>Bimestre</b><br>Até 30 dias depois' },
    { id: 'wv-c15', f: 'RGF: qual é o período?', v: '<b>Quadrimestre</b><br>Até 30 dias depois' },
    { id: 'wv-c16', f: 'O que mostra o RGF?', v: 'O cumprimento dos <b>limites</b>' },
    { id: 'wv-c17', f: 'Município com menos de 50 mil habitantes?', v: 'Pode divulgar o RGF por <b>semestre</b>' },
    { id: 'wv-c18', f: 'Como se divulga a execução do orçamento?', v: 'Em <b>tempo real</b>, na internet' }
  ],
  questoes: [
    { id: 'wv-ce01', b: 'Cebraspe', tipo: 'CE', s: 'tip', d: 2, k: 'wv-c2', l: ['v29'], pg: 't', q: 'A dívida pública representada por títulos é chamada de dívida fundada.', gab: 'E', x: ['fundada', 'mobiliária'], com: '<b>O correto seria:</b> <b>fundada</b> é outro nome da dívida consolidada.' },
    { id: 'wv-ce02', b: 'Cebraspe', tipo: 'CE', s: 'tip', d: 3, k: 'wv-c3', l: ['v29'], q: 'Integra a dívida consolidada a operação de crédito de prazo inferior a doze meses cuja receita tenha constado do orçamento.', gab: 'C', com: 'É uma <b>exceção</b> à regra dos doze meses.' },
    { id: 'wv-ce03', b: 'Cebraspe', tipo: 'CE', s: 'tip', d: 3, k: 'wv-c4', l: ['v29'], q: 'Os precatórios não pagos durante a execução do orçamento em que foram incluídos integram a dívida consolidada, para fins de aplicação dos limites.', gab: 'C', com: 'O atraso faz o valor <b>pesar no limite</b>.' },
    { id: 'wv-ce04', b: 'Cebraspe', tipo: 'CE', s: 'lim', d: 2, k: 'wv-c6', l: ['v31'], pg: 'k', q: 'A dívida consolidada que ultrapassar o limite deve voltar a ele em até dois quadrimestres.', gab: 'E', x: ['dois', 'três'], com: '<b>O correto seria:</b> o prazo de dois quadrimestres é o da despesa com <b>pessoal</b>.' },
    { id: 'wv-ce05', b: 'Cebraspe', tipo: 'CE', s: 'aro', d: 2, k: 'wv-c11', l: ['v38'], pg: 'i', q: 'A antecipação de receita orçamentária é permitida no último ano de mandato do prefeito.', gab: 'E', x: ['permitida', 'proibida'], com: '<b>O correto seria:</b> a regra evita deixar <b>dívida</b> para o sucessor.' },
    { id: 'wv-ce06', b: 'Cebraspe', tipo: 'CE', s: 'aro', d: 3, k: 'wv-c8', l: ['v36'], q: 'É proibido que um banco estatal conceda empréstimo ao ente da Federação que o controla.', gab: 'C', com: 'O ente não pode usar o banco como <b>caixa próprio</b>.' },
    { id: 'wv-ce07', b: 'Cebraspe', tipo: 'CE', s: 'gar', d: 3, k: 'wv-c12', l: ['v40'], pg: 'x', q: 'Para obter garantia da União, o Estado deve oferecer contragarantia de valor inferior ao da garantia.', gab: 'E', x: ['inferior', 'igual ou superior'], com: '<b>O correto seria:</b> a proteção precisa <b>cobrir</b> todo o valor garantido.' },
    { id: 'wv-ce08', b: 'Cebraspe', tipo: 'CE', s: 'gar', d: 3, k: 'wv-c13', l: ['v40'], q: 'O dinheiro da venda de bens públicos pode ser aplicado, se houver previsão em lei, no regime próprio de previdência dos servidores.', gab: 'C', com: 'É a <b>exceção</b> à proibição de pagar despesa corrente.' },
    { id: 'wv-ce09', b: 'Cebraspe', tipo: 'CE', s: 'tra', d: 2, k: 'wv-c14', l: ['v52'], q: 'O Relatório Resumido da Execução Orçamentária é publicado até trinta dias após o encerramento de cada bimestre.', gab: 'C', com: 'Ele abrange <b>todos os Poderes</b> e o Ministério Público.' },
    { id: 'wv-fgv01', b: 'FGV', tipo: 'ME', s: 'lim', d: 3, k: 'wv-c6', l: ['v31'], pg: 'k-kkk', q: 'Ao fim de um quadrimestre, a dívida consolidada de um Estado passou R$ 800 milhões do limite. No primeiro quadrimestre seguinte, a redução mínima deve ser de:',
      alt: ['R$ 80 milhões;', 'R$ 200 milhões;', 'R$ 267 milhões;', 'R$ 400 milhões;', 'R$ 800 milhões.'], gab: 1, com: '25% de 800 = <b>200 milhões</b>.', ex: ['Usou 10%.', '', 'Usou um terço, que é a regra de pessoal.', 'Usou metade.', 'O prazo total é de três quadrimestres.'] },
    { id: 'wv-fgv02', b: 'FGV', tipo: 'ME', s: 'aro', d: 3, k: 'wv-c10', l: ['v38'], pg: 'cccc-', q: 'Em 2027, primeiro ano de mandato, um prefeito quer cobrir falta de caixa com antecipação de receita. A operação será possível entre:',
      alt: ['1º de janeiro e 31 de dezembro;', '1º de janeiro e 10 de dezembro;', '10 de janeiro e 31 de dezembro;', '10 de fevereiro e 10 de novembro;', '10 de janeiro e 10 de dezembro.'], gab: 4, com: 'Ela começa no <b>10º dia</b> do ano e deve ser paga até 10 de dezembro.', ex: ['O período não abrange o ano inteiro.', 'Nos primeiros dias do ano, ela não é possível.', 'O pagamento vence antes.', 'A lei não usa essas datas.', ''] },
    { id: 'wv-fgv03', b: 'FGV', tipo: 'ME', s: 'tra', d: 3, k: 'wv-c17', l: ['v52'], pg: 'rr-rr', q: 'Um Município de 30 mil habitantes quer simplificar a divulgação de suas contas. Pela LRF, ele pode:',
      alt: ['divulgar suas contas só a cada mandato;', 'deixar de divulgar o Relatório de Gestão Fiscal;', 'divulgar o Relatório de Gestão Fiscal por semestre;', 'mostrar os dados só a quem pagar taxa;', 'descumprir os limites de pessoal.'], gab: 2, com: 'A opção vale para Municípios com <b>menos de 50 mil</b> habitantes.', ex: ['A lei não prevê isso.', 'Muda o período, e não o dever.', '', 'A divulgação é ampla.', 'Os limites continuam valendo.'] },
    { id: 'wv-fgv04', b: 'FGV', tipo: 'ME', s: 'tra', d: 3, k: 'wv-c16', l: ['v52'], pg: '-cccc', q: 'Uma jornalista quer saber se um governo respeitou, no quadrimestre, os limites de despesa com pessoal e de dívida. O documento próprio para isso é:',
      alt: ['o Relatório de Gestão Fiscal;', 'o Relatório Resumido da Execução Orçamentária;', 'a lei orçamentária anual;', 'o plano plurianual;', 'a nota de empenho.'], gab: 0, com: 'Ele <b>compara</b> os gastos com os limites da lei.', ex: ['', 'Ele mostra a execução, por bimestre.', 'Ela prevê a receita e fixa a despesa.', 'Ele traz objetivos e metas de médio prazo.', 'Ela é o documento de um empenho.'] },
    { id: 'wv-fgv05', b: 'FGV', tipo: 'ME', s: 'gar', d: 3, k: 'wv-c13', l: ['v40'], pg: 'rrr-r', q: 'Um Estado vendeu um prédio por R$ 50 milhões e quer usar todo o dinheiro. Não há lei que o destine à previdência. O uso permitido é:',
      alt: ['o pagamento da conta de energia;', 'o pagamento de salários;', 'a compra de papel para as escolas;', 'a construção de um hospital;', 'o pagamento de diárias de viagem.'], gab: 3, com: 'A obra é despesa <b>de capital</b>.', ex: ['É despesa corrente.', 'É despesa corrente.', 'É despesa corrente.', '', 'É despesa corrente.'] },
    { id: 'wv-fgv06', b: 'FGV', tipo: 'ME', s: 'lim', d: 3, k: 'wv-c7', l: ['v31'], pg: 'r-rrr', q: 'A dívida consolidada de um Município está acima do limite. Enquanto durar o excesso, ele pode contratar operação de crédito para:',
      alt: ['construir escolas;', 'pagar dívida mobiliária;', 'cobrir falta de caixa, por antecipação de receita;', 'pagar salários atrasados;', 'comprar ônibus.'], gab: 1, com: 'A exceção é só para as dívidas <b>em títulos</b>.', ex: ['A proibição alcança esse empréstimo.', '', 'A lei proíbe também essa operação.', 'A proibição alcança esse empréstimo.', 'A proibição alcança esse empréstimo.'] },
    { id: 'wv-fgv07', b: 'FGV', tipo: 'ME', s: 'aro', d: 3, k: 'wv-c9', l: ['v38'], pg: 'cccc-', q: 'Em março, um Município sabe que receberá o IPTU só em maio, mas precisa pagar fornecedores em abril. O empréstimo feito para cobrir essa falta momentânea de caixa é:',
      alt: ['a renúncia de receita;', 'a emissão de dívida fundada;', 'a transferência voluntária;', 'a contragarantia;', 'a operação de crédito por antecipação de receita.'], gab: 4, com: 'A dívida deve ser paga no <b>mesmo ano</b>.', ex: ['Ela é abrir mão de tributo.', 'Ela é de prazo longo.', 'Ela não é empréstimo.', 'Ela protege quem deu a garantia.', ''] },
    { id: 'wv-fcc01', b: 'FCC', tipo: 'ME', s: 'tip', d: 2, k: 'wv-c1', l: ['v29'], pg: 'kk-kk', q: 'A dívida consolidada reúne obrigações com prazo de amortização superior a',
      alt: ['três meses.', 'seis meses.', 'doze meses.', 'vinte e quatro meses.', 'sessenta meses.'], gab: 2, com: 'É também chamada de dívida <b>fundada</b>.', ex: ['A lei usa prazo maior.', 'A lei usa prazo maior.', '', 'A lei usa prazo menor.', 'A lei usa prazo menor.'] },
    { id: 'wv-fcc02', b: 'FCC', tipo: 'ME', s: 'lim', d: 2, k: 'wv-c5', pg: '-cccc', q: 'Os limites globais da dívida consolidada de Estados e Municípios são fixados pelo',
      alt: ['Senado Federal.', 'Banco Central do Brasil.', 'Supremo Tribunal Federal.', 'Tribunal de Contas da União.', 'Presidente da República.'], gab: 0, com: 'Eles são um percentual da <b>receita corrente líquida</b>.', ex: ['', 'Ele não fixa esses limites.', 'Ele não fixa esses limites.', 'Ele fiscaliza.', 'Ele apenas propõe.'] },
    { id: 'wv-fcc03', b: 'FCC', tipo: 'ME', s: 'tra', d: 2, k: 'wv-c15', l: ['v52'], pg: 'kkk-k', q: 'O Relatório de Gestão Fiscal é emitido, em regra, ao final de cada',
      alt: ['mês.', 'bimestre.', 'semestre.', 'quadrimestre.', 'ano.'], gab: 3, com: 'A publicação ocorre em até <b>30 dias</b>.', ex: ['A lei usa outro período.', 'É o período do RREO.', 'Só por opção de Municípios pequenos.', '', 'A lei usa período menor.'] },
    { id: 'wv-fcc04', b: 'FCC', tipo: 'ME', s: 'tra', d: 2, k: 'wv-c18', l: ['v52'], pg: 'r-rrr', q: 'A LRF exige que as informações detalhadas sobre a execução orçamentária sejam liberadas à sociedade',
      alt: ['só ao fim do mandato.', 'em tempo real.', 'só por ordem judicial.', 'só aos servidores do ente.', 'a cada cinco anos.'], gab: 1, com: 'O acesso é por <b>meio eletrônico</b> público.', ex: ['A lei exige divulgação imediata.', '', 'A lei não exige ordem judicial.', 'O acesso é de todos.', 'A lei exige divulgação imediata.'] },
    { id: 'wv-fcc05', b: 'FCC', tipo: 'ME', s: 'aro', d: 2, k: 'wv-c10', l: ['v38'], pg: '-kkkk', q: 'A operação de crédito por antecipação de receita deve ser paga, com juros e encargos, até o dia',
      alt: ['10 de dezembro.', '30 de junho.', '30 de novembro.', '31 de agosto.', '31 de dezembro.'], gab: 0, com: 'O empréstimo <b>não passa</b> de um ano para o outro.', ex: ['', 'A lei fixa data posterior.', 'A lei fixa data posterior.', 'A lei fixa data posterior.', 'A lei fixa data anterior.'] },
    { id: 'wv-fcc06', b: 'FCC', tipo: 'ME', s: 'gar', d: 3, k: 'wv-c12', l: ['v40'], pg: 'rrrr-', q: 'A concessão de garantia por um ente a outro depende',
      alt: ['de sorteio entre os interessados.', 'da renúncia a impostos.', 'da doação de um imóvel.', 'de aprovação em referendo.', 'de contragarantia de valor igual ou superior.'], gab: 4, com: 'Também se exige que o interessado esteja <b>em dia</b> com quem garante.', ex: ['A lei não prevê isso.', 'A lei não prevê isso.', 'A lei não prevê isso.', 'A lei não prevê isso.', ''] },
    { id: 'wv-fcc07', b: 'FCC', tipo: 'ME', s: 'tip', d: 3, k: 'wv-c1', l: ['v29'], pg: 'cc-cc', q: 'Integra a dívida consolidada o empréstimo',
      alt: ['por antecipação de receita, pago no mesmo ano.', 'que o ente ainda não contratou.', 'com prazo de dez anos.', 'que o ente concedeu a um particular.', 'já totalmente quitado.'], gab: 2, com: 'O critério é o prazo <b>acima de 12 meses</b>.', ex: ['Ele é curto e não consta do orçamento como receita.', 'Não há obrigação assumida.', '', 'Nesse caso, o ente é credor.', 'A dívida acabou.'] },
    { id: 'wv-fcc08', b: 'FCC', tipo: 'ME', s: 'lim', d: 1, k: 'wv-c6', l: ['v31'], pg: 'kkk-k', q: 'No primeiro quadrimestre após ultrapassar o limite da dívida consolidada, o ente deve reduzir o excedente em, pelo menos,',
      alt: ['5%.', '10%.', '15%.', '25%.', '50%.'], gab: 3, com: 'O restante sai até o <b>terceiro</b> quadrimestre.', ex: ['A lei exige mais.', 'A lei exige mais.', 'A lei exige mais.', '', 'A lei exige menos.'] }
  ]
});
})();
