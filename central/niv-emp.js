/* Nivelamento — Direito Empresarial. Itens autorais de Certo/Errado. Código Civil e Leis 6.404, 11.101, 7.357 e 5.474 conferidos no Planalto em 26/12/2026.
   Para cada assunto do índice, 3 itens na ordem: [fácil, médio, difícil]. Cada item: [frase, 'C' ou 'E', explicação curta, fonte]. */
nivelAdd({
  id: 'emp', conferido: '2026-12-26',
  itens: {
    'emp-empresario': [
      ['Estabelecimento é o complexo de bens organizado para o exercício da empresa.', 'C', 'Ele não se confunde com o local, que pode ser físico ou virtual.', 'Código Civil, art. 1.142'],
      ['Quem vende o estabelecimento pode, sem autorização, abrir concorrência ao comprador logo após a venda.', 'E', 'O correto seria: sem autorização expressa, não pode concorrer nos cinco anos seguintes.', 'Código Civil, art. 1.147'],
      ['O adquirente do estabelecimento responde pelos débitos anteriores regularmente contabilizados, e o alienante continua solidário por um ano.', 'C', 'O ano conta da publicação, para os créditos vencidos, e do vencimento, para os demais.', 'Código Civil, art. 1.146']
    ],
    'emp-societario': [
      ['A sociedade adquire personalidade jurídica com a assinatura do contrato social.', 'E', 'O correto seria: com a inscrição dos atos constitutivos no registro próprio.', 'Código Civil, art. 985'],
      ['Na sociedade em conta de participação, só o sócio ostensivo exerce a atividade, em seu nome individual.', 'C', 'O sócio participante não aparece perante terceiros.', 'Código Civil, art. 991'],
      ['Na sociedade em comum, todos os sócios têm benefício de ordem, inclusive o que contratou pela sociedade.', 'E', 'O correto seria: quem contratou pela sociedade fica excluído do benefício de ordem.', 'Código Civil, art. 990']
    ],
    'emp-limitada': [
      ['Na limitada, a responsabilidade do sócio é restrita ao valor de suas quotas, mas todos respondem solidariamente pela integralização do capital.', 'C', 'Integralizado o capital, essa solidariedade deixa de existir.', 'Código Civil, art. 1.052'],
      ['A limitada só pode ser administrada por quem é sócio.', 'E', 'O correto seria: pode haver administrador não sócio, com a aprovação prevista em lei.', 'Código Civil, art. 1.061'],
      ['Com o capital integralizado, a nomeação de administrador não sócio depende da unanimidade dos sócios.', 'E', 'O correto seria: depende de titulares de mais da metade do capital social.', 'Código Civil, art. 1.061']
    ],
    'emp-sa': [
      ['A responsabilidade do acionista é ilimitada e solidária com a companhia.', 'E', 'O correto seria: é limitada ao preço de emissão das ações subscritas ou adquiridas.', 'Lei 6.404/1976, art. 1º'],
      ['As companhias abertas devem ter, obrigatoriamente, conselho de administração.', 'C', 'A regra também vale para as de capital autorizado.', 'Lei 6.404/1976, art. 138, § 2º'],
      ['As ações preferenciais sem voto ou com voto restrito não podem passar de 50% do total das ações emitidas.', 'C', 'É o limite do art. 15.', 'Lei 6.404/1976, art. 15, § 2º']
    ],
    'emp-operacoes': [
      ['Na fusão, as sociedades que se unem se extinguem, e forma-se uma sociedade nova.', 'C', 'Na incorporação, uma absorve a outra e continua existindo.', 'Código Civil, art. 1.119'],
      ['A transformação exige a prévia dissolução e liquidação da sociedade.', 'E', 'O correto seria: independe de dissolução ou liquidação.', 'Código Civil, art. 1.113'],
      ['Nas operações regidas pelo Código Civil, o credor anterior prejudicado por incorporação, fusão ou cisão tem até noventa dias da publicação dos atos para pedir a anulação.', 'C', 'O prazo conta da publicação dos atos.', 'Código Civil, art. 1.122']
    ],
    'emp-falencia': [
      ['A falência se aplica ao empresário e à sociedade empresária.', 'C', 'Estatais e instituições financeiras, entre outras, estão excluídas da lei.', 'Lei 11.101/2005, arts. 1º e 2º'],
      ['Na falência, o crédito tributário vem antes do crédito com garantia real.', 'E', 'O correto seria: a garantia real vem antes, até o valor do bem gravado.', 'Lei 11.101/2005, art. 83, II e III'],
      ['O pedido de falência por execução frustrada exige dívida superior a 40 salários mínimos.', 'E', 'O correto seria: vale qualquer quantia líquida. O limite de 40 é da impontualidade.', 'Lei 11.101/2005, art. 94, I e II']
    ],
    'emp-recuperacao': [
      ['Para pedir recuperação judicial, basta que o devedor exerça a atividade há seis meses.', 'E', 'O correto seria: deve exercê-la regularmente há mais de dois anos, além de cumprir os demais requisitos.', 'Lei 11.101/2005, art. 48'],
      ['O plano de recuperação judicial deve ser apresentado em 60 dias da publicação da decisão que deferir o processamento.', 'C', 'O prazo é improrrogável, e a falta do plano leva à falência.', 'Lei 11.101/2005, art. 53'],
      ['Os créditos tributários podem ser incluídos na recuperação extrajudicial, se a Fazenda concordar.', 'E', 'O correto seria: os créditos tributários ficam fora da recuperação extrajudicial.', 'Lei 11.101/2005, art. 161, § 1º']
    ],
    'emp-titulos': [
      ['O cheque é ordem de pagamento a prazo.', 'E', 'O correto seria: é pagável à vista. Menção em contrário se considera não escrita.', 'Lei 7.357/1985, art. 32'],
      ['O cheque deve ser apresentado em 30 dias, se emitido na praça de pagamento, e em 60 dias, se emitido em outra.', 'C', 'Os prazos contam do dia da emissão.', 'Lei 7.357/1985, art. 33'],
      ['Uma só duplicata pode corresponder a várias faturas do mesmo comprador.', 'E', 'O correto seria: uma duplicata não pode corresponder a mais de uma fatura.', 'Lei 5.474/1968, art. 2º, § 2º']
    ],
    'emp-contratos': [
      ['O mútuo é o empréstimo de coisas fungíveis, como o dinheiro.', 'C', 'O comodato é o empréstimo gratuito de coisas não fungíveis.', 'Código Civil, arts. 579 e 586'],
      ['Nos contratos empresariais, presume-se que as partes estão em posição desigual.', 'E', 'O correto seria: presumem-se paritários e simétricos, até prova concreta em contrário.', 'Código Civil, art. 421-A'],
      ['Na alienação fiduciária de bem móvel, o devedor transfere ao credor a propriedade resolúvel do bem, em garantia.', 'C', 'Paga a dívida, a propriedade volta ao devedor.', 'Código Civil, art. 1.361']
    ]
  }
});
