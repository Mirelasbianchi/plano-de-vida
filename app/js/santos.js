// Calendário dos santos (Brasil). Formato: MM-DD | grau | nome | cor | pequena oração
// grau: F festa, M memória, m memória facultativa · cor: b branco, v vermelho
const BRUTO = `
01-02|M|Santos Basílio Magno e Gregório de Nazianzo, bispos e doutores|b|Senhor, que unistes estes amigos na busca da verdade, dai-me amizades que me aproximem de Vós.
01-03|m|Santíssimo Nome de Jesus|b|Jesus, que o vosso Nome seja hoje a primeira e a última palavra do meu coração.
01-07|m|São Raimundo de Peñafort, presbítero|b|Senhor, ensinai-me, com São Raimundo, a unir a justiça à misericórdia.
01-13|m|Santo Hilário, bispo e doutor|b|Senhor, por Santo Hilário, dai-me firmeza para confessar que Jesus é verdadeiro Deus.
01-17|M|Santo Antão, abade|b|Senhor, por Santo Antão, dai-me hoje um pouco de silêncio para ouvir a vossa voz.
01-20|m|São Sebastião, mártir; São Fabião, papa e mártir|v|São Sebastião, soldado de Cristo, alcançai-me coragem para ser fiel quando isso custar.
01-21|M|Santa Inês, virgem e mártir|v|Senhor, que destes força à jovem Inês, guardai o meu coração inteiro para Vós.
01-22|m|São Vicente, diácono e mártir|v|Senhor, que eu Vos sirva com alegria, como São Vicente, também nas provações.
01-24|M|São Francisco de Sales, bispo e doutor|b|Senhor, por São Francisco de Sales, dai-me mansidão com os outros e paciência comigo.
01-25|F|Conversão de São Paulo, apóstolo|b|Senhor, que hei de fazer? Derrubai as minhas certezas e convertei-me de novo a Vós.
01-26|M|Santos Timóteo e Tito, bispos|b|Senhor, reavivai em mim a fé que recebi de quem me falou de Vós.
01-27|m|Santa Ângela Merici, virgem|b|Senhor, por Santa Ângela, fazei-me atento a quem precisa ser educado e acolhido.
01-28|M|São Tomás de Aquino, presbítero e doutor|b|Senhor, dai-me, com São Tomás, inteligência para Vos conhecer e zelo para Vos procurar.
01-31|M|São João Bosco, presbítero|b|São João Bosco, ensinai-me a servir a Deus com alegria e a cuidar dos jovens.
02-02|F|Apresentação do Senhor|b|Senhor Jesus, luz das nações, apresentai-me convosco ao Pai e iluminai os meus passos.
02-03|m|São Brás, bispo e mártir; Santo Oscar, bispo|v|Por intercessão de São Brás, livrai-me, Senhor, dos males da garganta e das palavras que ferem.
02-05|M|Santa Águeda, virgem e mártir|v|Senhor, por Santa Águeda, sustentai todas as pessoas que sofrem violência.
02-06|M|Santos Paulo Miki e companheiros, mártires|v|Senhor, que eu saiba perdoar, como São Paulo Miki perdoou do alto da cruz.
02-08|m|Santa Josefina Bakhita, virgem; São Jerônimo Emiliani|b|Senhor, por Santa Bakhita, libertai os que vivem escravizados e curai as feridas antigas.
02-10|M|Santa Escolástica, virgem|b|Senhor, por Santa Escolástica, dai-me um amor que saiba pedir e confiar.
02-11|m|Nossa Senhora de Lourdes|b|Nossa Senhora de Lourdes, visitai hoje os doentes e os que cuidam deles.
02-14|M|Santos Cirilo, monge, e Metódio, bispo|b|Senhor, que eu saiba falar de Vós na língua de quem me escuta.
02-17|m|Santos Fundadores dos Servitas|b|Senhor, dai-me amor filial à Virgem das Dores e fraternidade sincera.
02-21|m|São Pedro Damião, bispo e doutor|b|Senhor, por São Pedro Damião, não permitais que eu anteponha nada a Cristo.
02-22|F|Cátedra de São Pedro, apóstolo|b|Senhor, confirmai na fé o Papa e conservai a vossa Igreja unida sobre a rocha.
02-23|M|São Policarpo, bispo e mártir|v|Senhor, que nunca me fizestes mal algum, dai-me ser fiel a Vós até o fim.
02-27|m|São Gregório de Narek, abade e doutor|b|Senhor, do fundo do coração falo convosco: acolhei a minha pobreza.
03-04|m|São Casimiro|b|Senhor, por São Casimiro, dai-me pureza e amor aos pobres.
03-07|M|Santas Perpétua e Felicidade, mártires|v|Senhor, por Perpétua e Felicidade, fortalecei as mães e os que sofrem pela fé.
03-08|m|São João de Deus, religioso|b|Senhor, que eu Vos reconheça e Vos sirva hoje em quem está doente.
03-09|m|Santa Francisca Romana, religiosa|b|Senhor, que eu saiba encontrar-Vos também nas tarefas da casa.
03-17|m|São Patrício, bispo|b|Cristo comigo, Cristo diante de mim, Cristo em todos os que encontrar hoje.
03-18|m|São Cirilo de Jerusalém, bispo e doutor|b|Senhor, renovai em mim a graça do Batismo.
03-23|m|São Turíbio de Mogrovejo, bispo|b|Senhor, por São Turíbio, dai pastores santos à América Latina.
04-02|m|São Francisco de Paula, eremita|b|Senhor, por São Francisco de Paula, ensinai-me a humildade que nada exige.
04-04|m|Santo Isidoro, bispo e doutor|b|Senhor, que eu estude e trabalhe para Vos conhecer e servir melhor.
04-05|m|São Vicente Ferrer, presbítero|b|Senhor, fazei-me vigiar com esperança a vossa vinda.
04-07|M|São João Batista de La Salle, presbítero|b|Senhor, abençoai os professores e lembrai-me de que estou na vossa santa presença.
04-11|M|Santo Estanislau, bispo e mártir|v|Senhor, dai-me coragem para dizer a verdade com caridade.
04-13|m|São Martinho I, papa e mártir|v|Senhor, que nenhuma dificuldade me afaste da verdade da fé.
04-21|m|Santo Anselmo, bispo e doutor|b|Senhor, que eu Vos procure desejando e Vos encontre amando.
04-23|m|São Jorge, mártir; Santo Adalberto, bispo e mártir|v|São Jorge, alcançai-me de Deus coragem para vencer o mal com o bem.
04-24|m|São Fidélis de Sigmaringa, presbítero e mártir|v|Senhor, fazei-me fiel no pouco para ser fiel no muito.
04-25|F|São Marcos, evangelista|v|Senhor, por São Marcos, abri o meu coração à leitura do vosso Evangelho.
04-28|m|São Luís Maria Grignion de Montfort, presbítero; São Pedro Chanel, mártir|b|Ó Jesus, por Maria, sou todo vosso, e tudo o que tenho Vos pertence.
04-29|M|Santa Catarina de Sena, virgem e doutora|b|Senhor, fazei que eu seja aquilo que devo ser e que ame a vossa Igreja.
04-30|m|São Pio V, papa|b|Senhor, por São Pio V, aumentai em mim o amor à Missa e ao Rosário.
05-01|m|São José Operário|b|São José, abençoai o meu trabalho e amparai quem procura emprego.
05-02|M|Santo Atanásio, bispo e doutor|b|Senhor, que Vos fizestes homem, elevai a minha vida até Vós.
05-03|F|Santos Filipe e Tiago, apóstolos|v|Senhor, mostrai-nos o Pai, e isso nos basta.
05-10|m|São João de Ávila, presbítero e doutor|b|Senhor, dai-nos sacerdotes santos e palavras que acendam o vosso amor.
05-12|m|Santos Nereu e Aquiles, mártires; São Pancrácio, mártir|v|Senhor, que eu prefira a vossa amizade a qualquer honra.
05-13|m|Nossa Senhora de Fátima|b|Nossa Senhora de Fátima, ensinai-me a rezar o terço pela paz e pelos pecadores.
05-14|F|São Matias, apóstolo|v|Senhor, que conheceis os corações, mostrai-me o lugar para onde me chamais.
05-18|m|São João I, papa e mártir|v|Senhor, sustentai os cristãos que estão presos por causa da fé.
05-20|m|São Bernardino de Sena, presbítero|b|Senhor, gravai em mim o doce Nome de Jesus.
05-21|m|Santos Cristóvão Magallanes e companheiros, mártires|v|Viva Cristo Rei! Senhor, reinai hoje nas minhas escolhas.
05-22|m|Santa Rita de Cássia, religiosa|b|Santa Rita, intercedei pelas causas difíceis e pela paz nas famílias.
05-25|m|São Beda Venerável, doutor; São Gregório VII, papa; Santa Maria Madalena de Pazzi, virgem|b|Senhor, que a vossa Palavra seja o meu estudo e a minha alegria.
05-26|M|São Filipe Néri, presbítero|b|Senhor, por São Filipe Néri, dai-me um coração alegre e bom humor santo.
05-27|m|Santo Agostinho de Cantuária, bispo|b|Senhor, enviai-me sem medo aonde o Evangelho ainda não chegou.
05-29|m|São Paulo VI, papa|b|Senhor, dai à vossa Igreja a alegria de evangelizar.
05-31|F|Visitação de Nossa Senhora|b|Maria, que saístes depressa para servir, levai-me hoje a quem precisa de mim.
06-01|M|São Justino, mártir|v|Senhor, que eu saiba dar razão da minha esperança com mansidão.
06-02|m|Santos Marcelino e Pedro, mártires|v|Senhor, que o testemunho dos mártires desperte a minha fé adormecida.
06-03|M|Santos Carlos Lwanga e companheiros, mártires|v|Senhor, guardai a pureza e a coragem dos jovens.
06-05|M|São Bonifácio, bispo e mártir|v|Senhor, que eu não me cale quando é preciso anunciar-Vos.
06-06|m|São Norberto, bispo|b|Senhor, convertei-me de verdade e dai-me amor à Eucaristia.
06-08|m|Santo Efrém, diácono e doutor|b|Senhor, dai-me ver as minhas faltas e não julgar o meu irmão.
06-09|M|São José de Anchieta, presbítero|b|São José de Anchieta, apóstolo do Brasil, rogai pelo nosso povo e pela nossa fé.
06-11|M|São Barnabé, apóstolo|v|Senhor, fazei de mim, como Barnabé, alguém que encoraja os outros.
06-13|M|Santo Antônio de Pádua (de Lisboa), presbítero e doutor|b|Santo Antônio, ajudai-me a reencontrar o que perdi, sobretudo a graça de Deus.
06-19|m|São Romualdo, abade|b|Senhor, ensinai-me a estar a sós convosco.
06-21|M|São Luís Gonzaga, religioso|b|Senhor, por São Luís Gonzaga, dai-me inocência e caridade com os doentes.
06-22|m|Santos João Fisher e Tomás More, mártires; São Paulino de Nola, bispo|v|Senhor, dai-me uma consciência reta e a coragem de segui-la com serenidade.
06-27|m|São Cirilo de Alexandria, bispo e doutor|b|Santa Mãe de Deus, conservai-me na fé verdadeira em vosso Filho.
06-28|M|Santo Irineu, bispo, mártir e doutor|v|Senhor, que eu viva plenamente para a vossa glória e trabalhe pela unidade.
06-30|m|Santos Protomártires da Igreja de Roma|v|Senhor, que o sangue dos primeiros mártires dê fruto também na minha vida.
07-03|F|São Tomé, apóstolo|v|Meu Senhor e meu Deus! Curai as minhas dúvidas e aumentai a minha fé.
07-04|m|Santa Isabel de Portugal|b|Santa Isabel, ensinai-me a ser instrumento de paz na minha família.
07-05|m|Santo Antônio Maria Zaccaria, presbítero|b|Senhor, dai-me fervor em lugar da tibieza.
07-06|m|Santa Maria Goretti, virgem e mártir|v|Senhor, por Santa Maria Goretti, dai-me pureza e força para perdoar.
07-08|m|Santos Agostinho Zhao Rong e companheiros, mártires|v|Senhor, sustentai a Igreja na China e todos os cristãos perseguidos.
07-09|M|Santa Paulina do Coração Agonizante de Jesus, virgem|b|Santa Paulina, ensinai-me a nunca desanimar, ainda que venham ventos contrários.
07-11|M|São Bento, abade|b|Senhor, por São Bento, ensinai-me a unir a oração e o trabalho.
07-13|m|Santo Henrique|b|Senhor, que eu use para o bem as responsabilidades que me confiais.
07-14|m|São Camilo de Lellis, presbítero|b|São Camilo, assisti os doentes, os moribundos e os profissionais da saúde.
07-15|M|São Boaventura, bispo e doutor|b|Senhor, que todo o meu saber termine em amor.
07-16|F|Nossa Senhora do Carmo|b|Senhora do Carmo, cobri-me com o vosso manto e conduzi-me a Cristo.
07-17|M|Bem-aventurados Inácio de Azevedo e companheiros, mártires|v|Senhor, por estes mártires a caminho do Brasil, dai-me ardor missionário.
07-20|m|Santo Apolinário, bispo e mártir|v|Senhor, guiai-me pelo caminho que os vossos mártires percorreram.
07-21|m|São Lourenço de Bríndisi, presbítero e doutor|b|Senhor, dai-me conselho nas decisões e fortaleza para cumpri-las.
07-22|F|Santa Maria Madalena|b|Senhor, chamai-me pelo nome, como a Madalena, e enviai-me a dizer: vi o Senhor.
07-23|m|Santa Brígida, religiosa|b|Senhor, ensinai-me a contemplar a vossa Paixão com amor.
07-24|m|São Charbel Makhluf, presbítero|b|São Charbel, alcançai-me o gosto do silêncio e da oração.
07-25|F|São Tiago, apóstolo|v|Senhor, que eu possa beber do vosso cálice e caminhar até Vós.
07-26|M|São Joaquim e Sant’Ana, pais de Nossa Senhora|b|São Joaquim e Sant’Ana, abençoai os meus avós, vivos e falecidos.
07-29|M|Santos Marta, Maria e Lázaro|b|Senhor, sede hóspede da minha casa: que eu sirva como Marta e escute como Maria.
07-30|m|São Pedro Crisólogo, bispo e doutor|b|Senhor, que eu una sempre oração, jejum e misericórdia.
07-31|M|Santo Inácio de Loyola, presbítero|b|Tomai, Senhor, e recebei a minha liberdade: dai-me o vosso amor e a vossa graça.
08-01|M|Santo Afonso Maria de Ligório, bispo e doutor|b|Senhor, por Santo Afonso, dai-me a perseverança na oração.
08-02|m|Santo Eusébio de Vercelli, bispo; São Pedro Julião Eymard, presbítero|b|Senhor, dai-me fome da Eucaristia e gosto pela adoração.
08-04|M|São João Maria Vianney, presbítero|b|Santo Cura d’Ars, rogai pelo meu pároco e por todos os sacerdotes.
08-05|m|Dedicação da Basílica de Santa Maria Maior|b|Santa Mãe de Deus, fazei do meu coração uma casa para o vosso Filho.
08-06|F|Transfiguração do Senhor|b|Senhor, como é bom estarmos aqui! Que eu escute o vosso Filho amado.
08-07|m|São Caetano, presbítero; Santos Sisto II e companheiros, mártires|b|São Caetano, alcançai-nos o pão, o trabalho e a confiança na Providência.
08-08|M|São Domingos, presbítero|b|Senhor, por São Domingos, que eu fale convosco ou de Vós.
08-09|m|Santa Teresa Benedita da Cruz (Edith Stein), virgem e mártir|v|Senhor, que eu procure a verdade até Vos encontrar na Cruz.
08-10|F|São Lourenço, diácono e mártir|v|São Lourenço, ensinai-me a ver nos pobres o tesouro da Igreja.
08-11|M|Santa Clara, virgem|b|Santa Clara, ensinai-me a não ter outro tesouro além de Cristo.
08-12|m|Santa Joana Francisca de Chantal, religiosa; Santos Ponciano e Hipólito, mártires|b|Senhor, que eu Vos procure em cada estado e momento da vida.
08-13|M|Santa Dulce dos Pobres, virgem|b|Santa Dulce, ensinai-me a sempre encontrar lugar para mais um.
08-14|M|São Maximiliano Maria Kolbe, presbítero e mártir|v|Senhor, dai-me um amor capaz de se colocar no lugar do outro.
08-16|m|Santo Estêvão da Hungria|b|Senhor, iluminai com o Evangelho os que governam.
08-19|m|São João Eudes, presbítero|b|Corações de Jesus e Maria, sede a minha morada.
08-20|M|São Bernardo, abade e doutor|b|Na dúvida e no perigo, ó Maria, que eu olhe para a estrela e Vos invoque.
08-21|M|São Pio X, papa|b|Senhor, restaurai tudo em Cristo, começando por mim.
08-22|M|Nossa Senhora, Rainha|b|Maria, Rainha e Mãe, reinai na minha casa e levai-me ao vosso Filho.
08-23|F|Santa Rosa de Lima, virgem|b|Santa Rosa, padroeira da América Latina, ensinai-me a amar a Cristo no sacrifício.
08-24|F|São Bartolomeu, apóstolo|v|Senhor, que me vedes antes que eu Vos veja, tornai o meu coração sem falsidade.
08-25|m|São Luís de França; São José de Calasanz, presbítero|b|Senhor, que eu exerça com justiça as tarefas que tenho hoje.
08-27|M|Santa Mônica|b|Santa Mônica, ensinai-me a rezar sem desistir por quem está longe de Deus.
08-28|M|Santo Agostinho, bispo e doutor|b|Senhor, fizestes-nos para Vós, e o nosso coração não descansa enquanto não repousa em Vós.
08-29|M|Martírio de São João Batista|v|Senhor, que Vós cresçais e eu diminua.
09-03|M|São Gregório Magno, papa e doutor|b|Senhor, que eu mande servindo e sirva com alegria.
09-05|m|Santa Teresa de Calcutá, virgem|b|Senhor, que eu faça hoje coisas pequenas com grande amor.
09-08|F|Natividade de Nossa Senhora|b|Maria, aurora da salvação, no vosso aniversário Vos ofereço o meu coração.
09-09|m|São Pedro Claver, presbítero|b|Senhor, fazei-me servo dos que o mundo despreza.
09-12|m|Santíssimo Nome de Maria|b|Maria, que o vosso nome esteja sempre nos meus lábios e no meu coração.
09-13|M|São João Crisóstomo, bispo e doutor|b|Glória a Deus por tudo! Ensinai-me, Senhor, a agradecer em todas as horas.
09-14|F|Exaltação da Santa Cruz|v|Nós Vos adoramos, ó Cristo, porque pela vossa santa Cruz remistes o mundo.
09-15|M|Nossa Senhora das Dores|b|Mãe das Dores, ficai comigo junto da cruz e consolai os que choram.
09-16|M|Santos Cornélio, papa, e Cipriano, bispo, mártires|v|Senhor, conservai a vossa Igreja na unidade.
09-17|m|São Roberto Belarmino, bispo e doutor; Santa Hildegarda de Bingen, virgem e doutora|b|Senhor, que eu admire a vossa obra e defenda a fé com bondade.
09-19|m|São Januário, bispo e mártir|v|Senhor, que o testemunho de São Januário aqueça a minha fé.
09-20|M|Santos André Kim Taegon, Paulo Chong Hasang e companheiros, mártires|v|Senhor, fortalecei os leigos que levam a fé onde não há sacerdotes.
09-21|F|São Mateus, apóstolo e evangelista|v|Senhor, dizei-me também: segue-me. E dai-me a graça de me levantar logo.
09-23|M|São Pio de Pietrelcina, presbítero|b|São Pio, ensinai-me a rezar, a esperar e a não me inquietar.
09-26|m|Santos Cosme e Damião, mártires|v|Santos Cosme e Damião, protegei os médicos, os doentes e as crianças.
09-27|M|São Vicente de Paulo, presbítero|b|São Vicente, dai-me mãos dispostas e um coração inventivo na caridade.
09-28|m|São Venceslau, mártir; Santos Lourenço Ruiz e companheiros, mártires|v|Senhor, que eu prefira os vossos bens aos da terra.
09-29|F|Santos Miguel, Gabriel e Rafael, arcanjos|b|Santos Arcanjos, defendei-me no combate, anunciai-me a vontade de Deus e curai-me.
09-30|M|São Jerônimo, presbítero e doutor|b|Senhor, que eu não ignore as Escrituras, para não Vos ignorar.
10-01|M|Santa Teresinha do Menino Jesus, virgem e doutora|b|Santa Teresinha, ensinai-me o pequeno caminho da confiança e do amor.
10-02|M|Santos Anjos da Guarda|b|Santo Anjo, companheiro fiel, guardai os meus passos e inspirai-me o bem.
10-03|M|Santos André de Soveral, Ambrósio Francisco Ferro e companheiros, mártires|v|Mártires do Rio Grande do Norte, alcançai-nos amor à Eucaristia até o fim.
10-04|M|São Francisco de Assis, religioso|b|Senhor, fazei-me instrumento da vossa paz.
10-05|m|São Benedito, religioso|b|São Benedito, ensinai-me a humildade que transforma o serviço em oração.
10-06|m|Santa Faustina Kowalska, virgem; São Bruno, presbítero|b|Jesus, eu confio em Vós!
10-07|M|Nossa Senhora do Rosário|b|Senhora do Rosário, que a cada conta eu aprenda a olhar para Jesus como Vós.
10-09|m|São João Henrique Newman, doutor; Santos Dionísio e companheiros, mártires; São João Leonardo, presbítero|b|Guiai-me, luz bondosa: não peço ver ao longe, basta-me um passo de cada vez.
10-11|m|São João XXIII, papa|b|Senhor, só por hoje, dai-me viver este dia com bondade e confiança.
10-14|m|São Calisto I, papa e mártir|v|Senhor, que eu acolha com misericórdia quem deseja voltar.
10-15|M|Santa Teresa de Jesus, virgem e doutora|b|Que nada me perturbe, Senhor: quem Vos tem, nada lhe falta. Só Deus basta.
10-16|m|Santa Edwiges, religiosa; Santa Margarida Maria Alacoque, virgem|b|Santa Edwiges, socorrei os endividados e ensinai-nos a repartir.
10-17|M|Santo Inácio de Antioquia, bispo e mártir|v|Senhor, que eu seja trigo vosso, transformado em pão para os outros.
10-18|F|São Lucas, evangelista|v|São Lucas, ensinai-me a contemplar a ternura de Jesus pelos pequenos.
10-19|m|São Pedro de Alcântara, presbítero; São Paulo da Cruz, presbítero; Santos João de Brébeuf e companheiros, mártires|b|Senhor, que a memória da vossa Paixão esteja sempre no meu coração.
10-22|m|São João Paulo II, papa|b|Senhor, que eu não tenha medo: que eu abra de par em par as portas a Cristo.
10-23|m|São João de Capistrano, presbítero|b|Senhor, sede a força dos que Vos servem no meio das lutas.
10-24|m|Santo Antônio Maria Claret, bispo|b|Senhor, que eu arda em caridade e espalhe esse fogo por onde passar.
10-25|M|Santo Antônio de Sant’Ana Galvão, presbítero|b|São Frei Galvão, amparai as gestantes, os aflitos e os doentes.
10-28|F|Santos Simão e Judas Tadeu, apóstolos|v|São Judas Tadeu, socorrei os que perderam a esperança e levai-os a Jesus.
11-03|m|São Martinho de Lima, religioso|b|São Martinho, ensinai-me a servir a todos sem distinção.
11-04|M|São Carlos Borromeu, bispo|b|Senhor, que eu seja por dentro aquilo que anuncio por fora.
11-09|F|Dedicação da Basílica do Latrão|b|Senhor, fazei de mim pedra viva do vosso templo.
11-10|M|São Leão Magno, papa e doutor|b|Senhor, que eu reconheça a dignidade de ser vosso filho.
11-11|M|São Martinho de Tours, bispo|b|São Martinho, ensinai-me a repartir o manto com quem tem frio.
11-12|M|São Josafá, bispo e mártir|v|Senhor, que todos sejam um, para que o mundo creia.
11-15|m|Santo Alberto Magno, bispo e doutor|b|Senhor, que a ciência me conduza à admiração por Vós.
11-16|m|Santa Gertrudes, virgem; Santa Margarida da Escócia|b|Senhor, fazei do meu coração uma morada agradável a Vós.
11-17|M|Santa Isabel da Hungria, religiosa|b|Santa Isabel, ensinai-me a servir Cristo nos pobres com alegria.
11-18|m|Dedicação das Basílicas de São Pedro e São Paulo|b|Santos Pedro e Paulo, sustentai a Igreja que ajudastes a edificar.
11-19|M|Santos Roque González, Afonso Rodríguez e João del Castillo, mártires|v|Senhor, por estes mártires missionários, protegei os povos indígenas.
11-21|M|Apresentação de Nossa Senhora|b|Maria, apresentai-me hoje a Deus com a vossa prontidão.
11-22|M|Santa Cecília, virgem e mártir|v|Senhor, que a minha vida cante para Vós.
11-23|m|São Clemente I, papa e mártir; São Columbano, abade|v|Senhor, dai-nos concórdia e paz na vossa Igreja.
11-24|M|Santos André Dung-Lac e companheiros, mártires|v|Senhor, que a vossa cruz seja a minha esperança nas provações.
11-25|m|Santa Catarina de Alexandria, virgem e mártir|v|Senhor, dai-me sabedoria para defender a fé e coragem para vivê-la.
11-30|F|Santo André, apóstolo|v|Santo André, ensinai-me a deixar as redes e a levar os meus irmãos a Jesus.
12-03|M|São Francisco Xavier, presbítero|b|Senhor, dai-me almas: que nada me sirva se eu perder o vosso amor.
12-04|m|São João Damasceno, presbítero e doutor|b|Senhor, que as santas imagens elevem o meu coração até Vós.
12-06|m|São Nicolau, bispo|b|São Nicolau, ensinai-me a dar em segredo e com alegria.
12-07|M|Santo Ambrósio, bispo e doutor|b|Senhor, que Cristo seja tudo para mim.
12-09|m|São João Diego|b|São João Diego, alcançai-me a simplicidade de quem crê e obedece.
12-10|m|Nossa Senhora de Loreto|b|Senhora de Loreto, fazei da minha casa uma casa de Nazaré.
12-11|m|São Dâmaso I, papa|b|Senhor, que eu ame e honre a memória dos vossos mártires.
12-12|F|Nossa Senhora de Guadalupe, padroeira da América Latina|b|Senhora de Guadalupe, lembrai-me de que estou sob a vossa proteção de Mãe.
12-13|M|Santa Luzia, virgem e mártir|v|Santa Luzia, guardai a luz dos meus olhos e a luz da minha fé.
12-14|M|São João da Cruz, presbítero e doutor|b|Senhor, no fim da vida serei julgado pelo amor: ensinai-me hoje a amar.
12-21|m|São Pedro Canísio, presbítero e doutor|b|Senhor, que eu saiba ensinar a fé com clareza e paciência.
12-23|m|São João Câncio, presbítero|b|Senhor, por São João Câncio, unide em mim o estudo e a caridade.
12-26|F|Santo Estêvão, primeiro mártir|v|Senhor Jesus, que eu saiba perdoar, como Estêvão, de olhos fixos no céu.
12-27|F|São João, apóstolo e evangelista|b|Senhor, que eu descanse sobre o vosso Coração e permaneça no vosso amor.
12-28|F|Santos Inocentes, mártires|v|Senhor, protegei todas as crianças, nascidas e por nascer.
12-29|m|São Tomás Becket, bispo e mártir|v|Senhor, que eu ponha a vossa honra acima de qualquer vantagem.
12-31|m|São Silvestre I, papa|b|Senhor, obrigado por este ano: recebei o que foi bom e perdoai o que faltou.
`;
export const SANTOS = Object.fromEntries(BRUTO.trim().split('\n').map(l => {
  const [d, grau, nome, cor, prece] = l.split('|');
  return [d, { grau, nome, cor: cor === 'v' ? 'vermelho' : 'branco', prece }];
}));
