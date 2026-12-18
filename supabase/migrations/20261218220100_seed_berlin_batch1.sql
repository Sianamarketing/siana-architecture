-- Berlin Batch 1: four scored building entries for editorial review.
-- Inserts or updates projects by slug. Does not delete existing rows.
-- Photographs live in the repo at public/buildings/<slug>/ and are served
-- as site paths, matching the Mäusebunker project_images pattern.
-- Status is published so the homepage and building pages can show these
-- reviews after Daniela approved live publishing. Do not apply this seed
-- to production until the pull request is merged.

do $seed$
declare
  berlin uuid;
  pid uuid;
begin
  select id into berlin from public.cities where slug = 'berlin' limit 1;
  if berlin is null then
    raise notice 'No Berlin city row (slug berlin). Skipping Berlin Batch 1 seed.';
    return;
  end if;

  -- Neue Nationalgalerie
  select id into pid from public.projects where slug = 'neue-nationalgalerie' limit 1;
  if pid is null then
    insert into public.projects (name, slug, city_id, status)
    values ('Neue Nationalgalerie', 'neue-nationalgalerie', berlin, 'published')
    returning id into pid;
  end if;

  update public.projects set
    name = 'Neue Nationalgalerie',
    tagline = $neuenationaltg$A steel roof on eight columns over one glass room$neuenationaltg$,
    architect = $neuenationalar$Ludwig Mies van der Rohe (renovation 2015-2021: David Chipperfield Architects)$neuenationalar$,
    year_completed = 1968,
    style = 'Modernist (International Style)',
    category = 'Cultural',
    address = $neuenationalad$Potsdamer Straße 50, 10785 Berlin$neuenationalad$,
    latitude = 52.507,
    longitude = 13.3676,
    city_id = berlin,
    status = 'published',
    featured = true,
    condition = 'standing',
    heritage_status = $neuenationalhe$Baudenkmal, Berlin Denkmaldatenbank 09050310$neuenationalhe$,
    siana_pick = $neuenationalpk$The eight steel columns stand outside the glass walls, two per side and away from the corners, so the roof seems to hover.$neuenationalpk$,
    tldr = $neuenationaltd$Mies van der Rohe spent years refining one idea: a flat steel roof floating over a glass room with nothing inside holding it up. The Neue Nationalgalerie is that idea at full size, on a granite terrace at the Kulturforum. It was the last major project he completed, and the Berlin heritage record calls it a modern version of a classical temple.$neuenationaltd$,
    description = $neuenationalds$Mies van der Rohe spent years refining one idea: a flat steel roof floating over a glass room with nothing inside holding it up. The Neue Nationalgalerie is that idea at full size, on a granite terrace at the Kulturforum. It was the last major project he completed, and the Berlin heritage record calls it a modern version of a classical temple.

