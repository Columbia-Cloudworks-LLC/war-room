"""Writes scouts/8-impact.json: the evidence for the replay's impact pass (November 2026): the Jews of each
country as the USHMM counts them, the shootings in the East, 1944, and coordinates for places the telling names.
Every quote is cut from the saved page text (texts/), so it is verbatim. Run from the repository root."""
import json, html, re
T='research/wannsee_1942__interior/texts/'; U='https://encyclopedia.ushmm.org/content/en/article/'
PAGES={'losses':('jewish-losses-during-the-holocaust-by-country','Jewish Losses during the Holocaust: By Country'),
 'babi':('kiev-and-babi-yar','Kyiv and Babyn Yar'),'kam':('kamenets-podolsk','Kamenets-Podolsk'),'kovno':('kovno','Kovno'),'riga':('riga','Riga'),
 'vilna':('vilna','Vilna'),'shoot':('mass-shootings-of-jews-during-the-holocaust','Mass Shootings of Jews during the Holocaust'),
 'num':('documenting-numbers-of-victims-of-the-holocaust-and-nazi-persecution','Documenting Numbers of Victims of the Holocaust and Nazi Persecution'),
 'kc':('killing-centers-an-overview','Killing Centers: An Overview'),'hun':('hungary-after-the-german-occupation','The Holocaust in Hungary'),
 'lodz':('lodz','Lodz'),'lib':('liberation-of-nazi-camps','Liberation of Nazi Camps'),'traw':('trawniki','Trawniki'),
 'chelmno':('chelmno','Chelmno'),'reinhard':('operation-reinhard-einsatz-reinhard','Operation Reinhard'),'treblinka':('treblinka','Treblinka'),'minsk':('minsk','Minsk')}
import subprocess,os
def text(k):
    f=T+PAGES[k][0]+'.txt'
    if k=='losses': f=T+'losses.txt'
    if not os.path.exists(f) or os.path.getsize(f)==0:
        open(f,'w').write(subprocess.run(['npm','run','-s','fetch','--',U+PAGES[k][0],'--text'],capture_output=True,text=True).stdout)
    return html.unescape(open(f).read()).replace('\xa0',' ')
def q(k,needle):
    t=text(k); assert needle in t,(k,needle); return dict(url=U+PAGES[k][0],quote=needle)
claims=[]
def claim(txt,ev,coords=None,loc=None):
    c=dict(topic='GROUND_TRUTH',timeframe='HINDSIGHT',text=txt,evidence=ev)
    if coords: c['coordinates']=dict(lat=coords[0],lon=coords[1]); ev[0]['locator']=loc
    claims.append(c)
# --- the Jews of each country, before and the dead
for key,name,head,pop,dead,poptxt,deadtxt in [
 ('poland','Poland','Poland','Jewish population of Poland in 1937: 3,350,000','Deaths: 2,770,000–3,000,000','3,350,000 in 1937','2,770,000 to 3,000,000'),
 ('ussr','the Soviet Union','Soviet Union','Jewish population of the Soviet Union in 1939: 3,028,538','Deaths: approximately 1,340,000','3,028,538 in 1939','approximately 1,340,000'),
 ('hungary','Hungary in its borders of 1941','Hungary (borders of 1941)','Jewish population: 825,007','Deaths: 564,507','825,007','564,507'),
 ('romania','Romania','Romania','Jewish population of Romania in 1930: 756,930','Deaths: 211,214–260,000','756,930 in 1930','211,214 to 260,000'),
 ('germany','Germany','Germany','Jewish population of Germany in 1939: 237,723','Deaths: 165,200','237,723 in 1939','165,200'),
 ('austria','Austria','Austria','Jewish population of Austria in 1938: 185,026','Deaths: 65,459','185,026 in 1938','65,459'),
 ('bohemia','Bohemia and Moravia','Bohemia-Moravia','Jewish population in 1930: 117,551','Deaths: 77,297','117,551 in 1930','77,297'),
 ('slovakia','Slovakia','Slovakia','Jewish population in 1940: 88,951','Deaths: approximately 60,000','88,951 in 1940','approximately 60,000'),
 ('lithuania','Lithuania','Lithuania','Jewish population of Lithuania in 1937: 153,000','Deaths: 130,000','153,000 in 1937','130,000'),
 ('latvia','Latvia','Latvia','Jewish population of Latvia in 1939: 93,479','Deaths: 70,000','93,479 in 1939','70,000'),
 ('netherlands','the Netherlands','Netherlands','Jewish population of the Netherlands in May 1940: 140,245','Deaths: 102,000','140,245 in May 1940','102,000'),
 ('france','France','France','Jewish population of France in 1937: 300,000–330,000','Deaths: 72,900–74,000','300,000 to 330,000 in 1937','72,900 to 74,000'),
 ('belgium','Belgium','Belgium','Jewish population of Belgium in 1939: 90,000','Deaths: 24,387','90,000 in 1939','24,387'),
 ('greece','Greece','Greece','Jewish population of Greece in 1941: 71,611','Deaths: 58,800–65,000','71,611 in 1941','58,800 to 65,000'),
 ('yugoslavia','Yugoslavia','Yugoslavia','Jewish population of Yugoslavia in 1941: 82,242','Deaths: 67,228','82,242 in 1941','67,228'),
 ('italy','Italy','Italy','Jewish population of Italy in 1938: 58,412','Deaths: 7,858','58,412 in 1938','7,858')]:
    a=q('losses',pop); b=q('losses',dead); a['locator']=b['locator']=f'under the heading "{head}"'
    claims.append(dict(topic='GROUND_TRUTH',timeframe='HINDSIGHT',key=key,text=f"The USHMM's country-by-country estimates give the Jewish population of {name} as {poptxt} and the deaths in the Holocaust as {deadtxt}; it calls all its figures estimates, subject to change.",evidence=[a,b,q('losses','All figures are estimates and subject to change with the discovery of new documentation.')]))
