import type {AudioManifest, EpisodeScript} from '../engine/types';
import pixelsAudio from './generated/how-pixels-make-a-screen.audio.json';
import pixelsScript from './how-pixels-make-a-screen.json';
import exagChargerAudio from './generated/exag-cheap-charger.audio.json';
import exagCharger from './exag-cheap-charger.json';
import exagNuclearAudio from './generated/exag-nuclear-earbuds.audio.json';
import exagNuclear from './exag-nuclear-earbuds.json';
import exagLightningAudio from './generated/exag-lightning-phone.audio.json';
import exagLightning from './exag-lightning-phone.json';
import exagCombineAudio from './generated/exag-combine-lawn.audio.json';
import exagCombine from './exag-combine-lawn.json';
import exagLn2Audio from './generated/exag-liquid-nitrogen-soda.audio.json';
import exagLn2 from './exag-liquid-nitrogen-soda.json';
import exagHurricaneAudio from './generated/exag-hurricane-hands.audio.json';
import exagHurricane from './exag-hurricane-hands.json';
import whatifInternetAudio from './generated/whatif-internet-day.audio.json';
import whatifInternet from './whatif-internet-day.json';
import whatifBatteryAudio from './generated/whatif-no-battery-phone.audio.json';
import whatifBattery from './whatif-no-battery-phone.json';
import whatifComputersAudio from './generated/whatif-computers-never-existed.audio.json';
import whatifComputers from './whatif-computers-never-existed.json';
import explWifiAudio from './generated/explainer-wifi-radio.audio.json';
import explWifi from './explainer-wifi-radio.json';
import explTouchAudio from './generated/explainer-touchscreen.audio.json';
import explTouch from './explainer-touchscreen.json';
import exagEmailAudio from './generated/exag-email-print-factory.audio.json';
import exagEmail from './exag-email-print-factory.json';
import exagWifiAudio from './generated/exag-wifi-satellite.audio.json';
import exagWifi from './exag-wifi-satellite.json';
import exagWindAudio from './generated/exag-watch-windfarm.audio.json';
import exagWind from './exag-watch-windfarm.json';
import exagArcticAudio from './generated/exag-phone-arctic.audio.json';
import exagArctic from './exag-phone-arctic.json';
import exagCarwashAudio from './generated/exag-screen-carwash.audio.json';
import exagCarwash from './exag-screen-carwash.json';
import exagPasswordAudio from './generated/exag-password-supercomputer.audio.json';
import exagPassword from './exag-password-supercomputer.json';
import whatifMorseAudio from './generated/whatif-morse-internet.audio.json';
import whatifMorse from './whatif-morse-internet.json';
import whatifDataAudio from './generated/whatif-data-instant.audio.json';
import whatifData from './whatif-data-instant.json';
import whatifMillionAudio from './generated/whatif-million-x-computer.audio.json';
import whatifMillion from './whatif-million-x-computer.json';
import explFingerAudio from './generated/explainer-fingerprint-sensor.audio.json';
import explFinger from './explainer-fingerprint-sensor.json';
import explCloudAudio from './generated/explainer-cloud-where.audio.json';
import explCloud from './explainer-cloud-where.json';
import exagPhoneSunAudio from './generated/exag-phone-sun.audio.json';
import exagPhoneSun from './exag-phone-sun.json';
import exagFridgeDcAudio from './generated/exag-fridge-datacenter.audio.json';
import exagFridgeDc from './exag-fridge-datacenter.json';
import exagTextTrainAudio from './generated/exag-text-train.audio.json';
import exagTextTrain from './exag-text-train.json';
import exagPage3dAudio from './generated/exag-page-3dprinter.audio.json';
import exagPage3d from './exag-page-3dprinter.json';
import exagToastVolcanoAudio from './generated/exag-toast-volcano.audio.json';
import exagToastVolcano from './exag-toast-volcano.json';
import exagBikeRocketAudio from './generated/exag-bike-rocket.audio.json';
import exagBikeRocket from './exag-bike-rocket.json';
import exagFlashlightFusionAudio from './generated/exag-flashlight-fusion.audio.json';
import exagFlashlightFusion from './exag-flashlight-fusion.json';
import exagAirbagPhoneAudio from './generated/exag-airbag-phone.audio.json';
import exagAirbagPhone from './exag-airbag-phone.json';
import whatifInfiniteBatteryAudio from './generated/whatif-infinite-battery.audio.json';
import whatifInfiniteBattery from './whatif-infinite-battery.json';
import whatifSeeWifiAudio from './generated/whatif-see-wifi.audio.json';
import whatifSeeWifi from './whatif-see-wifi.json';
import whatifHologramAudio from './generated/whatif-hologram-screens.audio.json';
import whatifHologram from './whatif-hologram-screens.json';
import whatifTiredAudio from './generated/whatif-tired-computers.audio.json';
import whatifTired from './whatif-tired-computers.json';
import explGpsAudio from './generated/explainer-gps.audio.json';
import explGps from './explainer-gps.json';
import explNfcAudio from './generated/explainer-nfc-tap.audio.json';
import explNfc from './explainer-nfc-tap.json';
import explSsdAudio from './generated/explainer-ssd-fast.audio.json';
import explSsd from './explainer-ssd-fast.json';

