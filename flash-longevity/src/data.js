export const SYS = [
  { name:'Metabolic health', sub:'Sugar & energy', icon:'M4 12h4l2-6 4 12 2-6h4', cards:[
    {n:'HbA1c',s:'Average blood sugar over 3 months.',v:'5.2',u:'%',warn:0,spark:[6,6,5,5,5]},
    {n:'Fasting insulin',s:'Early signal of insulin resistance.',v:'11',u:'µIU/mL',warn:1,spark:[6,7,9,10,11]},
    {n:'Triglycerides',s:'Circulating fat, sensitive to diet.',v:'88',u:'mg/dL',warn:0,spark:[12,10,9,9,8]},
    {n:'Total cholesterol',s:'Baseline lipid panel readout.',v:'176',u:'mg/dL',warn:0,spark:[9,9,8,8,8]},
  ]},
  { name:'Heart & vessels', sub:'Cardiovascular', icon:'M20 8.5c0 5-8 10-8 10s-8-5-8-10a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 8.5z', cards:[
    {n:'ApoB',s:'Primary driver of arterial plaque.',v:'96',u:'mg/dL',warn:1,spark:[8,10,14,20,26]},
    {n:'Lp(a)',s:'Genetic heart-disease risk factor.',v:'18',u:'nmol/L',warn:0,spark:[14,12,13,11,12]},
    {n:'hs-CRP',s:'Inflammation linked to vessel damage.',v:'0.7',u:'mg/L',warn:0,spark:[3,2,2,1,1]},
    {n:'Homocysteine',s:'Tied to vascular and cognitive aging.',v:'9.1',u:'µmol/L',warn:0,spark:[10,9,9,8,9]},
  ]},
  { name:'Kidney & liver', sub:'Organ function', icon:'M8 4c-2 3-3 6-3 9a7 7 0 0 0 14 0c0-3-1-6-3-9M12 4v16', cards:[
    {n:'eGFR',s:'Kidney filtration — core longevity marker.',v:'99',u:'mL/min',warn:0,spark:[9,9,9,9,10]},
    {n:'ALT',s:'Liver enzyme, sensitive to metabolic stress.',v:'24',u:'U/L',warn:0,spark:[6,6,5,5,5]},
    {n:'Creatinine',s:'Kidney waste-clearance measure.',v:'0.9',u:'mg/dL',warn:0,spark:[5,5,5,4,4]},
    {n:'Albumin',s:'Reflects liver and nutrition status.',v:'4.6',u:'g/dL',warn:0,spark:[8,8,9,9,9]},
  ]},
  { name:'Inflammation', sub:'Immune load', icon:'M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2', cards:[
    {n:'hs-CRP',s:'Low-grade inflammation speeds aging.',v:'0.7',u:'mg/L',warn:0,spark:[3,2,2,1,1]},
    {n:'Ferritin',s:'High iron stores can flag inflammation.',v:'210',u:'ng/mL',warn:1,spark:[9,11,14,17,18]},
    {n:'WBC',s:'White cell count, a broad immune readout.',v:'5.8',u:'10³/µL',warn:0,spark:[6,6,6,5,6]},
    {n:'GlycA',s:'Composite chronic-inflammation marker.',v:'340',u:'µmol/L',warn:0,spark:[8,8,7,7,7]},
  ]},
  { name:'Vitamins & nutrients', sub:'Micronutrients', icon:'M12 3l2.5 5 5.5.8-4 4 1 5.4L12 20.5 7.5 23l1-5.4-4-4 5.5-.8z', cards:[
    {n:'Vitamin D',s:'Immune, bone and mood function.',v:'58',u:'nmol/L',warn:1,spark:[9,8,7,6,6]},
    {n:'Vitamin B12',s:'Nerve function and red blood cells.',v:'480',u:'pg/mL',warn:0,spark:[7,7,8,8,8]},
    {n:'Ferritin',s:'Usable iron stores for energy.',v:'62',u:'ng/mL',warn:0,spark:[6,6,7,7,7]},
    {n:'Magnesium',s:'Sleep, muscle and 300+ reactions.',v:'2.1',u:'mg/dL',warn:0,spark:[7,7,7,7,7]},
  ]},
  { name:'Hormones', sub:'Endocrine', icon:'M12 3a4 4 0 0 0-4 4c0 2 1.5 3 1.5 5a2.5 2.5 0 0 0 5 0c0-2 1.5-3 1.5-5a4 4 0 0 0-4-4zM10 19h4', cards:[
    {n:'Testosterone',s:'Drives energy, muscle and mood.',v:'520',u:'ng/dL',warn:0,spark:[7,7,8,8,9]},
    {n:'TSH',s:'Thyroid signal governing metabolism.',v:'2.1',u:'mIU/L',warn:0,spark:[5,5,5,5,5]},
    {n:'Cortisol',s:'How the body copes with stress.',v:'22.3',u:'µg/dL',warn:1,spark:[9,11,15,18,22]},
    {n:'DHEA-S',s:'Adrenal reserve, declines with age.',v:'240',u:'µg/dL',warn:0,spark:[9,8,8,7,7]},
  ]},
]
export function sparkPath(vals){
  const w=180,h=32,max=Math.max(...vals),min=Math.min(...vals),rng=(max-min)||1
  const pts=vals.map((v,i)=>[8+i*(w-16)/(vals.length-1),h-4-((v-min)/rng)*(h-9)])
  return { d: pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' '), last: pts[pts.length-1] }
}
