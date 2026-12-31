"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, Clapperboard, Tv, CalendarDays, Bookmark, Star, Play, ChevronRight, SlidersHorizontal, Film, Sparkles, Menu, X, ExternalLink } from "lucide-react";

type Movie = { id:number; title:string; type:"Filme"|"Série"; genre:string; year:number; rating:string; ratingSource?:string; platform:string; accent:string; poster:string; synopsis:string; mediaType?:"movie"|"tv"; };
const titles: Movie[] = [
  {id:1,title:"Duna: Parte Dois",type:"Filme",genre:"Ficção científica",year:2024,rating:"8,5",platform:"Max",accent:"#c18b50",poster:"https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",synopsis:"Paul Atreides se une a Chani e aos Fremen em uma jornada de vingança e destino."},
  {id:2,title:"Ruptura",type:"Série",genre:"Suspense",year:2025,rating:"8,7",platform:"Apple TV+",accent:"#8c9eaa",poster:"https://image.tmdb.org/t/p/w500/pPHpeI2X1qEd1CS1SeyrdhZ4qnT.jpg",synopsis:"Funcionários passam por um procedimento que separa suas memórias profissionais e pessoais."},
  {id:3,title:"Oppenheimer",type:"Filme",genre:"Drama",year:2023,rating:"8,3",platform:"Prime Video",accent:"#b66d43",poster:"https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg",synopsis:"A história do físico J. Robert Oppenheimer e do desenvolvimento da bomba atômica."},
  {id:4,title:"The Last of Us",type:"Série",genre:"Drama",year:2025,rating:"8,6",platform:"Max",accent:"#788b54",poster:"https://image.tmdb.org/t/p/w500/dmo6TYuuJgaYinXBPjrgG9mB5od.jpg",synopsis:"Em um mundo devastado, Joel e Ellie atravessam os Estados Unidos em busca de esperança."},
  {id:5,title:"Interestelar",type:"Filme",genre:"Ficção científica",year:2014,rating:"8,7",platform:"Aluguel",accent:"#647d9c",poster:"https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",synopsis:"Uma equipe de exploradores viaja além desta galáxia para descobrir se a humanidade tem futuro."},
  {id:6,title:"The Bear",type:"Série",genre:"Comédia dramática",year:2025,rating:"8,5",platform:"Disney+",accent:"#b66b48",poster:"https://image.tmdb.org/t/p/w500/sHFlbKS3WLqMnp9t2ghADIJFnuQ.jpg",synopsis:"Um jovem chef retorna a Chicago para administrar a lanchonete da família."},
  {id:7,title:"Pobres Criaturas",type:"Filme",genre:"Fantasia",year:2023,rating:"7,8",platform:"Disney+",accent:"#76949c",poster:"https://image.tmdb.org/t/p/w500/kCGlIMHnOm8JPXq3rXNwzMNzy8J.jpg",synopsis:"Uma jovem mulher embarca em uma jornada extraordinária de descoberta e liberdade."},
  {id:8,title:"Fallout",type:"Série",genre:"Ação",year:2024,rating:"8,3",platform:"Prime Video",accent:"#bd9555",poster:"https://image.tmdb.org/t/p/w500/AnsSKR9LuK0T9bAOcP3F7F4Bzv.jpg",synopsis:"Em um futuro pós-apocalíptico, habitantes de abrigos subterrâneos descobrem o mundo exterior."},
];
const genres=["Todos","Ação","Drama","Ficção científica","Suspense","Comédia dramática","Fantasia"];
const providers=["Todos","Netflix","Prime Video","Disney+","Max","Apple TV+","Aluguel"];
const upcoming=[{name:"Próximas estreias",detail:"Acompanhe o que chega aos cinemas e streamings",tag:"CALENDÁRIO"},{name:"Novas temporadas",detail:"Fique por dentro da volta das suas séries",tag:"SÉRIES"},{name:"Estreias no cinema",detail:"Filmes que estão chegando às telonas",tag:"CINEMA"}];