export type EpisodeEntry = {script: EpisodeScript; audio: AudioManifest};

const entry = (script: unknown, audio: unknown): EpisodeEntry => ({
  script: script as unknown as EpisodeScript,
  audio: audio as unknown as AudioManifest,
});

/**
 * Episode registry. To add an episode:
 *   1. copy an existing src/episodes/<slug>.json and edit it
 *   2. run `python3 scripts/tts.py <slug>` (writes src/episodes/generated/<slug>.audio.json)
 *   3. import both files here and add one line to EPISODES
 */
export const EPISODES: Record<string, EpisodeEntry> = {
  'how-pixels-make-a-screen': entry(pixelsScript, pixelsAudio),
  'exag-cheap-charger': entry(exagCharger, exagChargerAudio),
  'exag-nuclear-earbuds': entry(exagNuclear, exagNuclearAudio),
  'exag-lightning-phone': entry(exagLightning, exagLightningAudio),
  'exag-combine-lawn': entry(exagCombine, exagCombineAudio),
  'exag-liquid-nitrogen-soda': entry(exagLn2, exagLn2Audio),
  'exag-hurricane-hands': entry(exagHurricane, exagHurricaneAudio),
  'whatif-internet-day': entry(whatifInternet, whatifInternetAudio),
  'whatif-no-battery-phone': entry(whatifBattery, whatifBatteryAudio),
  'whatif-computers-never-existed': entry(whatifComputers, whatifComputersAudio),
  'explainer-wifi-radio': entry(explWifi, explWifiAudio),
  'explainer-touchscreen': entry(explTouch, explTouchAudio),
  'exag-email-print-factory': entry(exagEmail, exagEmailAudio),
  'exag-wifi-satellite': entry(exagWifi, exagWifiAudio),
  'exag-watch-windfarm': entry(exagWind, exagWindAudio),
  'exag-phone-arctic': entry(exagArctic, exagArcticAudio),
  'exag-screen-carwash': entry(exagCarwash, exagCarwashAudio),
  'exag-password-supercomputer': entry(exagPassword, exagPasswordAudio),
  'whatif-morse-internet': entry(whatifMorse, whatifMorseAudio),
  'whatif-data-instant': entry(whatifData, whatifDataAudio),
  'whatif-million-x-computer': entry(whatifMillion, whatifMillionAudio),
  'explainer-fingerprint-sensor': entry(explFinger, explFingerAudio),
  'explainer-cloud-where': entry(explCloud, explCloudAudio),
  'exag-phone-sun': entry(exagPhoneSun, exagPhoneSunAudio),
  'exag-fridge-datacenter': entry(exagFridgeDc, exagFridgeDcAudio),
  'exag-text-train': entry(exagTextTrain, exagTextTrainAudio),
  'exag-page-3dprinter': entry(exagPage3d, exagPage3dAudio),
  'exag-toast-volcano': entry(exagToastVolcano, exagToastVolcanoAudio),
  'exag-bike-rocket': entry(exagBikeRocket, exagBikeRocketAudio),
  'exag-flashlight-fusion': entry(exagFlashlightFusion, exagFlashlightFusionAudio),
  'exag-airbag-phone': entry(exagAirbagPhone, exagAirbagPhoneAudio),
  'whatif-infinite-battery': entry(whatifInfiniteBattery, whatifInfiniteBatteryAudio),
  'whatif-see-wifi': entry(whatifSeeWifi, whatifSeeWifiAudio),
  'whatif-hologram-screens': entry(whatifHologram, whatifHologramAudio),
  'whatif-tired-computers': entry(whatifTired, whatifTiredAudio),
  'explainer-gps': entry(explGps, explGpsAudio),
  'explainer-nfc-tap': entry(explNfc, explNfcAudio),
  'explainer-ssd-fast': entry(explSsd, explSsdAudio),
};

export const EPISODE_SLUGS = Object.keys(EPISODES);
