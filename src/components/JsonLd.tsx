export default function JsonLd({data}:{data:unknown}){
 const serialized=(JSON.stringify(data)||"null").replace(/</g,"\\u003c");
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serialized}}/>;
}
