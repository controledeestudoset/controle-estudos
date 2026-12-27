/* Central de Estudos — Auditoria › Conceitos e auditoria independente. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'aud-conceitos', revisado: '2026-12-26',
  fontes: 'NBC TA 200 (R1), do CFC, em resumo nosso, conferida nos trechos transcritos em material de estudo; situações próprias',
  resumo: [
    { t: '🎯 Para que serve a auditoria', ini: 'uma empresa mostra seus números. Quem garante que dá para confiar? Alguém de fora examina e diz o que achou.', h: `
      <p><b>Objetivo:</b> aumentar o <b>grau de confiança</b> dos usuários nas demonstrações contábeis.</p>
      <p><b>Como:</b> o auditor dá uma <b>opinião</b>. Ela diz se as demonstrações seguem, nos aspectos <b>relevantes</b>, a estrutura de relatório financeiro aplicável.</p>
      <p><b>Não é papel do auditor:</b></p>
      <ul><li>garantir o <b>futuro</b> da empresa;</li><li>atestar a <b>eficiência</b> da gestão;</li><li><b>elaborar</b> as demonstrações.</li></ul>` },
    { t: '👥 Quem responde pelo quê', ini: 'quem faz os números é a empresa. O auditor só examina e opina. Um não substitui o outro.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Administração</th><th>Auditor</th></tr></thead><tbody>
      <tr><td><b>Elabora</b> as demonstrações</td><td><b>Opina</b> sobre elas</td></tr>
      <tr><td>Cuida do <b>controle interno</b></td><td>Obtém <b>evidências</b></td></tr>
      <tr><td>Dá <b>acesso</b> às informações</td><td>Emite o <b>relatório</b></td></tr></tbody></table></div>
      <p>Os <b>responsáveis pela governança</b> supervisionam a administração.</p>
      <p>A auditoria <b>não retira</b> essas responsabilidades da empresa.</p>` },
    { t: '🛡️ Segurança razoável', ini: 'o auditor chega a um nível alto de certeza, mas nunca a 100%.', h: `
      <p><b>Segurança razoável</b> = nível <b>elevado</b>, mas <b>não absoluto</b>.</p>
      <p>Para chegar lá, ele reduz o <b>risco de auditoria</b> a um nível <b>baixo e aceitável</b>. Zerar o risco é impossível.</p>
      <p><b>De onde vêm os limites:</b></p>
      <ul><li>a natureza das <b>informações contábeis</b>, que incluem estimativas;</li><li>a natureza dos <b>procedimentos</b>;</li><li>a necessidade de concluir em <b>prazo e custo razoáveis</b>.</li></ul>
      <p>Por isso, a maior parte das evidências é <b>persuasiva</b>, e não conclusiva.</p>
      <p><b>Cuidado:</b> dificuldade, pressa ou custo não justificam <b>pular</b> um procedimento sem alternativa.</p>` },
    { t: '🧠 Ceticismo e julgamento', ini: 'ceticismo é ficar atento e questionar. Julgamento é usar a experiência para decidir.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ceticismo</th><th>Julgamento</th></tr></thead><tbody>
      <tr><td>Mente <b>questionadora</b></td><td>Treinamento, conhecimento e <b>experiência</b></td></tr>
      <tr><td><b>Alerta</b> a sinais de distorção</td><td>Decisões sobre <b>materialidade</b> e procedimentos</td></tr></tbody></table></div>
      <p><b>Ceticismo não é</b> supor que todos mentem. Também não é confiar cegamente.</p>
      <p>Se <b>não há</b> segurança razoável e a ressalva <b>não basta</b>, o auditor se <b>abstém</b> de opinar ou <b>renuncia</b>, quando isso for permitido.</p>` },
    { t: '⭐ Princípios éticos', ini: 'são cinco regras de conduta que valem para o auditor em qualquer trabalho.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Princípio</th><th>Ideia</th></tr></thead><tbody>
      <tr><td><b>Integridade</b></td><td>Ser direto e honesto</td></tr>
      <tr><td><b>Objetividade</b></td><td>Não ceder a conflito de interesse</td></tr>
      <tr><td><b>Competência e zelo</b></td><td>Manter-se capaz e agir com cuidado</td></tr>
      <tr><td><b>Confidencialidade</b></td><td>Guardar sigilo</td></tr>
      <tr><td><b>Comportamento profissional</b></td><td>Cumprir as leis e não manchar a profissão</td></tr></tbody></table></div>
      <p><b>Independência</b> também é exigida do auditor independente:</p>
      <ul><li><b>de pensamento:</b> opinar sem influência;</li><li><b>na aparência:</b> não dar motivo para dúvida.</li></ul>` }
  ],
  bizus: ['Auditor dá confiança, não garantia.', 'Empresa faz; auditor opina.', 'Razoável é alto, mas não é 100%.', 'Cético desconfia do dado, não acusa a pessoa.', 'Tem de ser e parecer independente.'],
  jogos: [
    { id: 'ag-j1', tipo: 'separa', t: 'É objetivo da auditoria independente?', op: ['Sim', 'Não'], itens: [
      { q: 'Aumentar a confiança nas demonstrações', r: 0, e: 'É o objetivo central.' }, { q: 'Garantir que a empresa não vai falir', r: 1, e: 'O auditor não garante o futuro.' }] },
    { id: 'ag-j2', tipo: 'liga', t: 'Quem faz?', op: ['Administração', 'Auditor'], itens: [
      { q: 'Elaborar as demonstrações', r: 0, e: 'Os números são da empresa.' }, { q: 'Emitir a opinião', r: 1, e: 'É o resultado da auditoria.' }] },
    { id: 'ag-j3', tipo: 'separa', t: 'Sobre a segurança razoável, certo ou errado?', op: ['Certo', 'Errado'], itens: [
      { q: 'É um nível elevado de segurança', r: 0, e: 'Alto, mas não total.' }, { q: 'Zera o risco de auditoria', r: 1, e: 'O risco cai, mas não some.' }] },
    { id: 'ag-j4', tipo: 'liga', t: 'Ceticismo ou julgamento?', op: ['Ceticismo', 'Julgamento'], itens: [
      { q: 'Questionar um documento estranho', r: 0, e: 'É ficar alerta.' }, { q: 'Decidir o valor da materialidade', r: 1, e: 'Usa experiência e conhecimento.' }] },
    { id: 'ag-j5', tipo: 'liga', t: 'Qual princípio?', op: ['Integridade', 'Objetividade', 'Confidencialidade'], itens: [
      { q: 'Não revelar dados do cliente', r: 2, e: 'É o sigilo.' }, { q: 'Ser honesto e direto', r: 0, e: 'É a integridade.' }, { q: 'Não se deixar levar por conflito de interesse', r: 1, e: 'É a objetividade.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['obj', 'Objetivo da auditoria'], ['res', 'Responsabilidades'], ['seg', 'Segurança razoável'], ['cet', 'Ceticismo e julgamento'], ['eti', 'Princípios éticos']],
  tec: [],
  cards: [
    { id: 'ag-c1', f: 'Objetivo da auditoria?', v: 'Aumentar a <b>confiança</b> dos usuários nas demonstrações' },
    { id: 'ag-c2', f: 'O auditor garante o futuro da empresa?', v: '<b>Não.</b><br>Nem a eficiência da gestão.' },
    { id: 'ag-c3', f: 'Quem elabora as demonstrações?', v: 'A <b>administração</b><br>O auditor só opina.' },
    { id: 'ag-c4', f: 'O que é segurança razoável?', v: 'Nível <b>elevado</b>, mas não absoluto' },
    { id: 'ag-c5', f: 'De onde vêm os limites da auditoria?', v: '• Informações contábeis<br>• Procedimentos<br>• <b>Prazo e custo</b>' },
    { id: 'ag-c6', f: 'Ceticismo profissional?', v: 'Mente <b>questionadora</b> e alerta' },
    { id: 'ag-c7', f: 'Julgamento profissional?', v: 'Decidir com treinamento, conhecimento e <b>experiência</b>' },
    { id: 'ag-c8', f: 'Sem segurança razoável, e a ressalva não basta?', v: '<b>Abster-se</b> de opinar ou renunciar' },
    { id: 'ag-c9', f: 'Os cinco princípios éticos?', v: '• Integridade<br>• Objetividade<br>• Competência e zelo<br>• Confidencialidade<br>• Comportamento profissional' },
    { id: 'ag-c10', f: 'Os dois lados da independência?', v: '• De <b>pensamento</b><br>• Na <b>aparência</b>' }
  ],
  questoes: [
    { id: 'ag-ce01', b: 'Cebraspe', tipo: 'CE', s: 'obj', d: 2, k: 'ag-c1', pg: 'c', q: 'O objetivo da auditoria independente é assegurar a viabilidade futura da entidade auditada.', gab: 'E', x: ['assegurar a viabilidade futura da entidade auditada', 'aumentar o grau de confiança dos usuários nas demonstrações contábeis'], com: '<b>O correto seria:</b> a opinião trata das <b>demonstrações</b>. Ela não garante o futuro da empresa.' },
    { id: 'ag-ce02', b: 'Cebraspe', tipo: 'CE', s: 'res', d: 2, k: 'ag-c3', q: 'A realização da auditoria não retira da administração a responsabilidade pelas demonstrações contábeis da entidade.', gab: 'C', com: 'Quem elabora é a <b>administração</b>. O auditor apenas opina.' },
    { id: 'ag-ce03', b: 'Cebraspe', tipo: 'CE', s: 'seg', d: 2, k: 'ag-c4', pg: 'x', q: 'A segurança razoável obtida pelo auditor corresponde a um nível absoluto de segurança.', gab: 'E', x: ['absoluto', 'elevado, mas não absoluto,'], com: '<b>O correto seria:</b> sempre há <b>limitações inerentes</b>. O risco de auditoria nunca chega a zero.' },
    { id: 'ag-ce04', b: 'Cebraspe', tipo: 'CE', s: 'seg', d: 3, k: 'ag-c5', q: 'Como a auditoria tem limitações inerentes, a maior parte das evidências que sustentam a opinião do auditor é persuasiva, e não conclusiva.', gab: 'C', com: 'Os limites vêm das informações, dos procedimentos e da necessidade de concluir em <b>prazo e custo razoáveis</b>.' },
    { id: 'ag-ce05', b: 'Cebraspe', tipo: 'CE', s: 'seg', d: 3, k: 'ag-c5', pg: 'r', q: 'O custo elevado de um procedimento de auditoria sem alternativa é, por si só, motivo suficiente para que o auditor o omita.', gab: 'E', x: ['motivo suficiente', 'motivo insuficiente'], com: '<b>O correto seria:</b> dificuldade, tempo e custo <b>não bastam</b> para omitir um procedimento que não tem alternativa.' },
    { id: 'ag-ce06', b: 'Cebraspe', tipo: 'CE', s: 'cet', d: 2, k: 'ag-c6', q: 'O ceticismo profissional inclui estar alerta a condições que possam indicar distorção decorrente de erro ou fraude.', gab: 'C', com: 'É a postura de mente <b>questionadora</b> e de avaliação crítica das evidências.' },
    { id: 'ag-ce07', b: 'Cebraspe', tipo: 'CE', s: 'cet', d: 2, k: 'ag-c7', pg: 'c', q: 'A aplicação de treinamento, conhecimento e experiência na tomada de decisões da auditoria é chamada de ceticismo profissional.', gab: 'E', x: ['ceticismo', 'julgamento'], com: '<b>O correto seria:</b> o ceticismo é a postura <b>questionadora</b>. Decidir com base na experiência é julgamento.' },
    { id: 'ag-ce08', b: 'Cebraspe', tipo: 'CE', s: 'eti', d: 3, k: 'ag-c9', q: 'O auditor que deixa um conflito de interesse influenciar sua conclusão fere o princípio da objetividade.', gab: 'C', com: 'A <b>objetividade</b> exige julgamento sem tendência, conflito ou influência indevida.' },
    { id: 'ag-ce09', b: 'Cebraspe', tipo: 'CE', s: 'cet', d: 3, k: 'ag-c8', q: 'Se não for possível obter segurança razoável, e a opinião com ressalva for insuficiente, o auditor deve abster-se de opinar ou renunciar ao trabalho, quando a renúncia for permitida.', gab: 'C', com: 'É a saída da <b>NBC TA 200</b> para os casos em que a ressalva não atende aos usuários.' },
    { id: 'ag-fgv01', b: 'FGV', tipo: 'ME', s: 'res', d: 2, k: 'ag-c3', pg: 'c-ccx', q: 'O diretor de uma indústria pediu ao auditor independente que preparasse as demonstrações contábeis do ano, “já que ele vai assiná-las”. Sobre esse pedido, é correto afirmar que:',
      alt: ['a elaboração cabe ao auditor, com apoio da empresa;', 'a elaboração cabe à administração, e o auditor apenas opina;', 'a elaboração cabe aos responsáveis pela governança, sem a administração;', 'a elaboração cabe à auditoria interna;', 'a responsabilidade passa ao auditor após a opinião.'], gab: 1, com: 'A elaboração é da empresa. O auditor assina o <b>relatório</b>, e não as demonstrações.', ex: ['O auditor examina; não elabora.', '', 'Eles supervisionam. Quem elabora é a administração.', 'Ela avalia processos e controles.', 'A auditoria não transfere a responsabilidade.'] },
    { id: 'ag-fgv02', b: 'FGV', tipo: 'ME', s: 'seg', d: 3, k: 'ag-c4', pg: 'xxxr-', q: 'Meses depois de uma opinião sem ressalvas, descobriu-se uma distorção relevante nas demonstrações de uma empresa. O auditor havia planejado e executado o trabalho conforme as normas. Nesse caso, a distorção:',
      alt: ['prova que o auditor descumpriu as normas;', 'mostra que a segurança razoável é absoluta;', 'só poderia existir se houvesse participação do auditor;', 'transfere ao auditor a autoria das demonstrações;', 'pode não ter sido detectada pelas limitações inerentes da auditoria.'], gab: 4, com: 'Existe um risco <b>inevitável</b> de não detectar algo, mesmo com um trabalho bem feito.', ex: ['A falha na detecção, sozinha, não prova isso.', 'Mostra o contrário.', 'Os limites do trabalho já explicam a possibilidade.', 'A autoria continua sendo da administração.', ''] },
    { id: 'ag-fgv03', b: 'FGV', tipo: 'ME', s: 'cet', d: 2, k: 'ag-c6', pg: 'xx-xc', q: 'Uma auditora recebeu um contrato com data anterior à fundação da empresa contratada. O gerente disse que era “só um detalhe”. A postura coerente com o ceticismo profissional é:',
      alt: ['aceitar a explicação, pois o gerente é honesto;', 'acusar o gerente de fraude, de imediato;', 'investigar a inconsistência, com novos procedimentos;', 'ignorar o contrato, sem registrar o fato;', 'renunciar ao trabalho, sem outra providência.'], gab: 2, com: 'O sinal estranho deve ser <b>investigado</b>. Isso não é acusar ninguém.', ex: ['A confiança na pessoa não substitui a evidência.', 'Ainda não há evidência suficiente.', '', 'O fato pode ser relevante.', 'A renúncia não é a primeira resposta.'] },
    { id: 'ag-fgv04', b: 'FGV', tipo: 'ME', s: 'cet', d: 3, k: 'ag-c7', pg: '-xxcc', q: 'É situação que exige, tipicamente, o julgamento profissional do auditor:',
      alt: ['definir a materialidade e a extensão dos procedimentos;', 'calcular os tributos que a empresa vai pagar;', 'cumprir o dever de sigilo;', 'aprovar o orçamento da empresa auditada;', 'registrar as vendas da empresa auditada.'], gab: 0, com: 'Não há fórmula única: ele usa <b>conhecimento e experiência</b>.', ex: ['', 'É tarefa da empresa.', 'É obrigação ética, e não uma escolha técnica.', 'É decisão da gestão.', 'É tarefa da empresa.'] },
    { id: 'ag-fgv05', b: 'FGV', tipo: 'ME', s: 'eti', d: 2, k: 'ag-c10', pg: 'cxc-x', q: 'O auditor de uma empresa aceitou uma viagem de luxo paga pelo diretor dela. Ele garante que sua opinião não mudou. Mesmo que isso seja verdade, houve prejuízo à:',
      alt: ['independência de pensamento, apenas;', 'segurança razoável, que passa a ser absoluta;', 'responsabilidade da administração pelas demonstrações;', 'independência na aparência;', 'estrutura de relatório financeiro da empresa.'], gab: 3, com: 'Quem olha de fora tem motivo razoável para <b>duvidar</b>.', ex: ['Ela trata do estado mental, que ele diz ter mantido.', 'A segurança nunca é absoluta.', 'Ela continua a mesma.', '', 'Ela não depende da viagem.'] },
    { id: 'ag-fgv06', b: 'FGV', tipo: 'ME', s: 'obj', d: 3, k: 'ag-c2', pg: 'x-xxx', q: 'Um banco recusou crédito a uma empresa com opinião de auditoria sem ressalvas. O sócio reclamou: “o auditor já atestou que somos eficientes e lucrativos”. A frase está errada porque a opinião:',
      alt: ['só vale para órgãos públicos;', 'trata da conformidade das demonstrações, e não da eficiência da gestão;', 'só trata de empresas com prejuízo;', 'garante apenas o lucro do ano seguinte;', 'substitui a análise de crédito do banco.'], gab: 1, com: 'Uma empresa <b>ineficiente</b> pode ter demonstrações corretas.', ex: ['Ela serve aos usuários em geral.', '', 'Não há essa limitação.', 'Ela não garante resultado futuro.', 'O banco faz a própria análise.'] },
    { id: 'ag-fgv07', b: 'FGV', tipo: 'ME', s: 'seg', d: 2, k: 'ag-c4', pg: 'xixi-', q: 'Ao planejar o trabalho, um auditor busca reduzir o risco de auditoria. O nível que ele deve alcançar é:',
      alt: ['zero, pois a opinião exige certeza;', 'indiferente, se a empresa tiver auditoria interna;', 'igual ao do ano anterior;', 'alto, pois a responsabilidade é da administração;', 'aceitavelmente baixo, compatível com a segurança razoável.'], gab: 4, com: 'Com evidência apropriada e suficiente, o risco cai a um nível baixo. <b>Zero</b> é impossível.', ex: ['A certeza absoluta não é possível.', 'A auditoria interna não dispensa esse cuidado.', 'O risco é avaliado em cada trabalho.', 'O auditor deve reduzir o risco.', ''] },
    { id: 'ag-fcc01', b: 'FCC', tipo: 'ME', s: 'obj', d: 1, k: 'ag-c1', pg: 'cc-xc', q: 'De acordo com a NBC TA 200, o objetivo da auditoria é',
      alt: ['elaborar as demonstrações contábeis da entidade.', 'detectar todas as fraudes e todos os erros.', 'aumentar o grau de confiança dos usuários nas demonstrações contábeis.', 'assegurar a continuidade da entidade.', 'agregar valor à gestão, com recomendações.'], gab: 2, com: 'Isso ocorre por meio da <b>opinião</b> do auditor.', ex: ['Cabe à administração.', 'O auditor busca segurança razoável quanto a distorções relevantes.', '', 'A opinião não garante o futuro.', 'É a finalidade da auditoria interna.'] },
    { id: 'ag-fcc02', b: 'FCC', tipo: 'ME', s: 'res', d: 2, k: 'ag-c3', pg: '-cccc', q: 'É responsabilidade da administração, considerada premissa para a condução da auditoria,',
      alt: ['manter o controle interno necessário à elaboração das demonstrações.', 'definir a extensão dos procedimentos de auditoria.', 'expressar opinião sobre as demonstrações.', 'avaliar o risco de detecção.', 'determinar a materialidade da auditoria.'], gab: 0, com: 'Ela também elabora as demonstrações e dá <b>acesso</b> às informações.', ex: ['', 'Cabe ao auditor.', 'Cabe ao auditor.', 'Cabe ao auditor.', 'Cabe ao auditor.'] },
    { id: 'ag-fcc03', b: 'FCC', tipo: 'ME', s: 'seg', d: 2, k: 'ag-c5', pg: 'xxx-x', q: 'As limitações inerentes da auditoria decorrem, entre outros fatores, da',
      alt: ['falta de responsabilidade da administração.', 'proibição de usar julgamento profissional.', 'dispensa de planejamento.', 'necessidade de concluir o trabalho em prazo e custo razoáveis.', 'obrigação de testar todas as transações.'], gab: 3, com: 'Somam-se a natureza das <b>informações contábeis</b> e a dos procedimentos.', ex: ['A administração tem responsabilidade.', 'O julgamento é exigido.', 'O planejamento é obrigatório.', '', 'Não há essa obrigação.'] },
    { id: 'ag-fcc04', b: 'FCC', tipo: 'ME', s: 'cet', d: 2, k: 'ag-c6', pg: 'c-ccx', q: 'A postura que inclui mente questionadora e avaliação crítica das evidências é denominada',
      alt: ['julgamento profissional.', 'ceticismo profissional.', 'asseguração limitada.', 'confidencialidade.', 'materialidade.'], gab: 1, com: 'Ela vale durante <b>toda</b> a auditoria.', ex: ['É a decisão com base em conhecimento e experiência.', '', 'É um nível de segurança menor que o razoável.', 'É o dever de sigilo.', 'É a medida da relevância das distorções.'] },
    { id: 'ag-fcc05', b: 'FCC', tipo: 'ME', s: 'eti', d: 2, k: 'ag-c9', pg: 'cccc-', q: 'Ser direto e honesto em todas as relações profissionais e comerciais corresponde ao princípio da',
      alt: ['objetividade.', 'confidencialidade.', 'competência profissional e devido zelo.', 'materialidade.', 'integridade.'], gab: 4, com: 'Os outros quatro tratam de <b>outros deveres</b>.', ex: ['Trata de evitar tendência e conflito de interesse.', 'Trata do sigilo.', 'Trata de conhecimento e cuidado.', 'Não é princípio ético.', ''] },
    { id: 'ag-fcc06', b: 'FCC', tipo: 'ME', s: 'eti', d: 3, k: 'ag-c9', pg: 'xc-cc', q: 'NÃO é um dos princípios fundamentais de ética exigidos do auditor',
      alt: ['a confidencialidade.', 'a objetividade.', 'a garantia de resultado.', 'a competência profissional e o devido zelo.', 'o comportamento profissional.'], gab: 2, com: 'Os cinco são integridade, objetividade, competência e zelo, confidencialidade e comportamento profissional.', ex: ['É um dos cinco.', 'É um dos cinco.', '', 'É um dos cinco.', 'É um dos cinco.'] },
    { id: 'ag-fcc07', b: 'FCC', tipo: 'ME', s: 'seg', d: 3, k: 'ag-c4', pg: '-kxxx', q: 'O nível elevado de segurança é alcançado quando o auditor obtém evidência',
      alt: ['apropriada e suficiente para reduzir o risco de auditoria a um nível aceitavelmente baixo.', 'suficiente, ainda que inapropriada.', 'fornecida só pela administração.', 'conclusiva sobre todas as transações.', 'capaz de eliminar o risco de auditoria.'], gab: 0, com: '<b>Suficiente</b> trata da quantidade. <b>Apropriada</b> trata da qualidade.', ex: ['', 'Faltaria a qualidade.', 'Evidência externa costuma ser mais confiável.', 'Em geral, a evidência é persuasiva.', 'O risco não pode ser eliminado.'] },
    { id: 'ag-fcc08', b: 'FCC', tipo: 'ME', s: 'cet', d: 3, k: 'ag-c8', pg: 'xxx-c', q: 'O auditor não conseguiu obter segurança razoável, e a opinião com ressalva é insuficiente para atender aos usuários. Nesse caso, ele deve',
      alt: ['emitir opinião sem ressalvas.', 'transferir a opinião à auditoria interna.', 'refazer as demonstrações contábeis.', 'abster-se de opinar ou renunciar ao trabalho, quando permitido.', 'emitir a ressalva mesmo assim.'], gab: 3, com: 'A <b>renúncia</b> só cabe quando lei ou regulamento permitir.', ex: ['Faltam evidências para isso.', 'A opinião é do auditor independente.', 'A elaboração cabe à administração.', '', 'O caso já diz que ela é insuficiente.'] }
  ]
});
