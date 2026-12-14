/*
 * Direct HLS endpoints gathered from the public IPTV-Global Netherlands
 * playlist (community-maintained, not broadcaster-verified).
 * These are initial candidates for private playback testing; availability,
 * codecs, geo restrictions and permission can change. No NPO URLs are added:
 * NPO states its streams cannot be embedded in third-party pages/apps.
 */
const regionalStreams = {
  "omrop-fryslan": "https://d3pvma9xb2775h.cloudfront.net/live/omropfryslan/stream04/index.m3u8",
  "rtv-noord": "https://media.rtvnoord.nl/live/rtvnoord/tv/3e8fe3c1-0868-49b0-b2f3-7dd6eb30651f/index.m3u8",
  "rtv-drenthe": "https://cdn.rtvdrenthe.nl/live/rtvdrenthe/tv/1080p/prog_index.m3u8",
  "rtv-oost": "https://mediacdn.rtvoost.nl/live/rtvoost/tv-oost/index.m3u8",
  "omroep-gelderland": "http://web.omroepgelderland.nl/live/livetv.m3u8",
  "rtv-utrecht": "http://media.rtvutrecht.nl/live/rtvutrecht/rtvutrecht/index.m3u8",
  "omroep-flevoland": "https://d5ms27yy6exnf.cloudfront.net/live/omroepflevoland/tv/index.m3u8",
  "nh-nieuws": "https://rrr.sz.xlcdn.com/?account=nhnieuws&file=live&type=live&service=wowza&protocol=https&output=playlist.m3u8",
  "rtv-rijnmond": "http://d3r4bk4fg0k2xi.cloudfront.net/rijnmondTv/index.m3u8",
  "omroep-west": "http://d2dslh4sd7yvc1.cloudfront.net/live/omroepwest/ngrp:tv-feed_all/playlist.m3u8",
  "omroep-zeeland": "http://d3isaxd2t6q8zm.cloudfront.net/live/omroepzeeland/tv/index.m3u8",
  "omroep-brabant": "http://d3slqp9xhts6qb.cloudfront.net/live/omroepbrabant/tv/index.m3u8",
  "l1": "http://d34pj260kw1xmk.cloudfront.net/live/l1/tv/index.m3u8"
};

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
  streamUrl: regionalStreams[id] || null,
  streamSource: regionalStreams[id] ? "IPTV-Global community playlist" : null
}));
