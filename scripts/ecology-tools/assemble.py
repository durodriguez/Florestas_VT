"""Append checked finals ($WORK/checked/<id>.json) to data/ecology.csv.
Usage: python3 scripts/ecology-tools/assemble.py $WORK id1 id2 ..."""
import json,csv,sys
work=sys.argv[1]
have={r['taxon_id'] for r in csv.DictReader(open('data/ecology.csv'))}
with open('data/ecology.csv','a',newline='') as f:
    w=csv.writer(f,lineterminator='\n')
    for t in sys.argv[2:]:
        if t in have: print('skip',t); continue
        for r in json.load(open(f'{work}/checked/{t}.json'))['rows']:
            assert r['source'].strip() and r['source_url'].strip(),(t,r['heading'])
            w.writerow([t,r['heading'],r['text'],r['source'],r['source_url'],r.get('cultivars','')])
        print('added',t)
