/* Nivelamento — Auditoria. Itens autorais de Certo/Errado. NBC TA, em resumo nosso; Lei 4.320 e demais conceitos consagrados.
   Para cada assunto do índice, 3 itens na ordem: [fácil, médio, difícil]. Cada item: [frase, 'C' ou 'E', explicação curta, fonte]. */
nivelAdd({
  id: 'aud', conferido: '2026-12-26',
  itens: {
    'aud-conceitos': [
      ['A auditoria independente aumenta a confiança dos usuários nas demonstrações contábeis.', 'C', 'O auditor dá uma opinião sobre elas.', 'NBC TA 200'],
      ['Elaborar as demonstrações contábeis é responsabilidade do auditor independente.', 'E', 'O correto seria: é da administração. O auditor expressa opinião.', 'NBC TA 200'],
      ['Asseguração razoável é uma garantia absoluta de que não há erro relevante.', 'E', 'O correto seria: é um nível alto, mas não absoluto, de segurança.', 'NBC TA 200']
    ],
    'aud-interna': [
      ['A auditoria interna assessora a própria organização.', 'C', 'Ela ajuda a melhorar processos, gestão e controles.', 'NBC TI 01'],
      ['O auditor interno pode ser empregado da entidade auditada.', 'C', 'O auditor independente é que não pode ter esse vínculo.', 'Conceito'],
      ['O auditor independente que usa o trabalho da auditoria interna divide com ela a responsabilidade pela opinião.', 'E', 'O correto seria: a responsabilidade continua só do auditor independente.', 'NBC TA 610']
    ],
    'aud-fraude': [
      ['O que diferencia fraude de erro é a intenção.', 'C', 'Fraude é intencional; erro não é.', 'NBC TA 240'],
      ['O principal responsável por prevenir e detectar fraudes na empresa é o auditor independente.', 'E', 'O correto seria: são a administração e os responsáveis pela governança.', 'NBC TA 240'],
      ['O risco de não detectar distorção causada por fraude é maior do que o de não detectar distorção causada por erro.', 'C', 'Quem frauda tenta esconder o que fez.', 'NBC TA 240']
    ],
    'aud-planejamento': [
      ['O planejamento termina antes de a auditoria começar e não pode mais mudar.', 'E', 'O correto seria: é contínuo. O auditor deve atualizá-lo sempre que necessário.', 'NBC TA 300, itens 10 e A2'],
      ['O risco de detecção depende dos procedimentos do auditor.', 'C', 'Os riscos inerente e de controle são da entidade.', 'NBC TA 200'],
      ['Quanto maior o risco de distorção relevante, menor deve ser o risco de detecção aceitável.', 'C', 'A relação é inversa: é preciso testar mais.', 'NBC TA 200']
    ],
    'aud-amostragem': [
      ['Na amostragem, o auditor testa parte dos itens para concluir sobre o conjunto.', 'C', 'O conjunto é a população.', 'NBC TA 530'],
      ['A amostragem de auditoria precisa ser sempre estatística.', 'E', 'O correto seria: pode ser estatística ou não estatística.', 'NBC TA 530'],
      ['Quanto maior a taxa de desvio esperada na população, menor deve ser a amostra em testes de controle.', 'E', 'O correto seria: deve ser maior. Mais desvios esperados pedem amostra maior.', 'NBC TA 530']
    ],
    'aud-evidencia': [
      ['Contar o estoque junto com a empresa é uma forma de obter evidência.', 'C', 'O auditor acompanha a contagem e inspeciona os itens.', 'NBC TA 501'],
      ['Suficiência é a medida da qualidade da evidência.', 'E', 'O correto seria: suficiência é quantidade. Qualidade é adequação.', 'NBC TA 500'],
      ['Em regra, a evidência obtida de fonte externa independente é mais confiável do que a gerada dentro da empresa.', 'C', 'Um exemplo é a resposta do banco enviada direto ao auditor.', 'NBC TA 500']
    ],
    'aud-eventos': [
      ['Tudo o que ocorre depois da data do balanço deve ser ignorado pelo auditor.', 'E', 'O correto seria: ele deve verificar os eventos subsequentes que possam exigir ajuste ou divulgação.', 'NBC TA 560'],
      ['Avaliar se a empresa consegue continuar funcionando faz parte do trabalho de auditoria.', 'C', 'O auditor conclui sobre o uso da base de continuidade.', 'NBC TA 570'],
      ['Um incêndio ocorrido depois da data do balanço leva a ajustar os valores que existiam naquela data.', 'E', 'O correto seria: em regra, leva só à divulgação. A condição não existia na data do balanço.', 'NBC TG 24']
    ],
    'aud-relatorio': [
      ['Opinião sem ressalva significa que não se achou distorção relevante.', 'C', 'É a opinião não modificada.', 'NBC TA 700'],
      ['Se as distorções são relevantes e generalizadas, e há evidência suficiente, a opinião é adversa.', 'C', 'Sem evidência, seria abstenção.', 'NBC TA 705'],
      ['O parágrafo de ênfase transforma a opinião em opinião com ressalva.', 'E', 'O correto seria: a ênfase não modifica a opinião.', 'NBC TA 706']
    ],
    'aud-fiscal': [
      ['Saldo credor de caixa é um indício de omissão de receita.', 'C', 'Não se paga com dinheiro que não existe: falta registrar alguma entrada.', 'Conceito'],
      ['Passivo fictício é a dívida real que a empresa deixou de registrar.', 'E', 'O correto seria: é a dívida que já foi paga ou não existe, mas continua no balanço.', 'Conceito'],
      ['Manter no passivo uma obrigação já paga pode indicar que ela foi paga com receita não registrada.', 'C', 'A baixa da dívida revelaria falta de dinheiro no caixa.', 'Conceito']
    ]
  }
});