export default function Home() {
  const [query,setQuery]=useState(""); const [kind,setKind]=useState("Tudo"); const [genre,setGenre]=useState("Todos"); const [provider,setProvider]=useState("Todos"); const [saved,setSaved]=useState<number[]>([]); const [selected,setSelected]=useState<Movie|null>(null); const [mobileOpen,setMobileOpen]=useState(false);
  const [catalog,setCatalog]=useState<Movie[]>(titles);
  const [searchResults,setSearchResults]=useState<Movie[]>([]);
  const [searchLoading,setSearchLoading]=useState(false);
  const [detailData,setDetailData]=useState<any>(null);
  const [detailLoading,setDetailLoading]=useState(false);
  const [catalogSource,setCatalogSource]=useState("Dados demonstrativos");
  useEffect(()=>{
    let active=true;
    fetch("/api/tmdb/trending")
      .then(response=>{if(!response.ok) throw new Error("TMDB indisponível"); return response.json();})
      .then(data=>{
        if(!active || !Array.isArray(data.results) || data.results.length===0) return;
        const genreNames:Record<number,string>={28:"Ação",12:"Aventura",16:"Animação",35:"Comédia",80:"Crime",99:"Documentário",18:"Drama",10751:"Família",14:"Fantasia",36:"História",27:"Terror",10402:"Música",9648:"Mistério",10749:"Romance",878:"Ficção científica",10770:"Cinema",53:"Suspense",10752:"Guerra",37:"Faroeste",10759:"Ação",10762:"Infantil",10763:"Notícias",10764:"Reality",10765:"Ficção científica",10766:"Novela",10767:"Talk show",10768:"Guerra"};
        const liveTitles:Movie[]=data.results.map((item:any)=>({
          id:item.id,
          title:item.title||item.name||"Sem título",
          type:item.media_type==="tv"?"Série":"Filme",
          genre:(item.genre_ids||[]).map((id:number)=>genreNames[id]).filter(Boolean)[0]||"Outros",
          year:Number((item.release_date||item.first_air_date||"").slice(0,4))||0,
          rating:Number(item.vote_average||0).toFixed(1).replace(".",","),
          ratingSource:"Nota TMDB",
          platform:"Consulte opções",
          accent:"#657080",
          poster:item.poster_path?`https://image.tmdb.org/t/p/w500${item.poster_path}`:"",
          synopsis:item.overview||"Sinopse não disponível.",
          mediaType:item.media_type
        }));
        setCatalog(liveTitles);
        setCatalogSource("Catálogo e notas via TMDB");
      })
      .catch(()=>{});
    return ()=>{active=false;};
  },[]);
   useEffect(()=>{
    const term=query.trim();
    if(term.length<2){setSearchResults([]);setSearchLoading(false);return;}
    let active=true;
    const timer=setTimeout(()=>{
      setSearchLoading(true);
      fetch(`/api/tmdb/search?query=${encodeURIComponent(term)}`)
        .then(response=>{if(!response.ok) throw new Error("Falha na busca");return response.json();})
        .then(data=>{if(active)setSearchResults(Array.isArray(data.results)?data.results:[]);})
        .catch(()=>{if(active)setSearchResults([]);})
        .finally(()=>{if(active)setSearchLoading(false);});
    },350);
    return ()=>{active=false;clearTimeout(timer);};
  },[query]);
  useEffect(()=>{
    if(!selected){setDetailData(null);return;}
    let active=true;
    const mediaType=selected.mediaType||(selected.type==="Série"?"tv":"movie");
    setDetailLoading(true);
    setDetailData(null);
    fetch(`/api/tmdb/details?id=${selected.id}&type=${mediaType}`)
      .then(response=>{if(!response.ok)throw new Error("Falha ao carregar detalhes");return response.json();})
      .then(data=>{if(active)setDetailData(data);})
      .catch(()=>{if(active)setDetailData(null);})
      .finally(()=>{if(active)setDetailLoading(false);});
    return ()=>{active=false;};
  },[selected]);
  const source=query.trim().length>=2?searchResults:catalog;
  const filtered=useMemo(()=>source.filter(m=>(kind==="Tudo"||m.type===kind)&&(genre==="Todos"||m.genre===genre)&&(provider==="Todos"||m.platform==="Consulte opções"||m.platform===provider)),[source,kind,genre,provider]);
  const toggleSave=(id:number)=>setSaved(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);
  return <main>
    <header className="topbar"><a className="brand" href="#"><span className="brand-mark"><Play size={17} fill="currentColor"/></span><span>vale o <b>play</b><i>.</i></span></a><nav className={mobileOpen?"nav nav-open":"nav"}><a className="active" href="#descobrir">Descobrir</a><a href="#catalogo">Filmes e séries</a><a href="#lancamentos">Lançamentos</a><a href="#minha-lista">Minha lista {saved.length>0&&<small>{saved.length}</small>}</a></nav><div className="top-actions"><button className="icon-btn mobile-menu" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Abrir menu">{mobileOpen?<X/>:<Menu/>}</button><button className="profile">P</button></div></header>
    <section className="hero" id="descobrir"><div className="hero-bg"/><div className="hero-content"><div className="eyebrow"><Sparkles size={14}/> SEU PRÓXIMO PLAY COMEÇA AQUI</div><h1>O que vale a pena<br/><em>assistir hoje?</em></h1><p>Filmes, séries, avaliações e onde assistir.<br/>Tudo o que você procura, em um só lugar.</p><div className="hero-search"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Busque por título, gênero ou pessoa..."/><kbd>⌘ K</kbd></div><div className="hero-meta"><span><Clapperboard size={15}/> Filmes</span><span><Tv size={15}/> Séries</span><span><Star size={15}/> Notas e avaliações</span></div></div><div className="hero-note"><span className="live-dot"/> SEU GUIA DE ENTRETENIMENTO</div></section>
    <section className="content-section" id="catalogo"><div className="section-heading"><div><div className="eyebrow muted">ESCOLHA SUA PRÓXIMA HISTÓRIA</div><h2>Explore o catálogo<span>.</span></h2><p>Descubra títulos para todos os momentos.</p></div><button className="text-link" onClick={()=>{setKind("Tudo");setGenre("Todos");setProvider("Todos");setQuery("");}}>Limpar filtros <ChevronRight size={16}/></button></div>
      <div className="toolbar"><div className="tabs">{["Tudo","Filme","Série"].map(x=><button key={x} className={kind===x?"tab active-tab":"tab"} onClick={()=>setKind(x)}>{x==="Tudo"?"Tudo":x==="Filme"?"Filmes":"Séries"}</button>)}</div><div className="filter-wrap"><SlidersHorizontal size={16}/><select aria-label="Filtrar por gênero" value={genre} onChange={e=>setGenre(e.target.value)}>{genres.map(g=><option key={g}>{g}</option>)}</select><select aria-label="Filtrar por plataforma" value={provider} onChange={e=>setProvider(e.target.value)}>{providers.map(p=><option key={p}>{p}</option>)}</select></div></div>
      <div className="results-line"><span>{searchLoading?"Pesquisando no TMDB...":`${filtered.length} títulos encontrados`}</span><span>{query.trim().length>=2?"Resultados da busca TMDB":catalogSource}</span></div><div className="movie-grid">{filtered.map(m=><article className="movie-card" key={m.id}><button className="poster-button" onClick={()=>setSelected(m)} aria-label={"Ver detalhes de "+m.title}><div className="poster" style={{backgroundColor:m.accent}}><img src={m.poster} alt={"Pôster de "+m.title} onError={e=>{e.currentTarget.style.display="none";}}/><span className="poster-fallback">{m.title}</span><span className="poster-type">{m.type}</span><span className="poster-play"><Play size={19} fill="currentColor"/></span></div></button><div className="movie-info"><div className="movie-title-row"><h3>{m.title}</h3><button className={saved.includes(m.id)?"save-btn saved":"save-btn"} onClick={()=>toggleSave(m.id)} aria-label="Salvar na minha lista"><Bookmark size={17} fill={saved.includes(m.id)?"currentColor":"none"}/></button></div><div className="movie-sub">{m.year} <span>·</span> {m.genre}</div><div className="movie-bottom"><span className="rating"><Star size={14} fill="currentColor"/> {m.rating}</span><span className="provider">{m.platform}</span></div></div></article>)}</div>{filtered.length===0&&<div className="empty"><Film size={30}/><h3>Nenhum título encontrado</h3><p>Tente mudar os filtros ou buscar por outro nome.</p></div>}</section>
    <section className="launch-section" id="lancamentos"><div className="section-heading"><div><div className="eyebrow muted">FIQUE POR DENTRO</div><h2>Vem por aí<span>.</span></h2><p>Não perca as próximas estreias.</p></div><a className="text-link" href="#lancamentos">Ver calendário <ChevronRight size={16}/></a></div><div className="launch-grid">{upcoming.map((u,i)=><div className={"launch-card launch-"+i} key={u.name}><div className="launch-art"><CalendarDays size={32}/><span>{u.tag}</span></div><div><h3>{u.name}</h3><p>{u.detail}</p></div><ChevronRight className="launch-arrow"/></div>)}</div></section>
    <section className="platform-section"><div><div className="eyebrow muted">TUDO CONECTADO</div><h2>Onde assistir<span>.</span></h2><p>Encontre seu próximo filme ou série entre os principais serviços.</p></div><div className="platform-logos"><span className="netflix">N</span><span className="prime">prime</span><span className="disney">Disney<span>+</span></span><span className="max">max</span><span className="apple">● tv+</span><span className="paramount">Paramount+</span></div></section>
    <footer><a className="brand" href="#"><span className="brand-mark"><Play size={15} fill="currentColor"/></span><span>vale o <b>play</b><i>.</i></span></a><span>Descubra. Compare. Dê o play.</span><span>© 2026 Vale o Play</span><small>Dados de catálogo: TMDB. Não endossado ou certificado pelo TMDB.</small></footer>
    {selected&&<div className="modal-backdrop" onClick={()=>setSelected(null)}><div className="detail-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)} aria-label="Fechar"><X/></button><div className="modal-poster" style={{backgroundColor:selected.accent}}><img src={selected.poster} alt=""/></div><div className="modal-copy"><div className="eyebrow muted">{selected.type.toUpperCase()} · {selected.year}</div><h2>{selected.title}</h2><div className="modal-rating"><Star size={17} fill="currentColor"/> {selected.rating} <span>{selected.ratingSource||"Nota demonstrativa"}</span></div><p>{detailData?.details?.overview||selected.synopsis}</p>{detailLoading&&<div className="detail-loading">Carregando informações completas...</div>}{detailData?.details&&<div className="modal-extra"><div><b>Gêneros</b><span>{(detailData.details.genres||[]).map((g:any)=>g.name).join(", ")||selected.genre}</span></div><div><b>{selected.type==="Série"?"Temporadas":"Duração"}</b><span>{selected.type==="Série"?`${detailData.details.number_of_seasons??"—"} temporada(s)`:detailData.details.runtime?`${detailData.details.runtime} min`:"Não informado"}</span></div><div><b>Elenco</b><span>{(detailData.details.credits?.cast||[]).slice(0,5).map((person:any)=>person.name).join(", ")||"Não informado"}</span></div></div>}{detailData?.providers&&<div className="modal-platform"><b>Onde assistir no Brasil</b><div className="provider-results">{[["Streaming",detailData.providers.flatrate],["Aluguel",detailData.providers.rent],["Compra",detailData.providers.buy]].map(([label,list]:any)=>list?.length>0&&<div key={label}><small>{label}</small><span>{list.map((p:any)=>p.provider_name).join(" · ")}</span></div>)}</div></div>}{!detailLoading&&!detailData?.providers&&<div className="modal-platform">Onde assistir: <b>Disponibilidade não informada pelo TMDB para o Brasil.</b></div>}<button className="primary-btn" onClick={()=>toggleSave(selected.id)}><Bookmark size={16}/> {saved.includes(selected.id)?"Remover da minha lista":"Adicionar à minha lista"}</button><small className="disclaimer">{selected.ratingSource? "Nota e informações fornecidas pelo TMDB. Provedores de streaming consultados para o Brasil.":"Dados ilustrativos enquanto a API TMDB não estiver configurada."}</small></div></div></div>}
  </main>;
}
