/* Central de Estudos — Auditoria › Evidência, procedimentos e papéis de trabalho. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'aud-evidencia', revisado: '2026-12-26',
  fontes: 'NBC TA 500 (evidência) e NBC TA 230 (documentação), do CFC, em resumo nosso; situações próprias',
  resumo: [
    { t: '🔎 Evidência: quantidade e qualidade', ini: 'evidência é tudo o que o auditor usa para chegar à conclusão. Precisa ter bastante e precisa ser boa.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Característica</th><th>O que mede</th></tr></thead><tbody>
      <tr><td><b>Suficiência</b></td><td><b>Quantidade</b></td></tr>
      <tr><td><b>Adequação</b></td><td><b>Qualidade</b>: relevância e confiabilidade</td></tr></tbody></table></div>
      <ul><li><b>Risco maior:</b> exige <b>mais</b> evidência.</li><li><b>Qualidade melhor:</b> pode exigir <b>menos</b> quantidade.</li>
      <li><b>Atenção:</b> juntar muita evidência <b>ruim</b> não compensa a má qualidade.</li></ul>
      <p>A evidência inclui os <b>registros contábeis</b> e informações de <b>outras fontes</b>.</p>` },
    { t: '⚖️ O que torna a evidência confiável', ini: 'você confia mais no extrato do banco do que na palavra de quem está sendo conferido. O auditor pensa igual.', h: `
      <p><b>Em regra, é mais confiável:</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Mais confiável</th><th>Menos confiável</th></tr></thead><tbody>
      <tr><td>Fonte <b>externa</b> independente</td><td>Fonte interna</td></tr>
      <tr><td>Interna com controles <b>efetivos</b></td><td>Interna com controles fracos</td></tr>
      <tr><td>Obtida <b>direto</b> pelo auditor</td><td>Obtida de forma indireta</td></tr>
      <tr><td><b>Documento</b></td><td>Declaração oral</td></tr>
      <tr><td><b>Original</b></td><td>Cópia</td></tr></tbody></table></div>
      <p>São regras <b>gerais</b>, com exceções. Uma fonte externa pode não ser confiável se não tiver conhecimento do assunto.</p>` },
    { t: '🛠️ Procedimentos', ini: 'são os jeitos de colher a prova: olhar o papel, ver o processo, perguntar, refazer a conta, pedir confirmação a alguém de fora.', h: `
      <ul><li><b>Inspeção:</b> exame de <b>registros, documentos ou ativos físicos</b>.</li>
      <li><b>Observação:</b> ver um <b>processo feito por outros</b>.</li>
      <li><b>Confirmação externa:</b> resposta <b>escrita</b> de <b>terceiro</b> ao auditor.</li>
      <li><b>Recálculo:</b> conferir a <b>exatidão matemática</b>.</li>
      <li><b>Reexecução:</b> o auditor <b>refaz</b> um procedimento ou controle da entidade.</li>
      <li><b>Procedimentos analíticos:</b> estudo das <b>relações plausíveis</b> entre dados.</li>
      <li><b>Indagação:</b> buscar informação com pessoas, <b>dentro ou fora</b>, por escrito ou oralmente.</li></ul>
      <p><b>Limite da observação:</b> vale só para o <b>momento</b> observado, e a presença do auditor pode mudar o comportamento.</p>
      <p><b>Indagação sozinha</b>, em regra, <b>não basta</b>.</p>` },
    { t: '🎯 Testes de controle × substantivos', ini: 'um teste pergunta se a tranca da porta funciona. O outro abre o cofre e conta o dinheiro.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Teste</th><th>Pergunta</th></tr></thead><tbody>
      <tr><td><b>De controle</b></td><td>O controle interno <b>funciona</b> para prevenir ou corrigir distorção relevante?</td></tr>
      <tr><td><b>Substantivo</b></td><td>Há <b>distorção relevante</b> nos valores e nas divulgações?</td></tr></tbody></table></div>
      <p><b>Os substantivos são dois:</b></p>
      <ul><li><b>testes de detalhes</b> de transações, saldos e divulgações;</li><li><b>procedimentos analíticos substantivos</b>.</li></ul>
      <p><b>Direção do teste:</b></p>
      <ul><li><b>Superavaliação (existência):</b> do <b>registro</b> para o documento.</li><li><b>Subavaliação (integridade):</b> do <b>documento</b> para o registro.</li></ul>` },
    { t: '📁 Papéis de trabalho', ini: 'o auditor anota o que fez, o que achou e o que concluiu. Outro auditor experiente precisa entender tudo só pela leitura.', h: `
      <p>A <b>documentação de auditoria</b> registra os <b>procedimentos</b>, a <b>evidência</b> e as <b>conclusões</b>.</p>
      <ul><li><b>Medida certa:</b> permitir que um <b>auditor experiente</b>, sem envolvimento anterior, entenda o trabalho.</li>
      <li><b>Montagem do arquivo final:</b> em geral, até <b>60 dias</b> após a data do relatório.</li>
      <li><b>Guarda:</b> em geral, <b>não menos de 5 anos</b> da data do relatório.</li></ul>
      <p><b>Depois da montagem:</b> não se <b>apaga nem descarta</b> documentação antes do fim da guarda.</p>
      <p><b>Durante a montagem:</b> cabem só mudanças <b>administrativas</b>, sem novos procedimentos nem novas conclusões.</p>` }
  ],
  bizus: ['Suficiência é quantidade; adequação é qualidade.', 'De fora, direto, escrito e original: vale mais.', 'Observar é ver o outro fazer; reexecutar é o auditor fazer.', 'Controle: a tranca funciona? Substantivo: o valor está certo?', '60 dias para montar, 5 anos para guardar.'],
  jogos: [
    { id: 'ev-j1', tipo: 'separa', t: 'É suficiência ou adequação?', op: ['Suficiência', 'Adequação'], itens: [
      { q: 'Quantidade de evidência', r: 0, e: 'Responde a “quanto”.' }, { q: 'Relevância', r: 1, e: 'É parte da qualidade.' }, { q: 'Confiabilidade', r: 1, e: 'É parte da qualidade.' }] },
    { id: 'ev-j2', tipo: 'separa', t: 'Em regra, é mais ou menos confiável?', op: ['Mais', 'Menos'], itens: [
      { q: 'Resposta escrita do banco ao auditor', r: 0, e: 'Fonte externa e independente.' }, { q: 'Explicação oral do gerente', r: 1, e: 'É interna e sem documento.' }, { q: 'Contrato original', r: 0, e: 'Vale mais do que a cópia.' }] },
    { id: 'ev-j3', tipo: 'liga', t: 'Que procedimento é?', op: ['Recálculo', 'Reexecução', 'Observação'], itens: [
      { q: 'Refazer a conta da depreciação', r: 0, e: 'Confere a exatidão matemática.' }, { q: 'Refazer a conciliação que o setor fez', r: 1, e: 'Refaz um controle da entidade.' }, { q: 'Ver a equipe contar o estoque', r: 2, e: 'Outros executam; o auditor vê.' }] },
    { id: 'ev-j4', tipo: 'separa', t: 'Teste de controle ou substantivo?', op: ['De controle', 'Substantivo'], itens: [
      { q: 'Verificar se toda compra tem a aprovação exigida', r: 0, e: 'Testa se o controle funciona.' }, { q: 'Confirmar saldos com clientes', r: 1, e: 'Testa o valor registrado.' }, { q: 'Teste de detalhes de uma conta', r: 1, e: 'É tipo de procedimento substantivo.' }] },
    { id: 'ev-j5', tipo: 'liga', t: 'Qual é o prazo usual?', op: ['60 dias', '5 anos'], itens: [
      { q: 'Montar o arquivo final', r: 0, e: 'Contados da data do relatório.' }, { q: 'Guardar a documentação', r: 1, e: 'É o mínimo usual.' }] }
  ],
  lei: [],
  subs: [['evi', 'Suficiência e adequação'], ['conf', 'Confiabilidade'], ['proc', 'Procedimentos'], ['test', 'Testes de controle e substantivos'], ['pap', 'Papéis de trabalho']],
  tec: [],
  cards: [
    { id: 'ev-c1', f: 'Suficiência × adequação da evidência?', v: '• Suficiência: <b>quantidade</b><br>• Adequação: <b>qualidade</b>' },
    { id: 'ev-c2', f: 'Muita evidência ruim compensa a má qualidade?', v: '<b>Não.</b>' },
    { id: 'ev-c3', f: 'Que evidência é mais confiável, em regra?', v: '• <b>Externa</b><br>• Obtida <b>direto</b><br>• <b>Documento original</b>' },
    { id: 'ev-c4', f: 'Recálculo × reexecução?', v: '• Recálculo: confere a <b>conta</b><br>• Reexecução: refaz o <b>controle</b>' },
    { id: 'ev-c5', f: 'Inspeção × observação?', v: '• Inspeção: <b>documento ou ativo</b><br>• Observação: <b>processo feito por outros</b>' },
    { id: 'ev-c6', f: 'O que é confirmação externa?', v: 'Resposta <b>escrita</b> de <b>terceiro</b> ao auditor.' },
    { id: 'ev-c7', f: 'Teste de controle × substantivo?', v: '• Controle: o controle <b>funciona</b>?<br>• Substantivo: há <b>distorção</b>?' },
    { id: 'ev-c8', f: 'Dois tipos de procedimento substantivo?', v: '• Testes de <b>detalhes</b><br>• <b>Analíticos</b> substantivos' },
    { id: 'ev-c9', f: 'Do registro para o documento: testa o quê?', v: '<b>Existência</b> (superavaliação).' },
    { id: 'ev-c10', f: 'Prazos usuais: montagem e guarda?', v: '<b>60 dias</b> e <b>5 anos</b>' },
    { id: 'ev-c11', f: 'Para quem a documentação deve ser clara?', v: 'Para um <b>auditor experiente</b> de fora do trabalho.' }
  ],
  questoes: [
    { id: 'ev-ce01', b: 'Cebraspe', tipo: 'CE', s: 'evi', d: 2, k: 'ev-c1', pg: 'i', q: 'A suficiência é a medida da qualidade da evidência de auditoria, e a adequação, a medida de sua quantidade.', gab: 'E', x: ['suficiência é a medida da qualidade da evidência de auditoria, e a adequação, a medida de sua quantidade', 'suficiência é a medida da quantidade da evidência de auditoria, e a adequação, a medida de sua qualidade'], com: '<b>O correto seria:</b> <b>suficiência</b> é <b>quantidade</b>, e <b>adequação</b> é <b>qualidade</b>, isto é, relevância e confiabilidade.' },
    { id: 'ev-ce02', b: 'Cebraspe', tipo: 'CE', s: 'evi', d: 3, k: 'ev-c2', pg: 'x', q: 'A obtenção de grande quantidade de evidência compensa a sua baixa qualidade.', gab: 'E', x: ['compensa a sua baixa qualidade', 'pode não compensar a sua baixa qualidade'], com: '<b>O correto seria:</b> a quantidade <b>pode não compensar</b> a má qualidade. Muitas informações pouco confiáveis continuam pouco confiáveis.' },
    { id: 'ev-ce03', b: 'Cebraspe', tipo: 'CE', s: 'conf', d: 2, k: 'ev-c3', q: 'Em regra, a evidência obtida diretamente pelo auditor é mais confiável do que a obtida indiretamente.', gab: 'C', com: 'Quando o próprio auditor vê ou calcula, há menos intermediários e menor chance de alteração.' },
    { id: 'ev-ce04', b: 'Cebraspe', tipo: 'CE', s: 'proc', d: 2, k: 'ev-c5', pg: 'c', q: 'O exame, pelo auditor, da contagem de estoque feita por empregados da entidade constitui inspeção, por se tratar de acompanhamento de processo executado por outros.', gab: 'E', x: ['inspeção', 'observação'], com: '<b>O correto seria:</b> acompanhar processo <b>feito por outros</b> é <b>observação</b>. A inspeção examina documentos, registros ou ativos.' },
    { id: 'ev-ce05', b: 'Cebraspe', tipo: 'CE', s: 'proc', d: 3, k: 'ev-c5', q: 'A evidência fornecida pela observação limita-se ao momento em que ela ocorre, e a presença do auditor pode afetar a forma como o processo é executado.', gab: 'C', com: 'São os <b>dois limites</b> do procedimento. Por isso, ele costuma ser combinado com outros.' },
    { id: 'ev-ce06', b: 'Cebraspe', tipo: 'CE', s: 'test', d: 2, k: 'ev-c7', q: 'Os testes de controle avaliam a efetividade dos controles na prevenção ou na detecção e correção de distorções relevantes.', gab: 'C', com: 'A pergunta é se o controle <b>funciona</b>. Os valores são examinados nos procedimentos substantivos.' },
    { id: 'ev-ce07', b: 'Cebraspe', tipo: 'CE', s: 'test', d: 3, k: 'ev-c9', pg: 'i', q: 'Para verificar se há vendas fictícias registradas, o auditor deve partir dos documentos de expedição para os registros contábeis.', gab: 'E', x: ['dos documentos de expedição para os registros contábeis', 'dos registros contábeis para os documentos de expedição'], com: '<b>O correto seria:</b> deve partir do <b>registro</b> e buscar o documento que o sustenta. Se não houver, a venda pode ser fictícia. O caminho inverso detecta vendas <b>não registradas</b>.' },
    { id: 'ev-ce08', b: 'Cebraspe', tipo: 'CE', s: 'pap', d: 2, k: 'ev-c11', q: 'A documentação de auditoria deve permitir que um auditor experiente, sem envolvimento anterior com o trabalho, entenda os procedimentos executados e as conclusões alcançadas.', gab: 'C', com: 'É a <b>medida</b> usada pela NBC TA 230 para saber se a documentação é suficiente.' },
    { id: 'ev-ce09', b: 'Cebraspe', tipo: 'CE', s: 'pap', d: 3, k: 'ev-c10', pg: 'r', q: 'Concluída a montagem do arquivo final, o auditor pode descartar os papéis de trabalho que julgar desnecessários, mesmo antes do fim do período de guarda.', gab: 'E', x: ['pode descartar os papéis de trabalho que julgar desnecessários, mesmo antes', 'não pode descartar papéis de trabalho antes'], com: '<b>O correto seria:</b> depois da montagem, <b>nada</b> é apagado ou descartado antes do fim da <b>guarda</b>.' },
    { id: 'ev-fgv01', b: 'FGV', tipo: 'ME', s: 'proc', d: 2, k: 'ev-c4', pg: 'x-ccc', q: 'O auditor refez, de forma independente, a conciliação bancária que a tesouraria da entidade executa todo mês como parte de seu controle interno. O procedimento é denominado:',
      alt: ['recálculo;', 'reexecução;', 'indagação;', 'confirmação externa;', 'observação.'], gab: 1, com: 'A <b>reexecução</b> consiste em refazer procedimento ou controle que a <b>entidade</b> já havia feito.', ex: ['O recálculo só confere a exatidão matemática. Aqui se refez o controle inteiro.', '', 'A indagação é a busca de informações com pessoas.', 'A confirmação é resposta escrita de terceiro.', 'Na observação, o auditor só acompanha o trabalho de outros.'] },
    { id: 'ev-fgv02', b: 'FGV', tipo: 'ME', s: 'conf', d: 2, k: 'ev-c3', pg: 'xxxx-', q: 'O auditor precisa comprovar o saldo de aplicações financeiras. Entre as evidências a seguir, a mais confiável, em regra, é:',
      alt: ['a declaração oral do gerente financeiro;', 'o razão contábil da conta de aplicações;', 'a planilha interna de controle das aplicações;', 'a cópia do extrato entregue pela tesouraria;', 'a resposta escrita do banco, enviada diretamente ao auditor.'], gab: 4, com: 'É <b>externa</b>, <b>escrita</b> e chega <b>direto</b> ao auditor.', ex: ['É interna e não tem documento.', 'É o próprio registro que está sendo testado.', 'É produzida pela própria entidade.', 'É cópia e passou pelas mãos da entidade.', ''] },
    { id: 'ev-fgv03', b: 'FGV', tipo: 'ME', s: 'test', d: 3, k: 'ev-c9', pg: 'ix-ix', q: 'O auditor suspeita que a entidade deixou de registrar compras a prazo, o que subavalia o passivo. O procedimento mais adequado é:',
      alt: ['partir do razão de fornecedores e localizar as notas fiscais correspondentes;', 'recalcular a soma do razão de fornecedores;', 'partir das notas de recebimento de mercadorias e verificar se foram registradas;', 'confirmar somente os fornecedores com maior saldo registrado;', 'indagar o contador e encerrar o teste com a sua resposta.'], gab: 2, com: 'Para achar o que <b>falta</b> no registro, parte-se do <b>documento</b>. É o teste de <b>integridade</b>.', ex: ['Esse caminho testa a existência do que já foi registrado.', 'A soma pode estar certa e, ainda assim, faltar nota.', '', 'O que falta no registro não apareceria na seleção.', 'A indagação sozinha, em regra, não basta.'] },
    { id: 'ev-fgv04', b: 'FGV', tipo: 'ME', s: 'test', d: 2, k: 'ev-c8', pg: '-cccx', q: 'Para verificar se a conta de receitas contém distorção relevante, o auditor examinou, uma a uma, as notas fiscais de uma amostra de vendas registradas. O procedimento é classificado como:',
      alt: ['procedimento substantivo, na forma de teste de detalhes;', 'teste de controle;', 'procedimento analítico substantivo;', 'procedimento de avaliação de riscos;', 'indagação formal à administração.'], gab: 0, com: 'O exame de <b>itens</b> que compõem o saldo é <b>teste de detalhes</b>, um dos dois tipos de procedimento substantivo.', ex: ['', 'O objetivo foi verificar valores, e não o funcionamento de um controle.', 'O analítico estuda relações entre dados, e não nota por nota.', 'Ele serve para identificar riscos, no planejamento.', 'Não houve perguntas a pessoas.'] },
    { id: 'ev-fgv05', b: 'FGV', tipo: 'ME', s: 'proc', d: 2, k: 'ev-c8', pg: 'ccc-c', q: 'Ao comparar a folha de pagamento com o número de empregados e o salário médio, o auditor notou aumento de 30% sem mudança no quadro, e foi investigar a causa. Trata-se de:',
      alt: ['inspeção de ativo tangível;', 'confirmação externa;', 'reexecução de controle interno;', 'procedimento analítico;', 'observação de processo.'], gab: 3, com: 'Estudar <b>relações plausíveis</b> entre dados financeiros e não financeiros é <b>procedimento analítico</b>. Investigar a variação faz parte dele.', ex: ['Não houve exame de bem físico.', 'Não houve resposta de terceiro.', 'Não se refez controle da entidade.', '', 'Não se acompanhou tarefa executada por outros.'] },
    { id: 'ev-fgv06', b: 'FGV', tipo: 'ME', s: 'pap', d: 2, k: 'ev-c10', pg: 'x-xrx', q: 'O relatório do auditor é datado de 10 de março. Quanto à montagem do arquivo final de auditoria, é correto afirmar que ela:',
      alt: ['deve terminar antes da data do relatório;', 'deve ser concluída, em geral, em até 60 dias após essa data;', 'pode ocorrer a qualquer tempo, em até cinco anos;', 'permite novos procedimentos e novas conclusões;', 'é dispensada se a opinião não for modificada.'], gab: 1, com: 'A NBC TA 230 indica, em geral, até <b>60 dias</b> após a data do relatório. É um processo <b>administrativo</b>.', ex: ['A montagem ocorre depois do relatório.', '', 'Cinco anos é o prazo mínimo usual de guarda.', 'Nela cabem só mudanças administrativas.', 'A documentação é exigida em qualquer caso.'] },
    { id: 'ev-fgv07', b: 'FGV', tipo: 'ME', s: 'evi', d: 3, k: 'ev-c1', pg: 'xiix-', q: 'O auditor concluiu que o risco de distorção relevante em estoques é maior do que havia previsto. Quanto à evidência de auditoria, a consequência adequada é:',
      alt: ['emitir opinião adversa de imediato;', 'reduzir a quantidade de evidência, pois o risco já é conhecido;', 'dispensar os procedimentos substantivos sobre estoques;', 'substituir documentos por declarações orais da administração;', 'buscar mais evidência, ou evidência mais relevante e confiável.'], gab: 4, com: 'Quanto <b>maior</b> o risco avaliado, <b>mais</b> evidência tende a ser necessária, com atenção também à qualidade.', ex: ['Risco não é distorção comprovada.', 'O sentido é o inverso.', 'Risco maior pede mais trabalho substantivo.', 'Isso reduz a confiabilidade.', ''] },
    { id: 'ev-fcc01', b: 'FCC', tipo: 'ME', s: 'evi', d: 2, k: 'ev-c1', pg: 'cc-cc', q: 'A adequação da evidência de auditoria é a medida de sua',
      alt: ['quantidade.', 'materialidade.', 'qualidade.', 'tempestividade.', 'amostragem.'], gab: 2, com: 'Adequação é <b>qualidade</b>: a evidência é relevante e confiável?', ex: ['É a suficiência.', 'Refere-se às distorções, e não à evidência.', '', 'Refere-se ao momento em que algo é feito.', 'É método de seleção de itens.'] },
    { id: 'ev-fcc02', b: 'FCC', tipo: 'ME', s: 'proc', d: 2, k: 'ev-c4', pg: '-cccc', q: 'A verificação da exatidão matemática de documentos ou registros é o procedimento de auditoria denominado',
      alt: ['recálculo.', 'reexecução.', 'observação.', 'inspeção.', 'indagação.'], gab: 0, com: 'No <b>recálculo</b>, o auditor confere a conta, manual ou eletronicamente.', ex: ['', 'Refaz procedimento ou controle da entidade.', 'Acompanha processo feito por outros.', 'Examina documentos, registros ou ativos físicos.', 'Busca informações com pessoas.'] },
    { id: 'ev-fcc03', b: 'FCC', tipo: 'ME', s: 'proc', d: 2, k: 'ev-c6', pg: 'xxx-c', q: 'A confirmação externa caracteriza-se como evidência obtida mediante',
      alt: ['comparação de saldos entre exercícios.', 'resposta verbal da administração da entidade.', 'exame de ativo físico pelo auditor.', 'resposta escrita de terceiro ao auditor.', 'carta interna trocada entre setores da entidade.'], gab: 3, com: 'O terceiro, como banco ou cliente, responde <b>por escrito</b> e <b>direto ao auditor</b>.', ex: ['Isso é procedimento analítico.', 'A administração não é terceiro, e a resposta precisa ser escrita.', 'Isso é inspeção.', '', 'É documento interno, sem participação de terceiro.'] },
    { id: 'ev-fcc04', b: 'FCC', tipo: 'ME', s: 'conf', d: 2, k: 'ev-c3', pg: 'x-xxi', q: 'Quanto à confiabilidade da evidência de auditoria, é correto afirmar que, em regra,',
      alt: ['a cópia é mais confiável do que o documento original.', 'a evidência documental é mais confiável do que a declaração oral.', 'a efetividade dos controles internos não influencia a evidência interna.', 'a evidência indireta é mais confiável do que a obtida pelo próprio auditor.', 'a evidência interna supera a obtida de fonte externa independente.'], gab: 1, com: 'O documento, em papel ou eletrônico, deixa <b>registro</b>. A fala é mais difícil de comprovar.', ex: ['O original é mais confiável.', '', 'Controles efetivos aumentam a confiabilidade.', 'A obtida diretamente vale mais.', 'A externa independente tende a ser mais confiável.'] },
    { id: 'ev-fcc05', b: 'FCC', tipo: 'ME', s: 'test', d: 2, k: 'ev-c8', pg: 'cxxc-', q: 'Os procedimentos substantivos compreendem',
      alt: ['os testes de controle e a avaliação de riscos.', 'somente a indagação à administração.', 'apenas a contagem física de bens.', 'os testes de controle e os testes de detalhes.', 'os testes de detalhes e os procedimentos analíticos substantivos.'], gab: 4, com: 'Servem para detectar <b>distorção relevante</b>, item a item ou pela análise de relações.', ex: ['São categorias diferentes de procedimento.', 'A indagação sozinha, em regra, não basta.', 'A contagem é só um exemplo.', 'Teste de controle não é substantivo.', ''] },
    { id: 'ev-fcc06', b: 'FCC', tipo: 'ME', s: 'pap', d: 2, k: 'ev-c10', pg: 'xx-xx', q: 'O período de retenção da documentação de auditoria independente, em geral, não é inferior a',
      alt: ['1 ano.', '3 anos.', '5 anos.', '10 anos.', '20 anos.'], gab: 2, com: 'A NBC TA 230 indica, em geral, no mínimo <b>5 anos</b> da data do relatório do auditor.', ex: ['É menor que o mínimo usual.', 'É menor que o mínimo usual.', '', 'É maior que o mínimo indicado.', 'É maior que o mínimo indicado.'] },
    { id: 'ev-fcc07', b: 'FCC', tipo: 'ME', s: 'test', d: 3, k: 'ev-c9', pg: 'ic-cx', q: 'Para testar a existência de contas a receber registradas, evitando a superavaliação do ativo, o auditor deve',
      alt: ['partir das notas de venda e verificar se foram registradas.', 'verificar se a política de crédito está escrita.', 'selecionar saldos registrados e confirmá-los com os devedores.', 'observar o atendimento aos clientes.', 'recalcular a soma das contas a receber.'], gab: 2, com: 'O teste parte do que está <b>registrado</b> e busca prova fora do registro: o devedor <b>confirma</b> a dívida.', ex: ['Esse caminho testa a integridade.', 'Isso trata do desenho de um controle.', '', 'Mostra um processo, e não a existência do saldo.', 'A soma certa não prova que os devedores existem.'] },
    { id: 'ev-fcc08', b: 'FCC', tipo: 'ME', s: 'pap', d: 3, k: 'ev-c11', pg: '-rcxx', q: 'Sobre a documentação de auditoria, de acordo com a NBC TA 230, é correto afirmar que',
      alt: ['registra os procedimentos executados, a evidência relevante obtida e as conclusões alcançadas.', 'pode ser apagada após a montagem do arquivo final, a critério do auditor.', 'equivale aos registros contábeis da entidade.', 'só pode ser mantida em papel.', 'deve ser clara apenas para quem participou do trabalho.'], gab: 0, com: 'A documentação reúne <b>o que foi feito, o que foi achado e o que se concluiu</b>. É também chamada de “papéis de trabalho”.', ex: ['', 'Não se apaga antes do fim da guarda.', 'Os registros são da entidade; a documentação é do auditor.', 'Pode ser física ou eletrônica.', 'Deve ser clara para um auditor experiente de fora.'] }
  ]
});