# --- the totals
claim("The USHMM states that six million Jews died in the Holocaust, a number calculated from Nazi German documents and prewar and postwar demographic data.",[q('num','In total, six million Jews died in the Holocaust.'),q('num','This number is calculated based on Nazi German documents and prewar and postwar demographic data.')])
claim("The USHMM states that of the six million Jews murdered, approximately 2.7 million were murdered in the five killing centres.",[q('kc','approximately 2.7 million Jewish men, women, and children were murdered in the killing centers')])
claim("The USHMM states that as many as 2 million Jews were murdered in mass shootings and associated massacres in territory seized from Soviet forces, almost one third of the six million.",[q('shoot','As many as 2 million Jews were murdered in these mass shootings and associated massacres.'),q('shoot','Almost one third of the six million Holocaust victims were murdered in mass shootings.')])
claim("The USHMM states that Majdanek, once counted by many scholars as a sixth killing centre, is on newer research usually classified as a concentration camp.",[q('kc','However, based on newer research, Majdanek is usually classified as a concentration camp')])
# --- shootings before the meeting
claim("The USHMM states that on 29 and 30 September 1941, at the ravine of Babyn Yar (Babi Yar) just outside Kyiv, SS and German police units and their auxiliaries shot 33,771 Jews, the number given in reports sent to the Einsatzgruppen headquarters in Berlin.",[q('babi','According to reports sent to the Einsatzgruppen headquarters in Berlin, 33,771 Jews were massacred during this two-day period.'),q('babi','It occurred on September 29–30, 1941.')],(50.4757421,30.4575597),'coordinates: Nominatim, OSM node 420523470, the Menorah memorial at Babyn Yar, Kyiv')
claim("The USHMM states that between 26 and 28 August 1941 Einsatzgruppen detachments and troops under SS General Friedrich Jeckeln murdered 23,600 Jews at Kamenets-Podolsk, by Jeckeln's own report: Jews deported there and local Jews.",[q('kam',"According to Jeckeln's report, a total of 23,600 Jews were massacred in this action"),q('kam','carried out mass killings of the Jewish deportees as well as the local Jewish population')],(48.6781294,26.5854027),"coordinates: Nominatim, OSM relation 2202756, the town of Kamianets-Podilskyi")
claim("The USHMM states that on 28 October 1941 the Germans selected more than 9,200 Jews of the Kovno ghetto, nearly 4,300 of them children, and that on 29 October German and Lithuanian police units took them to the Ninth Fort and shot them into pits.",[q('kovno','From morning to evening, the Germans selected more than 9,200 Jews for murder.'),q('kovno','Nearly 4,300 of the victims were children.'),q('kovno','Once at the Ninth Fort, they shot the victims into pits.')],(54.9453887,23.8708311),'coordinates: Nominatim, OSM way 72209380, IX Fortas, Kaunas')
claim("The USHMM states that over three days in November and December 1941 at least 25,000 Jews from the Riga ghetto were shot in the Rumbula Forest.",[q('riga','Over three days in November and December 1941 alone, at least 25,000 Jews from the Riga ghetto were shot in the Rumbula Forest.')],(56.8854824,24.2458016),'coordinates: Nominatim, OSM node 5136401878, the memorial at Rumbula, Riga')
claim("The USHMM states that by the end of 1941 the Einsatzgruppen had killed about 40,000 Jews at Ponary, a forest eight miles outside Vilna.",[q('vilna','By the end of 1941, the Einsatzgruppen had killed about 40,000 Jews in Ponary.'),q('vilna','at Ponary forest, eight miles outside Vilna')],(54.6274556,25.1628421),'coordinates: Nominatim, OSM relation 9693171, Panerių memorialas, Vilnius')
# --- 1944 and the end
claim("The USHMM states that between 15 May and 9 July 1944 approximately 437,000 Jews were deported from Hungary on 147 trains, about 420,000 of them to the Auschwitz-Birkenau killing centre.",[q('hun','Between May 15 and July 9, 1944, approximately 437,000 Jews were deported from Hungary on 147 trains.'),q('hun','About 420,000 of them were sent to the Auschwitz-Birkenau killing center.')],(47.4978789,19.0402383),'coordinates: Nominatim, OSM relation 1244004, Budapest (the capital, as the point for the country)')
claim("The USHMM states that the Łódź ghetto, the last remaining in German-occupied Poland, held approximately 75,000 Jews in May 1944; that in June and July 1944 about 7,000 were sent to Chełmno; and that in August 1944 the Germans deported almost all the survivors to Auschwitz-Birkenau.",[q('lodz','with a population of approximately 75,000 Jews in May 1944'),q('lodz','and about 7,000 Jews were sent to Chełmno'),q('lodz','The Germans deported almost all of the surviving ghetto residents to the Auschwitz-Birkenau killing center in August 1944.')])
claim("The USHMM states that Soviet troops first arrived at Majdanek during the night of 22 to 23 July 1944, the first major Nazi camp to be liberated.",[q('lib','Soviet troops first arrived at Majdanek during the night of July 22–23 and captured Lublin on July 24.'),q('lib','The first major Nazi camp to be liberated was Majdanek, located in Lublin, Poland.')])
claim("The USHMM states that Soviet troops liberated Auschwitz on 27 January 1945.",[q('lib','on January 27, 1945, Soviet troops liberated Auschwitz')])
claim("The USHMM states that on 3 November 1943, in Operation Harvest Festival, SS and police units shot at least 6,000 Jewish inmates of Trawniki and Dorohucza.",[q('traw','SS and police units shot at least 6,000 Jewish inmates of Trawniki and Dorohucza on November 3, 1943')],(51.1351853,22.9971028),'coordinates: Nominatim, OSM relation 5405438, the village of Trawniki')
# --- places the telling names, for the chart
claim("Koło, the town the first transport to Chełmno came from, is a town near Chełmno.",[q('chelmno','from the nearby town of Koło')],(52.2019866,18.6359912),'coordinates: Nominatim, OSM relation 2859100, the town of Koło')
claim("Poniatowa was one of the labour camps of Operation Harvest Festival.",[q('reinhard','in the labor camps of Lublin-Majdanek, Trawniki, and Poniatowa')],(51.19298,22.06505),'coordinates: Nominatim, OSM relation 3126672, the town of Poniatowa')
json.dump(dict(sources=[dict(url=U+v[0],title=v[1],publisher='United States Holocaust Memorial Museum, Holocaust Encyclopedia',kind='INSTITUTIONAL') for v in PAGES.values()],claims=claims,notFound=[
 "A sourced count of Jews murdered by shooting up to 20 January 1942 as one figure: the USHMM pages read give totals for the whole war only.",
 "A dated, per-country series of Jews alive during the war: no source read gives one; the replay's falling counts are this project's subtraction of sourced numbers from the USHMM's prewar counts.",
 "The USHMM's Slovakia and Ponary articles returned HTTP 504 on the day; Ponary is sourced from the Vilna article."]),open('research/wannsee_1942__interior/scouts/8-impact.json','w'),indent=1,ensure_ascii=False)
print(len(claims),'claims')
