import type { TheaterId } from '../../../../types/briefing';
import { APULIA } from './apulia';
import { BELGIAN_BRABANT } from './belgianBrabant';
import { CARMEL_RIDGE } from './carmelRidge';
import { CENTRAL_EUROPE } from './centralEurope';
import { DON_VOLGA } from './donVolga';
import { EASTERN_FRONT } from './easternFront';
import { OCCUPIED_EUROPE } from './occupiedEurope';
import { ENGLISH_CHANNEL } from './englishChannel';
import { GUADALCANAL } from './guadalcanal';
import { ITALIA } from './italia';
import { NORMANDY_COAST } from './normandyCoast';
import { NORTH_CHINA_FRONTIER } from './northChinaFrontier';
import { ROSS_BARRIER_TO_POLE } from './rossBarrierToPole';
import { SOLOMON_ISLANDS } from './solomonIslands';
import { SOUTHERN_PENNSYLVANIA } from './southernPennsylvania';
import { SOUTHERN_RUSSIA } from './southernRussia';
import { STALINGRAD } from './stalingrad';
import { SUMER } from './sumer';
import { TOLLENSE_VALLEY } from './tollenseValley';
import { TROAD } from './troad';
import { HIROSHIMA_BAY } from './hiroshimaBay';
import { NORTHERN_KYUSHU } from './northernKyushu';
import { WESTERN_PACIFIC } from './westernPacific';
import { VERDUN } from './verdun';
import { WA_WHEATBELT } from './waWheatbelt';
import { ZULULAND_BORDER } from './zululandBorder';
import type { Basemap } from './types';

/** One entry per id in THEATER_IDS. Generate new ones with `npm run make:basemap`. */
export const BASEMAPS: Record<TheaterId, Basemap> = {
  ENGLISH_CHANNEL,
  BELGIAN_BRABANT,
  SOUTHERN_PENNSYLVANIA,
  APULIA,
  WA_WHEATBELT,
  GUADALCANAL,
  SOLOMON_ISLANDS,
  CENTRAL_EUROPE,
  EASTERN_FRONT,
  OCCUPIED_EUROPE,
  SOUTHERN_RUSSIA,
  DON_VOLGA,
  STALINGRAD,
  ZULULAND_BORDER,
  VERDUN,
  CARMEL_RIDGE,
  SUMER,
  TOLLENSE_VALLEY,
  ITALIA,
  TROAD,
  NORMANDY_COAST,
  NORTH_CHINA_FRONTIER,
  ROSS_BARRIER_TO_POLE,
  WESTERN_PACIFIC,
  HIROSHIMA_BAY,
  NORTHERN_KYUSHU,
};
export type { Basemap };
