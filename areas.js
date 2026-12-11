areas.js

/* =====================================================================
   ÁREAS DE INFORMAÇÃO EM SAÚDE
   Cada área abre uma página com 12 botões de mês (area.html).

   - O texto entre aspas à esquerda (ex.: "saude-digital") é o CÓDIGO da área.
     É ele que vai no campo  area:  de cada conteúdo do conteudos.js.
     Não mude os códigos.
   - "tematicas" são os botões fixos que aparecem em TODOS os meses daquela
     área (a Cartilha Educativa é sempre o último botão, não precisa listar).
       chave    código da temática (vai no campo  categoria:  do conteúdo)
       nome     nome que aparece no botão
       detalhe  frase curta opcional que aparece quando ainda não há conteúdo
   - Áreas sem "tematicas" mostram 3 botões "Temática a definir".
   ===================================================================== */

const AREAS_INFO = {
  "saude-digital": {
    nome:"Saúde Digital", icone:"💻",
    descricao:"Como encontrar e usar informações e serviços de saúde na internet com segurança.",
    tematicas:[
      { chave:"internet",    nome:"Cuidados com a internet" },
      { chave:"sus",         nome:"Serviços digitais do SUS" },
      { chave:"aplicativos", nome:"Dicas e cuidados com aplicativos de saúde" }
    ]
  },
  "educacao-em-saude": {
    nome:"Educação em Saúde", icone:"📚",
    descricao:"Conteúdos educativos para toda a comunidade.",
    tematicas:[
      { chave:"mitos-verdades",     nome:"Mitos e Verdades em Saúde" },
      { chave:"primeiros-socorros", nome:"Primeiros Socorros e Sinais de Alerta" },
      { chave:"conheca-ubs-sus",    nome:"Conheça a UBS e o SUS", detalhe:"A função dos profissionais e os serviços oferecidos" }
    ]
  },
  "higiene-autocuidado": { nome:"Higiene e Autocuidado", icone:"🧼", descricao:"Práticas simples que fazem diferença na saúde." },
  "atividade-fisica":    { nome:"Atividade Física",      icone:"🏃", descricao:"Movimente-se para viver melhor." },
  "alimentacao-saudavel":{ nome:"Alimentação Saudável",  icone:"🥗", descricao:"Hábitos alimentares para melhor qualidade de vida." }
};
