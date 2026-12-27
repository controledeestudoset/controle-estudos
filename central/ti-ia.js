/* Central de Estudos — Tecnologia da Informação › Inteligência artificial e aprendizado de máquina. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'ti-ia', revisado: '2026-12-27',
  fontes: 'Conceitos de inteligência artificial, aprendizado de máquina e avaliação de modelos em resumo nosso, conferidos em material de estudo; situações e contas próprias',
  resumo: [
    { t: '🤖 IA, aprendizado e redes', ini: 'inteligência artificial é fazer a máquina realizar tarefas que pediriam inteligência humana, como reconhecer um rosto.', h: `
      <p><b>Um dentro do outro:</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Área</th><th>Ideia</th></tr></thead><tbody>
      <tr><td><b>Inteligência artificial</b></td><td>A área <b>toda</b></td></tr>
      <tr><td><b>Aprendizado de máquina</b></td><td>Aprende com <b>dados</b>, sem regra escrita caso a caso</td></tr>
      <tr><td><b>Aprendizado profundo</b></td><td>Usa <b>redes neurais</b> com muitas camadas</td></tr></tbody></table></div>
      <p><b>Rede neural:</b> neurônios artificiais ligados em camadas: entrada, ocultas e saída.</p>
      <p><b>Atenção:</b> todo aprendizado de máquina é IA, mas <b>nem toda IA</b> é aprendizado de máquina. Um sistema só com regras escritas por pessoas também pode ser IA.</p>` },
    { t: '🎓 Formas de aprender', ini: 'a máquina pode aprender com exemplos resolvidos, sozinha ou por tentativa e erro.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tipo</th><th>Aprende com</th><th>Exemplo</th></tr></thead><tbody>
      <tr><td><b>Supervisionado</b></td><td>Dados <b>com</b> resposta</td><td>Fotos já marcadas</td></tr>
      <tr><td><b>Não supervisionado</b></td><td>Dados <b>sem</b> resposta</td><td>Formar grupos</td></tr>
      <tr><td><b>Semissuper&shy;visionado</b></td><td><b>Poucos</b> com resposta e muitos sem</td><td>Exames, só alguns com laudo</td></tr>
      <tr><td><b>Por reforço</b></td><td><b>Recompensa</b> e punição</td><td>Robô que aprende a andar</td></tr></tbody></table></div>
      <p><b>Rótulo:</b> é a resposta certa que acompanha o exemplo.</p>` },
    { t: '⚖️ Treino, teste e ajuste', ini: 'o modelo estuda com uma parte dos dados e faz a prova com outra. Assim se vê se ele aprendeu ou só decorou.', h: `
      <p><b>Treino:</b> dados usados para <b>aprender</b>. <b>Teste:</b> dados <b>novos</b>, usados para avaliar.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Problema</th><th>No treino</th><th>No teste</th><th>Causa comum</th></tr></thead><tbody>
      <tr><td><b>Overfitting</b> (sobreajuste)</td><td>Vai <b>bem</b></td><td>Vai <b>mal</b></td><td>Decorou</td></tr>
      <tr><td><b>Underfitting</b> (subajuste)</td><td>Vai <b>mal</b></td><td>Vai <b>mal</b></td><td>Simples demais</td></tr></tbody></table></div>
      <ul><li><b>Overfitting:</b> variância <b>alta</b>.</li><li><b>Underfitting:</b> viés <b>alto</b>.</li></ul>
      <p><b>Validação cruzada:</b> divide os dados em partes e <b>reveza</b> qual delas serve de teste.</p>` },
    { t: '📐 Medir o acerto', ini: 'o modelo diz “é fraude” ou “não é fraude”. Contando acertos e erros, chegamos às medidas.', h: `
      <p><b>Positivo</b> é o que se procura, como a fraude.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Era positivo</th><th>Era negativo</th></tr></thead><tbody>
      <tr><td><b>Disse positivo</b></td><td><b>VP</b>: acertou</td><td><b>FP</b>: alarme falso</td></tr>
      <tr><td><b>Disse negativo</b></td><td><b>FN</b>: deixou passar</td><td><b>VN</b>: acertou</td></tr></tbody></table></div>
      <ul><li><b>Acurácia:</b> (VP + VN) ÷ total.</li><li><b>Precisão:</b> VP ÷ (VP + FP). Dos que <b>apontou</b>, quantos eram?</li><li><b>Recall</b> (revocação ou sensibilidade): VP ÷ (VP + FN). Dos que <b>existiam</b>, quantos achou?</li><li><b>F1:</b> junta precisão e recall em um só número.</li></ul>
      <p><b>Cuidado:</b> se quase tudo é negativo, a <b>acurácia engana</b>.</p>` },
    { t: '✨ IA generativa', ini: 'é a IA que cria: escreve texto, faz imagem ou som a partir de um pedido.', h: `
      <ul><li><b>Prompt:</b> o <b>pedido</b> feito à ferramenta.</li><li><b>LLM:</b> <b>grande modelo de linguagem</b>, treinado com muito texto. Ele prevê a continuação mais provável.</li></ul>
      <p><b>Riscos:</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Risco</th><th>O que é</th></tr></thead><tbody>
      <tr><td><b>Alucinação</b></td><td>Resposta <b>falsa</b>, mas convincente</td></tr>
      <tr><td><b>Viés</b></td><td>Repete <b>distorções</b> dos dados</td></tr>
      <tr><td><b>Desatualização</b></td><td>Não conhece fatos <b>recentes</b></td></tr>
      <tr><td><b>Vazamento</b></td><td>Dado <b>sigiloso</b> posto no pedido</td></tr></tbody></table></div>
      <p><b>Por isso:</b> a <b>conferência humana</b> continua necessária.</p>` }
  ],
  bizus: ['IA é o todo; aprendizado é uma parte.', 'Reforço: prêmio e castigo.', 'Overfitting decora; underfitting nem aprende.', 'Precisão olha o que apontou; recall, o que existia.', 'Convincente não é o mesmo que verdadeiro.'],
  jogos: [
    { id: 'wa-j1', tipo: 'liga', t: 'É aprendizado de máquina?', op: ['É', 'Não é'], itens: [
      { q: 'Filtro que aprende com e-mails já marcados', r: 0, e: 'Aprende com dados.' }, { q: 'Regra fixa escrita por um especialista', r: 1, e: 'Não houve aprendizado com dados.' }] },
    { id: 'wa-j2', tipo: 'liga', t: 'Como a máquina aprende?', op: ['Supervisionado', 'Não supervisionado', 'Por reforço'], itens: [
      { q: 'Jogo em que ganha ou perde pontos', r: 2, e: 'Há recompensa e punição.' }, { q: 'Imóveis com o preço informado', r: 0, e: 'Há resposta nos exemplos.' }, { q: 'Clientes sem nenhuma marcação', r: 1, e: 'Não há resposta.' }] },
    { id: 'wa-j3', tipo: 'liga', t: 'Qual é o problema?', op: ['Overfitting', 'Underfitting'], itens: [
      { q: 'Acerta 99% no treino e 60% no teste', r: 0, e: 'Decorou o treino.' }, { q: 'Acerta 55% no treino e 54% no teste', r: 1, e: 'Não aprendeu nem o treino.' }] },
    { id: 'wa-j4', tipo: 'liga', t: 'Que erro ou acerto foi?', op: ['VP', 'FP', 'FN'], itens: [
      { q: 'Era fraude, e o modelo não viu', r: 2, e: 'Disse negativo e errou.' }, { q: 'Não era fraude, e o modelo acusou', r: 1, e: 'Foi alarme falso.' }, { q: 'Era fraude, e o modelo acusou', r: 0, e: 'Acertou o positivo.' }] },
    { id: 'wa-j5', tipo: 'liga', t: 'Qual é o risco?', op: ['Alucinação', 'Vazamento'], itens: [
      { q: 'A ferramenta inventou uma lei', r: 0, e: 'É resposta falsa e convincente.' }, { q: 'O servidor colou dados sigilosos no pedido', r: 1, e: 'O sigilo ficou exposto.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['con', 'IA, aprendizado e redes'], ['apr', 'Formas de aprender'], ['aju', 'Treino, teste e ajuste'], ['med', 'Medir o acerto'], ['gen', 'IA generativa']],
  tec: [],
  cards: [
    { id: 'wa-c1', f: 'IA × aprendizado de máquina?', v: 'O aprendizado é <b>parte</b> da IA' },
    { id: 'wa-c2', f: 'O que é aprendizado profundo?', v: 'Redes neurais com <b>muitas camadas</b>' },
    { id: 'wa-c3', f: 'O que é aprendizado supervisionado?', v: 'Aprende com exemplos <b>com resposta</b>' },
    { id: 'wa-c4', f: 'O que é aprendizado por reforço?', v: 'Aprende por <b>recompensa</b> e punição' },
    { id: 'wa-c5', f: 'O que é semissupervisionado?', v: '<b>Poucos</b> dados com resposta e muitos sem' },
    { id: 'wa-c6', f: 'Overfitting × underfitting?', v: '• Over: bem no treino, mal no teste<br>• Under: mal nos <b>dois</b>' },
    { id: 'wa-c7', f: 'Viés e variância altos?', v: '• Viés alto: <b>under</b>fitting<br>• Variância alta: <b>over</b>fitting' },
    { id: 'wa-c8', f: 'Para que serve o teste?', v: 'Avaliar o modelo com dados <b>novos</b>' },
    { id: 'wa-c9', f: 'O que é validação cruzada?', v: 'As partes dos dados se <b>revezam</b> como teste' },
    { id: 'wa-c10', f: 'Como se calcula a acurácia?', v: '(VP + VN) ÷ <b>total</b>' },
    { id: 'wa-c11', f: 'Como se calcula a precisão?', v: 'VP ÷ (VP + <b>FP</b>)' },
    { id: 'wa-c12', f: 'Como se calcula o recall?', v: 'VP ÷ (VP + <b>FN</b>)' },
    { id: 'wa-c13', f: 'Quando a acurácia engana?', v: 'Quando as classes são <b>desbalanceadas</b>' },
    { id: 'wa-c14', f: 'O que é falso negativo?', v: 'Era positivo, e o modelo <b>deixou passar</b>' },
    { id: 'wa-c15', f: 'O que é alucinação da IA?', v: 'Resposta <b>falsa</b>, mas convincente' },
    { id: 'wa-c16', f: 'O que é prompt?', v: 'O <b>pedido</b> feito à IA' },
    { id: 'wa-c17', f: 'O que é LLM?', v: 'Grande <b>modelo de linguagem</b>' },
    { id: 'wa-c18', f: 'De onde vem o viés da IA?', v: 'Muitas vezes, dos <b>dados</b> de treino' }
  ],
  questoes: [
    { id: 'wa-ce01', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 2, k: 'wa-c1', q: 'O aprendizado de máquina é uma parte da inteligência artificial.', gab: 'C', com: 'Há IA <b>sem aprendizado</b>, como o sistema feito só de regras escritas.' },
    { id: 'wa-ce02', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'wa-c2', pg: 'c', q: 'O aprendizado profundo se caracteriza pelo uso de regras escritas por especialistas.', gab: 'E', x: ['regras escritas por especialistas', 'redes neurais com muitas camadas'], com: '<b>O correto seria:</b> regras escritas uma a uma são de sistemas que <b>não aprendem</b> com dados.' },
    { id: 'wa-ce03', b: 'Cebraspe', tipo: 'CE', s: 'apr', d: 2, k: 'wa-c4', q: 'No aprendizado por reforço, o sistema ajusta suas ações de acordo com recompensas e punições.', gab: 'C', com: 'Ele aprende por <b>tentativa e erro</b>.' },
    { id: 'wa-ce04', b: 'Cebraspe', tipo: 'CE', s: 'aju', d: 3, k: 'wa-c6', pg: 'i', q: 'O modelo com overfitting tem desempenho ruim no treino e bom com dados novos.', gab: 'E', x: ['ruim no treino e bom com dados novos', 'bom no treino e ruim com dados novos'], com: '<b>O correto seria:</b> ele <b>decorou</b> os exemplos do treino.' },
    { id: 'wa-ce05', b: 'Cebraspe', tipo: 'CE', s: 'aju', d: 3, k: 'wa-c7', q: 'O subajuste (underfitting) está associado a modelos simples demais, com viés alto.', gab: 'C', com: 'O modelo não capta nem o padrão do <b>treino</b>.' },
    { id: 'wa-ce06', b: 'Cebraspe', tipo: 'CE', s: 'med', d: 3, k: 'wa-c12', pg: 't', q: 'A medida que mostra quantos dos casos positivos existentes foram encontrados é a precisão.', gab: 'E', x: ['a precisão', 'o recall'], com: '<b>O correto seria:</b> a precisão olha os casos que o modelo <b>apontou</b> como positivos.' },
    { id: 'wa-ce07', b: 'Cebraspe', tipo: 'CE', s: 'med', d: 3, k: 'wa-c13', q: 'Quando quase todos os casos são de uma só classe, a acurácia alta pode esconder um modelo ruim.', gab: 'C', com: 'Basta o modelo responder sempre a classe <b>mais comum</b>.' },
    { id: 'wa-ce08', b: 'Cebraspe', tipo: 'CE', s: 'gen', d: 2, k: 'wa-c15', pg: 'x', q: 'As respostas de uma ferramenta de IA generativa dispensam conferência humana.', gab: 'E', x: ['dispensam', 'exigem'], com: '<b>O correto seria:</b> a ferramenta pode dar resposta <b>falsa e convincente</b>.' },
    { id: 'wa-ce09', b: 'Cebraspe', tipo: 'CE', s: 'gen', d: 3, k: 'wa-c18', q: 'A IA pode repetir preconceitos presentes nos dados usados em seu treinamento.', gab: 'C', com: 'É o <b>viés</b> herdado dos dados.' },
    { id: 'wa-fgv01', b: 'FGV', tipo: 'ME', s: 'med', d: 3, k: 'wa-c11', pg: 'kk-kk', q: 'Um modelo apontou 50 notas fiscais como fraudulentas. Dessas, 40 eram mesmo fraude. Outras 60 fraudes não foram apontadas. A precisão do modelo é de:',
      alt: ['40%;', '50%;', '80%;', '83%;', '100%.'], gab: 2, com: 'VP ÷ (VP + FP) = 40 ÷ 50 = <b>80%</b>.', ex: ['É o recall: 40 ÷ 100.', 'Usou o número de notas apontadas como percentual.', '', 'Dividiu 50 por 60.', 'Ignorou os 10 alarmes falsos.'] },
    { id: 'wa-fgv02', b: 'FGV', tipo: 'ME', s: 'med', d: 3, k: 'wa-c12', pg: 'k-kkk', q: 'Em uma base, havia 200 fraudes. O modelo achou 50 delas e ainda acusou 30 casos que não eram fraude. O recall do modelo é de:',
      alt: ['15%;', '25%;', '40%;', '60%;', '62,5%.'], gab: 1, com: 'VP ÷ (VP + FN) = 50 ÷ 200 = <b>25%</b>.', ex: ['Dividiu 30 por 200.', '', 'Dividiu 80 por 200, somando os alarmes falsos.', 'Dividiu 30 por 50.', 'Dividiu 50 por 80, que é a precisão.'] },
    { id: 'wa-fgv03', b: 'FGV', tipo: 'ME', s: 'med', d: 3, k: 'wa-c10', pg: 'kkk-k', q: 'Em 1.000 casos, um modelo teve 90 verdadeiros positivos, 850 verdadeiros negativos, 20 falsos positivos e 40 falsos negativos. A acurácia é de:',
      alt: ['9%;', '82%;', '85%;', '94%;', '96%.'], gab: 3, com: '(90 + 850) ÷ 1.000 = <b>94%</b>.', ex: ['Contou só os verdadeiros positivos.', 'Dividiu 90 por 110, que é a precisão.', 'Contou só os verdadeiros negativos.', '', 'Descontou só os falsos negativos.'] },
    { id: 'wa-fgv04', b: 'FGV', tipo: 'ME', s: 'aju', d: 3, k: 'wa-c6', pg: 'c-ccc', q: 'Um modelo acertou 98% dos casos usados no treino. Com casos novos, acertou só 58%. O problema mais provável é:',
      alt: ['o subajuste;', 'o sobreajuste;', 'a alucinação;', 'o excesso de dados novos;', 'a falta de rótulos.'], gab: 1, com: 'A <b>grande queda</b> mostra que ele não generalizou.', ex: ['O modelo iria mal também no treino.', '', 'O termo trata de respostas falsas da IA generativa.', 'Mais dados novos não causam essa queda.', 'Sem rótulos, não haveria como contar esses acertos.'] },
    { id: 'wa-fgv05', b: 'FGV', tipo: 'ME', s: 'apr', d: 3, k: 'wa-c5', pg: 'cccc-', q: 'Um hospital tem 10.000 exames de imagem, mas só 300 têm laudo. A equipe treina um modelo com os dois grupos de exames. O aprendizado é:',
      alt: ['supervisionado;', 'não supervisionado;', 'por reforço;', 'por regras;', 'semissupervisionado.'], gab: 4, com: 'Usa <b>poucos</b> dados rotulados e muitos sem rótulo.', ex: ['Ele usaria só exames com laudo.', 'Ele não usaria laudo algum.', 'Não há recompensa por ações.', 'As regras não foram escritas por pessoas.', ''] },
    { id: 'wa-fgv06', b: 'FGV', tipo: 'ME', s: 'gen', d: 3, k: 'wa-c15', pg: 'cc-cc', q: 'Um servidor pediu a uma ferramenta de IA generativa um parecer. O texto citou, com aparência de verdade, uma súmula que não existe. Esse fenômeno é chamado de:',
      alt: ['criptografia;', 'overfitting;', 'alucinação;', 'validação cruzada;', 'normalização.'], gab: 2, com: 'O texto parece <b>confiável</b>, mas é falso.', ex: ['É a proteção do conteúdo.', 'É o sobreajuste ao treino.', '', 'É um modo de testar modelos.', 'Não é esse o sentido do termo.'] },
    { id: 'wa-fgv07', b: 'FGV', tipo: 'ME', s: 'aju', d: 3, k: 'wa-c9', pg: '-cccc', q: 'Uma equipe dividiu os dados em cinco partes. Em cada rodada, quatro partes treinaram o modelo e uma serviu de teste, até que todas tivessem sido teste. A técnica é:',
      alt: ['a validação cruzada;', 'o aprendizado por reforço;', 'a regra de associação;', 'a engenharia de prompt;', 'a matriz de confusão.'], gab: 0, com: 'Assim, o resultado depende menos de <b>uma só divisão</b>.', ex: ['', 'Ele usa recompensas.', 'Ela busca itens que ocorrem juntos.', 'Ela trata do pedido feito à IA.', 'Ela organiza acertos e erros.'] },
    { id: 'wa-fcc01', b: 'FCC', tipo: 'ME', s: 'apr', d: 2, k: 'wa-c3', pg: 'ccc-c', q: 'O aprendizado que usa exemplos acompanhados da resposta correta é o',
      alt: ['por reforço.', 'aleatório.', 'não supervisionado.', 'supervisionado.', 'generativo.'], gab: 3, com: 'A resposta de cada exemplo é o <b>rótulo</b>.', ex: ['Ele usa recompensas.', 'Não é um tipo de aprendizado.', 'Ele não tem a resposta.', '', 'O termo indica criação de conteúdo.'] },
    { id: 'wa-fcc02', b: 'FCC', tipo: 'ME', s: 'med', d: 2, k: 'wa-c14', pg: 'c-ccc', q: 'O modelo classificou como regular uma nota que era fraudulenta. Se “fraude” é a classe positiva, ocorreu um',
      alt: ['verdadeiro positivo.', 'falso negativo.', 'falso positivo.', 'verdadeiro negativo.', 'empate.'], gab: 1, com: 'O modelo disse <b>negativo</b> e errou.', ex: ['O modelo teria acusado a fraude.', '', 'É acusar o que não era fraude.', 'A nota teria de ser regular.', 'Não é um resultado da matriz.'] },
    { id: 'wa-fcc03', b: 'FCC', tipo: 'ME', s: 'gen', d: 2, k: 'wa-c17', pg: 'cccc-', q: 'A sigla LLM, usada em IA generativa, indica',
      alt: ['licença de uso de software.', 'linguagem de consulta a bancos.', 'local de memória.', 'lista de listas.', 'grande modelo de linguagem.'], gab: 4, com: 'Ele prevê a continuação <b>mais provável</b> do texto.', ex: ['Não é o sentido da sigla.', 'É o caso do SQL.', 'Não é o sentido da sigla.', 'Não é o sentido da sigla.', ''] },
    { id: 'wa-fcc04', b: 'FCC', tipo: 'ME', s: 'gen', d: 1, k: 'wa-c16', pg: 'cc-cc', q: 'Em IA generativa, o prompt é',
      alt: ['a máquina que processa os dados.', 'o erro cometido pelo modelo.', 'o pedido feito à ferramenta.', 'a licença da ferramenta.', 'a base de dados do treino.'], gab: 2, com: 'Pedido claro costuma dar resposta <b>melhor</b>.', ex: ['Ela é o equipamento.', 'Ele tem outro nome.', '', 'Ela trata do uso legal.', 'Ela é a fonte do aprendizado.'] },
    { id: 'wa-fcc05', b: 'FCC', tipo: 'ME', s: 'aju', d: 2, k: 'wa-c8', pg: '-cccc', q: 'Para avaliar se o modelo funciona com casos que nunca viu, usam-se',
      alt: ['os dados de teste.', 'os dados apagados.', 'os dados de treino.', 'só os dados com erro.', 'só os dados do ano corrente.'], gab: 0, com: 'O modelo é medido por dados <b>novos</b>.', ex: ['', 'Eles não servem à avaliação.', 'Ele já os viu.', 'A avaliação usa casos variados.', 'O critério não é a data.'] },
    { id: 'wa-fcc06', b: 'FCC', tipo: 'ME', s: 'con', d: 2, k: 'wa-c2', pg: 'ccc-c', q: 'As redes neurais com muitas camadas são típicas do aprendizado',
      alt: ['por associação.', 'por regras fixas.', 'por agrupamento.', 'profundo.', 'por amostragem.'], gab: 3, com: 'As camadas <b>ocultas</b> ficam entre a entrada e a saída.', ex: ['Ela busca itens que ocorrem juntos.', 'Elas são escritas por pessoas.', 'Ele forma grupos por semelhança.', '', 'Ela é uma forma de escolher dados.'] },
    { id: 'wa-fcc07', b: 'FCC', tipo: 'ME', s: 'apr', d: 3, k: 'wa-c4', pg: 'c-ccc', q: 'Um programa aprende a jogar xadrez: ganha pontos quando vence e perde pontos quando é derrotado. Esse é o aprendizado',
      alt: ['supervisionado.', 'por reforço.', 'semissupervisionado.', 'não supervisionado.', 'por transcrição.'], gab: 1, com: 'Os pontos são a <b>recompensa</b> e a punição.', ex: ['Não há resposta pronta para cada jogada.', '', 'Não há mistura de dados com e sem rótulo.', 'Há um retorno sobre o resultado.', 'Não é um tipo de aprendizado.'] },
    { id: 'wa-fcc08', b: 'FCC', tipo: 'ME', s: 'med', d: 3, k: 'wa-c11', pg: 'cccc-', q: 'Entre os casos que o modelo apontou como positivos, a proporção dos que eram mesmo positivos é a',
      alt: ['variância.', 'acurácia.', 'sensibilidade.', 'especificidade.', 'precisão.'], gab: 4, com: 'Ela cai quando há muito <b>alarme falso</b>.', ex: ['Ela não é medida de acerto da classificação.', 'Ela usa todos os casos.', 'Ela olha os positivos que existiam.', 'Ela olha os negativos que existiam.', ''] }
  ]
});
