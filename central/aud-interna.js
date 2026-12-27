/* Central de Estudos — Auditoria › Auditoria interna. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'aud-interna', revisado: '2026-12-26',
  fontes: 'NBC TI 01, do CFC, em resumo nosso, conferida nos trechos transcritos em material de estudo; comparação com a auditoria independente, doutrina consagrada',
  resumo: [
    { t: '🏠 Para que serve', ini: 'é uma equipe que olha a própria casa. Ela acha falhas e sugere como melhorar.', h: `
      <p><b>Finalidade:</b> <b>agregar valor</b> ao resultado da organização.</p>
      <p><b>Como:</b> ajuda a melhorar <b>processos, gestão e controles internos</b>, com <b>recomendações</b> para as falhas apontadas.</p>
      <ul><li><b>Enfoque:</b> técnico, objetivo, sistemático e disciplinado.</li><li><b>Avalia:</b> processos, sistemas de informação, controles internos e gestão de riscos.</li><li><b>Onde existe:</b> entidades <b>públicas e privadas</b>.</li></ul>
      <p>Ela <b>recomenda</b>. Quem <b>decide e executa</b> é a administração.</p>` },
    { t: '⚖️ Interna × independente', ini: 'uma trabalha para melhorar a empresa. A outra trabalha para dar confiança a quem está de fora.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Interna</th><th>Independente</th></tr></thead><tbody>
      <tr><td><b>Quem faz</b></td><td>Em regra, <b>empregado</b></td><td>Profissional <b>externo</b></td></tr>
      <tr><td><b>Objetivo</b></td><td><b>Melhorar</b> processos e controles</td><td><b>Opinar</b> sobre as demonstrações</td></tr>
      <tr><td><b>Interessado</b></td><td>A própria <b>entidade</b></td><td>Entidade e <b>público</b></td></tr>
      <tr><td><b>Autonomia</b></td><td><b>Menor</b></td><td><b>Maior</b></td></tr>
      <tr><td><b>Frequência</b></td><td><b>Contínua</b></td><td><b>Periódica</b></td></tr></tbody></table></div>
      <p>Mesmo empregado, o auditor interno deve manter <b>autonomia profissional</b>.</p>` },
    { t: '🕵️ Fraude e erro na NBC TI 01', ini: 'a auditoria interna ajuda a empresa a evitar fraudes. Se achar algo, avisa por escrito e com discrição.', h: `
      <p><b>Papel:</b> <b>assessorar</b> a administração na <b>prevenção</b> de fraudes e erros.</p>
      <p><b>Achou indício ou confirmação?</b> Informa a administração:</p>
      <ul><li>sempre <b>por escrito</b>;</li><li>de maneira <b>reservada</b>.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Fraude</th><th>Erro</th></tr></thead><tbody>
      <tr><td>Ato <b>intencional</b></td><td>Ato <b>não intencional</b></td></tr>
      <tr><td>Manipular, adulterar</td><td>Desatenção, desconhecimento, má interpretação</td></tr></tbody></table></div>` },
    { t: '🔬 Planejar e testar', ini: 'primeiro, a equipe conhece a área e os riscos. Depois, testa se os controles funcionam e se os dados estão certos.', h: `
      <p>O <b>planejamento</b> define a <b>amplitude</b> e a <b>época</b> do trabalho, conforme as diretrizes da administração. Os <b>riscos</b> são analisados <b>nessa fase</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Teste</th><th>Pergunta</th></tr></thead><tbody>
      <tr><td><b>De observância</b></td><td>O <b>controle</b> funciona e é cumprido?</td></tr>
      <tr><td><b>Substantivo</b></td><td>Os <b>dados</b> são suficientes, exatos e válidos?</td></tr></tbody></table></div>
      <p><b>A informação deve ser:</b></p>
      <ul><li><b>suficiente:</b> convence outra pessoa prudente e informada;</li><li><b>adequada:</b> é confiável, a melhor que dá para obter;</li><li><b>relevante:</b> dá suporte às conclusões;</li><li><b>útil:</b> ajuda a entidade nas suas metas.</li></ul>` },
    { t: '📝 Relatório', ini: 'é onde a equipe conta o que viu, o que concluiu e o que recomenda.', h: `
      <p>Deve ser <b>objetivo e imparcial</b>, com conclusões, recomendações e providências.</p>
      <p><b>Mínimo:</b> objetivo e extensão, metodologia, procedimentos, limitações, fatos e evidências, <b>riscos</b> e conclusões.</p>
      <ul><li><b>Vai para</b> quem pediu o trabalho ou quem essa pessoa <b>autorizar</b>.</li><li>O conteúdo é <b>confidencial</b>.</li></ul>
      <p><b>Relatório parcial:</b> deve ser avaliado quando há irregularidade que exige providência <b>imediata</b> e não pode esperar o fim dos exames.</p>
      <p><b>Não confunda:</b> pode ser <b>parcial</b> (só uma parte), mas sempre <b>imparcial</b> (neutro).</p>` }
  ],
  bizus: ['Interna recomenda; a administração decide.', 'Interna melhora; independente opina.', 'Fraude tem intenção. Aviso: escrito e reservado.', 'Observância olha o controle; substantivo olha o dado.', 'Parcial no tamanho, imparcial na atitude.'],
  jogos: [
    { id: 'an-j1', tipo: 'separa', t: 'É papel da auditoria interna?', op: ['Sim', 'Não'], itens: [
      { q: 'Recomendar melhorias nos controles', r: 0, e: 'É a finalidade dela.' }, { q: 'Executar as mudanças no lugar da administração', r: 1, e: 'Ela recomenda; a administração executa.' }] },
    { id: 'an-j2', tipo: 'liga', t: 'Interna ou independente?', op: ['Interna', 'Independente'], itens: [
      { q: 'Trabalho contínuo na própria empresa', r: 0, e: 'A interna é permanente.' }, { q: 'Opinião para o público sobre as demonstrações', r: 1, e: 'É a função da independente.' }] },
    { id: 'an-j3', tipo: 'separa', t: 'Achou indício de fraude. Como avisar?', op: ['Certo', 'Errado'], itens: [
      { q: 'Por escrito e de forma reservada', r: 0, e: 'É a regra da NBC TI 01.' }, { q: 'Só por conversa, para não deixar registro', r: 1, e: 'O aviso é sempre por escrito.' }] },
    { id: 'an-j4', tipo: 'liga', t: 'Observância ou substantivo?', op: ['Observância', 'Substantivo'], itens: [
      { q: 'Ver se as compras têm a aprovação exigida', r: 0, e: 'Testa o controle.' }, { q: 'Recalcular o saldo de uma conta', r: 1, e: 'Testa a exatidão do dado.' }] },
    { id: 'an-j5', tipo: 'separa', t: 'Sobre o relatório, certo ou errado?', op: ['Certo', 'Errado'], itens: [
      { q: 'Pode haver relatório parcial em caso urgente', r: 0, e: 'Quando não dá para esperar o fim.' }, { q: 'Deve ser divulgado ao público em geral', r: 1, e: 'Vai para quem pediu. É confidencial.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['fin', 'Finalidade'], ['dif', 'Interna e independente'], ['fra', 'Fraude e erro'], ['exe', 'Planejamento e testes'], ['rel', 'Relatório']],
  tec: [],
  cards: [
    { id: 'an-c1', f: 'Finalidade da auditoria interna?', v: '<b>Agregar valor</b> ao resultado da organização' },
    { id: 'an-c2', f: 'Ela decide as mudanças?', v: '<b>Não.</b><br>Ela recomenda.' },
    { id: 'an-c3', f: 'Interna × independente: objetivo?', v: '• Interna: <b>melhorar</b><br>• Independente: <b>opinar</b>' },
    { id: 'an-c4', f: 'Qual é contínua e qual é periódica?', v: '• Interna: <b>contínua</b><br>• Independente: <b>periódica</b>' },
    { id: 'an-c5', f: 'Como avisar um indício de fraude?', v: '<b>Por escrito</b> e de forma reservada' },
    { id: 'an-c6', f: 'Teste de observância?', v: 'Vê se o <b>controle</b> funciona e é cumprido' },
    { id: 'an-c7', f: 'Teste substantivo?', v: 'Vê se os <b>dados</b> são suficientes, exatos e válidos' },
    { id: 'an-c8', f: 'Informação suficiente × relevante?', v: '• Suficiente: <b>convence</b><br>• Relevante: dá <b>suporte</b> às conclusões' },
    { id: 'an-c9', f: 'Quando avaliar um relatório parcial?', v: 'Irregularidade com providência <b>imediata</b>' },
    { id: 'an-c10', f: 'Quem recebe o relatório?', v: 'Quem <b>pediu</b> o trabalho ou quem ele autorizar' }
  ],
  questoes: [
    { id: 'an-ce01', b: 'Cebraspe', tipo: 'CE', s: 'fin', d: 2, k: 'an-c1', q: 'A auditoria interna tem por finalidade agregar valor ao resultado da organização, com subsídios para aperfeiçoar processos, gestão e controles internos.', gab: 'C', com: 'É a finalidade prevista na <b>NBC TI 01</b>.' },
    { id: 'an-ce02', b: 'Cebraspe', tipo: 'CE', s: 'fin', d: 2, k: 'an-c2', pg: 'c', q: 'Diante de uma falha de controle, cabe à auditoria interna implantar a correção.', gab: 'E', x: ['implantar a correção', 'recomendar a correção à administração'], com: '<b>O correto seria:</b> ela <b>recomenda</b>. Decidir e executar é papel da administração.' },
    { id: 'an-ce03', b: 'Cebraspe', tipo: 'CE', s: 'dif', d: 2, k: 'an-c4', pg: 'c', q: 'Ao contrário da auditoria independente, que é periódica, a auditoria interna realiza um trabalho eventual.', gab: 'E', x: ['eventual', 'contínuo'], com: '<b>O correto seria:</b> a interna atua <b>o tempo todo</b> na entidade. A independente faz trabalhos com começo e fim.' },
    { id: 'an-ce04', b: 'Cebraspe', tipo: 'CE', s: 'dif', d: 3, k: 'an-c3', q: 'Embora seja, em regra, empregado da entidade, o auditor interno deve preservar sua autonomia profissional.', gab: 'C', com: 'O vínculo reduz o grau de independência, mas não dispensa a <b>autonomia</b> nos trabalhos.' },
    { id: 'an-ce05', b: 'Cebraspe', tipo: 'CE', s: 'fra', d: 2, k: 'an-c5', q: 'Os indícios de irregularidade detectados pela auditoria interna devem ser informados à administração por escrito e de maneira reservada.', gab: 'C', com: 'A NBC TI 01 exige as duas coisas: <b>escrito</b> e <b>reservado</b>.' },
    { id: 'an-ce06', b: 'Cebraspe', tipo: 'CE', s: 'exe', d: 3, k: 'an-c6', pg: 'c', q: 'Na auditoria interna, o teste substantivo busca obter razoável segurança de que os controles internos estão em efetivo funcionamento e são cumpridos.', gab: 'E', x: ['substantivo', 'de observância'], com: '<b>O correto seria:</b> o teste <b>substantivo</b> verifica se os dados são suficientes, exatos e válidos.' },
    { id: 'an-ce07', b: 'Cebraspe', tipo: 'CE', s: 'exe', d: 3, k: 'an-c8', q: 'Para a auditoria interna, informação relevante é a que dá suporte às conclusões e às recomendações do trabalho.', gab: 'C', com: 'Suficiente é a que <b>convence</b>. Útil é a que ajuda a entidade nas suas <b>metas</b>.' },
    { id: 'an-ce08', b: 'Cebraspe', tipo: 'CE', s: 'rel', d: 2, k: 'an-c9', q: 'A auditoria interna deve avaliar a emissão de relatório parcial quando constatar irregularidade que exija providência imediata e não possa aguardar o fim dos exames.', gab: 'C', com: 'Parcial, aqui, é o relatório de <b>uma parte</b> do trabalho. Ele continua sendo imparcial.' },
    { id: 'an-ce09', b: 'Cebraspe', tipo: 'CE', s: 'rel', d: 3, k: 'an-c10', pg: 'x', q: 'O relatório da auditoria interna deve ser apresentado a qualquer interessado, e seu conteúdo é confidencial.', gab: 'E', x: ['a qualquer interessado', 'a quem tenha solicitado o trabalho ou a quem este autorizar'], com: '<b>O correto seria:</b> o destino é <b>restrito</b>, justamente por causa da confidencialidade.' },
    { id: 'an-fgv01', b: 'FGV', tipo: 'ME', s: 'fin', d: 2, k: 'an-c2', pg: 'xxx-c', q: 'A auditoria interna de um hospital apontou falhas no controle de remédios. O diretor pediu que a própria equipe de auditoria passasse a controlar o estoque. O pedido é inadequado porque a auditoria interna:',
      alt: ['não pode examinar estoques;', 'só atua na contabilidade;', 'só responde a autoridades externas;', 'deve avaliar e recomendar, e não executar as tarefas da gestão;', 'deve emitir opinião sobre as demonstrações.'], gab: 3, com: 'Se ela operar o controle, vai <b>avaliar o próprio trabalho</b> depois.', ex: ['Pode examinar processos e controles em geral.', 'Ela avalia também processos e riscos.', 'Ela assessora a própria administração.', '', 'É papel da auditoria independente.'] },
    { id: 'an-fgv02', b: 'FGV', tipo: 'ME', s: 'dif', d: 3, k: 'an-c3', pg: 'c-cxx', q: 'Uma empresa tem uma auditoria interna atuante. Um acionista propôs dispensar a auditoria independente exigida por lei. A proposta não se sustenta porque:',
      alt: ['a auditoria interna só existe em órgãos públicos;', 'só a independente dá ao público uma opinião sobre as demonstrações, com maior autonomia;', 'as duas têm o mesmo objetivo e devem se repetir;', 'a auditoria interna é feita uma vez por ano;', 'a independente é quem elabora as demonstrações.'], gab: 1, com: 'São trabalhos <b>diferentes</b>. Um pode ajudar o outro, mas não o substitui.', ex: ['Existe também em entidades privadas.', '', 'Os objetivos são diferentes.', 'Ela é contínua.', 'A elaboração cabe à administração.'] },
    { id: 'an-fgv03', b: 'FGV', tipo: 'ME', s: 'fra', d: 3, k: 'an-c5', pg: 'xxxx-', q: 'Uma auditora interna encontrou indícios de desvio em um setor de compras. O exame ainda vai durar dois meses. De acordo com a NBC TI 01, ela deve:',
      alt: ['esperar o relatório final para avisar;', 'divulgar o caso à imprensa;', 'avisar o setor de compras em reunião aberta;', 'avisar o diretor apenas por telefone;', 'informar a administração por escrito e de maneira reservada.'], gab: 4, com: 'O aviso vale também para <b>indícios</b>, sem esperar a confirmação.', ex: ['O indício já deve ser informado.', 'O conteúdo é confidencial.', 'O aviso deve ser reservado.', 'O aviso deve ser por escrito.', ''] },
    { id: 'an-fgv04', b: 'FGV', tipo: 'ME', s: 'exe', d: 2, k: 'an-c7', pg: 'cc-cc', q: 'Um auditor interno recalculou a depreciação das máquinas e comparou o resultado com o valor registrado. Ele aplicou um teste:',
      alt: ['de observância, pois examinou um controle;', 'de observância, pois acompanhou uma tarefa;', 'substantivo, pois verificou a exatidão de um dado;', 'de planejamento, pois definiu a época do trabalho;', 'de amostragem, pois comparou valores.'], gab: 2, com: 'Ele testou o <b>valor</b>, e não o funcionamento de um controle.', ex: ['Ele não testou controle.', 'Ele refez um cálculo.', '', 'O planejamento vem antes dos testes.', 'Amostragem é forma de seleção de itens.'] },
    { id: 'an-fgv05', b: 'FGV', tipo: 'ME', s: 'exe', d: 3, k: 'an-c8', pg: '-cccc', q: 'Uma equipe reuniu dados que levariam qualquer pessoa prudente e informada a chegar às mesmas conclusões. Na NBC TI 01, essa informação é:',
      alt: ['suficiente, pois é convincente;', 'útil, pois dá suporte às conclusões;', 'relevante, pois é a mais barata;', 'adequada, pois auxilia nas metas;', 'reservada, pois tem um só destinatário.'], gab: 0, com: 'É a informação factual e <b>convincente</b>.', ex: ['', 'Útil é a que ajuda a entidade nas metas.', 'Relevante é a que dá suporte às conclusões.', 'Adequada é a confiável, a melhor que dá para obter.', 'Não é uma das qualidades da informação.'] },
    { id: 'an-fgv06', b: 'FGV', tipo: 'ME', s: 'rel', d: 2, k: 'an-c9', pg: 'xxx-c', q: 'Durante os exames, a auditoria interna descobriu que combustível é armazenado ao lado de uma caldeira, contra as normas de segurança. O trabalho termina em 40 dias. A equipe deve:',
      alt: ['incluir o fato só no relatório final;', 'interromper o trabalho em definitivo;', 'corrigir o problema por conta própria;', 'avaliar a emissão de relatório parcial;', 'emitir uma opinião com ressalva.'], gab: 3, com: 'A situação exige providência <b>imediata</b>.', ex: ['A demora traz risco.', 'O trabalho deve continuar.', 'Quem executa é a administração.', '', 'É instrumento da auditoria independente.'] },
    { id: 'an-fgv07', b: 'FGV', tipo: 'ME', s: 'dif', d: 2, k: 'an-c4', pg: 'i-cii', q: 'Uma estudante montou um quadro comparativo entre auditoria interna e auditoria independente. A única linha correta é:',
      alt: ['autonomia: maior na interna;', 'frequência: contínua na interna e periódica na independente;', 'finalidade da interna: opinar sobre as demonstrações;', 'executor da independente: empregado da entidade;', 'usuário da interna: o público em geral.'], gab: 1, com: 'A interna serve à <b>gestão</b>. A independente serve aos <b>usuários</b> das demonstrações.', ex: ['É maior na independente.', '', 'Essa é a da independente.', 'É um profissional externo.', 'É a própria entidade.'] },
    { id: 'an-fcc01', b: 'FCC', tipo: 'ME', s: 'fin', d: 1, k: 'an-c1', pg: 'cccc-', q: 'Apresentar subsídios para o aperfeiçoamento dos processos, da gestão e dos controles internos, com recomendações para as não conformidades, é próprio da',
      alt: ['auditoria independente.', 'contabilidade de custos.', 'assembleia de acionistas.', 'perícia judicial.', 'auditoria interna.'], gab: 4, com: 'Assim, ela <b>agrega valor</b> à organização.', ex: ['Ela opina sobre as demonstrações.', 'Ela apura custos.', 'É órgão de decisão da sociedade.', 'Ela esclarece fatos em um processo.', ''] },
    { id: 'an-fcc02', b: 'FCC', tipo: 'ME', s: 'fin', d: 2, k: 'an-c1', pg: 'xx-xx', q: 'A atividade da auditoria interna está estruturada em procedimentos com enfoque',
      alt: ['técnico, subjetivo, eventual e disciplinado.', 'fiscal, punitivo, sistemático e sigiloso.', 'técnico, objetivo, sistemático e disciplinado.', 'político, objetivo, sistemático e informal.', 'técnico, objetivo, esporádico e informal.'], gab: 2, com: 'A sigla <b>TODS</b> ajuda: técnico, objetivo, disciplinado e sistemático.', ex: ['Deve ser objetivo e sistemático.', 'Ela não tem função punitiva.', '', 'Deve ser técnico e disciplinado.', 'Deve ser sistemático e disciplinado.'] },
    { id: 'an-fcc03', b: 'FCC', tipo: 'ME', s: 'dif', d: 2, k: 'an-c3', pg: '-iiix', q: 'Em comparação com a auditoria independente, a auditoria interna apresenta',
      alt: ['menor grau de independência e trabalho contínuo.', 'execução por profissional sem vínculo.', 'maior grau de independência.', 'interesse voltado ao público externo.', 'dispensa de relatório.'], gab: 0, com: 'O vínculo com a entidade <b>reduz</b> a autonomia. O trabalho é permanente.', ex: ['', 'Em regra, há vínculo de emprego.', 'Ela tem grau menor.', 'O interesse é da própria entidade.', 'Ela também apresenta relatório.'] },
    { id: 'an-fcc04', b: 'FCC', tipo: 'ME', s: 'fra', d: 2, k: 'an-c5', pg: 'xxx-c', q: 'No que se refere a fraudes e erros, cabe à auditoria interna',
      alt: ['punir os empregados envolvidos.', 'informar os fatos apenas verbalmente.', 'registrar os ajustes na contabilidade.', 'assessorar a administração no trabalho de prevenção.', 'garantir que não ocorram.'], gab: 3, com: 'Ela <b>ajuda</b> a administração, que continua responsável.', ex: ['A punição cabe à administração ou às autoridades.', 'A informação deve ser por escrito.', 'O registro cabe à área contábil.', '', 'Nenhuma auditoria dá essa garantia.'] },
    { id: 'an-fcc05', b: 'FCC', tipo: 'ME', s: 'fra', d: 3, k: 'an-c5', pg: 'i-ccc', q: 'Na NBC TI 01, o termo “erro” aplica-se a ato',
      alt: ['intencional de omissão de documentos.', 'não intencional, resultante de omissão, desatenção, desconhecimento ou má interpretação de fatos.', 'de adulteração de relatórios.', 'intencional, desde que o valor seja pequeno.', 'de manipulação de registros para obter vantagem.'], gab: 1, com: 'Com <b>intenção</b>, seria fraude.', ex: ['É fraude.', '', 'É fraude.', 'O valor não muda a classificação.', 'É fraude.'] },
    { id: 'an-fcc06', b: 'FCC', tipo: 'ME', s: 'exe', d: 2, k: 'an-c6', pg: 'cccc-', q: 'Verificar se todas as compras do mês receberam a aprovação exigida pelo regulamento da empresa é exemplo de',
      alt: ['teste substantivo de saldos.', 'relatório parcial.', 'confirmação externa.', 'recálculo.', 'teste de observância.'], gab: 4, com: 'O foco é o <b>cumprimento do controle</b>.', ex: ['Ele examinaria valores.', 'É documento, e não teste.', 'É a resposta escrita de um terceiro.', 'É conferir a exatidão de uma conta.', ''] },
    { id: 'an-fcc07', b: 'FCC', tipo: 'ME', s: 'exe', d: 3, k: 'an-c7', pg: 'ix-xx', q: 'Sobre o planejamento da auditoria interna, é correto afirmar que',
      alt: ['a análise dos riscos só é feita na fase de relatório.', 'deve ignorar os controles internos da entidade.', 'define a amplitude e a época do trabalho, conforme as diretrizes da administração.', 'é dispensável quando a equipe é experiente.', 'não pode ser revisto.'], gab: 2, com: 'Ele parte de <b>exames preliminares</b> das áreas, atividades, produtos e processos.', ex: ['Ela é feita no planejamento.', 'O conhecimento deles é essencial.', '', 'A experiência não dispensa o planejamento.', 'Deve ser revisto quando surgirem novos fatos.'] },
    { id: 'an-fcc08', b: 'FCC', tipo: 'ME', s: 'rel', d: 2, k: 'an-c10', pg: '-xxxx', q: 'O relatório da auditoria interna deve',
      alt: ['ser redigido com objetividade e imparcialidade.', 'ser favorável ao setor examinado.', 'omitir as limitações do trabalho.', 'ser publicado em jornal.', 'trazer só os pontos positivos.'], gab: 0, com: 'Também deve trazer <b>recomendações</b> e preservar a confidencialidade.', ex: ['', 'Deve ser imparcial.', 'As limitações devem constar.', 'O destino é restrito.', 'Deve trazer os fatos constatados e os riscos.'] }
  ]
});
