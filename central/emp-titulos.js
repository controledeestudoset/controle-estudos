/* Central de Estudos — Direito Empresarial › Títulos de crédito. Conteúdo autoral; ids FIXOS. */
(() => {
const CC = 'https://www.planalto.gov.br/ccivil_03/leis/2002/L10406compilada.htm', CH = 'https://www.planalto.gov.br/ccivil_03/leis/l7357.htm', DU = 'https://www.planalto.gov.br/ccivil_03/leis/l5474.htm';
centralAdd({
  id: 'emp-titulos', revisado: '2026-12-26', conferido: '2026-12-26',
  fontes: 'Código Civil, arts. 887 a 914, Lei 7.357/1985 (cheque), Lei 5.474/1968 e Lei 13.775/2018 (duplicata), conferidos no Planalto; Lei Uniforme (Decreto 57.663/1966) e súmulas do STJ, em resumo nosso, conferidas em trechos transcritos em material de estudo; situações próprias',
  resumo: [
    { t: '🧾 O que é título de crédito', ini: 'é um documento que vale pelo que está escrito nele. Quem o tem pode cobrar sem contar toda a história da dívida.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Princípio</th><th>Ideia</th></tr></thead><tbody>
      <tr><td><b>Cartularidade</b></td><td>É preciso ter o <b>documento</b></td></tr>
      <tr><td><b>Literalidade</b></td><td>Vale o que está <b>escrito</b> nele</td></tr>
      <tr><td><b>Autonomia</b></td><td>Cada obrigação é <b>independente</b> das outras</td></tr></tbody></table></div>
      <p><b>Dois efeitos da autonomia:</b></p>
      <ul><li><b>Abstração:</b> ao circular, o título se <b>solta</b> do negócio de origem.</li><li><b>Defesas pessoais</b> não valem contra terceiro de <b>boa-fé</b>.</li></ul>
      <p>Faltou requisito legal? O papel não vale como título, mas o <b>negócio</b> continua válido.</p>` },
    { t: '🗂️ Os quatro títulos', ini: 'alguns são ordem: “pague a Fulano”. Outro é promessa: “eu pagarei”.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Título</th><th>Natureza</th><th>Aceite</th></tr></thead><tbody>
      <tr><td><b>Letra de câmbio</b></td><td>Ordem</td><td><b>Facultativo</b></td></tr>
      <tr><td><b>Nota promissória</b></td><td><b>Promessa</b></td><td>Não há</td></tr>
      <tr><td><b>Cheque</b></td><td>Ordem, <b>à vista</b></td><td><b>Não admite</b></td></tr>
      <tr><td><b>Duplicata</b></td><td>Ordem</td><td><b>Obrigatório</b>, em regra</td></tr></tbody></table></div>
      <p>A duplicata é <b>causal</b>: só nasce de venda de mercadoria ou prestação de serviço. Os outros três são <b>abstratos</b>.</p>
      <p><b>Quem participa:</b> o <b>sacador</b> emite, o <b>sacado</b> recebe a ordem e o <b>tomador</b> é o credor.</p>` },
    { t: '✍️ Endosso e aval', ini: 'o endosso passa o título adiante. O aval garante o pagamento. Os dois são feitos no próprio título.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ponto</th><th>Endosso</th><th>Aval</th></tr></thead><tbody>
      <tr><td><b>Serve para</b></td><td><b>Transferir</b></td><td><b>Garantir</b></td></tr>
      <tr><td><b>Só a assinatura basta</b></td><td>No <b>verso</b></td><td>Na <b>frente</b></td></tr>
      <tr><td><b>Parcial</b></td><td><b>Nulo</b></td><td>Depende da lei</td></tr></tbody></table></div>
      <p><b>Compare as leis:</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ponto</th><th>Código Civil</th><th>Letra, nota e cheque</th></tr></thead><tbody>
      <tr><td><b>Aval parcial</b></td><td><b>Proibido</b></td><td><b>Permitido</b></td></tr>
      <tr><td><b>Endossante garante o pagamento</b></td><td>Só se houver <b>cláusula</b></td><td><b>Sim</b>, salvo cláusula contrária</td></tr></tbody></table></div>
      <p>A lei <b>especial</b> vem primeiro. O Código vale para o que ela não disser.</p>` },
    { t: '🏦 Cheque', ini: 'é uma ordem para o banco pagar na hora. Por lei, mesmo o cheque “para daqui a 30 dias” é à vista.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Prazo</th><th>Quanto</th></tr></thead><tbody>
      <tr><td>Apresentar, <b>mesmo lugar</b> do pagamento</td><td><b>30 dias</b></td></tr>
      <tr><td>Apresentar, <b>outro lugar</b></td><td><b>60 dias</b></td></tr>
      <tr><td>Executar</td><td><b>6 meses</b> do fim da apresentação</td></tr></tbody></table></div>
      <ul><li>Cheque com data futura pode ser <b>pago antes</b>, se for apresentado.</li><li>Apresentar antes da data combinada gera <b>dano moral</b> (Súmula 370 do STJ).</li><li><b>Contraordem:</b> só vale <b>depois</b> do prazo de apresentação.</li><li><b>Sustação:</b> pode ser feita <b>durante</b> o prazo, com razão relevante.</li></ul>` },
    { t: '📦 Duplicata', ini: 'o vendedor emite o título e manda para o comprador. Este só pode recusar por motivo previsto em lei.', h: `
      <p><b>O comprador pode recusar o aceite por:</b></p>
      <ul><li><b>avaria</b> ou não recebimento da mercadoria;</li><li><b>defeito</b> ou diferença na qualidade ou na quantidade;</li><li><b>divergência</b> no prazo ou no preço.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Duplicata</th><th>Para executar</th></tr></thead><tbody>
      <tr><td><b>Aceita</b></td><td>Protestada <b>ou não</b></td></tr>
      <tr><td><b>Não aceita</b></td><td><b>Protesto</b> + prova da <b>entrega</b>, sem recusa justificada</td></tr></tbody></table></div>
      <ul><li>Protesto em <b>30 dias</b> do vencimento, para poder cobrar dos <b>endossantes</b>.</li><li>Prescrição contra o comprador: <b>3 anos</b> do vencimento.</li><li>Uma duplicata <b>não pode</b> corresponder a mais de uma fatura.</li><li>Pode ser <b>eletrônica</b> (escritural).</li></ul>` }
  ],
  bizus: ['Tem o papel, vale o escrito, cada um por si.', 'Nota promete; as outras mandam.', 'Endosso no verso, aval na frente.', 'Mesma praça, 30; outra, 60; depois, 6 meses.', 'Sem venda ou serviço, sem duplicata.'],
  jogos: [
    { id: 'tc-j1', tipo: 'liga', t: 'Qual princípio?', op: ['Cartularidade', 'Literalidade', 'Autonomia'], itens: [
      { q: 'É preciso ter o documento', r: 0, e: 'O título é a prova do direito.' }, { q: 'Vale o que está escrito', r: 1, e: 'O texto define o direito.' }, { q: 'Uma obrigação não depende da outra', r: 2, e: 'Cada assinatura vale por si.' }] },
    { id: 'tc-j2', tipo: 'liga', t: 'Ordem ou promessa?', op: ['Ordem de pagamento', 'Promessa de pagamento'], itens: [
      { q: 'Cheque', r: 0, e: 'Ordem dada ao banco.' }, { q: 'Nota promissória', r: 1, e: 'O emitente promete pagar.' }] },
    { id: 'tc-j3', tipo: 'liga', t: 'Endosso ou aval?', op: ['Endosso', 'Aval'], itens: [
      { q: 'Transfere o título', r: 0, e: 'O crédito muda de dono.' }, { q: 'Garante o pagamento', r: 1, e: 'É uma garantia pessoal.' }] },
    { id: 'tc-j4', tipo: 'separa', t: 'Sobre o cheque, certo ou errado?', op: ['Certo', 'Errado'], itens: [
      { q: 'É sempre pagável à vista', r: 0, e: 'Qualquer menção contrária não vale.' }, { q: 'O banco deve dar o aceite', r: 1, e: 'O cheque não admite aceite.' }] },
    { id: 'tc-j5', tipo: 'separa', t: 'O comprador pode recusar a duplicata?', op: ['Pode', 'Não pode'], itens: [
      { q: 'A mercadoria chegou com defeito comprovado', r: 0, e: 'É motivo previsto em lei.' }, { q: 'Ele apenas mudou de ideia', r: 1, e: 'Não é motivo legal.' }] }
  ],
  fonte: {
    t887: { r: 'Código Civil, arts. 887, 888 e 903', u: CC, t: 'Artigo 887. O título de crédito, <b>documento necessário</b> ao exercício do direito <b>literal e autônomo</b> nele contido, somente produz efeito quando preencha os requisitos da lei.<br>Artigo 888. A <b>omissão de qualquer requisito legal</b>, que tire ao escrito a sua validade como título de crédito, <b>não implica a invalidade do negócio jurídico</b> que lhe deu origem.<br>Artigo 903. <b>Salvo disposição diversa em lei especial</b>, regem-se os títulos de crédito pelo disposto neste Código.' },
    t897: { r: 'Código Civil, arts. 897, par. único, 898, § 1º, e 899, § 2º', u: CC, t: 'Artigo 897. […] Parágrafo único. É <b>vedado o aval parcial</b>.<br>Artigo 898. […] § 1º Para a validade do aval, dado no <b>anverso</b> do título, é suficiente a <b>simples assinatura</b> do avalista. […]<br>Artigo 899. […] § 2º <b>Subsiste a responsabilidade do avalista</b>, ainda que <b>nula</b> a obrigação daquele a quem se equipara, a menos que a nulidade decorra de <b>vício de forma</b>.' },
    t910: { r: 'Código Civil, arts. 910, § 1º, 912 e 914 (caput)', u: CC, t: 'Artigo 910. […] § 1º Pode o endossante designar o endossatário, e para validade do endosso, dado no <b>verso</b> do título, é suficiente a <b>simples assinatura</b> do endossante. […]<br>Artigo 912. Considera-se <b>não escrita</b> no endosso qualquer condição a que o subordine o endossante.<br>Parágrafo único. É <b>nulo o endosso parcial</b>.<br>Artigo 914. Ressalvada cláusula expressa em contrário, constante do endosso, <b>não responde o endossante</b> pelo cumprimento da prestação constante do título.' },
    q21: { r: 'Lei 7.357/1985, arts. 6º, 21 (caput), 25 e 29', u: CH, t: 'Artigo 6º O cheque <b>não admite aceite</b> considerando-se não escrita qualquer declaração com esse sentido.<br>Artigo 21. Salvo estipulação em contrário, o <b>endossante garante o pagamento</b>.<br>Artigo 25. Quem for demandado por obrigação resultante de cheque <b>não pode opor ao portador exceções fundadas em relações pessoais</b> com o emitente, ou com os portadores anteriores, salvo se o portador o adquiriu conscientemente em detrimento do devedor.<br>Artigo 29. O pagamento do cheque pode ser garantido, <b>no todo ou em parte, por aval</b> prestado por terceiro, exceto o sacado, ou mesmo por signatário do título.' },
    q33: { r: 'Lei 7.357/1985, arts. 32, 33 (caput) e 59 (caput)', u: CH, t: 'Artigo 32. O cheque é pagável <b>à vista</b>. […]<br>Parágrafo único. O cheque apresentado para pagamento <b>antes do dia indicado como data de emissão é pagável no dia da apresentação</b>.<br>Artigo 33. O cheque deve ser apresentado para pagamento, a contar do dia da emissão, no prazo de <b>30 (trinta) dias</b>, quando emitido no lugar onde houver de ser pago; e de <b>60 (sessenta) dias</b>, quando emitido em outro lugar do País ou no exterior.<br>Artigo 59. Prescrevem em <b>6 (seis) meses</b>, contados da <b>expiração do prazo de apresentação</b>, a ação que o art. 47 desta Lei assegura ao portador.' },
    q35: { r: 'Lei 7.357/1985, arts. 35, par. único, e 36 (caput)', u: CH, t: 'Artigo 35. […] Parágrafo único. A <b>revogação ou contra-ordem</b> só produz efeito <b>depois de expirado o prazo de apresentação</b> […].<br>Artigo 36. <b>Mesmo durante o prazo de apresentação</b>, o emitente e o portador legitimado podem fazer <b>sustar o pagamento</b>, manifestando ao sacado, por escrito, oposição fundada em <b>relevante razão de direito</b>.' },
    u8: { r: 'Lei 5.474/1968, arts. 2º, § 2º, e 8º', u: DU, t: 'Artigo 2º […] § 2º <b>Uma só duplicata não pode corresponder a mais de uma fatura</b>.<br>Artigo 8º O comprador <b>só poderá deixar de aceitar</b> a duplicata por motivo de: I - <b>avaria ou não recebimento</b> das mercadorias, quando não expedidas ou não entregues por sua conta e risco; II - <b>vícios, defeitos e diferenças</b> na qualidade ou na quantidade das mercadorias, devidamente comprovados; III - <b>divergência nos prazos ou nos preços</b> ajustados.' },
    u15: { r: 'Lei 5.474/1968, arts. 13, § 4º, 15 (trechos) e 18, I', u: DU, t: 'Artigo 13. […] § 4º O portador que não tirar o protesto da duplicata, em forma regular e dentro do prazo da <b>30 (trinta) dias</b>, contado da data de seu vencimento, <b>perderá o direito de regresso contra os endossantes</b> e respectivos avalistas.<br>Artigo 15. […] I - de duplicata ou triplicata <b>aceita, protestada ou não</b>; II - de duplicata ou triplicata <b>não aceita</b>, contanto que, cumulativamente: a) haja sido <b>protestada</b>; b) esteja acompanhada de documento hábil comprobatório da <b>entrega e do recebimento da mercadoria</b>, permitida a sua comprovação por meio eletrônico; c) o sacado <b>não tenha, comprovadamente, recusado o aceite</b>, no prazo, nas condições e pelos motivos previstos nos arts. 7º e 8º desta Lei.<br>Artigo 18. A pretensão à execução da duplicata prescreve: I - contra o sacado e respectivos avalistas, em <b>3 (três) anos</b>, contados da data do vencimento do título […].' }
  },
  lei: [['t887'], [], ['t897', 't910', 'q21'], ['q33', 'q35'], ['u8', 'u15']],
  subs: [['pri', 'Princípios'], ['esp', 'Espécies e aceite'], ['end', 'Endosso e aval'], ['che', 'Cheque'], ['dup', 'Duplicata']],
  tec: [],
  cards: [
    { id: 'tc-c1', f: 'O que é literalidade?', v: 'Vale o que está <b>escrito</b> no título' },
    { id: 'tc-c2', f: 'Defesa pessoal contra terceiro de boa-fé?', v: '<b>Não vale</b>' },
    { id: 'tc-c3', f: 'Título sem requisito legal: e o negócio?', v: 'O negócio <b>continua válido</b>' },
    { id: 'tc-c4', f: 'Nota promissória: ordem ou promessa?', v: '<b>Promessa</b> de pagamento' },
    { id: 'tc-c5', f: 'Aceite: letra × duplicata × cheque?', v: '• Letra: <b>facultativo</b><br>• Duplicata: <b>obrigatório</b>, em regra<br>• Cheque: <b>não admite</b>' },
    { id: 'tc-c6', f: 'Endosso × aval?', v: '• Endosso: <b>transfere</b><br>• Aval: <b>garante</b>' },
    { id: 'tc-c7', f: 'Aval parcial: Código × cheque?', v: '• Código Civil: <b>proibido</b><br>• Cheque: <b>permitido</b>' },
    { id: 'tc-c8', f: 'Endossante do cheque garante o pagamento?', v: '<b>Sim</b>, salvo cláusula contrária' },
    { id: 'tc-c9', f: 'Prazo para apresentar o cheque?', v: '• Mesmo lugar: <b>30 dias</b><br>• Outro lugar: <b>60 dias</b>' },
    { id: 'tc-c10', f: 'Prazo para executar o cheque?', v: '<b>6 meses</b> do fim da apresentação' },
    { id: 'tc-c11', f: 'Cheque com data futura apresentado antes?', v: 'O banco pode <b>pagar no dia</b> da apresentação' },
    { id: 'tc-c12', f: 'Duplicata é título causal?', v: '<b>Sim</b>: exige venda ou serviço' },
    { id: 'tc-c13', f: 'Executar duplicata não aceita?', v: '• <b>Protesto</b><br>• Prova da <b>entrega</b><br>• Sem recusa justificada' },
    { id: 'tc-c14', f: 'Contraordem × sustação do cheque?', v: '• Contraordem: efeito <b>depois</b> do prazo<br>• Sustação: também <b>durante</b> o prazo' },
    { id: 'tc-c15', f: 'Obrigação do avalizado é nula: e o aval?', v: '<b>Continua</b>, salvo vício de forma' },
    { id: 'tc-c16', f: 'Endosso parcial?', v: '<b>Nulo</b>' }
  ],
  questoes: [
    { id: 'tc-ce01', b: 'Cebraspe', tipo: 'CE', s: 'pri', d: 2, k: 'tc-c3', l: ['t887'], pg: 'x', q: 'A falta de requisito legal que retire a validade do documento como título de crédito também invalida o negócio jurídico que lhe deu origem.', gab: 'E', x: ['também invalida', 'não invalida'], com: '<b>O correto seria:</b> a dívida pode ser cobrada por <b>outra via</b>, com base no próprio negócio.' },
    { id: 'tc-ce02', b: 'Cebraspe', tipo: 'CE', s: 'pri', d: 3, k: 'tc-c2', l: ['q21'], q: 'O emitente de cheque não pode, em regra, opor ao portador de boa-fé defesas baseadas em suas relações pessoais com portadores anteriores.', gab: 'C', com: 'A exceção é o portador que adquiriu o cheque <b>conscientemente</b> para prejudicar o devedor.' },
    { id: 'tc-ce03', b: 'Cebraspe', tipo: 'CE', s: 'esp', d: 2, k: 'tc-c4', q: 'A nota promissória é uma promessa de pagamento feita pelo próprio emitente.', gab: 'C', com: 'Por isso, ela não tem <b>sacado</b> nem aceite.' },
    { id: 'tc-ce04', b: 'Cebraspe', tipo: 'CE', s: 'esp', d: 3, k: 'tc-c5', l: ['q21'], pg: 'x', q: 'O cheque admite o aceite do banco sacado.', gab: 'E', x: ['admite', 'não admite'], com: '<b>O correto seria:</b> qualquer declaração nesse sentido é considerada <b>não escrita</b>.' },
    { id: 'tc-ce05', b: 'Cebraspe', tipo: 'CE', s: 'end', d: 3, k: 'tc-c7', l: ['q21'], q: 'Embora o Código Civil vede o aval parcial, a Lei do Cheque permite que o pagamento seja garantido por aval apenas em parte.', gab: 'C', com: 'Prevalece a <b>lei especial</b>. O Código vale quando ela não dispuser de outro modo.' },
    { id: 'tc-ce06', b: 'Cebraspe', tipo: 'CE', s: 'end', d: 2, k: 'tc-c16', l: ['t910'], pg: 'r', q: 'O endosso parcial é válido, segundo o Código Civil.', gab: 'E', x: ['válido', 'nulo'], com: '<b>O correto seria:</b> o título é <b>um só</b>. Não dá para transferir só uma parte dele.' },
    { id: 'tc-ce07', b: 'Cebraspe', tipo: 'CE', s: 'che', d: 3, k: 'tc-c10', l: ['q33'], q: 'A ação de execução do cheque prescreve em seis meses, contados do fim do prazo de apresentação.', gab: 'C', com: 'O prazo não começa na <b>emissão</b>, e sim quando termina o prazo de 30 ou 60 dias.' },
    { id: 'tc-ce08', b: 'Cebraspe', tipo: 'CE', s: 'dup', d: 2, k: 'tc-c12', q: 'A duplicata é um título causal, pois sua emissão depende de compra e venda mercantil ou de prestação de serviços.', gab: 'C', com: 'Letra, nota promissória e cheque são <b>abstratos</b>: servem para qualquer negócio.' },
    { id: 'tc-ce09', b: 'Cebraspe', tipo: 'CE', s: 'dup', d: 3, k: 'tc-c13', l: ['u15'], pg: 'x', q: 'A duplicata não aceita pode ser executada sem protesto, desde que haja prova da entrega da mercadoria.', gab: 'E', x: ['pode ser executada sem protesto', 'só pode ser executada se tiver sido protestada'], com: '<b>O correto seria:</b> os requisitos são <b>cumulativos</b>: protesto, prova da entrega e ausência de recusa justificada.' },
    { id: 'tc-fgv01', b: 'FGV', tipo: 'ME', s: 'pri', d: 3, k: 'tc-c2', l: ['q21'], pg: 'xx-xc', q: 'Lia comprou um sofá e pagou com cheque. O vendedor endossou o cheque a Téo, que não sabia de nada. O sofá nunca foi entregue. Téo cobra Lia. A alegação de que o sofá não foi entregue:',
      alt: ['vale contra Téo, pois a dívida nasceu da compra;', 'vale contra Téo, se Lia registrar a queixa;', 'não vale contra Téo, por ser defesa ligada à relação com o vendedor;', 'torna nulo o endosso;', 'transforma o cheque em duplicata.'], gab: 2, com: 'Lia pode cobrar do <b>vendedor</b> o prejuízo.', ex: ['O cheque circulou e chegou a terceiro de boa-fé.', 'O registro não muda essa regra.', '', 'A falha na entrega não anula o endosso.', 'Os títulos são diferentes.'] },
    { id: 'tc-fgv02', b: 'FGV', tipo: 'ME', s: 'esp', d: 3, k: 'tc-c5', pg: '-cxcc', q: 'Beta emitiu letra de câmbio contra Gama, em favor de Delta. Gama, sem dar explicação, não quis assinar o aceite. Sobre essa recusa, é correto afirmar que:',
      alt: ['é possível, pois na letra de câmbio o aceite é facultativo;', 'só vale se houver defeito na mercadoria;', 'torna Gama devedor principal;', 'é proibida, pois o aceite é obrigatório na letra;', 'transforma a letra em cheque.'], gab: 0, com: 'Sem assinar, Gama não assume <b>obrigação cambial</b>.', ex: ['', 'Esse motivo trata da duplicata.', 'É o aceite que o tornaria devedor principal.', 'O aceite obrigatório é, em regra, o da duplicata.', 'A recusa não muda o tipo de título.'] },
    { id: 'tc-fgv03', b: 'FGV', tipo: 'ME', s: 'end', d: 3, k: 'tc-c8', l: ['q21'], pg: 'xrx-c', q: 'Nina recebeu um cheque nominal e o endossou a Otto, sem nenhuma ressalva. Otto apresentou o cheque no prazo, e a recusa por falta de fundos foi comprovada. Em relação a Nina, Otto:',
      alt: ['não pode cobrá-la, pois ela só transferiu o cheque;', 'só pode cobrá-la metade do valor;', 'só pode cobrá-la se ela for a emitente;', 'pode cobrá-la, pois o endossante do cheque garante o pagamento;', 'não pode cobrá-la, pois no cheque vale a regra geral do Código Civil.'], gab: 3, com: 'No cheque, o endossante é <b>garante</b>. No Código Civil, a regra geral é a oposta.', ex: ['O endosso também garante o pagamento.', 'A lei não prevê essa divisão.', 'O endossante também responde.', '', 'A lei especial prevalece.'] },
    { id: 'tc-fgv04', b: 'FGV', tipo: 'ME', s: 'end', d: 3, k: 'tc-c15', l: ['t897'], pg: 'x-xxx', q: 'Um menor de idade, incapaz, assinou como emitente um título de crédito regido pelo Código Civil. Um adulto capaz deu aval a ele. O título não tem nenhum defeito de forma. A obrigação do menor foi declarada nula. O avalista:',
      alt: ['fica livre, pois o aval segue a obrigação principal;', 'continua responsável pelo pagamento;', 'fica livre, pois não se dá aval a menor;', 'só responde se for parente do menor;', 'responde só pela metade.'], gab: 1, com: 'As obrigações são <b>autônomas</b>. A exceção é a nulidade por vício de forma.', ex: ['O aval é autônomo.', '', 'A lei mantém a responsabilidade do avalista.', 'O parentesco não importa.', 'A lei não prevê essa redução.'] },
    { id: 'tc-fgv05', b: 'FGV', tipo: 'ME', s: 'che', d: 2, k: 'tc-c9', l: ['q33'], pg: 'kkkk-', q: 'Um cheque foi emitido em Recife para ser pago em agência de Curitiba. O prazo para apresentá-lo, contado da emissão, é de:',
      alt: ['6 meses;', '10 dias;', '30 dias;', '45 dias;', '60 dias.'], gab: 4, com: 'Os lugares são <b>diferentes</b>. Se fossem iguais, seriam 30 dias.', ex: ['É o prazo para executar, contado do fim da apresentação.', 'A Lei do Cheque não traz esse prazo.', 'Vale quando o lugar é o mesmo.', 'A Lei do Cheque não traz esse prazo.', ''] },
    { id: 'tc-fgv06', b: 'FGV', tipo: 'ME', s: 'che', d: 3, k: 'tc-c11', l: ['q33'], pg: 'xxxx-', q: 'Uma loja recebeu um cheque com data para o mês seguinte. Contra o combinado, apresentou-o hoje. Há saldo na conta. O banco:',
      alt: ['deve guardar o cheque até a data escrita;', 'deve dar o aceite e esperar a data;', 'deve cancelar o cheque;', 'deve pagar só metade;', 'deve pagar o cheque no dia da apresentação.'], gab: 4, com: 'A loja que quebra o acordo pode responder por <b>dano moral</b>, segundo o STJ.', ex: ['A lei o considera pagável à vista.', 'O cheque não admite aceite.', 'A data futura não invalida o cheque.', 'A lei não prevê isso.', ''] },
    { id: 'tc-fgv07', b: 'FGV', tipo: 'ME', s: 'dup', d: 3, k: 'tc-c5', l: ['u8'], pg: 'xx-xx', q: 'Uma padaria comprou farinha a prazo. A mercadoria chegou certa, no prazo e no preço combinados. Depois, a padaria devolveu a duplicata sem aceite, dizendo que achou farinha mais barata em outro lugar. A recusa:',
      alt: ['é válida, pois o aceite da duplicata é livre;', 'é válida, por divergência de preço;', 'não tem fundamento legal;', 'é válida, se feita por escrito;', 'anula a compra e venda.'], gab: 2, com: 'A lei traz uma lista de motivos, ligados à <b>mercadoria</b>, ao <b>prazo</b> e ao <b>preço ajustado</b>.', ex: ['O aceite só pode ser recusado pelos motivos legais.', 'O preço cobrado foi o combinado.', '', 'A forma escrita não supre a falta de motivo legal.', 'A recusa não desfaz o negócio.'] },
    { id: 'tc-fcc01', b: 'FCC', tipo: 'ME', s: 'pri', d: 1, k: 'tc-c1', l: ['t887'], pg: '-cccx', q: 'O princípio segundo o qual o título de crédito vale pelo que nele está escrito é o da',
      alt: ['literalidade.', 'cartularidade.', 'autonomia.', 'abstração.', 'publicidade.'], gab: 0, com: 'Por isso, endosso e aval devem constar do <b>próprio título</b>.', ex: ['', 'Trata da necessidade do documento.', 'Trata da independência das obrigações.', 'Trata do desligamento do negócio de origem.', 'Não é um dos princípios clássicos dos títulos.'] },
    { id: 'tc-fcc02', b: 'FCC', tipo: 'ME', s: 'end', d: 2, k: 'tc-c6', l: ['t897'], pg: 'xxc-x', q: 'O ato cambiário que garante, de maneira pessoal, o pagamento do título denomina-se',
      alt: ['saque.', 'aceite.', 'endosso.', 'aval.', 'protesto.'], gab: 3, com: 'No anverso, basta a <b>simples assinatura</b>.', ex: ['É a emissão do título.', 'É o ato pelo qual o sacado se obriga.', 'Ele transfere o título.', '', 'Ele comprova a falta de aceite ou de pagamento, por exemplo.'] },
    { id: 'tc-fcc03', b: 'FCC', tipo: 'ME', s: 'esp', d: 2, k: 'tc-c4', pg: 'x-cxx', q: 'NÃO é ordem de pagamento',
      alt: ['o cheque.', 'a nota promissória.', 'a letra de câmbio.', 'a duplicata mercantil.', 'a duplicata de serviços.'], gab: 1, com: 'Nela, quem emite é o <b>próprio devedor</b>.', ex: ['É ordem dada ao banco.', '', 'É ordem dada ao sacado.', 'É ordem dirigida ao comprador.', 'É ordem dirigida a quem contratou o serviço.'] },
    { id: 'tc-fcc04', b: 'FCC', tipo: 'ME', s: 'che', d: 2, k: 'tc-c9', l: ['q33'], pg: 'k-kkk', q: 'O cheque emitido no lugar onde deve ser pago tem de ser apresentado, a contar da emissão, no prazo de',
      alt: ['15 dias.', '30 dias.', '60 dias.', '90 dias.', '180 dias.'], gab: 1, com: 'Em lugares <b>diferentes</b>, o prazo dobra.', ex: ['É menor do que o prazo legal.', '', 'Vale para lugares diferentes.', 'A Lei do Cheque não traz esse prazo.', 'A Lei do Cheque não traz esse prazo.'] },
    { id: 'tc-fcc05', b: 'FCC', tipo: 'ME', s: 'che', d: 3, k: 'tc-c14', l: ['q35'], pg: 'xxxi-', q: 'A revogação ou contraordem do cheque, dada pelo emitente, só produz efeito',
      alt: ['com autorização do juiz.', 'com a concordância do banco.', 'depois do protesto do cheque.', 'antes da emissão do cheque.', 'depois de expirado o prazo de apresentação.'], gab: 4, com: 'Para impedir o pagamento <b>antes</b> disso, existe a sustação, com razão relevante de direito.', ex: ['A lei não exige.', 'O banco não julga o motivo.', 'A lei não usa esse marco.', 'A contraordem supõe cheque emitido.', ''] },
    { id: 'tc-fcc06', b: 'FCC', tipo: 'ME', s: 'dup', d: 2, k: 'tc-c13', l: ['u15'], pg: 'xx-kx', q: 'A duplicata aceita pelo comprador pode ser executada',
      alt: ['somente depois do protesto.', 'somente com prova da entrega.', 'mesmo sem protesto.', 'em até dez anos do vencimento.', 'somente contra o vendedor.'], gab: 2, com: 'A exigência de protesto e de prova da entrega vale para a duplicata <b>não aceita</b>.', ex: ['O protesto não é condição nesse caso.', 'Isso é exigido se não houver aceite.', '', 'Contra o comprador, o prazo é de três anos.', 'O comprador que aceitou é o devedor principal.'] },
    { id: 'tc-fcc07', b: 'FCC', tipo: 'ME', s: 'dup', d: 3, k: 'tc-c12', l: ['u8'], pg: '-xxkx', q: 'Sobre a duplicata, é correto afirmar que',
      alt: ['uma só não pode corresponder a mais de uma fatura.', 'pode ser emitida para qualquer tipo de dívida.', 'não admite aval.', 'prescreve, contra o comprador, em seis meses.', 'não pode ter forma eletrônica.'], gab: 0, com: 'Na venda em <b>parcelas</b>, a lei permite duplicata única ou uma série.', ex: ['', 'Ela exige venda ou serviço.', 'O pagamento pode ser garantido por aval.', 'O prazo é de três anos do vencimento.', 'A lei permite a duplicata escritural.'] },
    { id: 'tc-fcc08', b: 'FCC', tipo: 'ME', s: 'end', d: 3, k: 'tc-c16', l: ['t910'], pg: 'xxx-x', q: 'Nos termos do Código Civil, a condição a que o endossante subordine o endosso',
      alt: ['anula o título.', 'depende de aceite do banco.', 'vale se for registrada em cartório.', 'considera-se não escrita.', 'transforma o endosso em aval.'], gab: 3, com: 'O endosso deve ser <b>puro e simples</b>.', ex: ['O título continua válido.', 'Não há essa exigência.', 'A lei a considera não escrita.', '', 'Os institutos são diferentes.'] }
  ]
});
})();
