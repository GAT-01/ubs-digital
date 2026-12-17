/* =====================================================================
   CONTEÚDOS DO SITE — É AQUI QUE VOCÊS PUBLICAM TUDO.
   Cada bloco { ... } é um conteúdo. Ele aparece sozinho na página
   "Saúde Digital", no mês e na categoria indicados.

   COMO ADICIONAR: copie um bloco inteiro (de { até }, com a vírgula
   no final), cole logo abaixo e troque os textos.
   COMO REMOVER: apague o bloco inteiro.

   Campos comuns:
     id         nome único, sem espaço nem acento (ex.: "janeiro-internet")
     mes        número do mês: 1 a 12
     categoria  internet  |  sus  |  cartilhas  |  aplicativos
     titulo     título que aparece para o usuário

   Para TEXTO (internet, sus, aplicativos):
     texto        lista de parágrafos, cada um entre aspas e separado por vírgula
     autor        quem escreveu (pessoa, grupo ou instituição)
     linkFonte    endereço da fonte original (pode deixar "")
     imagem       caminho da imagem, ex.: "imagens/janeiro-golpes.jpg" (ou "" se não tiver)
     imagemAlt    descrição curta da imagem, para quem usa leitor de tela
     imagemFonte  quem criou a imagem / de onde veio

   Para CARTILHA em PDF (categoria "cartilhas"):
     tipo     "pdf"
     arquivo  caminho do PDF, ex.: "conteudos/janeiro-golpes.pdf"
     autor    "gat-01" (ou o nome do grupo)

   Não use aspas duplas (") dentro dos textos; use aspas simples (').
   ===================================================================== */

  // EXEMPLO de cartilha em PDF. Para ativar: envie o PDF ao repositório,
  // apague os "//" do início de cada linha abaixo e ponha uma vírgula
  // depois do "}" do bloco anterior.
  //
  // {
  //   id: "janeiro-cartilha",
  //   mes: 1,
  //   categoria: "cartilhas",
  //   tipo: "pdf",
  //   titulo: "Título da cartilha",
  //   arquivo: "conteudos/janeiro-cartilha.pdf",
  //   autor: "gat-01"
  // }

