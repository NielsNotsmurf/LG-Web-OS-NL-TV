/*
 * Zendercatalogus. streamUrl wordt gevuld met een rechtstreeks afspeelbare
 * stream-URL zodra een toegestane en technisch compatibele bron is bevestigd.
 * Gebruik HLS (.m3u8) of een webOS-ondersteund mediaformaat.
 */
window.TV_CHANNELS = [
  ["npo-1", "NPO 1", "Landelijk", "Publieke omroep"],
  ["npo-2", "NPO 2", "Landelijk", "Publieke omroep"],
  ["npo-3", "NPO 3", "Landelijk", "Publieke omroep"],
  ["sbs6", "SBS6", "Landelijk", "Talpa-zender"],
  ["net5", "Net5", "Landelijk", "Talpa-zender"],
  ["veronica", "Veronica", "Landelijk", "Talpa-zender"],
  ["sbs9", "SBS9", "Landelijk", "Talpa-zender"],
  ["omrop-fryslan", "Omrop Fryslân", "Regionaal", "Regionale publieke omroep"],
  ["rtv-noord", "RTV Noord", "Regionaal", "Regionale publieke omroep"],
  ["rtv-drenthe", "RTV Drenthe", "Regionaal", "Regionale publieke omroep"],
  ["rtv-oost", "RTV Oost", "Regionaal", "Regionale publieke omroep"],
  ["omroep-gelderland", "Omroep Gelderland", "Regionaal", "Regionale publieke omroep"],
  ["rtv-utrecht", "RTV Utrecht", "Regionaal", "Regionale publieke omroep"],
  ["omroep-flevoland", "Omroep Flevoland", "Regionaal", "Regionale publieke omroep"],
  ["nh-nieuws", "NH Nieuws", "Regionaal", "Regionale publieke omroep"],
  ["rtv-rijnmond", "RTV Rijnmond", "Regionaal", "Regionale publieke omroep"],
  ["omroep-west", "Omroep West", "Regionaal", "Regionale publieke omroep"],
  ["omroep-zeeland", "Omroep Zeeland", "Regionaal", "Regionale publieke omroep"],
  ["omroep-brabant", "Omroep Brabant", "Regionaal", "Regionale publieke omroep"],
  ["l1", "L1", "Regionaal", "Regionale publieke omroep"]
].map(([id, name, group, description]) => ({
  id,
  name,
  group,
  description,
  streamUrl: null
}));
