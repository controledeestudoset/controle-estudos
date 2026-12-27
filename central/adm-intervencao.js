/* Central de Estudos — Direito Administrativo › Intervenção na propriedade. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm', D = 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3365.htm', S = 'https://www.planalto.gov.br/ccivil_03/leis/l4132.htm', T = 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del0025.htm';
centralAdd({
  id: 'adm-intervencao', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, arts. 5º, 182, 184, 185 e 243; Decreto-Lei 3.365/1941; Lei 4.132/1962; e Decreto-Lei 25/1937, conferidos no Planalto; servidão, limitação, ocupação e retrocessão em resumo nosso, conferidos em material de estudo; casos e questões próprios',
  resumo: [
    { t: '🏠 Restringir × tomar a propriedade', ini: 'o Estado pode limitar o uso de um imóvel ou até ficar com ele. Tudo depende do interesse público.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Restritiva</th><th>Supressiva</th></tr></thead><tbody>
      <tr><td><b>O dono</b></td><td><b>Continua</b> dono</td><td><b>Perde</b> o bem</td></tr>
      <tr><td><b>Formas</b></td><td>Servidão, requisição, ocupação, limitação, tombamento</td><td><b>Desapro&shy;priação</b></td></tr></tbody></table></div>
      <p><b>Função social:</b> a propriedade é protegida, mas deve <b>servir também à sociedade</b>.</p>
      <p><b>Limitação administrativa:</b> regra <b>geral</b> que atinge todos na mesma situação.</p>
      <ul><li><b>Exemplo:</b> limite de altura dos prédios de um bairro.</li><li>Em regra, <b>não</b> gera indenização.</li></ul>
      <p><b>Como diferenciar?</b> A limitação vale para <b>todos</b>. A servidão e o tombamento atingem, em regra, um bem <b>determinado</b>.</p>` },
    { t: '🔌 Servidão, requisição e ocupação', ini: 'o fio de alta tensão passa sobre a fazenda. Isso é uma servidão.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Servidão</th><th>Requisição</th><th>Ocupação</th></tr></thead><tbody>
      <tr><td><b>Motivo</b></td><td>Obra ou <b>serviço</b></td><td><b>Perigo</b> iminente</td><td>Apoio a uma <b>obra</b></td></tr>
      <tr><td><b>Dura</b></td><td>Em regra, <b>sempre</b></td><td>Enquanto há perigo</td><td>Um <b>tempo</b></td></tr>
      <tr><td><b>Atinge</b></td><td>Imóvel</td><td>Bens e <b>serviços</b></td><td>Imóvel</td></tr></tbody></table></div>
      <p><b>Indenização da requisição:</b> é <b>depois</b> do uso e <b>só se houver dano</b>.</p>
      <p><b>Indenização da servidão:</b> também depende de <b>prejuízo</b>. Se couber, vem <b>antes</b>.</p>
      <p><b>Exemplo de requisição:</b> usar um ginásio particular para abrigar vítimas de enchente.</p>
      <p><b>Exemplo de ocupação:</b> guardar máquinas no terreno vizinho à obra da estrada.</p>` },
    { t: '🏛️ Tombamento', ini: 'tombar é proteger um bem de valor histórico ou artístico. O bem continua com o dono.', h: `
      <p><b>O dono do bem tombado:</b></p>
      <ul><li>deve <b>conservar</b> o bem;</li><li><b>não pode</b> demolir, em nenhum caso;</li><li>só pode <b>pintar, reparar ou restaurar</b> com autorização;</li><li>pode <b>vender</b>, se o bem for particular.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tipo</th><th>Quando</th></tr></thead><tbody>
      <tr><td><b>De ofício</b></td><td>O bem é <b>público</b></td></tr>
      <tr><td><b>Voluntário</b></td><td>O dono particular <b>aceita</b></td></tr>
      <tr><td><b>Compulsório</b></td><td>O dono particular <b>não aceita</b></td></tr></tbody></table></div>
      <p><b>Vizinhos também são atingidos:</b> não podem fazer obra que <b>esconda</b> o bem tombado.</p>
      <p><b>Bem público tombado</b> só pode passar de um <b>ente para outro</b> (União, estado ou município).</p>
      <p>Em regra, <b>não há indenização</b>.</p>` },
    { t: '📝 Desapropriação: como funciona', ini: 'o governo precisa do terreno para fazer um hospital. Ele declara isso, paga e fica com o bem.', h: `
      <p><b>Três motivos:</b> <b>necessidade</b> pública (urgente), <b>utilidade</b> pública (conveniente) e <b>interesse social</b> (melhor uso da terra).</p>
      <p><b>Duas fases:</b></p>
      <ul><li><b>Declaratória:</b> um decreto (ou uma lei) diz que o bem interessa.</li><li><b>Executória:</b> há <b>acordo</b> ou <b>processo judicial</b>, e o pagamento.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Motivo</th><th>O decreto vale por</th></tr></thead><tbody>
      <tr><td>Necessidade ou utilidade</td><td><b>5 anos</b></td></tr>
      <tr><td>Interesse social</td><td><b>2 anos</b></td></tr></tbody></table></div>
      <p><b>Regra da indenização:</b> <b>justa, prévia e em dinheiro</b>.</p>
      <p><b>No processo judicial,</b> o dono só discute o <b>preço</b> ou um <b>vício do processo</b>. O juiz não decide ali se há mesmo utilidade pública.</p>
      <p><b>Urgência:</b> o governo deposita o valor e pode entrar no imóvel <b>antes do fim</b> do processo.</p>
      <p><b>Bem público:</b> a União pode desapropriar o do estado, e o estado, o do <b>seu</b> município, com autorização da <b>lei</b>. O contrário não pode.</p>` },
    { t: '⚠️ Casos especiais', ini: 'nem toda desapropriação é paga em dinheiro. Em alguns casos, ela funciona como punição.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Caso</th><th>Quem</th><th>Pagamento</th></tr></thead><tbody>
      <tr><td><b>Imóvel urbano</b> mal usado</td><td><b>Município</b></td><td>Títulos da dívida <b>pública</b>, até <b>10 anos</b></td></tr>
      <tr><td><b>Reforma agrária</b></td><td><b>União</b></td><td>Títulos da dívida <b>agrária</b>, até <b>20 anos</b></td></tr>
      <tr><td><b>Droga ou trabalho escravo</b></td><td>União</td><td><b>Nada</b></td></tr></tbody></table></div>
      <p><b>Urbano:</b> antes, o município exige construir e, depois, cobra <b>IPTU progressivo</b>.</p>
      <p><b>Reforma agrária:</b> as benfeitorias úteis e necessárias são pagas em <b>dinheiro</b>. Não atinge a propriedade <b>produtiva</b>, nem a pequena e a média de quem só tem ela.</p>
      <p><b>Mudou o destino do bem?</b></p>
      <ul><li>Ia ser escola e virou hospital: é <b>válido</b>, pois segue o interesse público.</li><li>Foi repassado a um amigo do prefeito: é <b>ilícito</b>. O antigo dono pode pedir o bem de volta ou perdas e danos (<b>retrocessão</b>).</li></ul>
      <p><b>Desapropriação indireta:</b> o Estado <b>toma o bem sem seguir o processo</b>. O dono pode pedir indenização.</p>` }
  ],
  bizus: ['Limitação é para todos; servidão é para um.', 'Requisição: perigo agora, paga depois e se houver dano.', 'Tombado: pode vender, não pode demolir.', 'Utilidade, 5 anos; social, 2 anos.', 'Cidade 10, campo 20, droga zero.'],
  jogos: [
    { id: 'zd-j1', tipo: 'liga', t: 'O dono perde o bem?', op: ['Perde', 'Não perde'], itens: [
      { q: 'Tombamento', r: 1, e: 'É forma restritiva.' }, { q: 'Desapropriação', r: 0, e: 'É a forma supressiva.' }] },
    { id: 'zd-j2', tipo: 'liga', t: 'Qual a intervenção?', op: ['Servidão', 'Requisição', 'Ocupação'], itens: [
      { q: 'Usar barcos particulares em uma enchente', r: 1, e: 'Há perigo iminente.' }, { q: 'Passar um gasoduto pelo terreno', r: 0, e: 'É uso duradouro para um serviço.' }, { q: 'Guardar material da obra ao lado', r: 2, e: 'É apoio temporário.' }] },
    { id: 'zd-j3', tipo: 'liga', t: 'O dono do bem tombado pode?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Demolir a casa', r: 1, e: 'É proibido em qualquer caso.' }, { q: 'Vender a casa', r: 0, e: 'O bem particular pode ser vendido.' }] },
    { id: 'zd-j4', tipo: 'liga', t: 'O decreto vale por quanto tempo?', op: ['5 anos', '2 anos'], itens: [
      { q: 'Interesse social', r: 1, e: 'Está na Lei 4.132/1962.' }, { q: 'Utilidade pública', r: 0, e: 'Está no Decreto-Lei 3.365/1941.' }] },
    { id: 'zd-j5', tipo: 'liga', t: 'Como se paga?', op: ['Dinheiro', 'Títulos', 'Não se paga'], itens: [
      { q: 'Terra com plantação de maconha', r: 2, e: 'Não há indenização.' }, { q: 'Terreno para um hospital', r: 0, e: 'É a regra geral.' }, { q: 'Fazenda improdutiva para reforma agrária', r: 1, e: 'São títulos da dívida agrária.' }] }
  ],
  fonte: {
    c5: { r: 'CF, art. 5º, XXIII a XXV', u: C, t: 'XXIII - a propriedade atenderá a sua <b>função social</b>; XXIV - a lei estabelecerá o procedimento para desapropriação por necessidade ou utilidade pública, ou por interesse social, mediante <b>justa e prévia indenização em dinheiro</b>, ressalvados os casos previstos nesta Constituição; XXV - no caso de <b>iminente perigo público</b>, a autoridade competente poderá usar de propriedade particular, assegurada ao proprietário indenização <b>ulterior, se houver dano</b>;' },
    c182: { r: 'CF, art. 182, § 4º', u: C, t: '§ 4º É facultado ao Poder Público <b>municipal</b> […] exigir […] do proprietário do solo urbano não edificado, subutilizado ou não utilizado, que promova seu adequado aproveitamento, sob pena, <b>sucessivamente</b>, de: I - parcelamento ou edificação compulsórios; II - imposto sobre a propriedade predial e territorial urbana <b>progressivo no tempo</b>; III - desapropriação com pagamento mediante <b>títulos da dívida pública</b> […], com prazo de resgate de até <b>dez anos</b> […]' },
    c184: { r: 'CF, arts. 184, caput e § 1º, e 185', u: C, t: 'Artigo 184. Compete à <b>União</b> desapropriar por interesse social, para fins de <b>reforma agrária</b>, o imóvel rural que não esteja cumprindo sua função social, mediante prévia e justa indenização em <b>títulos da dívida agrária</b> […], resgatáveis no prazo de até <b>vinte anos</b> […]. § 1º As benfeitorias úteis e necessárias serão indenizadas em <b>dinheiro</b>. […] Artigo 185. São <b>insuscetíveis</b> de desapropriação para fins de reforma agrária: I - a pequena e média propriedade rural, assim definida em lei, desde que seu proprietário não possua outra; II - a <b>propriedade produtiva</b>.' },
    c243: { r: 'CF, art. 243, caput', u: C, t: 'Artigo 243. As propriedades rurais e urbanas de qualquer região do País onde forem localizadas <b>culturas ilegais de plantas psicotrópicas</b> ou a exploração de <b>trabalho escravo</b> na forma da lei serão expropriadas e destinadas à reforma agrária e a programas de habitação popular, <b>sem qualquer indenização</b> ao proprietário […]' },
    d10: { r: 'Decreto-Lei 3.365/1941, arts. 9º, 10 e 20', u: D, t: 'Artigo 9º Ao Poder Judiciário é vedado, no processo de desapropriação, decidir se se verificam ou não os casos de <b>utilidade pública</b>. Artigo 10. A desapropriação deverá efetivar-se mediante <b>acordo</b> ou intentar-se <b>judicialmente</b>, dentro de <b>cinco anos</b>, contados da data da expedição do respectivo decreto e findos os quais este caducará. […] Artigo 20. A contestação só poderá versar sobre <b>vício do processo judicial ou impugnação do preço</b>; qualquer outra questão deverá ser decidida por ação direta.' },
    s3: { r: 'Lei 4.132/1962, art. 3º', u: S, t: 'Artigo 3º O expropriante tem o prazo de <b>2 (dois) anos</b>, a partir da decretação da desapropriação por <b>interesse social</b>, para efetivar a aludida desapropriação e iniciar as providências de aproveitamento do bem expropriado.' },
    t17: { r: 'Decreto-Lei 25/1937, arts. 6º, 17 e 18', u: T, t: 'Artigo 6º O tombamento de coisa pertencente à pessoa natural ou à pessoa jurídica de direito privado se fará <b>voluntária ou compulsoriamente</b>. […] Artigo 17. As coisas tombadas não poderão, <b>em caso nenhum ser destruídas, demolidas ou mutiladas</b>, nem, sem prévia autorização especial […], ser reparadas, pintadas ou restauradas […]. Artigo 18. Sem prévia autorização […], não se poderá, na <b>vizinhança</b> da coisa tombada, fazer construção que lhe impeça ou reduza a visibilidade […]' }
  },
  lei: [['c5'], ['c5'], ['t17'], ['d10', 's3', 'c5'], ['c182', 'c184', 'c243']],
  subs: [['res', 'Restringir ou tomar'], ['srv', 'Servidão, requisição e ocupação'], ['tom', 'Tombamento'], ['des', 'Desapropriação'], ['esp', 'Casos especiais']],
  tec: [],
  cards: [
    { id: 'zd-c1', f: 'Intervenção restritiva × supressiva?', v: '• Restritiva: o dono <b>continua</b><br>• Supressiva: o dono <b>perde</b> o bem' },
    { id: 'zd-c2', f: 'O que é limitação administrativa?', v: 'Regra <b>geral</b><br>Em regra, sem indenização' },
    { id: 'zd-c3', f: 'O que é servidão administrativa?', v: 'Uso <b>duradouro</b> do imóvel para um serviço<br>Exemplo: rede elétrica' },
    { id: 'zd-c4', f: 'Requisição: motivo e indenização?', v: '• <b>Perigo</b> iminente<br>• Paga <b>depois</b>, se houver dano' },
    { id: 'zd-c5', f: 'O que é ocupação temporária?', v: 'Uso por um <b>tempo</b>, para apoiar uma obra' },
    { id: 'zd-c6', f: 'Bem tombado: pode vender? Pode demolir?', v: '• Vender: <b>sim</b>, se particular<br>• Demolir: <b>nunca</b>' },
    { id: 'zd-c7', f: 'Tombamento compulsório: quando?', v: 'O dono particular <b>não aceita</b>' },
    { id: 'zd-c8', f: 'Decreto de desapropriação: prazos?', v: '• Utilidade ou necessidade: <b>5 anos</b><br>• Interesse social: <b>2 anos</b>' },
    { id: 'zd-c9', f: 'O que o dono pode discutir no processo?', v: 'O <b>preço</b> ou <b>vício do processo</b>' },
    { id: 'zd-c10', f: 'Regra da indenização na desapropriação?', v: '<b>Justa, prévia e em dinheiro</b>' },
    { id: 'zd-c11', f: 'Imóvel urbano mal usado: quem e como paga?', v: '<b>Município</b><br>Títulos da dívida pública, até <b>10 anos</b>' },
    { id: 'zd-c12', f: 'Reforma agrária: quem e como paga?', v: '<b>União</b><br>Títulos da dívida agrária, até <b>20 anos</b>' },
    { id: 'zd-c13', f: 'Terra com droga ou trabalho escravo?', v: 'Tomada <b>sem indenização</b>' },
    { id: 'zd-c14', f: 'Desvio do destino do bem: válido?', v: '• Outro fim <b>público</b>: válido<br>• Fim particular: ilícito, cabe <b>retrocessão</b>' },
    { id: 'zd-c15', f: 'O que é desapropriação indireta?', v: 'O Estado toma o bem <b>sem o processo</b>' }
  ],
  questoes: [
    { id: 'zd-ce01', b: 'Cebraspe', tipo: 'CE', s: 'res', d: 2, k: 'zd-c1', q: 'A desapropriação é forma de intervenção supressiva, pois retira a propriedade do particular.', gab: 'C', com: 'As demais formas são <b>restritivas</b>: o dono continua dono.' },
    { id: 'zd-ce02', b: 'Cebraspe', tipo: 'CE', s: 'res', d: 3, k: 'zd-c2', pg: 'c', q: 'A norma municipal que limita a altura de todos os prédios de um bairro é exemplo de servidão administrativa.', gab: 'E', x: ['servidão administrativa', 'limitação administrativa'], com: '<b>O correto seria:</b> ela é <b>geral</b>, e não dirigida a um imóvel determinado.' },
    { id: 'zd-ce03', b: 'Cebraspe', tipo: 'CE', s: 'srv', d: 3, k: 'zd-c4', l: ['c5'], pg: 'i', q: 'Na requisição administrativa, a indenização é prévia e sempre devida.', gab: 'E', x: ['prévia e sempre devida', 'posterior e devida apenas se houver dano'], com: '<b>O correto seria:</b> o motivo é o <b>perigo público iminente</b>, que não permite esperar.' },
    { id: 'zd-ce04', b: 'Cebraspe', tipo: 'CE', s: 'srv', d: 2, k: 'zd-c3', q: 'A passagem de rede elétrica por terreno particular é exemplo de servidão administrativa.', gab: 'C', com: 'O uso é <b>duradouro</b> e serve a um serviço público.' },
    { id: 'zd-ce05', b: 'Cebraspe', tipo: 'CE', s: 'tom', d: 3, k: 'zd-c6', l: ['t17'], pg: 'x', q: 'O proprietário de casa tombada não pode vendê-la.', gab: 'E', x: ['não pode vendê-la', 'pode vendê-la, mas não demoli-la'], com: '<b>O correto seria:</b> o tombamento restringe o uso, mas <b>não retira</b> a propriedade.' },
    { id: 'zd-ce06', b: 'Cebraspe', tipo: 'CE', s: 'des', d: 3, k: 'zd-c8', l: ['d10', 's3'], pg: 't', q: 'O decreto que declara a utilidade pública de um bem caduca em dois anos.', gab: 'E', x: ['dois', 'cinco'], com: '<b>O correto seria:</b> o prazo menor vale para o <b>interesse social</b>.' },
    { id: 'zd-ce07', b: 'Cebraspe', tipo: 'CE', s: 'des', d: 3, k: 'zd-c9', l: ['d10'], q: 'Na ação de desapropriação, a contestação só pode tratar de vício do processo judicial ou do preço.', gab: 'C', com: 'Outras questões exigem uma <b>ação própria</b>.' },
    { id: 'zd-ce08', b: 'Cebraspe', tipo: 'CE', s: 'esp', d: 3, k: 'zd-c12', l: ['c184'], q: 'As benfeitorias úteis e necessárias do imóvel desapropriado para reforma agrária são indenizadas em dinheiro.', gab: 'C', com: 'Já a <b>terra</b> é paga em títulos da dívida agrária.' },
    { id: 'zd-ce09', b: 'Cebraspe', tipo: 'CE', s: 'esp', d: 3, k: 'zd-c14', pg: 'r', q: 'O uso do bem desapropriado em fim público diverso do previsto torna ilícita a desapropriação.', gab: 'E', x: ['torna ilícita a desapropriação', 'não torna ilícita a desapropriação'], com: '<b>O correto seria:</b> o vício só existe quando o destino <b>foge do interesse público</b>.' },
    { id: 'zd-fgv01', b: 'FGV', tipo: 'ME', s: 'srv', d: 3, k: 'zd-c4', l: ['c5'], pg: 'c-ccc', q: 'Durante uma enchente, a defesa civil usou um galpão particular como abrigo por dez dias. O galpão foi devolvido com o piso destruído. O proprietário:',
      alt: ['não será indenizado, pois havia perigo;', 'terá direito a indenização posterior, pelo dano;', 'deveria ter sido indenizado antes do uso;', 'perdeu a propriedade do galpão;', 'podia recusar o uso.'], gab: 1, com: 'O uso foi uma <b>requisição</b>.', ex: ['O dano deve ser reparado.', '', 'A Constituição prevê o pagamento posterior.', 'A requisição é temporária.', 'O perigo iminente autoriza o uso.'] },
    { id: 'zd-fgv02', b: 'FGV', tipo: 'ME', s: 'tom', d: 3, k: 'zd-c7', l: ['t17'], pg: 'cccc-', q: 'O dono de um casarão antigo não concordou com o tombamento. Mesmo assim, o processo seguiu, com defesa, e o bem foi tombado. Esse tombamento é:',
      alt: ['nulo, por falta de acordo;', 'voluntário;', 'de ofício;', 'uma desapropriação;', 'compulsório.'], gab: 4, com: 'A lei permite tombar <b>sem a concordância</b> do dono.', ex: ['A concordância não é obrigatória.', 'O dono não aceitou.', 'Essa forma é para bens públicos.', 'O dono não perdeu o bem.', ''] },
    { id: 'zd-fgv03', b: 'FGV', tipo: 'ME', s: 'esp', d: 3, k: 'zd-c13', l: ['c243'], pg: 'cc-cc', q: 'Em uma fazenda produtiva, a polícia encontrou trabalhadores em situação de escravidão, com exploração feita pelo próprio dono. Comprovado o fato, na forma da lei, a propriedade será:',
      alt: ['desapropriada, com títulos da dívida agrária;', 'desapropriada, com pagamento em dinheiro;', 'expropriada, sem indenização;', 'mantida com o dono, por ser produtiva;', 'apenas tombada.'], gab: 2, com: 'É a regra do <b>art. 243</b> da Constituição.', ex: ['Isso vale para a reforma agrária comum.', 'Nesse caso, não há pagamento.', '', 'A produtividade não protege nesse caso.', 'O tombamento protege bens de valor cultural.'] },
    { id: 'zd-fgv04', b: 'FGV', tipo: 'ME', s: 'des', d: 3, k: 'zd-c10', l: ['c5'], pg: '-cccc', q: 'Um estado declarou de utilidade pública um terreno para construir uma escola. O dono aceitou o valor ofertado. O pagamento deve ser feito:',
      alt: ['em dinheiro, de forma prévia e justa;', 'em títulos da dívida agrária;', 'em dinheiro, só depois da construção;', 'só se houver dano ao terreno;', 'em títulos da dívida pública, em dez anos.'], gab: 0, com: 'É a <b>regra geral</b> da Constituição.', ex: ['', 'Isso vale para a reforma agrária.', 'O pagamento é prévio.', 'Isso vale para a requisição.', 'Isso vale para o imóvel urbano mal usado.'] },
    { id: 'zd-fgv05', b: 'FGV', tipo: 'ME', s: 'esp', d: 3, k: 'zd-c11', l: ['c182'], pg: 'ccc-c', q: 'Um terreno no centro da cidade está vazio há anos. O município já exigiu a construção e cobrou IPTU progressivo no tempo, sem resultado. O próximo passo previsto na Constituição é:',
      alt: ['o confisco do terreno;', 'a requisição do terreno;', 'a desapropriação pela União, para reforma agrária;', 'a desapropriação com títulos da dívida pública;', 'o tombamento.'], gab: 3, com: 'As medidas são <b>sucessivas</b>.', ex: ['O confisco é para drogas e trabalho escravo.', 'Ela exige perigo iminente.', 'Ela é para imóvel rural.', '', 'Ele protege bens de valor cultural.'] },
    { id: 'zd-fgv06', b: 'FGV', tipo: 'ME', s: 'esp', d: 3, k: 'zd-c15', pg: 'c-ccc', q: 'Sem decreto, sem processo e sem pagamento, um município tomou um terreno particular e abriu nele uma avenida. O proprietário pode:',
      alt: ['apenas aguardar;', 'pedir indenização na Justiça;', 'pedir o tombamento da avenida;', 'cobrar pedágio dos motoristas;', 'exigir sempre a demolição da avenida.'], gab: 1, com: 'É a <b>desapropriação indireta</b>.', ex: ['Ele tem direito a reparação.', '', 'Isso não repara a perda.', 'A via passou a ser pública.', 'O bem incorporado não volta: resolve-se em dinheiro.'] },
    { id: 'zd-fgv07', b: 'FGV', tipo: 'ME', s: 'srv', d: 3, k: 'zd-c5', pg: 'cccc-', q: 'Para guardar tratores durante a reforma de uma rodovia, um estado usou por seis meses um terreno vizinho, sem construções. Não havia perigo. Trata-se de:',
      alt: ['limitação administrativa;', 'requisição administrativa;', 'servidão administrativa;', 'desapropriação;', 'ocupação temporária.'], gab: 4, com: 'O uso apoia a <b>obra</b> e tem fim previsto.', ex: ['Ela é uma regra geral.', 'Ela exige perigo iminente.', 'Ela é duradoura.', 'O dono não perdeu o bem.', ''] },
    { id: 'zd-fcc01', b: 'FCC', tipo: 'ME', s: 'tom', d: 2, k: 'zd-c6', l: ['t17'], pg: 'cc-cc', q: 'As coisas tombadas, em caso nenhum, poderão ser',
      alt: ['vendidas.', 'visitadas.', 'demolidas.', 'pintadas.', 'restauradas.'], gab: 2, com: 'A <b>preservação</b> é o objetivo do tombamento.', ex: ['O bem particular pode ser vendido.', 'A visita não é proibida pela lei.', '', 'Podem ser, com autorização.', 'Podem ser, com autorização.'] },
    { id: 'zd-fcc02', b: 'FCC', tipo: 'ME', s: 'des', d: 2, k: 'zd-c8', l: ['s3'], pg: 'c-ccc', q: 'Declarado o interesse social, o prazo para efetivar a desapropriação é de',
      alt: ['1 ano.', '2 anos.', '5 anos.', '10 anos.', '20 anos.'], gab: 1, com: 'Está na <b>Lei 4.132/1962</b>.', ex: ['É o tempo de espera para nova declaração, na utilidade pública.', '', 'É o prazo na utilidade pública.', 'É o prazo dos títulos no imóvel urbano.', 'É o prazo dos títulos da dívida agrária.'] },
    { id: 'zd-fcc03', b: 'FCC', tipo: 'ME', s: 'esp', d: 2, k: 'zd-c12', l: ['c184'], pg: '-cccc', q: 'A desapropriação para fins de reforma agrária compete',
      alt: ['à União.', 'aos estados.', 'ao Poder Judiciário.', 'aos municípios.', 'às concessionárias.'], gab: 0, com: 'O pagamento é em títulos da <b>dívida agrária</b>.', ex: ['', 'A Constituição reserva a outro ente.', 'Ele julga a ação, mas não desapropria.', 'Eles atuam no imóvel urbano.', 'A competência é de um ente da Federação.'] },
    { id: 'zd-fcc04', b: 'FCC', tipo: 'ME', s: 'res', d: 2, k: 'zd-c1', pg: 'ccc-c', q: 'É forma de intervenção supressiva na propriedade',
      alt: ['a requisição de imóvel.', 'o tombamento.', 'a servidão.', 'a desapropriação.', 'a limitação administrativa.'], gab: 3, com: 'Só ela <b>tira</b> o bem do dono.', ex: ['É forma restritiva.', 'É forma restritiva.', 'É forma restritiva.', '', 'É forma restritiva.'] },
    { id: 'zd-fcc05', b: 'FCC', tipo: 'ME', s: 'esp', d: 3, k: 'zd-c12', l: ['c184'], pg: 'c-ccc', q: 'Não pode ser desapropriada para fins de reforma agrária a propriedade',
      alt: ['improdutiva.', 'produtiva.', 'que não cumpre a função social.', 'com mais de um dono.', 'rural acima de certo tamanho.'], gab: 1, com: 'Também não pode a <b>pequena ou média</b> de quem só tem ela.', ex: ['Ela pode ser desapropriada.', '', 'Esse é o motivo da desapropriação.', 'A Constituição não traz essa proteção.', 'O tamanho, sozinho, não impede.'] },
    { id: 'zd-fcc06', b: 'FCC', tipo: 'ME', s: 'srv', d: 2, k: 'zd-c3', pg: 'cccc-', q: 'O direito de uso de imóvel particular, em regra permanente, para a execução de obra ou serviço público é a',
      alt: ['requisição.', 'retrocessão.', 'ocupação temporária.', 'limitação administrativa.', 'servidão administrativa.'], gab: 4, com: 'Exemplo: <b>gasoduto</b> sob uma fazenda.', ex: ['Ela dura enquanto há perigo.', 'Ela é o direito do antigo dono.', 'Ela tem fim previsto.', 'Ela é uma regra geral.', ''] },
    { id: 'zd-fcc07', b: 'FCC', tipo: 'ME', s: 'esp', d: 3, k: 'zd-c14', pg: 'cc-cc', q: 'Um imóvel foi desapropriado para virar escola, mas a prefeitura o entregou a um empresário amigo do prefeito. O antigo dono pode invocar',
      alt: ['o tombamento.', 'a requisição.', 'a retrocessão.', 'a servidão.', 'o usucapião.'], gab: 2, com: 'Houve <b>desvio de finalidade</b>.', ex: ['Ele protege bens de valor cultural.', 'Ela trata de perigo iminente.', '', 'Ela trata de uso para serviço público.', 'O caso não trata de tempo de posse.'] },
    { id: 'zd-fcc08', b: 'FCC', tipo: 'ME', s: 'des', d: 1, k: 'zd-c10', l: ['c5'], pg: '-cccc', q: 'Em regra, a indenização na desapropriação deve ser',
      alt: ['justa, prévia e em dinheiro.', 'prévia e em bens públicos.', 'posterior e em dinheiro.', 'posterior e em títulos.', 'simbólica.'], gab: 0, com: 'A própria Constituição prevê <b>exceções</b>.', ex: ['', 'O pagamento é em dinheiro.', 'O pagamento é prévio.', 'A regra é o contrário.', 'O valor deve ser justo.'] }
  ]
});
})();
