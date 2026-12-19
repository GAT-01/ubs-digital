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
         { chave:"alimentacao-01",     nome:"tematica-01" },
         { chave:"alimentacao-02",     nome:"tematica-02" },
         { chave:"alimentacao-03",     nome:"tematica-03" }
      ]
   },
   
  "atividade-fisica":  {
     nome:"Atividade Física",      icone:"🏃",
     descricao:"Movimente-se para viver melhor.",
     tematicas:[
         { chave:"fisica-01",     nome:"tematica-04" },
         { chave:"fisica-02",     nome:"tematica-05" },
         { chave:"fisica-03",     nome:"tematica-06" }
      ]
   },
   
  "autocuidado-higiene": {
     nome:"Autocuidado e Higiene", icone:"🧼",
     descricao:"Práticas simples que fazem diferença na saúde.",
     tematicas:[
         { chave:"autocuidado-01",     nome:"tematica-07" },
         { chave:"autocuidado-02",     nome:"tematica-08" },
         { chave:"autocuidado-03",     nome:"tematica-09" }
      ]
   },

  "educacao-em-saude": {
     nome:"Educação em Saúde", icone:"📚",
     descricao:"Conteúdos educativos para toda a comunidade.",
     tematicas:[
         { chave:"educacao-01",     nome:"tematica-10" },
         { chave:"educacao-02",     nome:"tematica-11" },
         { chave:"educacao-03",     nome:"tematica-12" },
    ]
  },

  "saude-digital": {
     nome:"Saúde Digital", icone:"💻",
     descricao:"Como encontrar e usar informações e serviços de saúde na internet com segurança.",
     tematicas:[
         { chave:"sdigital-01",     nome:"tematica-13" },
         { chave:"sdigital-02",     nome:"tematica-14" },
         { chave:"sdigital-03",     nome:"tematica-15" }
    ]
  }

};
