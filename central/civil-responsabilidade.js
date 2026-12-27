/* Central de Estudos — Direito Civil › Responsabilidade civil. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm';
centralAdd({
  id: 'civil-responsabilidade', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Código Civil, arts. 186 a 188, 206, § 3º, V, e 927 a 954, conferidos no Planalto; súmulas do STJ e causas que rompem o nexo conferidas em material de estudo; situações próprias',
  resumo: [
    { t: '🧩 Elementos e culpa', ini: 'quem causa dano a outra pessoa pode ter de pagar por ele.', h: `
      <p><b>Regra:</b> a responsabilidade é <b>subjetiva</b>, isto é, depende de culpa. São quatro elementos:</p>
      <ul><li><b>conduta</b>: ação ou omissão;</li><li><b>culpa</b>: intenção, negligência ou imprudência;</li><li><b>dano</b>: material ou moral;</li><li><b>nexo causal</b>: a conduta causou o dano.</li></ul>
      <p><b>Abuso de direito</b> também é ato ilícito: a pessoa tem o direito, mas <b>passa dos limites</b> ao usá-lo.</p>
      <p><b>Prazo:</b> a pretensão de reparação civil prescreve em <b>3 anos</b>.</p>` },
    { t: '⚡ Responsabilidade objetiva', ini: 'em alguns casos, a vítima não precisa provar a culpa de ninguém.', h: `
      <p><b>Quando ocorre:</b></p>
      <ul><li>a <b>lei</b> prevê; ou</li><li>a <b>atividade</b> normal do autor traz, por natureza, <b>risco</b> para os outros.</li></ul>
      <p><b>Continua necessário:</b> provar o <b>dano</b> e o <b>nexo causal</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Quem responde</th><th>Pelo quê</th></tr></thead><tbody>
      <tr><td><b>Empresa</b></td><td>Danos dos produtos que pôs em circulação</td></tr>
      <tr><td><b>Dono do animal</b></td><td>Danos do animal, salvo <b>culpa da vítima</b> ou <b>força maior</b></td></tr>
      <tr><td><b>Morador do prédio</b></td><td>Coisas que caem ou são jogadas dele</td></tr></tbody></table></div>` },
    { t: '👨‍👧 Dano causado por outra pessoa', ini: 'às vezes, paga quem não causou o dano, porque respondia por quem o causou.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Quem paga</th><th>Por quem</th></tr></thead><tbody>
      <tr><td><b>Pais</b></td><td>Filhos menores sob sua autoridade e companhia</td></tr>
      <tr><td><b>Tutor e curador</b></td><td>Pupilos e curatelados</td></tr>
      <tr><td><b>Empregador</b></td><td>Empregados, no trabalho ou <b>em razão dele</b></td></tr>
      <tr><td><b>Dono de hotel</b></td><td>Hóspedes</td></tr></tbody></table></div>
      <p>Todos respondem <b>mesmo sem culpa própria</b> e de forma <b>solidária</b> com quem causou o dano.</p>
      <p><b>Regresso:</b> quem pagou pode cobrar do causador. A exceção é o <b>descendente incapaz</b>.</p>
      <p><b>O incapaz também pode pagar</b>, se os responsáveis não tiverem essa obrigação ou não tiverem dinheiro. O valor é <b>equitativo</b> e não pode deixá-lo sem o necessário.</p>` },
    { t: '🛡️ O que afasta e a relação com o crime', ini: 'nem todo dano é ilícito, e nem todo processo criminal decide o caso civil.', h: `
      <p><b>Não são atos ilícitos:</b></p>
      <ul><li>legítima defesa;</li><li>exercício regular de um direito;</li><li>destruir coisa alheia para afastar <b>perigo iminente</b>, sem excesso.</li></ul>
      <p><b>Atenção ao perigo iminente:</b> se a vítima não causou o perigo, ela <b>tem direito à indenização</b>, mesmo sem ilícito.</p>
      <p><b>Rompem o nexo causal:</b> culpa <b>exclusiva</b> da vítima, caso fortuito e força maior.</p>
      <p><b>Justiça criminal:</b> as responsabilidades são <b>independentes</b>. Mas, se lá se decidiu sobre a <b>existência do fato</b> ou a <b>autoria</b>, isso não se discute mais no cível.</p>` },
    { t: '💰 Indenização', ini: 'a ideia é reparar o dano, no tamanho dele.', h: `
      <p><b>Medida:</b> a <b>extensão do dano</b>, e não a gravidade da culpa.</p>
      <ul><li><b>Culpa pequena e dano enorme:</b> o juiz <b>pode reduzir</b> o valor.</li><li><b>Vítima também teve culpa:</b> o valor leva em conta a culpa dos dois.</li></ul>
      <p><b>Pode somar?</b> Sim, para o STJ:</p>
      <ul><li>dano <b>material + moral</b> (Súmula 37);</li><li>dano <b>estético + moral</b> (Súmula 387).</li></ul>
      <p><b>Mais de um autor:</b> todos respondem de forma <b>solidária</b>.</p>
      <p><b>Herança:</b> passam aos herdeiros o direito de cobrar e o dever de pagar.</p>
      <p><b>Uso comercial da imagem</b> sem autorização: não precisa provar prejuízo (Súmula 403 do STJ).</p>` }
  ],
  bizus: ['Conduta, culpa, dano e nexo.', 'Objetiva: some a culpa, fica o nexo.', 'O patrão paga, mas cobra do empregado.', 'Crime decidiu fato e autor? O cível não rediscute.', 'O dano dá a medida.'],
  jogos: [
    { id: 'xr-j1', tipo: 'liga', t: 'Qual é o elemento?', op: ['Conduta', 'Culpa', 'Nexo causal'], itens: [
      { q: 'O motorista atravessou a rua', r: 0, e: 'É a ação.' }, { q: 'Ele estava desatento', r: 1, e: 'É negligência.' }, { q: 'A batida causou a fratura', r: 2, e: 'Liga a conduta ao dano.' }] },
    { id: 'xr-j2', tipo: 'liga', t: 'É preciso provar?', op: ['Precisa', 'Não precisa'], itens: [
      { q: 'O nexo causal, na responsabilidade objetiva', r: 0, e: 'Sem nexo, não há dever de pagar.' }, { q: 'A culpa, na responsabilidade objetiva', r: 1, e: 'É a culpa que se dispensa.' }] },
    { id: 'xr-j3', tipo: 'liga', t: 'Pode cobrar depois de quem causou?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Empregador que pagou pelo empregado', r: 0, e: 'Ele tem direito de regresso.' }, { q: 'Pai que pagou pelo filho de 10 anos', r: 1, e: 'O filho é descendente incapaz.' }] },
    { id: 'xr-j4', tipo: 'liga', t: 'Rompe o nexo causal?', op: ['Rompe', 'Não rompe'], itens: [
      { q: 'Culpa só da vítima', r: 0, e: 'A causa do dano foi a vítima.' }, { q: 'Culpa da vítima e do autor', r: 1, e: 'O valor é ajustado, mas há dever de pagar.' }] },
    { id: 'xr-j5', tipo: 'liga', t: 'As indenizações se somam?', op: ['Somam-se', 'Não é preciso provar prejuízo'], itens: [
      { q: 'Dano estético e dano moral', r: 0, e: 'É a Súmula 387 do STJ.' }, { q: 'Imagem usada em propaganda sem autorização', r: 1, e: 'É a Súmula 403 do STJ.' }] }
  ],
  fonte: {
    r186: { r: 'Código Civil, arts. 186, 187 e 206, § 3º, V', u: C, t: 'Artigo 186. Aquele que, por <b>ação ou omissão voluntária, negligência ou imprudência</b>, violar direito e causar <b>dano</b> a outrem, ainda que <b>exclusivamente moral</b>, comete ato ilícito.<br>Artigo 187. Também comete ato ilícito o titular de um direito que, ao exercê-lo, <b>excede manifestamente os limites</b> impostos pelo seu fim econômico ou social, pela boa-fé ou pelos bons costumes.<br>Artigo 206. Prescreve: […] § 3º Em <b>três anos</b>: […] V - a pretensão de <b>reparação civil</b>.' },
    r927: { r: 'Código Civil, arts. 927, 931, 936 e 938', u: C, t: 'Artigo 927. Aquele que, por ato ilícito (arts. 186 e 187), causar dano a outrem, fica obrigado a repará-lo.<br>Parágrafo único. Haverá obrigação de reparar o dano, <b>independentemente de culpa</b>, nos casos especificados em <b>lei</b>, ou quando a atividade normalmente desenvolvida pelo autor do dano implicar, por sua natureza, <b>risco</b> para os direitos de outrem.<br>Artigo 931. Ressalvados outros casos previstos em lei especial, os empresários individuais e as empresas respondem <b>independentemente de culpa</b> pelos danos causados pelos <b>produtos postos em circulação</b>.<br>Artigo 936. O dono, ou detentor, do <b>animal</b> ressarcirá o dano por este causado, se não provar <b>culpa da vítima ou força maior</b>.<br>Artigo 938. Aquele que <b>habitar</b> prédio, ou parte dele, responde pelo dano proveniente das <b>coisas que dele caírem</b> ou forem lançadas em lugar indevido.' },
    r932: { r: 'Código Civil, arts. 928 e 932 a 934', u: C, t: 'Artigo 928. O <b>incapaz responde</b> pelos prejuízos que causar, se as pessoas por ele responsáveis <b>não tiverem obrigação</b> de fazê-lo ou <b>não dispuserem de meios suficientes</b>. Parágrafo único. A indenização prevista neste artigo, que deverá ser <b>eqüitativa</b>, não terá lugar se privar do necessário o incapaz ou as pessoas que dele dependem.<br>Artigo 932. São também responsáveis pela reparação civil: I - os <b>pais</b>, pelos filhos menores que estiverem sob sua autoridade e em sua companhia; II - o tutor e o curador, pelos pupilos e curatelados, que se acharem nas mesmas condições; III - o <b>empregador</b> ou comitente, por seus empregados, serviçais e prepostos, no exercício do trabalho que lhes competir, ou <b>em razão dele</b>; IV - os donos de hotéis […], pelos seus hóspedes […].<br>Artigo 933. As pessoas indicadas nos incisos I a V do artigo antecedente, <b>ainda que não haja culpa de sua parte</b>, responderão pelos atos praticados pelos terceiros ali referidos.<br>Artigo 934. Aquele que ressarcir o dano causado por outrem pode <b>reaver</b> o que houver pago daquele por quem pagou, <b>salvo</b> se o causador do dano for <b>descendente seu, absoluta ou relativamente incapaz</b>.' },
    r188: { r: 'Código Civil, arts. 188 e 929', u: C, t: 'Artigo 188. <b>Não constituem atos ilícitos</b>: I - os praticados em <b>legítima defesa</b> ou no <b>exercício regular de um direito</b> reconhecido; II - a deterioração ou destruição da coisa alheia, ou a lesão a pessoa, a fim de <b>remover perigo iminente</b>. Parágrafo único. No caso do inciso II, o ato será legítimo somente quando as circunstâncias o tornarem absolutamente necessário, <b>não excedendo os limites do indispensável</b> para a remoção do perigo.<br>Artigo 929. Se a pessoa lesada, ou o dono da coisa, no caso do inciso II do art. 188, <b>não forem culpados do perigo</b>, assistir-lhes-á <b>direito à indenização</b> do prejuízo que sofreram.' },
    r935: { r: 'Código Civil, art. 935', u: C, t: 'Artigo 935. A responsabilidade civil é <b>independente da criminal</b>, não se podendo questionar mais sobre a <b>existência do fato</b>, ou sobre quem seja o seu <b>autor</b>, quando estas questões se acharem <b>decididas no juízo criminal</b>.' },
    r944: { r: 'Código Civil, arts. 942, 943, 944 e 945', u: C, t: 'Artigo 942. […] se a ofensa tiver <b>mais de um autor</b>, todos responderão <b>solidariamente</b> pela reparação. Parágrafo único. São <b>solidariamente responsáveis</b> com os autores os co-autores e as pessoas designadas no art. 932.<br>Artigo 943. O direito de exigir reparação e a obrigação de prestá-la <b>transmitem-se com a herança</b>.<br>Artigo 944. A indenização mede-se pela <b>extensão do dano</b>. Parágrafo único. Se houver <b>excessiva desproporção</b> entre a gravidade da culpa e o dano, <b>poderá o juiz reduzir</b>, eqüitativamente, a indenização.<br>Artigo 945. Se a vítima tiver <b>concorrido culposamente</b> para o evento danoso, a sua indenização será fixada tendo-se em conta a <b>gravidade de sua culpa em confronto</b> com a do autor do dano.' }
  },
  lei: [['r186'], ['r927'], ['r932'], ['r188', 'r935'], ['r944']],
  subs: [['ele', 'Elementos e culpa'], ['obj', 'Responsabilidade objetiva'], ['ter', 'Dano causado por outra pessoa'], ['exc', 'O que afasta e a relação com o crime'], ['ind', 'Indenização']],
  tec: [],
  cards: [
    { id: 'xr-c1', f: 'Elementos da responsabilidade subjetiva?', v: '• Conduta<br>• <b>Culpa</b><br>• Dano<br>• Nexo causal' },
    { id: 'xr-c2', f: 'Abuso de direito é ato ilícito?', v: '<b>Sim</b><br>A pessoa passa dos limites do direito' },
    { id: 'xr-c3', f: 'Prazo para pedir reparação civil?', v: '<b>3 anos</b>' },
    { id: 'xr-c4', f: 'Responsabilidade objetiva: o que não se prova?', v: 'A <b>culpa</b><br>Dano e nexo continuam' },
    { id: 'xr-c5', f: 'Quando a responsabilidade é objetiva?', v: '• A <b>lei</b> prevê<br>• A atividade traz <b>risco</b>' },
    { id: 'xr-c6', f: 'Dono do animal: o que o livra?', v: '• <b>Culpa da vítima</b><br>• <b>Força maior</b>' },
    { id: 'xr-c7', f: 'Vaso caiu do apartamento: quem responde?', v: 'Quem <b>habita</b> o imóvel' },
    { id: 'xr-c8', f: 'Empregador sem culpa responde pelo empregado?', v: '<b>Sim</b>, no trabalho ou em razão dele' },
    { id: 'xr-c9', f: 'Pai pagou pelo filho menor: cobra dele depois?', v: '<b>Não</b>, é descendente incapaz' },
    { id: 'xr-c10', f: 'O incapaz pode ter de indenizar?', v: 'Sim, se os responsáveis <b>não puderem ou não deverem</b> pagar' },
    { id: 'xr-c11', f: 'Destruiu coisa alheia para afastar perigo iminente?', v: 'Não é ilícito<br>Vítima inocente <b>recebe indenização</b>' },
    { id: 'xr-c12', f: 'O que rompe o nexo causal?', v: '• Culpa <b>exclusiva</b> da vítima<br>• Caso fortuito e força maior' },
    { id: 'xr-c13', f: 'O que o crime decide e o cível não rediscute?', v: '• <b>Existência</b> do fato<br>• <b>Autoria</b>' },
    { id: 'xr-c14', f: 'Como se mede a indenização?', v: 'Pela <b>extensão do dano</b>' },
    { id: 'xr-c15', f: 'A vítima também teve culpa?', v: 'O valor considera a culpa <b>dos dois</b>' },
    { id: 'xr-c16', f: 'Dano moral soma com material e estético?', v: '<b>Sim</b><br>Súmulas 37 e 387 do STJ' },
    { id: 'xr-c17', f: 'Dois autores do mesmo dano?', v: 'Respondem de forma <b>solidária</b>' },
    { id: 'xr-c18', f: 'Imagem usada em propaganda sem autorização?', v: '<b>Não</b> precisa provar prejuízo<br>Súmula 403 do STJ' }
  ],
  questoes: [
    { id: 'xr-ce01', b: 'Cebraspe', tipo: 'CE', s: 'ele', d: 2, k: 'xr-c2', l: ['r186'], q: 'Comete ato ilícito o titular de um direito que, ao exercê-lo, excede manifestamente os limites impostos pela boa-fé.', gab: 'C', com: 'É o <b>abuso de direito</b>.' },
    { id: 'xr-ce02', b: 'Cebraspe', tipo: 'CE', s: 'obj', d: 3, k: 'xr-c4', l: ['r927'], pg: 'm', q: 'Na responsabilidade objetiva, a vítima fica dispensada de provar o nexo causal.', gab: 'E', x: ['o nexo causal', 'a culpa'], com: '<b>O correto seria:</b> o <b>dano</b> e o <b>nexo causal</b> continuam necessários.' },
    { id: 'xr-ce03', b: 'Cebraspe', tipo: 'CE', s: 'ter', d: 3, k: 'xr-c8', l: ['r932'], pg: 'r', q: 'O empregador responde pelo dano que o empregado causar no trabalho somente se tiver agido com culpa própria.', gab: 'E', x: ['somente se tiver agido com culpa própria', 'ou em razão dele, ainda que sem culpa própria'], com: '<b>O correto seria:</b> a responsabilidade do empregador é <b>objetiva</b>.' },
    { id: 'xr-ce04', b: 'Cebraspe', tipo: 'CE', s: 'ind', d: 2, k: 'xr-c16', q: 'Segundo o STJ, é lícita a cumulação das indenizações de dano estético e dano moral.', gab: 'C', com: 'É o texto da <b>Súmula 387</b>.' },
    { id: 'xr-ce05', b: 'Cebraspe', tipo: 'CE', s: 'exc', d: 3, k: 'xr-c13', l: ['r935'], q: 'Decidida no juízo criminal a autoria do fato, não se pode mais questioná-la no juízo cível.', gab: 'C', com: 'O mesmo vale para a <b>existência do fato</b>.' },
    { id: 'xr-ce06', b: 'Cebraspe', tipo: 'CE', s: 'ind', d: 3, k: 'xr-c14', l: ['r944'], pg: 't', q: 'A indenização mede-se pela gravidade da culpa.', gab: 'E', x: ['gravidade da culpa', 'extensão do dano'], com: '<b>O correto seria:</b> a culpa só permite ao juiz <b>reduzir</b> o valor, se houver desproporção excessiva.' },
    { id: 'xr-ce07', b: 'Cebraspe', tipo: 'CE', s: 'ter', d: 3, k: 'xr-c10', l: ['r932'], q: 'O incapaz pode responder pelos prejuízos que causar se os seus responsáveis não dispuserem de meios suficientes.', gab: 'C', com: 'A indenização será <b>equitativa</b> e não pode privá-lo do necessário.' },
    { id: 'xr-ce08', b: 'Cebraspe', tipo: 'CE', s: 'exc', d: 2, k: 'xr-c12', pg: 'x', q: 'A culpa exclusiva da vítima apenas reduz o valor da indenização.', gab: 'E', x: ['apenas reduz o valor da indenização', 'rompe o nexo causal e afasta o dever de indenizar'], com: '<b>O correto seria:</b> a redução ocorre quando a culpa é <b>dos dois</b>.' },
    { id: 'xr-ce09', b: 'Cebraspe', tipo: 'CE', s: 'obj', d: 3, k: 'xr-c7', l: ['r927'], q: 'Aquele que habita um prédio responde pelo dano causado por coisa que dele cair em lugar indevido.', gab: 'C', com: 'Responde quem <b>habita</b>, e não necessariamente o dono.' },
    { id: 'xr-fgv01', b: 'FGV', tipo: 'ME', s: 'ter', d: 3, k: 'xr-c9', l: ['r932'], pg: 'x-xxx', q: 'Um menino de 9 anos, que mora com o pai, quebrou a vitrine de uma loja. O pai pagou o prejuízo. Depois, quis descontar o valor dos bens que o filho recebeu de herança. O pai:',
      alt: ['pode cobrar, pois não teve culpa;', 'não pode cobrar o valor do filho;', 'pode cobrar quando o filho completar 16 anos;', 'pode cobrar, se o juiz autorizar;', 'pode cobrar a metade.'], gab: 1, com: 'Entre <b>ascendente e descendente incapaz</b>, a lei nega o regresso.', ex: ['A falta de culpa não abre o regresso contra o filho incapaz.', '', 'A lei não faz essa ressalva.', 'A lei não faz essa ressalva.', 'A lei não prevê essa divisão.'] },
    { id: 'xr-fgv02', b: 'FGV', tipo: 'ME', s: 'exc', d: 3, k: 'xr-c11', l: ['r188'], pg: 'xxxx-', q: 'Para tirar uma criança de uma casa em chamas, um bombeiro civil arrombou o portão do vizinho, única passagem possível. O vizinho não teve nenhuma culpa pelo fogo. Quanto ao dano no portão:',
      alt: ['o vizinho nada recebe, pois o ato foi lícito;', 'o vizinho só recebe se provar culpa do autor;', 'há ilícito, pois todo dano a coisa alheia é ilícito;', 'há ilícito, por falta de autorização do juiz;', 'não há ilícito, mas o vizinho tem direito à indenização.'], gab: 4, com: 'O ato é <b>lícito</b>, mas o vizinho não causou o perigo.', ex: ['O dono sem culpa pelo perigo tem direito à indenização.', 'Nesse caso, a culpa não é exigida.', 'A lei exclui a remoção de perigo iminente.', 'A lei não a exige.', ''] },
    { id: 'xr-fgv03', b: 'FGV', tipo: 'ME', s: 'obj', d: 3, k: 'xr-c6', l: ['r927'], pg: 'xx-xx', q: 'Um cão fugiu pelo portão e mordeu uma pedestre que passava na calçada. A pedestre não provocou o animal. O dono prova apenas que o cão é bem treinado. O dono:',
      alt: ['não responde, pois treinou o animal;', 'só responde se a vítima provar negligência;', 'responde pelo dano;', 'só responde se já houve outro ataque;', 'só responde por metade do dano.'], gab: 2, com: 'Só <b>culpa da vítima</b> ou <b>força maior</b> o livram.', ex: ['O treino não está entre as defesas da lei.', 'A vítima não precisa provar a culpa.', '', 'A lei não exige ataque anterior.', 'A vítima não teve culpa.'] },
    { id: 'xr-fgv04', b: 'FGV', tipo: 'ME', s: 'ind', d: 3, k: 'xr-c15', l: ['r944'], pg: '-xxxx', q: 'Um motorista em alta velocidade atropelou um pedestre que atravessou fora da faixa, olhando o celular. O juiz reconheceu culpa dos dois. A indenização:',
      alt: ['é fixada comparando a gravidade das duas culpas;', 'é devida por inteiro, sem considerar o pedestre;', 'é sempre a metade do dano;', 'não é devida, pois o pedestre teve culpa;', 'é paga em dobro, pelo excesso de velocidade.'], gab: 0, com: 'A culpa do pedestre foi <b>concorrente</b>, e não exclusiva.', ex: ['', 'A culpa dele entra na conta.', 'A lei não fixa a metade.', 'Só a culpa exclusiva afastaria o dever.', 'A lei não prevê o dobro.'] },
    { id: 'xr-fgv05', b: 'FGV', tipo: 'ME', s: 'obj', d: 3, k: 'xr-c5', l: ['r927'], pg: 'xxx-x', q: 'Uma empresa detona explosivos em pedreira. Mesmo com todos os cuidados, uma explosão rachou casas vizinhas. Quanto às rachaduras, a empresa:',
      alt: ['só responde se a licença estava vencida;', 'não responde, pois tomou todos os cuidados;', 'só responde se houve crime;', 'responde, mesmo sem culpa;', 'só responde se os vizinhos provarem imprudência.'], gab: 3, com: 'A <b>natureza da atividade</b> já traz risco para os outros.', ex: ['A licença em dia não afasta o dever.', 'O cuidado não afasta a responsabilidade pelo risco.', 'A responsabilidade civil não depende de crime.', '', 'A culpa é dispensada.'] },
    { id: 'xr-fgv06', b: 'FGV', tipo: 'ME', s: 'ind', d: 3, k: 'xr-c18', pg: 'x-xxx', q: 'Uma marca publicou, em anúncio, a foto de uma professora, sem autorização. A empresa alega que a imagem não causou prejuízo nenhum. Segundo o STJ, a indenização:',
      alt: ['depende de prova do prejuízo financeiro;', 'independe de prova do prejuízo;', 'só cabe se a pessoa for famosa;', 'só cabe se a foto for íntima;', 'depende de ofensa à honra.'], gab: 1, com: 'O <b>fim comercial</b> sem autorização já basta.', ex: ['A Súmula 403 dispensa a prova.', '', 'A proteção é de todos.', 'A proteção vale para qualquer imagem.', 'A ofensa não é exigida nesse caso.'] },
    { id: 'xr-fgv07', b: 'FGV', tipo: 'ME', s: 'ind', d: 3, k: 'xr-c17', l: ['r944'], pg: 'xxxx-', q: 'Dois amigos soltaram juntos fogos de artifício em local proibido e queimaram um carro. O dono do carro quer cobrar tudo de apenas um deles. Ele:',
      alt: ['só pode cobrar metade de cada um;', 'só pode cobrar dos dois ao mesmo tempo;', 'só pode cobrar depois do processo criminal;', 'só pode cobrar de quem acendeu os fogos;', 'pode cobrar o valor inteiro de um deles.'], gab: 4, com: 'São <b>coautores</b> da mesma ofensa.', ex: ['Na solidariedade, cada um responde pelo todo.', 'Ele pode escolher.', 'A responsabilidade civil é independente.', 'Os dois são responsáveis.', ''] },
    { id: 'xr-fcc01', b: 'FCC', tipo: 'ME', s: 'ele', d: 1, k: 'xr-c3', l: ['r186'], pg: 'kk-kk', q: 'A pretensão de reparação civil prescreve, segundo o Código Civil, em',
      alt: ['1 ano.', '2 anos.', '3 anos.', '5 anos.', '10 anos.'], gab: 2, com: 'O prazo está no art. 206, <b>§ 3º</b>.', ex: ['É prazo de outras pretensões, como a de hospedagem.', 'É o prazo das prestações alimentares vencidas.', '', 'É o prazo de outras pretensões.', 'É o prazo geral, quando a lei não fixa outro.'] },
    { id: 'xr-fcc02', b: 'FCC', tipo: 'ME', s: 'ele', d: 2, k: 'xr-c1', l: ['r186'], pg: 'xx-xx', q: 'NÃO é elemento da responsabilidade civil subjetiva',
      alt: ['a conduta.', 'o dano.', 'a condenação criminal.', 'o nexo causal.', 'a culpa.'], gab: 2, com: 'Os elementos são <b>conduta, culpa, dano e nexo</b>.', ex: ['É elemento.', 'É elemento.', '', 'É elemento.', 'É elemento, e a marca da subjetiva.'] },
    { id: 'xr-fcc03', b: 'FCC', tipo: 'ME', s: 'ter', d: 3, k: 'xr-c8', l: ['r932'], pg: '-cccc', q: 'O empregador que indeniza o dano causado por seu empregado, sem ter culpa,',
      alt: ['pode reaver do empregado o que pagou.', 'perde o valor, pois a lei não prevê regresso.', 'pode cobrar da vítima.', 'pode cobrar o dobro do empregado.', 'só pode reaver se o empregado for parente.'], gab: 0, com: 'Ele pagou por <b>ato de outro</b>.', ex: ['', 'O art. 934 permite reaver.', 'A vítima só recebeu o que era devido.', 'A lei fala em reaver o que pagou.', 'O parentesco pode até impedir o regresso.'] },
    { id: 'xr-fcc04', b: 'FCC', tipo: 'ME', s: 'exc', d: 2, k: 'xr-c11', l: ['r188'], pg: 'ccc-c', q: 'Não constitui ato ilícito',
      alt: ['a omissão negligente que causa dano.', 'o exercício de direito que excede os limites da boa-fé.', 'a ofensa que causa dano só moral.', 'a destruição de coisa alheia para remover perigo iminente, nos limites do indispensável.', 'a imprudência que causa dano material.'], gab: 3, com: 'O <b>excesso</b>, porém, volta a tornar o ato ilícito.', ex: ['É o ato ilícito do art. 186.', 'É abuso de direito.', 'A lei inclui o dano exclusivamente moral.', '', 'É o ato ilícito do art. 186.'] },
    { id: 'xr-fcc05', b: 'FCC', tipo: 'ME', s: 'ind', d: 3, k: 'xr-c14', l: ['r944'], pg: 'x-xxx', q: 'Se houver excessiva desproporção entre a gravidade da culpa e o dano, o juiz',
      alt: ['deverá afastar a indenização.', 'poderá reduzir, de forma equitativa, a indenização.', 'deverá aumentar a indenização.', 'poderá trocar a indenização por pedido de desculpas.', 'nada poderá fazer, pois o valor é sempre igual ao dano.'], gab: 1, com: 'A lei só permite mexer <b>para baixo</b>.', ex: ['A lei fala em reduzir.', '', 'A lei não prevê aumento.', 'A lei não prevê isso.', 'Essa é a exceção à regra.'] },
    { id: 'xr-fcc06', b: 'FCC', tipo: 'ME', s: 'obj', d: 3, k: 'xr-c5', l: ['r927'], pg: 'xxxx-', q: 'Haverá obrigação de reparar o dano, independentemente de culpa, nos casos previstos em lei ou quando',
      alt: ['o dano for superior a cem salários mínimos.', 'houver boletim de ocorrência.', 'a vítima for pessoa idosa.', 'o autor for reincidente.', 'a atividade normal do autor implicar, por sua natureza, risco para os outros.'], gab: 4, com: 'É a chamada <b>teoria do risco</b>.', ex: ['O valor não é critério.', 'O registro não é exigido.', 'A idade não é critério.', 'A lei não usa esse critério.', ''] },
    { id: 'xr-fcc07', b: 'FCC', tipo: 'ME', s: 'ind', d: 3, k: 'xr-c17', l: ['r944'], pg: 'xx-xx', q: 'As pessoas que respondem por ato de terceiro, como os pais e o empregador, são, em relação ao autor do dano, responsáveis de forma',
      alt: ['subsidiária, apenas.', 'proporcional à culpa de cada um.', 'solidária.', 'alternativa, por sorteio do juiz.', 'limitada à metade do dano.'], gab: 2, com: 'A vítima pode cobrar de <b>qualquer um</b> deles.', ex: ['A lei fala em solidariedade.', 'Diante da vítima, respondem pelo todo.', '', 'A lei não prevê isso.', 'A lei não fixa esse limite.'] },
    { id: 'xr-fcc08', b: 'FCC', tipo: 'ME', s: 'exc', d: 3, k: 'xr-c13', l: ['r935'], pg: '-xxxx', q: 'A responsabilidade civil é independente da criminal, mas não se pode mais questionar, no cível,',
      alt: ['a existência do fato, se já decidida no juízo criminal.', 'a culpa concorrente da vítima.', 'a capacidade financeira do autor.', 'o valor do dano fixado pela vítima.', 'a opinião do delegado no inquérito.'], gab: 0, com: 'Uma absolvição por <b>falta de provas</b> não impede a ação civil.', ex: ['', 'Ela pode ser discutida.', 'Ela não é tratada nesse artigo.', 'O valor pode ser discutido.', 'Ela não é decisão judicial.'] }
  ]
});
})();
