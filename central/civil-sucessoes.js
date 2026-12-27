/* Central de Estudos — Direito Civil › Sucessões. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm';
centralAdd({
  id: 'civil-sucessoes', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Código Civil, arts. 1.784 a 2.018, nos dispositivos citados, conferidos no Planalto; decisão do STF sobre a herança do companheiro conferida em material de estudo; situações próprias',
  resumo: [
    { t: '⚱️ Abertura da sucessão', ini: 'sucessão é a passagem dos bens e das dívidas de quem morreu para os herdeiros.', h: `
      <p><b>Quando:</b> com a <b>morte</b>. A herança passa aos herdeiros <b>desde logo</b>, antes do inventário.</p>
      <ul><li><b>Lugar:</b> o <b>último domicílio</b> do falecido.</li><li><b>Lei aplicável:</b> a do dia da <b>morte</b>.</li><li><b>Quem pode herdar:</b> quem já nasceu ou já foi <b>concebido</b>.</li></ul>
      <p><b>Dívidas:</b> o herdeiro <b>não paga</b> mais do que o valor da herança.</p>
      <p><b>Até a partilha</b>, a herança é um <b>todo indivisível</b>. Para ceder sua parte, o herdeiro precisa de <b>escritura pública</b>.</p>` },
    { t: '✋ Aceitar, renunciar e perder', ini: 'ninguém é obrigado a receber herança. E há quem não mereça recebê-la.', h: `
      <p><b>Renúncia:</b> só por <b>instrumento público</b> ou <b>termo judicial</b>. Nunca por silêncio.</p>
      <p><b>Aceitar ou renunciar</b> são atos <b>irrevogáveis</b>. Não valem em parte, com condição ou com prazo.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Renunciou</th><th>Foi excluído por indignidade</th></tr></thead><tbody>
      <tr><td><b>Os filhos o representam?</b></td><td><b>Não</b></td><td><b>Sim</b>, como se ele já tivesse morrido</td></tr></tbody></table></div>
      <p><b>Indignidade:</b> por exemplo, homicídio doloso contra o autor da herança. Depende de <b>sentença</b>.</p>
      <p><b>Deserdação:</b> é feita em <b>testamento</b> e tira a parte do <b>herdeiro necessário</b>.</p>` },
    { t: '👪 Ordem da sucessão legítima', ini: 'sem testamento, a lei diz quem herda e em que ordem.', h: `
      <ul><li><b>1º:</b> descendentes, com o cônjuge;</li><li><b>2º:</b> ascendentes, com o cônjuge;</li><li><b>3º:</b> cônjuge sozinho;</li><li><b>4º:</b> colaterais até o <b>4º grau</b>.</li></ul>
      <p><b>O cônjuge não divide com os descendentes</b> se o regime era:</p>
      <ul><li>comunhão <b>universal</b>;</li><li>separação <b>obrigatória</b>;</li><li>comunhão <b>parcial</b>, sem bens particulares do falecido.</li></ul>
      <p><b>Cônjuge com ascendentes:</b> fica com <b>1/3</b> se vivem pai e mãe. Se só há um deles, ou só avós, fica com <b>metade</b>.</p>
      <p><b>Irmãos:</b> o unilateral recebe <b>metade</b> do que recebe o bilateral.</p>
      <p><b>Companheiro:</b> para o STF, herda pelas <b>mesmas regras</b> do cônjuge.</p>` },
    { t: '📜 Testamento e legítima', ini: 'a pessoa pode escolher para quem deixa seus bens, mas com limite.', h: `
      <p><b>Herdeiros necessários:</b> descendentes, ascendentes e cônjuge.</p>
      <p><b>Legítima:</b> é a <b>metade</b> da herança, reservada a eles. O testador só dispõe da outra metade.</p>
      <p><b>O testamento:</b></p>
      <ul><li>pode ser feito a partir dos <b>16 anos</b>;</li><li>é <b>pessoal</b> e pode ser <b>mudado</b> a qualquer tempo;</li><li>não pode ser <b>conjunto</b>, isto é, um só para duas pessoas.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Forma comum</th><th>Testemunhas</th></tr></thead><tbody>
      <tr><td><b>Público</b></td><td>2</td></tr>
      <tr><td><b>Cerrado</b></td><td>2</td></tr>
      <tr><td><b>Particular</b></td><td>pelo menos <b>3</b></td></tr></tbody></table></div>` },
    { t: '📁 Inventário e partilha', ini: 'o inventário lista bens e dívidas. A partilha divide o que sobrou.', h: `
      <ul><li><b>Inventariante:</b> administra a herança até a partilha.</li><li><b>Dívidas:</b> a <b>herança</b> paga primeiro. Depois da partilha, cada herdeiro responde na <b>proporção</b> do que recebeu.</li></ul>
      <p><b>Colação:</b> o descendente informa as <b>doações</b> que recebeu em vida, para <b>igualar</b> as legítimas.</p>
      <p><b>Sonegação:</b> quem <b>esconde</b> um bem da herança perde o direito sobre ele.</p>
      <p><b>Partilha:</b> se os herdeiros <b>divergirem</b>, é sempre <b>judicial</b>. Qualquer um pode pedi-la, mesmo que o testador a proíba.</p>` }
  ],
  bizus: ['Morreu, a herança já passou.', 'Quem renuncia não é representado; o indigno é.', 'Descendentes, ascendentes, cônjuge, colaterais.', 'Metade é da lei; metade é sua.', 'Escondeu, perdeu.'],
  jogos: [
    { id: 'xs-j1', tipo: 'liga', t: 'Pode herdar?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Bebê já concebido no dia da morte, que nasce com vida', r: 0, e: 'Já estava concebido.' }, { q: 'Neto concebido um ano depois da morte, sem testamento', r: 1, e: 'Ainda não estava concebido.' }] },
    { id: 'xs-j2', tipo: 'liga', t: 'Os filhos dele o representam?', op: ['Representam', 'Não representam'], itens: [
      { q: 'Foi excluído por indignidade', r: 0, e: 'É como se já tivesse morrido.' }, { q: 'Renunciou à herança', r: 1, e: 'Ninguém representa o renunciante.' }] },
    { id: 'xs-j3', tipo: 'liga', t: 'O cônjuge divide com os descendentes?', op: ['Divide', 'Não divide'], itens: [
      { q: 'Comunhão universal', r: 1, e: 'Ele já tem a meação.' }, { q: 'Comunhão parcial, com bens particulares', r: 0, e: 'Havia bens particulares.' }] },
    { id: 'xs-j4', tipo: 'liga', t: 'É herdeiro necessário?', op: ['É', 'Não é'], itens: [
      { q: 'Neto', r: 0, e: 'É descendente.' }, { q: 'Irmão', r: 1, e: 'É colateral.' }] },
    { id: 'xs-j5', tipo: 'liga', t: 'O que é?', op: ['Colação', 'Sonegação'], itens: [
      { q: 'Informar a casa recebida em doação do pai', r: 0, e: 'Serve para igualar as partes.' }, { q: 'Esconder joias da herança', r: 1, e: 'Quem esconde perde o direito sobre elas.' }] }
  ],
  fonte: {
    s1784: { r: 'Código Civil, arts. 1.784, 1.785, 1.787, 1.792, 1.793, caput, e 1.798', u: C, t: 'Artigo 1.784. Aberta a sucessão, a herança transmite-se, <b>desde logo</b>, aos herdeiros legítimos e testamentários.<br>Artigo 1.785. A sucessão abre-se no lugar do <b>último domicílio</b> do falecido.<br>Artigo 1.787. Regula a sucessão e a legitimação para suceder a <b>lei vigente ao tempo da abertura</b> daquela.<br>Artigo 1.792. O herdeiro <b>não responde por encargos superiores às forças da herança</b> […].<br>Artigo 1.793. O direito à sucessão aberta, bem como o quinhão de que disponha o co-herdeiro, pode ser objeto de cessão por <b>escritura pública</b>.<br>Artigo 1.798. Legitimam-se a suceder as pessoas nascidas ou <b>já concebidas</b> no momento da abertura da sucessão.' },
    s1806: { r: 'Código Civil, arts. 1.806, 1.808, caput, 1.811 e 1.812', u: C, t: 'Artigo 1.806. A renúncia da herança deve constar <b>expressamente</b> de <b>instrumento público ou termo judicial</b>.<br>Artigo 1.808. Não se pode aceitar ou renunciar a herança <b>em parte, sob condição ou a termo</b>.<br>Artigo 1.811. Ninguém pode suceder, <b>representando herdeiro renunciante</b>. Se, porém, ele for o único legítimo da sua classe, ou se todos os outros da mesma classe renunciarem a herança, poderão os filhos vir à sucessão, por direito próprio, e por cabeça.<br>Artigo 1.812. São <b>irrevogáveis</b> os atos de aceitação ou de renúncia da herança.' },
    s1814: { r: 'Código Civil, arts. 1.814, I, 1.815, caput, 1.816, caput, e 1.961', u: C, t: 'Artigo 1.814. São <b>excluídos</b> da sucessão os herdeiros ou legatários: I - que houverem sido autores, co-autores ou partícipes de <b>homicídio doloso, ou tentativa</b> deste, contra a pessoa de cuja sucessão se tratar, seu cônjuge, companheiro, ascendente ou descendente; […]<br>Artigo 1.815. A exclusão do herdeiro ou legatário, em qualquer desses casos de <b>indignidade</b>, será declarada por <b>sentença</b>.<br>Artigo 1.816. São <b>pessoais</b> os efeitos da exclusão; os <b>descendentes do herdeiro excluído sucedem</b>, como se ele morto fosse antes da abertura da sucessão.<br>Artigo 1.961. Os <b>herdeiros necessários</b> podem ser privados de sua legítima, ou <b>deserdados</b>, em todos os casos em que podem ser excluídos da sucessão.' },
    s1829: { r: 'Código Civil, arts. 1.829, 1.837, 1.839 e 1.841', u: C, t: 'Artigo 1.829. A sucessão legítima defere-se na ordem seguinte: I - aos <b>descendentes, em concorrência com o cônjuge</b> sobrevivente, <b>salvo</b> se casado este com o falecido no regime da <b>comunhão universal</b>, ou no da <b>separação obrigatória</b> de bens […]; ou se, no regime da <b>comunhão parcial</b>, o autor da herança <b>não houver deixado bens particulares</b>; II - aos <b>ascendentes</b>, em concorrência com o cônjuge; III - ao <b>cônjuge</b> sobrevivente; IV - aos <b>colaterais</b>.<br>Artigo 1.837. Concorrendo com <b>ascendente em primeiro grau</b>, ao cônjuge tocará <b>um terço</b> da herança; caber-lhe-á a <b>metade</b> desta se houver <b>um só ascendente</b>, ou se maior for aquele grau.<br>Artigo 1.839. Se não houver cônjuge sobrevivente […], serão chamados a suceder os colaterais até o <b>quarto grau</b>.<br>Artigo 1.841. Concorrendo à herança do falecido irmãos bilaterais com irmãos <b>unilaterais</b>, cada um destes herdará <b>metade</b> do que cada um daqueles herdar.' },
    s1845: { r: 'Código Civil, arts. 1.789, 1.845 e 1.846', u: C, t: 'Artigo 1.789. Havendo herdeiros necessários, o testador <b>só poderá dispor da metade</b> da herança.<br>Artigo 1.845. São herdeiros necessários os <b>descendentes, os ascendentes e o cônjuge</b>.<br>Artigo 1.846. Pertence aos herdeiros necessários, de pleno direito, a metade dos bens da herança, constituindo a <b>legítima</b>.' },
    s1858: { r: 'Código Civil, arts. 1.858, 1.860, parágrafo único, 1.862, 1.863 e 1.876, § 1º', u: C, t: 'Artigo 1.858. O testamento é ato <b>personalíssimo</b>, podendo ser <b>mudado a qualquer tempo</b>.<br>Artigo 1.860 […] Parágrafo único. Podem testar os <b>maiores de dezesseis anos</b>.<br>Artigo 1.862. São testamentos ordinários: I - o <b>público</b>; II - o <b>cerrado</b>; III - o <b>particular</b>.<br>Artigo 1.863. É <b>proibido o testamento conjuntivo</b>, seja simultâneo, recíproco ou correspectivo.<br>Artigo 1.876 […] § 1º Se escrito de próprio punho, são requisitos essenciais à sua validade seja lido e assinado por quem o escreveu, na presença de pelo menos <b>três testemunhas</b>, que o devem subscrever.' },
    s1997: { r: 'Código Civil, arts. 1.991, 1.992, 1.997, caput, 2.002, caput, 2.013 e 2.016', u: C, t: 'Artigo 1.991. Desde a assinatura do compromisso até a homologação da partilha, a administração da herança será exercida pelo <b>inventariante</b>.<br>Artigo 1.992. O herdeiro que <b>sonegar</b> bens da herança […] <b>perderá o direito que sobre eles lhe cabia</b>.<br>Artigo 1.997. A <b>herança responde</b> pelo pagamento das dívidas do falecido; mas, <b>feita a partilha</b>, só respondem os herdeiros, cada qual <b>em proporção da parte</b> que na herança lhe coube.<br>Artigo 2.002. Os descendentes que concorrerem à sucessão do ascendente comum são obrigados, para <b>igualar as legítimas</b>, a <b>conferir o valor das doações</b> que dele em vida receberam, sob pena de sonegação.<br>Artigo 2.013. O herdeiro pode sempre <b>requerer a partilha</b>, ainda que o testador o proíba […].<br>Artigo 2.016. Será sempre <b>judicial</b> a partilha, se os herdeiros <b>divergirem</b>, assim como se algum deles for incapaz.' }
  },
  lei: [['s1784'], ['s1806', 's1814'], ['s1829'], ['s1845', 's1858'], ['s1997']],
  subs: [['abe', 'Abertura da sucessão'], ['ace', 'Aceitação, renúncia e exclusão'], ['leg', 'Sucessão legítima'], ['tes', 'Testamento e legítima'], ['inv', 'Inventário e partilha']],
  tec: [],
  cards: [
    { id: 'xs-c1', f: 'Quando a herança passa aos herdeiros?', v: 'Com a <b>morte</b>, desde logo' },
    { id: 'xs-c2', f: 'Que lei rege a sucessão?', v: 'A do dia da <b>morte</b>' },
    { id: 'xs-c3', f: 'Dívida maior que a herança: o herdeiro paga?', v: 'Só <b>até o valor</b> da herança' },
    { id: 'xs-c4', f: 'Como se renuncia à herança?', v: '<b>Instrumento público</b> ou <b>termo judicial</b>' },
    { id: 'xs-c5', f: 'Pode aceitar só uma parte da herança?', v: '<b>Não</b><br>Nem com condição ou prazo' },
    { id: 'xs-c6', f: 'Os filhos representam quem renunciou?', v: '<b>Não</b>' },
    { id: 'xs-c7', f: 'Os filhos representam o indigno?', v: '<b>Sim</b>, como se ele já tivesse morrido' },
    { id: 'xs-c8', f: 'Ordem da sucessão legítima?', v: '1. Descendentes<br>2. Ascendentes<br>3. Cônjuge<br>4. Colaterais' },
    { id: 'xs-c9', f: 'Quando o cônjuge não divide com os descendentes?', v: '• Comunhão universal<br>• Separação obrigatória<br>• Parcial <b>sem bens particulares</b>' },
    { id: 'xs-c10', f: 'Cônjuge concorre com o pai e a mãe do falecido?', v: 'Cônjuge fica com <b>1/3</b>' },
    { id: 'xs-c11', f: 'Irmão unilateral × bilateral?', v: 'O unilateral recebe <b>metade</b>' },
    { id: 'xs-c12', f: 'O companheiro herda como o cônjuge?', v: '<b>Sim</b>, segundo o STF' },
    { id: 'xs-c13', f: 'Quem são os herdeiros necessários?', v: '• Descendentes<br>• Ascendentes<br>• Cônjuge' },
    { id: 'xs-c14', f: 'Quanto se pode deixar em testamento?', v: 'Até <b>metade</b>, se há herdeiro necessário' },
    { id: 'xs-c15', f: 'Com que idade se pode fazer testamento?', v: '<b>16 anos</b>' },
    { id: 'xs-c16', f: 'Marido e mulher no mesmo testamento?', v: '<b>Proibido</b>' },
    { id: 'xs-c17', f: 'Testemunhas do testamento particular?', v: 'Pelo menos <b>3</b>' },
    { id: 'xs-c18', f: 'O que é colação?', v: 'Informar <b>doações</b> recebidas para igualar as legítimas' },
    { id: 'xs-c19', f: 'Quem esconde bem da herança?', v: '<b>Perde</b> o direito sobre ele' },
    { id: 'xs-c20', f: 'Herdeiros divergem sobre a partilha?', v: 'Ela será <b>judicial</b>' }
  ],
  questoes: [
    { id: 'xs-ce01', b: 'Cebraspe', tipo: 'CE', s: 'abe', d: 2, k: 'xs-c1', l: ['s1784'], q: 'Aberta a sucessão, a herança transmite-se desde logo aos herdeiros, antes mesmo do inventário.', gab: 'C', com: 'O inventário só <b>organiza</b> e <b>divide</b> o que já foi transmitido.' },
    { id: 'xs-ce02', b: 'Cebraspe', tipo: 'CE', s: 'ace', d: 3, k: 'xs-c6', l: ['s1806'], pg: 'c', q: 'Se um dos filhos do falecido renuncia à herança e os outros a aceitam, os filhos do renunciante herdam por representação.', gab: 'E', x: ['herdam por representação', 'nada recebem dessa parte'], com: '<b>O correto seria:</b> quem pode ser representado é o <b>indigno</b>.' },
    { id: 'xs-ce03', b: 'Cebraspe', tipo: 'CE', s: 'leg', d: 3, k: 'xs-c12', q: 'Segundo o STF, o companheiro herda pelas mesmas regras do cônjuge.', gab: 'C', com: 'O tribunal declarou <b>inconstitucional</b> a diferença prevista no art. 1.790.' },
    { id: 'xs-ce04', b: 'Cebraspe', tipo: 'CE', s: 'tes', d: 2, k: 'xs-c13', l: ['s1845'], pg: 'x', q: 'Os irmãos são herdeiros necessários.', gab: 'E', x: ['são', 'não são'], com: '<b>O correto seria:</b> são necessários os <b>descendentes, os ascendentes e o cônjuge</b>.' },
    { id: 'xs-ce05', b: 'Cebraspe', tipo: 'CE', s: 'tes', d: 3, k: 'xs-c16', l: ['s1858'], pg: 'r', q: 'Marido e mulher podem fazer testamento em um só documento, se um beneficie o outro.', gab: 'E', x: ['podem fazer testamento em um só documento, se', 'não podem fazer testamento em um só documento, ainda que'], com: '<b>O correto seria:</b> a lei proíbe o testamento <b>conjuntivo</b>.' },
    { id: 'xs-ce06', b: 'Cebraspe', tipo: 'CE', s: 'inv', d: 3, k: 'xs-c19', l: ['s1997'], q: 'O herdeiro que sonega bem da herança perde o direito que tinha sobre ele.', gab: 'C', com: '<b>Sonegar</b> é esconder o bem do inventário.' },
    { id: 'xs-ce07', b: 'Cebraspe', tipo: 'CE', s: 'abe', d: 3, k: 'xs-c2', l: ['s1784'], q: 'A sucessão é regida pela lei vigente na data da morte, ainda que o inventário comece anos depois.', gab: 'C', com: 'A <b>morte</b> abre a sucessão.' },
    { id: 'xs-ce08', b: 'Cebraspe', tipo: 'CE', s: 'ace', d: 2, k: 'xs-c5', l: ['s1806'], pg: 'i', q: 'O herdeiro pode aceitar apenas uma parte da herança e renunciar ao resto.', gab: 'E', x: ['pode', 'não pode'], com: '<b>O correto seria:</b> a aceitação e a renúncia não valem <b>em parte</b>, com condição ou com prazo.' },
    { id: 'xs-ce09', b: 'Cebraspe', tipo: 'CE', s: 'tes', d: 3, k: 'xs-c15', l: ['s1858'], q: 'Quem completou 16 anos pode fazer testamento, mesmo sem ter 18 anos.', gab: 'C', com: 'É uma das exceções à regra da <b>maioridade</b>.' },
    { id: 'xs-fgv01', b: 'FGV', tipo: 'ME', s: 'tes', d: 3, k: 'xs-c14', l: ['s1845'], pg: 'kk-kk', q: 'Viúvo, com dois filhos, Otto deixou R$ 600.000,00 líquidos e quer favorecer um amigo em testamento. Não houve doações em vida. O valor máximo que o amigo pode receber é:',
      alt: ['R$ 150.000,00;', 'R$ 200.000,00;', 'R$ 300.000,00;', 'R$ 400.000,00;', 'R$ 600.000,00.'], gab: 2, com: 'A outra metade é a <b>legítima</b> dos filhos: 600 ÷ 2 = 300.', ex: ['Ficou abaixo do limite legal.', 'Dividiu por três, como se o amigo fosse filho.', '', 'Passou da metade disponível.', 'Ignorou os herdeiros necessários.'] },
    { id: 'xs-fgv02', b: 'FGV', tipo: 'ME', s: 'leg', d: 3, k: 'xs-c9', l: ['s1829'], pg: 'x-xxx', q: 'Paulo morreu casado em comunhão parcial e deixou dois filhos. Todos os bens foram comprados durante o casamento. Na herança de Paulo, a viúva:',
      alt: ['divide com os filhos em partes iguais;', 'não divide com os filhos, mas tem a sua meação;', 'recebe toda a herança;', 'nada recebe, nem a meação;', 'recebe um terço da herança.'], gab: 1, com: 'Ele <b>não deixou bens particulares</b>.', ex: ['Isso exigiria bens particulares do falecido.', '', 'Os descendentes vêm primeiro.', 'A meação já era dela pelo regime de bens.', 'Essa fração é da concorrência com os pais do falecido.'] },
    { id: 'xs-fgv03', b: 'FGV', tipo: 'ME', s: 'ace', d: 3, k: 'xs-c7', l: ['s1814'], pg: 'xxxx-', q: 'Condenado por matar o pai de forma dolosa, Beto foi excluído da herança por sentença. Ele tem uma filha, Nina, já nascida na época. A parte de Beto:',
      alt: ['é administrada por Beto em nome de Nina;', 'vai para o Município;', 'vai para os irmãos de Beto, e Nina nada recebe;', 'fica com Beto até a morte dele;', 'vai para Nina, como se Beto já tivesse morrido.'], gab: 4, com: 'A exclusão é <b>pessoal</b> e não atinge os descendentes.', ex: ['O excluído não pode administrar esses bens.', 'Há herdeiros na família.', 'Nina representa o pai excluído.', 'Ele foi excluído.', ''] },
    { id: 'xs-fgv04', b: 'FGV', tipo: 'ME', s: 'leg', d: 3, k: 'xs-c11', l: ['s1829'], pg: '-xxxx', q: 'Sem deixar testamento, pais, filhos nem cônjuge, Ivo morreu e deixou R$ 500.000,00. Tinha dois irmãos bilaterais e um unilateral, todos vivos. O irmão unilateral recebe:',
      alt: ['R$ 100.000,00;', 'R$ 125.000,00;', 'R$ 166.666,67;', 'R$ 200.000,00;', 'R$ 250.000,00.'], gab: 0, com: 'São partes de peso <b>2, 2 e 1</b>: 500 ÷ 5 = 100.', ex: ['', 'Dividiu a herança por quatro.', 'Dividiu em partes iguais.', 'É a parte de cada irmão bilateral.', 'Deu a ele a metade da herança.'] },
    { id: 'xs-fgv05', b: 'FGV', tipo: 'ME', s: 'abe', d: 3, k: 'xs-c3', l: ['s1784'], pg: 'xx-xx', q: 'Uma pessoa deixou bens de R$ 80.000,00 e dívidas de R$ 120.000,00. A filha é a única herdeira e tem casa própria. Quanto aos R$ 40.000,00 que faltam:',
      alt: ['a filha paga tudo com seus bens;', 'a filha paga a metade;', 'a filha não responde por eles;', 'a filha perde a casa própria;', 'a filha paga, se aceitou a herança.'], gab: 2, com: 'O limite é a <b>força da herança</b>.', ex: ['Ela só responde até o valor da herança.', 'A lei não prevê essa divisão.', '', 'Os bens dela não respondem pelo excesso.', 'A aceitação não aumenta o limite.'] },
    { id: 'xs-fgv06', b: 'FGV', tipo: 'ME', s: 'inv', d: 3, k: 'xs-c18', l: ['s1997'], pg: '-cccc', q: 'Em vida, um pai doou um terreno a um dos três filhos. No inventário, esse filho deve informar o valor da doação, para igualar as legítimas. Esse dever se chama:',
      alt: ['colação;', 'deserdação;', 'sonegação;', 'representação;', 'renúncia.'], gab: 0, com: 'Evita que um filho receba <b>mais do que os outros</b>.', ex: ['', 'É retirar a legítima por testamento.', 'É esconder o bem.', 'É herdar no lugar de quem morreu antes.', 'É recusar a herança.'] },
    { id: 'xs-fgv07', b: 'FGV', tipo: 'ME', s: 'leg', d: 3, k: 'xs-c10', l: ['s1829'], pg: 'xxx-x', q: 'Sem filhos e sem testamento, Rosa morreu e deixou o marido, o pai e a mãe. Ao marido cabe, na herança:',
      alt: ['toda a herança;', 'um quarto;', 'metade;', 'um terço;', 'nada.'], gab: 3, com: 'Os pais são ascendentes de <b>primeiro grau</b>.', ex: ['Os ascendentes vêm antes dele na ordem e dividem com ele.', 'Essa fração é de regra sobre descendentes.', 'Isso ocorreria com um só ascendente ou só com avós.', '', 'O cônjuge concorre com os ascendentes.'] },
    { id: 'xs-fcc01', b: 'FCC', tipo: 'ME', s: 'leg', d: 2, k: 'xs-c8', l: ['s1829'], pg: 'x-xxx', q: 'Na ordem da sucessão legítima, depois dos descendentes e antes do cônjuge sozinho, vêm os',
      alt: ['colaterais.', 'ascendentes.', 'tios.', 'credores.', 'irmãos.'], gab: 1, com: 'Eles dividem a herança <b>com o cônjuge</b>, se houver.', ex: ['Eles vêm por último.', '', 'Eles são colaterais.', 'Eles não são herdeiros.', 'Eles são colaterais.'] },
    { id: 'xs-fcc02', b: 'FCC', tipo: 'ME', s: 'ace', d: 2, k: 'xs-c4', l: ['s1806'], pg: 'xxxx-', q: 'A renúncia da herança deve constar de',
      alt: ['mensagem ao inventariante.', 'carta enviada aos demais herdeiros.', 'declaração verbal, com duas testemunhas.', 'contrato particular.', 'instrumento público ou termo judicial.'], gab: 4, com: 'O <b>silêncio</b> nunca vale como renúncia.', ex: ['A lei exige forma especial.', 'A lei exige forma especial.', 'A lei exige forma especial.', 'A lei exige forma especial.', ''] },
    { id: 'xs-fcc03', b: 'FCC', tipo: 'ME', s: 'tes', d: 3, k: 'xs-c17', l: ['s1858'], pg: 'kk-kk', q: 'O testamento particular escrito de próprio punho deve ser lido na presença de, pelo menos,',
      alt: ['1 testemunha.', '2 testemunhas.', '3 testemunhas.', '4 testemunhas.', '5 testemunhas.'], gab: 2, com: 'Elas também devem <b>assinar</b> o documento.', ex: ['A lei exige mais.', 'É o número do testamento público e do cerrado.', '', 'A lei exige menos.', 'A lei exige menos.'] },
    { id: 'xs-fcc04', b: 'FCC', tipo: 'ME', s: 'inv', d: 3, k: 'xs-c20', l: ['s1997'], pg: 'xx-xx', q: 'A partilha será sempre judicial se os herdeiros',
      alt: ['forem mais de três.', 'morarem em cidades diferentes.', 'divergirem.', 'forem irmãos unilaterais.', 'receberem bens imóveis.'], gab: 2, com: 'A lei traz ainda a hipótese de herdeiro <b>incapaz</b>.', ex: ['O número não importa.', 'A residência não importa.', '', 'O parentesco não importa.', 'O tipo de bem não importa.'] },
    { id: 'xs-fcc05', b: 'FCC', tipo: 'ME', s: 'tes', d: 1, k: 'xs-c13', l: ['s1845'], pg: '-xxxx', q: 'São herdeiros necessários',
      alt: ['os descendentes, os ascendentes e o cônjuge.', 'os descendentes e os irmãos.', 'os parentes até o quarto grau.', 'os descendentes, apenas.', 'o cônjuge e os colaterais.'], gab: 0, com: 'A eles a lei reserva a <b>metade</b> da herança.', ex: ['', 'Irmãos são colaterais.', 'Essa é a regra dos colaterais que podem herdar.', 'Faltaram os ascendentes e o cônjuge.', 'Os colaterais não são necessários.'] },
    { id: 'xs-fcc06', b: 'FCC', tipo: 'ME', s: 'ace', d: 3, k: 'xs-c7', l: ['s1814'], pg: 'ccc-c', q: 'Os descendentes do herdeiro excluído por indignidade',
      alt: ['também são excluídos.', 'só herdam se forem maiores.', 'herdam apenas a metade.', 'sucedem como se ele tivesse morrido antes da abertura da sucessão.', 'dependem de perdão do Ministério Público.'], gab: 3, com: 'A culpa do pai <b>não passa</b> aos filhos.', ex: ['Os efeitos são pessoais.', 'A lei não faz essa exigência.', 'Eles recebem a parte que seria dele.', '', 'A lei não faz essa exigência.'] },
    { id: 'xs-fcc07', b: 'FCC', tipo: 'ME', s: 'tes', d: 3, k: 'xs-c14', l: ['s1845'], pg: 'x-xxx', q: 'Sem herdeiros necessários, o testador pode dispor',
      alt: ['de um terço dos bens.', 'da totalidade dos bens.', 'de metade dos bens.', 'apenas dos bens móveis.', 'apenas do que não interessar aos irmãos.'], gab: 1, com: 'O limite da metade só existe para <b>proteger</b> esses herdeiros.', ex: ['Essa fração não é regra dos testamentos.', '', 'O limite vale se houver herdeiro necessário.', 'A lei não faz essa distinção.', 'Irmãos não são herdeiros necessários.'] },
    { id: 'xs-fcc08', b: 'FCC', tipo: 'ME', s: 'abe', d: 2, k: 'xs-c1', l: ['s1784'], pg: 'xxxx-', q: 'A herança transmite-se aos herdeiros',
      alt: ['com a partilha.', 'com o registro dos imóveis.', 'com o pagamento das dívidas.', 'com a nomeação do inventariante.', 'desde a abertura da sucessão, com a morte.'], gab: 4, com: 'É a regra conhecida como <b>saisine</b>.', ex: ['A partilha só divide o que já foi transmitido.', 'O registro vem depois.', 'O pagamento não define a transmissão.', 'Ele apenas administra a herança.', ''] }
  ]
});
})();
