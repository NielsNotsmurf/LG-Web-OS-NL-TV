/*
 * ZENDERLIJST – hier kun je zelf zenders aanpassen.
 *
 * Per zender:
 * - id: technische naam, laat deze normaal gesproken ongewijzigd.
 * - name: naam zoals die op de tv verschijnt.
 * - group: "Landelijk" of "Regionaal".
 * - description: korte omschrijving.
 * - streamUrl: directe HLS-link (.m3u8). Gebruik null als er geen stream is.
 *
 * Een zender toevoegen: kopieer een volledig blok, geef het een unieke id
 * en vul de gegevens in. Een zender verwijderen: verwijder het hele blok.
 * Zet komma's tussen de blokken, behalve na het laatste blok.
 *
 * De regionale links hieronder zijn community-streamkandidaten; ze zijn
 * niet door de omroepen bevestigd en kunnen veranderen of uitvallen.
 * NPO-streams zijn bewust niet ingevuld.
 */

window.TV_CHANNELS = [
  {
    id: "npo-1",
    name: "NPO 1",
    group: "Landelijk",
    description: "Publieke omroep",
    streamUrl: null // Plak hier later de directe streamlink
  },
  {
    id: "npo-2",
    name: "NPO 2",
    group: "Landelijk",
    description: "Publieke omroep",
    streamUrl: null // Plak hier later de directe streamlink
  },
  {
    id: "npo-3",
    name: "NPO 3",
    group: "Landelijk",
    description: "Publieke omroep",
    streamUrl: null // Plak hier later de directe streamlink
  },
  {
    id: "sbs6",
    name: "SBS6",
    group: "Landelijk",
    description: "Talpa-zender",
    streamUrl: null // Plak hier later de directe streamlink
  },
  {
    id: "net5",
    name: "Net5",
    group: "Landelijk",
    description: "Talpa-zender",
    streamUrl: null // Plak hier later de directe streamlink
  },
  {
    id: "veronica",
    name: "Veronica",
    group: "Landelijk",
    description: "Talpa-zender",
    streamUrl: null // Plak hier later de directe streamlink
  },
  {
    id: "sbs9",
    name: "SBS9",
    group: "Landelijk",
    description: "Talpa-zender",
    streamUrl: null // Plak hier later de directe streamlink
  },
  {
    id: "omrop-fryslan",
    name: "Omrop Fryslân",
    group: "Regionaal",
    description: "Regionale publieke omroep",
    streamUrl: "https://d3pvma9xb2775h.cloudfront.net/live/omropfryslan/stream04/index.m3u8"
  },
  {
    id: "rtv-noord",
    name: "RTV Noord",
    group: "Regionaal",
    description: "Regionale publieke omroep",
    streamUrl: "https://media.rtvnoord.nl/live/rtvnoord/tv/3e8fe3c1-0868-49b0-b2f3-7dd6eb30651f/index.m3u8"
  },
  {
    id: "rtv-drenthe",
    name: "RTV Drenthe",
    group: "Regionaal",
    description: "Regionale publieke omroep",
    streamUrl: "https://cdn.rtvdrenthe.nl/live/rtvdrenthe/tv/1080p/prog_index.m3u8"
  },
  {
    id: "rtv-oost",
    name: "RTV Oost",
    group: "Regionaal",
    description: "Regionale publieke omroep",
    streamUrl: "https://mediacdn.rtvoost.nl/live/rtvoost/tv-oost/index.m3u8"
  },
  {
    id: "omroep-gelderland",
    name: "Omroep Gelderland",
    group: "Regionaal",
    description: "Regionale publieke omroep",
    streamUrl: "http://web.omroepgelderland.nl/live/livetv.m3u8"
  },
  {
    id: "rtv-utrecht",
    name: "RTV Utrecht",
    group: "Regionaal",
    description: "Regionale publieke omroep",
    streamUrl: "http://media.rtvutrecht.nl/live/rtvutrecht/rtvutrecht/index.m3u8"
  },
  {
    id: "omroep-flevoland",
    name: "Omroep Flevoland",
    group: "Regionaal",
    description: "Regionale publieke omroep",
    streamUrl: "https://d5ms27yy6exnf.cloudfront.net/live/omroepflevoland/tv/index.m3u8"
  },
  {
    id: "nh-nieuws",
    name: "NH Nieuws",
    group: "Regionaal",
    description: "Regionale publieke omroep",
    streamUrl: "https://rrr.sz.xlcdn.com/?account=nhnieuws&file=live&type=live&service=wowza&protocol=https&output=playlist.m3u8"
  },
  {
    id: "rtv-rijnmond",
    name: "RTV Rijnmond",
    group: "Regionaal",
    description: "Regionale publieke omroep",
    streamUrl: "http://d3r4bk4fg0k2xi.cloudfront.net/rijnmondTv/index.m3u8"
  },
  {
    id: "omroep-west",
    name: "Omroep West",
    group: "Regionaal",
    description: "Regionale publieke omroep",
    streamUrl: "http://d2dslh4sd7yvc1.cloudfront.net/live/omroepwest/ngrp:tv-feed_all/playlist.m3u8"
  },
  {
    id: "omroep-zeeland",
    name: "Omroep Zeeland",
    group: "Regionaal",
    description: "Regionale publieke omroep",
    streamUrl: "http://d3isaxd2t6q8zm.cloudfront.net/live/omroepzeeland/tv/index.m3u8"
  },
  {
    id: "omroep-brabant",
    name: "Omroep Brabant",
    group: "Regionaal",
    description: "Regionale publieke omroep",
    streamUrl: "http://d3slqp9xhts6qb.cloudfront.net/live/omroepbrabant/tv/index.m3u8"
  },
  {
    id: "l1",
    name: "L1",
    group: "Regionaal",
    description: "Regionale publieke omroep",
    streamUrl: "http://d34pj260kw1xmk.cloudfront.net/live/l1/tv/index.m3u8"
  }
];
