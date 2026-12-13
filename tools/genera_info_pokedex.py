#!/usr/bin/env python3 -I
"""Genera /tmp/pki.json: info Pokedex (appellativo, altezza, peso, evoluzioni, descrizione) per #1-386
   + testi italiani ufficiali delle carte Base Set e Jungle (TCGdex).
   Uso: genera_info_pokedex.py <api-data/data/api/v2> <cards-database/data> <out.json>"""
import json,re,sys,os
A,T,OUT=sys.argv[1:4]
VERS=["firered","leafgreen","emerald","ruby","sapphire","yellow","red","blue","crystal","gold","silver"]
def J(p):return json.load(open(os.path.join(A,p,"index.json"),encoding="utf-8"))
out={"d":{},"c":{}}
for n in range(1,387):
    s=J("pokemon-species/%d"%n);p=J("pokemon/%d"%n)
    g=next((x["genus"] for x in s["genera"] if x["language"]["name"]=="it"),"")
    fl={x["version"]["name"]:x["flavor_text"] for x in s["flavor_text_entries"] if x["language"]["name"]=="it"}
    ds=next((fl[v] for v in VERS if v in fl),"")
    ds=re.sub(r"\s+"," ",ds.replace("\f"," ").replace("\n"," ")).strip()
    fr=s["evolves_from_species"];fr=int(fr["url"].rstrip("/").split("/")[-1]) if fr else 0
    out["d"][n]={"g":g,"h":p["height"],"w":p["weight"],"f":fr if 0<fr<=386 else 0,"t":ds}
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
json.dump(out,open(OUT,"w",encoding="utf-8"),ensure_ascii=False,separators=(",",":"))
print(len(out["d"]),len(out["c"]),os.path.getsize(OUT))
