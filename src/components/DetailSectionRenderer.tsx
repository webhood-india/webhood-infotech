type DetailSection = { title:string; body:string[] };
type Props = {
  sections: DetailSection[];
  items: string[];
  eyebrow: string;
  kind: "service" | "product";
};
const cardLabels = ["Planning lens","How it works in practice","What to keep in view"];
const cardIcons = ["◎","↗","◇"];
function splitSentences(text:string){
  const sentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text];
  const midpoint = Math.ceil(sentences.length/2);
  const first = sentences.slice(0,midpoint).join(" ").trim();
  const second = sentences.slice(midpoint).join(" ").trim();
  return [first,second].filter(Boolean);
}
export default function DetailSectionRenderer({sections,items,eyebrow,kind}:Props){
  return <div className="detail-sections">
    {sections.map((section,index)=>{
      const [first,second] = splitSentences(section.body[1] || "");
      const cards = [
        {title:cardLabels[0],icon:cardIcons[0],text:first || section.body[1] || ""},
        {title:cardLabels[1],icon:cardIcons[1],text:second || section.body[2] || ""},
        {title:cardLabels[2],icon:cardIcons[2],text:section.body[2] || section.body[1] || ""}
      ];
      const related = [0,1,2].map(offset=>items[(index*2+offset)%Math.max(items.length,1)]).filter(Boolean);
      return <section className={`detail-content-section ${index%2===1?"detail-content-section-muted":""}`} key={section.title}>
        <div className="detail-section-inner">
          <div className="detail-section-heading">
            <div className="detail-section-index"><span>{String(index+1).padStart(2,"0")}</span><i /></div>
            <div className="detail-section-title">
              <span className="eyebrow">{eyebrow} · {String(index+1).padStart(2,"0")}</span>
              <h2>{section.title}</h2>
              <p className="detail-section-intro">{section.body[0]}</p>
            </div>
          </div>
          <div className="detail-content-grid">
            {cards.map((card,cardIndex)=><article className="detail-content-card" key={card.title}>
              <div className="detail-card-top"><span className="detail-card-icon">{card.icon}</span><span className="detail-card-count">0{cardIndex+1}</span></div>
              <h3>{card.title}</h3><p>{card.text}</p>
            </article>)}
          </div>
          <div className="detail-focus-bar">
            <div className="detail-focus-label"><span>{kind==="service"?"DELIVERY FOCUS":"PRODUCT CONSIDERATION"}</span><strong>{kind==="service"?"Keep the outcome practical":"Confirm the scope clearly"}</strong></div>
            <div className="detail-focus-items">{related.map((item,i)=><span key={`${item}-${i}`}><i>{String(i+1).padStart(2,"0")}</i>{item}</span>)}</div>
          </div>
        </div>
      </section>
    })}
  </div>
}
