/* Central de Estudos — Tecnologia da Informação › Redes, internet e nuvem. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'ti-redes', revisado: '2026-12-26',
  fontes: 'Conceitos consagrados de redes e protocolos da internet · modelo de nuvem do NIST (SP 800-145), em resumo nosso',
  resumo: [
    { t: '🔌 Tipos de rede e equipamentos', ini: 'rede é um grupo de aparelhos que conversam. O tamanho dá o nome da rede, e cada equipamento tem um papel, como um carteiro que sabe a rua certa.', h: `
      <ul><li><b>LAN:</b> casa, prédio ou escola. Sem fio, é <b>WLAN</b>.</li><li><b>MAN:</b> cidade.</li><li><b>WAN:</b> países e continentes.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Equipamento</th><th>O que faz</th></tr></thead><tbody>
      <tr><td><b>Hub</b></td><td>Repete o sinal para <b>todos</b></td></tr>
      <tr><td><b>Switch</b></td><td>Envia ao <b>destino</b>, na mesma rede, pelo endereço <b>MAC</b></td></tr>
      <tr><td><b>Roteador</b></td><td>Liga redes <b>diferentes</b>, pelo endereço <b>IP</b></td></tr>
      <tr><td><b>Access point</b></td><td>Distribui o sinal <b>Wi-Fi</b></td></tr></tbody></table></div>
      <p><b>Topologia estrela:</b> todos ligados a um ponto central. Um cabo rompido isola só aquele aparelho; se o <b>centro</b> falha, a rede para.</p>` },
    { t: '📮 Endereços', ini: 'para a mensagem chegar, cada aparelho precisa de um endereço. Como ninguém decora números, existe um serviço que troca nomes por números.', h: `
      <ul><li><b>MAC:</b> endereço <b>físico</b> da placa de rede, com 48 bits.</li>
      <li><b>IPv4:</b> 32 bits, em 4 números de <b>0 a 255</b>.</li>
      <li><b>IPv6:</b> <b>128 bits</b>, em hexadecimal.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Serviço</th><th>Função</th></tr></thead><tbody>
      <tr><td><b>DNS</b></td><td>Converte <b>nome</b> de site em <b>IP</b></td></tr>
      <tr><td><b>DHCP</b></td><td><b>Distribui IP</b> automaticamente</td></tr>
      <tr><td><b>NAT</b></td><td>Traduz IP <b>privado</b> em <b>público</b></td></tr></tbody></table></div>` },
    { t: '🌐 Protocolos', ini: 'protocolo é a língua combinada entre os computadores. Há um para abrir páginas, outro para enviar e-mail e assim por diante.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Protocolo</th><th>Uso</th><th>Porta</th></tr></thead><tbody>
      <tr><td><b>HTTP</b></td><td>Páginas</td><td>80</td></tr><tr><td><b>HTTPS</b></td><td>Páginas com criptografia</td><td>443</td></tr>
      <tr><td><b>FTP</b></td><td>Arquivos</td><td>21</td></tr><tr><td><b>SSH</b></td><td>Acesso remoto seguro</td><td>22</td></tr></tbody></table></div>
      <p><b>E-mail:</b></p>
      <ul><li><b>SMTP:</b> <b>envia</b>.</li><li><b>POP3:</b> recebe e, em regra, <b>baixa</b> as mensagens para o aparelho.</li><li><b>IMAP:</b> recebe e <b>sincroniza</b>: a mensagem fica no servidor e aparece em todos os aparelhos.</li></ul>
      <p><b>TCP × UDP:</b> o TCP <b>confirma</b> a entrega e a ordem; o UDP é mais simples e <b>não garante</b> a entrega, bom para voz e vídeo ao vivo.</p>
      <p><b>Cuidado:</b> o cadeado do HTTPS indica conexão cifrada, e <b>não</b> que o site é honesto.</p>` },
    { t: '🧭 Internet, intranet e navegação', ini: 'a internet é aberta a todos. A intranet usa a mesma tecnologia, mas só para o pessoal da organização.', h: `
      <ul><li><b>Internet:</b> rede mundial e <b>pública</b>.</li><li><b>Intranet:</b> rede <b>interna</b>, com os <b>mesmos protocolos</b>.</li>
      <li><b>Extranet:</b> parte da rede interna aberta a <b>parceiros</b> autorizados.</li><li><b>VPN:</b> “túnel” <b>cifrado</b> que passa por rede pública.</li></ul>
      <p><b>Navegador:</b></p>
      <ul><li><b>Cookie:</b> pequeno arquivo com <b>preferências</b> e dados da visita.</li><li><b>Cache:</b> cópia local para a página abrir <b>mais rápido</b>.</li>
      <li><b>Navegação anônima:</b> não guarda o histórico no aparelho, mas <b>não esconde</b> você do provedor, do empregador ou do site.</li></ul>
      <p><b>E-mail:</b> destinatários em <b>Cco</b> não aparecem para os demais.</p>` },
    { t: '☁️ Computação em nuvem', ini: 'em vez de comprar o computador, você aluga pela internet só o que usar, como faz com a conta de luz.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Serviço</th><th>Você recebe</th></tr></thead><tbody>
      <tr><td><b>IaaS</b></td><td><b>Infraestrutura</b>: máquina virtual, rede, armazenamento</td></tr>
      <tr><td><b>PaaS</b></td><td><b>Plataforma</b> para criar e publicar aplicações</td></tr>
      <tr><td><b>SaaS</b></td><td><b>Software pronto</b>, como e-mail na web</td></tr></tbody></table></div>
      <p><b>Tipos de nuvem:</b> <b>pública</b> (aberta ao público em geral), <b>privada</b> (uma organização), <b>comunitária</b> (organizações com interesses comuns) e <b>híbrida</b> (combina duas ou mais).</p>
      <p><b>Características essenciais:</b> autoatendimento sob demanda, amplo acesso pela rede, recursos compartilhados, <b>elasticidade rápida</b> e <b>serviço medido</b>.</p>` }
  ],
  bizus: ['Switch: mesma rede. Roteador: redes diferentes.', 'DNS é a agenda: nome vira número.', 'SMTP: S de sai. É ele que envia.', 'INTRAnet é INTERNA.', 'I-P-S: do mais cru (IaaS) ao pronto (SaaS).'],
  jogos: [
    { id: 'rd-j1', tipo: 'liga', t: 'Que equipamento faz isso?', op: ['Hub', 'Switch', 'Roteador'], itens: [
      { q: 'Liga redes diferentes', r: 2, e: 'Usa o endereço IP.' }, { q: 'Repete para todos', r: 0, e: 'Não escolhe o destino.' }, { q: 'Envia só ao destino, na mesma rede', r: 1, e: 'Usa o endereço MAC.' }] },
    { id: 'rd-j2', tipo: 'liga', t: 'Que serviço faz isso?', op: ['DNS', 'DHCP', 'NAT'], itens: [
      { q: 'Nome do site vira IP', r: 0, e: 'É a agenda da internet.' }, { q: 'Dá um IP ao aparelho que entrou', r: 1, e: 'Configura sozinho.' }, { q: 'Troca IP privado por público', r: 2, e: 'Permite que a rede interna saia para a internet.' }] },
    { id: 'rd-j3', tipo: 'liga', t: 'Qual protocolo de e-mail?', op: ['SMTP', 'POP3', 'IMAP'], itens: [
      { q: 'Envia a mensagem', r: 0, e: 'É o de saída.' }, { q: 'Sincroniza em vários aparelhos', r: 2, e: 'A mensagem fica no servidor.' }, { q: 'Em regra, baixa para um aparelho', r: 1, e: 'Costuma tirar do servidor.' }] },
    { id: 'rd-j4', tipo: 'separa', t: 'Internet, intranet ou extranet?', op: ['Internet', 'Intranet', 'Extranet'], itens: [
      { q: 'Portal só para servidores do órgão', r: 1, e: 'É interno.' }, { q: 'Área para fornecedores autorizados', r: 2, e: 'Abre parte da rede a parceiros.' }, { q: 'Rede mundial pública', r: 0, e: 'Aberta a todos.' }] },
    { id: 'rd-j5', tipo: 'liga', t: 'Que serviço de nuvem?', op: ['IaaS', 'PaaS', 'SaaS'], itens: [
      { q: 'Alugar uma máquina virtual', r: 0, e: 'É infraestrutura.' }, { q: 'Usar e-mail pronto na web', r: 2, e: 'É software pronto.' }, { q: 'Publicar o próprio aplicativo sem cuidar do servidor', r: 1, e: 'É plataforma.' }] }
  ],
  lei: [],
  subs: [['rede', 'Redes e equipamentos'], ['end', 'Endereços'], ['prot', 'Protocolos'], ['net', 'Internet e navegação'], ['nuv', 'Nuvem']],
  tec: [],
  cards: [
    { id: 'rd-c1', f: 'Switch × roteador?', v: '• Switch: <b>mesma</b> rede<br>• Roteador: redes <b>diferentes</b>' },
    { id: 'rd-c2', f: 'Topologia estrela: o que para toda a rede?', v: 'A falha do <b>equipamento central</b>.' },
    { id: 'rd-c3', f: 'IPv4 × IPv6?', v: '• IPv4: <b>32</b> bits<br>• IPv6: <b>128</b> bits' },
    { id: 'rd-c4', f: 'DNS × DHCP?', v: '• DNS: <b>nome vira IP</b><br>• DHCP: <b>distribui IP</b>' },
    { id: 'rd-c5', f: 'Protocolos de e-mail?', v: '• SMTP: <b>envia</b><br>• POP3: <b>baixa</b><br>• IMAP: <b>sincroniza</b>' },
    { id: 'rd-c6', f: 'TCP × UDP?', v: '• TCP: <b>garante</b> a entrega<br>• UDP: <b>não garante</b>' },
    { id: 'rd-c7', f: 'Porta do HTTP e do HTTPS?', v: '<b>80</b> e <b>443</b>' },
    { id: 'rd-c8', f: 'Intranet × extranet?', v: '• Intranet: só <b>interna</b><br>• Extranet: <b>parceiros</b> autorizados' },
    { id: 'rd-c9', f: 'Cookie × cache?', v: '• Cookie: <b>preferências</b><br>• Cache: <b>cópia</b> para abrir rápido' },
    { id: 'rd-c10', f: 'IaaS, PaaS e SaaS?', v: '• IaaS: <b>infraestrutura</b><br>• PaaS: <b>plataforma</b><br>• SaaS: <b>software pronto</b>' },
    { id: 'rd-c11', f: 'O que é nuvem híbrida?', v: 'Combinação de <b>duas ou mais</b> nuvens diferentes.' }
  ],
  questoes: [
    { id: 'rd-ce01', b: 'Cebraspe', tipo: 'CE', s: 'rede', d: 2, k: 'rd-c1', pg: 'c', q: 'O hub encaminha os dados somente à porta do dispositivo de destino, com base no endereço MAC.', gab: 'E', x: ['hub', 'switch'], com: '<b>O correto seria:</b> esse é o <b>switch</b>. O hub apenas repete o sinal para todas as portas.' },
    { id: 'rd-ce02', b: 'Cebraspe', tipo: 'CE', s: 'rede', d: 2, k: 'rd-c2', q: 'Em uma rede local com topologia em estrela, o rompimento do cabo de um computador não interrompe, em regra, a comunicação dos demais.', gab: 'C', com: 'Cada aparelho tem sua ligação com o ponto central. A rede toda só para se o <b>equipamento central</b> falhar.' },
    { id: 'rd-ce03', b: 'Cebraspe', tipo: 'CE', s: 'end', d: 2, k: 'rd-c4', pg: 'c', q: 'Ao digitar o endereço de um site no navegador, o usuário aciona o serviço DHCP, responsável por converter o nome de domínio em endereço IP.', gab: 'E', x: ['DHCP', 'DNS'], com: '<b>O correto seria:</b> a conversão de nome em IP é feita pelo <b>DNS</b>. O DHCP distribui endereços IP aos aparelhos da rede.' },
    { id: 'rd-ce04', b: 'Cebraspe', tipo: 'CE', s: 'end', d: 3, k: 'rd-c3', pg: 'k', q: 'O protocolo IPv6 utiliza endereços de 64 bits, o que amplia a quantidade de endereços em relação ao IPv4.', gab: 'E', x: ['64 bits', '128 bits'], com: '<b>O correto seria:</b> são <b>128 bits</b>. O IPv4 usa 32.' },
    { id: 'rd-ce05', b: 'Cebraspe', tipo: 'CE', s: 'prot', d: 2, k: 'rd-c5', q: 'Um servidor que deseja ler as mesmas mensagens de e-mail no celular e no computador, com as pastas sincronizadas, deve preferir o IMAP ao POP3.', gab: 'C', com: 'No IMAP, as mensagens ficam no <b>servidor</b> e aparecem iguais em todos os aparelhos.' },
    { id: 'rd-ce06', b: 'Cebraspe', tipo: 'CE', s: 'prot', d: 3, k: 'rd-c7', pg: 'x', q: 'O uso de HTTPS por um site garante a idoneidade de seu proprietário e a veracidade de seu conteúdo.', gab: 'E', x: ['a idoneidade de seu proprietário e a veracidade de seu conteúdo', 'a cifragem dos dados trafegados entre o navegador e o servidor'], com: '<b>O correto seria:</b> o HTTPS protege a <b>conexão</b>, com criptografia. Um site falso também pode usar HTTPS.' },
    { id: 'rd-ce07', b: 'Cebraspe', tipo: 'CE', s: 'net', d: 2, k: 'rd-c8', pg: 'r', q: 'A intranet de um órgão público não pode utilizar os mesmos protocolos da internet, como o HTTP.', gab: 'E', x: ['não pode utilizar os mesmos protocolos da internet, como o HTTP', 'pode utilizar os mesmos protocolos da internet, como o HTTP'], com: '<b>O correto seria:</b> a intranet usa a <b>mesma tecnologia</b> da internet. O que muda é o acesso, restrito ao pessoal da organização.' },
    { id: 'rd-ce08', b: 'Cebraspe', tipo: 'CE', s: 'nuv', d: 2, k: 'rd-c10', q: 'O uso de um editor de textos diretamente no navegador, sem instalação e com a manutenção a cargo do provedor, é exemplo de software como serviço (SaaS).', gab: 'C', com: 'O usuário recebe o <b>programa pronto</b>. Servidor, sistema e atualização ficam com o provedor.' },
    { id: 'rd-ce09', b: 'Cebraspe', tipo: 'CE', s: 'nuv', d: 3, k: 'rd-c10', q: 'Na infraestrutura como serviço (IaaS), o cliente administra o sistema operacional e as aplicações, mas não a infraestrutura física da nuvem.', gab: 'C', com: 'O provedor cuida das máquinas físicas. O cliente cuida do que <b>instala</b> na máquina virtual.' },
    { id: 'rd-fgv01', b: 'FGV', tipo: 'ME', s: 'rede', d: 2, k: 'rd-c1', pg: 'c-ccc', q: 'Uma secretaria tem duas redes locais distintas, uma no prédio sede e outra no anexo. Para interligar essas redes e encaminhar os pacotes entre elas com base no endereço IP, o equipamento indicado é o:',
      alt: ['hub;', 'roteador;', 'access point;', 'repetidor;', 'switch de camada 2.'], gab: 1, com: 'O <b>roteador</b> liga redes <b>diferentes</b> e usa o endereço IP para escolher o caminho.', ex: ['Só repete o sinal, sem ler endereços.', '', 'Dá acesso sem fio a uma rede.', 'Só reforça o sinal.', 'Encaminha pelo endereço MAC, dentro da mesma rede.'] },
    { id: 'rd-fgv02', b: 'FGV', tipo: 'ME', s: 'end', d: 2, k: 'rd-c4', pg: 'cccc-', q: 'Ao ligar o notebook à rede do órgão, um servidor recebeu automaticamente endereço IP, máscara de sub-rede e gateway, sem configurar nada. Esse resultado se deve ao serviço:',
      alt: ['HTTP;', 'DNS;', 'SMTP;', 'FTP;', 'DHCP.'], gab: 4, com: 'O <b>DHCP</b> entrega a configuração de rede a cada aparelho que se conecta.', ex: ['Transfere páginas da web.', 'Converte nomes em endereços IP.', 'Envia mensagens de e-mail.', 'Transfere arquivos.', ''] },
    { id: 'rd-fgv03', b: 'FGV', tipo: 'ME', s: 'prot', d: 2, k: 'rd-c6', pg: 'ci-cc', q: 'Um sistema de transmissão de voz ao vivo tolera a perda de alguns pacotes, mas não tolera atrasos causados por retransmissão. O protocolo de transporte mais adequado é o:',
      alt: ['TCP, porque garante a entrega de todos os pacotes;', 'UDP, porque garante a ordem e a entrega dos pacotes;', 'UDP, porque dispensa a confirmação e a retransmissão de pacotes;', 'IP, porque é o protocolo de transporte da internet;', 'SMTP, porque é usado em mensagens de voz.'], gab: 2, com: 'O <b>UDP</b> não confirma nem retransmite: perde em garantia, mas ganha em <b>rapidez</b>.', ex: ['A retransmissão causaria o atraso que se quer evitar.', 'O UDP não dá essas garantias.', '', 'O IP é da camada de rede, e não de transporte.', 'O SMTP envia e-mail e é da camada de aplicação.'] },
    { id: 'rd-fgv04', b: 'FGV', tipo: 'ME', s: 'net', d: 2, k: 'rd-c8', pg: '-cxcc', q: 'Um órgão quer permitir que apenas seus fornecedores cadastrados acessem parte de seus sistemas internos, pela internet, com autenticação. O ambiente descrito é uma:',
      alt: ['extranet;', 'intranet restrita aos servidores do órgão;', 'internet pública, sem controle de acesso;', 'rede em anel;', 'rede pessoal (PAN)'], gab: 0, com: 'A <b>extranet</b> abre parte da rede interna a <b>pessoas de fora autorizadas</b>.', ex: ['', 'Os fornecedores são externos.', 'Há cadastro e autenticação.', 'Anel é uma topologia física.', 'A PAN liga aparelhos muito próximos, como por Bluetooth.'] },
    { id: 'rd-fgv05', b: 'FGV', tipo: 'ME', s: 'net', d: 3, k: 'rd-c9', pg: 'xxx-c', q: 'Uma servidora usou a navegação anônima no computador do trabalho. Sobre esse recurso, é correto afirmar que:',
      alt: ['impede que a rede do órgão registre os sites visitados;', 'esconde o endereço IP do computador dos sites visitados;', 'torna o computador imune a programas maliciosos;', 'não guarda, no navegador, o histórico da sessão depois que as janelas anônimas são fechadas;', 'cifra todo o tráfego entre o computador e os sites, como uma VPN.'], gab: 3, com: 'O modo anônimo apaga os rastros <b>no aparelho</b>, ao fechar. O tráfego continua visível para a rede.', ex: ['O tráfego passa pela rede e pode ser registrado.', 'O site continua vendo o endereço de origem.', 'Não substitui o antivírus.', '', 'Quem cria túnel cifrado é a VPN.'] },
    { id: 'rd-fgv06', b: 'FGV', tipo: 'ME', s: 'nuv', d: 2, k: 'rd-c10', pg: 'c-ccc', q: 'Uma equipe de desenvolvimento quer publicar seu próprio aplicativo na nuvem. Ela cuidará do código e dos dados, e o provedor cuidará dos servidores, do sistema operacional e do ambiente de execução. O modelo adequado é:',
      alt: ['IaaS;', 'PaaS;', 'SaaS;', 'nuvem privada;', 'nuvem comunitária.'], gab: 1, com: 'Na <b>PaaS</b>, o cliente cuida só da <b>aplicação</b> e dos dados. O ambiente vem pronto.', ex: ['Nela, o cliente ainda administraria o sistema operacional.', '', 'Nela, o aplicativo já vem pronto do provedor.', 'É tipo de implantação, e não modelo de serviço.', 'É tipo de implantação, e não modelo de serviço.'] },
    { id: 'rd-fgv07', b: 'FGV', tipo: 'ME', s: 'nuv', d: 3, k: 'rd-c11', pg: 'cccc-', q: 'Um tribunal mantém dados sigilosos em nuvem de uso exclusivo seu. Nos períodos de pico, transfere parte do processamento para a nuvem de um provedor aberto ao público, com integração entre as duas. O modelo de implantação é:',
      alt: ['nuvem pública;', 'nuvem privada;', 'nuvem comunitária;', 'infraestrutura como serviço;', 'nuvem híbrida.'], gab: 4, com: 'A <b>híbrida</b> combina duas ou mais nuvens diferentes, ligadas entre si. Aqui, privada e pública.', ex: ['Só parte do ambiente é pública.', 'Só parte do ambiente é privada.', 'Ela é dividida entre organizações com interesses comuns.', 'É modelo de serviço, e não de implantação.', ''] },
    { id: 'rd-fcc01', b: 'FCC', tipo: 'ME', s: 'rede', d: 2, k: 'rd-c1', pg: 'cc-cc', q: 'Uma rede que conecta computadores situados em diferentes estados ou países é classificada como',
      alt: ['LAN.', 'PAN.', 'WAN.', 'WLAN.', 'MAN.'], gab: 2, com: 'A <b>WAN</b> é a rede de <b>longa distância</b>.', ex: ['Abrange área local, como um prédio.', 'Abrange poucos metros, em torno da pessoa.', '', 'É a rede local sem fio.', 'Abrange uma cidade ou região metropolitana.'] },
    { id: 'rd-fcc02', b: 'FCC', tipo: 'ME', s: 'end', d: 2, k: 'rd-c3', pg: 'xx-xx', q: 'É endereço IPv4 válido, quanto ao formato:',
      alt: ['10.0.0.1.7.', '172.16.8.', '10.200.30.4.', '192.168.300.5.', '200.150.10.256.'], gab: 2, com: 'São 4 números, de <b>0 a 255</b>, separados por ponto.', ex: ['Tem cinco números.', 'Faltou um dos quatro números.', '', 'O número 300 passa de 255.', 'O número 256 passa de 255.'] },
    { id: 'rd-fcc03', b: 'FCC', tipo: 'ME', s: 'end', d: 3, k: 'rd-c4', pg: '-cxcc', q: 'A técnica que permite a vários computadores de uma rede interna, com endereços IP privados, acessar a internet por meio de um endereço público é',
      alt: ['o NAT.', 'o DHCP.', 'o FTP.', 'o IMAP.', 'o DNS.'], gab: 0, com: 'O <b>NAT</b> traduz os endereços privados em público, na saída da rede.', ex: ['', 'Distribui endereços IP na rede.', 'Transfere arquivos.', 'Dá acesso às mensagens de e-mail.', 'Converte nomes em endereços IP.'] },
    { id: 'rd-fcc04', b: 'FCC', tipo: 'ME', s: 'prot', d: 2, k: 'rd-c5', pg: 'ccc-c', q: 'Na troca de mensagens de correio eletrônico, o protocolo usado para o envio da mensagem ao servidor é o',
      alt: ['POP3.', 'IMAP.', 'HTTP.', 'SMTP.', 'DNS.'], gab: 3, com: 'O <b>SMTP</b> cuida do envio. POP3 e IMAP cuidam do recebimento.', ex: ['Serve para receber, em regra baixando as mensagens.', 'Serve para receber e sincronizar.', 'Transfere páginas da web.', '', 'Converte nomes em endereços IP.'] },
    { id: 'rd-fcc05', b: 'FCC', tipo: 'ME', s: 'prot', d: 2, k: 'rd-c7', pg: 'kkk-k', q: 'Em suas portas padrão, os protocolos HTTP e HTTPS usam, respectivamente,',
      alt: ['21 e 22.', '25 e 110.', '53 e 80.', '80 e 443.', '443 e 80.'], gab: 3, com: 'O HTTP usa a <b>80</b>, e o HTTPS, com criptografia, a <b>443</b>.', ex: ['São as portas do FTP e do SSH.', 'São as portas do SMTP e do POP3.', 'A 53 é do DNS.', '', 'A ordem está invertida.'] },
    { id: 'rd-fcc06', b: 'FCC', tipo: 'ME', s: 'net', d: 2, k: 'rd-c9', pg: 'c-ccc', q: 'O arquivo que um site armazena no computador do usuário para guardar preferências e dados da visita é denominado',
      alt: ['firewall.', 'cookie.', 'download.', 'plugin.', 'favorito.'], gab: 1, com: 'O <b>cookie</b> permite, por exemplo, que o site se lembre do idioma escolhido.', ex: ['É filtro de tráfego de rede.', '', 'É a transferência de um arquivo para o computador.', 'É programa que acrescenta funções a outro.', 'É o atalho para uma página, criado pelo usuário.'] },
    { id: 'rd-fcc07', b: 'FCC', tipo: 'ME', s: 'net', d: 3, k: 'rd-c8', pg: 'xxxx-', q: 'Um servidor em trabalho remoto precisa acessar os sistemas internos do órgão, com segurança, por meio da internet pública. A tecnologia indicada é',
      alt: ['o hub, que repete o sinal da rede interna.', 'o cache, que guarda cópias das páginas.', 'o DNS, que cifra as mensagens enviadas.', 'o cookie, que autentica a rede do órgão.', 'a VPN, que cria uma conexão cifrada sobre a rede pública.'], gab: 4, com: 'A <b>VPN</b> cria um <b>túnel cifrado</b> sobre a rede pública.', ex: ['O hub só atua na rede local.', 'O cache acelera a abertura, mas não protege a conexão.', 'O DNS converte nomes em IP e não faz isso.', 'O cookie guarda dados da visita a um site.', ''] },
    { id: 'rd-fcc08', b: 'FCC', tipo: 'ME', s: 'nuv', d: 3, k: 'rd-c11', pg: 'xc-cx', q: 'A capacidade de aumentar e reduzir rapidamente os recursos de computação em nuvem, conforme a demanda, corresponde à característica denominada',
      alt: ['acesso amplo pela rede.', 'agrupamento de recursos.', 'elasticidade rápida.', 'serviço medido.', 'redundância local.'], gab: 2, com: 'É a <b>elasticidade rápida</b>: os recursos crescem no pico e diminuem depois.', ex: ['Trata do uso por vários tipos de aparelho.', 'Trata dos recursos divididos entre vários clientes.', '', 'Trata do controle do que cada cliente usa.', 'Não é característica essencial da nuvem.'] }
  ]
});
