/* Central de Estudos — Auditoria › Auditoria fiscal e contas contábeis. Conteúdo autoral; ids FIXOS. */
(() => {
const L9 = 'https://www.planalto.gov.br/ccivil_03/leis/l9430.htm', DL = 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1598.htm';
centralAdd({
  id: 'aud-fiscal', revisado: '2026-12-26', conferido: '2026-12-26',
  fontes: 'Decreto-Lei 1.598/1977, art. 12, e Lei 9.430/1996, arts. 40 a 42, conferidos no Planalto; testes nas contas, doutrina consagrada; exemplos e contas próprios',
  resumo: [
    { t: '💸 Caixa estourado', ini: 'ninguém tira da gaveta mais dinheiro do que há nela. Se o livro mostra isso, faltou registrar alguma entrada.', h: `
      <p><b>Saldo credor de caixa</b> = pagamentos registrados <b>maiores</b> que o dinheiro disponível.</p>
      <p><b>Exemplo:</b> saldo inicial de 50 + entradas de 120 − pagamentos de 200 = <b>30 credor</b>.</p>
      <p>A lei <b>presume omissão de receita</b>. A presunção é <b>relativa</b>: o contribuinte pode provar o contrário.</p>
      <p><b>Cuidado com a conta:</b> em uma série contínua, <b>não some</b> os saldos credores. O <b>maior</b> deles mostra a falta mínima acumulada.</p>` },
    { t: '🙈 Pagamento e passivo', ini: 'para o caixa não estourar no papel, a empresa pode esconder pagamentos ou fingir que ainda deve.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Situação</th><th>O que aparece</th></tr></thead><tbody>
      <tr><td><b>Pagamento não escriturado</b></td><td>Compra ou bem <b>fora</b> dos registros</td></tr>
      <tr><td><b>Passivo fictício</b></td><td>Dívida <b>já paga</b> ou <b>sem comprovação</b>, ainda no passivo</td></tr></tbody></table></div>
      <p>Os dois casos também fazem <b>presumir</b> omissão de receita.</p>
      <p><b>Não confunda:</b></p>
      <ul><li>passivo <b>fictício:</b> registrado, mas <b>não existe</b>;</li><li>passivo <b>oculto:</b> existe, mas <b>não foi registrado</b>.</li></ul>` },
    { t: '🏦 Depósitos e suprimentos', ini: 'entrou dinheiro no banco? O Fisco pergunta de onde veio. Sem prova, a lei trata como receita.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Caso</th><th>Regra</th></tr></thead><tbody>
      <tr><td><b>Depósito sem origem</b></td><td>Presume omissão, se o titular, <b>intimado</b>, não comprovar a <b>origem</b></td></tr>
      <tr><td><b>Dinheiro posto por sócio</b></td><td><b>Provada</b> a omissão, pode servir para <b>arbitrar</b> a receita, sem prova da <b>entrega</b> e da <b>origem</b></td></tr></tbody></table></div>
      <ul><li>Os créditos são vistos <b>um a um</b>.</li><li><b>Transferências</b> entre contas da mesma pessoa <b>não contam</b>.</li></ul>` },
    { t: '📦 Contar mercadorias', ini: 'some o que havia com o que entrou. Tire o que sobrou. O resto só pode ter saído.', h: `
      <p><b>Saídas esperadas</b> = estoque inicial + compras − estoque final.</p>
      <p><b>Exemplo:</b> 200 + 900 − 150 = <b>950</b> saídas. Vendas registradas: 870. Diferença: <b>80</b>.</p>
      <p>Receita omitida = diferença <b>×</b> preço <b>médio</b>. Com preço de R$ 50: 80 × 50 = <b>R$ 4.000</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Contagem física</th><th>Primeira suspeita</th></tr></thead><tbody>
      <tr><td><b>Menor</b> que a esperada</td><td><b>Venda</b> sem registro</td></tr>
      <tr><td><b>Maior</b> que a esperada</td><td><b>Compra</b> sem registro</td></tr></tbody></table></div>
      <p>Antes de concluir, verifique perdas, devoluções e bens de terceiros.</p>` },
    { t: '🔎 Testes nas contas', ini: 'em geral, o risco do ativo é estar inflado. O do passivo é estar escondido. Por isso, os testes têm direção.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Conta</th><th>Teste típico</th></tr></thead><tbody>
      <tr><td><b>Caixa</b></td><td><b>Contagem</b> física</td></tr>
      <tr><td><b>Bancos</b></td><td><b>Confirmação</b> externa e conciliação</td></tr>
      <tr><td><b>Clientes</b></td><td><b>Confirmação</b> e recebimentos posteriores</td></tr>
      <tr><td><b>Estoques</b></td><td><b>Acompanhar</b> o inventário</td></tr>
      <tr><td><b>Fornecedores</b></td><td>Pagamentos <b>posteriores</b> ao balanço</td></tr></tbody></table></div>
      <p><b>Direção do teste:</b></p>
      <ul><li>do <b>registro</b> ao documento: vê se o registrado <b>existe</b>;</li><li>do <b>documento</b> ao registro: vê se <b>falta</b> algo.</li></ul>` }
  ],
  bizus: ['Caixa nunca fica negativo.', 'Fictício está no papel; oculto está fora dele.', 'Depósito sem origem, depois de intimado: receita.', 'Inicial mais compras menos final.', 'Do livro ao papel: existe? Do papel ao livro: falta?'],
  jogos: [
    { id: 'fs-j1', tipo: 'separa', t: 'Sobre o saldo credor de caixa, certo ou errado?', op: ['Certo', 'Errado'], itens: [
      { q: 'Faz presumir omissão de receita', r: 0, e: 'É hipótese prevista em lei.' }, { q: 'O contribuinte não pode se defender', r: 1, e: 'Ele pode provar o contrário.' }] },
    { id: 'fs-j2', tipo: 'liga', t: 'Fictício ou oculto?', op: ['Passivo fictício', 'Passivo oculto'], itens: [
      { q: 'Dívida paga que continua no balanço', r: 0, e: 'Está registrada, mas não existe mais.' }, { q: 'Dívida real que não foi registrada', r: 1, e: 'Existe, mas está fora do balanço.' }] },
    { id: 'fs-j3', tipo: 'separa', t: 'Entra na conta de depósitos sem origem?', op: ['Entra', 'Não entra'], itens: [
      { q: 'Transferência entre contas da própria empresa', r: 1, e: 'A lei manda excluir.' }, { q: 'Crédito que a empresa, intimada, não explicou', r: 0, e: 'A lei presume omissão.' }] },
    { id: 'fs-j4', tipo: 'separa', t: 'Havia 10, entraram 20 e sobraram 5. Certo ou errado?', op: ['Certo', 'Errado'], itens: [
      { q: 'Saíram 25 unidades', r: 0, e: '10 + 20 − 5.' }, { q: 'Se há nota de 22 vendas, faltam 5', r: 1, e: 'Faltam 3: 25 − 22.' }] },
    { id: 'fs-j5', tipo: 'liga', t: 'Qual teste combina?', op: ['Contagem física', 'Confirmação externa'], itens: [
      { q: 'Dinheiro em caixa', r: 0, e: 'Conta-se o dinheiro.' }, { q: 'Saldo a receber de um cliente', r: 1, e: 'Pergunta-se ao cliente.' }] }
  ],
  fonte: {
    d12: { r: 'Decreto-Lei 1.598/1977, art. 12, § 2º', u: DL, t: '§ 2º - O fato de a escrituração indicar <b>saldo credor de caixa</b> ou a manutenção, no passivo, de <b>obrigações já pagas</b>, autoriza <b>presunção de omissão</b> no registro de receita, <b>ressalvada ao contribuinte a prova da improcedência</b> da presunção.' },
    d13: { r: 'Decreto-Lei 1.598/1977, art. 12, § 3º', u: DL, t: '§ 3º - <b>Provada</b>, por indícios na escrituração do contribuinte ou qualquer outro elemento de prova, a omissão de receita, a autoridade tributária poderá <b>arbitrá-la</b> com base no valor dos <b>recursos de caixa fornecidos à empresa</b> por administradores, sócios da sociedade não anônima, titular da empresa individual, ou pelo acionista controlador da companhia, se a <b>efetividade da entrega</b> e a <b>origem dos recursos</b> não forem comprovadamente demonstradas.' },
    a40: { r: 'Lei 9.430/1996, art. 40', u: L9, t: 'Artigo 40. A <b>falta de escrituração de pagamentos</b> efetuados pela pessoa jurídica, assim como a manutenção, no passivo, de <b>obrigações cuja exigibilidade não seja comprovada</b>, caracterizam, também, <b>omissão de receita</b>.' },
    a41: { r: 'Lei 9.430/1996, art. 41 (trechos)', u: L9, t: 'Artigo 41. A omissão de receita poderá, também, ser determinada a partir de <b>levantamento por espécie das quantidades</b> de matérias-primas e produtos intermediários utilizados no processo produtivo da pessoa jurídica. […]<br>§ 2º Considera-se receita omitida, nesse caso, o valor resultante da <b>multiplicação das diferenças de quantidades</b> […] pelas respectivos <b>preços médios</b> de venda ou de compra, conforme o caso […].<br>§ 3º Os critérios […] aplicam-se, também, às <b>empresas comerciais</b>, relativamente às mercadorias adquiridas para revenda.' },
    a42: { r: 'Lei 9.430/1996, art. 42 (trechos)', u: L9, t: 'Artigo 42. Caracterizam-se também omissão de receita ou de rendimento os <b>valores creditados em conta de depósito ou de investimento</b> […], em relação aos quais o titular, pessoa física ou jurídica, <b>regularmente intimado, não comprove</b>, mediante documentação hábil e idônea, a <b>origem dos recursos</b> utilizados nessas operações. […]<br>§ 3º Para efeito de determinação da receita omitida, os créditos serão analisados <b>individualizadamente</b>, observado que não serão considerados:<br>I - os decorrentes de <b>transferências de outras contas da própria pessoa</b> física ou jurídica; […]' }
  },
  lei: [['d12'], ['a40', 'd12'], ['a42', 'd13'], ['a41'], []],
  subs: [['cai', 'Saldo credor de caixa'], ['pas', 'Pagamentos e passivo'], ['dep', 'Depósitos e suprimentos'], ['qtd', 'Levantamento de quantidades'], ['tes', 'Testes nas contas']],
  tec: [],
  cards: [
    { id: 'fs-c1', f: 'O que o saldo credor de caixa faz presumir?', v: '<b>Omissão de receita</b>' },
    { id: 'fs-c2', f: 'A presunção admite prova contrária?', v: '<b>Sim.</b><br>A prova cabe ao contribuinte.' },
    { id: 'fs-c3', f: 'Vários saldos credores na mesma série?', v: 'Não some.<br>Use o <b>maior</b>.' },
    { id: 'fs-c4', f: 'Passivo fictício × oculto?', v: '• Fictício: registrado, <b>não existe</b><br>• Oculto: existe, <b>não registrado</b>' },
    { id: 'fs-c5', f: 'Pagamento não escriturado?', v: 'Também faz presumir <b>omissão de receita</b>' },
    { id: 'fs-c6', f: 'Depósito sem origem: o que é preciso antes?', v: '<b>Intimar</b> o titular para comprovar' },
    { id: 'fs-c7', f: 'Transferência entre contas próprias conta como omissão?', v: '<b>Não</b>' },
    { id: 'fs-c8', f: 'Como achar as saídas de mercadorias?', v: 'Estoque inicial + compras <b>− estoque final</b>' },
    { id: 'fs-c9', f: 'Do registro ao documento: testa o quê?', v: 'Se o registrado <b>existe</b>' },
    { id: 'fs-c10', f: 'Do documento ao registro: testa o quê?', v: 'Se <b>falta</b> registrar algo' },
    { id: 'fs-c11', f: 'Dinheiro posto por sócio: quando serve para arbitrar?', v: 'Com omissão <b>provada</b> e sem prova de entrega e origem' }
  ],
  questoes: [
    { id: 'fs-ce01', b: 'Cebraspe', tipo: 'CE', s: 'cai', d: 2, k: 'fs-c1', l: ['d12'], q: 'A indicação, na escrituração, de saldo credor de caixa autoriza a presunção de omissão no registro de receita.', gab: 'C', com: 'Não se paga com dinheiro que não existe: <b>faltou registrar</b> alguma entrada.' },
    { id: 'fs-ce02', b: 'Cebraspe', tipo: 'CE', s: 'cai', d: 2, k: 'fs-c2', l: ['d12'], pg: 'x', q: 'A presunção de omissão de receita decorrente de saldo credor de caixa não admite prova em contrário pelo contribuinte.', gab: 'E', x: ['não admite', 'admite'], com: '<b>O correto seria:</b> a presunção é <b>relativa</b>. A lei ressalva a prova da improcedência.' },
    { id: 'fs-ce03', b: 'Cebraspe', tipo: 'CE', s: 'pas', d: 3, k: 'fs-c4', l: ['d12'], q: 'A manutenção, no passivo, de obrigação já paga é hipótese de passivo fictício e pode indicar omissão de receita.', gab: 'C', com: 'A dívida está <b>registrada</b>, mas não existe mais. O pagamento foi escondido.' },
    { id: 'fs-ce04', b: 'Cebraspe', tipo: 'CE', s: 'pas', d: 3, k: 'fs-c4', pg: 'c', q: 'Uma dívida real com fornecedor que deixou de ser contabilizada caracteriza passivo fictício.', gab: 'E', x: ['fictício', 'oculto'], com: '<b>O correto seria:</b> ela <b>existe</b>, mas está fora dos registros. No fictício, ocorre o contrário.' },
    { id: 'fs-ce05', b: 'Cebraspe', tipo: 'CE', s: 'dep', d: 3, k: 'fs-c6', l: ['a42'], pg: 'r', q: 'Depósito bancário sem origem comprovada caracteriza omissão de receita mesmo que o titular não tenha sido intimado.', gab: 'E', x: ['mesmo que o titular não tenha sido intimado', 'quando o titular, regularmente intimado, não comprovar a origem'], com: '<b>O correto seria:</b> a lei exige a <b>intimação</b> regular antes da presunção.' },
    { id: 'fs-ce06', b: 'Cebraspe', tipo: 'CE', s: 'dep', d: 2, k: 'fs-c7', l: ['a42'], q: 'Na apuração de receita omitida com base em depósitos bancários, não são consideradas as transferências entre contas da própria empresa.', gab: 'C', com: 'O dinheiro só <b>mudou de conta</b>. Não houve ingresso novo.' },
    { id: 'fs-ce07', b: 'Cebraspe', tipo: 'CE', s: 'qtd', d: 3, k: 'fs-c8', l: ['a41'], pg: 'k', q: 'Com estoque inicial de 200 unidades, compras de 900 e estoque final de 150, a saída esperada de mercadorias é de 1.250 unidades.', gab: 'E', x: ['1.250', '950'], com: '<b>O correto seria:</b> 200 + 900 − 150 = <b>950</b>. O estoque final é subtraído.' },
    { id: 'fs-ce08', b: 'Cebraspe', tipo: 'CE', s: 'tes', d: 3, k: 'fs-c9', pg: 'i', q: 'Para verificar se as vendas registradas de fato existiram, o auditor deve partir dos documentos para os registros.', gab: 'E', x: ['dos documentos para os registros', 'dos registros para os documentos'], com: '<b>O correto seria:</b> partir do <b>registro</b> testa a existência. Partir do documento testa se falta registrar algo.' },
    { id: 'fs-ce09', b: 'Cebraspe', tipo: 'CE', s: 'tes', d: 2, k: 'fs-c10', q: 'O exame de pagamentos feitos logo após a data do balanço ajuda a identificar passivos que não foram registrados.', gab: 'C', com: 'O pagamento de janeiro pode revelar uma dívida que <b>já existia</b> em dezembro.' },
    { id: 'fs-fgv01', b: 'FGV', tipo: 'ME', s: 'cai', d: 2, k: 'fs-c1', l: ['d12'], pg: '-kkkk', q: 'Uma loja iniciou o mês com R$ 50.000,00 em caixa. Registrou entradas de R$ 120.000,00 e pagamentos de R$ 200.000,00, todos em dinheiro. A escrituração revela saldo:',
      alt: ['credor de R$ 30.000,00;', 'devedor de R$ 30.000,00;', 'credor de R$ 80.000,00;', 'credor de R$ 150.000,00;', 'devedor de R$ 370.000,00.'], gab: 0, com: '50.000 + 120.000 − 200.000 = <b>−30.000</b>. É o caixa estourado.', ex: ['', 'O valor está certo, mas a natureza está errada.', 'Esqueceu o saldo inicial.', 'Esqueceu as entradas.', 'Somou os pagamentos.'] },
    { id: 'fs-fgv02', b: 'FGV', tipo: 'ME', s: 'cai', d: 3, k: 'fs-c3', l: ['d12'], pg: 'kk-kk', q: 'Em uma série contínua, sem ajustes intermediários, o caixa de uma empresa mostrou saldo credor de R$ 3.000,00 no dia 5 e de R$ 9.000,00 no dia 12. Nos demais dias, o saldo foi devedor. A insuficiência mínima acumulada é de:',
      alt: ['R$ 3.000,00;', 'R$ 6.000,00;', 'R$ 9.000,00;', 'R$ 12.000,00;', 'R$ 27.000,00.'], gab: 2, com: 'A falta do dia 12 <b>já inclui</b> a do dia 5. Somar contaria duas vezes.', ex: ['É só a primeira falta.', 'É a diferença entre as duas faltas.', '', 'Somou as faltas e contou parte delas duas vezes.', 'Multiplicou valores sem sentido.'] },
    { id: 'fs-fgv03', b: 'FGV', tipo: 'ME', s: 'pas', d: 3, k: 'fs-c5', l: ['a40'], pg: 'xxx-x', q: 'Um auditor encontrou, em uma fábrica, uma máquina comprada à vista que não aparece na contabilidade. O pagamento também não foi escriturado. À luz da Lei 9.430/1996, o fato:',
      alt: ['não tem relevância fiscal, pois máquina não é receita;', 'indica despesa registrada em dobro;', 'caracteriza passivo fictício;', 'caracteriza omissão de receita, pela falta de escrituração do pagamento;', 'comprova doação feita pela fábrica.'], gab: 3, com: 'O dinheiro usado também estava <b>fora</b> dos registros.', ex: ['O problema é a origem do dinheiro.', 'Nada foi registrado.', 'Não há dívida registrada.', '', 'Não há indício de doação.'] },
    { id: 'fs-fgv04', b: 'FGV', tipo: 'ME', s: 'dep', d: 3, k: 'fs-c6', l: ['a42'], pg: '-rxxx', q: 'A fiscalização identificou R$ 500.000,00 em créditos na conta de uma empresa. Destes, R$ 180.000,00 vieram de outra conta dela. Intimada, a empresa comprovou a origem de R$ 200.000,00 do restante, que já haviam sido tributados. A omissão presumida é de:',
      alt: ['R$ 120.000,00;', 'R$ 200.000,00;', 'R$ 300.000,00;', 'R$ 320.000,00;', 'R$ 500.000,00.'], gab: 0, com: '500.000 − 180.000 − 200.000 = <b>120.000</b>.', ex: ['', 'É o valor comprovado.', 'Ignorou a transferência entre contas próprias.', 'Ignorou o valor comprovado.', 'Ignorou a transferência e a comprovação.'] },
    { id: 'fs-fgv05', b: 'FGV', tipo: 'ME', s: 'dep', d: 3, k: 'fs-c11', l: ['d13'], pg: 'x-xxr', q: 'A omissão de receita de uma sociedade limitada foi provada pelo Fisco. No mesmo período, um sócio entregou dinheiro ao caixa, sem documento que mostre a origem e a efetiva entrega. Nesse caso, a autoridade:',
      alt: ['deve ignorar o valor, por ser do sócio;', 'pode arbitrar a receita omitida com base no valor fornecido pelo sócio;', 'deve tratar o valor como capital social;', 'deve extinguir o crédito tributário;', 'só pode agir se o sócio confessar.'], gab: 1, com: 'Exigem-se as <b>duas</b> provas: a da entrega e a da origem.', ex: ['A lei permite usá-lo.', '', 'Não há prova de que seja capital.', 'Não há motivo para extinção.', 'A lei não exige confissão.'] },
    { id: 'fs-fgv06', b: 'FGV', tipo: 'ME', s: 'qtd', d: 3, k: 'fs-c8', l: ['a41'], pg: 'k-kkk', q: 'Uma loja vende um só modelo de ventilador. Tinha 500 no início do ano, comprou 2.000 e contou 560 no fim. As notas de venda somam 1.900 unidades. O preço médio de venda é de R$ 120,00. A receita omitida estimada é de:',
      alt: ['R$ 2.400,00;', 'R$ 4.800,00;', 'R$ 7.200,00;', 'R$ 12.000,00;', 'R$ 67.200,00.'], gab: 1, com: 'Saídas: 500 + 2.000 − 560 = 1.940. Diferença: 40. 40 × 120 = <b>4.800</b>.', ex: ['Usou metade da diferença.', '', 'Usou 60, que é a variação do estoque.', 'Usou uma diferença de 100 unidades.', 'Usou o estoque final inteiro.'] },
    { id: 'fs-fgv07', b: 'FGV', tipo: 'ME', s: 'tes', d: 2, k: 'fs-c10', pg: 'ixxc-', q: 'Uma auditora suspeita de que um fornecedor não foi registrado no passivo de 31/12. O procedimento mais indicado é:',
      alt: ['partir do saldo registrado e buscar a nota de cada valor;', 'contar o dinheiro em caixa;', 'recalcular a depreciação;', 'confirmar os saldos com os clientes;', 'examinar notas e pagamentos posteriores a 31/12 e ver se já eram devidos nessa data.'], gab: 4, com: 'Ela procura o que está <b>fora</b> dos registros. Por isso, parte de fora deles.', ex: ['Só testa o que já está registrado.', 'Não revela a dívida.', 'Não tem relação com fornecedores.', 'Clientes tratam de valores a receber.', ''] },
    { id: 'fs-fcc01', b: 'FCC', tipo: 'ME', s: 'cai', d: 1, k: 'fs-c1', l: ['d12'], pg: 'cc-cc', q: 'A existência de saldo credor na conta caixa autoriza a presunção de',
      alt: ['excesso de receita registrada.', 'distribuição de lucros.', 'omissão de receita.', 'depreciação acelerada.', 'aumento de capital.'], gab: 2, com: 'É a situação conhecida como <b>estouro de caixa</b>.', ex: ['Com receita a mais, o caixa sobraria.', 'Não é o que a lei presume.', '', 'Ela não movimenta o caixa.', 'Não é o que a lei presume.'] },
    { id: 'fs-fcc02', b: 'FCC', tipo: 'ME', s: 'cai', d: 3, k: 'fs-c2', l: ['d12'], pg: '-xixx', q: 'Quanto à presunção legal de omissão de receita por saldo credor de caixa, cabe',
      alt: ['ao contribuinte provar que a presunção não procede.', 'ao auditor independente julgar o caso.', 'ao Fisco provar o que a lei já presume.', 'ao Fisco provar que o dinheiro físico é negativo.', 'ao banco apresentar a defesa.'], gab: 0, com: 'Um lançamento <b>em dobro</b>, por exemplo, pode explicar o saldo.', ex: ['', 'O lançamento cabe à autoridade fiscal.', 'A presunção transfere essa tarefa.', 'Dinheiro físico não fica negativo.', 'A defesa é do contribuinte.'] },
    { id: 'fs-fcc03', b: 'FCC', tipo: 'ME', s: 'pas', d: 2, k: 'fs-c4', l: ['a40'], pg: 'cxc-x', q: 'A manutenção, no passivo, de obrigação cuja exigibilidade não seja comprovada caracteriza',
      alt: ['ativo oculto.', 'aumento do patrimônio líquido.', 'passivo oculto.', 'omissão de receita.', 'receita financeira.'], gab: 3, com: 'A lei trata esse caso como omissão, ao lado da <b>falta de escrituração de pagamentos</b>.', ex: ['É bem ou direito existente e não registrado.', 'Dívida a mais reduz o patrimônio líquido.', 'É dívida existente e não registrada.', '', 'Não há receita registrada.'] },
    { id: 'fs-fcc04', b: 'FCC', tipo: 'ME', s: 'dep', d: 2, k: 'fs-c6', l: ['a42'], pg: 'x-xxx', q: 'De acordo com a Lei 9.430/1996, para efeito de determinação da receita omitida, os créditos em conta bancária devem ser analisados',
      alt: ['só pelo saldo de fim de ano.', 'de maneira individualizada.', 'por amostragem não estatística.', 'só quando superam o faturamento.', 'em conjunto, pelo total anual.'], gab: 1, com: 'Assim, cada crédito pode ser <b>explicado</b> ou excluído.', ex: ['A lei olha cada crédito.', '', 'A lei exige outra forma.', 'Não há essa condição.', 'A análise não é pelo total.'] },
    { id: 'fs-fcc05', b: 'FCC', tipo: 'ME', s: 'qtd', d: 2, k: 'fs-c8', pg: 'iiki-', q: 'Estoque inicial: 300 unidades. Compras: 700. Vendas registradas: 800. Na contagem física, havia 170 unidades. A diferença sugere',
      alt: ['compra não registrada de 30 unidades.', 'compra não registrada de 200 unidades.', 'venda não registrada de 170 unidades.', 'devolução não registrada, pelo cliente, de 30 unidades.', 'venda não registrada de 30 unidades.'], gab: 4, com: 'Esperado: 300 + 700 − 800 = 200. Contado: 170. <b>Faltam 30</b>.', ex: ['A compra sem registro faria sobrar mercadoria.', '200 é o estoque esperado.', '170 é o estoque contado.', 'A devolução faria sobrar mercadoria.', ''] },
    { id: 'fs-fcc06', b: 'FCC', tipo: 'ME', s: 'qtd', d: 3, k: 'fs-c8', l: ['a41'], pg: 'xx-xx', q: 'Apurada a diferença de quantidades em levantamento por espécie, a receita omitida corresponde ao produto dessa diferença',
      alt: ['pelo maior preço já praticado.', 'pelo valor do capital social.', 'pelo respectivo preço médio.', 'pela alíquota do imposto.', 'pelo custo da mão de obra.'], gab: 2, com: 'A regra vale também para as <b>empresas comerciais</b>.', ex: ['A lei usa o preço médio.', 'Não tem relação com a conta.', '', 'A alíquota calcula o imposto, e não a receita.', 'Não tem relação com a conta.'] },
    { id: 'fs-fcc07', b: 'FCC', tipo: 'ME', s: 'tes', d: 2, k: 'fs-c9', pg: '-xxxx', q: 'O procedimento mais adequado para verificar a existência de saldos a receber de clientes é',
      alt: ['a confirmação externa com os clientes.', 'a leitura do contrato social.', 'a contagem do dinheiro em caixa.', 'o recálculo da depreciação.', 'a inspeção das máquinas.'], gab: 0, com: 'A resposta vem de <b>terceiro</b>, por escrito.', ex: ['', 'Não mostra os saldos.', 'Trata de outra conta.', 'Trata do imobilizado.', 'Trata do imobilizado.'] },
    { id: 'fs-fcc08', b: 'FCC', tipo: 'ME', s: 'tes', d: 3, k: 'fs-c10', pg: 'iii-x', q: 'Em regra, os testes de auditoria dirigem-se com mais ênfase ao risco de',
      alt: ['ativo subavaliado e passivo superavaliado.', 'ativo e passivo superavaliados.', 'ativo e passivo subavaliados.', 'ativo superavaliado e passivo subavaliado.', 'erro apenas nas contas de resultado.'], gab: 3, com: 'Por interesse em parecer melhor, a empresa pode <b>inflar</b> bens e <b>esconder</b> dívidas.', ex: ['É o inverso.', 'A ênfase no passivo é a subavaliação.', 'A ênfase no ativo é a superavaliação.', '', 'As contas patrimoniais também são testadas.'] }
  ]
});
})();
