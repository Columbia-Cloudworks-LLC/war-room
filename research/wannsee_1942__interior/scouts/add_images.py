"""Adds the archive images of the impact pass (November 2026) to the dossier as sources and LOW catalogue claims
(x_...), and writes research/wannsee_1942__interior/exhibits.json. Quotes are the Commons file pages' own words.
Run once from the repository root; it is idempotent."""
import json
B='research/wannsee_1942__interior/'; d=json.load(open(B+'dossier.json'))
C='https://commons.wikimedia.org/wiki/File:'
PD_US='This work is in the public domain in the United States because it meets three requirements:'
IMGS=[ # id, file, w, h, kind, page, licence quote, description quote (or None), title, caption, dated, credit, licence words
 ('doc_protocol_table','doc-protocol-table.jpg',1280,960,'DOCUMENT','Wannsee_Conference_-_List_of_Jews_in_European_countries.JPG',
  'This work has been released into the public domain by its author, Adam Carr at English Wikipedia. This applies worldwide.',None,
  'The table in the minutes, on show at the villa','Page 6 of the minutes, the table of Jews by country that ends "over 11,000,000", in a display case at the House of the Wannsee Conference with a translation beside it. A visitor\'s photograph, as its Wikimedia Commons record describes it: "List of Jews in European countries".',
  'photographed 2006 (the page: January 1942)','Photograph by Adam Carr, via Wikimedia Commons','Public domain (released by its author)'),
 ('photo_babi_yar_1941','photo-babi-yar-1941.jpg',1280,1167,'PHOTOGRAPH','Babi_Yar_massacre,_1941_(H%C3%A4hle)_06.jpg',
  "This work is in the public domain in its country of origin and other countries and areas where the copyright term is the author's life plus 80 years or fewer.",'Место расстрелов в Бабьем Яру, Киев.',
  'Babyn Yar, 1941: what the murdered left','Clothing, shoes and photographs on the ground at Babyn Yar, Kyiv. A colour photograph by Johannes Hähle, a German military photographer; its Wikimedia Commons record captions it "the place of the shootings at Babi Yar, Kiev" and dates it 29 to 30 September 1941.',
  '29 to 30 September 1941, by its catalogue record','Johannes Hähle; Hamburger Institut für Sozialforschung, via Wikimedia Commons','Public domain (author died more than 80 years ago)'),
 ('photo_ivanhorod_1942','photo-ivanhorod-1942.jpg',1280,883,'PHOTOGRAPH','Einsatzgruppen_murder_Jews_in_Ivanhorod,_Ukraine,_1942.jpg',
  PD_US,'Ukraine 1942 - Executions of Jews by German army mobile killing units (Einsatzgruppen) near Ivangorod Ukraine',
  'A shooting near Ivanhorod, Ukraine, 1942','A German soldier aims his rifle at a woman holding a child; others lie or crouch by a pit. Its Wikimedia Commons record: "Executions of Jews by German army mobile killing units (Einsatzgruppen) near Ivangorod Ukraine", a print posted home from the Eastern Front and intercepted in Warsaw by the Polish resistance.',
  '1942','Photographer unknown; first published in Poland in 1959, via Wikimedia Commons','Public domain'),
 ('photo_umschlagplatz_1942','photo-umschlagplatz-1942.jpg',1280,863,'PHOTOGRAPH','Umschlagplatz_loading_(2).jpg',
  PD_US,'Umschlagplatz przy ul. Stawki w Warszawie. Deportacja mieszkańców warszawskiego getta do obozu zagłady w Treblince. Zdjęcie wykonane podczas tzw. Wielkiej Akcji w lecie 1942 roku.',
  'The Umschlagplatz, Warsaw, summer 1942','People of the Warsaw ghetto are loaded into goods wagons at the Umschlagplatz on Stawki Street, for Treblinka. Its Wikimedia Commons record dates it to the great deportation of summer 1942.',
  'summer 1942','Photographer unknown, via Wikimedia Commons','Public domain'),
 ('photo_westerbork_train','photo-westerbork-train.jpg',960,654,'PHOTOGRAPH','Westerbork,_Netherlands,_Jews_boarding_a_deportation_train_to_Auschwitz.jpg',
  "The author died in 1945, so this work is in the public domain in its country of origin and other countries and areas where the copyright term is the author's life plus 80 years or fewer.",'Westerbork, Netherlands, Jews boarding a deportation train to Auschwitz.',
  'Westerbork: a deportation train','Jews with their bundles beside a train at the Westerbork camp. Its Wikimedia Commons record: "Jews boarding a deportation train to Auschwitz", from the personal album of the camp commander Albert Konrad Gemmeker, 1942 to 1943. The photographer, Rudolf Breslauer, was a prisoner and was murdered.',
  '1942 to 1943','Rudolf Breslauer, via Wikimedia Commons','Public domain (author died in 1945)'),
 ('photo_birkenau_ramp_1944','photo-birkenau-ramp-1944.jpg',1280,857,'PHOTOGRAPH','Selection_on_the_ramp_at_Auschwitz-Birkenau,_1944_(Auschwitz_Album)_1b.jpg',
  'Yad Vashem regards the Auschwitz Album images as in the public domain,','"Selection" of Hungarian Jews on the ramp at Auschwitz-II-Birkenau in German-occupied Poland, May/June 1944, during the final phase of the Holocaust. Jews were sent either to work or to the gas chamber.',
  'The ramp at Birkenau, May or June 1944','Jews from Hungary on the ramp at Auschwitz-Birkenau as SS men divide them: to work, or to the gas chamber. From the album of photographs taken by the SS, known as the Auschwitz Album.',
  'May or June 1944','SS photographers (attributed to Bernhard Walter); Auschwitz Album, Yad Vashem, via Wikimedia Commons','Public domain (as Yad Vashem regards the album)'),
 ('photo_stroop_1943','photo-stroop-1943.jpg',1280,909,'PHOTOGRAPH','Stroop_Report_-_Warsaw_Ghetto_Uprising_06b.jpg',
  PD_US,'Mit Gewalt aus Bunkern hervorgeholt',
  'Warsaw, April or May 1943: from the SS commander\'s own report','Women and children with their hands raised, among them a small boy, are driven out at gunpoint during the ghetto rising. The SS report on its destruction captions the photograph "Mit Gewalt aus Bunkern hervorgeholt": pulled from bunkers by force.',
  '19 April to 16 May 1943','Stroop Report (photographer unknown), via Wikimedia Commons','Public domain'),
 ('doc_hoefle_telegram','doc-hoefle-telegram.jpg',1280,1103,'DOCUMENT','The_Hoefle_Telegram.jpg',
  'This image is in the public domain according to German copyright law because it is part of a statute, ordinance, official decree or judgment (official work) issued by a German authority or court (§ 5 Abs.1 UrhG).','Extract of a larger coded telegram reporting on movements of Jews to death and concentration camps (catalogue reference HW 16/23)',
  'The Höfle telegram, as British codebreakers typed it','The decoded radio messages of 11 January 1943. Message 13/15, from Höfle in Lublin, gives arrivals to 31 December 1942 under four letters, L, B, S and T, and the total 1274166.',
  '11 January 1943','The National Archives (UK), HW 16/23, via Wikimedia Commons','Public domain'),
 ('photo_auschwitz_children_1945','photo-auschwitz-children-1945.jpg',1280,919,'PHOTOGRAPH','Child_survivors_of_Auschwitz.jpeg',
  'This work has been released into the public domain by its author, United States Holocaust Memorial Museum, courtesy of Belarussian State Archive of Documentary Film and Photography. This applies worldwide.',None,
  'Children behind the wire at Auschwitz, 1945','Children who lived, in adult prisoners\' jackets, behind barbed wire. A still from the film made by the Soviet film unit of the First Ukrainian Front, shot over some months from 27 January 1945, as its catalogue record says.',
  '1945','Alexander Voronzow and others; USHMM, courtesy of the Belarussian State Archive of Documentary Film and Photography, via Wikimedia Commons','Public domain'),
 ('photo_drancy_1941','photo-drancy-1941.jpg',500,335,'PHOTOGRAPH','Bundesarchiv_Bild_183-B10919,_Frankreich,_Internierungslager_Drancy.jpg',
  'This file is licensed under the Creative Commons Attribution-Share Alike 3.0 Germany license.','Im besetzten Gebiet. (Frankreich) Festnahme von Juden in Paris. Eingang zum Lager.',
  'The camp at Drancy, August 1941','Arrested Jews in the yard of the camp at Drancy, a French policeman at the gate. The German propaganda caption reads: "In the occupied territory. (France) Arrest of Jews in Paris. Entrance to the camp."',
  'August 1941','Bundesarchiv, Bild 183-B10919 / Wisch, via Wikimedia Commons','CC BY-SA 3.0 de'),
 ('photo_eichmann_trial_1961','photo-eichmann-trial-1961.jpg',960,1280,'PHOTOGRAPH','Adolf_Eichmann_at_Trial1961.jpg',
  'This work or image is now in the public domain because its term of copyright has expired in Israel',"NAZI WAR CRIMINAL ADOLF EICHMANN SITTING IN A GLASS CELL, AT HIS TRIAL AT BEIT HA'AM IN JERUSALEM.",
  'Eichmann in the glass booth, Jerusalem, 1961','Adolf Eichmann in the glass cell at his trial in the Beit Ha\'am, Jerusalem, as the Israeli Government Press Office captions the photograph.',
  '5 April 1961, by its catalogue record','Israel Government Press Office, National Photo Collection (D482-067), via Wikimedia Commons','Public domain (copyright expired in Israel)'),
]
info=[json.loads(l[len('dossier source: '):]) for l in open(B+'archive-info.txt') if l.startswith('dossier source: ')]
byurl={s['url']:s for s in info}
have={s['url']:s['sourceId'] for s in d['sources']}; cids={c['claimId'] for c in d['claims']}
ex=[]
for (eid,f,w,h,kind,page,lic,desc,title,cap,dated,credit,licw) in IMGS:
    url=C+page; src=byurl.get(url) or dict(sourceId='commons_'+eid, title=title+': Wikimedia Commons file page', url=url, publisher='Wikimedia Commons', kind='INSTITUTIONAL')
    if url not in have: d['sources'].append(src); have[url]=src['sourceId']
    sid=have[url]; cid='x_'+eid
    ev=[dict(sourceId=sid,quote=lic,locator='Commons file page, licence section')]
    if desc: ev.append(dict(sourceId=sid,quote=desc,locator='Commons file page, description'))
    if cid not in cids:
        d['claims'].append(dict(claimId=cid,topic='SETTING',timeframe='HINDSIGHT',text=f'Archive image "{title}": Wikimedia Commons file page {url}; dated {dated}; credit: {credit}; licence: {licw}.',evidence=ev,risk='LOW',status='SOURCED'))
    ex.append(dict(exhibitId=eid,kind=kind,provenance='ARCHIVAL',title=title,caption=cap,dated=dated,afterTheFact=eid not in ('photo_babi_yar_1941','photo_drancy_1941'),
        image=dict(file='exhibits/wannsee_1942/'+f,width=w,height=h,credit=credit,license=licw,pageUrl=url),sourceIds=[sid]))
json.dump(d,open(B+'dossier.json','w'),indent=1,ensure_ascii=False)
json.dump(ex,open(B+'exhibits.json','w'),indent=1,ensure_ascii=False)
print(len(ex),'exhibits')
