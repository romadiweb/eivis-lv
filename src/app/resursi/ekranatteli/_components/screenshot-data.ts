export type Screenshot = { id: string; title: string; description: string; category: string; tags: string[]; thumbnail: string; fullImage: string; alt: string; width: number; height: number; featured?: boolean };
const entries: [string,string,string,string,string[],number,number,boolean?][] = [
 ['overview','Viena darba vide. Svarīgākā informācija vienuviet.','Iestādes ikdienas informācija, notikumi, uzdevumi un citas nepieciešamās funkcijas pārskatāmā EIVIS darba vidē.','Pasniedzējiem',['pārskats','uzdevumi','kalendārs'],1795,870,true],
 ['planning','Nodarbību plānošana pārskatāmā grafikā.','Grupas, nodarbību laiki, pasniedzēji un telpas vienotā plānošanas skatā.','Mācību plānošana',['grupas','telpas','nodarbības'],1919,905,true],
 ['student-home','Studiju informācija studentam pieejamā vidē.','Kursi, grafiks, vērtējumi un citas studiju ikdienas iespējas vienuviet.','Studentiem',['sākums','kalendārs','termiņi'],3839,1915,true],
 ['journal','Pasniedzēja nodarbību pārskats.','Nodarbību un žurnāla informācija vienotā darba skatā.','Pasniedzējiem',['žurnāls','nodarbības'],1920,907],
 ['courses','Studiju kursi vienuviet.','Kursu saraksts un izvēlētā kursa vērtējumu informācija.','Studentiem',['studijas','kursi','vērtējumi'],3839,1915],
 ['schedule','Nedēļas plāns pārskatāmā skatā.','Nodarbību laiki, telpas un plānotie darbi studiju ikdienai.','Studentiem',['grafiks','nodarbības','mājasdarbi'],3839,1915],
 ['attendance','Apmeklējuma pārskats.','Apmeklējuma kopsavilkums un informācija par kavējumiem.','Studentiem',['kavējumi','apmeklējums'],3839,1915],
 ['progress','Studiju progress pārskatāmā veidā.','Studiju plāna izpilde, kredītpunkti un vēl nokārtojamie kursi.','Studentiem',['progress','kredītpunkti','plāns'],3839,1915],
 ['consultations','Konsultāciju iespējas studentam.','Pieejamās konsultācijas, to laiki un pārklāšanās ar nodarbībām.','Studentiem',['konsultācijas','pieteikšanās'],3839,1915],
 ['grade-review','Vērtējumu labošanas iespējas.','Pieteikumi un vērtējumu atlase labošanai vai uzlabošanai.','Studentiem',['vērtējumi','pieteikumi'],3839,1915],
 ['admissions','Uzņemšanas informācija pretendentam.','Programmas skats ar informāciju par uzņemšanas pieejamību.','Uzņemšana',['programmas','pretendenti'],859,683],
];
export const screenshots: Screenshot[] = entries.map(([id,title,description,category,tags,width,height,featured])=>({id,title,description,category,tags,width,height,featured,thumbnail:`/screenshots/${id}-thumb.webp`,fullImage:`/screenshots/${id}.webp`,alt:`EIVIS — ${title}`}));
