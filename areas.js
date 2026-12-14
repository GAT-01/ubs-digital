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

   "alimentacao-saudavel": {
      nome:"Alimentação Saudável",  icone:"🥗",
      descricao:"Hábitos alimentares para melhor qualidade de vida.",
      tematicas:[
         { chave:"alimentacao01",     nome:"tematica01" },
         { chave:"alimentacao02",     nome:"tematica02" },
         { chave:"alimentacao03",     nome:"tematica03" }
      ]
   },
   
  "atividade-fisica":  {
     nome:"Atividade Física",      icone:"🏃",
     descricao:"Movimente-se para viver melhor.",
     tematicas:[
         { chave:"fisica01",     nome:"tematica04" },
         { chave:"fisica02",     nome:"tematica05" },
         { chave:"fisica03",     nome:"tematica06" }
      ]
   },
   
  "autocuidado-higiene": {
     nome:"Autocuidado e Higiene", icone:"🧼",
     descricao:"Práticas simples que fazem diferença na saúde.",
     tematicas:[
         { chave:"autocuidado01",     nome:"tematica07" },
         { chave:"autocuidado02",     nome:"tematica08" },
         { chave:"autocuidado03",     nome:"tematica09" }
      ]
   },

  "educacao-em-saude": {
     nome:"Educação em Saúde", icone:"📚",
     descricao:"Conteúdos educativos para toda a comunidade.",
     tematicas:[
         { chave:"educacao01",     nome:"tematica10" },
         { chave:"educacao02",     nome:"tematica11" },
         { chave:"educacao03",     nome:"tematica12" },
    ]
  },

  "saude-digital": {
     nome:"Saúde Digital", icone:"💻",
     descricao:"Como encontrar e usar informações e serviços de saúde na internet com segurança.",
     tematicas:[
         { chave:"sdigital01",     nome:"tematica13" },
         { chave:"sdigital02",     nome:"tematica14" },
         { chave:"sdigital03",     nome:"tematica15" }
    ]
  }

};
