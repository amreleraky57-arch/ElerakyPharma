export function MediaImage({id,alt,sizes='(max-width: 760px) 100vw, 33vw',className='',priority=false}:{id:string;alt:string;sizes?:string;className?:string;priority?:boolean}) {
 const src='/media/'+id;
 return <img className={className} src={src+'?w=800'} srcSet={[480,800,1200,1600].map(w=>src+'?w='+w+' '+w+'w').join(', ')}
  sizes={sizes} width={1600} height={1200} alt={alt} loading={priority?'eager':'lazy'} fetchPriority={priority?'high':'auto'}/>;
}
