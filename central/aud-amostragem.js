/* Central de Estudos — Auditoria › Amostragem. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'aud-amostragem', revisado: '2026-12-26',
  fontes: 'NBC TA 530, do CFC, em resumo nosso, conferida nos trechos transcritos em material de estudo; exemplos e contas próprios',
  resumo: [
    { t: '🍲 Provar a sopa', ini: 'para saber se a sopa está salgada, basta uma colher. Mas a panela precisa estar bem mexida.', h: `
      <p><b>Amostragem</b> = testar <b>menos de 100%</b> dos itens para concluir sobre <b>todos</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Termo</th><th>O que é</th></tr></thead><tbody>
      <tr><td><b>População</b></td><td>O <b>conjunto completo</b> de dados</td></tr>
      <tr><td><b>Unidade de amostragem</b></td><td>Cada <b>item</b> da população</td></tr>
      <tr><td><b>Estratificação</b></td><td>Dividir em grupos <b>parecidos entre si</b></td></tr>
      <tr><td><b>Anomalia</b></td><td>Desvio que <b>não representa</b> a população</td></tr></tbody></table></div>
      <p><b>Estratificar</b> por valor ajuda a olhar mais para os itens <b>maiores</b>.</p>` },
    { t: '🎲 Estatística ou não', ini: 'na estatística, o sorteio e a conta de probabilidade mandam. Na outra, vale a experiência do auditor.', h: `
      <p><b>Estatística</b> exige <b>as duas coisas</b>:</p>
      <ol><li>seleção <b>aleatória</b>;</li><li>teoria das <b>probabilidades</b> para avaliar os resultados e medir o risco.</li></ol>
      <p>Faltou uma? É <b>não estatística</b>.</p>
      <ul><li>As duas são <b>aceitas</b> e podem dar evidência suficiente.</li><li>A escolha depende do <b>julgamento</b> do auditor.</li><li>O <b>tamanho</b> da amostra não diferencia uma da outra.</li></ul>` },
    { t: '🎯 Como escolher os itens', ini: 'há cinco jeitos de pegar os itens. O que muda é como cada um é escolhido.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Método</th><th>Como funciona</th></tr></thead><tbody>
      <tr><td><b>Aleatória</b></td><td>Sorteio com <b>números aleatórios</b></td></tr>
      <tr><td><b>Sistemática</b></td><td><b>Intervalo fixo</b>: população ÷ amostra</td></tr>
      <tr><td><b>Unidade monetária</b></td><td>Cada <b>real</b> é uma unidade: favorece valores altos</td></tr>
      <tr><td><b>Ao acaso</b></td><td><b>Sem técnica</b>, mas sem tendência</td></tr>
      <tr><td><b>Bloco</b></td><td>Itens <b>seguidos</b>; raramente é adequada</td></tr></tbody></table></div>
      <p><b>Exemplo:</b> 1.000 notas e amostra de 50. Intervalo: 1.000 ÷ 50 = <b>20</b>. Começou na 7ª? As próximas são a 27ª e a 47ª.</p>
      <p><b>Cuidado:</b> ao acaso <b>não é</b> aleatória.</p>` },
    { t: '⚠️ Risco de amostragem', ini: 'a colher pode enganar. Talvez a parte provada seja diferente do resto da panela.', h: `
      <p><b>Risco de amostragem:</b> concluir pela amostra algo <b>diferente</b> do que mostraria a população inteira.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Engano</th><th>Prejudica</th></tr></thead><tbody>
      <tr><td>Achar que está <b>tudo bem</b>, mas não está</td><td><b>Eficácia</b>: opinião errada</td></tr>
      <tr><td>Achar que há <b>problema</b>, mas não há</td><td><b>Eficiência</b>: trabalho a mais</td></tr></tbody></table></div>
      <p><b>Risco não resultante da amostragem:</b> o erro vem de <b>outra causa</b>. Ex.: usar procedimento errado ou interpretar mal a evidência.</p>` },
    { t: '📏 Tamanho e resultado', ini: 'quem quer mais certeza prova mais colheres. Depois, o erro achado na amostra é levado para o todo.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Se aumentar…</th><th>A amostra…</th></tr></thead><tbody>
      <tr><td>Risco <b>aceito</b> pelo auditor</td><td><b>Diminui</b></td></tr>
      <tr><td>Distorção ou taxa <b>tolerável</b></td><td><b>Diminui</b></td></tr>
      <tr><td>Distorção ou taxa <b>esperada</b></td><td><b>Aumenta</b></td></tr>
      <tr><td><b>Segurança</b> desejada</td><td><b>Aumenta</b></td></tr>
      <tr><td>Tamanho de uma população já <b>grande</b></td><td>Quase <b>não muda</b></td></tr></tbody></table></div>
      <ul><li><b>Teste de detalhes:</b> <b>projete</b> a distorção para a população.</li><li><b>Teste de controles:</b> não precisa projetar. A taxa da amostra <b>já é</b> a projetada.</li></ul>
      <p><b>Sem como testar o item?</b> Ex.: documento perdido. Conta como <b>desvio</b> ou <b>distorção</b>.</p>` }
  ],
  bizus: ['Amostra fala pela população.', 'Estatística: sorteio e probabilidade, juntos.', 'Sistemática tem intervalo; bloco vem em fila.', 'Eficácia é opinião; eficiência é trabalho.', 'Tolerável sobe, amostra desce.'],
  jogos: [
    { id: 'as-j1', tipo: 'liga', t: 'O que é?', op: ['População', 'Unidade de amostragem', 'Anomalia'], itens: [
      { q: 'Todas as notas do ano', r: 0, e: 'É o conjunto completo.' }, { q: 'Uma nota do ano', r: 1, e: 'É um item do conjunto.' }, { q: 'Erro único, que não representa o resto', r: 2, e: 'É um ponto fora da curva.' }] },
    { id: 'as-j2', tipo: 'separa', t: 'Certo ou errado?', op: ['Certo', 'Errado'], itens: [
      { q: 'A amostragem estatística usa probabilidade', r: 0, e: 'E também seleção aleatória.' }, { q: 'A não estatística é proibida', r: 1, e: 'As duas são aceitas.' }] },
    { id: 'as-j3', tipo: 'liga', t: 'Qual método?', op: ['Sistemática', 'Bloco', 'Aleatória'], itens: [
      { q: 'Uma nota a cada 20', r: 0, e: 'Há intervalo fixo.' }, { q: 'Todas as notas de março, em sequência', r: 1, e: 'São itens seguidos.' }, { q: 'Notas sorteadas por computador', r: 2, e: 'Usa números aleatórios.' }] },
    { id: 'as-j4', tipo: 'liga', t: 'O engano prejudica o quê?', op: ['Eficácia', 'Eficiência'], itens: [
      { q: 'Não viu uma distorção que existia', r: 0, e: 'Pode levar à opinião errada.' }, { q: 'Viu distorção onde não havia', r: 1, e: 'Gera trabalho a mais.' }] },
    { id: 'as-j5', tipo: 'liga', t: 'A amostra aumenta ou diminui?', op: ['Aumenta', 'Diminui'], itens: [
      { q: 'O auditor quer mais segurança', r: 0, e: 'Mais certeza, mais itens.' }, { q: 'A distorção tolerável subiu', r: 1, e: 'Aceita mais erro, testa menos.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['con', 'Conceitos'], ['abo', 'Estatística ou não'], ['met', 'Métodos de seleção'], ['ris', 'Riscos'], ['tam', 'Tamanho e resultado']],
  tec: [],
  cards: [
    { id: 'as-c1', f: 'O que é amostragem?', v: 'Testar <b>menos de 100%</b> e concluir sobre todos' },
    { id: 'as-c2', f: 'O que é estratificar?', v: 'Dividir em grupos <b>parecidos entre si</b>' },
    { id: 'as-c3', f: 'O que a amostragem estatística exige?', v: '• Seleção <b>aleatória</b><br>• <b>Probabilidade</b>' },
    { id: 'as-c4', f: 'Seleção sistemática?', v: '<b>Intervalo fixo</b><br>População ÷ amostra' },
    { id: 'as-c5', f: 'Ao acaso × aleatória?', v: '• Ao acaso: <b>sem técnica</b><br>• Aleatória: <b>sorteio</b>' },
    { id: 'as-c6', f: 'Seleção em bloco?', v: 'Itens <b>seguidos</b>' },
    { id: 'as-c7', f: 'Qual engano prejudica a eficácia?', v: 'Achar que está <b>tudo bem</b>, mas não está' },
    { id: 'as-c8', f: 'Risco não resultante da amostragem?', v: 'Erro por <b>outra causa</b>, como procedimento errado' },
    { id: 'as-c9', f: 'O que faz a amostra diminuir?', v: 'Aumento do risco <b>aceito</b> ou do valor <b>tolerável</b>' },
    { id: 'as-c10', f: 'O que faz a amostra aumentar?', v: 'Aumento da distorção <b>esperada</b> ou da <b>segurança</b>' },
    { id: 'as-c11', f: 'Quando projetar o erro para a população?', v: 'No teste de <b>detalhes</b>' }
  ],
  questoes: [
    { id: 'as-ce01', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 2, k: 'as-c1', q: 'A amostragem em auditoria consiste em aplicar procedimentos em menos de 100% dos itens da população, para obter base razoável de conclusão sobre ela.', gab: 'C', com: 'O auditor testa <b>uma parte</b> e conclui sobre o todo.' },
    { id: 'as-ce02', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'as-c2', pg: 'i', q: 'A estratificação divide a população em grupos de unidades com características diferentes entre si.', gab: 'E', x: ['diferentes', 'semelhantes'], com: '<b>O correto seria:</b> cada grupo reúne itens <b>parecidos</b>, em geral pelo valor.' },
    { id: 'as-ce03', b: 'Cebraspe', tipo: 'CE', s: 'abo', d: 2, k: 'as-c3', pg: 'x', q: 'Para que a amostragem seja estatística, basta a seleção aleatória dos itens.', gab: 'E', x: ['basta a seleção aleatória dos itens', 'são necessários a seleção aleatória dos itens e o uso da teoria das probabilidades'], com: '<b>O correto seria:</b> as <b>duas</b> características são exigidas. Sem uma delas, a abordagem é não estatística.' },
    { id: 'as-ce04', b: 'Cebraspe', tipo: 'CE', s: 'abo', d: 3, k: 'as-c3', q: 'O tamanho da amostra não é critério válido para distinguir a amostragem estatística da não estatística.', gab: 'C', com: 'O que distingue é a <b>seleção aleatória</b> somada ao uso de <b>probabilidades</b>.' },
    { id: 'as-ce05', b: 'Cebraspe', tipo: 'CE', s: 'met', d: 2, k: 'as-c4', q: 'Na seleção sistemática, o intervalo de amostragem é obtido pela divisão da quantidade de unidades da população pelo tamanho da amostra.', gab: 'C', com: 'Com 1.000 itens e amostra de 50, o intervalo é <b>20</b>.' },
    { id: 'as-ce06', b: 'Cebraspe', tipo: 'CE', s: 'met', d: 3, k: 'as-c5', pg: 'c', q: 'A seleção aleatória é aquela em que o auditor escolhe os itens sem seguir técnica estruturada, evitando tendências.', gab: 'E', x: ['aleatória', 'ao acaso'], com: '<b>O correto seria:</b> a <b>aleatória</b> usa geradores ou tabelas de números aleatórios.' },
    { id: 'as-ce07', b: 'Cebraspe', tipo: 'CE', s: 'ris', d: 3, k: 'as-c7', pg: 'c', q: 'Concluir, por amostra, que os controles são mais eficazes do que realmente são afeta sobretudo a eficiência da auditoria.', gab: 'E', x: ['eficiência', 'eficácia'], com: '<b>O correto seria:</b> o auditor confia demais e pode dar uma <b>opinião errada</b>. A eficiência é afetada quando há trabalho a mais.' },
    { id: 'as-ce08', b: 'Cebraspe', tipo: 'CE', s: 'tam', d: 2, k: 'as-c9', q: 'Quanto menor o risco de amostragem que o auditor está disposto a aceitar, maior deve ser o tamanho da amostra.', gab: 'C', com: 'A relação é <b>inversa</b>: menos risco exige mais itens.' },
    { id: 'as-ce09', b: 'Cebraspe', tipo: 'CE', s: 'tam', d: 3, k: 'as-c11', q: 'Nos testes de detalhes, o auditor deve projetar para a população as distorções encontradas na amostra.', gab: 'C', com: 'Nos testes de <b>controles</b>, a projeção explícita não é necessária.' },
    { id: 'as-fgv01', b: 'FGV', tipo: 'ME', s: 'met', d: 2, k: 'as-c4', pg: 'kk-kk', q: 'Uma auditora vai examinar 300 de 12.000 faturas numeradas, por seleção sistemática. O ponto de partida sorteado foi a fatura 12. A quarta fatura da amostra será a de número:',
      alt: ['48;', '120;', '132;', '160;', '172.'], gab: 2, com: 'Intervalo: 12.000 ÷ 300 = 40. As faturas são 12, 52, 92 e <b>132</b>.', ex: ['Multiplicou o ponto de partida por 4.', 'Esqueceu de somar o ponto de partida.', '', 'Multiplicou o intervalo por 4, sem o ponto de partida.', 'É a quinta fatura.'] },
    { id: 'as-fgv02', b: 'FGV', tipo: 'ME', s: 'met', d: 3, k: 'as-c4', pg: 'c-ccc', q: 'Um auditor quer que contas com saldo maior tenham mais chance de entrar na amostra. Uma conta de R$ 9.000,00 deve ter três vezes a chance de uma de R$ 3.000,00. O método adequado é a:',
      alt: ['seleção em bloco;', 'amostragem de unidade monetária;', 'seleção ao acaso;', 'seleção sistemática por número de conta;', 'seleção aleatória simples das contas.'], gab: 1, com: 'Cada <b>real</b> é tratado como uma unidade de amostragem.', ex: ['Pega itens seguidos, sem olhar o valor.', '', 'Não usa técnica estruturada.', 'Dá a mesma chance a cada conta.', 'Dá a mesma chance a cada conta.'] },
    { id: 'as-fgv03', b: 'FGV', tipo: 'ME', s: 'ris', d: 3, k: 'as-c8', pg: 'cccc-', q: 'Um auditor testou todos os 80 contratos de uma empresa. Mesmo assim, não percebeu uma distorção, porque interpretou mal uma cláusula. O problema decorre do risco:',
      alt: ['de amostragem, pois a amostra foi pequena;', 'de amostragem, pois a população era pequena;', 'inerente, pois a empresa errou o contrato;', 'de controle, pois faltou aprovação do contrato;', 'não resultante da amostragem.'], gab: 4, com: 'Ele examinou <b>tudo</b>. A falha veio da interpretação.', ex: ['Não houve amostra: tudo foi testado.', 'O tamanho da população não explica a falha.', 'A falha descrita é do auditor.', 'O caso não trata dos controles.', ''] },
    { id: 'as-fgv04', b: 'FGV', tipo: 'ME', s: 'ris', d: 2, k: 'as-c7', pg: 'xx-xi', q: 'A amostra indicou distorção relevante nos estoques. Após novos testes, viu-se que ela não existia. A consequência típica desse engano é:',
      alt: ['opinião inadequada, com perda de eficácia;', 'redução da materialidade a zero;', 'trabalho adicional, com perda de eficiência;', 'anulação da auditoria;', 'fim do risco de amostragem.'], gab: 2, com: 'Alarme falso custa <b>tempo</b>, mas não leva à opinião errada.', ex: ['Isso ocorre quando a distorção existe e não é vista.', 'A materialidade não é zerada.', '', 'Não há essa consequência.', 'O risco continua a existir.'] },
    { id: 'as-fgv05', b: 'FGV', tipo: 'ME', s: 'tam', d: 3, k: 'as-c10', pg: '-iiii', q: 'Para um teste de detalhes, um auditor passou a esperar distorções bem maiores nas contas a receber. Os outros fatores não mudaram. O tamanho da amostra deve:',
      alt: ['aumentar, pois a distorção esperada tem relação direta com ele;', 'diminuir, pois a distorção tolerável aumentou;', 'ficar igual, pois só a população importa;', 'ficar igual, pois a segurança não mudou;', 'diminuir, pois há mais distorção a encontrar.'], gab: 0, com: 'A distorção <b>esperada</b> tem relação <b>direta</b> com a amostra.', ex: ['', 'A tolerável não mudou.', 'Em populações grandes, o tamanho delas quase não influi.', 'A distorção esperada também influencia.', 'A relação é direta.'] },
    { id: 'as-fgv06', b: 'FGV', tipo: 'ME', s: 'tam', d: 3, k: 'as-c11', pg: 'kkk-k', q: 'Em um teste de detalhes, uma amostra de R$ 100.000,00 revelou distorções de R$ 4.000,00, sem anomalias. A população soma R$ 2.500.000,00. Pela projeção proporcional ao valor, a distorção projetada é de:',
      alt: ['R$ 4.000,00;', 'R$ 10.000,00;', 'R$ 96.000,00;', 'R$ 100.000,00;', 'R$ 250.000,00.'], gab: 3, com: '4.000 ÷ 100.000 = 4%. 4% de 2.500.000 = <b>100.000</b>.', ex: ['É a distorção da amostra.', 'Usou 0,4%.', 'Aplicou a taxa só à parte não testada.', '', 'Usou 10%.'] },
    { id: 'as-fgv07', b: 'FGV', tipo: 'ME', s: 'tam', d: 2, k: 'as-c11', pg: 'xxx-r', q: 'No teste de um controle, o auditor selecionou um pagamento, mas a empresa perdeu toda a documentação. Não há procedimento alternativo adequado. O item deve ser:',
      alt: ['retirado da amostra, sem registro;', 'considerado correto, por falta de prova contrária;', 'tratado como anomalia, sem outra análise;', 'tratado como desvio do controle;', 'aceito, se a administração pedir desculpas.'], gab: 3, com: 'Sem como testar, presume-se que o controle <b>falhou</b>.', ex: ['O item não pode simplesmente sumir.', 'A falta de evidência não prova o acerto.', 'A anomalia exige alto grau de certeza.', '', 'O pedido não é evidência.'] },
    { id: 'as-fcc01', b: 'FCC', tipo: 'ME', s: 'con', d: 1, k: 'as-c1', pg: 'c-ccc', q: 'O conjunto completo de dados sobre o qual a amostra é selecionada e sobre o qual o auditor deseja concluir denomina-se',
      alt: ['estrato.', 'população.', 'anomalia.', 'intervalo de amostragem.', 'unidade de amostragem.'], gab: 1, com: 'A amostra é só uma <b>parte</b> dele.', ex: ['É um dos grupos em que se divide o conjunto.', '', 'É um desvio não representativo.', 'É a distância entre os itens na seleção sistemática.', 'É cada item do conjunto.'] },
    { id: 'as-fcc02', b: 'FCC', tipo: 'ME', s: 'abo', d: 2, k: 'as-c3', pg: 'xxxx-', q: 'Quanto às abordagens estatística e não estatística, é correto afirmar que',
      alt: ['só a estatística é permitida.', 'a estatística dispensa a avaliação dos resultados.', 'só a não estatística é permitida.', 'a não estatística dispensa uma amostra representativa.', 'as duas podem fornecer evidência suficiente, se bem utilizadas.'], gab: 4, com: 'A escolha é questão de <b>julgamento</b> do auditor.', ex: ['As duas são permitidas.', 'A avaliação é obrigatória.', 'As duas são permitidas.', 'A representatividade importa nas duas.', ''] },
    { id: 'as-fcc03', b: 'FCC', tipo: 'ME', s: 'met', d: 2, k: 'as-c6', pg: 'cc-cc', q: 'O exame das notas fiscais de número 500 a 560, todas em sequência, é exemplo de seleção',
      alt: ['sistemática.', 'aleatória.', 'em bloco.', 'por unidade monetária.', 'ao acaso.'], gab: 2, com: 'Itens próximos costumam ser <b>parecidos</b>. Por isso, a amostra pode não representar a população.', ex: ['Haveria um intervalo fixo entre os itens.', 'Haveria sorteio.', '', 'A chance dependeria do valor.', 'Os itens não seriam uma sequência.'] },
    { id: 'as-fcc04', b: 'FCC', tipo: 'ME', s: 'met', d: 2, k: 'as-c5', pg: '-cccc', q: 'A seleção feita por meio de geradores de números aleatórios corresponde ao método',
      alt: ['aleatório.', 'ao acaso.', 'por julgamento da administração.', 'em bloco.', 'de circularização.'], gab: 0, com: 'Cada unidade tem uma <b>probabilidade conhecida</b> de ser escolhida.', ex: ['', 'Não segue técnica estruturada.', 'A escolha cabe ao auditor.', 'Escolhe itens em sequência.', 'É outro nome da confirmação externa.'] },
    { id: 'as-fcc05', b: 'FCC', tipo: 'ME', s: 'ris', d: 2, k: 'as-c8', pg: 'ccc-c', q: 'O risco de o auditor chegar a uma conclusão errada por usar um procedimento inadequado é o risco',
      alt: ['de amostragem.', 'inerente.', 'de controle.', 'não resultante da amostragem.', 'de continuidade.'], gab: 3, com: 'Ele existe <b>mesmo</b> quando toda a população é examinada.', ex: ['Ele decorre de examinar só uma parte.', 'É o que existe antes de considerar os controles.', 'É o de o controle interno falhar.', '', 'Não é categoria ligada ao caso.'] },
    { id: 'as-fcc06', b: 'FCC', tipo: 'ME', s: 'tam', d: 2, k: 'as-c9', pg: 'i-xxi', q: 'Mantidos os demais fatores, o tamanho da amostra para testes de controles diminui quando há aumento',
      alt: ['da taxa esperada de desvio.', 'da taxa tolerável de desvio.', 'da quantidade de itens de uma população já grande.', 'da confiança que o auditor pretende depositar nos controles.', 'do nível de segurança desejado.'], gab: 1, com: 'Quanto mais o auditor <b>tolera</b>, menos precisa testar.', ex: ['A amostra aumenta.', '', 'O efeito é muito pequeno.', 'A amostra aumenta.', 'A amostra aumenta.'] },
    { id: 'as-fcc07', b: 'FCC', tipo: 'ME', s: 'tam', d: 3, k: 'as-c9', pg: 'kk-kk', q: 'Uma fórmula usual para o tamanho da amostra é o fator de confiança dividido pela taxa tolerável de desvio. Se o fator é 3,0 e a taxa tolerável é de 5%, a amostra deve ter',
      alt: ['15 itens.', '20 itens.', '60 itens.', '100 itens.', '600 itens.'], gab: 2, com: '3 ÷ 0,05 = <b>60</b>.', ex: ['Multiplicou 3 por 5.', 'Calculou 1 ÷ 0,05.', '', 'Usou a taxa de 3%.', 'Usou a taxa de 0,5%.'] },
    { id: 'as-fcc08', b: 'FCC', tipo: 'ME', s: 'con', d: 3, k: 'as-c2', pg: 'xxxx-', q: 'Em uma carteira de clientes, 40 contas somam 80% do valor, e 2.000 contas somam 20%. O auditor separou os dois grupos e concentrou os testes no primeiro. Ele utilizou',
      alt: ['a projeção de distorções.', 'a representação formal.', 'a seleção em bloco.', 'o item de substituição.', 'a estratificação.'], gab: 4, com: 'Os grupos têm itens <b>parecidos</b> no valor. Isso torna o exame mais eficiente.', ex: ['Ela vem depois dos testes.', 'É declaração escrita da administração.', 'Pegaria itens seguidos.', 'É usado quando o procedimento não se aplica ao item escolhido.', ''] }
  ]
});
