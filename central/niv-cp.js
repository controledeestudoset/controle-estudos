/* Nivelamento — Contabilidade Pública. Itens autorais de Certo/Errado. Leis conferidas no Planalto; MCASP e NBC TSP, em resumo nosso.
   Para cada assunto do índice, 3 itens na ordem: [fácil, médio, difícil]. Cada item: [frase, 'C' ou 'E', explicação curta, fonte]. */
nivelAdd({
  id: 'cp', conferido: '2026-12-26',
  itens: {
    'cp-conceitos': [
      ['O objeto da contabilidade aplicada ao setor público é o patrimônio público.', 'C', 'Ela registra e explica o que o ente tem, o que deve e como isso muda.', 'Conceito'],
      ['A União, os Estados e os Municípios só aplicam as normas de contabilidade do setor público se quiserem.', 'E', 'O correto seria: a aplicação é obrigatória para eles. São entidades do setor público.', 'NBC TSP'],
      ['Uma empresa estatal dependente, que recebe do ente recursos para pagar pessoal, está no campo da contabilidade aplicada ao setor público.', 'C', 'A dependência de recursos do ente leva à aplicação dessas normas.', 'NBC TSP']
    ],
    'cp-receita': [
      ['Impostos são receita corrente.', 'C', 'A receita tributária está entre as correntes.', 'Lei 4.320, art. 11'],
      ['O dinheiro de um empréstimo de longo prazo é receita corrente.', 'E', 'O correto seria: é receita de capital. Operação de crédito é receita de capital.', 'Lei 4.320, art. 11'],
      ['O depósito em garantia recebido de um licitante é receita orçamentária.', 'E', 'O correto seria: é ingresso extraorçamentário. O valor é de terceiro e pode ser devolvido.', 'Lei 4.320, art. 3º']
    ],
    'cp-despesa': [
      ['O pagamento vem antes da liquidação da despesa.', 'E', 'O correto seria: depois. A ordem é empenho, liquidação e pagamento.', 'Lei 4.320, arts. 58 a 64'],
      ['A liquidação verifica o direito do credor com base em documentos que comprovam o crédito.', 'C', 'Só depois dela se pode pagar.', 'Lei 4.320, art. 63'],
      ['A compra de um prédio já em uso é classificada, na Lei 4.320, como inversão financeira.', 'C', 'O prédio já existia: não se criou bem novo na economia.', 'Lei 4.320, art. 12, § 5º']
    ],
    'cp-patrimonial': [
      ['A depreciação reduz o valor do bem pelo uso, pelo desgaste ou pela obsolescência.', 'C', 'Ela é registrada ao longo da vida útil do bem.', 'Conceito'],
      ['A compra de um veículo à vista altera o patrimônio líquido.', 'E', 'O correto seria: não altera. Troca-se caixa por veículo: é variação qualitativa.', 'MCASP'],
      ['Pelo enfoque patrimonial, o imposto pode ser reconhecido antes de ser arrecadado.', 'C', 'Vale o fato gerador. A arrecadação importa para o enfoque orçamentário.', 'MCASP']
    ],
    'cp-pcasp': [
      ['No PCASP, a classe 1 é a do ativo.', 'C', 'A classe 2 é a do passivo e do patrimônio líquido.', 'MCASP'],
      ['As contas de controle da execução do orçamento têm natureza patrimonial.', 'E', 'O correto seria: natureza orçamentária. São as classes 5 e 6.', 'MCASP'],
      ['Um lançamento pode debitar conta de natureza patrimonial e creditar conta de natureza orçamentária.', 'E', 'O correto seria: débito e crédito devem ficar na mesma natureza da informação.', 'MCASP']
    ],
    'cp-bo': [
      ['O Balanço Orçamentário compara o previsto com o realizado.', 'C', 'Vale para receitas e despesas.', 'Lei 4.320, art. 102'],
      ['Se a receita arrecadada foi 100 e a despesa empenhada foi 110, houve deficit orçamentário de 10.', 'C', '100 − 110 = −10. O valor pago não entra na conta.', 'Cálculo'],
      ['O superavit financeiro do ano anterior, usado neste ano, aumenta a receita orçamentária do exercício.', 'E', 'O correto seria: não aumenta. Ele já foi arrecadado antes.', 'MCASP']
    ],
    'cp-bf': [
      ['O Balanço Financeiro inclui os saldos que vêm do ano anterior e os que passam para o seguinte.', 'C', 'Ele mostra a movimentação do dinheiro.', 'Lei 4.320, art. 103'],
      ['O Balanço Financeiro só traz receitas e despesas orçamentárias.', 'E', 'O correto seria: traz também os recebimentos e pagamentos extraorçamentários.', 'Lei 4.320, art. 103'],
      ['Os restos a pagar inscritos no exercício entram no Balanço Financeiro como recebimento extraorçamentário.', 'C', 'A despesa entra pelo valor empenhado. A inscrição compensa a parte ainda não paga.', 'Lei 4.320, art. 103, parágrafo único']
    ],
    'cp-bp': [
      ['O Balanço Patrimonial mostra as receitas e despesas previstas no ano.', 'E', 'O correto seria: mostra ativo, passivo e saldo patrimonial. O previsto está no Balanço Orçamentário.', 'Lei 4.320, art. 105'],
      ['O superavit financeiro é a diferença positiva entre o ativo financeiro e o passivo financeiro.', 'C', 'É apurado no Balanço Patrimonial.', 'Lei 4.320, art. 43, § 2º'],
      ['Para a Lei 4.320, o que separa o ativo financeiro do permanente é o prazo de 12 meses.', 'E', 'O correto seria: é a necessidade de autorização. O prazo separa circulante de não circulante.', 'Lei 4.320, art. 105']
    ],
    'cp-dvp': [
      ['A DVP indica o resultado patrimonial do exercício.', 'C', 'Ela confronta as variações que aumentam e as que diminuem o patrimônio.', 'Lei 4.320, art. 104'],
      ['A Demonstração dos Fluxos de Caixa separa as atividades operacionais, de investimento e de financiamento.', 'C', 'São os três grupos de fluxo.', 'MCASP'],
      ['Um empréstimo recebido aparece na DVP como aumento do resultado patrimonial.', 'E', 'O correto seria: não aumenta. Entram caixa e dívida no mesmo valor: o patrimônio líquido não muda.', 'MCASP']
    ],
    'cp-custos': [
      ['Custo e despesa orçamentária são sempre iguais.', 'E', 'O correto seria: podem ser diferentes. Custo é o recurso consumido para gerar o bem ou serviço, e não o valor empenhado.', 'Conceito'],
      ['Material comprado e ainda guardado no almoxarifado já é custo do serviço.', 'E', 'O correto seria: vira custo quando é consumido. Guardado, é estoque.', 'Conceito'],
      ['A depreciação de um equipamento usado em um hospital público compõe o custo do serviço, mesmo sem saída de dinheiro.', 'C', 'O custo considera o consumo do bem, e não o pagamento.', 'Conceito']
    ],
    'cp-siafi': [
      ['O SIAFI registra a execução orçamentária, financeira e patrimonial do governo federal.', 'C', 'É o principal sistema de registro da União.', 'Conceito'],
      ['A Secretaria do Tesouro Nacional é o órgão central do Sistema de Contabilidade Federal.', 'C', 'Os órgãos setoriais seguem sua orientação técnica.', 'Lei 10.180/2001'],
      ['O SIAFI é o sistema em que se elabora a proposta de orçamento da União.', 'E', 'O correto seria: essa função é do SIOP. O SIAFI cuida da execução.', 'Conceito']
    ]
  }
});
