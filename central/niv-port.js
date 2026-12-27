/* Nivelamento — Língua Portuguesa. Itens autorais de Certo/Errado. Regras da gramática normativa; frases próprias.
   Para cada assunto do índice, 3 itens na ordem: [fácil, médio, difícil]. Cada item: [frase, 'C' ou 'E', explicação curta, fonte]. */
nivelAdd({
  id: 'port', conferido: '2026-12-26',
  itens: {
    'port-interpretacao': [
      ['Inferir é concluir algo que o texto não diz diretamente, mas que se apoia no que ele diz.', 'C', 'A inferência precisa de pistas do próprio texto.', 'Conceito'],
      ['Da frase “Ana parou de fumar” conclui-se que Ana fumava.', 'C', 'O verbo “parar” traz esse pressuposto.', 'Pressuposto'],
      ['Da frase “Alguns servidores chegaram atrasados” conclui-se, com certeza, que a maioria chegou no horário.', 'E', 'O correto seria: não dá para saber quantos chegaram no horário. O item foi além do texto.', 'Extrapolação']
    ],
    'port-tipologia': [
      ['O texto narrativo conta acontecimentos, em geral com personagens, tempo e espaço.', 'C', 'A sequência de ações é a sua marca.', 'Conceito'],
      ['Uma receita de bolo é exemplo de texto predominantemente argumentativo.', 'E', 'O correto seria: injuntivo, porque dá instruções ao leitor.', 'Conceito'],
      ['Tipo textual e gênero textual são a mesma coisa: ambos indicam a forma do texto na vida real, como carta e notícia.', 'E', 'O correto seria: carta e notícia são gêneros. Tipos são poucos, como narração, descrição e dissertação.', 'Conceito']
    ],
    'port-coesao': [
      ['Em “Estudou muito, mas não passou”, a palavra “mas” indica oposição.', 'C', 'Pode ser trocada por “porém”.', 'Conectores'],
      ['Em “Embora estivesse cansado, trabalhou”, a troca de “Embora” por “Porque” manteria o sentido.', 'E', 'O correto seria: trocar por “Ainda que”. “Embora” indica concessão, e “porque”, causa.', 'Conectores'],
      ['Em “O chefe falou com Bruno sobre sua promoção”, a palavra “sua” pode se referir a mais de uma pessoa.', 'C', 'A promoção pode ser do chefe ou de Bruno: a frase é ambígua.', 'Referência']
    ],
    'port-semantica': [
      ['Em “Ele tem um coração de pedra”, a expressão foi usada em sentido figurado.', 'C', 'É conotação: indica frieza.', 'Conceito'],
      ['“Eminente” e “iminente” têm o mesmo significado.', 'E', 'O correto seria: “eminente” é ilustre; “iminente” é o que está prestes a ocorrer.', 'Parônimos'],
      ['Em “Chorou rios de lágrimas”, a figura de linguagem predominante é o eufemismo.', 'E', 'O correto seria: hipérbole, que é o exagero. O eufemismo suaviza.', 'Figuras de linguagem']
    ],
    'port-ortografia': [
      ['Todas as palavras proparoxítonas são acentuadas.', 'C', 'Exemplos: médico, lâmpada, público.', 'Acentuação'],
      ['Segundo o Acordo Ortográfico em vigor, a palavra “ideia” deve ser escrita com acento agudo.', 'E', 'O correto seria: sem acento. Os ditongos abertos “ei” e “oi” perderam o acento nas paroxítonas.', 'Acordo Ortográfico'],
      ['As palavras “saúde” e “país” são acentuadas pela mesma regra.', 'C', 'É a regra do hiato: “u” e “i” tônicos, sozinhos ou com “s” na sílaba.', 'Acentuação']
    ],
    'port-classes': [
      ['Em “Ela corre rapidamente”, a palavra “rapidamente” é adjetivo.', 'E', 'O correto seria: advérbio, porque modifica o verbo.', 'Morfologia'],
      ['Em “Os bons vencem”, a palavra “bons” foi usada como substantivo.', 'C', 'O artigo “os” transforma o adjetivo em substantivo.', 'Morfologia'],
      ['Em “Chegou tão tarde que perdeu a prova”, a palavra “que” é conjunção e introduz uma consequência.', 'C', 'O par “tão… que” indica consequência.', 'Conjunções']
    ],
    'port-pronomes': [
      ['Segundo a norma-padrão, está correta a colocação do pronome em “Não me disseram a verdade”.', 'C', 'A palavra negativa atrai o pronome para antes do verbo.', 'Colocação'],
      ['Segundo a norma-padrão, está correta a colocação do pronome em “Me entregaram o documento”.', 'E', 'O correto seria: “Entregaram-me o documento”. Não se começa a frase com pronome oblíquo átono.', 'Colocação'],
      ['Em “Encontrei os relatórios”, a substituição do complemento pelo pronome resulta em “Encontrei-lhes”.', 'E', 'O correto seria: “Encontrei-os”. O pronome “lhe” substitui o objeto indireto.', 'Pronomes']
    ],
    'port-verbos': [
      ['Em “O relatório foi aprovado pelo chefe”, a frase está na voz passiva.', 'C', 'O sujeito recebe a ação.', 'Vozes'],
      ['Segundo a norma-padrão, está correta a frase “Quando ele ver o resultado, ficará feliz”.', 'E', 'O correto seria: “Quando ele vir”. É o futuro do subjuntivo do verbo “ver”.', 'Tempos verbais'],
      ['Na frase “Se eu tivesse tempo, estudaria mais”, a correlação entre os tempos verbais está correta.', 'C', 'Imperfeito do subjuntivo combina com futuro do pretérito.', 'Correlação']
    ],
    'port-oracao': [
      ['Em “Faltaram dois alunos”, o sujeito é “dois alunos”.', 'C', 'Ele está depois do verbo.', 'Sintaxe'],
      ['Em “Havia muitas dúvidas”, o termo “muitas dúvidas” é o sujeito da oração.', 'E', 'O correto seria: é objeto direto. “Haver”, com sentido de existir, não tem sujeito.', 'Sintaxe'],
      ['Em “Os alunos saíram satisfeitos”, o termo “satisfeitos” é predicativo do sujeito.', 'C', 'Indica o estado do sujeito, junto com a ação.', 'Sintaxe']
    ],
    'port-periodo': [
      ['O período “Cheguei cedo e abri a sala” tem duas orações.', 'C', 'Há dois verbos: “cheguei” e “abri”.', 'Sintaxe'],
      ['Em “Espero que você venha”, a oração “que você venha” é subordinada adjetiva.', 'E', 'O correto seria: substantiva objetiva direta. Ela completa o verbo “espero”.', 'Subordinação'],
      ['Em “Como estava doente, não foi trabalhar”, a primeira oração expressa comparação.', 'E', 'O correto seria: causa. “Como” equivale a “já que”.', 'Subordinação']
    ],
    'port-pontuacao': [
      ['Está correta a pontuação em “Os servidores do setor, concluíram o relatório”.', 'E', 'O correto seria: sem a vírgula. Não se separa sujeito e verbo.', 'Pontuação'],
      ['Em “Hoje, o setor está fechado”, a retirada da vírgula mantém a correção.', 'C', 'Com advérbio curto no começo, a vírgula é facultativa.', 'Pontuação'],
      ['As frases “Os alunos que estudaram passaram” e “Os alunos, que estudaram, passaram” têm o mesmo sentido.', 'E', 'O correto seria: sentidos diferentes. Sem vírgulas, só uma parte estudou; com vírgulas, todos.', 'Pontuação']
    ],
    'port-concordancia': [
      ['Está correta a concordância em “Haviam muitos erros no texto”.', 'E', 'O correto seria: “Havia muitos erros”. “Haver”, com sentido de existir, fica no singular.', 'Concordância verbal'],
      ['São aceitas as formas “A maioria dos alunos passou” e “A maioria dos alunos passaram”.', 'C', 'O verbo pode concordar com “maioria” ou com “alunos”.', 'Concordância verbal'],
      ['Está correta a concordância em “É necessária paciência para esse trabalho”.', 'E', 'O correto seria: “É necessário paciência”. Sem artigo ou outro determinante, a expressão não varia.', 'Concordância nominal']
    ],
    'port-regencia': [
      ['Não se usa crase antes de verbo.', 'C', 'Verbo não recebe o artigo “a”: “começou a chover”.', 'Crase'],
      ['Segundo a norma-padrão, está correta a frase “Prefiro mais café do que chá”.', 'E', 'O correto seria: “Prefiro café a chá”.', 'Regência'],
      ['Em “Entregou o documento à minha chefe”, o acento indicativo de crase é facultativo.', 'C', 'Antes de possessivo feminino no singular, a crase é opcional.', 'Crase']
    ]
  }
});