const CONTEUDOS = [
   //* MESES TEMÁTICOS *//
 //* JANEIRO BRANCO: TEMÁTICA 01 *//
//* JANEIRO BRANCO: CONTEÚDO - EXEMPLO de texto: substitua pelo conteúdo real ou apague este bloco. *//
   {
      id: "janeiro-branco-01",
      area: "janeiro-branco",
      categoria: "tema01",
      titulo: "O que é e qual é a importância da campanha?",
      texto: [
      "Só publique um bloco qundo o conteúdo estiver pronto e revisado.",
      "Não deixe os textos de exemplo no ar.",
      "Enquanro não houver conteúdo, o botão fica cinza, e isso é o esperado.",
      "Ao fazer qualquer publicação informe os dados requisitados.",
   ],

      autor: "NOME DO AUTOR. FONTE: IDENTIFICAÇÃO DOS SITES OU AUTORES",
      linkFont: "",
      imagem: "",
      imagemAlt: "",
      imagemFonte: ""
   },

   //* MESES TEMÁTICOS *//
 //* JANEIRO BRANCO: TEMÁTICA 02 *//
//* JANEIRO BRANCO: CONTEÚDO - EXEMPLO de texto: substitua pelo conteúdo real ou apague este bloco. *//
   
    {
      id: "janeiro-branco-02",
      area: "janeiro-branco",
      categoria: "tema02",
      titulo: "Sinais de Alerta",
      texto: [
      "Só publique um bloco qundo o conteúdo estiver pronto e revisado.",
      "Não deixe os textos de exemplo no ar.",
      "Enquanro não houver conteúdo, o botão fica cinza, e isso é o esperado.",
      "Ao fazer qualquer publicação informe os dados requisitados.",
   ],

      autor: "NOME DO AUTOR. FONTE: IDENTIFICAÇÃO DOS SITES OU AUTORES",
      linkFont: "",
      imagem: "",
      imagemAlt: "",
      imagemFonte: ""
   },

   //* MESES TEMÁTICOS *//
 //* JANEIRO BRANCO: TEMÁTICA 03 *//
//* JANEIRO BRANCO: CONTEÚDO - EXEMPLO de texto: substitua pelo conteúdo real ou apague este bloco. *//
   
   {
      id: "janeiro-branco-03",
      area: "janeiro-branco",
      categoria: "tema03",
      titulo: "Práticas de Cuidado",
      texto: [
      "Só publique um bloco qundo o conteúdo estiver pronto e revisado.",
      "Não deixe os textos de exemplo no ar.",
      "Enquanro não houver conteúdo, o botão fica cinza, e isso é o esperado.",
      "Ao fazer qualquer publicação informe os dados requisitados.",
   ],

      autor: "NOME DO AUTOR. FONTE: IDENTIFICAÇÃO DOS SITES OU AUTORES",
      linkFont: "",
      imagem: "",
      imagemAlt: "",
      imagemFonte: ""
   },

   //* MESES TEMÁTICOS *//
 //* JANEIRO BRANCO: TEMÁTICA 04 *//
//* JANEIRO BRANCO: CONTEÚDO - EXEMPLO de texto: substitua pelo conteúdo real ou apague este bloco. *//
   
   {
      id: "janeiro-branco-04",
      area: "janeiro-branco",
      categoria: "tema04",
      titulo: "Como buscar ajuda?",
      texto: [
      "Só publique um bloco qundo o conteúdo estiver pronto e revisado.",
      "Não deixe os textos de exemplo no ar.",
      "Enquanro não houver conteúdo, o botão fica cinza, e isso é o esperado.",
      "Ao fazer qualquer publicação informe os dados requisitados.",
   ],
   
      autor: "NOME DO AUTOR. FONTE: IDENTIFICAÇÃO DOS SITES OU AUTORES",
      linkFont: "",
      imagem: "",
      imagemAlt: "",
      imagemFonte: ""
   },

  //* MESES TEMÁTICOS *//
 //* JANEIRO BRANCO: MATERIAL INFORMATIVO EM FORMATO PDF *//
//* JANEIRO BRANCO: CONTEÚDO - EXEMPLO de texto: substitua pelo conteúdo real ou apague este bloco. *//
   
   {
      id: "janeiro-branco-cartilha",
      area: "janeiro-branco",
      categoria: "cartilhas",
      tipo: "pdf",
      titulo: "titulo da cartilha",
      arquivo: "conteudos/janeiro-branco-cartilha.pdf",
      autor: "PET-Saúde Digital - GAT-01"
   },

  //* EDUCAÇÃO EM SAÚDE *//
 //* CONTEÚDO EDUCATIVO - EXEMPLO de texto: substitua pelo conteúdo real ou apague este bloco. *//
//* BLOCO ALIMENTAÇÃO SAUDÁVEL - MÊS: JANEIRO *//
  {
     id: "janeiro-alimentacao01",
     area: "alimentacao-saudavel",
     mes: 1,
     categoria: "alimentacao01",
     titulo: "Tematica01",
     texto: [
    "Para encontrar informações confiáveis em saúde e evitar crenças falsas",
    "é essencial seguir um processo de verificação rigoroso. Aqui estão algumas dicas práticas:",
      "• Verifique a fonte: As informações de fontes reconhecidas, como instituições de saúde e profissionais qualificados, são mais confiáveis.",
      "• Considere a data: Informações desatualizadas podem estar incorretas ou incompletas.",
      "• Citação de estudos: A notícia deve citar estudos científicos confiáveis e referências claras.",
      "• Tom de notícia: Notícias com tom sensacionalista ou alarmista costumam distorcer fatos.",
      "• Vieses e conflitos de interesse: Identifique possíveis vieses ou conflitos de interesse, como anúncios disfarçados de notícia.",
    "Além disso, consulte fontes oficiais, como o Ministério da Saúde, a Organização Mundial da Saúde (OMS) e instituições acadêmicas e use buscadores de forma estratégica, buscando o mesmo tema em diferentes veículos confiáveis."
    ],
    autor: "Bruno Ribeiro - Rede de Computadores - IESPES",
    linkFonte: "ceatox.com.br",
    imagem: "",
    imagemAlt: "",
    imagemFonte: ""
  },

{
   id: "janeiro-alimentacao02",
   area: "alimentacao-saudavel",
   mes: 1,
   categoria: "alimentacao02",
   titulo: "Tematica02",
   texto: [
      "Só publique um bloco qundo o conteúdo estiver pronto e revisado.",
      "Não deixe os textos de exemplo no ar.",
      "Enquanro não houver conteúdo, o botão fica cinza, e isso é o esperado.",
      "Ao fazer qualquer publicação informe os dados requisitados.",
   ],
      
   autor: "NOME DO AUTOR",
   fontes: "NOME DO SITE PESQUISADO OU NOME DO AUTOR DA PUBLICAÇÃO PESQUISADA",
   linkFonte: "CONTEUDO.COM.BR",
   imagem: "",
   imagemAlt: "",
   imagemFonte: ""
},

{
   id: "janeiro-alimentacao03",
   area: "alimentacao-saudavel",
   mes: 1,
   categoria: "alimentacao03",
   titulo: "Tematica03",
   texto: [
      "Só publique um bloco qundo o conteúdo estiver pronto e revisado.",
      "Não deixe os textos de exemplo no ar.",
      "Enquanro não houver conteúdo, o botão fica cinza, e isso é o esperado.",
      "Ao fazer qualquer publicação informe os dados requisitados.",
   ],

   autor: "NOME DO AUTOR",
   fontes: "NOME DO SITE PESQUISADO OU NOME DO AUTOR DA PUBLICAÇÃO PESQUISADA",
   linkFonte: "CONTEUDO.COM.BR",
   imagem: "",
   imagemAlt: "",
   imagemFonte: ""
},

{
   id: "janeiro-alimentacao-cartilha01",
   area: "alimentacao-saudavel",
   mes: 1,
   categoria: "cartilhas",
   titulo: "TESTE01 PARA VERIFICAR A PUBLICAÇÃO DE CONTEÚDO",
   tipo: "pdf",
   arquivo: "conteudos/janeiro-cartilha-saude-digital.pdf",
   autor: "PET-SAÚDE DIGITAL: GAT-01"
},
   
  //* EDUCAÇÃO EM SAÚDE *//
 //* CONTEÚDO EDUCATIVO - EXEMPLO de texto: substitua pelo conteúdo real ou apague este bloco. *//
//* BLOCO ATIVIDADE FÍSICA - MÊS: JANEIRO*//
   
{
     id: "janeiro-fisica01",
     area: "atividade-fisica",
     mes: 1,
     categoria: "fisica01",
     titulo: "Tematica04",
     texto: [
         "Só publique um bloco qundo o conteúdo estiver pronto e revisado.",
         "Não deixe os textos de exemplo no ar.",
         "Enquanro não houver conteúdo, o botão fica cinza, e isso é o esperado.",
         "Ao fazer qualquer publicação informe os dados requisitados.",
     ],
   
    autor: "Bruno Ribeiro - Rede de Computadores - IESPES",
    linkFonte: "ceatox.com.br",
    imagem: "",
    imagemAlt: "",
    imagemFonte: ""
  },

{
   id: "janeiro-fisica02",
   area: "atividade-fisica",
   mes: 1,
   categoria: "fisica02",
   titulo: "Tematica05",
   texto: [
      "Só publique um bloco qundo o conteúdo estiver pronto e revisado.",
      "Não deixe os textos de exemplo no ar.",
      "Enquanro não houver conteúdo, o botão fica cinza, e isso é o esperado.",
      "Ao fazer qualquer publicação informe os dados requisitados.",
   ],
      
   autor: "NOME DO AUTOR",
   fontes: "NOME DO SITE PESQUISADO OU NOME DO AUTOR DA PUBLICAÇÃO PESQUISADA",
   linkFonte: "CONTEUDO.COM.BR",
   imagem: "",
   imagemAlt: "",
   imagemFonte: ""
},

{
   id: "janeiro-fisica03",
   area: "atividade-fisica",
   mes: 1,
   categoria: "fisica03",
   titulo: "Tematica06",
   texto: [
      "Só publique um bloco qundo o conteúdo estiver pronto e revisado.",
      "Não deixe os textos de exemplo no ar.",
      "Enquanro não houver conteúdo, o botão fica cinza, e isso é o esperado.",
      "Ao fazer qualquer publicação informe os dados requisitados.",
   ],

   autor: "NOME DO AUTOR",
   fontes: "NOME DO SITE PESQUISADO OU NOME DO AUTOR DA PUBLICAÇÃO PESQUISADA",
   linkFonte: "CONTEUDO.COM.BR",
   imagem: "",
   imagemAlt: "",
   imagemFonte: ""
},

{
   id: "janeiro-fisica-cartilha01",
   area: "atividade-fisica",
   mes: 1,
   categoria: "cartilhas",
   titulo: "TESTE02 PARA VERIFICAR A PUBLICAÇÃO DE CONTEÚDO",
   tipo: "pdf",
   arquivo: "conteudos/janeiro-cartilha-saude-digital.pdf",
   autor: "PET-SAÚDE DIGITAL: GAT-01"
},

  //* EDUCAÇÃO EM SAÚDE *//
 //* CONTEÚDO EDUCATIVO - EXEMPLO de texto: substitua pelo conteúdo real ou apague este bloco. *//
//* BLOCO AUTOCUIDADO E HIGIENE - MÊS: JANEIRO *//

{
     id: "janeiro-autocuidado01",
     area: "autocuidado-higiene",
     mes: 1,
     categoria: "autocuidado01",
     titulo: "Tematica07",
     texto: [
         "Só publique um bloco qundo o conteúdo estiver pronto e revisado.",
         "Não deixe os textos de exemplo no ar.",
         "Enquanro não houver conteúdo, o botão fica cinza, e isso é o esperado.",
         "Ao fazer qualquer publicação informe os dados requisitados.",
     ],
   
    autor: "Bruno Ribeiro - Rede de Computadores - IESPES",
    linkFonte: "ceatox.com.br",
    imagem: "",
    imagemAlt: "",
    imagemFonte: ""
  },

{
   id: "janeiro-autocuidado02",
   area: "autocuidado-higiene",
   mes: 1,
   categoria: "autocuidado02",
   titulo: "Tematica08",
   texto: [
      "Só publique um bloco qundo o conteúdo estiver pronto e revisado.",
      "Não deixe os textos de exemplo no ar.",
      "Enquanro não houver conteúdo, o botão fica cinza, e isso é o esperado.",
      "Ao fazer qualquer publicação informe os dados requisitados.",
   ],
      
   autor: "NOME DO AUTOR",
   fontes: "NOME DO SITE PESQUISADO OU NOME DO AUTOR DA PUBLICAÇÃO PESQUISADA",
   linkFonte: "CONTEUDO.COM.BR",
   imagem: "",
   imagemAlt: "",
   imagemFonte: ""
},

{
   id: "janeiro-autocuidado03",
   area: "autocuidado-higiene",
   mes: 1,
   categoria: "autocuidado03",
   titulo: "Tematica09",
   texto: [
      "Só publique um bloco qundo o conteúdo estiver pronto e revisado.",
      "Não deixe os textos de exemplo no ar.",
      "Enquanro não houver conteúdo, o botão fica cinza, e isso é o esperado.",
      "Ao fazer qualquer publicação informe os dados requisitados.",
   ],

   autor: "NOME DO AUTOR",
   fontes: "NOME DO SITE PESQUISADO OU NOME DO AUTOR DA PUBLICAÇÃO PESQUISADA",
   linkFonte: "CONTEUDO.COM.BR",
   imagem: "",
   imagemAlt: "",
   imagemFonte: ""
},

{
   id: "janeiro-autocuidado-cartilha01",
   area: "autocuidado-higiene",
   mes: 1,
   categoria: "cartilhas",
   titulo: "TESTE03 PARA VERIFICAR A PUBLICAÇÃO DE CONTEÚDO",
   tipo: "pdf",
   arquivo: "conteudos/janeiro-cartilha-saude-digital.pdf",
   autor: "PET-SAÚDE DIGITAL: GAT-01"
},

  //* EDUCAÇÃO EM SAÚDE *//
 //* CONTEÚDO EDUCATIVO - EXEMPLO de texto: substitua pelo conteúdo real ou apague este bloco. *//
//* BLOCO EDUCAÇÃO EM SAÚDE - MÊS: JANEIRO *//
   
{
     id: "janeiro-educacao01",
     area: "educacao-em-saude",
     mes: 1,
     categoria: "educacao01",
     titulo: "Tematica10",
     texto: [
         "Só publique um bloco qundo o conteúdo estiver pronto e revisado.",
         "Não deixe os textos de exemplo no ar.",
         "Enquanro não houver conteúdo, o botão fica cinza, e isso é o esperado.",
         "Ao fazer qualquer publicação informe os dados requisitados.",
     ],
   
    autor: "Bruno Ribeiro - Rede de Computadores - IESPES",
    linkFonte: "ceatox.com.br",
    imagem: "",
    imagemAlt: "",
    imagemFonte: ""
  },

{
   id: "janeiro-educacao02",
   area: "educacao-em-saude",
   mes: 1,
   categoria: "educacao02",
   titulo: "Tematica11",
   texto: [
      "Só publique um bloco qundo o conteúdo estiver pronto e revisado.",
      "Não deixe os textos de exemplo no ar.",
      "Enquanro não houver conteúdo, o botão fica cinza, e isso é o esperado.",
      "Ao fazer qualquer publicação informe os dados requisitados.",
   ],
      
   autor: "NOME DO AUTOR",
   fontes: "NOME DO SITE PESQUISADO OU NOME DO AUTOR DA PUBLICAÇÃO PESQUISADA",
   linkFonte: "CONTEUDO.COM.BR",
   imagem: "",
   imagemAlt: "",
   imagemFonte: ""
},

{
   id: "janeiro-educacao03",
   area: "educacao-em-saude",
   mes: 1,
   categoria: "educacao03",
   titulo: "Tematica12",
   texto: [
      "Só publique um bloco qundo o conteúdo estiver pronto e revisado.",
      "Não deixe os textos de exemplo no ar.",
      "Enquanro não houver conteúdo, o botão fica cinza, e isso é o esperado.",
      "Ao fazer qualquer publicação informe os dados requisitados.",
   ],

   autor: "NOME DO AUTOR",
   fontes: "NOME DO SITE PESQUISADO OU NOME DO AUTOR DA PUBLICAÇÃO PESQUISADA",
   linkFonte: "CONTEUDO.COM.BR",
   imagem: "",
   imagemAlt: "",
   imagemFonte: ""
},

{
   id: "janeiro-educacao-cartilha01",
   area: "educacao-em-saude",
   mes: 1,
   categoria: "cartilhas",
   titulo: "TESTE04 PARA VERIFICAR A PUBLICAÇÃO DE CONTEÚDO",
   tipo: "pdf",
   arquivo: "conteudos/janeiro-cartilha-saude-digital.pdf",
   autor: "PET-SAÚDE DIGITAL: GAT-01"
},

  //* EDUCAÇÃO EM SAÚDE *//
 //* CONTEÚDO EDUCATIVO - EXEMPLO de texto: substitua pelo conteúdo real ou apague este bloco. *//
//* BLOCO SAÚDE DIGITAL - MÊS: JANEIRO *//

{
     id: "janeiro-sdigital01",
     area: "saude-digital",
     mes: 1,
     categoria: "sdigital01",
     titulo: "Tematica13",
     texto: [
         "Só publique um bloco qundo o conteúdo estiver pronto e revisado.",
         "Não deixe os textos de exemplo no ar.",
         "Enquanro não houver conteúdo, o botão fica cinza, e isso é o esperado.",
         "Ao fazer qualquer publicação informe os dados requisitados.",
     ],
   
    autor: "Bruno Ribeiro - Rede de Computadores - IESPES",
    linkFonte: "ceatox.com.br",
    imagem: "",
    imagemAlt: "",
    imagemFonte: ""
  },

{
   id: "janeiro-sdigital02",
   area: "saude-digital",
   mes: 1,
   categoria: "sdigital02",
   titulo: "Tematica14",
   texto: [
      "Só publique um bloco qundo o conteúdo estiver pronto e revisado.",
      "Não deixe os textos de exemplo no ar.",
      "Enquanro não houver conteúdo, o botão fica cinza, e isso é o esperado.",
      "Ao fazer qualquer publicação informe os dados requisitados.",
   ],
      
   autor: "NOME DO AUTOR",
   fontes: "NOME DO SITE PESQUISADO OU NOME DO AUTOR DA PUBLICAÇÃO PESQUISADA",
   linkFonte: "CONTEUDO.COM.BR",
   imagem: "",
   imagemAlt: "",
   imagemFonte: ""
},

{
   id: "janeiro-sdigital03",
   area: "saude-digital",
   mes: 1,
   categoria: "sdigital03",
   titulo: "Tematica15",
   texto: [
      "Só publique um bloco qundo o conteúdo estiver pronto e revisado.",
      "Não deixe os textos de exemplo no ar.",
      "Enquanro não houver conteúdo, o botão fica cinza, e isso é o esperado.",
      "Ao fazer qualquer publicação informe os dados requisitados.",
   ],

   autor: "NOME DO AUTOR",
   fontes: "NOME DO SITE PESQUISADO OU NOME DO AUTOR DA PUBLICAÇÃO PESQUISADA",
   linkFonte: "CONTEUDO.COM.BR",
   imagem: "",
   imagemAlt: "",
   imagemFonte: ""
},

{
   id: "janeiro-sdigital-cartilha01",
   area: "saude-digital",
   mes: 1,
   categoria: "cartilhas",
   titulo: "TESTE05 PARA VERIFICAR A PUBLICAÇÃO DE CONTEÚDO",
   tipo: "pdf",
   arquivo: "conteudos/janeiro-cartilha-saude-digital.pdf",
   autor: "PET-SAÚDE DIGITAL: GAT-01"
},

  //* SOBRE O PROJETO *//
 //* CONTEÚDO DE APRESENTAÇÃO - EXEMPLO de texto: substitua pelo conteúdo real ou apague este bloco. *//

{
   imagem: "",
   imagemAlt: "",
   id: "sobre-pet-saude-digital",
   area: "sobre",
   categoria: "sobre",
   titulo: "Projeto PET-Saúde Digital",
   texto: [
      "O que é o o pojeto: Texto provisório. O conteúdo ofocial deverá ser preenchido neste espaço!",
      "Onde atua: Texto provisório. O conteúdo ofocial deverá ser preenchido neste espaço!",
      "Público-Alvo: Texto provisório. O conteúdo ofocial deverá ser preenchido neste espaço!",
      "Objetivo: Texto provisório. O conteúdo ofocial deverá ser preenchido neste espaço!",
   ],
},

{
   imagem: "",
   imagemAlt: "",
   id: "sobre-ubs-digital",
   area: "sobre",
   categoria: "sobre",
   titulo: "Projeto UBS DIGITAL",
   texto: [
      "O que é o o pojeto: Texto provisório. O conteúdo ofocial deverá ser preenchido neste espaço!",
      "Onde atua: Texto provisório. O conteúdo ofocial deverá ser preenchido neste espaço!",
      "Público-Alvo: Texto provisório. O conteúdo ofocial deverá ser preenchido neste espaço!",
      "Objetivo: Texto provisório. O conteúdo ofocial deverá ser preenchido neste espaço!",
   ],
},

{
   id: "sobre-integrantes-gat01",
   area: "sobre",
   categoria: "sobre",
   titulo: "Integrantes do GAT-01",
   texto: [
      "Coordenadora Geral: Texto provisório. O conteúdo ofocial deverá ser preenchido neste espaço!",
      "Coordenadora GAT-01: Texto provisório. O conteúdo ofocial deverá ser preenchido neste espaço!",
      "Tutor: Texto provisório. O conteúdo ofocial deverá ser preenchido neste espaço!",
      "Preceptores: Texto provisório. O conteúdo ofocial deverá ser preenchido neste espaço!",
      "Orientadora: Texto provisório. O conteúdo ofocial deverá ser preenchido neste espaço!",
      "Monitores: Texto provisório. O conteúdo ofocial deverá ser preenchido neste espaço!",
      "Instituições Parceiras: Texto provisório. O conteúdo ofocial deverá ser preenchido neste espaço!",
   ],
      
   imagem: "",
   imagemAlt: ""
}

];

   
   
