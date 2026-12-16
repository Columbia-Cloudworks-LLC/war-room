export interface Campaign {
  id: string;
  title: string;
  label: string;
  intro: string;
  cover: string;
  chapters: {
    battleId: string;
    title: string;
    photo?: string;
    /** Only events before the following decision, sourced to this chapter's historical outcome. */
    passage?: string;
  }[];
}

const expedition: Campaign = {
  id: 'terra-nova',
  label: 'British Antarctic Expedition · 1912',
  cover: 'terra_nova_1912/man-hauling-1911.jpg',
  intro: 'Take Captain Scott’s place at three moments on the journey.',
  title: "Scott's Last Expedition",
  chapters: [
    {
      battleId: 'terra_nova_pole_party_1912',
      title: 'Five for the Pole',
      photo: 'man-hauling-1911.jpg',
      passage: "The last supporting party turned back on 4 January. At the Pole, Scott’s five found the tent left by Amundsen’s party. Now they were heading home.",
    },
    {
      battleId: 'terra_nova_buckley_1912',
      title: 'The rocks under Mount Buckley',
      photo: 'buckley-island-wright-1911.jpg',
      passage: 'The party took Wilson’s specimens with them. Edgar Evans died on the night of 17 February. Four men continued north.',
    },
    {
      battleId: 'terra_nova_barrier_1912',
      title: 'The Barrier',
      photo: 'barrier-camp-wright-1911.jpg',
    },
  ],
};

export const campaigns: Campaign[] = [
  expedition,
  {
    id: 'verdun',
    title: 'Verdun',
    label: 'France · February–April 1916',
    cover: 'verdun_right_bank_1916/verdun-pont-chaussee-1910.jpg',
    intro: 'Hear Castelnau on the right bank of the Meuse, cross to Falkenhayn’s headquarters, then return to Pétain as the divisions need relief.',
    chapters: [
      { battleId: 'verdun_right_bank_1916', title: 'The right bank', passage: 'The French held the right bank. Accounts differ on the exact hour Castelnau gave the order.' },
      { battleId: 'verdun_west_bank_1916', title: 'West of the Meuse', passage: 'The fighting spread to the west bank on 6 March.' },
      { battleId: 'verdun_reliefs_1916', title: 'Reliefs and the Somme' },
    ],
  },
  {
    id: 'emu-war',
    title: 'The Emu War',
    label: 'Western Australia · 1932',
    cover: 'emu_war_deployment_1932/photo-wubin-bagged-wheat-1922.jpg',
    intro: 'Take George Pearce’s seat twice. First consider the wheat growers’ request for help, then return in December to weigh the results.',
    chapters: [
      { battleId: 'emu_war_deployment_1932', title: 'The farmers’ request', photo: 'photo-wubin-bagged-wheat-1922.jpg', passage: 'Major Meredith’s party began work near Campion on 2 November. The operation continued into December, with a break.' },
      { battleId: 'emu_war_recall_1932', title: 'The recall' },
    ],
  },
  {
    id: 'guadalcanal',
    title: 'Guadalcanal',
    label: 'Solomon Islands · August–November 1942',
    cover: 'guadalcanal_landing_1942/pagoda-hill-aug-1942.jpg',
    intro: 'Choose your starting side in each chapter. Across the Lines lets you hear both briefings and give both orders before seeing the historical choices.',
    chapters: [
      { battleId: 'guadalcanal_landing_1942', title: 'After Savo Island', passage: 'Work continued on the airfield. On 12 August the Marines went down to two meals a day.' },
      { battleId: 'tenaru_1942', title: 'The Tenaru (Ilu River)', passage: 'The fighting at the river mouth on 21 August ended with the loss of Ichiki’s first echelon.' },
      { battleId: 'edsons_ridge_1942', title: 'Edson’s Ridge', passage: 'The ridge and Henderson Field remained in American hands. Kawaguchi’s force withdrew west.' },
      { battleId: 'guadalcanal_naval_1942', title: 'The naval battle of November' },
    ],
  },
  {
    id: 'stalingrad',
    title: 'Stalingrad',
    label: 'Southern Russia · July 1942–January 1943',
    cover: 'stalingrad_city_1942/luftbild-stalingrad-1942-08-13.jpg',
    intro: 'Follow seven decisions from Operation Blue to the Soviet ultimatum. The journal moves between German and Soviet headquarters as the battle unfolds.',
    chapters: [
      { battleId: 'blau_split_1942', title: 'Operation Blue', passage: 'Hitler issued Directive No. 45 on 23 July, over the objections of the Chief of the Army General Staff, according to Hillgruber.' },
      { battleId: 'stalingrad_evacuation_1942', title: 'The factories and the city', passage: 'Yeremenko recalled Stalin refusing to discuss evacuation. He described his account of the reply as approximate.' },
      { battleId: 'stalingrad_city_1942', title: 'The last strips on the Volga', passage: 'By 17 October German troops had entered the Tractor Factory and taken the gun factory.' },
      { battleId: 'uranus_1942', title: 'Operation Uranus', passage: 'On 23 November the encirclement closed at Sovetsky.' },
      { battleId: 'stalingrad_airlift_1942', title: 'The airlift', passage: 'The airlift’s best day so far was 7 December, according to Forsyth.' },
      { battleId: 'winter_storm_1942', title: 'Winter Storm', passage: 'The relief effort stalled. Sixth Army remained in the pocket as December ended.' },
      { battleId: 'stalingrad_surrender_1943', title: 'The Soviet ultimatum' },
    ],
  },
];
