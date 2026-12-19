/* =====================================================================
   SERVIÇOS DA UBS
   Cada card de "Nossos Serviços" abre uma página (servico.html) com 5 botões:
   4 conteúdos de texto (com imagem) e 1 conteúdo em PDF.
   Os conteúdos de serviços são PERMANENTES: ficam publicados e são revisados
   de tempos em tempos (não mudam todo mês).

   - O texto entre aspas à esquerda (ex.: "vacinacao") é o CÓDIGO do serviço.
     É ele que vai no campo  area:  de cada conteúdo do conteudos.js.
     Não mude os códigos.
   - Os 4 botões de texto usam estas chaves no campo  categoria:
        tema01   tema02   tema03   tema04
     e o conteúdo em PDF usa  categoria: "cartilhas"  com  tipo: "pdf".
   - Os nomes provisórios dos botões estão em TEMAS_SERVICO e NOME_PDF_SERVICO.
     Quando o grupo definir os nomes finais, é só trocar o texto aqui.
     Se um serviço precisar de nomes diferentes, acrescente "tematicas"
     dentro dele (mesmo formato de TEMAS_SERVICO).
   - Não use aspas duplas (") dentro dos textos; use aspas simples (').
   ===================================================================== */

const TEMAS_SERVICO = [
  { chave:"Acompanhamento do Crescimento e Desenvolvimento ", nome:"Temática-01" },
  { chave:"tema02", nome:"Temática-02" },
  { chave:"tema03", nome:"Temática-03" },
  { chave:"tema04", nome:"Temática-04" }
];

const NOME_PDF_SERVICO = "Material em PDF";

const SERVICOS_INFO = {
  "vacinacao": { nome:"Vacinação", icone:"💉", descricao:"Calendário vacinal, campanhas e orientações." },
  "saude-da-crianca": { nome:"Saúde da Criança", icone:"🧒", descricao:"Desenvolvimento infantil e cuidados preventivos." },
  "saude-da-mulher": { nome:"Saúde da Mulher", icone:"👩", descricao:"Prevenção, cuidado e promoção da saúde feminina." },
  "gestantes": { nome:"Gestantes", icone:"🤰", descricao:"Acompanhamento e orientações para o pré-natal." },
  "saude-mental": { nome:"Saúde Mental", icone:"🧠", descricao:"Acolhimento, cuidado emocional e orientação." },
  "diabetes": { nome:"Diabetes", icone:"🩸", descricao:"Orientações para autocuidado e qualidade de vida." },
  "hipertensao": { nome:"Hipertensão", icone:"❤️", descricao:"Informações, acompanhamento e prevenção." },
  "saude-do-idoso": { nome:"Saúde do Idoso", icone:"👵", descricao:"Cuidados preventivos, acompanhamento e qualidade de vida." }
};

/* Devolve os 4 botões de texto de um serviço (não precisa mexer). */
function temasDoServico(codigo){
  const s = SERVICOS_INFO[codigo];
  return (s && s.tematicas) || TEMAS_SERVICO;
}
