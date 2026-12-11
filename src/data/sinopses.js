// Sinopses originais da API do Studio Ghibli, traduzidas para o português.
// A chave é o título do filme como vem da API (campo "title").
// Se um filme não estiver aqui, o app mostra a sinopse original (em inglês).
const SINOPSES = {
  "Castle in the Sky":
    "A órfã Sheeta herdou um cristal misterioso que a liga ao mítico reino do céu de Laputa. Com a ajuda do engenhoso Pazu e de um alegre bando de piratas do céu, ela chega às ruínas da outrora grande civilização. Sheeta e Pazu precisam superar o malvado Muska, que planeja usar a ciência de Laputa para se tornar o governante do mundo.",

  "Grave of the Fireflies":
    "Na parte final da Segunda Guerra Mundial, um menino e sua irmã, órfãos depois que a mãe é morta no bombardeio incendiário de Tóquio, são deixados para sobreviver sozinhos no que restou da vida civil no Japão. A trama acompanha o menino e a irmã enquanto fazem o possível para sobreviver no interior do Japão, enfrentando a fome, o preconceito e o orgulho em sua própria batalha silenciosa e pessoal.",

  "My Neighbor Totoro":
    "Duas irmãs se mudam para o campo com o pai para ficar mais perto da mãe, internada num hospital, e descobrem que as árvores ao redor são habitadas por Totoros, espíritos mágicos da floresta. Quando a mais nova foge de casa, a irmã mais velha pede ajuda aos espíritos para encontrá-la.",

  "Kiki's Delivery Service":
    "Uma jovem bruxa, em seu ano obrigatório de vida independente, tem dificuldade para se encaixar em uma nova comunidade enquanto se sustenta administrando um serviço aéreo de entregas.",

  "Only Yesterday":
    "É 1982, e Taeko tem 27 anos, é solteira e viveu a vida inteira em Tóquio. Ela decide visitar a família no interior e, enquanto o trem atravessa a noite, as lembranças da juventude voltam: os primeiros e imaturos sinais de romance, o início da puberdade e as frustrações com a matemática e com os meninos. Na estação, ela é recebida pelo jovem fazendeiro Toshio, e os encontros com ele começam a reconectá-la a anseios esquecidos. Em alternâncias líricas entre o presente e o passado, Taeko contempla o arco de sua vida e se pergunta se foi fiel aos sonhos de sua versão criança.",

  "Porco Rosso":
    "Porco Rosso, conhecido no Japão como Crimson Pig (Kurenai no Buta), é o sexto filme de animação de Hayao Miyazaki, lançado em 1992. Somos apresentados a um ás da aviação italiano da Primeira Guerra Mundial, que agora vive como caçador de recompensas autônomo, perseguindo 'piratas do ar' no Mar Adriático. Ele recebeu uma maldição que transformou sua cabeça na de um porco. Antes chamado Marco Pagot, hoje é conhecido no mundo como 'Porco Rosso', 'Porco Vermelho' em italiano.",

  "Pom Poko":
    "À medida que o desenvolvimento urbano humano avança sobre a floresta e os campos onde vivem os guaxinins, eles se veem diante da possibilidade muito real de extinção. Em resposta, os guaxinins travam uma luta desesperada para impedir a construção e preservar seu lar.",

  "Whisper of the Heart":
    "Shizuku leva uma vida simples, dominada pelo amor às histórias e à escrita. Um dia, ela percebe que todos os livros da biblioteca que pegou já foram retirados pela mesma pessoa: 'Seiji Amasawa'. Curiosa para saber quem ele é, Shizuku conhece um garoto da sua idade que acha irritante, mas descobre, para sua surpresa, que ele é o seu 'Príncipe dos Livros'. Conforme se aproxima dele, ela percebe que ele só leu todos aqueles livros para chegar mais perto dela. O garoto Seiji aspira a ser fabricante de violinos na Itália, e são os sonhos dele que fazem Shizuku perceber que não tem um caminho claro para a própria vida. Sabendo que sua força está na escrita, ela testa seus talentos escrevendo uma história sobre o Barão, uma estatueta de gato que pertence ao avô de Seiji.",

  "Princess Mononoke":
    "Ashitaka, príncipe da tribo Ainu em extinção, é amaldiçoado por um deus javali transformado em demônio e precisa viajar para o oeste para encontrar a cura. No caminho, ele encontra San, uma jovem humana que luta para proteger a floresta, e Lady Eboshi, que tenta destruí-la. Ashitaka precisa encontrar um jeito de trazer equilíbrio a esse conflito.",

  "My Neighbors the Yamadas":
    "Os Yamada são uma típica família japonesa de classe média na Tóquio urbana, e este filme nos mostra uma variedade de episódios de suas vidas. Com histórias que vão do humorístico ao de partir o coração, vemos essa família lidar, do seu jeito, com os pequenos conflitos, problemas e alegrias da vida.",

  "Spirited Away":
    "Spirited Away é um filme de animação japonês vencedor do Oscar sobre uma menina de dez anos que se afasta dos pais por um caminho que leva a um mundo governado por animais estranhos e incomuns, parecidos com monstros. Seus pais foram transformados em porcos, junto com outros, dentro de uma casa de banhos cheia dessas criaturas. Será que ela voltará a ver o mundo como ele era?",

  "The Cat Returns":
    "Haru, uma estudante entediada com sua rotina comum, salva a vida de um gato incomum e, de repente, seu mundo se transforma além de tudo que ela já imaginou. O Rei dos Gatos recompensa sua boa ação com uma enxurrada de presentes, incluindo um pedido de casamento bastante chocante para o filho dele! Haru embarca em uma jornada inesperada ao Reino dos Gatos, onde seus olhos se abrem para um mundo completamente diferente.",

  "Howl's Moving Castle":
    "Quando Sophie, uma jovem tímida, é amaldiçoada por uma bruxa rancorosa com um corpo de idosa, sua única chance de quebrar o feitiço está num jovem mago egocêntrico e inseguro e em seus companheiros, na casa ambulante dele, que anda sobre pernas.",

  "Tales from Earthsea":
    "Algo bizarro tomou conta da terra. O reino está se deteriorando. As pessoas começam a agir de forma estranha... O mais estranho é que as pessoas começam a ver dragões, que não deveriam entrar no mundo dos humanos. Por causa desses acontecimentos, Ged, um mago errante, investiga a causa. Durante sua jornada, ele conhece o príncipe Arren, um adolescente jovem e perturbado. Embora Arren pareça um jovem tímido, ele tem um lado sombrio severo, que lhe dá força, ódio e crueldade, sem piedade, especialmente quando se trata de proteger Teru. Para a bruxa Kumo, essa é uma oportunidade perfeita. Ela pode usar os 'medos' do garoto contra justamente aquele que o ajudaria, Ged.",

  "Ponyo":
    "Filho de um marinheiro, Sosuke, de 5 anos, leva uma vida tranquila num penhasco à beira-mar com a mãe, Lisa. Num dia fatídico, ele encontra uma linda peixinha dourada presa numa garrafa na praia e, ao resgatá-la, dá a ela o nome de Ponyo. Mas ela não é uma peixinha comum. Filha de um mago habilidoso e de uma deusa do mar, Ponyo usa a magia do pai para se transformar numa menina e logo se apaixona por Sosuke, mas o uso de uma feitiçaria tão poderosa causa um perigoso desequilíbrio no mundo. Enquanto a lua se aproxima cada vez mais da Terra e o pai de Ponyo envia as poderosas ondas do oceano para encontrar a filha, as duas crianças embarcam na aventura de uma vida para salvar o mundo e realizar o sonho de Ponyo de se tornar humana.",

  "Arrietty":
    "Arrietty, de 14 anos, e o resto da família Clock vivem em paz e anonimato, fazendo sua casa com itens 'emprestados' dos moradores humanos da casa. Mas a vida dos Clock muda quando um menino humano descobre Arrietty.",

  "From Up on Poppy Hill":
    "A história se passa em 1963, em Yokohama. A Mansão Kokuriko fica numa colina com vista para o porto. Uma garota de 16 anos, Umi, mora nessa casa. Toda manhã ela hasteia uma bandeira de sinalização voltada para o mar. A bandeira significa 'Rezo por viagens seguras'. Um garoto de 17 anos, Shun, sempre vê essa bandeira do mar enquanto vai para a escola num rebocador. Aos poucos, os dois se sentem atraídos um pelo outro, mas enfrentam uma provação repentina. Mesmo assim, seguem em frente sem fugir das dificuldades da realidade.",

  "The Wind Rises":
    "O amor pela aviação ao longo da vida inspira o engenheiro aeronáutico japonês Jiro Horikoshi, cuja carreira notável inclui a criação do caça A-6M da Segunda Guerra Mundial.",

  "The Tale of the Princess Kaguya":
    "Um cortador de bambu chamado Sanuki no Miyatsuko descobre uma menina em miniatura dentro de um broto de bambu brilhante. Acreditando que ela seja uma presença divina, ele e a esposa decidem criá-la como filha, chamando-a de 'Princesa'.",

  "When Marnie Was There":
    "O filme acompanha Anna Sasaki, que vive com parentes numa cidade litorânea. Anna encontra uma mansão abandonada nas proximidades, onde conhece Marnie, uma garota misteriosa que lhe pede que prometa guardar os segredos das duas de todo mundo. Com o passar do verão, Anna passa mais tempo com Marnie e, por fim, descobre a verdade sobre sua família e sua criação em lar adotivo.",

  "The Red Turtle":
    "Um homem à deriva depois de uma tempestade acorda numa praia. Ele descobre que está numa ilha deserta, com bastante água doce, frutas e uma densa floresta de bambu. Constrói uma balsa de bambu e tenta ir embora navegando, mas a balsa é destruída por um monstro invisível no mar, que o obriga a voltar à ilha. Ele tenta de novo com outra balsa, maior, mas é impedido outra vez pela criatura. Uma terceira tentativa também termina com a balsa destruída, mas desta vez ele é confrontado por uma tartaruga vermelha gigante, que o encara e o obriga a voltar à ilha.",

  "Earwig and the Witch":
    "Uma órfã, Earwig, é adotada por uma bruxa e chega a uma casa assustadora, cheia de mistério e magia.",
};

// Devolve a sinopse em português; se não houver, usa a original da API.
export function sinopsePt(filme) {
  return SINOPSES[filme.title] || filme.description;
}
