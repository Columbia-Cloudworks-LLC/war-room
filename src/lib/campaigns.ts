export interface Campaign {
  id: string;
  title: string;
  chapters: {
    file: string;
    title: string;
    photo: string;
    /** Only events before the following decision, sourced to this chapter's historical outcome. */
    passage?: string;
  }[];
}

export const expedition: Campaign = {
  id: 'terra-nova',
  title: "Scott's Last Expedition",
  chapters: [
    {
      file: 'terra_nova_pole_party_1912__british.json',
      title: 'Five for the Pole',
      photo: 'man-hauling-1911.jpg',
      passage: "The last supporting party turned back on 4 January. At the Pole, Scott’s five found the tent left by Amundsen’s party. Now they were heading home.",
    },
    {
      file: 'terra_nova_buckley_1912__british.json',
      title: 'The rocks under Mount Buckley',
      photo: 'buckley-island-wright-1911.jpg',
      passage: 'The party took Wilson’s specimens with them. Edgar Evans died on the night of 17 February. Four men continued north.',
    },
    {
      file: 'terra_nova_barrier_1912__british.json',
      title: 'The Barrier',
      photo: 'barrier-camp-wright-1911.jpg',
    },
  ],
};
