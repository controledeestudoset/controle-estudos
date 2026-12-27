/* Central de Estudos — Tecnologia da Informação › Segurança da informação. Conteúdo autoral; ids FIXOS. */
(() => {
const MP = 'https://www.planalto.gov.br/ccivil_03/mpv/antigas_2001/2200-2.htm', CB = 'https://cartilha.cert.br/fasciculos/codigos-maliciosos/fasciculo-codigos-maliciosos.pdf';
centralAdd({
  id: 'ti-seguranca', revisado: '2026-12-26', conferido: '2026-12-26',
  fontes: 'MP 2.200-2/2001 (ICP-Brasil) · Cartilha de Segurança para Internet, do CERT.br · Conceitos consagrados de criptografia e backup',
  resumo: [
    { t: '🛡️ Princípios da segurança', ini: 'segurança é garantir que só a pessoa certa veja, que ninguém altere escondido, que o sistema esteja no ar quando preciso e que dê para saber quem fez o quê.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Princípio</th><th>Garante que</th></tr></thead><tbody>
      <tr><td><b>Confidencialidade</b></td><td>só <b>autorizados</b> acessem</td></tr>
      <tr><td><b>Integridade</b></td><td>a informação <b>não foi alterada</b> indevidamente</td></tr>
      <tr><td><b>Disponibilidade</b></td><td>esteja <b>acessível</b> quando necessária</td></tr>
      <tr><td><b>Autenticidade</b></td><td>o <b>autor</b> é quem diz ser</td></tr>
      <tr><td><b>Não repúdio</b></td><td>o autor <b>não possa negar</b> o que fez</td></tr></tbody></table></div>
      <p>A <b>tríade clássica</b> é formada pelos três primeiros: <b>CID</b>.</p>` },
    { t: '🦠 Códigos maliciosos', ini: 'malware é o nome de família para programas feitos para causar dano. Vírus é só um deles. Cada tipo se define pelo que faz ou por como se espalha.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tipo</th><th>Marca registrada</th></tr></thead><tbody>
      <tr><td><b>Vírus</b></td><td>Insere cópias em <b>outros arquivos</b>; depende da execução do hospedeiro</td></tr>
      <tr><td><b>Worm</b></td><td>Espalha-se <b>sozinho</b> pela rede, sem hospedeiro</td></tr>
      <tr><td><b>Cavalo de troia</b></td><td><b>Parece útil</b>, mas também age escondido</td></tr>
      <tr><td><b>Ransomware</b></td><td>Torna dados inacessíveis e pede <b>resgate</b></td></tr>
      <tr><td><b>Spyware</b></td><td><b>Monitora</b> e envia a terceiros. Keylogger captura <b>teclas</b></td></tr>
      <tr><td><b>Bot</b></td><td>Permite <b>controle remoto</b>; a máquina vira “zumbi”</td></tr>
      <tr><td><b>Backdoor</b></td><td>Abre uma <b>porta para o retorno</b> do invasor</td></tr>
      <tr><td><b>Rootkit</b></td><td><b>Esconde</b> a invasão</td></tr></tbody></table></div>` },
    { t: '🎣 Golpes e proteção', ini: 'muitos ataques enganam a pessoa, e não a máquina: uma mensagem falsa pede sua senha. Por isso a defesa mistura ferramenta e cuidado.', h: `
      <ul><li><b>Phishing:</b> mensagem ou página <b>falsa</b> para obter dados da vítima.</li>
      <li><b>Pharming:</b> <b>redireciona</b> para site falso, mesmo com o endereço certo digitado.</li>
      <li><b>Negação de serviço (DDoS):</b> sobrecarrega o serviço. Atinge a <b>disponibilidade</b>.</li></ul>
      <p><b>Defesas:</b></p>
      <ul><li><b>Firewall:</b> filtra o <b>tráfego</b> de rede. <b>Não substitui</b> o antivírus.</li>
      <li><b>Antivírus (antimalware):</b> detecta, previne ou remove, e precisa de <b>atualização contínua</b>.</li>
      <li><b>Verificação em duas etapas:</b> dificulta o acesso mesmo com a senha vazada.</li>
      <li><b>Privilégio mínimo:</b> usar conta de administrador só quando preciso.</li></ul>` },
    { t: '🔐 Criptografia e assinatura digital', ini: 'criptografar é embaralhar a mensagem para só quem tem a chave ler. Às vezes a chave é uma só. Às vezes são duas: uma pública, que todos conhecem, e uma privada, só sua.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Simétrica</th><th>Assimétrica</th></tr></thead><tbody>
      <tr><td><b>Chaves</b></td><td><b>Uma</b>, a mesma nos dois lados</td><td><b>Par</b>: pública e privada</td></tr>
      <tr><td><b>Velocidade</b></td><td>Mais rápida</td><td>Mais lenta</td></tr>
      <tr><td><b>Exemplos</b></td><td>AES, DES</td><td>RSA</td></tr></tbody></table></div>
      <p><b>Qual chave usar?</b></p>
      <ul><li><b>Sigilo:</b> cifra com a <b>pública do destinatário</b>; ele abre com a privada dele.</li>
      <li><b>Assinatura:</b> assina com a <b>privada do remetente</b>; todos conferem com a pública dele.</li></ul>
      <p><b>Assinatura digital</b> garante <b>autenticidade, integridade e não repúdio</b>. <b>Não</b> garante sigilo.</p>
      <p><b>Hash:</b> resumo de tamanho fixo, de mão única. Serve para conferir a <b>integridade</b>.</p>` },
    { t: '💾 Backup', ini: 'backup é a cópia que salva você quando algo se perde. A diferença entre os tipos está em quanto copiam a cada vez e no trabalho para restaurar.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tipo</th><th>Copia</th><th>Para restaurar</th></tr></thead><tbody>
      <tr><td><b>Completo</b></td><td>Tudo</td><td>Só ele</td></tr>
      <tr><td><b>Incremental</b></td><td>O que mudou desde o <b>último backup</b>, completo ou incremental</td><td>Completo + <b>todos</b> os incrementais</td></tr>
      <tr><td><b>Diferencial</b></td><td>O que mudou desde o <b>último completo</b></td><td>Completo + <b>último</b> diferencial</td></tr></tbody></table></div>
      <p><b>Troca:</b> o incremental copia mais rápido; o diferencial restaura com menos passos.</p>
      <p>Guarde cópia em <b>local separado</b>: o ransomware pode atingir também o disco conectado.</p>` }
  ],
  bizus: ['CID: Confidencialidade, Integridade e Disponibilidade.', 'Vírus pega carona; worm vai sozinho.', 'Firewall é porteiro; antivírus é médico.', 'Sigilo: PÚBLICA de quem recebe. Assinatura: PRIVADA de quem envia.', 'Diferencial: só o último. Incremental: todos.'],
  jogos: [
    { id: 'si-j1', tipo: 'liga', t: 'Qual princípio foi atingido?', op: ['Confidencialidade', 'Integridade', 'Disponibilidade'], itens: [
      { q: 'O site saiu do ar', r: 2, e: 'Não está acessível.' }, { q: 'Um estranho leu o relatório sigiloso', r: 0, e: 'Acesso não autorizado.' }, { q: 'Alguém trocou os valores da planilha', r: 1, e: 'Alteração indevida.' }] },
    { id: 'si-j2', tipo: 'liga', t: 'Qual malware?', op: ['Vírus', 'Worm', 'Ransomware'], itens: [
      { q: 'Bloqueia os arquivos e pede pagamento', r: 2, e: 'Resgate.' }, { q: 'Espalha-se sozinho pela rede', r: 1, e: 'Não precisa de hospedeiro.' }, { q: 'Insere cópias em outros arquivos', r: 0, e: 'Precisa de hospedeiro.' }] },
    { id: 'si-j3', tipo: 'liga', t: 'O que é?', op: ['Phishing', 'Firewall', 'Antivírus'], itens: [
      { q: 'Filtra o tráfego da rede', r: 1, e: 'Controla o que entra e sai.' }, { q: 'E-mail falso do banco pedindo senha', r: 0, e: 'Tenta obter dados.' }, { q: 'Detecta e remove malware', r: 2, e: 'Precisa estar atualizado.' }] },
    { id: 'si-j4', tipo: 'separa', t: 'Ana envia mensagem a Beto. Qual chave?', op: ['De Ana', 'De Beto'], itens: [
      { q: 'Chave pública para cifrar com sigilo', r: 1, e: 'A pública do destinatário.' }, { q: 'Chave privada para assinar', r: 0, e: 'A privada do remetente.' }, { q: 'Chave pública para conferir a assinatura', r: 0, e: 'A pública de quem assinou.' }, { q: 'Chave privada para abrir a mensagem sigilosa', r: 1, e: 'A privada do destinatário.' }] },
    { id: 'si-j5', tipo: 'liga', t: 'Qual backup?', op: ['Completo', 'Incremental', 'Diferencial'], itens: [
      { q: 'Copia tudo', r: 0, e: 'Restaura sozinho.' }, { q: 'Copia o que mudou desde o último completo', r: 2, e: 'Cresce até o próximo completo.' }, { q: 'Para restaurar, exige todos os da sequência', r: 1, e: 'Cada um guarda só um pedaço.' }] }
  ],
  fonte: {
    mp1: { r: 'MP 2.200-2/2001, art. 1º', u: MP, t: 'Fica instituída a Infra-Estrutura de Chaves Públicas Brasileira - ICP-Brasil, para garantir a <b>autenticidade, a integridade e a validade jurídica</b> de documentos em forma eletrônica […], bem como a realização de transações eletrônicas seguras.' },
    mp6: { r: 'MP 2.200-2/2001, arts. 5º e 6º, parágrafos únicos', u: MP, t: 'Art. 5º, parágrafo único. É <b>vedado à AC Raiz</b> emitir certificados para o <b>usuário final</b>.<br>Art. 6º, parágrafo único. O par de chaves criptográficas será gerado sempre pelo <b>próprio titular</b> e sua <b>chave privada</b> de assinatura será de seu <b>exclusivo controle, uso e conhecimento</b>.' },
    cb1: { r: 'CERT.br, fascículo Códigos Maliciosos', u: CB, p: 1, t: 'O fascículo recomenda manter o antivírus e os sistemas <b>atualizados</b>, ter <b>firewall</b> pessoal ativo, desconfiar de links e anexos, usar <b>verificação em duas etapas</b> e deixar a conta de administrador para quando for necessária (<b>privilégio mínimo</b>). Explica ainda que “antivírus” é o nome popular das ferramentas antimalware, que atuam sobre <b>vários tipos</b> de código malicioso, e não só sobre vírus.' },
    cb2: { r: 'CERT.br, fascículo Códigos Maliciosos: backup', u: CB, p: 1, t: 'O fascículo recomenda fazer <b>cópias periódicas</b>, de preferência automáticas, porque códigos maliciosos como o <b>ransomware</b> podem causar a perda dos dados, e as cópias permitem recuperá-los.' }
  },
  lei: [[], [], ['cb1'], ['mp1', 'mp6'], ['cb2']],
  subs: [['prin', 'Princípios'], ['mal', 'Malwares'], ['prot', 'Golpes e proteção'], ['cri', 'Criptografia e assinatura'], ['bkp', 'Backup']],
  tec: [],
  cards: [
    { id: 'si-c1', f: 'Qual é a tríade da segurança da informação?', v: '• <b>C</b>onfidencialidade<br>• <b>I</b>ntegridade<br>• <b>D</b>isponibilidade' },
    { id: 'si-c2', f: 'Vírus × worm?', v: '• Vírus: precisa de <b>hospedeiro</b><br>• Worm: espalha-se <b>sozinho</b>' },
    { id: 'si-c3', f: 'O que faz o ransomware?', v: 'Torna os dados inacessíveis e pede <b>resgate</b>.' },
    { id: 'si-c4', f: 'Criptografia simétrica × assimétrica?', v: '• Simétrica: <b>uma</b> chave<br>• Assimétrica: <b>par</b> de chaves' },
    { id: 'si-c5', f: 'Mensagem sigilosa: cifra com qual chave?', v: '<b>Pública</b> do <b>destinatário</b>' },
    { id: 'si-c6', f: 'Assinatura digital: assina com qual chave?', v: '<b>Privada</b> do <b>remetente</b>' },
    { id: 'si-c7', f: 'O que a assinatura digital <b>não</b> garante?', v: '<b>Confidencialidade</b> (sigilo).' },
    { id: 'si-c8', f: 'Incremental × diferencial na restauração?', v: '• Incremental: completo + <b>todos</b><br>• Diferencial: completo + <b>último</b>' },
    { id: 'si-c9', f: 'Phishing × pharming?', v: '• Phishing: <b>isca</b> falsa<br>• Pharming: <b>redireciona</b> para site falso' },
    { id: 'si-c10', f: 'O que faz o firewall?', v: 'Filtra o <b>tráfego</b> de rede.<br>Não substitui o antivírus.' }
  ],
  questoes: [
    { id: 'si-ce01', b: 'Cebraspe', tipo: 'CE', s: 'mal', d: 1, k: 'si-c2', pg: 'c', q: 'O worm se propaga inserindo cópias de si mesmo em outros programas e depende da execução do arquivo hospedeiro para se espalhar.', gab: 'E', x: ['O worm', 'O vírus'], com: '<b>O correto seria:</b> essa é a descrição do <b>vírus</b>. O worm se espalha <b>sozinho</b> pela rede.' },
    { id: 'si-ce02', b: 'Cebraspe', tipo: 'CE', s: 'cri', d: 2, k: 'si-c7', pg: 'x', q: 'A assinatura digital, por si só, garante a autenticidade, a integridade e a confidencialidade do documento assinado.', gab: 'E', x: ['a confidencialidade', 'o não repúdio'], com: '<b>O correto seria:</b> autenticidade, integridade e <b>não repúdio</b>. O documento assinado continua legível: o sigilo exige cifrá-lo.' },
    { id: 'si-ce03', b: 'Cebraspe', tipo: 'CE', s: 'prin', d: 1, k: 'si-c1', q: 'O ataque de negação de serviço, que sobrecarrega um servidor e o torna inacessível, compromete diretamente a disponibilidade.', gab: 'C', com: 'Disponibilidade é estar <b>acessível</b> quando necessário.' },
    { id: 'si-ce04', b: 'Cebraspe', tipo: 'CE', s: 'cri', d: 2, k: 'si-c5', q: 'Na criptografia assimétrica, para enviar mensagem sigilosa, o remetente a cifra com a chave pública do destinatário.', gab: 'C', com: 'Só a chave <b>privada do destinatário</b> consegue abri-la.' },
    { id: 'si-ce05', b: 'Cebraspe', tipo: 'CE', s: 'cri', d: 3, k: 'si-c6', l: ['mp6'], pg: 'i', q: 'Na ICP-Brasil, a Autoridade Certificadora Raiz emite certificados diretamente para o usuário final.', gab: 'E', x: ['emite certificados diretamente para o usuário final', 'não pode emitir certificados para o usuário final'], com: '<b>O correto seria:</b> isso é <b>vedado</b> à AC Raiz. Ela emite os certificados das AC de nível imediatamente seguinte.' },
    { id: 'si-ce06', b: 'Cebraspe', tipo: 'CE', s: 'prot', d: 1, k: 'si-c10', l: ['cb1'], q: 'A instalação de firewall não dispensa o uso de antivírus atualizado.', gab: 'C', com: 'São proteções <b>diferentes e complementares</b>: um filtra o tráfego; o outro detecta e remove malware.' },
    { id: 'si-fgv01', b: 'FGV', tipo: 'ME', s: 'bkp', d: 2, k: 'si-c8', pg: 'xx-xx', q: 'Um órgão faz backup completo no domingo e backup diferencial de segunda a sábado. Uma falha destrói os dados na quinta-feira, antes do backup do dia. Para restaurar, são necessários:',
      alt: ['apenas o diferencial de quarta-feira;', 'o completo de domingo e os diferenciais de segunda, terça e quarta-feira;', 'o completo de domingo e o diferencial de quarta-feira;', 'apenas o completo de domingo;', 'os diferenciais de segunda, terça e quarta-feira.'], gab: 2, com: 'O diferencial guarda tudo o que mudou desde o <b>último completo</b>. Basta o <b>mais recente</b>.', ex: ['Falta a base, que é o completo.', 'Seria assim se fossem incrementais.', '', 'Perderia as mudanças de segunda a quarta.', 'Falta o completo, e bastaria o último diferencial.'] },
    { id: 'si-fgv02', b: 'FGV', tipo: 'ME', s: 'cri', d: 3, k: 'si-c6', pg: 'ic-ci', q: 'Clara enviará a Diego um documento com assinatura digital, para que ele possa confirmar a autoria e a integridade. Nesse processo:',
      alt: ['Clara assina com a chave pública de Diego, e ele confere com a própria chave privada;', 'Clara assina com a própria chave pública, e Diego confere com a chave privada dela;', 'Clara assina com a própria chave privada, e Diego confere com a chave pública dela;', 'os dois usam a mesma chave secreta, combinada antes;', 'Clara assina com a chave privada de Diego, e ele confere com a própria chave pública.'], gab: 2, com: 'Só Clara tem a própria chave <b>privada</b>: por isso ela prova a autoria. Qualquer pessoa confere com a <b>pública</b> dela.', ex: ['Esse é o caminho do sigilo.', 'A chave privada nunca é entregue a outra pessoa.', '', 'Isso é criptografia simétrica.', 'Clara não tem acesso à chave privada de Diego.'] },
    { id: 'si-fgv03', b: 'FGV', tipo: 'ME', s: 'mal', d: 2, k: 'si-c3', pg: 'ccc-c', q: 'Ao ligar o computador, uma servidora encontrou todos os arquivos cifrados e uma mensagem que exigia pagamento em criptomoeda para devolver o acesso. Trata-se de ataque por:',
      alt: ['spyware;', 'phishing;', 'rootkit;', 'ransomware;', 'keylogger.'], gab: 3, com: 'Dados inacessíveis e pedido de <b>resgate</b> caracterizam o ransomware.', ex: ['Monitora e envia informações.', 'É a isca falsa, que pode até ser a porta de entrada, mas não o bloqueio.', 'Esconde a presença do invasor.', '', 'Captura o que é digitado.'] },
    { id: 'si-fcc01', b: 'FCC', tipo: 'ME', s: 'prin', d: 1, k: 'si-c1', pg: 'c-ccc', q: 'A propriedade que assegura que a informação não foi alterada indevidamente é a',
      alt: ['confidencialidade.', 'integridade.', 'disponibilidade.', 'autenticidade.', 'irretratabilidade.'], gab: 1, com: 'Íntegro é o que está <b>inteiro</b>, sem alteração indevida.', ex: ['Trata do acesso só por autorizados.', '', 'Trata do acesso quando necessário.', 'Trata da identidade do autor.', 'É o não repúdio: impede negar a autoria.'] },
    { id: 'si-fcc02', b: 'FCC', tipo: 'ME', s: 'prot', d: 1, k: 'si-c9', pg: '-cccc', q: 'Um usuário recebeu mensagem que imitava a de seu banco, com link para uma página falsa que pedia sua senha. Essa técnica é conhecida como',
      alt: ['phishing.', 'backup.', 'firewall.', 'hash.', 'worm.'], gab: 0, com: 'O nome lembra <b>pescaria</b>: a mensagem falsa é a isca.', ex: ['', 'É cópia de segurança.', 'É filtro de tráfego.', 'É resumo para conferir a integridade.', 'É malware que se espalha sozinho.'] },
    { id: 'si-fcc03', b: 'FCC', tipo: 'ME', s: 'cri', d: 2, k: 'si-c4', l: ['mp1'], pg: 'iixx-', q: 'Sobre criptografia e certificação digital, é correto afirmar:',
      alt: ['A criptografia simétrica usa um par de chaves, uma pública e uma privada.', 'Na criptografia assimétrica, a mesma chave cifra e decifra a mensagem.', 'A função hash permite recuperar o documento original a partir do resumo.', 'A ICP-Brasil destina-se apenas a documentos em papel.', 'A ICP-Brasil foi instituída para garantir a autenticidade, a integridade e a validade jurídica de documentos eletrônicos.'], gab: 4, com: 'É a finalidade prevista no art. 1º da MP 2.200-2/2001.', ex: ['Esse é o modelo assimétrico.', 'Esse é o modelo simétrico.', 'O hash é de mão única.', 'Trata de documentos em forma eletrônica.', ''] },
    { id: 'si-ce07', b: 'Cebraspe', tipo: 'CE', s: 'mal', d: 2, k: 'si-c3', q: 'Manter cópia de segurança desconectada da rede reduz o dano causado por um ransomware.', gab: 'C', com: 'O ransomware pode atingir também os discos <b>conectados</b>. A cópia separada permite recuperar os dados sem pagar resgate.' },
    { id: 'si-ce08', b: 'Cebraspe', tipo: 'CE', s: 'bkp', d: 3, k: 'si-c8', pg: 'c', q: 'Para restaurar os dados a partir de backups incrementais, bastam o backup completo e o último incremental.', gab: 'E', x: ['o último incremental', 'todos os incrementais feitos depois dele'], com: '<b>O correto seria:</b> são necessários o completo e <b>todos</b> os incrementais seguintes. Basta o último no caso do <b>diferencial</b>.' },
    { id: 'si-fgv04', b: 'FGV', tipo: 'ME', s: 'prin', d: 2, k: 'si-c1', pg: 'c-ccc', q: 'Um servidor alterou, sem autorização, os valores de um relatório oficial já publicado. O sistema continuou no ar, e o conteúdo já era público. O princípio da segurança diretamente atingido foi a:',
      alt: ['confidencialidade;', 'integridade;', 'disponibilidade;', 'autenticidade;', 'irretratabilidade.'], gab: 1, com: 'A informação foi <b>alterada indevidamente</b>: falha de <b>integridade</b>.', ex: ['O conteúdo já era público.', '', 'O sistema continuou no ar.', 'A autoria não foi o ponto atingido.', 'Trata de impedir que o autor negue o que fez.'] },
    { id: 'si-fgv05', b: 'FGV', tipo: 'ME', s: 'prot', d: 2, k: 'si-c9', pg: 'xxxc-', q: 'Um cidadão digitou corretamente o endereço de seu banco, mas foi levado a uma página falsa, por causa de alteração maliciosa na resolução de nomes. O golpe é conhecido como:',
      alt: ['ransomware;', 'negação de serviço;', 'força bruta;', 'phishing;', 'pharming.'], gab: 4, com: 'Mesmo com o endereço <b>certo</b>, a vítima é <b>redirecionada</b>. É o <b>pharming</b>.', ex: ['Torna dados inacessíveis e pede resgate.', 'Sobrecarrega o serviço para tirá-lo do ar.', 'Testa muitas senhas até acertar.', 'Usa mensagem falsa como isca, para a vítima clicar.', ''] },
    { id: 'si-fgv06', b: 'FGV', tipo: 'ME', s: 'bkp', d: 3, k: 'si-c8', pg: 'kk-kk', q: 'Um órgão faz backup completo no domingo e incremental de segunda a sábado. O servidor falhou na quinta-feira, antes do backup desse dia. Para a restauração, o número mínimo de backups necessários é:',
      alt: ['1;', '2;', '4;', '5;', '7.'], gab: 2, com: 'Completo de domingo + incrementais de segunda, terça e quarta = <b>4</b>.', ex: ['Só o completo não traz as mudanças da semana.', 'Seria assim com o diferencial: o completo e o último.', '', 'Incluiu a quinta-feira, cujo backup não foi feito.', 'Incluiu os dias seguintes à falha.'] },
    { id: 'si-fcc04', b: 'FCC', tipo: 'ME', s: 'cri', d: 2, k: 'si-c5', pg: 'cc-cx', q: 'Na criptografia assimétrica, para que somente o destinatário consiga ler a mensagem, o remetente deve cifrá-la com a chave',
      alt: ['privada do remetente.', 'pública do remetente.', 'pública do destinatário.', 'privada do destinatário.', 'simétrica pública.'], gab: 2, com: 'Só a <b>privada do destinatário</b> abre o que foi cifrado com a <b>pública</b> dele.', ex: ['Serve para assinar, e qualquer um poderia conferir com a pública.', 'Só o próprio remetente conseguiria abrir.', '', 'Só o destinatário conhece essa chave.', 'A chave simétrica precisa ser mantida em segredo.'] },
    { id: 'si-fcc05', b: 'FCC', tipo: 'ME', s: 'mal', d: 2, k: 'si-c2', pg: '-cccc', q: 'O programa malicioso que se propaga automaticamente pela rede, explorando falhas, sem precisar de arquivo hospedeiro, é o',
      alt: ['worm.', 'cavalo de troia.', 'vírus.', 'spyware.', 'keylogger.'], gab: 0, com: 'O <b>worm</b> se espalha <b>sozinho</b>. O vírus precisa de um hospedeiro.', ex: ['', 'Parece útil, mas age escondido.', 'Depende da execução do arquivo hospedeiro.', 'Monitora o usuário e envia dados.', 'Captura o que é digitado.'] },
    { id: 'si-fcc06', b: 'FCC', tipo: 'ME', s: 'cri', d: 2, k: 'si-c7', pg: 'xxx-x', q: 'A assinatura digital de um documento, por si só, não assegura',
      alt: ['a autenticidade do autor.', 'a integridade do conteúdo.', 'o não repúdio.', 'o sigilo do conteúdo.', 'a detecção de alteração posterior.'], gab: 3, com: 'Ela prova a <b>autoria</b> e a <b>integridade</b>. O conteúdo continua <b>legível</b> por qualquer um.', ex: ['É garantida pela assinatura.', 'É garantida pela assinatura.', 'É garantido pela assinatura.', '', 'Qualquer mudança invalida a assinatura.'] },
    { id: 'si-fcc07', b: 'FCC', tipo: 'ME', s: 'prot', d: 3, k: 'si-c10', pg: 'x-xxx', q: 'Sobre os mecanismos de proteção, é correto afirmar que o firewall',
      alt: ['remove vírus já instalados em arquivos do computador.', 'filtra o tráfego de rede conforme regras definidas.', 'faz cópia automática dos arquivos.', 'torna dispensável a atualização do sistema.', 'impede que o usuário revele sua senha em um golpe.'], gab: 1, com: 'Ele aplica <b>regras</b> ao tráfego que entra e sai. Não vê tudo: por isso não dispensa o antivírus.', ex: ['Essa é função do antivírus.', '', 'Essa é função do backup.', 'A atualização corrige falhas e continua necessária.', 'O golpe engana a pessoa, e não a rede.'] }
  ]
});
})();
