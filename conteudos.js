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

const CONTEUDOS = [

  /* EXEMPLO de texto: substitua pelo conteúdo real ou apague este bloco. */
  {
    id: "janeiro-internet",
    mes: 1,
    categoria: "internet",
    titulo: "Exemplo: como checar se uma notícia de saúde é confiável",
    texto: [
      "Primeiro parágrafo do conteúdo.",
      "Segundo parágrafo do conteúdo."
    ],
    autor: "Nome do autor ou da instituição",
    linkFonte: "",
    imagem: "",
    imagemAlt: "",
    imagemFonte: ""
  }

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

];
