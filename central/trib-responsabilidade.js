/* Central de Estudos — Direito Tributário › Responsabilidade tributária. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm';
const J = 'https://processo.stj.jus.br/SCON/sumstj/toc.jsp?tipo=(SUMULA+OU+SU)&l=680&ordenacao=@NUM';
centralAdd({
  id: 'trib-responsabilidade', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'CTN, arts. 128 a 138, já com a LC 236/2026, conferidos no Planalto; Súmulas 360, 430, 435 e 554, conferidas no portal do STJ; exemplos e questões próprios',
  resumo: [
    { t: '👥 Quem é o responsável', ini: 'é quem paga sem ter praticado o fato gerador, porque a lei mandou.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Contri&shy;buinte</th><th>Respon&shy;sável</th></tr></thead><tbody>
      <tr><td><b>Fato gerador</b></td><td>Ele <b>praticou</b></td><td>Só tem <b>vínculo</b></td></tr>
      <tr><td><b>Exemplo</b></td><td>Empregado, no IR do salário</td><td>Empresa, que desconta</td></tr></tbody></table></div>
      <p><b>Duas exigências:</b> lei <b>expressa</b> e pessoa <b>vinculada</b> ao fato gerador.</p>
      <p><b>E o contribuinte?</b> A lei escolhe: ele sai da dívida ou fica como <b>reserva</b>, pagando o que faltar.</p>` },
    { t: '🏠 Bens e herança', ini: 'a dívida acompanha o bem ou a herança.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Situação</th><th>Quem responde</th></tr></thead><tbody>
      <tr><td><b>Compra</b> de imóvel</td><td>O <b>com&shy;prador</b>, salvo prova de quitação no título</td></tr>
      <tr><td><b>Leilão</b> público</td><td>A dívida sai do <b>preço</b></td></tr>
      <tr><td>Dívida <b>até a morte</b></td><td>O <b>espólio</b></td></tr>
      <tr><td>Dívida <b>até a partilha</b></td><td>Os <b>herdeiros</b> e o cônjuge meeiro</td></tr></tbody></table></div>
      <p><b>Herdeiro tem teto:</b> só responde até o valor do que <b>recebeu</b>.</p>
      <p><b>Espólio</b> é o conjunto de bens deixado por quem morreu, antes da partilha.</p>
      <p><b>No imóvel, entram:</b> impostos sobre ele, taxas de serviços ligados a ele e contribuição de melhoria.</p>` },
    { t: '🏪 Empresas', ini: 'mudar o dono ou o nome não apaga a dívida.', h: `
      <p><b>Fusão, transformação ou incorporação:</b> a empresa que resulta responde pelos tributos devidos <b>até a data do ato</b>.</p>
      <p><b>Comprou o negócio e continuou a explorá-lo?</b> Depende do vendedor:</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>O vendedor</th><th>O com&shy;prador</th></tr></thead><tbody>
      <tr><td><b>Parou</b> de vez</td><td>Responde por <b>tudo</b></td></tr>
      <tr><td><b>Seguiu</b> ou voltou em até <b>6 meses</b></td><td>Só <b>depois</b> dele</td></tr></tbody></table></div>
      <p>Voltar em <b>outro ramo</b> também conta.</p>
      <p><b>Multas entram:</b> para o STJ, a sucessora paga também as multas de fatos anteriores.</p>
      <p><b>Leilão judicial</b> na falência, ou de filial na recuperação: o comprador <b>não</b> herda a dívida. A proteção cai se ele for <b>sócio</b>, <b>parente</b> até o 4º grau ou <b>agente</b> do devedor para fraudar.</p>` },
    { t: '🧑‍💼 Terceiros', ini: 'pais, administradores e diretores podem responder por dívida alheia.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Art. 134</th><th>Art. 135</th></tr></thead><tbody>
      <tr><td><b>Causa</b></td><td>Ato ou <b>omissão</b> deles</td><td><b>Excesso</b> de poder ou <b>infração</b></td></tr>
      <tr><td><b>Quando</b></td><td>Não dá para cobrar do contri&shy;buinte</td><td>Dívida que veio desse ato</td></tr>
      <tr><td><b>Como</b></td><td>“Solida&shy;riamente”</td><td><b>Pessoal&shy;mente</b></td></tr></tbody></table></div>
      <p><b>No artigo 134</b>, das multas, só entram as de <b>mora</b>.</p>
      <p><b>A empresa só deixou de pagar?</b> Isso, sozinho, <b>não</b> alcança o sócio-gerente (Súmula 430 do STJ).</p>
      <p><b>Fechou sem avisar?</b> Presume-se dissolução <b>irregular</b>, e a cobrança pode ir ao sócio-gerente (Súmula 435).</p>` },
    { t: '🚨 Infrações', ini: 'para multar, em regra, não importa se a pessoa quis errar.', h: `
      <p><b>Só o agente responde</b> em casos como <b>crime</b> e infração em que o <b>dolo específico</b> faz parte da definição.</p>
      <p><b>Denúncia espontânea:</b> a pessoa confessa antes de ser fiscalizada.</p>
      <ul><li><b>Paga</b> o tributo, se houver, e os <b>juros</b>;</li><li><b>fica livre</b> das multas, <b>inclusive a de mora</b>.</li></ul>
      <p><b>Não vale:</b></p>
      <ul><li>depois do <b>início</b> da fiscalização sobre aquela infração;</li><li>para tributo por homologação já <b>declarado</b> e pago <b>em atraso</b> (Súmula 360 do STJ).</li></ul>
      <p><b>Novidade:</b> a menção à multa de mora entrou no texto com a <b>LC 236/2026</b>.</p>` }
  ],
  bizus: ['Contribuinte pratica; responsável é indicado pela lei.', 'Herdeiro não paga mais do que herdou.', 'Vendedor parou, comprador paga tudo; vendedor voltou, comprador espera.', 'Não pagar é uma coisa; fraudar é outra.', 'Confessou antes, pagou com juros: multa, não.'],
  jogos: [
    { id: 'zy-j1', tipo: 'liga', t: 'Contribuinte ou responsável?', op: ['Contribuinte', 'Responsável'], itens: [
      { q: 'Empresa que desconta o IR do salário do empregado', r: 1, e: 'A renda é do empregado.' }, { q: 'Dona de um carro, no IPVA', r: 0, e: 'Ela pratica o fato gerador.' }] },
    { id: 'zy-j2', tipo: 'liga', t: 'Quem responde?', op: ['Comprador', 'Espólio', 'O preço pago'], itens: [
      { q: 'IPTU atrasado de casa vendida, sem prova de quitação', r: 0, e: 'A dívida segue o imóvel.' }, { q: 'IPTU atrasado de casa arrematada em leilão', r: 2, e: 'Sai do valor do lance.' }, { q: 'Tributos do falecido até a morte', r: 1, e: 'Está no artigo 131, III.' }] },
    { id: 'zy-j3', tipo: 'liga', t: 'O comprador do negócio responde como?', op: ['Por tudo', 'Só depois do vendedor'], itens: [
      { q: 'O vendedor se aposentou e parou', r: 0, e: 'Responde integralmente.' }, { q: 'O vendedor abriu outra loja em três meses', r: 1, e: 'Voltou em menos de seis meses.' }] },
    { id: 'zy-j4', tipo: 'liga', t: 'O sócio-gerente pode responder?', op: ['Pode', 'Não, só por isso'], itens: [
      { q: 'A empresa apenas não pagou', r: 1, e: 'Súmula 430 do STJ.' }, { q: 'A empresa fechou sem avisar os órgãos', r: 0, e: 'Súmula 435 do STJ.' }] },
    { id: 'zy-j5', tipo: 'liga', t: 'A denúncia espontânea vale?', op: ['Vale', 'Não vale'], itens: [
      { q: 'Confessou e pagou antes da fiscalização', r: 0, e: 'Exclui a multa.' }, { q: 'Confessou depois de começar a fiscalização', r: 1, e: 'Já não é espontânea.' }] }
  ],
  fonte: {
    y128: { r: 'CTN, art. 128', u: C, t: '[…] a <b>lei</b> pode atribuir <b>de modo expresso</b> a responsabilidade pelo crédito tributário a <b>terceira pessoa, vinculada ao fato gerador</b> da respectiva obrigação, <b>excluindo</b> a responsabilidade do contribuinte ou atribuindo-a a êste em <b>caráter supletivo</b> do cumprimento total ou parcial da referida obrigação.' },
    y130: { r: 'CTN, art. 130', u: C, t: 'Os créditos tributários relativos a impostos cujo fato gerador seja a <b>propriedade</b>, o domínio útil ou a posse de bens <b>imóveis</b>, e bem assim os relativos a taxas pela prestação de serviços referentes a tais bens, ou a contribuições de melhoria, sub-rogam-se na pessoa dos respectivos <b>adquirentes</b>, salvo quando conste do <b>título a prova de sua quitação</b>. Parágrafo único. No caso de arrematação em <b>hasta pública</b>, a sub-rogação ocorre sôbre o respectivo <b>preço</b>.' },
    y131: { r: 'CTN, art. 131, II e III', u: C, t: 'São <b>pessoalmente responsáveis</b>: […] II - o <b>sucessor</b> a qualquer título e o cônjuge meeiro, pelos tributos devidos pelo de cujus até a data da <b>partilha ou adjudicação</b>, limitada esta responsabilidade ao <b>montante do quinhão</b> do legado ou da meação; III - o <b>espólio</b>, pelos tributos devidos pelo de cujus até a data da <b>abertura da sucessão</b>.' },
    y132: { r: 'CTN, art. 132', u: C, t: 'A pessoa jurídica de direito privado que resultar de <b>fusão, transformação ou incorporação</b> de outra ou em outra é responsável pelos tributos devidos <b>até à data do ato</b> pelas pessoas jurídicas de direito privado fusionadas, transformadas ou incorporadas.' },
    y133: { r: 'CTN, art. 133, caput, I e II', u: C, t: 'A pessoa natural ou jurídica de direito privado que adquirir de outra […] fundo de comércio ou <b>estabelecimento</b> comercial, industrial ou profissional, e <b>continuar a respectiva exploração</b> […], responde pelos tributos, relativos ao fundo ou estabelecimento adquirido, devidos até à data do ato: I - <b>integralmente</b>, se o alienante <b>cessar</b> a exploração […]; II - <b>subsidiàriamente</b> com o alienante, se êste <b>prosseguir</b> na exploração ou iniciar <b>dentro de seis meses</b> a contar da data da alienação, nova atividade no mesmo ou em <b>outro ramo</b> […].' },
    y133b: { r: 'CTN, art. 133, §§ 1º e 2º', u: C, t: '§ 1º O disposto no caput deste artigo <b>não se aplica</b> na hipótese de <b>alienação judicial</b>: I – em processo de <b>falência</b>; II – de <b>filial ou unidade produtiva isolada</b>, em processo de recuperação judicial. § 2º Não se aplica o disposto no § 1º deste artigo quando o adquirente for: I – <b>sócio</b> […]; II – <b>parente</b>, em linha reta ou colateral até o 4º (quarto) grau […]; ou III – identificado como <b>agente</b> do falido ou do devedor em recuperação judicial com o objetivo de <b>fraudar</b> a sucessão tributária.' },
    y134: { r: 'CTN, art. 134', u: C, t: 'Nos casos de <b>impossibilidade</b> de exigência do cumprimento da obrigação principal pelo contribuinte, respondem <b>solidàriamente</b> com êste nos atos em que <b>intervierem</b> ou pelas <b>omissões</b> de que forem responsáveis: I - os pais, pelos tributos devidos por seus filhos menores; II - os tutores e curadores […]; III - os administradores de bens de terceiros […]; IV - o inventariante […]; VII - os sócios, no caso de liquidação de sociedade de pessoas. Parágrafo único. O disposto neste artigo só se aplica, em matéria de penalidades, às de <b>caráter moratório</b>.' },
    y135: { r: 'CTN, art. 135', u: C, t: 'São <b>pessoalmente responsáveis</b> pelos créditos correspondentes a obrigações tributárias resultantes de atos praticados com <b>excesso de podêres</b> ou <b>infração de lei, contrato social ou estatutos</b>: I - as pessoas referidas no artigo anterior; II - os <b>mandatários, prepostos e empregados</b>; III - os <b>diretores, gerentes ou representantes</b> de pessoas jurídicas de direito privado.' },
    y136: { r: 'CTN, art. 136', u: C, t: 'Salvo disposição de lei em contrário, a responsabilidade por infrações da legislação tributária <b>independe da intenção</b> do agente ou do responsável e da <b>efetividade, natureza e extensão dos efeitos</b> do ato.' },
    y138: { r: 'CTN, art. 138 (LC 236/2026)', u: C, t: 'A responsabilidade é excluída, <b>inclusive em relação à multa de mora</b>, pela <b>denúncia espontânea</b> da infração, acompanhada, se for o caso, do pagamento do <b>tributo devido e dos juros de mora</b>, ou do depósito da importância arbitrada pela autoridade administrativa, quando o montante do tributo dependa de apuração. Parágrafo único. Não se considera espontânea a denúncia apresentada <b>após o início</b> de qualquer procedimento administrativo ou medida de fiscalização, <b>relacionados com a infração</b>.' },
    y430: { r: 'STJ, Súmulas 430 e 435', u: J, t: 'Súmula 430: O <b>inadimplemento</b> da obrigação tributária pela sociedade <b>não gera, por si só</b>, a responsabilidade solidária do sócio-gerente. Súmula 435: Presume-se <b>dissolvida irregularmente</b> a empresa que deixar de funcionar no seu domicílio fiscal, <b>sem comunicação</b> aos órgãos competentes, legitimando o <b>redirecionamento</b> da execução fiscal para o sócio-gerente.' },
    y554: { r: 'STJ, Súmula 554', u: J, t: 'Na hipótese de sucessão empresarial, a responsabilidade da sucessora abrange não apenas os <b>tributos</b> devidos pela sucedida, mas também as <b>multas moratórias ou punitivas</b> referentes a fatos geradores ocorridos <b>até a data da sucessão</b>.' },
    y360: { r: 'STJ, Súmula 360', u: J, t: 'O benefício da denúncia espontânea <b>não se aplica</b> aos tributos sujeitos a lançamento por <b>homologação</b> regularmente <b>declarados</b>, mas pagos <b>a destempo</b>.' }
  },
  lei: [['y128'], ['y130', 'y131'], ['y132', 'y133', 'y133b', 'y554'], ['y134', 'y135', 'y430'], ['y136', 'y138', 'y360']],
  subs: [['con', 'Quem é o responsável'], ['suc', 'Bens e herança'], ['emp', 'Sucessão de empresas'], ['ter', 'Terceiros'], ['inf', 'Infrações e denúncia espontânea']],
  tec: [],
  cards: [
    { id: 'zy-c1', f: 'Quem pode virar responsável?', v: 'Terceiro <b>vinculado</b> ao fato gerador, por <b>lei expressa</b>' },
    { id: 'zy-c2', f: 'Imóvel vendido com imposto atrasado?', v: 'O <b>comprador</b> responde' },
    { id: 'zy-c3', f: 'Quando o comprador do imóvel não responde?', v: 'Se o título trouxer <b>prova de quitação</b>' },
    { id: 'zy-c4', f: 'Imóvel arrematado em leilão público?', v: 'A dívida sai do <b>preço</b>' },
    { id: 'zy-c5', f: 'Até quanto o herdeiro responde?', v: 'Até o que <b>recebeu</b>' },
    { id: 'zy-c6', f: 'Tributos do falecido até a morte?', v: 'Responde o <b>espólio</b>' },
    { id: 'zy-c7', f: 'Fusão ou incorporação: o que a sucessora paga?', v: 'Tributos <b>até a data do ato</b> e também as <b>multas</b>' },
    { id: 'zy-c8', f: 'Comprou o negócio, e o vendedor parou?', v: 'Comprador responde por <b>tudo</b>' },
    { id: 'zy-c9', f: 'E se o vendedor voltou em até 6 meses?', v: 'Comprador só responde <b>depois</b> dele' },
    { id: 'zy-c10', f: 'Compra em leilão judicial da falência?', v: '<b>Não</b> herda a dívida<br>Salvo sócio, parente ou agente do devedor' },
    { id: 'zy-c11', f: 'Pais e administradores (art. 134): limites?', v: '• Se <b>não der</b> para cobrar do contribuinte<br>• Multa: só a de <b>mora</b>' },
    { id: 'zy-c12', f: 'Quando o diretor responde pessoalmente?', v: '<b>Excesso de poder</b> ou infração de lei, contrato ou estatuto' },
    { id: 'zy-c13', f: 'Só não pagar alcança o sócio-gerente?', v: '<b>Não</b>' },
    { id: 'zy-c14', f: 'Empresa fechou sem avisar os órgãos?', v: 'Dissolução <b>irregular</b> presumida<br>A cobrança pode ir ao sócio-gerente' },
    { id: 'zy-c15', f: 'Infração tributária depende de intenção?', v: 'Em regra, <b>não</b>' },
    { id: 'zy-c16', f: 'Denúncia espontânea: paga o quê?', v: '<b>Tributo e juros</b><br>Sem multa, nem a de mora' },
    { id: 'zy-c17', f: 'Quando a denúncia espontânea não vale?', v: '• Fiscalização já <b>iniciada</b><br>• Tributo <b>declarado</b> e pago em atraso' }
  ],
  questoes: [
    { id: 'zy-ce01', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 2, k: 'zy-c1', l: ['y128'], pg: 'c', q: 'A responsabilidade de terceiro pelo crédito tributário pode ser criada por contrato entre particulares.', gab: 'E', x: ['contrato entre particulares', 'lei, de modo expresso'], com: '<b>O correto seria:</b> o CTN exige a <b>lei</b> e o vínculo com o fato gerador.' },
    { id: 'zy-ce02', b: 'Cebraspe', tipo: 'CE', s: 'suc', d: 3, k: 'zy-c4', l: ['y130'], q: 'Na arrematação de imóvel em hasta pública, a dívida de IPTU recai sobre o preço pago.', gab: 'C', com: 'Assim, ela <b>não passa</b> ao arrematante.' },
    { id: 'zy-ce03', b: 'Cebraspe', tipo: 'CE', s: 'suc', d: 3, k: 'zy-c5', l: ['y131'], q: 'O herdeiro responde pelos tributos devidos pelo falecido até o limite do quinhão que recebeu.', gab: 'C', com: 'Ele não usa o <b>patrimônio próprio</b> além disso.' },
    { id: 'zy-ce04', b: 'Cebraspe', tipo: 'CE', s: 'emp', d: 3, k: 'zy-c7', l: ['y554'], pg: 'x', q: 'Segundo o STJ, a empresa sucessora não responde pelas multas relativas a fatos geradores anteriores à sucessão.', gab: 'E', x: ['não responde', 'também responde'], com: '<b>O correto seria:</b> a Súmula 554 inclui as multas <b>moratórias e punitivas</b>.' },
    { id: 'zy-ce05', b: 'Cebraspe', tipo: 'CE', s: 'emp', d: 3, k: 'zy-c10', l: ['y133b'], pg: 'x', q: 'Quem compra uma filial em leilão judicial da recuperação, sem ligação com o devedor, responde pelos tributos antigos dela.', gab: 'E', x: ['responde', 'não responde'], com: '<b>O correto seria:</b> a lei <b>protege</b> esse comprador para facilitar a venda.' },
    { id: 'zy-ce06', b: 'Cebraspe', tipo: 'CE', s: 'ter', d: 3, k: 'zy-c13', l: ['y430'], q: 'A falta de pagamento do tributo pela sociedade, por si só, não torna o sócio-gerente responsável.', gab: 'C', com: 'É a <b>Súmula 430</b> do STJ.' },
    { id: 'zy-ce07', b: 'Cebraspe', tipo: 'CE', s: 'ter', d: 3, k: 'zy-c14', l: ['y430'], q: 'A empresa que deixa de funcionar no domicílio fiscal sem comunicar os órgãos competentes é presumida dissolvida de forma irregular.', gab: 'C', com: 'Com isso, a execução pode ser <b>redirecionada</b> ao sócio-gerente.' },
    { id: 'zy-ce08', b: 'Cebraspe', tipo: 'CE', s: 'inf', d: 3, k: 'zy-c15', l: ['y136'], pg: 'x', q: 'Em regra, a responsabilidade por infração tributária depende da intenção do agente.', gab: 'E', x: ['depende', 'não depende'], com: '<b>O correto seria:</b> a lei pode prever o <b>contrário</b>, mas essa não é a regra.' },
    { id: 'zy-ce09', b: 'Cebraspe', tipo: 'CE', s: 'inf', d: 3, k: 'zy-c17', l: ['y138'], pg: 'i', q: 'A denúncia é espontânea quando apresentada depois do início da fiscalização relacionada com a infração.', gab: 'E', x: ['depois', 'antes'], com: '<b>O correto seria:</b> iniciada a fiscalização, a confissão <b>perde</b> esse efeito.' },
    { id: 'zy-fgv01', b: 'FGV', tipo: 'ME', s: 'suc', d: 3, k: 'zy-c2', l: ['y130'], pg: 'c-ccc', q: 'Caio comprou uma casa com IPTU atrasado. O título da compra não trazia prova de quitação do imposto. O Município pode cobrar essa dívida:',
      alt: ['de ninguém, pois a venda apagou a dívida;', 'de Caio, pois ele adquiriu o imóvel;', 'só do cartório;', 'de Caio, mas só pela metade;', 'de Caio, só se ele tiver prometido pagar.'], gab: 1, com: 'A dívida <b>acompanha</b> o imóvel.', ex: ['A venda não extingue o crédito.', '', 'O CTN aponta o comprador.', 'Não há essa divisão.', 'A lei já o torna responsável.'] },
    { id: 'zy-fgv02', b: 'FGV', tipo: 'ME', s: 'emp', d: 3, k: 'zy-c9', l: ['y133'], pg: 'cccc-', q: 'Rui vendeu sua padaria a Bia, que continuou o negócio. Quatro meses depois, Rui abriu uma loja de roupas. Pelos tributos antigos da padaria, Bia responde:',
      alt: ['integralmente, pois Rui mudou de ramo;', 'por nada, pois a dívida é de Rui;', 'só pelas multas;', 'junto com Rui, em partes iguais;', 'depois de Rui, de modo subsidiário.'], gab: 4, com: 'Voltar em <b>outro ramo</b> também conta.', ex: ['O CTN aceita qualquer ramo.', 'A compradora também responde.', 'Ela responde pelos tributos.', 'A lei cria uma ordem, e não uma divisão.', ''] },
    { id: 'zy-fgv03', b: 'FGV', tipo: 'ME', s: 'emp', d: 3, k: 'zy-c8', l: ['y133'], pg: 'cc-cc', q: 'Leo vendeu sua oficina a Nina, que seguiu com o mesmo negócio. Leo se aposentou e nunca mais exerceu atividade empresarial. Pelos tributos devidos até a venda, Nina responde:',
      alt: ['só depois de Leo;', 'só se tiver mudado o nome da oficina;', 'integralmente;', 'por nada, pois comprou de boa-fé;', 'até metade do preço pago.'], gab: 2, com: 'O vendedor <b>cessou</b> a atividade.', ex: ['Isso valeria se ele tivesse voltado em até seis meses.', 'O nome não importa.', '', 'A boa-fé não afasta a sucessão.', 'Não existe esse limite.'] },
    { id: 'zy-fgv04', b: 'FGV', tipo: 'ME', s: 'ter', d: 3, k: 'zy-c12', l: ['y135'], pg: '-cccc', q: 'O diretor de uma sociedade fez uma operação proibida pelo contrato social, e dela nasceu uma dívida tributária. Por essa dívida, o diretor:',
      alt: ['responde pessoalmente;', 'não responde, pois agiu pela sociedade;', 'responde só pela multa de mora;', 'só responde se for sócio;', 'só responde se houver condenação criminal.'], gab: 0, com: 'Houve <b>infração</b> ao contrato social.', ex: ['', 'O artigo 135 alcança quem viola o contrato social.', 'Esse limite é do artigo 134.', 'O cargo de diretor basta.', 'O CTN não exige isso.'] },
    { id: 'zy-fgv05', b: 'FGV', tipo: 'ME', s: 'inf', d: 3, k: 'zy-c16', l: ['y138'], pg: 'ccc-c', q: 'Uma empresa percebeu que não havia declarado nem pago um tributo. Antes de qualquer fiscalização, confessou a falta e pagou o tributo com juros de mora. Pelo CTN atual, ela deve pagar também:',
      alt: ['a multa de mora;', 'a multa punitiva;', 'as duas multas pela metade;', 'nenhuma multa;', 'a multa de mora, se o Fisco pedir.'], gab: 3, com: 'A LC 236/2026 deixou isso <b>escrito</b>.', ex: ['O texto atual a exclui.', 'A denúncia espontânea a exclui.', 'Não há essa redução.', '', 'O pedido não muda a regra.'] },
    { id: 'zy-fgv06', b: 'FGV', tipo: 'ME', s: 'inf', d: 3, k: 'zy-c17', l: ['y360'], pg: 'c-ccc', q: 'Uma empresa declarou corretamente um tributo sujeito a homologação, mas só o pagou dois meses depois do vencimento, sem fiscalização. Pela Súmula 360 do STJ, a denúncia espontânea:',
      alt: ['vale, pois não houve fiscalização;', 'não vale, pois o tributo já estava declarado;', 'vale, se os juros forem pagos;', 'não vale, pois só existe para taxas;', 'vale só para a multa de mora.'], gab: 1, com: 'O Fisco <b>já sabia</b> da dívida pela declaração.', ex: ['A declaração anterior a afasta.', '', 'Os juros não bastam nesse caso.', 'Ela não se limita a taxas.', 'A súmula afasta o benefício inteiro.'] },
    { id: 'zy-fgv07', b: 'FGV', tipo: 'ME', s: 'suc', d: 3, k: 'zy-c6', l: ['y131'], pg: 'cccc-', q: 'Dora morreu e deixou tributos devidos até a data da morte. Os bens ainda não foram partilhados. Por esses tributos, responde pessoalmente:',
      alt: ['o filho mais velho;', 'ninguém, pois a morte extingue o tributo;', 'o cartório do inventário;', 'cada herdeiro, sem limite;', 'o espólio.'], gab: 4, com: 'A <b>partilha</b> ainda não aconteceu.', ex: ['A idade não define a responsabilidade.', 'A dívida passa ao espólio.', 'Ele não sucede a pessoa falecida.', 'O herdeiro tem limite, e a dívida até a morte é do espólio.', ''] },
    { id: 'zy-fcc01', b: 'FCC', tipo: 'ME', s: 'con', d: 2, k: 'zy-c1', l: ['y128'], pg: 'cc-cc', q: 'A lei pode atribuir a responsabilidade pelo crédito tributário a terceira pessoa',
      alt: ['escolhida pelo contribuinte.', 'sorteada entre os vizinhos.', 'vinculada ao fato gerador da obrigação.', 'sem relação com o fato.', 'indicada por decreto do prefeito.'], gab: 2, com: 'Sem esse <b>vínculo</b>, a escolha seria arbitrária.', ex: ['A escolha é da lei.', 'O CTN exige vínculo.', '', 'O CTN exige vínculo.', 'É preciso lei.'] },
    { id: 'zy-fcc02', b: 'FCC', tipo: 'ME', s: 'suc', d: 2, k: 'zy-c3', l: ['y130'], pg: '-cccc', q: 'O comprador do imóvel não responde pelo imposto anterior quando',
      alt: ['constar do título a prova de quitação.', 'o vendedor for parente dele.', 'a compra for à vista.', 'o imóvel estiver vazio.', 'ele não souber da dívida.'], gab: 0, com: 'É a <b>exceção</b> do artigo 130.', ex: ['', 'O parentesco não importa.', 'A forma de pagar não importa.', 'O uso não importa.', 'O desconhecimento não o livra.'] },
    { id: 'zy-fcc03', b: 'FCC', tipo: 'ME', s: 'emp', d: 2, k: 'zy-c7', l: ['y132'], pg: 'ccc-c', q: 'A pessoa jurídica que resulta de fusão responde pelos tributos das empresas fundidas devidos',
      alt: ['nos dez anos seguintes.', 'somente depois do ato.', 'apenas no mês do ato.', 'até a data do ato.', 'apenas em caso de fraude.'], gab: 3, com: 'Vale também para <b>transformação</b> e incorporação.', ex: ['O marco é a data do ato.', 'São os anteriores.', 'Não há esse limite.', '', 'A fraude não é exigida.'] },
    { id: 'zy-fcc04', b: 'FCC', tipo: 'ME', s: 'ter', d: 2, k: 'zy-c11', l: ['y134'], pg: 'c-ccc', q: 'Os pais respondem pelos tributos devidos pelos filhos menores, nos atos em que intervierem,',
      alt: ['em qualquer situação.', 'quando for impossível exigir o pagamento do contribuinte.', 'somente se o filho concordar.', 'antes dos próprios filhos.', 'somente se morarem com eles.'], gab: 1, com: 'O texto fala em solidariedade, mas exige essa <b>condição</b>.', ex: ['Há uma condição na lei.', '', 'A lei não exige isso.', 'Primeiro se tenta cobrar do contribuinte.', 'A lei não exige isso.'] },
    { id: 'zy-fcc05', b: 'FCC', tipo: 'ME', s: 'ter', d: 2, k: 'zy-c11', l: ['y134'], pg: 'cccc-', q: 'Na responsabilidade de terceiros do artigo 134 do CTN, as penalidades alcançadas são as de caráter',
      alt: ['criminal.', 'educativo.', 'punitivo.', 'disciplinar.', 'moratório.'], gab: 4, com: 'Está no <b>parágrafo único</b>.', ex: ['O parágrafo não as inclui.', 'O CTN não usa essa classe.', 'Elas ficam fora.', 'Elas são dos servidores.', ''] },
    { id: 'zy-fcc06', b: 'FCC', tipo: 'ME', s: 'inf', d: 2, k: 'zy-c16', l: ['y138'], pg: 'cc-cc', q: 'A denúncia espontânea da infração deve ser acompanhada, se for o caso, do pagamento',
      alt: ['só da multa punitiva.', 'de metade do tributo.', 'do tributo devido e dos juros de mora.', 'só dos juros de mora.', 'do dobro do tributo.'], gab: 2, com: 'O que ela afasta são as <b>multas</b>.', ex: ['As multas ficam excluídas.', 'O pagamento é do tributo devido.', '', 'O tributo também é pago.', 'O CTN não prevê isso.'] },
    { id: 'zy-fcc07', b: 'FCC', tipo: 'ME', s: 'ter', d: 1, k: 'zy-c12', l: ['y135'], pg: '-cccc', q: 'Os diretores de pessoa jurídica de direito privado são pessoalmente responsáveis pelas obrigações tributárias resultantes de atos praticados com',
      alt: ['excesso de poderes ou infração de lei.', 'autorização da assembleia.', 'prejuízo comercial.', 'atraso na entrega de mercadorias.', 'respeito ao estatuto.'], gab: 0, com: 'Também entra a infração de <b>contrato social</b> ou estatuto.', ex: ['', 'O ato autorizado e regular não gera isso.', 'Ter prejuízo não é infração.', 'Isso é do contrato com o cliente.', 'A responsabilidade vem da violação.'] },
    { id: 'zy-fcc08', b: 'FCC', tipo: 'ME', s: 'emp', d: 2, k: 'zy-c10', l: ['y133b'], pg: 'ccc-c', q: 'Mesmo na venda judicial em processo de falência, responde pelos tributos o comprador que for',
      alt: ['empresa do mesmo ramo.', 'credor sem parentesco com o falido.', 'empresa de outro Estado.', 'sócio da sociedade falida.', 'pessoa natural.'], gab: 3, com: 'A lei quer evitar <b>fraude</b>.', ex: ['O ramo não importa.', 'Ele não está na lista.', 'O lugar não importa.', '', 'Isso não basta.'] }
  ]
});
})();
