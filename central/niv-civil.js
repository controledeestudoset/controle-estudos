/* Nivelamento — Direito Civil. Itens autorais de Certo/Errado. LINDB e Código Civil conferidos no Planalto em 26/12/2026.
   Para cada assunto do índice, 3 itens na ordem: [fácil, médio, difícil]. Cada item: [frase, 'C' ou 'E', explicação curta, fonte]. */
nivelAdd({
  id: 'civil', conferido: '2026-12-26',
  itens: {
    'civil-lindb': [
      ['Ninguém se escusa de cumprir a lei alegando que não a conhece.', 'C', 'O desconhecimento da lei não serve de desculpa.', 'LINDB, art. 3º'],
      ['Salvo disposição contrária, a lei começa a vigorar em todo o país trinta dias depois de publicada.', 'E', 'O correto seria: 45 dias depois de oficialmente publicada.', 'LINDB, art. 1º'],
      ['Se a lei revogadora perder a vigência, a lei revogada volta automaticamente a vigorar.', 'E', 'O correto seria: a lei revogada só se restaura se houver disposição nesse sentido.', 'LINDB, art. 2º, § 3º']
    ],
    'civil-pessoas': [
      ['São absolutamente incapazes os menores de 18 anos.', 'E', 'O correto seria: os menores de 16. Entre 16 e 18, a incapacidade é relativa.', 'Código Civil, arts. 3º e 4º, I'],
      ['A existência legal da pessoa jurídica de direito privado começa com a inscrição do ato constitutivo no registro.', 'C', 'Antes do registro, não há personalidade jurídica.', 'Código Civil, art. 45'],
      ['A mera existência de grupo econômico basta para desconsiderar a personalidade jurídica.', 'E', 'O correto seria: é preciso abuso, por desvio de finalidade ou confusão patrimonial.', 'Código Civil, art. 50, § 4º']
    ],
    'civil-bens': [
      ['O domicílio da pessoa natural é o lugar onde ela estabelece residência com ânimo definitivo.', 'C', 'São dois elementos: a residência e a intenção de permanecer.', 'Código Civil, art. 70'],
      ['O servidor público e o preso têm domicílio necessário.', 'C', 'Também têm o incapaz, o militar e o marítimo.', 'Código Civil, art. 76'],
      ['Para os efeitos legais, o direito à sucessão aberta é bem móvel, se a herança só tiver bens móveis.', 'E', 'O correto seria: é sempre considerado bem imóvel.', 'Código Civil, art. 80, II']
    ],
    'civil-negocio': [
      ['O negócio jurídico celebrado sob coação é nulo.', 'E', 'O correto seria: é anulável. A coação é vício do consentimento.', 'Código Civil, art. 171, II'],
      ['Considera-se condição a cláusula que subordina o efeito do negócio a evento futuro e certo.', 'E', 'O correto seria: futuro e incerto. O evento certo caracteriza o termo.', 'Código Civil, art. 121'],
      ['No negócio simulado, pode subsistir o negócio que se dissimulou, se for válido na substância e na forma.', 'C', 'O aparente é nulo, mas o escondido pode valer.', 'Código Civil, art. 167']
    ],
    'civil-prescricao': [
      ['Os prazos de prescrição podem ser alterados por acordo das partes.', 'E', 'O correto seria: não podem ser alterados por acordo.', 'Código Civil, art. 192'],
      ['A prescrição pode ser alegada em qualquer grau de jurisdição pela parte a quem aproveita.', 'C', 'Não precisa ser alegada só na contestação.', 'Código Civil, art. 193'],
      ['O juiz deve conhecer de ofício da decadência convencional.', 'E', 'O correto seria: deve conhecer de ofício apenas da decadência estabelecida por lei. A convencional depende de alegação.', 'Código Civil, arts. 210 e 211']
    ],
    'civil-obrigacoes': [
      ['A solidariedade não se presume: resulta da lei ou da vontade das partes.', 'C', 'Havendo vários devedores sem previsão de solidariedade, em regra cada um deve a sua parte.', 'Código Civil, art. 265'],
      ['Nas obrigações alternativas, a escolha cabe ao credor, se outra coisa não se estipulou.', 'E', 'O correto seria: cabe ao devedor.', 'Código Civil, art. 252'],
      ['Salvo estipulação em contrário, quem cede um crédito não responde pela solvência do devedor.', 'C', 'O cedente só responde pela solvência se assumir isso.', 'Código Civil, art. 296']
    ],
    'civil-contratos': [
      ['Os contratantes devem guardar a boa-fé apenas na conclusão do contrato, e não na execução.', 'E', 'O correto seria: na conclusão e também na execução.', 'Código Civil, art. 422'],
      ['Nos contratos onerosos, o alienante responde pela evicção, mesmo que a compra tenha sido em hasta pública.', 'C', 'A garantia subsiste na hasta pública.', 'Código Civil, art. 447'],
      ['A cláusula resolutiva tácita opera de pleno direito.', 'E', 'O correto seria: a expressa opera de pleno direito. A tácita depende de interpelação judicial.', 'Código Civil, art. 474']
    ],
    'civil-responsabilidade': [
      ['Quem causa dano a outra pessoa por ato ilícito fica obrigado a repará-lo.', 'C', 'É a regra geral da responsabilidade civil.', 'Código Civil, art. 927'],
      ['O empregador só responde pelo dano causado por empregado no trabalho se houver culpa do próprio empregador.', 'E', 'O correto seria: responde ainda que não haja culpa de sua parte.', 'Código Civil, arts. 932, III, e 933'],
      ['Decidida no juízo criminal a autoria do fato, essa questão não pode mais ser discutida no juízo cível.', 'C', 'A regra alcança a existência do fato e a autoria.', 'Código Civil, art. 935']
    ],
    'civil-coisas': [
      ['A propriedade de imóvel se transfere entre vivos com a assinatura da escritura, mesmo sem registro.', 'E', 'O correto seria: transfere-se com o registro do título no Registro de Imóveis.', 'Código Civil, art. 1.245'],
      ['O possuidor de má-fé tem direito à indenização das benfeitorias necessárias.', 'C', 'Só das necessárias, e sem direito de retenção.', 'Código Civil, art. 1.220'],
      ['A usucapião extraordinária exige quinze anos de posse, justo título e boa-fé.', 'E', 'O correto seria: ela independe de título e boa-fé. Quem os exige é a ordinária.', 'Código Civil, arts. 1.238 e 1.242']
    ],
    'civil-familia': [
      ['Sem pacto entre os cônjuges, vigora o regime da comunhão parcial de bens.', 'C', 'É o regime legal supletivo.', 'Código Civil, art. 1.640'],
      ['No regime da comunhão parcial, comunica-se a herança recebida por um dos cônjuges durante o casamento.', 'E', 'O correto seria: bens recebidos por doação ou sucessão ficam fora da comunhão.', 'Código Civil, art. 1.659, I'],
      ['A obrigação de prestar alimentos se transmite aos herdeiros do devedor, na forma da lei.', 'C', 'É a regra expressa do Código.', 'Código Civil, art. 1.700']
    ],
    'civil-sucessoes': [
      ['Aberta a sucessão, a herança só se transmite aos herdeiros com o fim do inventário.', 'E', 'O correto seria: transmite-se desde logo, com a abertura da sucessão.', 'Código Civil, art. 1.784'],
      ['Havendo herdeiros necessários, o testador só pode dispor da metade da herança.', 'C', 'A outra metade é a legítima.', 'Código Civil, art. 1.789'],
      ['O herdeiro pode aceitar uma parte da sua quota hereditária e renunciar ao restante.', 'E', 'O correto seria: não se pode aceitar ou renunciar à herança em parte.', 'Código Civil, art. 1.808']
    ]
  }
});
