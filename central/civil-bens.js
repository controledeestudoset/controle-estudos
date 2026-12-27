/* Central de Estudos — Direito Civil › Domicílio e bens. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm';
centralAdd({
  id: 'civil-bens', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Código Civil, arts. 70 a 103, conferidos no Planalto; situações próprias',
  resumo: [
    { t: '🏠 Domicílio', ini: 'é o lugar onde a pessoa pode ser encontrada para fins jurídicos.', h: `
      <p><b>Pessoa natural:</b> onde ela tem <b>residência com ânimo definitivo</b>, isto é, com intenção de ficar.</p>
      <ul><li><b>Várias residências</b>, em que viva alternadamente: <b>qualquer uma</b> serve.</li><li><b>Sem residência habitual:</b> o lugar onde for <b>encontrada</b>.</li><li><b>Profissão:</b> o local de trabalho também é domicílio, para os assuntos dela.</li></ul>
      <p><b>Domicílio necessário</b> é o que a lei impõe:</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Quem</th><th>Onde</th></tr></thead><tbody>
      <tr><td><b>Incapaz</b></td><td>O do representante ou assistente</td></tr>
      <tr><td><b>Servidor público</b></td><td>Onde trabalha de forma permanente</td></tr>
      <tr><td><b>Militar</b></td><td>Onde serve</td></tr>
      <tr><td><b>Marítimo</b></td><td>Onde o navio está <b>matriculado</b></td></tr>
      <tr><td><b>Preso</b></td><td>Onde <b>cumpre a sentença</b></td></tr></tbody></table></div>
      <p><b>Empresa com vários estabelecimentos:</b> cada um é domicílio para os atos <b>nele praticados</b>.</p>` },
    { t: '🧱 Imóveis e móveis', ini: 'imóvel é o solo e o que se prende a ele. Alguns casos, porém, são definidos pela lei.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Imóvel por lei</th><th>Móvel por lei</th></tr></thead><tbody>
      <tr><td>Direitos reais sobre <b>imóveis</b></td><td>Direitos reais sobre <b>móveis</b></td></tr>
      <tr><td>Direito à <b>sucessão aberta</b> (a herança)</td><td><b>Energia</b> com valor econômico</td></tr>
      <tr><td></td><td>Direitos pessoais de caráter <b>patrimonial</b></td></tr></tbody></table></div>
      <p><b>Materiais de construção:</b></p>
      <ul><li>ainda não usados: <b>móveis</b>;</li><li>vindos de <b>demolição</b>: móveis;</li><li>tirados <b>por um tempo</b> do prédio, para voltar a ele: <b>imóveis</b>.</li></ul>` },
    { t: '🔢 Fungíveis, consumíveis e divisíveis', ini: 'cada classificação faz uma pergunta diferente sobre o mesmo bem.', h: `
      <ul><li><b>Fungível:</b> móvel que se <b>troca por outro igual</b>. Ex.: um saco de arroz.</li><li><b>Consumível:</b> móvel que se <b>destrói com o uso</b>. O bem posto <b>à venda</b> também conta.</li><li><b>Divisível:</b> pode ser fracionado sem perder a substância, muito valor ou a utilidade.</li></ul>
      <p><b>Bem divisível pode virar indivisível</b> por <b>lei</b> ou por <b>vontade das partes</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Universalidade</th><th>O que reúne</th></tr></thead><tbody>
      <tr><td><b>De fato</b></td><td><b>Bens</b> da mesma pessoa, com um só destino. Ex.: biblioteca</td></tr>
      <tr><td><b>De direito</b></td><td><b>Relações jurídicas</b> com valor econômico. Ex.: patrimônio</td></tr></tbody></table></div>` },
    { t: '🔗 Principal, acessório e benfeitorias', ini: 'o bem principal existe sozinho. O acessório depende dele.', h: `
      <p><b>Pertença:</b> serve a outro bem de modo <b>duradouro</b>, mas não é parte dele. Ex.: o trator da fazenda.</p>
      <p>Quem negocia o principal <b>não leva a pertença</b>, salvo se a lei, a vontade ou as circunstâncias indicarem o contrário.</p>
      <p><b>Frutos e produtos:</b> podem ser negociados <b>antes de separados</b> do principal.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Benfeitoria</th><th>Para que serve</th></tr></thead><tbody>
      <tr><td><b>Necessária</b></td><td><b>Conservar</b> o bem</td></tr>
      <tr><td><b>Útil</b></td><td><b>Aumentar ou facilitar</b> o uso</td></tr>
      <tr><td><b>Voluptuária</b></td><td>Dar <b>prazer</b>, mesmo que custe caro</td></tr></tbody></table></div>
      <p><b>Acréscimo natural</b>, sem ação humana, <b>não é</b> benfeitoria.</p>` },
    { t: '🏛️ Bens públicos', ini: 'são os que pertencem às pessoas jurídicas de direito público interno.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tipo</th><th>Exemplo</th><th>Pode vender?</th></tr></thead><tbody>
      <tr><td><b>Uso comum do povo</b></td><td>Rua, praça, mar</td><td>Não, enquanto mantiver a qualificação</td></tr>
      <tr><td><b>Uso especial</b></td><td>Prédio de repartição</td><td>Não, enquanto mantiver a qualificação</td></tr>
      <tr><td><b>Dominical</b></td><td>Terreno público sem uso</td><td><b>Sim</b>, conforme a lei</td></tr></tbody></table></div>
      <p><b>Usucapião:</b> não atinge <b>nenhum</b> bem público, nem o dominical.</p>
      <p><b>Uso comum:</b> pode ser <b>gratuito ou pago</b>, conforme a lei.</p>` }
  ],
  bizus: ['Domicílio é casa com intenção de ficar.', 'Herança é imóvel, até a de um carro.', 'Troca por igual? Fungível. Acaba no uso? Consumível.', 'Vendeu a fazenda? O trator não vai junto.', 'Dominical se vende, mas não se usucape.'],
  jogos: [
    { id: 'xb-j1', tipo: 'liga', t: 'Onde é o domicílio?', op: ['Onde for encontrada', 'Onde cumpre a sentença'], itens: [
      { q: 'Artista de circo sem residência habitual', r: 0, e: 'Falta residência habitual.' }, { q: 'Preso condenado', r: 1, e: 'É domicílio necessário.' }] },
    { id: 'xb-j2', tipo: 'liga', t: 'Móvel ou imóvel?', op: ['Móvel', 'Imóvel'], itens: [
      { q: 'Energia elétrica', r: 0, e: 'Tem valor econômico.' }, { q: 'Direito à herança aberta', r: 1, e: 'A lei o considera imóvel.' }, { q: 'Tijolos de uma demolição', r: 0, e: 'Voltaram a ser móveis.' }] },
    { id: 'xb-j3', tipo: 'liga', t: 'De fato ou de direito?', op: ['De fato', 'De direito'], itens: [
      { q: 'Biblioteca', r: 0, e: 'Reúne livros da mesma pessoa.' }, { q: 'Patrimônio', r: 1, e: 'Reúne relações jurídicas.' }] },
    { id: 'xb-j4', tipo: 'liga', t: 'Qual é a benfeitoria?', op: ['Necessária', 'Útil', 'Voluptuária'], itens: [
      { q: 'Conserto do telhado que ameaçava cair', r: 0, e: 'Conserva o bem.' }, { q: 'Construção de garagem', r: 1, e: 'Facilita o uso.' }, { q: 'Fonte decorativa no jardim', r: 2, e: 'Só embeleza.' }] },
    { id: 'xb-j5', tipo: 'liga', t: 'Qual é o bem público?', op: ['Uso comum', 'Uso especial', 'Dominical'], itens: [
      { q: 'Praça', r: 0, e: 'Todos podem usar.' }, { q: 'Prédio da secretaria', r: 1, e: 'Serve a um serviço público.' }, { q: 'Terreno público sem destinação', r: 2, e: 'É só patrimônio do ente.' }] }
  ],
  fonte: {
    d70: { r: 'Código Civil, arts. 70 a 73 (caputs) e 75, § 1º', u: C, t: 'Artigo 70. O domicílio da pessoa natural é o lugar onde ela estabelece a sua <b>residência com ânimo definitivo</b>.<br>Artigo 71. Se, porém, a pessoa natural tiver <b>diversas residências</b>, onde, alternadamente, viva, considerar-se-á domicílio seu <b>qualquer delas</b>.<br>Artigo 72. É também domicílio da pessoa natural, quanto às relações concernentes à <b>profissão</b>, o lugar onde esta é exercida.<br>Artigo 73. Ter-se-á por domicílio da pessoa natural, que <b>não tenha residência habitual</b>, o lugar onde for <b>encontrada</b>.<br>Artigo 75 […] § 1º Tendo a pessoa jurídica diversos <b>estabelecimentos</b> em lugares diferentes, <b>cada um deles</b> será considerado domicílio para os atos nele praticados.' },
    d76: { r: 'Código Civil, art. 76', u: C, t: 'Artigo 76. Têm <b>domicílio necessário</b> o incapaz, o servidor público, o militar, o marítimo e o preso.<br>Parágrafo único. O domicílio do <b>incapaz</b> é o do seu representante ou assistente; o do <b>servidor público</b>, o lugar em que exercer permanentemente suas funções; o do <b>militar</b>, onde servir, e, sendo da Marinha ou da Aeronáutica, a sede do comando a que se encontrar imediatamente subordinado; o do <b>marítimo</b>, onde o navio estiver matriculado; e o do <b>preso</b>, o lugar em que cumprir a sentença.' },
    b79: { r: 'Código Civil, arts. 79 a 81', u: C, t: 'Artigo 79. São bens imóveis o <b>solo</b> e tudo quanto se lhe <b>incorporar</b> natural ou artificialmente.<br>Artigo 80. Consideram-se <b>imóveis para os efeitos legais</b>: I - os direitos reais sobre imóveis e as ações que os asseguram; II - o direito à <b>sucessão aberta</b>.<br>Artigo 81. <b>Não perdem o caráter de imóveis</b>: I - as edificações que, separadas do solo, mas conservando a sua unidade, forem removidas para outro local; II - os materiais <b>provisoriamente separados</b> de um prédio, para nele se reempregarem.' },
    b83: { r: 'Código Civil, arts. 83 e 84', u: C, t: 'Artigo 83. Consideram-se <b>móveis para os efeitos legais</b>: I - as <b>energias</b> que tenham valor econômico; II - os direitos reais sobre objetos móveis e as ações correspondentes; III - os direitos <b>pessoais de caráter patrimonial</b> e respectivas ações.<br>Artigo 84. Os materiais destinados a alguma construção, <b>enquanto não forem empregados</b>, conservam sua qualidade de móveis; <b>readquirem</b> essa qualidade os provenientes da <b>demolição</b> de algum prédio.' },
    b85: { r: 'Código Civil, arts. 85 a 88', u: C, t: 'Artigo 85. São <b>fungíveis</b> os móveis que podem substituir-se por outros da <b>mesma espécie, qualidade e quantidade</b>.<br>Artigo 86. São <b>consumíveis</b> os bens móveis cujo uso importa <b>destruição imediata</b> da própria substância, sendo também considerados tais os <b>destinados à alienação</b>.<br>Artigo 87. Bens <b>divisíveis</b> são os que se podem fracionar sem alteração na sua substância, diminuição considerável de valor, ou prejuízo do uso a que se destinam.<br>Artigo 88. Os bens naturalmente divisíveis podem tornar-se <b>indivisíveis</b> por determinação da <b>lei</b> ou por <b>vontade das partes</b>.' },
    b90: { r: 'Código Civil, arts. 90, caput, e 91', u: C, t: 'Artigo 90. Constitui <b>universalidade de fato</b> a pluralidade de <b>bens singulares</b> que, pertinentes à mesma pessoa, tenham <b>destinação unitária</b>.<br>Artigo 91. Constitui <b>universalidade de direito</b> o complexo de <b>relações jurídicas</b>, de uma pessoa, dotadas de valor econômico.' },
    b93: { r: 'Código Civil, arts. 92 a 95', u: C, t: 'Artigo 92. <b>Principal</b> é o bem que existe sobre si, abstrata ou concretamente; <b>acessório</b>, aquele cuja existência supõe a do principal.<br>Artigo 93. São <b>pertenças</b> os bens que, <b>não constituindo partes integrantes</b>, se destinam, de modo <b>duradouro</b>, ao uso, ao serviço ou ao aformoseamento de outro.<br>Artigo 94. Os negócios jurídicos que dizem respeito ao bem principal <b>não abrangem as pertenças</b>, salvo se o contrário resultar da lei, da manifestação de vontade, ou das circunstâncias do caso.<br>Artigo 95. Apesar de <b>ainda não separados</b> do bem principal, os frutos e produtos podem ser objeto de negócio jurídico.' },
    b96: { r: 'Código Civil, arts. 96 e 97', u: C, t: 'Artigo 96. As benfeitorias podem ser voluptuárias, úteis ou necessárias.<br>§ 1º São <b>voluptuárias</b> as de mero deleite ou recreio, que não aumentam o uso habitual do bem, ainda que o tornem mais agradável ou sejam de <b>elevado valor</b>.<br>§ 2º São <b>úteis</b> as que <b>aumentam ou facilitam</b> o uso do bem.<br>§ 3º São <b>necessárias</b> as que têm por fim <b>conservar</b> o bem ou evitar que se deteriore.<br>Artigo 97. Não se consideram benfeitorias os melhoramentos ou acréscimos sobrevindos ao bem <b>sem a intervenção</b> do proprietário, possuidor ou detentor.' },
    b99: { r: 'Código Civil, arts. 99, caput, e 100 a 103', u: C, t: 'Artigo 99. São bens públicos: I - os de <b>uso comum do povo</b>, tais como rios, mares, estradas, ruas e praças; II - os de <b>uso especial</b>, tais como edifícios ou terrenos destinados a serviço ou estabelecimento da administração […]; III - os <b>dominicais</b>, que constituem o patrimônio das pessoas jurídicas de direito público […].<br>Artigo 100. Os bens públicos de uso comum do povo e os de uso especial são <b>inalienáveis, enquanto conservarem a sua qualificação</b>, na forma que a lei determinar.<br>Artigo 101. Os bens públicos dominicais <b>podem ser alienados</b>, observadas as exigências da lei.<br>Artigo 102. Os bens públicos <b>não estão sujeitos a usucapião</b>.<br>Artigo 103. O uso comum dos bens públicos pode ser <b>gratuito ou retribuído</b> […].' }
  },
  lei: [['d70', 'd76'], ['b79', 'b83'], ['b85', 'b90'], ['b93', 'b96'], ['b99']],
  subs: [['dom', 'Domicílio'], ['imo', 'Imóveis e móveis'], ['cla', 'Fungíveis, consumíveis e divisíveis'], ['aco', 'Acessórios e benfeitorias'], ['pub', 'Bens públicos']],
  tec: [],
  cards: [
    { id: 'xb-c1', f: 'O que forma o domicílio?', v: 'Residência + <b>ânimo definitivo</b>' },
    { id: 'xb-c2', f: 'Vive em duas casas, alternando: qual é o domicílio?', v: '<b>Qualquer</b> uma delas' },
    { id: 'xb-c3', f: 'Não tem residência habitual: qual é o domicílio?', v: 'Onde for <b>encontrada</b>' },
    { id: 'xb-c4', f: 'Quem tem domicílio necessário?', v: '• Incapaz<br>• Servidor público<br>• Militar<br>• Marítimo<br>• Preso' },
    { id: 'xb-c5', f: 'Domicílio do marítimo?', v: 'Onde o navio está <b>matriculado</b>' },
    { id: 'xb-c6', f: 'Empresa com filiais: qual é o domicílio?', v: 'Cada filial, para os <b>atos dela</b>' },
    { id: 'xb-c7', f: 'Herança aberta: móvel ou imóvel?', v: '<b>Imóvel</b>, por lei' },
    { id: 'xb-c8', f: 'Energia elétrica: móvel ou imóvel?', v: '<b>Móvel</b>, por lei' },
    { id: 'xb-c9', f: 'Telha tirada para voltar ao prédio?', v: 'Continua <b>imóvel</b>' },
    { id: 'xb-c10', f: 'Tijolo de demolição?', v: 'Volta a ser <b>móvel</b>' },
    { id: 'xb-c11', f: 'O que é bem fungível?', v: 'Móvel que se troca por <b>outro igual</b>' },
    { id: 'xb-c12', f: 'Livro à venda na loja é consumível?', v: '<b>Sim</b>, é destinado à venda' },
    { id: 'xb-c13', f: 'Bem divisível pode virar indivisível?', v: 'Sim, por <b>lei</b> ou <b>vontade</b>' },
    { id: 'xb-c14', f: 'Universalidade de fato × de direito?', v: '• Fato: <b>bens</b><br>• Direito: <b>relações jurídicas</b>' },
    { id: 'xb-c15', f: 'Vendeu a fazenda: a pertença vai junto?', v: 'Em regra, <b>não</b>' },
    { id: 'xb-c16', f: 'Quais são as benfeitorias?', v: '• Necessária: <b>conserva</b><br>• Útil: <b>facilita o uso</b><br>• Voluptuária: <b>dá prazer</b>' },
    { id: 'xb-c17', f: 'Pode vender a safra ainda no pé?', v: '<b>Sim</b>' },
    { id: 'xb-c18', f: 'Que bem público pode ser vendido?', v: 'O <b>dominical</b>, conforme a lei' },
    { id: 'xb-c19', f: 'Cabe usucapião de bem público?', v: '<b>Nunca</b>, nem do dominical' },
    { id: 'xb-c20', f: 'Prédio de repartição: que bem público é?', v: 'De <b>uso especial</b>' }
  ],
  questoes: [
    { id: 'xb-ce01', b: 'Cebraspe', tipo: 'CE', s: 'imo', d: 3, k: 'xb-c7', l: ['b79'], pg: 'c', q: 'O direito à sucessão aberta é considerado bem móvel para os efeitos legais.', gab: 'E', x: ['móvel', 'imóvel'], com: '<b>O correto seria:</b> isso vale mesmo que a herança só tenha <b>dinheiro ou carros</b>.' },
    { id: 'xb-ce02', b: 'Cebraspe', tipo: 'CE', s: 'dom', d: 2, k: 'xb-c2', l: ['d70'], q: 'Se a pessoa natural vive alternadamente em diversas residências, qualquer delas é considerada seu domicílio.', gab: 'C', com: 'O Código admite <b>mais de um</b> domicílio.' },
    { id: 'xb-ce03', b: 'Cebraspe', tipo: 'CE', s: 'pub', d: 2, k: 'xb-c19', l: ['b99'], pg: 'x', q: 'Os bens públicos dominicais podem ser adquiridos por usucapião.', gab: 'E', x: ['podem ser adquiridos', 'não podem ser adquiridos'], com: '<b>O correto seria:</b> a proibição vale para <b>todos</b> os bens públicos.' },
    { id: 'xb-ce04', b: 'Cebraspe', tipo: 'CE', s: 'cla', d: 3, k: 'xb-c12', l: ['b85'], q: 'Os bens móveis destinados à alienação são considerados consumíveis.', gab: 'C', com: 'Eles se juntam aos que se <b>destroem com o uso</b>.' },
    { id: 'xb-ce05', b: 'Cebraspe', tipo: 'CE', s: 'aco', d: 3, k: 'xb-c16', l: ['b96'], pg: 'r', q: 'A benfeitoria de mero deleite passa a ser útil quando tem elevado valor.', gab: 'E', x: ['passa a ser útil quando tem elevado valor', 'é voluptuária, ainda que tenha elevado valor'], com: '<b>O correto seria:</b> o que importa é a <b>função</b>, e não o preço.' },
    { id: 'xb-ce06', b: 'Cebraspe', tipo: 'CE', s: 'aco', d: 3, k: 'xb-c17', l: ['b93'], q: 'Os frutos podem ser objeto de negócio jurídico mesmo antes de separados do bem principal.', gab: 'C', com: 'Ex.: a venda da safra <b>ainda no pé</b>.' },
    { id: 'xb-ce07', b: 'Cebraspe', tipo: 'CE', s: 'imo', d: 3, k: 'xb-c9', l: ['b79'], q: 'Os materiais provisoriamente separados de um prédio, para nele se reempregarem, não perdem o caráter de imóveis.', gab: 'C', com: 'A intenção de <b>voltar a usar no prédio</b> faz a diferença.' },
    { id: 'xb-ce08', b: 'Cebraspe', tipo: 'CE', s: 'dom', d: 3, k: 'xb-c5', l: ['d76'], pg: 't', q: 'O marítimo tem domicílio necessário no lugar onde reside sua família.', gab: 'E', x: ['reside sua família', 'o navio está matriculado'], com: '<b>O correto seria:</b> a regra é própria do <b>marítimo</b>. O militar tem domicílio onde serve.' },
    { id: 'xb-ce09', b: 'Cebraspe', tipo: 'CE', s: 'cla', d: 2, k: 'xb-c13', l: ['b85'], q: 'Um bem naturalmente divisível pode tornar-se indivisível por vontade das partes.', gab: 'C', com: 'Também pode se tornar indivisível por <b>determinação da lei</b>.' },
    { id: 'xb-fgv01', b: 'FGV', tipo: 'ME', s: 'dom', d: 3, k: 'xb-c6', l: ['d70'], pg: 'xxxx-', q: 'Uma rede com sede em Curitiba vendeu um móvel com defeito em sua loja de Natal. Para esse ato, o domicílio da pessoa jurídica:',
      alt: ['é apenas Curitiba, onde fica a sede;', 'não existe até o juiz escolher;', 'é Brasília, por ser a capital;', 'é o lugar onde mora o sócio principal;', 'pode ser considerado Natal.'], gab: 4, com: 'Cada <b>estabelecimento</b> responde pelos atos nele praticados.', ex: ['O estabelecimento também é domicílio.', 'A lei já define o domicílio.', 'Essa regra não existe para empresas.', 'A pessoa jurídica não se confunde com o sócio.', ''] },
    { id: 'xb-fgv02', b: 'FGV', tipo: 'ME', s: 'aco', d: 3, k: 'xb-c15', l: ['b93'], pg: 'xx-xx', q: 'Ivo vendeu sua fazenda. O contrato nada disse sobre o trator usado de forma duradoura no cultivo, e nada no caso indicava sua inclusão. O trator:',
      alt: ['vai com a fazenda, pois todo acessório segue o principal;', 'vai com a fazenda, pois é parte integrante dela;', 'não está incluído na venda;', 'vai com a fazenda, pois é benfeitoria;', 'torna a venda nula.'], gab: 2, com: 'É <b>pertença</b>, e não parte integrante da fazenda.', ex: ['A lei afasta essa regra para as pertenças.', 'O trator não integra o solo.', '', 'Benfeitoria é obra ou despesa feita no bem.', 'A falta de menção não anula a venda.'] },
    { id: 'xb-fgv03', b: 'FGV', tipo: 'ME', s: 'pub', d: 3, k: 'xb-c18', l: ['b99'], pg: '-xxxx', q: 'Um município é dono de um terreno sem nenhuma destinação e quer vendê-lo. O Código Civil:',
      alt: ['permite a venda, observadas as exigências da lei;', 'proíbe a venda de qualquer bem público;', 'permite a venda sem nenhuma exigência;', 'só permite a venda de bens de uso especial;', 'só permite a doação a outro ente público.'], gab: 0, com: 'O bem sem destinação é <b>dominical</b>.', ex: ['', 'O dominical pode ser alienado.', 'É preciso observar a lei.', 'Eles são inalienáveis enquanto mantiverem a qualificação.', 'A lei fala em alienação, sem essa limitação.'] },
    { id: 'xb-fgv04', b: 'FGV', tipo: 'ME', s: 'aco', d: 3, k: 'xb-c16', l: ['b96'], pg: 'ccc-c', q: 'O dono de uma casa antiga fez três obras: reforçou a viga que ameaçava cair, abriu uma garagem e instalou uma fonte luminosa no jardim. As benfeitorias são, nessa ordem:',
      alt: ['útil, necessária e voluptuária;', 'necessária, voluptuária e útil;', 'voluptuária, útil e necessária;', 'necessária, útil e voluptuária;', 'útil, voluptuária e necessária.'], gab: 3, com: 'Pense em <b>conservar</b>, <b>facilitar</b> e <b>agradar</b>.', ex: ['A viga conserva o bem, e a garagem facilita o uso.', 'A garagem facilita o uso, e a fonte só agrada.', 'A viga conserva o bem, e a fonte só agrada.', '', 'Nenhuma das três está na ordem certa.'] },
    { id: 'xb-fgv05', b: 'FGV', tipo: 'ME', s: 'imo', d: 3, k: 'xb-c10', l: ['b83'], pg: 'c-ccc', q: 'Um prédio foi demolido. O dono decidiu vender os tijolos a quem quisesse comprar. Esses tijolos são:',
      alt: ['imóveis, pois já fizeram parte do prédio;', 'móveis;', 'imóveis por determinação da lei;', 'bens fora do comércio;', 'imóveis, pois serão usados em outra obra.'], gab: 1, com: 'Eles <b>readquirem</b> a qualidade de móveis.', ex: ['A demolição mudou essa condição.', '', 'A lei diz o contrário.', 'Eles podem ser vendidos.', 'Até serem empregados, são móveis.'] },
    { id: 'xb-fgv06', b: 'FGV', tipo: 'ME', s: 'dom', d: 3, k: 'xb-c3', l: ['d70'], pg: 'xxxx-', q: 'Um artista viaja o ano todo com um circo e não tem residência habitual. O domicílio dele é o lugar:',
      alt: ['em que nasceu;', 'em que o circo foi registrado;', 'em que votou pela última vez;', 'em que moram seus pais;', 'em que for encontrado.'], gab: 4, com: 'A lei evita que alguém fique <b>sem domicílio</b>.', ex: ['O nascimento não define o domicílio.', 'A lei não usa esse critério.', 'A lei não usa esse critério.', 'A lei não usa esse critério para pessoa capaz.', ''] },
    { id: 'xb-fgv07', b: 'FGV', tipo: 'ME', s: 'cla', d: 3, k: 'xb-c14', l: ['b90'], pg: 'xx-xx', q: 'Um colecionador tem 3.000 livros, reunidos em uma biblioteca com destinação única. Ele quer vender só um dos livros. A biblioteca é:',
      alt: ['universalidade de direito, e o livro não pode ser vendido separado;', 'universalidade de fato, e o livro não pode ser vendido separado;', 'universalidade de fato, e o livro pode ser vendido separado;', 'bem indivisível por natureza;', 'bem imóvel por determinação da lei.'], gab: 2, com: 'Os bens que a formam podem ter <b>relações jurídicas próprias</b>.', ex: ['Ela reúne bens, e cada livro pode ser vendido.', 'A lei permite negociar cada bem.', '', 'Os livros podem ser separados.', 'Livros são bens móveis.'] },
    { id: 'xb-fcc01', b: 'FCC', tipo: 'ME', s: 'imo', d: 2, k: 'xb-c8', l: ['b83'], pg: '-cccc', q: 'Consideram-se bens móveis para os efeitos legais',
      alt: ['as energias que tenham valor econômico.', 'os direitos reais sobre imóveis.', 'o direito à sucessão aberta.', 'as ações que asseguram direitos reais sobre imóveis.', 'os materiais separados por um tempo do prédio para nele voltar.'], gab: 0, com: 'Entram também os <b>direitos pessoais patrimoniais</b>.', ex: ['', 'A lei os considera imóveis.', 'A lei o considera imóvel.', 'A lei as considera imóveis.', 'Eles continuam imóveis.'] },
    { id: 'xb-fcc02', b: 'FCC', tipo: 'ME', s: 'dom', d: 3, k: 'xb-c4', l: ['d76'], pg: 'xxx-x', q: 'NÃO tem domicílio necessário',
      alt: ['o servidor público.', 'o preso.', 'o marítimo.', 'o empresário.', 'a criança de 8 anos.'], gab: 3, com: 'Os outros da lista são o <b>incapaz</b> e o <b>militar</b>.', ex: ['Tem, onde exerce as funções de forma permanente.', 'Tem, onde cumpre a sentença.', 'Tem, onde o navio está matriculado.', '', 'Tem, por ser incapaz: o do representante.'] },
    { id: 'xb-fcc03', b: 'FCC', tipo: 'ME', s: 'cla', d: 1, k: 'xb-c11', l: ['b85'], pg: 'c-ccc', q: 'Os móveis que podem ser substituídos por outros da mesma espécie, qualidade e quantidade são chamados de',
      alt: ['consumíveis.', 'fungíveis.', 'divisíveis.', 'singulares.', 'acessórios.'], gab: 1, com: 'Ex.: <b>dinheiro</b> e grãos.', ex: ['São os que se destroem com o uso ou estão à venda.', '', 'São os que podem ser fracionados.', 'São os considerados de per si.', 'São os que dependem do principal.'] },
    { id: 'xb-fcc04', b: 'FCC', tipo: 'ME', s: 'pub', d: 2, k: 'xb-c20', l: ['b99'], pg: 'cccc-', q: 'O edifício em que funciona uma secretaria estadual é bem público',
      alt: ['de uso comum do povo.', 'disponível para usucapião.', 'dominical.', 'particular, por ser do Estado.', 'de uso especial.'], gab: 4, com: 'Ele se destina a um <b>serviço</b> da administração.', ex: ['Esse tipo é aberto a todos, como ruas e praças.', 'Nenhum bem público pode ser usucapido.', 'Esse tipo não tem destinação pública.', 'Bens do Estado são públicos.', ''] },
    { id: 'xb-fcc05', b: 'FCC', tipo: 'ME', s: 'aco', d: 3, k: 'xb-c16', l: ['b96'], pg: 'xx-xx', q: 'As benfeitorias que aumentam ou facilitam o uso do bem são',
      alt: ['necessárias.', 'voluptuárias.', 'úteis.', 'pertenças.', 'naturais.'], gab: 2, com: 'Ex.: a construção de uma <b>garagem</b>.', ex: ['Servem para conservar o bem.', 'Servem ao mero deleite.', '', 'São outros bens, a serviço do principal.', 'O Código não usa esse tipo.'] },
    { id: 'xb-fcc06', b: 'FCC', tipo: 'ME', s: 'dom', d: 2, k: 'xb-c1', l: ['d70'], pg: '-xxxx', q: 'O domicílio da pessoa natural é o lugar onde ela',
      alt: ['estabelece a residência com ânimo definitivo.', 'nasceu e foi registrada.', 'passa as férias todos os anos.', 'possui o imóvel de maior valor.', 'recebe suas correspondências.'], gab: 0, com: 'São dois elementos: a <b>residência</b> e a <b>intenção</b> de ficar.', ex: ['', 'O nascimento não define o domicílio.', 'Falta o ânimo definitivo.', 'O valor não importa.', 'A lei não usa esse critério.'] },
    { id: 'xb-fcc07', b: 'FCC', tipo: 'ME', s: 'pub', d: 3, k: 'xb-c18', l: ['b99'], pg: 'xxx-x', q: 'Os bens públicos de uso especial são',
      alt: ['alienáveis a qualquer tempo.', 'os rios, os mares e as ruas.', 'sujeitos a usucapião.', 'inalienáveis, enquanto conservarem a sua qualificação.', 'os que não têm destinação pública.'], gab: 3, com: 'Perdida a qualificação, eles podem passar a ser <b>dominicais</b>.', ex: ['Só os dominicais podem ser alienados, conforme a lei.', 'Esses são de uso comum do povo.', 'Nenhum bem público está.', '', 'Esses são os dominicais.'] },
    { id: 'xb-fcc08', b: 'FCC', tipo: 'ME', s: 'cla', d: 3, k: 'xb-c14', l: ['b90'], pg: 'x-xxx', q: 'O complexo de relações jurídicas de uma pessoa, dotadas de valor econômico, constitui',
      alt: ['universalidade de fato.', 'universalidade de direito.', 'pertença.', 'bem singular.', 'bem fungível.'], gab: 1, com: 'Ex.: o <b>patrimônio</b>.', ex: ['Ela reúne bens singulares.', '', 'É bem que serve a outro.', 'Ele é considerado sozinho.', 'É o que pode ser trocado por outro igual.'] }
  ]
});
})();
