"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Product = {id:string;title:string;description:string|null;price:number;stock:number;category:string;image_url:string|null;created_at:string};
export default function Home(){
  const [products,setProducts]=useState<Product[]>([]);
  const [category,setCategory]=useState("Tout");
  const [search,setSearch]=useState("");
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState("");
  useEffect(()=>{(async()=>{try{const {data,error}=await supabase().from("products").select("*").eq("is_visible",true).order("created_at",{ascending:false});if(error)throw error;setProducts(data||[])}catch(e:any){setError(e.message||"Impossible de charger le catalogue.")}finally{setLoading(false)}})()},[]);
  const categories=useMemo(()=>["Tout",...Array.from(new Set(products.map(p=>p.category).filter(Boolean)))],[products]);
  const filtered=products.filter(p=>(category==="Tout"||p.category===category)&&(`${p.title} ${p.description||""} ${p.category}`).toLowerCase().includes(search.toLowerCase()));
  return <><header className="topbar"><div className="shell"><Link href="/" className="brand">SHOP FOR LESS.</Link><nav className="navlinks"><a href="#catalogue">CATALOGUE</a><Link href="/admin">ADMIN</Link></nav></div></header>
  <section className="hero"><div className="shell"><div className="eyebrow">La sélection Shop for Less</div><h1>Good finds.<br/>Better prices.</h1><div className="hero-bottom"><p>Découvre les articles actuellement disponibles.<br/>Le stock et les prix sont mis à jour régulièrement.</p><span className="count">{products.length} ARTICLE{products.length===1?"":"S"} AU CATALOGUE</span></div></div></section>
  <main className="content shell" id="catalogue"><div className="toolbar"><div className="filters">{categories.map(c=><button key={c} className={`filter ${category===c?"active":""}`} onClick={()=>setCategory(c)}>{c}</button>)}</div><input className="search" placeholder="Rechercher un article..." value={search} onChange={e=>setSearch(e.target.value)}/></div>
  {loading?<div className="empty">Chargement du catalogue...</div>:error?<div className="empty">{error}<br/><small>Vérifie la configuration Supabase et le script SQL dans le README.</small></div>:filtered.length===0?<div className="empty">Aucun article trouvé.</div>:<div className="grid">{filtered.map(p=><article className="product" key={p.id}><div className="photo">{p.image_url?<img src={p.image_url} alt={p.title}/>:<div style={{height:"100%",display:"grid",placeItems:"center",color:"#999",fontSize:12}}>PHOTO À VENIR</div>}<span className="stocktag">{p.stock<=0?"Épuisé":p.stock<=3?"Dernières pièces":"En stock"}</span></div><div className="product-info"><div className="category">{p.category}</div><h3>{p.title}</h3>{p.description&&<div className="description">{p.description}</div>}<div className="price-row"><span className="price">€{Number(p.price).toFixed(2).replace(".",",")}</span><span className="qty">{p.stock>0?`${p.stock} disponible${p.stock>1?"s":""}`:"Indisponible"}</span></div></div></article>)}</div>}</main>
  <footer className="footer"><div className="shell"><span className="brand">SHOP FOR LESS.</span><span>Catalogue informatif · Prix en EUR</span></div></footer></>;
}
