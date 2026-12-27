/* Central de Estudos — Direito Tributário › Simples Nacional. Conteúdo autoral; ids FIXOS. */
(() => {
const S = 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm';
const F = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm';
centralAdd({
  id: 'trib-simples', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'LC 123/2006, arts. 3º, 12, 13, 13-A, 16, 17, 18-A, 21, 23, 24, 28 a 30 e 41, e Constituição, art. 146, conferidos no Planalto; exemplos e questões próprios',
  resumo: [
    { t: '🏪 Quem pode ser', ini: 'o tamanho se mede pela receita bruta do ano.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tipo</th><th>Receita no ano</th></tr></thead><tbody>
      <tr><td><b>MEI</b></td><td>Até <b>R$ 81 mil</b></td></tr>
      <tr><td><b>Micro&shy;empresa</b></td><td>Até <b>R$ 360 mil</b></td></tr>
      <tr><td><b>Pequeno porte</b></td><td>Acima disso, até <b>R$ 4,8 milhões</b></td></tr></tbody></table></div>
      <p><b>Começou no meio do ano?</b> O limite é <b>proporcional</b> aos meses de atividade.</p>
      <p><b>Exemplo:</b> aberta em outubro, a empresa tem 3 meses. O limite do pequeno porte, no ano, é 4,8 milhões ÷ 12 × 3, ou <b>R$ 1,2 milhão</b>.</p>
      <p><b>Não entram na receita</b> as vendas <b>canceladas</b> e os descontos <b>incondicionais</b>.</p>` },
    { t: '🧾 O que a guia única paga', ini: 'um só documento, por mês, reúne tributos dos três níveis.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Dentro da guia</th><th>Fora da guia</th></tr></thead><tbody>
      <tr><td>IRPJ, CSLL, PIS, Cofins e IPI</td><td><b>IOF</b>, II, IE e <b>ITR</b></td></tr>
      <tr><td><b>INSS</b> da empresa, em regra</td><td>INSS do <b>empregado</b></td></tr>
      <tr><td><b>ICMS</b> e <b>ISS</b></td><td><b>FGTS</b></td></tr></tbody></table></div>
      <p><b>Limite menor para ICMS e ISS:</b> só cabem na guia até <b>R$ 3,6 milhões</b> de receita por ano.</p>
      <p><b>Tem filiais?</b> A <b>matriz</b> recolhe por todas.</p>
      <p><b>Com a reforma</b>, a empresa do Simples poderá escolher: pagar IBS e CBS na guia única <b>ou</b> por fora, pelo regime comum.</p>` },
    { t: '✍️ Opção', ini: 'entrar é escolha da empresa. Sair no meio do ano, não.', h: `
      <p><b>É opcional.</b> Feita a escolha, ela é <b>irretratável</b> para todo o ano.</p>
      <p><b>Optou?</b> Aceitou também receber <b>avisos eletrônicos</b> do Fisco, inclusive intimações. Se não abrir em <b>45 dias</b>, a consulta se considera feita.</p>
      <p><b>O MEI</b> paga valores <b>fixos</b> por mês, seja qual for a receita daquele mês.</p>
      <p><b>Preço da opção:</b></p>
      <ul><li>a empresa <b>não toma nem passa</b> crédito dos tributos da guia;</li><li>não usa <b>incentivo fiscal</b>.</li></ul>
      <p><b>Exceção no ICMS:</b> o comprador que <b>não</b> é do Simples pode ter crédito do imposto que incidiu na compra.</p>` },
    { t: '🚫 Quem não pode', ini: 'há barreiras pelo sócio, pela dívida e pela atividade.', h: `
      <p><b>Fora de qualquer benefício da lei</b>, entre outros casos:</p>
      <ul><li>tem outra <b>pessoa jurídica</b> como sócia;</li><li>é <b>filial</b> de empresa do exterior.</li></ul>
      <p><b>Fora do Simples</b>, entre outros casos:</p>
      <ul><li>tem sócio com domicílio no <b>exterior</b>;</li><li>tem o <b>governo</b> como sócio;</li><li>tem <b>dívida</b> com o INSS ou com o Fisco, sem suspensão;</li><li>gera ou distribui <b>energia</b>;</li><li>fabrica ou importa <b>automóveis</b>.</li></ul>
      <p><b>Dívida parcelada</b> não impede, porque está <b>suspensa</b>.</p>` },
    { t: '🚪 Saída e cobrança', ini: 'a empresa sai porque quer, porque deve ou porque foi retirada.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Forma</th><th>Quando</th></tr></thead><tbody>
      <tr><td><b>Por opção</b></td><td>A empresa escolhe sair</td></tr>
      <tr><td><b>Obriga&shy;tória</b></td><td>Passou do limite ou caiu em proibição</td></tr>
      <tr><td><b>De ofício</b></td><td>O Fisco retira, por não comunicar, por <b>embaraço</b> ou por sócio de fachada</td></tr></tbody></table></div>
      <p><b>Nos dois primeiros casos</b>, a própria empresa <b>comunica</b>.</p>
      <p><b>Cobrança na Justiça:</b> em regra, a dívida é inscrita na dívida ativa da <b>União</b> e cobrada pela <b>Procuradoria-Geral da Fazenda Nacional</b>, mesmo a parte de ICMS e ISS.</p>
      <p><b>Ações contra o Simples</b> também são movidas, em regra, contra a <b>União</b>.</p>` }
  ],
  bizus: ['81 mil, 360 mil, 4,8 milhões.', 'Guia única tem ICMS e ISS; não tem IOF nem FGTS.', 'Entrou, fica o ano todo.', 'Sócio empresa ou sócio no exterior: porta fechada.', 'Quem cobra é a Fazenda Nacional.'],
  jogos: [
    { id: 'hv-j1', tipo: 'liga', t: 'Microempresa ou pequeno porte?', op: ['Microempresa', 'Pequeno porte'], itens: [
      { q: 'Receita de R$ 300 mil no ano', r: 0, e: 'Fica até R$ 360 mil.' }, { q: 'Receita de R$ 2 milhões no ano', r: 1, e: 'Fica até R$ 4,8 milhões.' }] },
    { id: 'hv-j2', tipo: 'liga', t: 'Está na guia única?', op: ['Está', 'Não está'], itens: [
      { q: 'ISS', r: 0, e: 'Até o limite de R$ 3,6 milhões.' }, { q: 'IOF', r: 1, e: 'É pago à parte.' }] },
    { id: 'hv-j3', tipo: 'liga', t: 'Sobre a opção', op: ['Certo', 'Errado'], itens: [
      { q: 'A empresa pode desistir em qualquer mês', r: 1, e: 'A opção vale para o ano todo.' }, { q: 'O MEI paga valor fixo por mês', r: 0, e: 'Está no artigo 18-A.' }] },
    { id: 'hv-j4', tipo: 'liga', t: 'Pode ficar no Simples?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Padaria com dívida fiscal parcelada', r: 0, e: 'A exigibilidade está suspensa.' }, { q: 'Loja com sócio domiciliado no exterior', r: 1, e: 'É uma das proibições.' }] },
    { id: 'hv-j5', tipo: 'liga', t: 'Como ocorre a saída?', op: ['Comunicação', 'De ofício'], itens: [
      { q: 'A empresa quis sair', r: 0, e: 'Ela mesma avisa.' }, { q: 'Foi criada com sócio de fachada', r: 1, e: 'O Fisco a retira.' }] }
  ],
  fonte: {
    s3: { r: 'LC 123/2006, art. 3º, I, II e §§ 1º e 2º', u: S, t: 'I - no caso da <b>microempresa</b>, aufira, em cada ano-calendário, receita bruta igual ou inferior a <b>R$ 360.000,00</b> […]; e II - no caso de <b>empresa de pequeno porte</b>, aufira, em cada ano-calendário, receita bruta superior a R$ 360.000,00 […] e igual ou inferior a <b>R$ 4.800.000,00</b> […]. § 1º […] não incluídas as vendas <b>canceladas</b> e os descontos <b>incondicionais</b> concedidos. § 2º No caso de <b>início de atividade</b> no próprio ano-calendário, o limite a que se refere o caput deste artigo será <b>proporcional</b> ao número de meses em que a microempresa ou a empresa de pequeno porte houver exercido atividade, inclusive as frações de meses.' },
    s18: { r: 'LC 123/2006, art. 18-A, caput e § 1º', u: S, t: 'O <b>Microempreendedor Individual - MEI</b> poderá optar pelo recolhimento dos impostos e contribuições abrangidos pelo Simples Nacional em <b>valores fixos mensais</b>, independentemente da receita bruta por ele auferida no mês […]. § 1º […] considera-se MEI quem tenha auferido receita bruta, no ano-calendário anterior, de até <b>R$ 81.000,00</b> (oitenta e um mil reais) […].' },
    s13: { r: 'LC 123/2006, art. 13, caput e § 1º', u: S, t: 'O Simples Nacional implica o recolhimento mensal, mediante <b>documento único</b> de arrecadação, dos seguintes impostos e contribuições: I - […] <b>IRPJ</b>; II - […] <b>IPI</b> […]; III - […] <b>CSLL</b>; IV - […] <b>COFINS</b> […]; V - […] <b>PIS/Pasep</b> […]; VI - <b>Contribuição Patronal Previdenciária</b> - CPP […]; VII - […] <b>ICMS</b>; VIII - […] <b>ISS</b>. § 1º O recolhimento na forma deste artigo <b>não exclui</b> a incidência dos seguintes impostos ou contribuições […]: I - […] <b>IOF</b>; II - […] <b>II</b>; III - […] <b>IE</b>; IV - […] <b>ITR</b>; […] VIII - […] <b>FGTS</b>; IX - Contribuição para manutenção da Seguridade Social, relativa ao <b>trabalhador</b>; […]' },
    s13a: { r: 'LC 123/2006, arts. 13-A e 21, § 1º', u: S, t: 'Artigo 13-A. Para efeito de recolhimento do <b>ICMS e do ISS</b> no Simples Nacional, o limite máximo de que trata o inciso II do caput do artigo 3º será de <b>R$ 3.600.000,00</b> […]. Artigo 21, § 1º Na hipótese de a microempresa ou a empresa de pequeno porte possuir <b>filiais</b>, o recolhimento dos tributos do Simples Nacional dar-se-á por intermédio da <b>matriz</b>.' },
    s146: { r: 'CF, art. 146, §§ 1º, I, e 2º', u: F, t: '§ 1º […] também poderá instituir um regime <b>único</b> de arrecadação dos impostos e contribuições da União, dos Estados, do Distrito Federal e dos Municípios, observado que: I - será <b>opcional</b> para o contribuinte; […] § 2º É <b>facultado</b> ao optante pelo regime único de que trata o § 1º apurar e recolher os tributos previstos nos artigos 156-A e 195, V, <b>nos termos estabelecidos nesses artigos</b>, hipótese em que as parcelas a eles relativas não serão cobradas pelo regime único.' },
    s16: { r: 'LC 123/2006, art. 16, caput e §§ 1º-A e 1º-C', u: S, t: 'A opção pelo Simples Nacional […] dar-se-á na forma a ser estabelecida em ato do Comitê Gestor, sendo <b>irretratável para todo o ano-calendário</b>. […] § 1º-A. A opção pelo Simples Nacional implica aceitação de sistema de <b>comunicação eletrônica</b> […]. § 1º-C. A consulta […] deverá ser feita em até <b>45 (quarenta e cinco) dias</b> contados da data da disponibilização da comunicação no portal […], sob pena de ser considerada <b>automaticamente realizada</b> na data do término desse prazo.' },
    s23: { r: 'LC 123/2006, arts. 23 e 24', u: S, t: 'Artigo 23. As microempresas e as empresas de pequeno porte optantes pelo Simples Nacional <b>não farão jus à apropriação nem transferirão créditos</b> relativos a impostos ou contribuições abrangidos pelo Simples Nacional. § 1º As pessoas jurídicas […] <b>não optantes</b> pelo Simples Nacional terão <b>direito a crédito</b> correspondente ao <b>ICMS</b> incidente sobre as suas aquisições de mercadorias de microempresa ou empresa de pequeno porte optante […]. Artigo 24. As microempresas e as empresas de pequeno porte optantes pelo Simples Nacional não poderão utilizar ou destinar qualquer valor a título de <b>incentivo fiscal</b>.' },
    s34: { r: 'LC 123/2006, art. 3º, § 4º, I e II', u: S, t: 'Não poderá se beneficiar do tratamento jurídico diferenciado previsto nesta Lei Complementar, incluído o regime de que trata o artigo 12 desta Lei Complementar, para nenhum efeito legal, a pessoa jurídica: I - de cujo capital participe <b>outra pessoa jurídica</b>; II - que seja <b>filial</b>, sucursal, agência ou representação, no País, de pessoa jurídica com sede no <b>exterior</b>; […]' },
    s17: { r: 'LC 123/2006, art. 17, II, III, V, VII e VIII', u: S, t: 'Não poderão recolher os impostos e contribuições na forma do Simples Nacional a microempresa ou empresa de pequeno porte: […] II - cujo titular ou sócio seja <b>domiciliado no exterior</b>; III - de cujo capital participe entidade da <b>administração pública</b> […]; V - que possua <b>débito</b> com o Instituto Nacional do Seguro Social - INSS, ou com as Fazendas Públicas Federal, Estadual ou Municipal, cuja exigibilidade <b>não esteja suspensa</b>; […] VII - que seja geradora, transmissora, distribuidora ou comercializadora de <b>energia elétrica</b>; VIII - que exerça atividade de importação ou fabricação de <b>automóveis e motocicletas</b>; […]' },
    s28: { r: 'LC 123/2006, arts. 28 a 30', u: S, t: 'Artigo 28. A exclusão do Simples Nacional será feita <b>de ofício ou mediante comunicação</b> das empresas optantes. […] Artigo 29. A exclusão <b>de ofício</b> […] dar-se-á quando: I - verificada a <b>falta de comunicação</b> de exclusão obrigatória; II - for oferecido <b>embaraço</b> à fiscalização […]; IV - a sua constituição ocorrer por <b>interpostas pessoas</b>; […] Artigo 30. A exclusão do Simples Nacional, mediante <b>comunicação</b> […], dar-se-á: I - por <b>opção</b>; II - obrigatoriamente, quando elas incorrerem em qualquer das situações de vedação […]; IV - obrigatoriamente, quando ultrapassado, no ano-calendário, o <b>limite</b> de receita bruta […].' },
    s41: { r: 'LC 123/2006, art. 41, caput e § 2º', u: S, t: 'Os processos relativos a impostos e contribuições abrangidos pelo Simples Nacional serão ajuizados em face da <b>União</b>, que será representada em juízo pela <b>Procuradoria-Geral da Fazenda Nacional</b> […]. § 2º Os créditos tributários oriundos da aplicação desta Lei Complementar serão apurados, inscritos em <b>Dívida Ativa da União</b> e cobrados judicialmente pela Procuradoria-Geral da Fazenda Nacional […].' }
  },
  lei: [['s3', 's18'], ['s13', 's13a', 's146'], ['s16', 's23'], ['s34', 's17'], ['s28', 's41']],
  subs: [['enq', 'Quem pode ser'], ['gui', 'Tributos da guia'], ['opc', 'Opção e efeitos'], ['ved', 'Proibições'], ['sai', 'Exclusão e cobrança']],
  tec: [],
  cards: [
    { id: 'hv-c1', f: 'Limite da microempresa?', v: '<b>R$ 360 mil</b> por ano' },
    { id: 'hv-c2', f: 'Limite da empresa de pequeno porte?', v: '<b>R$ 4,8 milhões</b> por ano' },
    { id: 'hv-c3', f: 'Limite do MEI?', v: '<b>R$ 81 mil</b> por ano' },
    { id: 'hv-c4', f: 'Abriu no meio do ano. E o limite?', v: '<b>Proporcional</b> aos meses' },
    { id: 'hv-c5', f: 'Limite para ICMS e ISS na guia?', v: '<b>R$ 3,6 milhões</b>' },
    { id: 'hv-c6', f: 'O que fica fora da guia única?', v: '<b>IOF</b>, II, IE, ITR, <b>FGTS</b> e INSS do empregado' },
    { id: 'hv-c7', f: 'O que está na guia única?', v: 'IRPJ, CSLL, PIS, Cofins, IPI, INSS da empresa, <b>ICMS e ISS</b>' },
    { id: 'hv-c8', f: 'Dá para desistir no meio do ano?', v: '<b>Não</b>: vale para o ano todo' },
    { id: 'hv-c9', f: 'Como o MEI paga?', v: 'Valor <b>fixo</b> por mês' },
    { id: 'hv-c10', f: 'A empresa do Simples toma crédito?', v: '<b>Não</b>, nem usa incentivo fiscal' },
    { id: 'hv-c11', f: 'Sócia pessoa jurídica: pode Simples?', v: '<b>Não</b>' },
    { id: 'hv-c12', f: 'Dívida fiscal impede o Simples?', v: 'Sim, se <b>não</b> estiver suspensa' },
    { id: 'hv-c13', f: 'Sócio domiciliado no exterior?', v: 'Impede o <b>Simples</b>' },
    { id: 'hv-c14', f: 'Quando o Fisco exclui de ofício?', v: 'Falta de <b>comunicação</b>, embaraço ou sócio de fachada' },
    { id: 'hv-c15', f: 'Quem cobra a dívida do Simples na Justiça?', v: 'Em regra, a <b>Procuradoria-Geral da Fazenda Nacional</b>' },
    { id: 'hv-c16', f: 'IBS e CBS no Simples?', v: 'Na guia ou <b>por fora</b>, à escolha da empresa' }
  ],
  questoes: [
    { id: 'hv-ce01', b: 'Cebraspe', tipo: 'CE', s: 'enq', d: 3, k: 'hv-c4', l: ['s3'], q: 'Para a empresa que inicia atividade no meio do ano, o limite de receita é proporcional aos meses de funcionamento.', gab: 'C', com: 'As <b>frações</b> de mês também contam.' },
    { id: 'hv-ce02', b: 'Cebraspe', tipo: 'CE', s: 'gui', d: 3, k: 'hv-c7', l: ['s13'], q: 'O recolhimento pela guia única do Simples Nacional abrange tributos federais, estaduais e municipais.', gab: 'C', com: 'Entre eles, o <b>ICMS</b> e o ISS.' },
    { id: 'hv-ce03', b: 'Cebraspe', tipo: 'CE', s: 'gui', d: 3, k: 'hv-c6', l: ['s13'], pg: 'x', q: 'O FGTS é recolhido pela guia única do Simples Nacional.', gab: 'E', x: ['é recolhido', 'não é recolhido'], com: '<b>O correto seria:</b> ele é pago <b>à parte</b>, assim como o INSS descontado do empregado.' },
    { id: 'hv-ce04', b: 'Cebraspe', tipo: 'CE', s: 'opc', d: 3, k: 'hv-c8', l: ['s16'], q: 'A opção pelo Simples Nacional não pode ser desfeita, por simples vontade, durante o ano-calendário.', gab: 'C', com: 'A lei diz que ela é <b>irretratável</b>.' },
    { id: 'hv-ce05', b: 'Cebraspe', tipo: 'CE', s: 'opc', d: 3, k: 'hv-c10', l: ['s23'], pg: 'x', q: 'A empresa do Simples Nacional pode se apropriar de crédito dos tributos pagos na guia única.', gab: 'E', x: ['pode', 'não pode'], com: '<b>O correto seria:</b> ela também não usa <b>incentivo fiscal</b>.' },
    { id: 'hv-ce06', b: 'Cebraspe', tipo: 'CE', s: 'ved', d: 3, k: 'hv-c12', l: ['s17'], pg: 'i', q: 'A dívida fiscal com exigibilidade suspensa impede a empresa de ficar no Simples Nacional.', gab: 'E', x: ['com exigibilidade suspensa', 'sem exigibilidade suspensa'], com: '<b>O correto seria:</b> quem <b>parcelou</b> pode continuar.' },
    { id: 'hv-ce07', b: 'Cebraspe', tipo: 'CE', s: 'ved', d: 3, k: 'hv-c11', l: ['s34'], q: 'A empresa que tem outra pessoa jurídica como sócia não pode ingressar no Simples Nacional.', gab: 'C', com: 'Ela perde <b>todos</b> os benefícios da lei.' },
    { id: 'hv-ce08', b: 'Cebraspe', tipo: 'CE', s: 'sai', d: 3, k: 'hv-c15', l: ['s41'], pg: 'c', q: 'Em regra, a dívida do Simples Nacional é inscrita na dívida ativa de cada Município.', gab: 'E', x: ['de cada Município', 'da União'], com: '<b>O correto seria:</b> a cobrança cabe à Procuradoria-Geral da <b>Fazenda Nacional</b>.' },
    { id: 'hv-ce09', b: 'Cebraspe', tipo: 'CE', s: 'opc', d: 3, k: 'hv-c9', l: ['s18'], pg: 't', q: 'O MEI recolhe os tributos do Simples Nacional em valores proporcionais à receita de cada mês.', gab: 'E', x: ['proporcionais à receita de cada mês', 'fixos por mês'], com: '<b>O correto seria:</b> o valor <b>não muda</b> com a receita daquele mês.' },
    { id: 'hv-fgv01', b: 'FGV', tipo: 'ME', s: 'enq', d: 3, k: 'hv-c4', l: ['s3'], pg: 'cc-cc', q: 'Uma empresa foi aberta em 1º de julho e funcionou até dezembro. O limite anual do pequeno porte é de R$ 4,8 milhões. Nesse primeiro ano, o limite dela é de:',
      alt: ['R$ 400.000;', 'R$ 1.200.000;', 'R$ 2.400.000;', 'R$ 3.600.000;', 'R$ 4.800.000.'], gab: 2, com: 'São <b>seis</b> meses de atividade.', ex: ['Esse é o limite de um mês.', 'Esse seria o limite de três meses.', '', 'Esse seria o limite de nove meses.', 'Esse é o limite do ano inteiro.'] },
    { id: 'hv-fgv02', b: 'FGV', tipo: 'ME', s: 'gui', d: 3, k: 'hv-c5', l: ['s13a'], pg: 'cc-cc', q: 'Uma empresa do Simples Nacional, em atividade há anos, tem receita anual de R$ 4 milhões. Sobre a guia única, no tocante ao limite de receita, ela:',
      alt: ['pode recolher todos os tributos do regime;', 'não pode ficar no regime;', 'não pode incluir o ICMS e o ISS;', 'só pode recolher o ICMS e o ISS;', 'deve virar MEI.'], gab: 2, com: 'Há um limite <b>menor</b> para os impostos locais.', ex: ['O limite do ICMS e do ISS foi superado.', 'O limite geral é de R$ 4,8 milhões.', '', 'É o contrário.', 'O limite do MEI é bem menor.'] },
    { id: 'hv-fgv03', b: 'FGV', tipo: 'ME', s: 'ved', d: 3, k: 'hv-c13', l: ['s17'], pg: '-cccc', q: 'Ana e Beto são sócios de uma loja com receita pequena e sem dívidas. Beto passou a ter domicílio em Portugal. Em relação ao Simples Nacional, a loja:',
      alt: ['não pode permanecer, pois tem sócio domiciliado no exterior;', 'pode permanecer, pois a receita é pequena;', 'pode permanecer, se Beto for brasileiro;', 'não pode permanecer, pois lojas são proibidas;', 'pode permanecer, pagando em dobro.'], gab: 0, com: 'Olha-se o <b>domicílio</b> do sócio.', ex: ['', 'O tamanho não afasta a proibição.', 'A nacionalidade não importa.', 'O comércio é permitido.', 'Não existe essa regra.'] },
    { id: 'hv-fgv04', b: 'FGV', tipo: 'ME', s: 'sai', d: 3, k: 'hv-c14', l: ['s28'], pg: 'ccc-c', q: 'Uma empresa do Simples passou do limite anual de receita e deixou de comunicar a saída obrigatória. O Fisco descobriu. A medida prevista é:',
      alt: ['a manutenção no regime até a falência;', 'a prisão do contador;', 'a extinção da empresa;', 'a exclusão de ofício;', 'a transformação em MEI.'], gab: 3, com: 'A falta de <b>comunicação</b> é um dos motivos.', ex: ['A empresa não pode ficar.', 'A lei do Simples não prevê isso.', 'Ela só sai do regime.', '', 'A receita é alta demais.'] },
    { id: 'hv-fgv05', b: 'FGV', tipo: 'ME', s: 'opc', d: 3, k: 'hv-c10', l: ['s23'], pg: 'c-ccc', q: 'Uma indústria do regime comum comprou mercadoria de uma pequena empresa do Simples, para revender. Sobre o crédito do ICMS que incidiu nessa compra, a indústria:',
      alt: ['não tem direito, pois ninguém tem crédito nessa compra;', 'tem direito ao crédito, nos termos da lei;', 'tem direito, mas só ao crédito de ISS;', 'não tem direito, pois o ICMS não está no Simples;', 'só tem direito se também entrar no Simples.'], gab: 1, com: 'A regra ajuda a pequena empresa a <b>vender</b>.', ex: ['Há uma exceção para o ICMS.', '', 'A compra é de mercadoria.', 'Ele está na guia única.', 'É o contrário.'] },
    { id: 'hv-fgv06', b: 'FGV', tipo: 'ME', s: 'gui', d: 3, k: 'hv-c6', l: ['s13'], pg: 'cccc-', q: 'Uma empresa do Simples importou uma máquina e tomou um empréstimo. Sobre o imposto de importação e o IOF:',
      alt: ['ambos estão na guia única;', 'só o IOF está na guia única;', 'a empresa é imune aos dois;', 'só o de importação está na guia única;', 'ambos são pagos fora da guia única.'], gab: 4, com: 'Eles estão na lista dos que ficam <b>de fora</b>.', ex: ['Os dois ficam fora.', 'Ele fica fora.', 'A lei não dá essa imunidade.', 'Ele fica fora.', ''] },
    { id: 'hv-fgv07', b: 'FGV', tipo: 'ME', s: 'gui', d: 3, k: 'hv-c16', l: ['s146'], pg: 'cc-cc', q: 'Uma empresa do Simples vende muito para grandes indústrias, que querem crédito cheio de IBS e CBS. Pela Constituição, a empresa:',
      alt: ['deve sair do Simples para isso;', 'não pode pagar IBS nem CBS;', 'pode pagar os dois pelo regime comum e seguir no Simples;', 'deve pagar os dois na guia, sem escolha;', 'fica imune aos dois.'], gab: 2, com: 'A escolha é da <b>empresa</b>.', ex: ['Ela pode ficar no regime.', 'Ela é contribuinte dos dois.', '', 'A Constituição dá a opção.', 'Não há essa imunidade.'] },
    { id: 'hv-fcc01', b: 'FCC', tipo: 'ME', s: 'enq', d: 1, k: 'hv-c1', l: ['s3'], pg: 'cccc-', q: 'Considera-se microempresa a que tem receita bruta anual de até',
      alt: ['R$ 1,2 milhão.', 'R$ 3,6 milhões.', 'R$ 4,8 milhões.', 'R$ 81 mil.', 'R$ 360 mil.'], gab: 4, com: 'Acima disso, passa a ser de <b>pequeno porte</b>.', ex: ['A lei não usa esse limite.', 'Esse é o limite do ICMS e do ISS na guia.', 'Esse é o limite do pequeno porte.', 'Esse é o limite do MEI.', ''] },
    { id: 'hv-fcc02', b: 'FCC', tipo: 'ME', s: 'gui', d: 2, k: 'hv-c7', l: ['s13'], pg: '-cccc', q: 'É recolhido pela guia única do Simples Nacional',
      alt: ['o imposto de renda da pessoa jurídica.', 'o IOF.', 'o FGTS.', 'o imposto de exportação.', 'o ITR.'], gab: 0, com: 'A lista também inclui <b>PIS</b>, Cofins e CSLL.', ex: ['', 'Ele fica fora.', 'Ele fica fora.', 'Ele fica fora.', 'Ele fica fora.'] },
    { id: 'hv-fcc03', b: 'FCC', tipo: 'ME', s: 'enq', d: 2, k: 'hv-c3', l: ['s18'], pg: 'cc-cc', q: 'Para ser microempreendedor individual, a receita bruta do ano anterior deve ser de até',
      alt: ['R$ 3,6 milhões.', 'R$ 4,8 milhões.', 'R$ 81 mil.', 'R$ 180 mil.', 'R$ 360 mil.'], gab: 2, com: 'É o <b>menor</b> dos limites da lei.', ex: ['Esse é o do ICMS e do ISS na guia.', 'Esse é o do pequeno porte.', '', 'A lei não usa esse limite.', 'Esse é o da microempresa.'] },
    { id: 'hv-fcc04', b: 'FCC', tipo: 'ME', s: 'opc', d: 2, k: 'hv-c8', l: ['s16'], pg: 'ccc-c', q: 'A opção pelo Simples Nacional é',
      alt: ['obrigatória para toda pequena empresa.', 'renovada a cada mês.', 'permitida só a indústrias.', 'irretratável para todo o ano-calendário.', 'vitalícia.'], gab: 3, com: 'A empresa <b>escolhe</b> entrar.', ex: ['Ela é opcional.', 'Ela vale para o ano.', 'Comércio e serviços também podem.', '', 'A empresa pode sair.'] },
    { id: 'hv-fcc05', b: 'FCC', tipo: 'ME', s: 'ved', d: 2, k: 'hv-c11', l: ['s34'], pg: 'c-ccc', q: 'Não pode se beneficiar do tratamento diferenciado a pessoa jurídica de cujo capital participe',
      alt: ['pessoa idosa.', 'outra pessoa jurídica.', 'mais de um sócio.', 'pessoa casada.', 'ex-servidor público.'], gab: 1, com: 'A regra evita que <b>grandes grupos</b> usem o benefício.', ex: ['Não há essa proibição.', '', 'A sociedade é permitida.', 'Não há essa proibição.', 'Não há essa proibição.'] },
    { id: 'hv-fcc06', b: 'FCC', tipo: 'ME', s: 'sai', d: 2, k: 'hv-c15', l: ['s41'], pg: 'cccc-', q: 'Em regra, os créditos do Simples Nacional são cobrados judicialmente',
      alt: ['pelo Tribunal de Contas.', 'pelo Sebrae.', 'pela junta comercial.', 'pelo sindicato da categoria.', 'pela Procuradoria-Geral da Fazenda Nacional.'], gab: 4, com: 'A inscrição é na dívida ativa da <b>União</b>.', ex: ['Ele não cobra tributo.', 'Ele apoia as empresas, mas não cobra.', 'Ela cuida do registro.', 'Ele não cobra tributo.', ''] },
    { id: 'hv-fcc07', b: 'FCC', tipo: 'ME', s: 'ved', d: 2, k: 'hv-c13', l: ['s17'], pg: 'cc-cc', q: 'Não pode recolher tributos pelo Simples Nacional a empresa',
      alt: ['com três empregados.', 'que vende roupas.', 'que fabrica automóveis.', 'com débito parcelado em dia.', 'com sede alugada.'], gab: 2, com: 'Também impede a <b>dívida</b> fiscal sem suspensão.', ex: ['O número não impede.', 'O comércio é permitido.', '', 'A dívida está suspensa.', 'Isso não impede.'] },
    { id: 'hv-fcc08', b: 'FCC', tipo: 'ME', s: 'enq', d: 2, k: 'hv-c2', l: ['s3'], pg: 'cc-cc', q: 'A empresa de pequeno porte tem receita bruta anual superior a R$ 360 mil e de até',
      alt: ['R$ 1 milhão.', 'R$ 3,6 milhões.', 'R$ 4,8 milhões.', 'R$ 10 milhões.', 'R$ 81 milhões.'], gab: 2, com: 'É também o limite <b>geral</b> do Simples.', ex: ['A lei não usa esse limite.', 'Esse é o do ICMS e do ISS na guia.', '', 'A lei não usa esse limite.', 'A lei não usa esse limite.'] }
  ]
});
})();
