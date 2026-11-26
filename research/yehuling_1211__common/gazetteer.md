# NORTH_CHINA_FRONTIER gazetteer (Yehuling, 1211)

One spelling and one coordinate per place, for both briefings, their staging and their replays.
Coordinates are OpenStreetMap objects of the MODERN place a source ties the old one to; the claim
ids are in both dossiers (identical ids). "Fix" says how far the point can be trusted. A place
marked LOOSE is never a point on the chart: plot a ZONE with the radius given, or speak of it only.

| Name in the briefings | Characters | Modern place | Lat | Lon | OSM object | Claims | Fix |
|---|---|---|---|---|---|---|---|
| Fuzhou | 撫州 (柔遠, 燕子城) | Zhangbei town, Hebei | 41.1482 | 114.7163 | node (Zhangbei seat, from scout S1/G1) | c436, c437 | town-level: Yuan shi makes Xinghe the successor of Fuzhou; Zhai Fei (2024) says Zhangbei old town |
| Yehuling | 野狐嶺 | the ridge between Zhangbei and Wanquan | 41.0171 | 114.7333 | node/5132201325 (modern "Yehuling" interchange) | c257, c447 | APPROXIMATE to about 10 km along the ridge (a second modern "Yehuling" node lies at 41.0110, 114.6392): plot as a ZONE of radius 6 km or a FRONT along the ridge |
| Huan'erzui | 獾兒觜 / 獾兒嘴 | on the Yehuling ridge | - | - | - | (Xinhua 2023 only) | LOOSE: no citable fix. Speak of it as "at Huan'erzui, on the ridge"; never a separate point from the Yehuling zone |
| Xuanping | 宣平 | Zuowei town (the Ming Wanquan Left Guard) | 40.6790 | 114.6966 | node/2351092169 | c256, c453 | town-level by the Ming shi's chain. NOTE: scout claims c256/c453 carry 40.7660, 114.7316, the scout's own node for the same identification: use the Zuowei town node here and say "approximate" |
| Huihebao | 會河堡 (澮河, 會河川, 會合堡) | west of Xuanping | - | - | - | c256 | LOOSE: the Ming shi says only "west of the Left Guard". ZONE centred 40.68, 114.60, radius 8 km, labelled as approximate; Tu Ji (1934) takes the Hui river for today's Yang river |
| Wanquan | 萬全右衛 (Ming) | Wanquan town | 40.8597 | 114.7318 | node/5026028328 | c257 | modern town; a Ming name, do not use in transcripts before the gate except as "the foot of the ridge" |
| Xuande | 宣德 | Xuanhua | 40.6067 | 115.0722 | relation/5659835 (district centroid) | c258 | approximate (centroid of the district; the old city is within about 3 km) |
| Dexing | 德興府 | Zhuolu | 40.3812 | 115.1905 | node/244082509 | c260, c452 | the project's inference from the Ming shi's chain and a shared mountain name: say "approximate" |
| Juyong pass | 居庸關 | Juyongguan | 40.2994 | 116.0604 | node/7843554046 (railway stop) | c254, c259 | approximate to a few km |
| Zhongdu | 中都 | Beijing (the Jin capital lay in today's south-west city) | 39.9057 | 116.3913 | relation/912940 (city point) | (no claim locates the Jin city: label only) | city-level only |
| Western Capital | 西京 (大同府) | Datong | 40.0923 | 113.2953 | relation/3008552 | c253 | city-level |
| Huanzhou | 桓州 | Silangcheng, Zhenglan Banner | 42.2718 | 115.9835 | (site, from the Ifeng report) | c439, c440 | WEAK: one local official in a news report. ZONE radius 10 km, or off the chart |
| Changzhou | 昌州 | Baochang town (Taibus Banner) or Jiulian cheng (Guyuan) | 41.8886 / 41.5604 | 115.2784 / 114.9879 | node/8451903948 / Jiulian town node | c444, c445 | DISPUTED between two candidates 45 km apart: ZONE centred 41.72, 115.13, radius 30 km, or spoken of only |
| Wushabao, Wuyueying | 烏沙堡, 烏月營 | - | - | - | - | - | LOOSE: no citable site. Spoken of ("the frontier forts beyond Fuzhou"), never plotted as a point |
| Shuozhou | 朔州 | Shuozhou | 39.5927 | 112.5413 | relation/3008553 | c253 | city-level; just off the frame's south-west corner |

Rivers (none is on the chart until the OpenStreetMap extract arrives; names for speech):
the Yang river (洋河, north of Xuanping, flowing east to the Sanggan: Ming shi, c256/c447), the
Sanggan (桑乾), the Shandian river by Huanzhou (閃電河, upper Luan: c440).

Distances the sources give: Xinghe (Fuzhou) to Yehuling 30 li; Desheng kou to Xuanping 14 li;
Xuanping to Shunning (Xuande) 50 li (Zhou Boqi, 1352; see his claims in the dossier). Do not convert li.

## Checked against the local gazetteer (`npm run -s gaz -- find NORTH_CHINA_FRONTIER "<name>"`, extract china-261125)
| Modern place | Lat | Lon | OSM object | Use |
|---|---|---|---|---|
| 张北县 Zhangbei (county seat) | 41.148231 | 114.716314 | node/2511292494 place=city | Fuzhou |
| 膳房堡乡 Shanfangbu | 40.959427 | 114.726220 | node/5102752448 place=town | Bretschneider (1888) puts Yehuling "five li north" of the Shanfangpu gate: the pass lies between this point and the interchange node 6 km to its north |
| 万全区 Wanquan | 40.765982 | 114.731598 | node/6416740084 place=city | the modern district seat (the scouts' c256/c453 point); NOT the Ming Left Guard |
| 左卫镇 Zuowei | 40.678983 | 114.696561 | node/2351092169 place=town | Xuanping (the Ming Wanquan Left Guard) |
| 宣化区 Xuanhua | 40.606722 | 115.072195 | node/244084928 place=city | Xuande |
| 涿鹿县 Zhuolu | 40.381158 | 115.190505 | node/244082509 place=city | Dexing |
| 九连城镇 Jiuliancheng | 41.560419 | 114.987910 | node/4011080482 place=town | Changzhou candidate 2 |
| 四郎城嘎查 Silangcheng | 42.271839 | 115.983539 | node/8448042760 place=village | Huanzhou (weak) |
| 居庸关村 Juyongguan village | 40.284441 | 116.070271 | node/6405983372 place=village | Juyong pass (2 km from the railway-stop node used above) |
| 怀来县 Huailai (modern seat; the old town is under Guanting reservoir) | 40.413611 | 115.511545 | node/3968286788 | label only, with that caveat |
