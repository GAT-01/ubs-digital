/* =====================================================================
   MESES TEMÁTICOS (CAMPANHAS)
   Cada mês temático abre uma página (campanha.html) com 5 botões:
   4 conteúdos de texto (com imagem) e 1 cartilha em PDF.

   - O texto entre aspas à esquerda (ex.: "janeiro-branco") é o CÓDIGO da
     campanha. É ele que vai no campo  area:  de cada conteúdo do
     conteudos.js. Não mude os códigos.
   - Os 4 botões de texto usam estas chaves no campo  categoria:
        tema01   tema02   tema03   tema04
     e a cartilha em PDF usa  categoria: "cartilhas"  com  tipo: "pdf".
   - Os nomes dos 4 botões são os de TEMAS_PADRAO, iguais para todos os meses.
     Se um mês precisar de nomes diferentes, acrescente "tematicas" dentro
     dele (veja o exemplo comentado abaixo de "janeiro-branco").
   ===================================================================== */

const TEMAS_PADRAO = [
  { chave:"tema01", nome:"O que é e qual é a importância da campanha?" },
  { chave:"tema02", nome:"Sinais de alerta" },
  { chave:"tema03", nome:"Práticas de cuidado" },
  { chave:"tema04", nome:"Como buscar ajuda?" }
];

const CAMPANHAS_INFO = {
   "janeiro-branco":    { nome:"Janeiro Branco",    icone:"🤍", mes:1,  descricao:"Quem cuida da mente, cuida da vida." },
  // Exemplo de nomes diferentes só para um mês (tire os // para usar):
  // "janeiro-branco":  { nome:"Janeiro Branco", icone:"🤍", mes:1, descricao:"...",
  //                      tematicas:[ { chave:"tema01", nome:"Nome 1" }, { chave:"tema02", nome:"Nome 2" },
  //                                  { chave:"tema03", nome:"Nome 3" }, { chave:"tema04", nome:"Nome 4" } ] },
   "fevereiro-laranja":    { nome:"Fevereiro Laranja",    icone:"🧡", mes:2,  descricao:"Conscientização sobre a leucemia e a doação de medula óssea." },
   "marco-lilas":          { nome:"Março Lilás",          icone:"💜", mes:3,  descricao:"Prevenção do câncer do colo do útero." },
   "abril-verde":          { nome:"Abril Verde",          icone:"💚", mes:4,  descricao:"Segurança e saúde no trabalho." },
   "maio-amarelo":         { nome:"Maio Amarelo",         icone:"💛", mes:5,  descricao:"Segurança no trânsito." },
   "junho-vermelho":       { nome:"Junho Vermelho",       icone:"❤️", mes:6,  descricao:"Doação de sangue." },
   "julho-amarelo":        { nome:"Julho Amarelo",        icone:"💛", mes:7,  descricao:"Prevenção e combate às hepatites virais." },
   "agosto-dourado":       { nome:"Agosto Dourado",       icone:"🤱", mes:8,  descricao:"Incentivo ao aleitamento materno." },
   "setembro-amarelo":     { nome:"Setembro Amarelo",     icone:"💛", mes:9,  descricao:"Valorização da vida e prevenção do suicídio." },
   "outubro-rosa":         { nome:"Outubro Rosa",         icone:"🎀", mes:10, descricao:"Prevenção do câncer de mama." },
   "novembro-azul":        { nome:"Novembro Azul",        icone:"💙", mes:11, descricao:"Saúde do homem." },
   "dezembro-vermelho":    { nome:"Dezembro Vermelho",    icone:"🎗️", mes:12, descricao:"Prevenção do HIV/aids e de outras ISTs." }
};

/* Devolve os 4 botões de texto de uma campanha (não precisa mexer). */
function temasDaCampanha(codigo){
  const c = CAMPANHAS_INFO[codigo];
  return (c && c.tematicas) || TEMAS_PADRAO;
}
