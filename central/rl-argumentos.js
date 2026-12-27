/* Central de Estudos — Raciocínio Lógico › Argumentação. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'rl-argumentos', revisado: '2026-12-27',
  fontes: 'Regras consagradas da lógica de argumentação; frases e exemplos próprios',
  resumo: [
    { t: '⚖️ Argumento válido', ini: 'argumento é um grupo de frases em que as primeiras servem para provar a última.', h: `
      <p><b>Premissas</b> são os pontos de partida. A <b>conclusão</b> é o que se quer provar.</p>
      <p><b>Válido:</b> se as premissas forem verdadeiras, a conclusão <b>tem de</b> ser verdadeira.</p>
      <p><b>Inválido:</b> as premissas podem ser verdadeiras com a conclusão <b>falsa</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Fala-se de</th><th>É</th></tr></thead><tbody>
      <tr><td><b>Proposição</b></td><td>Verdadeira ou falsa</td></tr>
      <tr><td><b>Argumento</b></td><td>Válido ou inválido</td></tr></tbody></table></div>
      <p><b>Válido não quer dizer verdadeiro.</b> Ex.: todo peixe voa; o gato é peixe; logo, o gato voa. A forma é válida, mas as premissas são falsas.</p>` },
    { t: '✅ Quatro formas válidas', ini: 'decore quatro modelos. Eles resolvem a maior parte das questões.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Sabendo que</th><th>Conclui-se</th></tr></thead><tbody>
      <tr><td>Se <b>p</b>, então <b>q</b>. Ocorreu <b>p</b></td><td><b>q</b></td></tr>
      <tr><td>Se <b>p</b>, então <b>q</b>. <b>Não</b> ocorreu <b>q</b></td><td><b>Não p</b></td></tr>
      <tr><td>Se <b>p</b>, então <b>q</b>. Se <b>q</b>, então <b>r</b></td><td>Se <b>p</b>, então <b>r</b></td></tr>
      <tr><td><b>p</b> ou <b>q</b>. <b>Não p</b></td><td><b>q</b></td></tr></tbody></table></div>
      <p><b>Nomes que caem:</b> a primeira é <b>modus ponens</b>, e a segunda é <b>modus tollens</b>.</p>` },
    { t: '🚫 Duas armadilhas do “se… então”', ini: 'parecem certas, mas não provam nada. Chover molha a rua, só que a rua também molha com um balde de água.', h: `
      <p>Sabendo que <b>se chove, a rua molha</b>:</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Fato</th><th>Conclusão errada</th><th>Nome do erro</th></tr></thead><tbody>
      <tr><td>A rua molhou</td><td>“Choveu”</td><td>Afirmar o <b>consequente</b></td></tr>
      <tr><td>Não choveu</td><td>“A rua não molhou”</td><td>Negar o <b>antecedente</b></td></tr></tbody></table></div>
      <p>Nos dois casos, <b>nada se conclui</b>.</p>` },
    { t: '🧭 Como resolver', ini: 'comece pela frase que dá certeza e vá descobrindo as outras, uma por uma.', h: `
      <ul><li><b>1.</b> Suponha <b>todas</b> as premissas verdadeiras.</li><li><b>2.</b> Comece pela frase <b>simples</b> ou pela que tem “<b>e</b>”.</li><li><b>3.</b> Leve esse valor às outras frases.</li><li><b>4.</b> No “<b>se… então</b>”, não pode dar <b>V → F</b>.</li></ul>
      <p><b>Ex.:</b> Rui viajou. Se Rui viajou, Lia ficou. Se Téo saiu, Lia não ficou.</p>
      <ul><li>Rui viajou → Lia <b>ficou</b>.</li><li>Lia ficou → Téo <b>não saiu</b>.</li></ul>` },
    { t: '🗣️ Indução e falácias', ini: 'nem todo argumento dá certeza. E alguns só parecem bons.', h: `
      <ul><li><b>Dedutivo:</b> a conclusão é <b>certa</b>, se as premissas forem verdadeiras.</li><li><b>Indutivo:</b> a conclusão é só <b>provável</b>. Parte de casos para uma regra geral.</li></ul>
      <p><b>Falácias comuns:</b></p>
      <ul><li><b>Ataque à pessoa:</b> critica quem fala, e não a ideia.</li><li><b>Apelo à multidão:</b> “todos pensam assim”.</li><li><b>Generalização apressada:</b> poucos casos viram regra.</li><li><b>Falsa causa:</b> veio antes, logo causou.</li><li><b>Círculo vicioso:</b> usa a conclusão como prova dela mesma.</li></ul>` }
  ],
  bizus: ['Argumento é válido; proposição é verdadeira.', 'Afirma o começo ou nega o fim.', 'Rua molhada não prova chuva.', 'Comece pela certeza.', 'Dedução garante; indução sugere.'],
  jogos: [
    { id: 'xa-j1', tipo: 'liga', t: 'Qual palavra combina?', op: ['Válido', 'Verdadeira'], itens: [
      { q: 'O argumento é…', r: 0, e: 'Argumento é válido ou inválido.' }, { q: 'A premissa é…', r: 1, e: 'Proposição é verdadeira ou falsa.' }] },
    { id: 'xa-j2', tipo: 'liga', t: 'Se p, então q. O que se conclui?', op: ['q', 'não p'], itens: [
      { q: 'Ocorreu p', r: 0, e: 'É o modus ponens.' }, { q: 'Não ocorreu q', r: 1, e: 'É o modus tollens.' }] },
    { id: 'xa-j3', tipo: 'liga', t: 'Se estudo, passo. Dá para concluir?', op: ['Dá', 'Não dá'], itens: [
      { q: 'Não passei. Logo, não estudei', r: 0, e: 'Negou o fim.' }, { q: 'Passei. Logo, estudei', r: 1, e: 'Afirmou o fim.' }, { q: 'Não estudei. Logo, não passei', r: 1, e: 'Negou o começo.' }] },
    { id: 'xa-j4', tipo: 'liga', t: 'Por onde começar?', op: ['Comece por ela', 'Deixe para depois'], itens: [
      { q: '“Ana saiu e Bia ficou”', r: 0, e: 'O “e” dá as duas certezas.' }, { q: '“Se Ana saiu, então Caio ficou”', r: 1, e: 'Sozinha, ela não diz o que ocorreu.' }] },
    { id: 'xa-j5', tipo: 'liga', t: 'Qual é a falácia?', op: ['Ataque à pessoa', 'Generalização apressada', 'Apelo à multidão'], itens: [
      { q: '“Ele é antipático, logo sua conta está errada”', r: 0, e: 'Critica quem fala.' }, { q: '“Vi dois atrasos, logo todos se atrasam”', r: 1, e: 'Dois casos viraram regra.' }, { q: '“Todos compram, logo é bom”', r: 2, e: 'A maioria não é prova.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['val', 'Argumento válido'], ['for', 'Formas válidas'], ['arm', 'Armadilhas do “se… então”'], ['met', 'Como resolver'], ['fal', 'Indução e falácias']],
  tec: [],
  cards: [
    { id: 'xa-c1', f: 'O que é argumento válido?', v: 'Premissas verdadeiras <b>obrigam</b> a conclusão a ser verdadeira' },
    { id: 'xa-c2', f: 'Argumento válido pode ter conclusão falsa?', v: '<b>Sim</b>, se houver premissa falsa' },
    { id: 'xa-c3', f: 'Tudo verdadeiro: o argumento é válido?', v: '<b>Nem sempre</b><br>O que vale é a forma' },
    { id: 'xa-c4', f: 'Se p, então q. Ocorreu p.', v: 'Logo, <b>q</b><br>Modus ponens' },
    { id: 'xa-c5', f: 'Se p, então q. Não ocorreu q.', v: 'Logo, <b>não p</b><br>Modus tollens' },
    { id: 'xa-c6', f: 'Se p, então q. Se q, então r.', v: 'Logo, <b>se p, então r</b>' },
    { id: 'xa-c7', f: 'p ou q. Não p.', v: 'Logo, <b>q</b>' },
    { id: 'xa-c8', f: 'Se p, então q. Ocorreu q.', v: '<b>Nada</b> se conclui sobre p' },
    { id: 'xa-c9', f: 'Se p, então q. Não ocorreu p.', v: '<b>Nada</b> se conclui sobre q' },
    { id: 'xa-c10', f: 'Por qual premissa começar?', v: 'Pela <b>simples</b> ou pela que tem “<b>e</b>”' },
    { id: 'xa-c11', f: 'Dedução × indução?', v: '• Dedução: <b>certeza</b><br>• Indução: <b>probabilidade</b>' },
    { id: 'xa-c12', f: 'Critica a pessoa, e não a ideia?', v: '<b>Ataque à pessoa</b>' },
    { id: 'xa-c13', f: 'Veio antes, logo causou?', v: '<b>Falsa causa</b>' },
    { id: 'xa-c14', f: 'Poucos casos viram regra?', v: '<b>Generalização apressada</b>' }
  ],
  questoes: [
    { id: 'xa-ce01', b: 'Cebraspe', tipo: 'CE', s: 'val', d: 3, k: 'xa-c3', pg: 'x', q: 'Se as premissas e a conclusão de um argumento são verdadeiras, então o argumento é necessariamente válido.', gab: 'E', x: ['necessariamente válido', 'válido ou inválido, conforme a sua forma'], com: '<b>O correto seria:</b> a validade depende da <b>ligação</b> entre premissas e conclusão.' },
    { id: 'xa-ce02', b: 'Cebraspe', tipo: 'CE', s: 'val', d: 3, k: 'xa-c2', q: 'Um argumento válido pode ter conclusão falsa.', gab: 'C', com: 'Isso ocorre quando há pelo menos uma <b>premissa falsa</b>.' },
    { id: 'xa-ce03', b: 'Cebraspe', tipo: 'CE', s: 'arm', d: 2, k: 'xa-c8', pg: 'c', q: 'Considere: “Se Ana estuda, ela é aprovada. Ana foi aprovada. Logo, Ana estudou.” Esse argumento é válido.', gab: 'E', x: ['válido', 'inválido'], com: '<b>O correto seria:</b> ela pode ter sido aprovada <b>por outro motivo</b>.' },
    { id: 'xa-ce04', b: 'Cebraspe', tipo: 'CE', s: 'for', d: 2, k: 'xa-c5', q: 'Considere: “Se o sistema cai, o alarme toca. O alarme não tocou. Logo, o sistema não caiu.” Esse argumento é válido.', gab: 'C', com: 'Ele <b>nega o fim</b> e conclui a negação do começo.' },
    { id: 'xa-ce05', b: 'Cebraspe', tipo: 'CE', s: 'for', d: 3, k: 'xa-c6', q: 'De “Se chove, o voo atrasa” e “Se o voo atrasa, a reunião é adiada”, conclui-se que, se chove, a reunião é adiada.', gab: 'C', com: 'O fim da primeira é o <b>começo</b> da segunda.' },
    { id: 'xa-ce06', b: 'Cebraspe', tipo: 'CE', s: 'fal', d: 2, k: 'xa-c11', pg: 'i', q: 'Na indução, a conclusão é certa, mesmo que todas as premissas sejam verdadeiras.', gab: 'E', x: ['certa', 'apenas provável'], com: '<b>O correto seria:</b> a conclusão certa é própria da <b>dedução</b>.' },
    { id: 'xa-ce07', b: 'Cebraspe', tipo: 'CE', s: 'met', d: 3, k: 'xa-c4', q: 'Se são verdadeiras as frases “Rui é fiscal” e “Se Rui é fiscal, então Eva é perita”, então é verdadeira a frase “Eva é perita”.', gab: 'C', com: 'É o <b>modus ponens</b>.' },
    { id: 'xa-ce08', b: 'Cebraspe', tipo: 'CE', s: 'arm', d: 3, k: 'xa-c9', pg: 'r', q: 'Sabendo-se que “Se Téo viaja, ele falta à aula” e que Téo não viajou, conclui-se que ele não faltou à aula.', gab: 'E', x: ['conclui-se que ele não faltou', 'nada se conclui sobre ele ter faltado'], com: '<b>O correto seria:</b> ele pode ter faltado <b>por outro motivo</b>.' },
    { id: 'xa-ce09', b: 'Cebraspe', tipo: 'CE', s: 'val', d: 2, k: 'xa-c1', q: 'É inválido o argumento que permite premissas verdadeiras e conclusão falsa ao mesmo tempo.', gab: 'C', com: 'Basta <b>um caso</b> assim para o argumento ser inválido.' },
    { id: 'xa-fgv01', b: 'FGV', tipo: 'ME', s: 'met', d: 3, k: 'xa-c5', pg: '-xxxx', q: 'Se Ana viaja, então Bia trabalha. Se Bia trabalha, então Caio descansa. Sabe-se que Caio não descansou. É correto concluir que:',
      alt: ['Ana não viajou, e Bia não trabalhou;', 'Ana viajou, e Bia trabalhou;', 'Ana viajou, e Bia não trabalhou;', 'Ana não viajou, e Bia trabalhou;', 'nada se pode concluir sobre Ana.'], gab: 0, com: 'Volte <b>de trás para a frente</b>.', ex: ['', 'Se Bia tivesse trabalhado, Caio teria descansado.', 'Se Ana tivesse viajado, Bia teria trabalhado.', 'Se Bia tivesse trabalhado, Caio teria descansado.', 'A negação do fim leva à negação do começo.'] },
    { id: 'xa-fgv02', b: 'FGV', tipo: 'ME', s: 'for', d: 3, k: 'xa-c7', pg: 'xxx-x', q: 'Em uma loja, todo cliente paga à vista ou parcela. Lia é cliente e não parcelou. Logo, Lia:',
      alt: ['não comprou nada;', 'pagou das duas formas;', 'pode ter parcelado;', 'pagou à vista;', 'não pagou à vista.'], gab: 3, com: 'Se o “ou” é verdadeiro e uma parte é falsa, a outra é <b>verdadeira</b>.', ex: ['A premissa diz que todo cliente paga de uma das formas.', 'Ela não parcelou.', 'O enunciado afirma que não.', '', 'Assim, as duas partes do “ou” seriam falsas.'] },
    { id: 'xa-fgv03', b: 'FGV', tipo: 'ME', s: 'arm', d: 3, k: 'xa-c8', pg: 'x-xxx', q: 'Uma regra diz: “Se o servidor chega atrasado, ele assina o livro.” Hoje, Davi assinou o livro. Só com isso, conclui-se que:',
      alt: ['Davi chegou atrasado;', 'Davi pode ter chegado atrasado ou não;', 'Davi não chegou atrasado;', 'só quem se atrasa assina o livro;', 'quem não se atrasa não assina o livro.'], gab: 1, com: 'Assinar é o <b>fim</b> do “se… então”.', ex: ['A assinatura pode ter outro motivo.', '', 'Nada garante isso.', 'A regra não diz “só”.', 'A regra não trata de quem não se atrasa.'] },
    { id: 'xa-fgv04', b: 'FGV', tipo: 'ME', s: 'fal', d: 3, k: 'xa-c12', pg: 'cccc-', q: 'Em um debate, Rui apresentou dados sobre o orçamento. Seu adversário respondeu: “Não acreditem nesses dados, pois Rui já foi multado no trânsito.” O adversário cometeu:',
      alt: ['generalização apressada;', 'falsa causa;', 'apelo à multidão;', 'círculo vicioso;', 'ataque à pessoa.'], gab: 4, com: 'Ele não discutiu os <b>dados</b>.', ex: ['Ela tira uma regra de poucos casos.', 'Ela confunde ordem no tempo com causa.', 'Ele usa a opinião da maioria.', 'Ele usa a conclusão como prova dela mesma.', ''] },
    { id: 'xa-fgv05', b: 'FGV', tipo: 'ME', s: 'met', d: 3, k: 'xa-c10', pg: 'xx-xx', q: 'São verdadeiras: “Rui é auditor, e Eva não é juíza”; “Se Rui é auditor, então Téo é perito”; “Se Léo é médico, então Eva é juíza”. Logo:',
      alt: ['Téo não é perito, e Léo não é médico;', 'Téo é perito, e Léo é médico;', 'Téo é perito, e Léo não é médico;', 'Téo não é perito, e Léo é médico;', 'Rui não é auditor, e Téo é perito.'], gab: 2, com: 'Comece pela frase com “<b>e</b>”.', ex: ['Rui é auditor, logo Téo é perito.', 'Se Léo fosse médico, Eva seria juíza.', '', 'As duas partes contrariam as premissas.', 'A primeira frase diz que Rui é auditor.'] },
    { id: 'xa-fgv06', b: 'FGV', tipo: 'ME', s: 'fal', d: 3, k: 'xa-c13', pg: '-xxxx', q: '“Comprei uma caneta nova e, no dia seguinte, passei na prova. A caneta me fez passar.” O erro desse raciocínio é:',
      alt: ['a falsa causa;', 'o ataque à pessoa;', 'o apelo à multidão;', 'o círculo vicioso;', 'a negação do antecedente.'], gab: 0, com: 'Uma coisa veio <b>depois</b> da outra, mas isso não prova a causa.', ex: ['', 'Ninguém foi criticado.', 'A maioria não foi citada.', 'A conclusão não foi usada como prova.', 'Não há um “se… então” com o começo negado.'] },
    { id: 'xa-fgv07', b: 'FGV', tipo: 'ME', s: 'val', d: 3, k: 'xa-c1', pg: 'xxx-x', q: 'Observe: “Todo número par é ímpar. O número 4 é par. Logo, o número 4 é ímpar.” Sobre esse argumento, é correto afirmar que ele é:',
      alt: ['inválido, pois a conclusão é falsa;', 'inválido, pois uma premissa é falsa;', 'válido, e por isso a conclusão é verdadeira;', 'válido, embora a conclusão seja falsa;', 'verdadeiro, pois segue uma regra.'], gab: 3, com: 'Se as premissas <b>fossem</b> verdadeiras, a conclusão também seria.', ex: ['A validade depende da forma, e não do conteúdo.', 'A premissa falsa não torna a forma inválida.', 'A conclusão é falsa, porque há premissa falsa.', '', 'Argumento não é verdadeiro nem falso.'] },
    { id: 'xa-fcc01', b: 'FCC', tipo: 'ME', s: 'for', d: 2, k: 'xa-c4', pg: 'x-xxx', q: 'Se o prazo vence, então a multa é aplicada. O prazo venceu. Logo,',
      alt: ['a multa não é aplicada.', 'a multa é aplicada.', 'nada se conclui sobre a multa.', 'o prazo não venceu.', 'o prazo venceu por causa da multa.'], gab: 1, com: 'O começo do “se… então” <b>ocorreu</b>.', ex: ['A condição ocorreu, e a multa é o resultado.', '', 'A condição ocorreu.', 'A premissa diz que venceu.', 'A frase não diz isso.'] },
    { id: 'xa-fcc02', b: 'FCC', tipo: 'ME', s: 'for', d: 3, k: 'xa-c5', pg: 'xxxx-', q: 'O argumento “Se p, então q. Não q. Logo, não p.” é',
      alt: ['indutivo, com conclusão provável.', 'válido e chamado de modus ponens.', 'inválido, pois afirma o consequente.', 'inválido, pois nega o antecedente.', 'válido e chamado de modus tollens.'], gab: 4, com: 'É o mesmo raciocínio da <b>contrapositiva</b>.', ex: ['Ele é dedutivo.', 'O modus ponens afirma o começo.', 'Ele nega o consequente.', 'Ele nega o consequente.', ''] },
    { id: 'xa-fcc03', b: 'FCC', tipo: 'ME', s: 'fal', d: 2, k: 'xa-c14', pg: 'cc-cc', q: '“Conheci dois moradores daquela cidade, e ambos eram tímidos. Logo, todos lá são tímidos.” O argumento comete',
      alt: ['apelo à multidão.', 'ataque à pessoa.', 'generalização apressada.', 'círculo vicioso.', 'falsa causa.'], gab: 2, com: 'Dois casos são <b>poucos</b> para uma regra geral.', ex: ['Ele não usa a opinião da maioria.', 'Ele não critica quem defende uma ideia.', '', 'A conclusão não serve de prova.', 'Ele não aponta uma causa.'] },
    { id: 'xa-fcc04', b: 'FCC', tipo: 'ME', s: 'arm', d: 3, k: 'xa-c9', pg: '-xxxx', q: 'Se a porta está aberta, então a luz acende. A porta não está aberta. Conclui-se, quanto à luz, que',
      alt: ['ela pode estar acesa ou apagada.', 'ela está acesa.', 'ela está apagada.', 'ela está com defeito.', 'ela só acende com a porta aberta.'], gab: 0, com: 'Negar o <b>começo</b> não prova nada sobre o fim.', ex: ['', 'Nada garante isso.', 'Ela pode ter acendido por outro motivo.', 'Nada garante isso.', 'A frase não diz “só”.'] },
    { id: 'xa-fcc05', b: 'FCC', tipo: 'ME', s: 'met', d: 3, k: 'xa-c6', pg: 'xxx-x', q: 'Se Lia canta, Rui dança. Se Rui dança, Téo ri. Lia cantou. Então,',
      alt: ['Rui dançou, e Téo não riu.', 'Rui não dançou, e Téo não riu.', 'Rui não dançou, e Téo riu.', 'Rui dançou, e Téo riu.', 'nada se conclui sobre Téo.'], gab: 3, com: 'Siga a corrente <b>do começo ao fim</b>.', ex: ['Se Rui dançou, Téo riu.', 'Lia cantou, logo Rui dançou.', 'Lia cantou, logo Rui dançou.', '', 'A corrente chega até ele.'] },
    { id: 'xa-fcc06', b: 'FCC', tipo: 'ME', s: 'val', d: 1, k: 'xa-c1', pg: 'x-xxx', q: 'Em um argumento válido, se todas as premissas são verdadeiras, a conclusão é',
      alt: ['provável.', 'necessariamente verdadeira.', 'indeterminada.', 'falsa.', 'verdadeira só se for uma frase simples.'], gab: 1, com: 'Essa é a própria <b>definição</b> de validade.', ex: ['Isso ocorre na indução.', '', 'A validade garante o resultado.', 'Isso tornaria o argumento inválido.', 'O tipo de frase não importa.'] },
    { id: 'xa-fcc07', b: 'FCC', tipo: 'ME', s: 'for', d: 3, k: 'xa-c7', pg: 'xxxx-', q: 'Ou o relatório está pronto, ou a reunião foi cancelada. A reunião não foi cancelada. Logo, o relatório',
      alt: ['só ficará pronto após a reunião.', 'não está pronto.', 'foi cancelado.', 'pode estar pronto ou não.', 'está pronto.'], gab: 4, com: 'Uma das partes <b>tem de</b> ser verdadeira.', ex: ['A frase não diz isso.', 'Assim, as duas partes seriam falsas.', 'A frase fala do cancelamento da reunião.', 'A premissa resolve a dúvida.', ''] },
    { id: 'xa-fcc08', b: 'FCC', tipo: 'ME', s: 'met', d: 3, k: 'xa-c10', pg: 'xx-xx', q: 'São verdadeiras: “Ivo não é piloto”; “Se Mel é chef, então Ivo é piloto”; “Mel é chef, ou Nina é atriz”. Logo,',
      alt: ['Mel é chef, e Nina é atriz.', 'Mel é chef, e Nina não é atriz.', 'Mel não é chef, e Nina é atriz.', 'Ivo é piloto, e Nina é atriz.', 'Mel não é chef, e Nina não é atriz.'], gab: 2, com: 'A certeza está na frase <b>simples</b>.', ex: ['Se Mel fosse chef, Ivo seria piloto.', 'Se Mel fosse chef, Ivo seria piloto.', '', 'A primeira frase diz o contrário.', 'O “ou” ficaria falso.'] }
  ]
});
