campanhas.js

/* =====================================================================
   MESES TEMÁTICOS (CAMPANHAS)
   Cada mês temático abre uma página (campanha.html) com 5 botões:
   4 conteúdos de texto (com imagem) e 1 cartilha em PDF.
   Os mesmos dados alimentam o QUADRO DO MÊS na abertura do site.

   - O texto entre aspas à esquerda (ex.: "janeiro-branco") é o CÓDIGO da
     campanha. É ele que vai no campo  area:  de cada conteúdo do
     conteudos.js. Não mude os códigos.
   - Campos de cada mês:
        nome       nome do mês com a cor (ex.: Janeiro Branco)
        icone      coração (ou símbolo) da cor do mês
        mes        número do mês (1 a 12): o quadro troca sozinho a cada mês
        descricao  frase curta que aparece no topo da página do mês
        campanha   linha de destaque no quadro da página inicial
        frases     lista de frases de conscientização do quadro (uma por linha)
   - Os 4 botões de texto usam estas chaves no campo  categoria:
        tema01   tema02   tema03   tema04
     e a cartilha em PDF usa  categoria: "cartilhas"  com  tipo: "pdf".
   - Os nomes dos 4 botões são os de TEMAS_PADRAO, iguais para todos os meses.
   - Não use aspas duplas (") dentro dos textos; use aspas simples (').
   ===================================================================== */

const TEMAS_PADRAO = [
  { chave:"tema01", nome:"O que é e qual é a importância da campanha?" },
  { chave:"tema02", nome:"Sinais de alerta" },
  { chave:"tema03", nome:"Práticas de cuidado" },
  { chave:"tema04", nome:"Como buscar ajuda?" }
];

const CAMPANHAS_INFO = {
  "janeiro-branco": {
    nome:"Janeiro Branco", icone:"🤍", mes:1,
    descricao:"Quem cuida da mente, cuida da vida.",
    campanha:"Mês de conscientização sobre Saúde Mental e Emocional",
    frases:["Quem cuida da mente, cuida da vida!", "Saúde mental não é tarefa para uma pessoa só!"]
  },
  "fevereiro-laranja": {
    nome:"Fevereiro Laranja", icone:"🧡", mes:2,
    descricao:"Conscientização sobre a leucemia e a doação de medula óssea.",
    campanha:"Mês de conscientização sobre a Leucemia e a doação de medula óssea",
    frases:["Informação salva vidas!", "Quanto mais cedo o diagnóstico, maiores as chances de cura."]
  },
  "marco-lilas": {
    nome:"Março Lilás", icone:"💜", mes:3,
    descricao:"Prevenção do câncer do colo do útero.",
    campanha:"Mês de conscientização sobre a Prevenção do Câncer do Colo do Útero",
    frases:["Prevenir é um ato de cuidado com você!", "Procure a UBS e faça o exame preventivo."]
  },
  "abril-verde": {
    nome:"Abril Verde", icone:"💚", mes:4,
    descricao:"Segurança e saúde no trabalho.",
    campanha:"Mês de conscientização sobre Segurança e Saúde no Trabalho",
    frases:["Trabalho seguro é trabalho com saúde!", "Prevenir acidentes é responsabilidade de todos."]
  },
  "maio-amarelo": {
    nome:"Maio Amarelo", icone:"💛", mes:5,
    descricao:"Segurança no trânsito.",
    campanha:"Mês de conscientização sobre a Segurança no Trânsito",
    frases:["No trânsito, a vida vem sempre em primeiro lugar!", "Sua atitude pode salvar vidas."]
  },
  "junho-vermelho": {
    nome:"Junho Vermelho", icone:"❤️", mes:6,
    descricao:"Doação de sangue.",
    campanha:"Mês de conscientização sobre a Doação de Sangue",
    frases:["Doe sangue, doe vida!", "Um gesto simples pode ajudar a salvar várias pessoas."]
  },
  "julho-amarelo": {
    nome:"Julho Amarelo", icone:"💛", mes:7,
    descricao:"Prevenção e combate às hepatites virais.",
    campanha:"Mês de conscientização sobre as Hepatites Virais",
    frases:["Teste, trate e previna!", "Procure a UBS e saiba como fazer o teste."]
  },
  "agosto-dourado": {
    nome:"Agosto Dourado", icone:"💛", mes:8,
    descricao:"Incentivo ao aleitamento materno.",
    campanha:"Mês de conscientização sobre o Aleitamento Materno",
    frases:["Amamentar é um ato de amor e de saúde!", "O leite materno protege e nutre o bebê."]
  },
  "setembro-amarelo": {
    nome:"Setembro Amarelo", icone:"💛", mes:9,
    descricao:"Valorização da vida e prevenção do suicídio.",
    campanha:"Mês de conscientização sobre a Prevenção do Suicídio",
    frases:["Falar é a melhor solução!", "Você não está sozinho: ligue 188 (CVV) ou procure a UBS."]
  },
  "outubro-rosa": {
    nome:"Outubro Rosa", icone:"💗", mes:10,
    descricao:"Prevenção do câncer de mama.",
    campanha:"Mês de conscientização sobre a Prevenção do Câncer de Mama",
    frases:["Detectar cedo aumenta as chances de cura!", "Converse com a equipe da UBS sobre os exames."]
  },
  "novembro-azul": {
    nome:"Novembro Azul", icone:"💙", mes:11,
    descricao:"Saúde do homem.",
    campanha:"Mês de conscientização sobre a Saúde do Homem",
    frases:["Homem que se cuida vive mais e melhor!", "Procure a UBS e converse sobre a sua saúde."]
  },
  "dezembro-vermelho": {
    nome:"Dezembro Vermelho", icone:"❤️", mes:12,
    descricao:"Prevenção do HIV/aids e de outras ISTs.",
    campanha:"Mês de conscientização sobre a Prevenção do HIV/aids e de outras ISTs",
    frases:["Informação, prevenção e teste protegem a vida!", "Respeito e cuidado combatem o preconceito."]
  }
};

/* Devolve os 4 botões de texto de uma campanha (não precisa mexer). */
function temasDaCampanha(codigo){
  const c = CAMPANHAS_INFO[codigo];
  return (c && c.tematicas) || TEMAS_PADRAO;
}

