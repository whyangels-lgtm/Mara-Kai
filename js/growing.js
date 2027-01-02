/* Indicative growing windows for a mild Bay of Plenty garden; cultivar packets override estimates. */
(function(){
const year=[1,2,3,4,5,6,7,8,9,10,11,12], spring=[8,9,10,11], warm=[9,10,11,12,1], cool=[2,3,4,5,8,9,10], all=[...year];
const profiles=[
[/^broad bean$/i,'Fabaceae','direct',[3,4,5,6,7,8,9],[],[90,140],null,'Sow in cool conditions; provide support where needed, and harvest pods when ready.','Leave room for ventilation.'],
[/sweet pea|sweetpea/i,'Fabaceae','direct',[3,4,5,8,9,10],[],[75,120],null,'Provide a trellis and pick flowers regularly; ornamental sweet peas are not edible.','Keep separate from edible peas to avoid confusion.'],
[/chives/i,'Amaryllidaceae','tray',[3,4,8,9,10],[3,4,8,9,10],null,null,'Divide established clumps and cut leaves as needed.','Carrots or salad greens with room.'],
[/chicory/i,'Asteraceae','direct',cool,cool,[60,100],21,'Keep evenly moist and thin to final spacing.','Grow in separate rows with leaf crops.'],
[/okra/i,'Malvaceae','tray',[9,10,11],[11,12,1],[65,100],null,'Choose a warm sheltered site or greenhouse.','Allow room for tall growth.'],
[/amaranth/i,'Amaranthaceae','direct',[10,11,12,1],[11,12],[40,90],21,'Sow into warm soil; distinguish leaf and grain varieties.','Avoid shading shorter crops.'],
[/shiso/i,'Lamiaceae','tray',[9,10,11],[10,11,12],[35,70],21,'Grow in warmth; pick leaves and remove flower spikes if wanted.','Leave sufficient space.'],
[/chamomile/i,'Asteraceae','direct',[3,4,8,9,10,11],[],[60,100],null,'Sow shallowly; check annual versus perennial type.','Flowering herbs provide nectar.'],

[/tomato|capsicum|chilli|eggplant/i,'Solanaceae','tray',spring,[10,11,12,1],[75,120],null,'Stake tall plants, ventilate and check soil moisture; feed after establishment.','Basil, calendula; allow airflow.'],
[/potato/i,'Solanaceae','direct',[8,9,10,11,12,1],[],[80,130],null,'Earth up as shoots grow; keep tubers covered.','Avoid planting after other nightshades.'],
[/carrot/i,'Apiaceae','direct',[1,2,3,4,8,9,10,11,12],[],[70,110],21,'Sow thinly in fine soil; thin without disturbing roots.','Spring onions nearby; leave adequate spacing.'],
[/parsnip/i,'Apiaceae','direct',[8,9,10,11,12,1],[],[110,170],null,'Use fresh seed; keep the seedbed evenly moist.','Allow generous root space.'],
[/celery/i,'Apiaceae','tray',spring,[10,11,12,1,2],[100,150],null,'Keep soil evenly moist and fertile.','Leafy greens in separate rows.'],
[/fennel/i,'Apiaceae','direct',[1,2,3,8,9,10,11],[],[80,120],21,'Keep watered to reduce bolting.','Give bulb fennel its own space.'],
[/beetroot|silverbeet|spinach|chard/i,'Amaranthaceae','direct',[1,2,3,4,5,8,9,10,11],cool,[45,90],21,'Thin seedlings; harvest leaves regularly where applicable.','Lettuce or spring onions with adequate spacing.'],
[/radish/i,'Brassicaceae','direct',all,[],[25,45],14,'Thin early; pick promptly before roots become woody.','Space away from crowded brassica seedlings.'],
[/rocket|mizuna|mustard|pak choi|bok choy|asian cabbage|tatsoi/i,'Brassicaceae','direct',cool,cool,[25,65],21,'Choose cooler positions in hot weather; inspect for caterpillars.','Keep insect mesh handy.'],
[/broccoli|cabbage|kale|cavolo|cauliflower|brussels|kohlrabi|swede|turnip/i,'Brassicaceae','tray',cool,cool,[65,130],28,'Inspect for caterpillars; water consistently and rotate after harvest.','Calendula or flowering herbs nearby for beneficial insects.'],
[/lettuce|mesclun|endive|radicchio/i,'Asteraceae','direct',all,cool.concat([11,12]),[35,75],21,'Use afternoon shade in warm weather; harvest outer leaves.','Spring onions or carrots with spacing.'],
[/dwarf bean|climbing bean|runner bean|broad bean|bean/i,'Fabaceae','direct',[10,11,12,1,2],[],[55,95],21,'Provide support for climbing varieties; pick regularly. Check broad bean packet for its cooler sowing window.','Avoid crowding; flowering plants nearby for insects.'],
[/\bpeas?\b/i,'Fabaceae','direct',[2,3,4,5,8,9,10],[],[65,100],21,'Support climbing peas; harvest regularly.','Room for ventilation and a trellis.'],
[/cucumber|courgette|zucchini/i,'Cucurbitaceae','tray',[9,10,11,12],[10,11,12,1],[50,90],21,'Water at the roots, train or spread vines, pick frequently.','Nasturtiums or calendula nearby; allow airflow.'],
[/butternut|pumpkin|squash|melon/i,'Cucurbitaceae','tray',[9,10,11],[10,11,12],[90,150],null,'Allow room for vines and insect pollination.','Flowering herbs nearby; do not crowd vines.'],
[/sweetcorn|^corn$/i,'Poaceae','direct',[10,11,12,1],[10,11,12],[75,110],21,'Plant in blocks for wind pollination; water well during tasselling.','Low-growing squash if there is room.'],
[/spring onion/i,'Amaryllidaceae','direct',all,cool,[55,90],21,'Keep weed-free and harvest at suitable size.','Carrots or lettuce in separate rows.'],
[/garlic/i,'Amaryllidaceae','direct',[5,6,7],[],[170,230],null,'Plant cloves in well-drained soil; cure mature bulbs.','Rotate away from other alliums if disease occurs.'],
[/onion|leek|shallot/i,'Amaryllidaceae','tray',[5,6,7,8,9,10],[8,9,10,11],[110,180],null,'Keep weed-free; water while actively growing.','Separate rows with carrots or lettuce.'],
[/kumara/i,'Convolvulaceae','plant',[],[11,12],[120,150],null,'Plant slips into warm soil after frost risk; allow vines to spread.','Avoid shading by taller crops.'],
[/basil/i,'Lamiaceae','tray',warm,[10,11,12,1],[35,70],21,'Pinch tips; keep warm and protect from cold.','Tomatoes nearby, without crowding.'],
[/coriander|dill|parsley/i,'Apiaceae','direct',cool.concat([11]),cool,[40,90],21,'Sow successively; allow some flowers for beneficial insects.','Flowering herbs can attract insects.'],
[/mint|thyme|sage|rosemary|oregano|marjoram|lemon balm|lavender/i,'Lamiaceae','plant',spring,[3,4,8,9,10,11],null,null,'Check variety needs; grow spreading mint in a pot and avoid wet roots for Mediterranean herbs.','Flowering herbs provide insect habitat.'],
[/strawberry/i,'Rosaceae','plant',[],[4,5,6,7,8,9],null,null,'Mulch around crowns, water during fruiting and remove damaged foliage.','Leave room for airflow.'],
[/blueberry/i,'Ericaceae','plant',[],[4,5,6,7,8,9],null,null,'Use acidic soil and consistent moisture; check pollination requirements.','Group with suitable blueberry varieties.'],
[/raspberry|blackberry|boysenberry|apple|pear|stone fruit|peach|plum|nectarine|apricot|cherry/i,'Rosaceae','plant',[],[5,6,7,8,9],null,null,'Check rootstock, pruning and pollination requirements.','Compatible pollinating varieties where needed.'],
[/\b(lemon|lime|orange|mandarin|grapefruit|tangelo|yuzu|citrus)\b/i,'Rutaceae','plant',[],[9,10,11,3,4],null,null,'Protect young trees from frost; water deeply and feed as recommended for citrus.','Leave space and avoid root competition.'],
[/passionfruit|feijoa|fig|grape|asparagus|rhubarb|artichoke|lemongrass|avocado/i,'Perennial','plant',[],[3,4,8,9,10,11],null,null,'Check variety-specific site, support, pruning and frost requirements.','Give perennial plants a permanent space.'],
[/dahlia|zinnia|marigold|sunflower|cosmos|celosia|aster|helipterum|statice|scabiosa|ammi|didiscus|gypsophila|dianthus|echinops|matricaria|cornflower|calendula|borage|nasturtium|sweet pea|sweetpea/i,'Flowers','tray',spring.concat([12,1]),[9,10,11,12,1],[65,120],null,'Check packet for direct sowing, frost tolerance and flowering time; deadhead or cut regularly where suitable.','Flowers provide habitat and nectar for insects.']
];
function profile(name){let n=String(name||''), hit=profiles.find(p=>p[0].test(n));if(!hit)return {family:'Unclassified',method:'check packet',sow:[],plant:[],days:null,succession:null,care:'Check the seed packet or local growing guidance for this crop.',companions:'Allow room for mature growth.'};let [,family,method,sow,plant,days,succession,care,companions]=hit;return {family,method,sow,plant,days,succession,care,companions};}
function localDate(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function addDays(date,n){let d=new Date(date+'T12:00:00');if(!Number.isFinite(d.getTime()))return '';d.setDate(d.getDate()+n);return localDate(d);}
function validDate(d){return /^\d{4}-\d\d-\d\d$/.test(d||'')&&addDays(d,0)===d;}
function active(p){return !p.archived&&!/^(finished|archived|removed)$/i.test(p.status||'');}
function forecast(p){let pr=profile(p.crop);if(!active(p)||!validDate(p.date)||!pr.days)return null;let days=p.maturityDays>0?[Number(p.maturityDays),Number(p.maturityDays)+14]:pr.days;let start=p.date;return {start:addDays(start,days[0]),end:addDays(start,days[1])};}
function plan(p){if(!active(p)||!validDate(p.date))return [];let pr=profile(p.crop),stage=p.stageDate||p.date,items=[];let add=(kind,title,offset,cadence=0,anchor=stage)=>items.push({kind,title,due:addDays(anchor,offset),cadence});let raising=/seed raising|germinated|ready to transplant/i.test(p.status||'');if(raising){add('seed-check','Check seed trays and moisture',1,3);add('pot-on','Check whether seedlings need potting on or hardening off',14,7);}else{add('establish','Check soil moisture and establishment',2,7);add('pest','Inspect for pests and disease',7,14);if(/Solanaceae|Cucurbitaceae|Poaceae|Perennial|Rutaceae|Brassicaceae/.test(pr.family))add('feed','Check whether feeding is needed',21,21);if(/tomato|bean|pea|cucumber|passionfruit/i.test(p.crop))add('support','Check supports and ties',14,14);if(/direct|sown|seed/i.test(p.method||'')&&pr.method==='direct')add('thin','Check spacing and thin if needed',14,0,p.date);let win=forecast(p);if(win)add('harvest','Check harvest readiness',0,7,win.start);}
if(pr.succession&&!/harvesting/i.test(p.status||''))add('succession','Consider another small sowing',pr.succession,0,p.date);
return items;}
function solar(date,hour,lat,lon){let d=new Date(date+'T12:00:00'),n=Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,1))/86400000)+1,g=2*Math.PI/365*(n-1+(hour-12)/24);let eq=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g));let dec=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g);let nzOffset=12;try{let z=new Intl.DateTimeFormat('en-NZ',{timeZone:'Pacific/Auckland',timeZoneName:'shortOffset'}).formatToParts(d).find(x=>x.type==='timeZoneName').value;nzOffset=Number(z.replace('GMT',''))||12;}catch{}let ha=(hour*60+eq+4*lon-60*nzOffset-720)/4*Math.PI/180,L=lat*Math.PI/180;let altitude=Math.asin(Math.sin(L)*Math.sin(dec)+Math.cos(L)*Math.cos(dec)*Math.cos(ha));let az=(Math.atan2(Math.sin(ha),Math.cos(ha)*Math.sin(L)-Math.tan(dec)*Math.cos(L))*180/Math.PI+180+360)%360;return {altitude:altitude*180/Math.PI,azimuth:az};}
window.MaraGrow={profile,localDate,addDays,validDate,active,forecast,plan,solar};
})();