Mies called the hall absolute architecture: one clear, flexible room with no interior supports. He first developed the roof-on-eight-columns idea in the 1950s for a Bacardi office in Havana, then reused it here. The museum rooms went underground because a glass hall has no walls to hang art on. The trade-off is that the glossy granite floor and the daylight make showing art in the hall difficult, which curators have long noted. Two years after the 1965 cornerstone ceremony, the roof was raised into place hydraulically, the most dramatic day of construction.$neuenationalds$,
    analysis = $neuenationalan$Mies called the hall absolute architecture: one clear, flexible room with no interior supports. He first developed the roof-on-eight-columns idea in the 1950s for a Bacardi office in Havana, then reused it here. The museum rooms went underground because a glass hall has no walls to hang art on. The trade-off is that the glossy granite floor and the daylight make showing art in the hall difficult, which curators have long noted. Two years after the 1965 cornerstone ceremony, the roof was raised into place hydraulically, the most dramatic day of construction.$neuenationalan$,
    curious_facts = $neuenationalcf$["The eight steel columns stand outside the glass walls, two per side and away from the corners, so the roof seems to hover.","The square grid in the roof. The same grid sets out the granite paving of the terrace, the sculpture garden, and the tree planting.","Two curved sculptures on the terrace, Alexander Calder's Têtes et Queue and Henry Moore's Three Way Piece No. 2: The Archer, set against the straight steel.","The wide stairs up to the hall, and the walled sculpture garden with its pool one level down.","The mostly windowless base floor, where the museum rooms and storage sit."]$neuenationalcf$::jsonb,
    why_section = $neuenationalwy${"intro":"Mies called the hall absolute architecture: one clear, flexible room with no interior supports. He first developed the roof-on-eight-columns idea in the 1950s for a Bacardi office in Havana, then reused it here. The museum rooms went underground because a glass hall has no walls to hang art on. The trade-off is that the glossy granite floor and the daylight make showing art in the hall difficult, which curators have long noted. Two years after the 1965 cornerstone ceremony, the roof was raised into place hydraulically, the most dramatic day of construction.","overview":{"intro":"Mies van der Rohe spent years refining one idea: a flat steel roof floating over a glass room with nothing inside holding it up. The Neue Nationalgalerie is that idea at full size, on a granite terrace at the Kulturforum. It was the last major project he completed, and the Berlin heritage record calls it a modern version of a classical temple.","facts":[{"label":"Architects","value":"Ludwig Mies van der Rohe (renovation 2015-2021: David Chipperfield Architects)"},{"label":"Built","value":"1965-1968; opened 15 September 1968; reopened 22 August 2021 after renovation"},{"label":"Style","value":"Modernist (International Style)"},{"label":"Location","value":"Tiergarten, Mitte"}]},"sections":[{"heading":"What to look for","paragraphs":["The eight steel columns stand outside the glass walls, two per side and away from the corners, so the roof seems to hover.","The square grid in the roof. The same grid sets out the granite paving of the terrace, the sculpture garden, and the tree planting.","Two curved sculptures on the terrace, Alexander Calder's Têtes et Queue and Henry Moore's Three Way Piece No. 2: The Archer, set against the straight steel.","The wide stairs up to the hall, and the walled sculpture garden with its pool one level down.","The mostly windowless base floor, where the museum rooms and storage sit."]},{"heading":"Visiting","paragraphs":["Museum with a ticketed interior. The hall, the lower floor, a cafe, and the outdoor terrace and sculpture garden belong to the site.","Tuesday, Wednesday, Friday to Sunday 10:00 to 18:00; Thursday 10:00 to 20:00; closed Monday (SMB page, checked 2026-12-14).","SMB lists a museum ticket at EUR 20, concessions EUR 10 (verify before going)."]}]}$neuenationalwy$::jsonb,
    stats = $neuenationalst${"architects":{"value":"Ludwig Mies van der Rohe (renovation 2015-2021: David Chipperfield Architects)","source":"https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09050310"},"completion":{"value":"1965-1968; opened 15 September 1968; reopened 22 August 2021 after renovation","year":1968,"source":"https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09050310"},"style":{"value":"Modernist (International Style)","source":"https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09050310"},"heritage_status":{"value":"Baudenkmal, Berlin Denkmaldatenbank 09050310","source":"https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09050310"},"condition":{"value":"Standing","source":"https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09050310"},"address":{"value":"Potsdamer Straße 50, 10785 Berlin","source":"https://www.smb.museum/en/museums-institutions/neue-nationalgalerie/plan-your-visit/"},"district":{"value":"Tiergarten, Mitte","source":"https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09050310"},"public_access":{"value":"Museum with a ticketed interior. The hall, the lower floor, a cafe, and the outdoor terrace and sculpture garden belong to the site.","source":"https://www.smb.museum/en/museums-institutions/neue-nationalgalerie/plan-your-visit/"},"lat":{"value":52.507,"source":"https://www.openstreetmap.org"},"lng":{"value":13.3676,"source":"https://www.openstreetmap.org"}}$neuenationalst$::jsonb,
    review_scores = $neuenationalsc${"concept":{"score":10,"why":"The heritage record ranks it among the great monuments of 20th-century architecture, and it is the only built version of Mies's three related roof-on-columns designs."},"materials_and_craft":{"score":9,"why":"Black-painted steel, glass, and Striegau and Epprechtstein granite, with doors, steel profiles, and granite plates removed, restored, and reinstalled during the 2015 to 2021 renovation."},"light_and_atmosphere":{"score":8,"why":"The glass hall floods with daylight, but the reflective granite floor creates hazy shadow, and the lower floor has daylight only on the sculpture garden side."},"place":{"score":8,"why":"It anchors the Kulturforum planned by Scharoun and sits on its own terrace, though the surroundings changed radically after reunification."},"visit_experience":{"score":9,"why":"Open six days a week with a late Thursday, with the hall, lower floor, cafe, and terrace all part of the visit."},"standout":"concept","reviewed_at":"2026-12-14"}$neuenationalsc$::jsonb,
    hero_image_url = '/buildings/neue-nationalgalerie/01-terrace.jpg',
    cover_image_url = '/buildings/neue-nationalgalerie/01-terrace.jpg',
    og_image_url = '/buildings/neue-nationalgalerie/01-terrace.jpg',
    meta_title = 'Neue Nationalgalerie | Siana Architecture',
    meta_description = $neuenationalmd$A steel roof on eight columns over one glass room$neuenationalmd$
  where id = pid;

  insert into public.project_images
    (project_id, position, storage_path, source_url, original_url, width, height, kind, alt, caption, author, license, license_url, attribution, is_hero, permission_status)
  select
    pid, 0, '/buildings/neue-nationalgalerie/01-terrace.jpg', 'https://commons.wikimedia.org/wiki/File:Berlin-Neue_Nationalgalerie-06-Ludwig_Mies_van_der_Rohe-2016-gje.jpg', 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Berlin-Neue_Nationalgalerie-06-Ludwig_Mies_van_der_Rohe-2016-gje.jpg',
    1800, 1037, 'exterior',
    $neuenationalal$The Neue Nationalgalerie seen from the terrace: a black steel roof over a glass hall on a granite plinth$neuenationalal$,
    $neuenationalcp$The steel roof and glass hall from the terrace (photographed March 2016, during the closure for renovation)$neuenationalcp$,
    $neuenationalau$Gerd Eichmann$neuenationalau$,
    'CC BY-SA 4.0',
    'https://creativecommons.org/licenses/by-sa/4.0',
    $neuenationalat$Photo: Gerd Eichmann via Wikimedia Commons (CC BY-SA 4.0)$neuenationalat$,
    case when exists (
      select 1 from public.project_images where project_id = pid and is_hero
    ) then false else true end,
    'free'
  where not exists (
    select 1 from public.project_images
    where project_id = pid and storage_path = '/buildings/neue-nationalgalerie/01-terrace.jpg'
  );
  insert into public.project_links
    (project_id, category, title, url, language, last_checked_at, last_status, position)
  select pid, 'heritage', $neuenationallt0$Berlin Denkmaldatenbank 09050310: dates, architect, eight columns, temple reading, grid, sculptures, windowless base floor$neuenationallt0$, 'https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09050310', 'en', timestamptz '2026-12-14', 200, 0
  where not exists (
    select 1 from public.project_links
    where project_id = pid and url is not distinct from 'https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09050310'
  );
  insert into public.project_links
    (project_id, category, title, url, language, last_checked_at, last_status, position)
  select pid, 'official', $neuenationallt1$SMB Neue Nationalgalerie profile: last major Mies project, roof raised hydraulically, opened 15 Sept 1968, Kulturforum$neuenationallt1$, 'https://www.smb.museum/en/museums-institutions/neue-nationalgalerie/about-us/profile/', 'en', timestamptz '2026-12-14', 200, 1
  where not exists (
    select 1 from public.project_links
    where project_id = pid and url is not distinct from 'https://www.smb.museum/en/museums-institutions/neue-nationalgalerie/about-us/profile/'
  );
  insert into public.project_links
    (project_id, category, title, url, language, last_checked_at, last_status, position)
  select pid, 'visitor', $neuenationallt2$SMB plan your visit: address and opening hours$neuenationallt2$, 'https://www.smb.museum/en/museums-institutions/neue-nationalgalerie/plan-your-visit/', 'en', timestamptz '2026-12-14', 200, 2
  where not exists (
    select 1 from public.project_links
    where project_id = pid and url is not distinct from 'https://www.smb.museum/en/museums-institutions/neue-nationalgalerie/plan-your-visit/'
  );
  insert into public.project_links
    (project_id, category, title, url, language, last_checked_at, last_status, position)
  select pid, 'visitor', $neuenationallt3$SMB tickets and admission: EUR 20 / 10$neuenationallt3$, 'https://www.smb.museum/en/museums-institutions/neue-nationalgalerie/plan-your-visit/prices-tickets/', 'en', timestamptz '2026-12-14', 200, 3
  where not exists (
    select 1 from public.project_links
    where project_id = pid and url is not distinct from 'https://www.smb.museum/en/museums-institutions/neue-nationalgalerie/plan-your-visit/prices-tickets/'
  );
  insert into public.project_links
    (project_id, category, title, url, language, last_checked_at, last_status, position)
  select pid, 'official', $neuenationallt4$Stiftung Preussischer Kulturbesitz: built 1965-68, only Mies building in Germany after WWII, renovated 2015-2021, reopened 22 Aug 2021$neuenationallt4$, 'https://www.preussischer-kulturbesitz.de/standorte/bauvorhaben/nationalgalerie-am-kulturforum/neue-nationalgalerie.html', 'en', timestamptz '2026-12-14', 200, 4
  where not exists (
    select 1 from public.project_links
    where project_id = pid and url is not distinct from 'https://www.preussischer-kulturbesitz.de/standorte/bauvorhaben/nationalgalerie-am-kulturforum/neue-nationalgalerie.html'
  );
  insert into public.project_links
    (project_id, category, title, url, language, last_checked_at, last_status, position)
  select pid, 'official', $neuenationallt5$BBR project page: Chipperfield renovation, granite types, restored and reinstalled parts$neuenationallt5$, 'https://www.bbr.bund.de/BBR/DE/Bauprojekte/berlin/kultur-und-bildung/neue-nationalgalerie/projektinformation.html', 'en', timestamptz '2026-12-14', 200, 5
  where not exists (
    select 1 from public.project_links
    where project_id = pid and url is not distinct from 'https://www.bbr.bund.de/BBR/DE/Bauprojekte/berlin/kultur-und-bildung/neue-nationalgalerie/projektinformation.html'
  );
  insert into public.project_links
    (project_id, category, title, url, language, last_checked_at, last_status, position)
  select pid, 'encyclopedia', $neuenationallt6$Wikipedia (single source for: columns placed away from corners, the Bacardi origin and three related designs, the floor and curation criticism)$neuenationallt6$, 'https://en.wikipedia.org/wiki/Neue_Nationalgalerie', 'en', timestamptz '2026-12-14', 200, 6
  where not exists (
    select 1 from public.project_links
    where project_id = pid and url is not distinct from 'https://en.wikipedia.org/wiki/Neue_Nationalgalerie'
  );

  -- Berliner Philharmonie
  select id into pid from public.projects where slug = 'berliner-philharmonie' limit 1;
  if pid is null then
    insert into public.projects (name, slug, city_id, status)
    values ('Berliner Philharmonie', 'berliner-philharmonie', berlin, 'published')
    returning id into pid;
  end if;

  update public.projects set
    name = 'Berliner Philharmonie',
    tagline = $berlinerphiltg$A concert hall designed from the inside out$berlinerphiltg$,
    architect = $berlinerphilar$Hans Scharoun (later wings by Edgar Wisniewski after Scharoun's studies)$berlinerphilar$,
    year_completed = 1963,
    style = 'Organic modernism',
    category = 'Cultural',
    address = $berlinerphilad$Herbert-von-Karajan-Straße 1, 10785 Berlin$berlinerphilad$,
    latitude = 52.51,
    longitude = 13.3696,
    city_id = berlin,
    status = 'published',
    featured = true,
    condition = 'standing',
    heritage_status = $berlinerphilhe$Baudenkmal, Berlin Denkmaldatenbank 09050203$berlinerphilhe$,
    siana_pick = $berlinerphilpk$The golden aluminium skin and the stepped, tent-like roof. The panels went on in 1978 to 1981, and the walls were first ochre or brown.$berlinerphilpk$,
    tldr = $berlinerphiltd$Scharoun started from the music. He put the orchestra in the middle of the hall and let the audience rise around it in terraces, an arrangement now called vineyard style. He designed from the inside out, so the outside follows the hall: a golden tent of stepped roofs.$berlinerphiltd$,
    description = $berlinerphilds$Scharoun started from the music. He put the orchestra in the middle of the hall and let the audience rise around it in terraces, an arrangement now called vineyard style. He designed from the inside out, so the outside follows the hall: a golden tent of stepped roofs.

Scharoun described the hall as a valley with the orchestra at the bottom, ringed by vineyard hills of seating. The acoustician Lothar Cremer first warned against putting the orchestra in the center. The answer was a tent-shaped ceiling that spreads sound evenly, ceiling pyramids, and the clouds, which send reflections back so the players can hear one another. The hall plan comes from three overlapping, rotated pentagons.$berlinerphilds$,
    analysis = $berlinerphilan$Scharoun described the hall as a valley with the orchestra at the bottom, ringed by vineyard hills of seating. The acoustician Lothar Cremer first warned against putting the orchestra in the center. The answer was a tent-shaped ceiling that spreads sound evenly, ceiling pyramids, and the clouds, which send reflections back so the players can hear one another. The hall plan comes from three overlapping, rotated pentagons.$berlinerphilan$,
    curious_facts = $berlinerphilcf$["The golden aluminium skin and the stepped, tent-like roof. The panels went on in 1978 to 1981, and the walls were first ochre or brown.","The entrance sequence. You pass under a low canopy, through a dim ticket hall, and into a tall bright foyer.","Stairs, galleries, and bridges at many heights in the foyer, with colored glass walls by Alexander Camaro and spherical lamps.","Bernhard Heiliger's aluminium sculpture Auftakt 63 near the entrance.","If you take a tour or buy a ticket, the stage in the middle and the ten curved reflectors, called clouds, hanging 12 m above it."]$berlinerphilcf$::jsonb,
    why_section = $berlinerphilwy${"intro":"Scharoun described the hall as a valley with the orchestra at the bottom, ringed by vineyard hills of seating. The acoustician Lothar Cremer first warned against putting the orchestra in the center. The answer was a tent-shaped ceiling that spreads sound evenly, ceiling pyramids, and the clouds, which send reflections back so the players can hear one another. The hall plan comes from three overlapping, rotated pentagons.","overview":{"intro":"Scharoun started from the music. He put the orchestra in the middle of the hall and let the audience rise around it in terraces, an arrangement now called vineyard style. He designed from the inside out, so the outside follows the hall: a golden tent of stepped roofs.","facts":[{"label":"Architects","value":"Hans Scharoun (later wings by Edgar Wisniewski after Scharoun's studies)"},{"label":"Built","value":"1960-1963; opened 15 October 1963"},{"label":"Style","value":"Organic modernism"},{"label":"Location","value":"Tiergarten, Mitte"}]},"sections":[{"heading":"What to look for","paragraphs":["The golden aluminium skin and the stepped, tent-like roof. The panels went on in 1978 to 1981, and the walls were first ochre or brown.","The entrance sequence. You pass under a low canopy, through a dim ticket hall, and into a tall bright foyer.","Stairs, galleries, and bridges at many heights in the foyer, with colored glass walls by Alexander Camaro and spherical lamps.","Bernhard Heiliger's aluminium sculpture Auftakt 63 near the entrance.","If you take a tour or buy a ticket, the stage in the middle and the ten curved reflectors, called clouds, hanging 12 m above it."]},{"heading":"Visiting","paragraphs":["Exterior and forecourt can be seen from the street. The foyer and hall are open for concerts and public tours.","Doors open one hour before a concert; hall doors 30 minutes before. Public guided tours run several times a month in German and English, 10 EUR (5 EUR concessions), booked online only, meeting at the artists' entrance on Potsdamer Straße. Tour dates are released on the 20th for the next month. Listed for December 2026: 15, 18, 19, 22.","Tours 10 EUR, concessions 5 EUR, children and pupils free."]}]}$berlinerphilwy$::jsonb,
    stats = $berlinerphilst${"architects":{"value":"Hans Scharoun (later wings by Edgar Wisniewski after Scharoun's studies)","source":"https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09050203"},"completion":{"value":"1960-1963; opened 15 October 1963","year":1963,"source":"https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09050203"},"style":{"value":"Organic modernism","source":"https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09050203"},"heritage_status":{"value":"Baudenkmal, Berlin Denkmaldatenbank 09050203","source":"https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09050203"},"condition":{"value":"Standing","source":"https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09050203"},"address":{"value":"Herbert-von-Karajan-Straße 1, 10785 Berlin","source":"https://www.berliner-philharmoniker.de/ihr-besuch/besuch-planen/"},"district":{"value":"Tiergarten, Mitte","source":"https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09050203"},"public_access":{"value":"Exterior and forecourt can be seen from the street. The foyer and hall are open for concerts and public tours.","source":"https://www.berliner-philharmoniker.de/ihr-besuch/besuch-planen/"},"lat":{"value":52.51,"source":"https://www.openstreetmap.org"},"lng":{"value":13.3696,"source":"https://www.openstreetmap.org"}}$berlinerphilst$::jsonb,
    review_scores = $berlinerphilsc${"concept":{"score":10,"why":"The central-stage vineyard plan was pioneered here and later copied by halls including Sydney, Leipzig, Los Angeles, and Paris, according to Wikipedia."},"materials_and_craft":{"score":8,"why":"Golden anodized aluminium over concrete, plus Camaro's glass walls and spherical lamps, documented as a total work of art, though the golden skin was added in 1978 to 1981."},"light_and_atmosphere":{"score":8,"why":"The hall has almost no windows and uses suspended lamps and a tent-shaped ceiling, and the entrance runs a documented dim-to-bright sequence into the foyer."},"place":{"score":8,"why":"A freestanding building that was once next to the Wall and now stands in the center of the Kulturforum, designed to be seen from all sides."},"visit_experience":{"score":7,"why":"Tours run several times a month and concerts open the foyer, but there is no walk-in interior access and the building is not fully accessible."},"standout":"concept","reviewed_at":"2026-12-14"}$berlinerphilsc$::jsonb,
    hero_image_url = '/buildings/berliner-philharmonie/01-forecourt.jpg',
    cover_image_url = '/buildings/berliner-philharmonie/01-forecourt.jpg',
    og_image_url = '/buildings/berliner-philharmonie/01-forecourt.jpg',
    meta_title = 'Berliner Philharmonie | Siana Architecture',
    meta_description = $berlinerphilmd$A concert hall designed from the inside out$berlinerphilmd$
  where id = pid;

  insert into public.project_images
    (project_id, position, storage_path, source_url, original_url, width, height, kind, alt, caption, author, license, license_url, attribution, is_hero, permission_status)
  select
    pid, 0, '/buildings/berliner-philharmonie/01-forecourt.jpg', 'https://commons.wikimedia.org/wiki/File:Berliner_Philharmonie_2019-10-19_01.jpg', 'https://upload.wikimedia.org/wikipedia/commons/9/92/Berliner_Philharmonie_2019-10-19_01.jpg',
    1800, 1350, 'exterior',
    $berlinerphilal$The golden aluminium facade and white foyer of the Berliner Philharmonie seen from the forecourt$berlinerphilal$,
    $berlinerphilcp$The golden facade and the foyer entrance from the forecourt$berlinerphilcp$,
    $berlinerphilau$Leonhard Lenz$berlinerphilau$,
    'CC0',
    'http://creativecommons.org/publicdomain/zero/1.0/deed.en',
    $berlinerphilat$Photo: Leonhard Lenz via Wikimedia Commons (CC0, credit appreciated)$berlinerphilat$,
    case when exists (
      select 1 from public.project_images where project_id = pid and is_hero
    ) then false else true end,
    'free'
  where not exists (
    select 1 from public.project_images
    where project_id = pid and storage_path = '/buildings/berliner-philharmonie/01-forecourt.jpg'
  );
  insert into public.project_links
    (project_id, category, title, url, language, last_checked_at, last_status, position)
  select pid, 'heritage', $berlinerphillt0$Berlin Denkmaldatenbank 09050203: dates, architects, golden panels 1978-81, pentagon plan, foyer artists$berlinerphillt0$, 'https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09050203', 'en', timestamptz '2026-12-14', 200, 0
  where not exists (
    select 1 from public.project_links
    where project_id = pid and url is not distinct from 'https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09050203'
  );
  insert into public.project_links
    (project_id, category, title, url, language, last_checked_at, last_status, position)
  select pid, 'official', $berlinerphillt1$Berliner Philharmoniker, architecture essay: inside-out design, entrance sequence, vineyard metaphor, golden cladding 1978-81$berlinerphillt1$, 'https://www.berliner-philharmoniker.de/ueber-uns/philharmonie-berlin/architektur/', 'en', timestamptz '2026-12-14', 200, 1
  where not exists (
    select 1 from public.project_links
    where project_id = pid and url is not distinct from 'https://www.berliner-philharmoniker.de/ueber-uns/philharmonie-berlin/architektur/'
  );
  insert into public.project_links
    (project_id, category, title, url, language, last_checked_at, last_status, position)
  select pid, 'official', $berlinerphillt2$Berliner Philharmoniker, acoustics essay: Cremer, clouds, pyramids, tent ceiling$berlinerphillt2$, 'https://www.berliner-philharmoniker.de/ueber-uns/philharmonie-berlin/akustik/', 'en', timestamptz '2026-12-14', 200, 2
  where not exists (
    select 1 from public.project_links
    where project_id = pid and url is not distinct from 'https://www.berliner-philharmoniker.de/ueber-uns/philharmonie-berlin/akustik/'
  );
  insert into public.project_links
    (project_id, category, title, url, language, last_checked_at, last_status, position)
  select pid, 'visitor', $berlinerphillt3$Berliner Philharmoniker, public tours: price, meeting point, dates$berlinerphillt3$, 'https://www.berliner-philharmoniker.de/ihr-besuch/fuehrungen/oeffentliche-fuehrungen/', 'en', timestamptz '2026-12-14', 200, 3
  where not exists (
    select 1 from public.project_links
    where project_id = pid and url is not distinct from 'https://www.berliner-philharmoniker.de/ihr-besuch/fuehrungen/oeffentliche-fuehrungen/'
  );
  insert into public.project_links
    (project_id, category, title, url, language, last_checked_at, last_status, position)
  select pid, 'visitor', $berlinerphillt4$Berliner Philharmoniker, plan your visit: address, doors, accessibility$berlinerphillt4$, 'https://www.berliner-philharmoniker.de/ihr-besuch/besuch-planen/', 'en', timestamptz '2026-12-14', 200, 4
  where not exists (
    select 1 from public.project_links
    where project_id = pid and url is not distinct from 'https://www.berliner-philharmoniker.de/ihr-besuch/besuch-planen/'
  );
  insert into public.project_links
    (project_id, category, title, url, language, last_checked_at, last_status, position)
  select pid, 'encyclopedia', $berlinerphillt5$Wikipedia (single source for: opening date and halls influenced by the vineyard plan)$berlinerphillt5$, 'https://en.wikipedia.org/wiki/Berliner_Philharmonie', 'en', timestamptz '2026-12-14', 200, 5
  where not exists (
    select 1 from public.project_links
    where project_id = pid and url is not distinct from 'https://en.wikipedia.org/wiki/Berliner_Philharmonie'
  );

  -- Kapelle der Versöhnung
  select id into pid from public.projects where slug = 'kapelle-der-versoehnung' limit 1;
  if pid is null then
    insert into public.projects (name, slug, city_id, status)
    values ('Kapelle der Versöhnung', 'kapelle-der-versoehnung', berlin, 'published')
    returning id into pid;
  end if;

  update public.projects set
    name = 'Kapelle der Versöhnung',
    tagline = $kapelledervetg$A rammed-earth chapel where the Wall once ran$kapelledervetg$,
    architect = $kapelledervear$Rudolf Reitermann and Peter Sassenroth; rammed-earth work led by Martin Rauch$kapelledervear$,
    year_completed = 2000,
    style = 'Contemporary, earth construction',
    category = 'Religious',
    address = $kapelledervead$Bernauer Straße 4, 10115 Berlin$kapelledervead$,
    latitude = 52.5358,
    longitude = 13.3919,
    city_id = berlin,
    status = 'published',
    featured = true,
    condition = 'standing',
    heritage_status = $kapelledervehe$The chapel is not listed. The old church foundations are a Bodendenkmal, 09020113.$kapelledervehe$,
    siana_pick = $kapelledervepk$The outer shell of untreated vertical timber slats, which lets you see the earth core through it.$kapelledervepk$,
    tldr = $kapelledervetd$In 1985, East German authorities blew up the Church of Reconciliation, which stood inside the Berlin Wall's border strip. In 2000, the congregation opened a small oval chapel on the same ground. Its walls are rammed earth mixed with crushed brick from the old church, and a veil of timber slats wraps around them.$kapelledervetd$,
    description = $kapellederveds$In 1985, East German authorities blew up the Church of Reconciliation, which stood inside the Berlin Wall's border strip. In 2000, the congregation opened a small oval chapel on the same ground. Its walls are rammed earth mixed with crushed brick from the old church, and a veil of timber slats wraps around them.

The congregation refused concrete, the material of the Wall. Rammed earth needed its own approval, and the team mixed 390 tonnes of local earth with crushed brick from the old church. The heavy core stands for the strength of the community. The light timber shell hints that peace and reconciliation are fragile. The oval comes from stretching a circle between two axes: the new east orientation and the old church's axis.$kapellederveds$,
    analysis = $kapelledervean$The congregation refused concrete, the material of the Wall. Rammed earth needed its own approval, and the team mixed 390 tonnes of local earth with crushed brick from the old church. The heavy core stands for the strength of the community. The light timber shell hints that peace and reconciliation are fragile. The oval comes from stretching a circle between two axes: the new east orientation and the old church's axis.$kapelledervean$,
    curious_facts = $kapelledervecf$["The outer shell of untreated vertical timber slats, which lets you see the earth core through it.","The walkway between shell and core, where light and shadow alternate.","The horizontal layers in the rammed-earth wall, each rammed in place in thin lifts.","Inside, the altar niche that rises above the roof as a light shaft, and the window in the floor showing the old foundations and cellar stairs that border guards bricked up.","Outside, the marked outline of the old church on the ground and the simple bell room at the street."]$kapelledervecf$::jsonb,
    why_section = $kapelledervewy${"intro":"The congregation refused concrete, the material of the Wall. Rammed earth needed its own approval, and the team mixed 390 tonnes of local earth with crushed brick from the old church. The heavy core stands for the strength of the community. The light timber shell hints that peace and reconciliation are fragile. The oval comes from stretching a circle between two axes: the new east orientation and the old church's axis.","overview":{"intro":"In 1985, East German authorities blew up the Church of Reconciliation, which stood inside the Berlin Wall's border strip. In 2000, the congregation opened a small oval chapel on the same ground. Its walls are rammed earth mixed with crushed brick from the old church, and a veil of timber slats wraps around them.","facts":[{"label":"Architects","value":"Rudolf Reitermann and Peter Sassenroth; rammed-earth work led by Martin Rauch"},{"label":"Built","value":"April 1999 to September 2000; consecrated 9 November 2000"},{"label":"Style","value":"Contemporary, earth construction"},{"label":"Location","value":"Mitte, Bernauer Straße"}]},"sections":[{"heading":"What to look for","paragraphs":["The outer shell of untreated vertical timber slats, which lets you see the earth core through it.","The walkway between shell and core, where light and shadow alternate.","The horizontal layers in the rammed-earth wall, each rammed in place in thin lifts.","Inside, the altar niche that rises above the roof as a light shaft, and the window in the floor showing the old foundations and cellar stairs that border guards bricked up.","Outside, the marked outline of the old church on the ground and the simple bell room at the street."]},{"heading":"Visiting","paragraphs":["The exterior and grounds are part of the Berlin Wall Memorial on Bernauer Straße. The interior opens with volunteers.","Tuesday to Sunday 10:00 to 16:00, run by volunteers, with short-notice changes possible (chapel website, checked 2026-12-14). Short noon devotions are listed for 15 to 18 December 2026.","Not stated on the page we read."]}]}$kapelledervewy$::jsonb,
    stats = $kapelledervest${"architects":{"value":"Rudolf Reitermann and Peter Sassenroth; rammed-earth work led by Martin Rauch","source":"https://www.lehmtonerde.at/projekte/kapelle-der-versoehnung/"},"completion":{"value":"April 1999 to September 2000; consecrated 9 November 2000","year":2000,"source":"https://www.lehmtonerde.at/projekte/kapelle-der-versoehnung/"},"style":{"value":"Contemporary, earth construction","source":"https://www.lehmtonerde.at/projekte/kapelle-der-versoehnung/"},"heritage_status":{"value":"The chapel is not listed. The old church foundations are a Bodendenkmal, 09020113.","source":"https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09020113"},"condition":{"value":"Standing","source":"https://www.lehmtonerde.at/projekte/kapelle-der-versoehnung/"},"address":{"value":"Bernauer Straße 4, 10115 Berlin","source":"https://www.lehmtonerde.at/projekte/kapelle-der-versoehnung/"},"district":{"value":"Mitte, Bernauer Straße","source":"https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09020113"},"public_access":{"value":"The exterior and grounds are part of the Berlin Wall Memorial on Bernauer Straße. The interior opens with volunteers.","source":"https://www.lehmtonerde.at/projekte/kapelle-der-versoehnung/"},"lat":{"value":52.5358,"source":"https://www.openstreetmap.org"},"lng":{"value":13.3919,"source":"https://www.openstreetmap.org"}}$kapelledervest$::jsonb,
    review_scores = $kapelledervesc${"concept":{"score":9,"why":"A hard oval core inside a light timber shell turns the old church's chancel, axis, and altar painting into a memorial form, as the Dachverband Lehm project sheet documents."},"materials_and_craft":{"score":10,"why":"The first load-bearing rammed-earth building built in Germany in about a century, with crack-free 60 cm walls under expert monitoring and the old church's brick recycled into the mix."},"light_and_atmosphere":{"score":8,"why":"The walkway produces documented light and shadow contrasts, and the altar niche brings daylight in as a shaft above the roof."},"place":{"score":9,"why":"It stands on the footprint of the old chancel in the former death strip, leaves the rest of the old church outline open, and belongs to the Wall Memorial."},"visit_experience":{"score":7,"why":"The exterior is on a public street, and the interior is open six days a week at set hours, though volunteers run it and hours can change."},"standout":"materials_and_craft","reviewed_at":"2026-12-14"}$kapelledervesc$::jsonb,
    hero_image_url = '/buildings/kapelle-der-versoehnung/01-timber-shell.jpg',
    cover_image_url = '/buildings/kapelle-der-versoehnung/01-timber-shell.jpg',
    og_image_url = '/buildings/kapelle-der-versoehnung/01-timber-shell.jpg',
    meta_title = 'Kapelle der Versöhnung | Siana Architecture',
    meta_description = $kapelledervemd$A rammed-earth chapel where the Wall once ran$kapelledervemd$
  where id = pid;

  insert into public.project_images
    (project_id, position, storage_path, source_url, original_url, width, height, kind, alt, caption, author, license, license_url, attribution, is_hero, permission_status)
  select
    pid, 0, '/buildings/kapelle-der-versoehnung/01-timber-shell.jpg', 'https://commons.wikimedia.org/wiki/File:Kapelle_der_Vers%C3%B6hnung.jpg', 'https://upload.wikimedia.org/wikipedia/commons/f/f5/Kapelle_der_Vers%C3%B6hnung.jpg',
    1800, 1200, 'exterior',
    $kapellederveal$The oval timber-slat shell of the Chapel of Reconciliation with a dark cross, seen across grass on a sunny day$kapellederveal$,
    $kapelledervecp$The timber shell around the earth core$kapelledervecp$,
    $kapellederveau$Ansgar Koreng$kapellederveau$,
    'CC BY 3.0 DE',
    'https://creativecommons.org/licenses/by/3.0/de/deed.en',
    $kapellederveat$Photo: Ansgar Koreng via Wikimedia Commons (CC BY 3.0 DE)$kapellederveat$,
    case when exists (
      select 1 from public.project_images where project_id = pid and is_hero
    ) then false else true end,
    'free'
  where not exists (
    select 1 from public.project_images
    where project_id = pid and storage_path = '/buildings/kapelle-der-versoehnung/01-timber-shell.jpg'
  );
  insert into public.project_links
    (project_id, category, title, url, language, last_checked_at, last_status, position)
  select pid, 'official', $kapelledervelt0$Lehm Ton Erde (builder): first load-bearing rammed-earth building in about 100 years, 7.2 m by 60 cm, timber shell, architects, completion$kapelledervelt0$, 'https://www.lehmtonerde.at/projekte/kapelle-der-versoehnung/', 'en', timestamptz '2026-12-14', 200, 0
  where not exists (
    select 1 from public.project_links
    where project_id = pid and url is not distinct from 'https://www.lehmtonerde.at/projekte/kapelle-der-versoehnung/'
  );
  insert into public.project_links
    (project_id, category, title, url, language, last_checked_at, last_status, position)
  select pid, 'official', $kapelledervelt1$Dachverband Lehm: concrete refused, 390 t earth, brick granulate, crack-free walls, floor window, core and shell meaning, oval geometry, bell room$kapelledervelt1$, 'https://www.dachverband-lehm.de/bauwerke/kapelle-der-versoehnung', 'en', timestamptz '2026-12-14', 200, 1
  where not exists (
    select 1 from public.project_links
    where project_id = pid and url is not distinct from 'https://www.dachverband-lehm.de/bauwerke/kapelle-der-versoehnung'
  );
  insert into public.project_links
    (project_id, category, title, url, language, last_checked_at, last_status, position)
  select pid, 'official', $kapelledervelt2$Stiftung Berliner Mauer: demolition 1985, consecration 9 Nov 2000, altar niche as light shaft, part of the Wall Memorial$kapelledervelt2$, 'https://www.stiftung-berliner-mauer.de/de/stiftung/karte-der-erinnerungsorte/kapelle-der-versoehnung', 'en', timestamptz '2026-12-14', 200, 2
  where not exists (
    select 1 from public.project_links
    where project_id = pid and url is not distinct from 'https://www.stiftung-berliner-mauer.de/de/stiftung/karte-der-erinnerungsorte/kapelle-der-versoehnung'
  );
  insert into public.project_links
    (project_id, category, title, url, language, last_checked_at, last_status, position)
  select pid, 'visitor', $kapelledervelt3$Chapel website: opening hours, address, events$kapelledervelt3$, 'https://www.kapelle-versoehnung.de/', 'en', timestamptz '2026-12-14', 200, 3
  where not exists (
    select 1 from public.project_links
    where project_id = pid and url is not distinct from 'https://www.kapelle-versoehnung.de/'
  );
  insert into public.project_links
    (project_id, category, title, url, language, last_checked_at, last_status, position)
  select pid, 'heritage', $kapelledervelt4$Berlin Denkmaldatenbank 09020113: Bodendenkmal of the old church foundations$kapelledervelt4$, 'https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09020113', 'en', timestamptz '2026-12-14', 200, 4
  where not exists (
    select 1 from public.project_links
    where project_id = pid and url is not distinct from 'https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09020113'
  );

  -- Hufeisensiedlung Britz
  select id into pid from public.projects where slug = 'hufeisensiedlung-britz' limit 1;
  if pid is null then
    insert into public.projects (name, slug, city_id, status)
    values ('Hufeisensiedlung Britz', 'hufeisensiedlung-britz', berlin, 'published')
    returning id into pid;
  end if;

  update public.projects set
    name = 'Hufeisensiedlung Britz',
    tagline = $hufeisensiedtg$Social housing in a 350 m curve, painted in bold colors$hufeisensiedtg$,
    architect = $hufeisensiedar$Bruno Taut and Martin Wagner; garden architects Leberecht Migge and Ottokar Wagler; client GEHAG$hufeisensiedar$,
    year_completed = 1930,
    style = 'Modernist housing (Neues Bauen)',
    category = 'Residential',
    address = $hufeisensiedad$Fritz-Reuter-Allee, 12359 Berlin (information station at Fritz-Reuter-Allee 44)$hufeisensiedad$,
    latitude = 52.4475,
    longitude = 13.4486,
    city_id = berlin,
    status = 'published',
    featured = true,
    condition = 'standing',
    heritage_status = $hufeisensiedhe$Gesamtanlage, Berlin Denkmaldatenbank 09060056; Berlin Modernism Housing Estates World Heritage Site$hufeisensiedhe$,
    siana_pick = $hufeisensiedpk$The Rote Front along Fritz-Reuter-Allee, two long blocks with dark red walls and stair towers that look like a castle wall.$hufeisensiedpk$,
    tldr = $hufeisensiedtd$Bruno Taut and Martin Wagner built this estate for a housing cooperative between 1925 and 1930, when Berlin had too few decent flats for working families. Its centerpiece is a horseshoe-shaped block 350 m long around a pond left by the ice age. It is the largest and best known of the Berlin estates on UNESCO's list, and people still live in it.$hufeisensiedtd$,
    description = $hufeisensiedds$Bruno Taut and Martin Wagner built this estate for a housing cooperative between 1925 and 1930, when Berlin had too few decent flats for working families. Its centerpiece is a horseshoe-shaped block 350 m long around a pond left by the ice age. It is the largest and best known of the Berlin estates on UNESCO's list, and people still live in it.

The budget was tight and the parts were standard. Taut used paint and small details to keep the rows from looking monotonous, and he called colors built joy of living. The Red Front was a deliberate contrast to the traditional estate across the street. Inside the horseshoe, each flat had its own kitchen, bath, and loggia, which was a luxury for working families at the time.$hufeisensiedds$,
    analysis = $hufeisensiedan$The budget was tight and the parts were standard. Taut used paint and small details to keep the rows from looking monotonous, and he called colors built joy of living. The Red Front was a deliberate contrast to the traditional estate across the street. Inside the horseshoe, each flat had its own kitchen, bath, and loggia, which was a luxury for working families at the time.$hufeisensiedan$,
    curious_facts = $hufeisensiedcf$["The Rote Front along Fritz-Reuter-Allee, two long blocks with dark red walls and stair towers that look like a castle wall.","The front doors. Taut varied their construction and color, so try counting the types.","Sky-blue loggias on almost every flat in the horseshoe, facing the pond.","The gap in the Red Front where the forecourt opens and the horseshoe comes into view, with stairs down to the pond.","Red and yellow clinker brick at entrances, chimneys, and wall bases."]$hufeisensiedcf$::jsonb,
    why_section = $hufeisensiedwy${"intro":"The budget was tight and the parts were standard. Taut used paint and small details to keep the rows from looking monotonous, and he called colors built joy of living. The Red Front was a deliberate contrast to the traditional estate across the street. Inside the horseshoe, each flat had its own kitchen, bath, and loggia, which was a luxury for working families at the time.","overview":{"intro":"Bruno Taut and Martin Wagner built this estate for a housing cooperative between 1925 and 1930, when Berlin had too few decent flats for working families. Its centerpiece is a horseshoe-shaped block 350 m long around a pond left by the ice age. It is the largest and best known of the Berlin estates on UNESCO's list, and people still live in it.","facts":[{"label":"Architects","value":"Bruno Taut and Martin Wagner; garden architects Leberecht Migge and Ottokar Wagler; client GEHAG"},{"label":"Built","value":"1925-1930 (the Berlin heritage record gives 1925-1931)"},{"label":"Style","value":"Modernist housing (Neues Bauen)"},{"label":"Location","value":"Britz, Neukölln"}]},"sections":[{"heading":"What to look for","paragraphs":["The Rote Front along Fritz-Reuter-Allee, two long blocks with dark red walls and stair towers that look like a castle wall.","The front doors. Taut varied their construction and color, so try counting the types.","Sky-blue loggias on almost every flat in the horseshoe, facing the pond.","The gap in the Red Front where the forecourt opens and the horseshoe comes into view, with stairs down to the pond.","Red and yellow clinker brick at entrances, chimneys, and wall bases."]},{"heading":"Visiting","paragraphs":["The streets, forecourt, and green spaces can be walked freely. Flats are private homes. Stay on public paths.","Information station with cafe and bilingual exhibition at Fritz-Reuter-Allee 44: Fridays and Sundays, 13:00 to 17:00 from October to March, 14:00 to 18:00 from April to September (welterbe-siedlungen-berlin.de). Guided tours exist (the Tautes Heim operator lists a two-hour tour in German or English).","Tautes Heim lists tours from 10 EUR per person, minimum 180 EUR per group (verify before booking)."]}]}$hufeisensiedwy$::jsonb,
    stats = $hufeisensiedst${"architects":{"value":"Bruno Taut and Martin Wagner; garden architects Leberecht Migge and Ottokar Wagler; client GEHAG","source":"https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09060056"},"completion":{"value":"1925-1930 (the Berlin heritage record gives 1925-1931)","year":1930,"source":"https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09060056"},"style":{"value":"Modernist housing (Neues Bauen)","source":"https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09060056"},"heritage_status":{"value":"Gesamtanlage, Berlin Denkmaldatenbank 09060056; Berlin Modernism Housing Estates World Heritage Site","source":"https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09060056"},"condition":{"value":"Standing","source":"https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09060056"},"address":{"value":"Fritz-Reuter-Allee, 12359 Berlin (information station at Fritz-Reuter-Allee 44)","source":"https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09060056"},"district":{"value":"Britz, Neukölln","source":"https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09060056"},"public_access":{"value":"The streets, forecourt, and green spaces can be walked freely. Flats are private homes. Stay on public paths.","source":"https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09060056"},"lat":{"value":52.4475,"source":"https://www.openstreetmap.org"},"lng":{"value":13.4486,"source":"https://www.openstreetmap.org"}}$hufeisensiedst$::jsonb,
    review_scores = $hufeisensiedsc${"concept":{"score":8,"why":"Taut brought garden-city motifs into serial housing, according to the Tautes Heim operators, and UNESCO ranks the estates as models for social housing."},"materials_and_craft":{"score":8,"why":"Painted plaster in red, ochre, blue, and white, clinker brick accents, and doors that vary in construction and color, with interior colors at the Tautes Heim museum house restored from paint findings."},"light_and_atmosphere":{"score":7,"why":"Every flat in the horseshoe has a loggia facing the pond, and the facade colors set the mood of each block."},"place":{"score":9,"why":"The horseshoe wraps a shared pond and garden, the Red Front closes the street edge, and the site is listed as a garden monument as well."},"visit_experience":{"score":7,"why":"The estate is free to walk and has an information station, but it is open two days a week and the flats are private."},"standout":"place","reviewed_at":"2026-12-14"}$hufeisensiedsc$::jsonb,
    hero_image_url = '/buildings/hufeisensiedlung-britz/01-curved-block.jpg',
    cover_image_url = '/buildings/hufeisensiedlung-britz/01-curved-block.jpg',
    og_image_url = '/buildings/hufeisensiedlung-britz/01-curved-block.jpg',
    meta_title = 'Hufeisensiedlung Britz | Siana Architecture',
    meta_description = $hufeisensiedmd$Social housing in a 350 m curve, painted in bold colors$hufeisensiedmd$
  where id = pid;

  insert into public.project_images
    (project_id, position, storage_path, source_url, original_url, width, height, kind, alt, caption, author, license, license_url, attribution, is_hero, permission_status)
  select
    pid, 0, '/buildings/hufeisensiedlung-britz/01-curved-block.jpg', 'https://commons.wikimedia.org/wiki/File:Hufeisensiedlung_Britz_Berlin_2021CF_03.jpg', 'https://upload.wikimedia.org/wikipedia/commons/b/b9/Hufeisensiedlung_Britz_Berlin_2021CF_03.jpg',
    1800, 1200, 'exterior',
    $hufeisensiedal$A curved apartment block of the Hufeisensiedlung with a brick-framed passage, loggias, and hedges$hufeisensiedal$,
    $hufeisensiedcp$A curved block with a brick-framed passage and loggias$hufeisensiedcp$,
    $hufeisensiedau$Clemensfranz$hufeisensiedau$,
    'CC BY-SA 4.0',
    'https://creativecommons.org/licenses/by-sa/4.0',
    $hufeisensiedat$Photo: Clemensfranz via Wikimedia Commons (CC BY-SA 4.0)$hufeisensiedat$,
    case when exists (
      select 1 from public.project_images where project_id = pid and is_hero
    ) then false else true end,
    'free'
  where not exists (
    select 1 from public.project_images
    where project_id = pid and storage_path = '/buildings/hufeisensiedlung-britz/01-curved-block.jpg'
  );
  insert into public.project_links
    (project_id, category, title, url, language, last_checked_at, last_status, position)
  select pid, 'heritage', $hufeisensiedlt0$Berlin Denkmaldatenbank 09060056: Gesamtanlage, 1925-1931, architects, client$hufeisensiedlt0$, 'https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09060056', 'en', timestamptz '2026-12-14', 200, 0
  where not exists (
    select 1 from public.project_links
    where project_id = pid and url is not distinct from 'https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09060056'
  );
  insert into public.project_links
    (project_id, category, title, url, language, last_checked_at, last_status, position)
  select pid, 'official', $hufeisensiedlt1$Welterbe Siedlungen Berlin, Hufeisensiedlung overview: largest and best known estate, 350 m, nearly 2,000 units$hufeisensiedlt1$, 'https://welterbe-siedlungen-berlin.de/hufeisensiedlung/', 'en', timestamptz '2026-12-14', 200, 1
  where not exists (
    select 1 from public.project_links
    where project_id = pid and url is not distinct from 'https://welterbe-siedlungen-berlin.de/hufeisensiedlung/'
  );
  insert into public.project_links
    (project_id, category, title, url, language, last_checked_at, last_status, position)
  select pid, 'visitor', $hufeisensiedlt2$Welterbe Siedlungen Berlin, walking tour: Red Front, loggias, flat standards, garden monument 2010$hufeisensiedlt2$, 'https://welterbe-siedlungen-berlin.de/hufeisensiedlung/orte/', 'en', timestamptz '2026-12-14', 200, 2
  where not exists (
    select 1 from public.project_links
    where project_id = pid and url is not distinct from 'https://welterbe-siedlungen-berlin.de/hufeisensiedlung/orte/'
  );
  insert into public.project_links
    (project_id, category, title, url, language, last_checked_at, last_status, position)
  select pid, 'official', $hufeisensiedlt3$Welterbe Siedlungen Berlin, color and doors: Taut's color use, door variation$hufeisensiedlt3$, 'https://welterbe-siedlungen-berlin.de/thema/variation-durch-farben/', 'en', timestamptz '2026-12-14', 200, 3
  where not exists (
    select 1 from public.project_links
    where project_id = pid and url is not distinct from 'https://welterbe-siedlungen-berlin.de/thema/variation-durch-farben/'
  );
  insert into public.project_links
    (project_id, category, title, url, language, last_checked_at, last_status, position)
  select pid, 'visitor', $hufeisensiedlt4$Welterbe Siedlungen Berlin, information station: hours, cafe, exhibition$hufeisensiedlt4$, 'https://welterbe-siedlungen-berlin.de/infostation-hufeisensiedlung/', 'en', timestamptz '2026-12-14', 200, 4
  where not exists (
    select 1 from public.project_links
    where project_id = pid and url is not distinct from 'https://welterbe-siedlungen-berlin.de/infostation-hufeisensiedlung/'
  );
  insert into public.project_links
    (project_id, category, title, url, language, last_checked_at, last_status, position)
  select pid, 'article', $hufeisensiedlt5$hufeisensiedlung.info, the Red Front: contrast with the traditional estate, forecourt and stairs$hufeisensiedlt5$, 'http://www.hufeisensiedlung.info/geschichte/bau-der-siedlung/die-rote-front.html', 'en', timestamptz '2026-12-14', 200, 5
  where not exists (
    select 1 from public.project_links
    where project_id = pid and url is not distinct from 'http://www.hufeisensiedlung.info/geschichte/bau-der-siedlung/die-rote-front.html'
  );
  insert into public.project_links
    (project_id, category, title, url, language, last_checked_at, last_status, position)
  select pid, 'visitor', $hufeisensiedlt6$Tautes Heim: tours, garden-city motifs in serial housing$hufeisensiedlt6$, 'https://www.tautes-heim.de/fuehrungen.html', 'en', timestamptz '2026-12-14', 200, 6
  where not exists (
    select 1 from public.project_links
    where project_id = pid and url is not distinct from 'https://www.tautes-heim.de/fuehrungen.html'
  );
  insert into public.project_links
    (project_id, category, title, url, language, last_checked_at, last_status, position)
  select pid, 'database', $hufeisensiedlt7$UNESCO World Heritage Centre, Berlin Modernism Housing Estates (now seven estates)$hufeisensiedlt7$, 'https://whc.unesco.org/en/list/1239', 'en', timestamptz '2026-12-14', 200, 7
  where not exists (
    select 1 from public.project_links
    where project_id = pid and url is not distinct from 'https://whc.unesco.org/en/list/1239'
  );
  insert into public.project_links
    (project_id, category, title, url, language, last_checked_at, last_status, position)
  select pid, 'encyclopedia', $hufeisensiedlt8$Wikipedia (single source for: clinker brick colors, ice-age pond)$hufeisensiedlt8$, 'https://en.wikipedia.org/wiki/Hufeisensiedlung', 'en', timestamptz '2026-12-14', 200, 8
  where not exists (
    select 1 from public.project_links
    where project_id = pid and url is not distinct from 'https://en.wikipedia.org/wiki/Hufeisensiedlung'
  );
end
$seed$;
