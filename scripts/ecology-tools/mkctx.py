"""Write the page's existing text for each taxon id given, into $WORK/ctx/<id>.txt.
Usage: python3 scripts/ecology-tools/mkctx.py $WORK id1 id2 ...
Kind (native-elsewhere / foreign-introduced / invasive / native / hybrid-or-cultivar-no-parent)
is set by hand in the first line after you read rules.md."""
import csv,collections,os,sys
work=sys.argv[1]; ids=sys.argv[2:]
os.makedirs(f'{work}/ctx',exist_ok=True)
T=list(csv.DictReader(open('data/taxa.csv'))); tx={r['taxon_id']:r for r in T}
def rows(f):
    d=collections.defaultdict(list)
    for r in csv.DictReader(open(f)): d[r['taxon_id']].append(r)
    return d
facts,hab,know=rows('data/facts.csv'),rows('data/habitat.csv'),rows('data/know-it-by.csv')
cnt=collections.Counter(r['taxon_id'] for r in csv.DictReader(open('data/plants.csv')))
for t in ids:
    r=tx[t]
    cv=[x['taxon_id'] for x in T if r['species'] and x['genus']==r['genus'] and x['species']==r['species'] and (x['cultivar'] or x['infraspecific']) and x['taxon_id']!=t]
    o=[f"# {r['common_name']} ({r['scientific_name']}), id {t}; {cnt[t]} on campus; family {r['family']}; type {r['plant_type']}; origin field: {r['origin']}",
       f"cultivars/varieties with their own pages (they borrow this section): {', '.join(cv) or 'none'}",
       f"DESCRIPTION: {r['description']}",f"FUN FACT: {r['fun_fact']}",f"PESTS LINE: {r['pest_resistance']}; soil {r['soil_preference']}; height {r['mature_height_ft']} ft; zones {r['hardiness_zones']}; lifespan {r['lifespan']}"]
    for x in hab.get(t,[]): o+=[f"HABITAT: {x['habitat']}",f"DISTRIBUTION: {x['distribution']}"]
    for x in facts.get(t,[]): o.append(f"WORTH KNOWING: {x['fact']}")
    for x in know.get(t,[]): o.append(f"KNOW IT BY ({x['label']}): {x['text']}")
    open(f'{work}/ctx/{t}.txt','w').write('\n'.join(o)+'\n')
print('wrote',len(ids))
