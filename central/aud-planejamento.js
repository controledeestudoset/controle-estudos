/* Central de Estudos — Auditoria › Planejamento, materialidade e risco. Conteúdo autoral; ids FIXOS. */
(() => {
const N = 'https://www1.cfc.org.br/sisweb/SRE/docs/NBCTA300(R1).pdf';
centralAdd({
  id: 'aud-planejamento', revisado: '2026-12-26', conferido: '2026-12-26',
  fontes: 'NBC TA 300 (R1), conferida no texto do CFC · NBC TA 200 e NBC TA 320, em resumo nosso, conferidas em material de estudo',
  resumo: [
    { t: '🗺️ Estratégia global e plano', ini: 'a estratégia é o mapa da viagem: aonde ir e quando. O plano é o roteiro detalhado: que rua pegar e a que horas.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Estratégia global</th><th>Plano de auditoria</th></tr></thead><tbody>
      <tr><td><b>Alcance, época e direção</b></td><td><b>Natureza, época e extensão</b> dos procedimentos</td></tr>
      <tr><td>Mais <b>geral</b></td><td>Mais <b>detalhado</b></td></tr>
      <tr><td><b>Orienta</b> o plano</td><td>Descreve o que a equipe fará</td></tr></tbody></table></div>
      <p>Um pode mudar o outro: não são, necessariamente, etapas isoladas ou em sequência.</p>` },
    { t: '🔄 Planejar é contínuo', ini: 'o plano não fica pronto e guardado na gaveta. Se aparece uma surpresa no meio do trabalho, o auditor muda o plano.', h: `
      <ul><li>Planejamento <b>não é fase isolada</b>: é <b>contínuo e iterativo</b>.</li><li>O auditor <b>deve</b> atualizar a estratégia e o plano sempre que necessário.</li>
      <li>Participam o <b>sócio do trabalho</b> e os outros <b>membros-chave</b> da equipe.</li>
      <li>O auditor pode discutir o planejamento com a administração, mas a <b>responsabilidade continua dele</b>.</li></ul>
      <p><b>Deve documentar:</b> a estratégia, o plano e as <b>mudanças significativas</b>, com os motivos.</p>` },
    { t: '⚠️ Risco de auditoria', ini: 'é o risco de o auditor dizer que está tudo certo quando não está. Parte desse risco vem da empresa; parte, do trabalho do auditor.', h: `
      <p><b>Risco de auditoria:</b> dar <b>opinião inadequada</b> quando há distorção relevante.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Risco</th><th>O que é</th><th>De quem</th></tr></thead><tbody>
      <tr><td><b>Inerente</b></td><td>Chance de distorção <b>antes</b> de considerar os controles</td><td>Entidade</td></tr>
      <tr><td><b>De controle</b></td><td>O controle interno <b>não evita nem corrige</b> a distorção</td><td>Entidade</td></tr>
      <tr><td><b>De detecção</b></td><td>Os <b>procedimentos</b> do auditor não acham a distorção</td><td><b>Auditor</b></td></tr></tbody></table></div>
      <p>Inerente + controle formam o <b>risco de distorção relevante</b>, que existe <b>independentemente</b> da auditoria.</p>
      <p><b>Fora do conceito:</b> dizer que há distorção quando não há, e o risco de negócio do auditor.</p>` },
    { t: '🎚️ Relação entre os riscos', ini: 'se a empresa é muito arriscada, o auditor precisa testar mais. Assim, diminui a chance de deixar passar um erro.', h: `
      <p style="text-align:center"><b>Distorção relevante ↑ → detecção aceitável ↓ → mais testes</b></p>
      <ul><li>A relação entre risco de distorção relevante e risco de detecção aceitável é <b>inversa</b>.</li>
      <li>O auditor <b>avalia</b> os riscos da entidade e <b>controla</b> só o de detecção.</li>
      <li>O risco de auditoria <b>nunca chega a zero</b>.</li></ul>
      <p><b>Asseguração razoável:</b> nível <b>alto</b>, mas <b>não absoluto</b>, de segurança.</p>` },
    { t: '📏 Materialidade', ini: 'nem todo erro importa. Importa o que pode mudar a decisão de quem lê o balanço. O auditor fixa um valor de referência e trabalha com um menor, por segurança.', h: `
      <ul><li><b>Distorção relevante:</b> pode <b>influenciar as decisões</b> dos usuários, sozinha ou somada a outras.</li>
      <li><b>Como fixar:</b> pelo <b>julgamento profissional</b>. A norma não impõe percentual.</li>
      <li><b>Materialidade para execução:</b> valor <b>menor</b> que a materialidade global. Reduz a chance de a <b>soma</b> de erros pequenos passar do limite.</li>
      <li><b>Revisão:</b> muda se surgir informação nova <b>durante</b> a auditoria.</li></ul>
      <p><b>Atenção:</b> erro abaixo do valor <b>também</b> pode ser relevante, por sua <b>natureza</b>.</p>
      <p><b>Relação com o risco:</b> quanto maior o risco avaliado, <b>menor</b> tende a ser a materialidade para execução.</p>` }
  ],
  bizus: ['Estratégia é o mapa; plano é o roteiro.', 'Planejamento só termina quando a auditoria termina.', 'Inerente e controle são da empresa; detecção é do auditor.', 'Risco da empresa sobe, detecção aceitável desce.', 'Materialidade para execução é a margem de segurança.'],
  jogos: [
    { id: 'pa-j1', tipo: 'separa', t: 'É da estratégia ou do plano?', op: ['Estratégia global', 'Plano de auditoria'], itens: [
      { q: 'Alcance, época e direção', r: 0, e: 'É a visão geral.' }, { q: 'Natureza, época e extensão dos procedimentos', r: 1, e: 'É o detalhe do trabalho.' }] },
    { id: 'pa-j2', tipo: 'separa', t: 'Certo ou errado sobre o planejamento?', op: ['Certo', 'Errado'], itens: [
      { q: 'É contínuo e iterativo', r: 0, e: 'Vai até o fim do trabalho.' }, { q: 'Não pode mudar depois de aprovado', r: 1, e: 'Deve ser atualizado quando necessário.' }, { q: 'Mudança significativa é documentada', r: 0, e: 'Com os motivos.' }] },
    { id: 'pa-j3', tipo: 'liga', t: 'Qual risco?', op: ['Inerente', 'De controle', 'De detecção'], itens: [
      { q: 'O teste do auditor não achou o erro', r: 2, e: 'Depende dos procedimentos.' }, { q: 'Cálculo complexo, mais sujeito a erro', r: 0, e: 'Vem da natureza da conta.' }, { q: 'A conferência interna falhou', r: 1, e: 'O controle não evitou o erro.' }] },
    { id: 'pa-j4', tipo: 'separa', t: 'Risco da empresa subiu. O que acontece?', op: ['Aumenta', 'Diminui'], itens: [
      { q: 'Risco de detecção aceitável', r: 1, e: 'A relação é inversa.' }, { q: 'Quantidade de evidência necessária', r: 0, e: 'É preciso testar mais.' }] },
    { id: 'pa-j5', tipo: 'separa', t: 'Certo ou errado sobre materialidade?', op: ['Certo', 'Errado'], itens: [
      { q: 'É questão de julgamento profissional', r: 0, e: 'A norma não impõe percentual.' }, { q: 'A de execução é maior que a global', r: 1, e: 'É menor, por segurança.' }, { q: 'Pode ser revista durante a auditoria', r: 0, e: 'Se surgir informação nova.' }] }
  ],
  fonte: {
    p7: { r: 'NBC TA 300 (R1), item 7', u: N, t: 'O auditor deve estabelecer uma <b>estratégia global</b> de auditoria que defina o <b>alcance, a época e a direção</b> da auditoria, para <b>orientar o desenvolvimento do plano</b> de auditoria.' },
    p10: { r: 'NBC TA 300 (R1), itens 5 e 10', u: N, t: '5. O <b>sócio do trabalho</b> e outros <b>membros-chave</b> da equipe de trabalho devem ser envolvidos no planejamento da auditoria […].<br>10. O auditor <b>deve atualizar e alterar</b> a estratégia global de auditoria e o plano de auditoria <b>sempre que necessário</b> no curso da auditoria.' },
    p12: { r: 'NBC TA 300 (R1), item 12', u: N, t: 'O auditor deve <b>documentar</b>: (a) a estratégia global de auditoria; (b) o plano de auditoria; e (c) eventuais <b>alterações significativas</b> […] e as <b>razões</b> dessas alterações.' },
    pa2: { r: 'NBC TA 300 (R1), item A2', u: N, t: 'Planejamento <b>não é uma fase isolada</b> da auditoria, mas um processo <b>contínuo e iterativo</b> […].' }
  },
  lei: [['p7'], ['pa2', 'p10', 'p12'], [], [], []],
  subs: [['est', 'Estratégia e plano'], ['cont', 'Planejamento contínuo'], ['ris', 'Risco de auditoria'], ['rel', 'Relação entre riscos'], ['mat', 'Materialidade']],
  tec: [],
  cards: [
    { id: 'pa-c1', f: 'Estratégia global × plano de auditoria?', v: '• Estratégia: <b>alcance, época e direção</b><br>• Plano: <b>detalha os procedimentos</b>' },
    { id: 'pa-c2', f: 'O planejamento é fase isolada?', v: '<b>Não.</b><br>É contínuo e iterativo.' },
    { id: 'pa-c3', f: 'O que documentar no planejamento?', v: '• <b>Estratégia</b><br>• <b>Plano</b><br>• <b>Mudanças</b> significativas e razões' },
    { id: 'pa-c4', f: 'O que é risco de auditoria?', v: '<b>Opinião inadequada</b> quando há distorção relevante.' },
    { id: 'pa-c5', f: 'Risco inerente × risco de controle?', v: '• Inerente: <b>antes</b> dos controles<br>• Controle: o controle <b>falha</b>' },
    { id: 'pa-c6', f: 'Qual risco o auditor controla?', v: 'O de <b>detecção</b>.' },
    { id: 'pa-c7', f: 'Risco de distorção sobe: e a detecção aceitável?', v: '<b>Desce.</b><br>Relação inversa.' },
    { id: 'pa-c8', f: 'O que é asseguração razoável?', v: 'Segurança <b>alta</b>, mas <b>não absoluta</b>.' },
    { id: 'pa-c9', f: 'Materialidade para execução: maior ou menor que a global?', v: '<b>Menor</b>, como margem de segurança.' },
    { id: 'pa-c10', f: 'Erro abaixo da materialidade é sempre irrelevante?', v: '<b>Não.</b><br>A natureza também importa.' }
  ],
  questoes: [
    { id: 'pa-ce01', b: 'Cebraspe', tipo: 'CE', s: 'est', d: 2, k: 'pa-c1', l: ['p7'], pg: 'i', q: 'A estratégia global de auditoria é mais detalhada que o plano de auditoria, pois define o alcance, a época e a direção do trabalho.', gab: 'E', x: ['mais detalhada', 'mais geral'], com: '<b>O correto seria:</b> a estratégia é mais <b>geral</b> e orienta o plano. O <b>plano</b> é que detalha os procedimentos.' },
    { id: 'pa-ce02', b: 'Cebraspe', tipo: 'CE', s: 'cont', d: 2, k: 'pa-c2', l: ['pa2'], q: 'O planejamento da auditoria é um processo contínuo e iterativo, que segue até a conclusão do trabalho.', gab: 'C', com: 'Não é uma fase isolada. O auditor <b>volta</b> ao planejamento sempre que preciso.' },
    { id: 'pa-ce03', b: 'Cebraspe', tipo: 'CE', s: 'cont', d: 2, k: 'pa-c3', l: ['p12'], pg: 'x', q: 'As alterações significativas feitas no plano durante a auditoria dispensam registro, com as razões que as motivaram.', gab: 'E', x: ['dispensam registro', 'devem ser documentadas'], com: '<b>O correto seria:</b> o auditor <b>deve documentar</b> a estratégia, o plano e as alterações significativas, com os motivos.' },
    { id: 'pa-ce04', b: 'Cebraspe', tipo: 'CE', s: 'ris', d: 2, k: 'pa-c5', pg: 'c', q: 'O risco de controle é a suscetibilidade de uma afirmação a uma distorção que possa ser relevante, antes da consideração de quaisquer controles.', gab: 'E', x: ['de controle', 'inerente'], com: '<b>O correto seria:</b> é o risco <b>inerente</b>. O de controle é a falha do controle interno em evitar ou corrigir a distorção.' },
    { id: 'pa-ce05', b: 'Cebraspe', tipo: 'CE', s: 'ris', d: 2, k: 'pa-c4', q: 'O risco de auditoria não inclui a possibilidade de o auditor afirmar que há distorção relevante quando ela não existe.', gab: 'C', com: 'O conceito trata de opinião inadequada quando <b>há</b> distorção relevante. O caso inverso fica de fora.' },
    { id: 'pa-ce06', b: 'Cebraspe', tipo: 'CE', s: 'rel', d: 2, k: 'pa-c7', q: 'Quanto maior o risco de distorção relevante avaliado, menor deve ser o risco de detecção que o auditor pode aceitar.', gab: 'C', com: 'A relação é <b>inversa</b>. Mais risco na entidade pede mais testes e menos chance de erro não detectado.' },
    { id: 'pa-ce07', b: 'Cebraspe', tipo: 'CE', s: 'rel', d: 3, k: 'pa-c6', pg: 'c', q: 'O auditor pode reduzir o risco inerente por meio da ampliação de seus procedimentos substantivos.', gab: 'E', x: ['inerente', 'de detecção'], com: '<b>O correto seria:</b> os procedimentos do auditor atuam sobre o risco de <b>detecção</b>. O inerente é da entidade e existe independentemente da auditoria.' },
    { id: 'pa-ce08', b: 'Cebraspe', tipo: 'CE', s: 'mat', d: 2, k: 'pa-c9', q: 'A materialidade para execução da auditoria é fixada em valor inferior ao da materialidade para as demonstrações contábeis como um todo.', gab: 'C', com: 'É uma <b>margem de segurança</b>, para que a soma de erros pequenos não passe do limite global.' },
    { id: 'pa-ce09', b: 'Cebraspe', tipo: 'CE', s: 'mat', d: 3, k: 'pa-c10', pg: 'x', q: 'Distorções de valor inferior à materialidade são sempre consideradas irrelevantes pelo auditor.', gab: 'E', x: ['sempre', 'em regra, mas nem sempre,'], com: '<b>O correto seria:</b> <b>nem sempre</b> são irrelevantes. A <b>natureza</b> e as circunstâncias podem tornar relevante um valor pequeno.' },
    { id: 'pa-fgv01', b: 'FGV', tipo: 'ME', s: 'est', d: 2, k: 'pa-c1', l: ['p7'], pg: 'cx-cx', q: 'Um auditor definiu o alcance do trabalho, as datas dos relatórios e onde concentrar os membros mais experientes da equipe. Ainda não descreveu os procedimentos de cada área. Ele elaborou:',
      alt: ['o plano de auditoria;', 'o relatório de auditoria;', 'a estratégia global de auditoria;', 'a materialidade para execução;', 'a carta de representação da administração.'], gab: 2, com: 'Alcance, época e direção formam a <b>estratégia global</b>. Ela orienta o plano.', ex: ['O plano descreve os procedimentos, o que ainda não foi feito.', 'O relatório comunica a opinião, ao fim do trabalho.', '', 'É um valor, e não a definição do alcance.', 'É documento da administração, e não do auditor.'] },
    { id: 'pa-fgv02', b: 'FGV', tipo: 'ME', s: 'cont', d: 2, k: 'pa-c2', l: ['p10'], pg: '-xxxx', q: 'Durante os testes, a equipe encontrou evidência bem diferente da que tinha ao planejar o trabalho. De acordo com a NBC TA 300, o auditor deve:',
      alt: ['alterar a estratégia e o plano, no que for necessário;', 'encerrar o trabalho e renunciar;', 'manter o plano, pois ele não muda após aprovado;', 'pedir à administração que altere o plano;', 'registrar o fato só na auditoria do ano seguinte.'], gab: 0, com: 'O item 10 manda <b>atualizar e alterar</b> a estratégia e o plano sempre que necessário.', ex: ['', 'A nova evidência não leva, por si só, à renúncia.', 'O plano deve ser atualizado quando necessário.', 'A responsabilidade pelo plano é do auditor.', 'A resposta deve vir no curso da auditoria atual.'] },
    { id: 'pa-fgv03', b: 'FGV', tipo: 'ME', s: 'ris', d: 2, k: 'pa-c5', pg: 'ccc-c', q: 'Em uma empresa, todas as compras acima de certo valor deveriam ser aprovadas por dois gerentes. O auditor verificou que essa conferência é feita só no papel e não evita erros. O achado se relaciona, diretamente, ao risco:',
      alt: ['inerente;', 'de detecção;', 'de amostragem;', 'de controle;', 'de negócio do auditor.'], gab: 3, com: 'O <b>controle interno</b> existe, mas não previne nem corrige a distorção: risco <b>de controle</b>.', ex: ['É avaliado antes de considerar os controles.', 'Depende dos procedimentos do auditor.', 'Vem de concluir com base em uma amostra.', '', 'Trata de perdas do próprio auditor, como um litígio.'] },
    { id: 'pa-fgv04', b: 'FGV', tipo: 'ME', s: 'rel', d: 3, k: 'pa-c7', pg: 'i-xxx', q: 'O auditor avaliou como alto o risco de distorção relevante nas contas a receber. Para manter o risco de auditoria em nível baixo, a resposta coerente é:',
      alt: ['aceitar risco de detecção maior e reduzir os testes;', 'aceitar risco de detecção menor e ampliar os procedimentos substantivos;', 'eliminar o risco de auditoria com o exame de todos os saldos;', 'reduzir o risco inerente por meio de mais testes;', 'dispensar os procedimentos e emitir opinião com ressalva.'], gab: 1, com: 'Risco da entidade <b>alto</b> pede risco de detecção <b>baixo</b>, com evidência mais <b>persuasiva</b>.', ex: ['A relação é inversa: a detecção deve ser menor.', '', 'O risco de auditoria não chega a zero.', 'O auditor não altera o risco da entidade.', 'A opinião depende da evidência obtida.'] },
    { id: 'pa-fgv05', b: 'FGV', tipo: 'ME', s: 'mat', d: 2, k: 'pa-c9', pg: 'xxxi-', q: 'O auditor fixou a materialidade global em R$ 1.000.000 e a materialidade para execução em R$ 700.000. A finalidade do segundo valor é:',
      alt: ['definir o preço do trabalho de auditoria;', 'indicar o valor máximo de erro que a empresa pode cometer;', 'substituir a materialidade global no fim do trabalho;', 'permitir testes menores do que a materialidade global exigiria;', 'reduzir a chance de que distorções somadas ultrapassem a materialidade global.'], gab: 4, com: 'Vários erros pequenos, <b>somados</b>, podem passar do limite. O valor menor dá <b>margem</b>.', ex: ['A materialidade não trata de honorários.', 'Ela orienta o auditor, e não autoriza erros.', 'As duas são usadas em conjunto.', 'Um valor menor tende a exigir mais testes.', ''] },
    { id: 'pa-fgv06', b: 'FGV', tipo: 'ME', s: 'mat', d: 3, k: 'pa-c10', pg: 'xx-xx', q: 'O auditor encontrou pagamento de R$ 5.000 a um parente do diretor, sem serviço prestado. O valor é muito inferior à materialidade. O auditor deve considerar que a distorção:',
      alt: ['é irrelevante, pois o valor é inferior ao limite;', 'só será relevante se atingir a materialidade para execução;', 'pode ser relevante, em razão de sua natureza;', 'deve ser omitida dos papéis de trabalho;', 'obriga, por si só, a emitir opinião adversa.'], gab: 2, com: 'Há indício de <b>fraude</b> com participação da direção. A <b>natureza</b> pesa, mesmo com valor baixo.', ex: ['O valor não é o único critério.', 'O critério não é só numérico.', '', 'O achado deve ser documentado.', 'A opinião depende da avaliação do conjunto.'] },
    { id: 'pa-fgv07', b: 'FGV', tipo: 'ME', s: 'rel', d: 2, k: 'pa-c8', pg: '-xxxx', q: 'Um acionista afirmou que, se houve auditoria, é impossível existir erro relevante no balanço. A afirmação está errada porque a auditoria oferece:',
      alt: ['segurança razoável, que é alta, mas não absoluta;', 'segurança absoluta, mas só sobre o caixa;', 'segurança limitada, igual à de uma revisão;', 'nenhuma segurança, por usar amostras;', 'segurança só sobre a gestão futura da empresa.'], gab: 0, com: 'A <b>asseguração razoável</b> é alta, mas <b>não absoluta</b>. Há limites próprios de toda auditoria.', ex: ['', 'A auditoria não dá segurança absoluta.', 'A auditoria oferece nível mais alto que a revisão.', 'O uso de amostras não elimina a segurança razoável.', 'A auditoria trata das demonstrações contábeis.'] },
    { id: 'pa-fcc01', b: 'FCC', tipo: 'ME', s: 'ris', d: 2, k: 'pa-c4', pg: 'xxx-x', q: 'O risco de que o auditor expresse opinião inadequada quando as demonstrações contábeis contiverem distorção relevante é denominado risco',
      alt: ['inerente.', 'de detecção.', 'de controle.', 'de auditoria.', 'de negócio.'], gab: 3, com: 'É a definição de risco <b>de auditoria</b>, função da distorção relevante e da detecção.', ex: ['É um dos componentes do risco de distorção relevante.', 'É o de os procedimentos não acharem a distorção.', 'É o de o controle interno falhar.', '', 'Está ligado aos objetivos da entidade.'] },
    { id: 'pa-fcc02', b: 'FCC', tipo: 'ME', s: 'ris', d: 2, k: 'pa-c5', pg: 'c-cxx', q: 'O risco de distorção relevante, no nível das afirmações, é composto pelos riscos',
      alt: ['inerente e de detecção.', 'inerente e de controle.', 'de controle e de detecção.', 'de amostragem e de negócio.', 'de auditoria e de detecção.'], gab: 1, com: 'São os riscos <b>da entidade</b>: existem com ou sem auditoria.', ex: ['O de detecção é do auditor.', '', 'O de detecção é do auditor.', 'Não compõem o risco de distorção relevante.', 'O risco de auditoria é o conjunto.'] },
    { id: 'pa-fcc03', b: 'FCC', tipo: 'ME', s: 'est', d: 2, k: 'pa-c1', l: ['p7'], pg: 'xccc-', q: 'A estratégia global de auditoria define, conforme a NBC TA 300,',
      alt: ['o valor dos honorários do auditor.', 'a natureza e a extensão de cada procedimento por afirmação.', 'a opinião a ser emitida no relatório.', 'os controles internos que a entidade deve adotar.', 'o alcance, a época e a direção da auditoria.'], gab: 4, com: 'É o item 7: ela dá as linhas gerais e <b>orienta</b> o plano.', ex: ['É assunto do contrato.', 'É conteúdo do plano de auditoria.', 'A opinião depende da evidência obtida.', 'Isso cabe à administração.', ''] },
    { id: 'pa-fcc04', b: 'FCC', tipo: 'ME', s: 'cont', d: 2, k: 'pa-c3', l: ['p10'], pg: 'xx-xx', q: 'De acordo com a NBC TA 300, devem ser envolvidos no planejamento da auditoria',
      alt: ['somente os auditores recém-admitidos.', 'apenas os responsáveis pela governança da entidade.', 'o sócio do trabalho e outros membros-chave da equipe.', 'a administração da entidade, que aprova o plano.', 'os auditores internos, em substituição ao sócio.'], gab: 2, com: 'É o item 5. A experiência deles deixa o planejamento mais eficaz.', ex: ['A norma cita o sócio e os membros-chave.', 'O planejamento é do auditor.', '', 'O plano é de responsabilidade do auditor.', 'Eles não substituem o sócio do trabalho.'] },
    { id: 'pa-fcc05', b: 'FCC', tipo: 'ME', s: 'ris', d: 2, k: 'pa-c6', pg: '-cxcc', q: 'Entre os componentes do risco de auditoria, depende diretamente da natureza, da época e da extensão dos procedimentos do auditor o risco',
      alt: ['de detecção.', 'de controle.', 'de distorção relevante.', 'inerente.', 'operacional.'], gab: 0, com: 'Só o de <b>detecção</b> muda com o trabalho do auditor.', ex: ['', 'É da entidade e depende dos controles internos.', 'Existe independentemente da auditoria.', 'É da entidade, antes de considerar os controles.', 'Não é componente do risco de auditoria.'] },
    { id: 'pa-fcc06', b: 'FCC', tipo: 'ME', s: 'mat', d: 2, k: 'pa-c9', pg: 'xxx-i', q: 'A determinação da materialidade pelo auditor',
      alt: ['segue percentual fixo, imposto pela norma.', 'não pode ser revista no curso da auditoria.', 'é feita pela administração da entidade.', 'é questão de julgamento profissional.', 'ocorre só depois de emitido o relatório.'], gab: 3, com: 'A norma dá referências, mas a decisão é de <b>julgamento profissional</b>.', ex: ['A norma não impõe percentual.', 'Deve ser revista se surgir informação nova.', 'Quem determina é o auditor.', '', 'Ocorre desde o planejamento.'] },
    { id: 'pa-fcc07', b: 'FCC', tipo: 'ME', s: 'mat', d: 3, k: 'pa-c9', pg: 'x-iix', q: 'Quanto maior for o risco de distorção relevante avaliado, a materialidade para execução da auditoria tende a ser',
      alt: ['igual à materialidade global, o que dispensa testes adicionais.', 'menor, o que amplia a extensão dos testes.', 'maior, o que reduz a extensão dos testes.', 'maior, o que aumenta o risco de detecção aceitável.', 'calculada pela média das distorções do ano anterior.'], gab: 1, com: 'Mais risco pede <b>mais margem</b>: valor menor e testes mais amplos.', ex: ['Ela é menor, e os testes tendem a aumentar.', '', 'A relação é a contrária.', 'Com mais risco, a detecção aceitável diminui.', 'Não há essa regra.'] },
    { id: 'pa-fcc08', b: 'FCC', tipo: 'ME', s: 'rel', d: 3, k: 'pa-c7', pg: 'xiix-', q: 'Se o risco inerente e o de controle forem avaliados como baixos, o auditor pode',
      alt: ['dispensar o planejamento do trabalho.', 'aceitar somente risco de detecção menor do que em uma situação de risco alto.', 'ter de ampliar os testes em relação a uma situação de risco alto.', 'afirmar que o risco de auditoria é zero.', 'aceitar risco de detecção maior do que aceitaria em uma situação de risco alto.'], gab: 4, com: 'Com risco <b>baixo</b> na entidade, a relação inversa permite detecção aceitável <b>maior</b>.', ex: ['O planejamento é sempre exigido.', 'A relação é inversa.', 'Tende a ser o contrário.', 'O risco de auditoria não chega a zero.', ''] }
  ]
});
})();
