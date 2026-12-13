#!/usr/bin/env python3 -I
"""Genera /tmp/pki.json: info Pokedex (appellativo, altezza, peso, evoluzioni, descrizione) per #1-386
   + testi italiani ufficiali delle carte Base Set e Jungle (TCGdex).
   Uso: genera_info_pokedex.py <api-data/data/api/v2> <cards-database/data> <out.json>"""
import json,re,sys,os
A,T,OUT=sys.argv[1:4]
VERS=["firered","leafgreen","emerald","ruby","sapphire","yellow","red","blue","crystal","gold","silver"]
def J(p):return json.load(open(os.path.join(A,p,"index.json"),encoding="utf-8"))
TIT={"normal":"Normale","fire":"Fuoco","water":"Acqua","electric":"Elettro","grass":"Erba","ice":"Ghiaccio","fighting":"Lotta","poison":"Veleno","ground":"Terra","flying":"Volante","psychic":"Psico","bug":"Coleottero","rock":"Roccia","ghost":"Spettro","dragon":"Drago","dark":"Buio","steel":"Acciaio","fairy":"Folletto"}
out={"d":{},"c":{}}
for n in range(1,387):
    s=J("pokemon-species/%d"%n);p=J("pokemon/%d"%n)
    g=next((x["genus"] for x in s["genera"] if x["language"]["name"]=="it"),"")
    fl={x["version"]["name"]:x["flavor_text"] for x in s["flavor_text_entries"] if x["language"]["name"]=="it"}
    ds=next((fl[v] for v in VERS if v in fl),"")
    ds=re.sub(r"\s+"," ",ds.replace("\f"," ").replace("\n"," ")).strip()
    fr=s["evolves_from_species"];fr=int(fr["url"].rstrip("/").split("/")[-1]) if fr else 0
    ty=[TIT[x["type"]["name"]] for x in sorted(p["types"],key=lambda x:x["slot"])]
    out["d"][n]={"g":g,"h":p["height"],"w":p["weight"],"y":ty,"f":fr if 0<fr<=386 else 0,"t":ds}
for n,o in out["d"].items():o["n"]=[m for m,q in out["d"].items() if q["f"]==n]
for sid,folder,dirn in (("B","Base/Base Set",""),("J","Base/Jungle","")):
    for fn in os.listdir(os.path.join(T,folder)):
        if not fn.endswith(".ts"):continue
        t=open(os.path.join(T,folder,fn),encoding="utf-8").read()
        m=re.search(r"\n\tdescription: \{(.*?)\n\t\}",t,re.S)
        if not m:continue
        i=re.search(r'\n\t\tit: "((?:[^"\\]|\\.)*)"',"\n"+m.group(1))
        if not i:continue
        x=i.group(1).replace('\\"','"');x=re.sub(r"\s+LIV\.?\s*\d+.*$","",x).strip()
        out["c"][sid+fn[:-3]]=x
# traduzioni italiane dei testi inglesi (Fossil, Rocket, Neo, promo): tools/testi_carte_en.json <-> testi_carte_it.txt
here=os.path.dirname(os.path.abspath(__file__))
EN=json.load(open(os.path.join(here,"testi_carte_en.json"),encoding="utf-8"));IT=open(os.path.join(here,"testi_carte_it.txt"),encoding="utf-8").read().split("\n")
TR={e:IT[i] for i,e in enumerate(EN) if i<len(IT) and IT[i].strip()}
SETS={"F":"Base/Fossil","R":"Base/Team Rocket","G":"Neo/Neo Genesis","D":"Neo/Neo Discovery","V":"Neo/Neo Revelation","T":"Neo/Neo Destiny","Q":"Base/Wizards Black Star Promos"}
for sid,folder in SETS.items():
    for fn in os.listdir(os.path.join(T,folder)):
        if not fn.endswith(".ts"):continue
        t=open(os.path.join(T,folder,fn),encoding="utf-8").read()
        m=re.search(r"\n\tdescription: \{(.*?)\n\t\}",t,re.S)
        e=m and re.search(r'\n\t\ten: "((?:[^"\\]|\\.)*)"',"\n"+m.group(1))
        if e and e.group(1).replace('\\"','"') in TR:out["c"][sid+fn[:-3]]=TR[e.group(1).replace('\\"','"')]
# correzioni a refusi presenti nelle fonti (verificati a mano)
FIX=[("Tartaghina","Tartarughina"),("Bivalve","Bivalvo"),("giganteschene","gigantesche"),("preferisce nuotare inceve di","preferisce nuotare invece di"),("Le chela più grande","La chela più grande"),("Una estate","Un'estate")]
def fx(t):
    for a,b in FIX:t=t.replace(a,b)
    return re.sub(r"\s{2,}"," ",t).strip()
# appellativi ufficiali (Bulbapedia, "List of categories in other languages") dove PokeAPI differisce
GEN={63:"Psi",88:"Lodo",89:"Lodo",122:"Danza",184:"Acquaniglio",276:"Minirondel",369:"Longevo"}
for n,o in out["d"].items():o["g"]=fx(o["g"]);o["t"]=fx(o["t"])
for n,g in GEN.items():out["d"][n]["g"]="Pokémon "+g
for k in out["c"]:out["c"][k]=fx(out["c"][k])
json.dump(out,open(OUT,"w",encoding="utf-8"),ensure_ascii=False,separators=(",",":"))
print(len(out["d"]),len(out["c"]),os.path.getsize(OUT))
