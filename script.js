document.addEventListener('DOMContentLoaded', function () {
  // === 1. DATA SPASIAL ===
  const LEZ_ZONES = {
    ring1: {
      coords: [[-7.8038, 110.3620], [-7.8038, 110.3665], [-7.8085, 110.3665], [-7.8085, 110.3620]],
      style: { color: '#2c4c3e', weight: 2, fillColor: '#2c4c3e', fillOpacity: 0.12 },
      tooltip: 'Ring 1 — Inti Keraton'
    },
    ring2: {
      coords: [[-7.8050, 110.3575], [-7.8050, 110.3620], [-7.8105, 110.3620], [-7.8105, 110.3575]],
      style: { color: '#a66a1d', weight: 1.8, dashArray: '6 4', fillColor: '#a66a1d', fillOpacity: 0.09 },
      tooltip: 'Ring 2 — Penyangga'
    },
    ring3: {
      coords: [[-7.8085, 110.3575], [-7.8085, 110.3680], [-7.8138, 110.3680], [-7.8138, 110.3575]],
      style: { color: '#8b4a2b', weight: 1.8, dashArray: '4 4', fillColor: '#8b4a2b', fillOpacity: 0.07 },
      tooltip: 'Ring 3 — Akses Luar'
    }
  };

  const SENSORS = [
    { name: 'Plataran Rotowijayan', coords: [-7.8054, 110.3635], pm25: 11, color: '#2c4c3e' },
    { name: 'Taman Sari Timur', coords: [-7.8096, 110.3602], pm25: 14, color: '#2c4c3e' },
    { name: 'Jl. Ngasem – Kadipaten', coords: [-7.8068, 110.3585], pm25: 21, color: '#a66a1d' },
    { name: 'Alun-Alun Kidul', coords: [-7.8118, 110.3632], pm25: 49, color: '#9e2a2b' }
  ];

  // Simpul Ring 2 (Kantong Drop-off), Ring 3 (Penyangga Luar), dan Halte Trans Jogja
  const BUS_STOPS = [
    // 3 Kantong Drop-off (Ring 2)
    { name: 'Terminal Ngabean (Drop-off)', coords: [-7.8027, 110.3563], note: 'Ring 2 • Kantong Drop-off Barat' },
    { name: 'TPB Katamso 1 Purawisata (Drop-off)', coords: [-7.8124, 110.3698], note: 'Ring 2 • Kantong Drop-off Timur/Selatan' },
    { name: 'Abu Bakar Ali (Drop-off)', coords: [-7.7894, 110.3662], note: 'Ring 2 • Kantong Drop-off Utara' },

    // Simpul Penyangga Luar (Ring 3)
    { name: 'Terminal Jombor', coords: [-7.7466, 110.3620], note: 'Ring 3 • Simpul Penyangga Utara' },
    { name: 'RA Monjali', coords: [-7.7524, 110.3688], note: 'Ring 3 • Simpul Penyangga Utara' },
    { name: 'Area Parkir STIE', coords: [-7.7556, 110.3910], note: 'Ring 3 • Simpul Penyangga Utara' },
    { name: 'RA Ambarketawang', coords: [-7.8017, 110.3204], note: 'Ring 3 • Simpul Penyangga Barat' },
    { name: 'Stasiun Maguwo', coords: [-7.7867, 110.4288], note: 'Ring 3 • Simpul Penyangga Timur' },
    { name: 'JEC (Jogja Expo Center)', coords: [-7.7984, 110.4027], note: 'Ring 3 • Simpul Penyangga Timur' },
    { name: 'Gembira Loka', coords: [-7.8062, 110.3967], note: 'Ring 3 • Simpul Penyangga Timur' },
    { name: 'Terminal Giwangan', coords: [-7.8342, 110.3926], note: 'Ring 3 • Simpul Penyangga Selatan' },

    // Halte Aktif Sekitar Jeron Beteng
    { name: 'Halte KHA Dahlan 1', coords: [-7.8012, 110.3587], note: 'Jl. KH. Ahmad Dahlan No. 60 • 05.29–22.00' },
    { name: 'Halte Senopati', coords: [-7.8014, 110.3672], note: 'Prawirodirjan • Terdekat ke Keraton' },
    { name: 'Halte Jokteng Wetan', coords: [-7.8152, 110.3692], note: 'Jl. Kolonel Sugiyono • 06.00–22.00' },
    { name: 'TPB MT Haryono 1 Jokteng Kulon', coords: [-7.8147, 110.3568], note: 'Suryodiningratan • Sisi Barat Daya' }
  ];

  const HALTES = [
    { id: 'H1', name: 'Halte H1 — Rotowijayan', coords: [-7.8058, 110.3627], facilities: 'Ramp akses, rak sepeda, dan papan QR' },
    { id: 'H2', name: 'Halte H2 — Taman Sari', coords: [-7.8101, 110.3592], facilities: 'Ramp akses, ruang teduh, dan papan QR' },
    { id: 'H3', name: 'Halte H3 — Alun-Alun Kidul', coords: [-7.8115, 110.3622], facilities: 'Rak sepeda dan jalur pemandu' },
    { id: 'H4', name: 'Halte H4 — Plengkung Wijilan', coords: [-7.8074, 110.3663], facilities: 'Ramp akses, rak sepeda, dan papan QR' }
  ];

  const ROUTES = {
    walking: [
      { id: 'w1', title: 'Halte Senopati → Keraton', profile: 'foot', distance: '~750 m', duration: '~10 mnt', traffic: 'Lintasan pedestrian', isLow: true, color: '#2c4c3e', outline: '#1b3026', waypoints: [[-7.8014, 110.3672], [-7.8054, 110.3642]] },
      { id: 'w2', title: 'Keraton → Alun-Alun Kidul', profile: 'foot', distance: '~1,1 km', duration: '~14 mnt', traffic: 'Melalui gang kampung', isLow: true, color: '#2c4c3e', outline: '#1b3026', waypoints: [[-7.8054, 110.3642], [-7.8119, 110.3632]] },
      { id: 'w3', title: 'Keraton → Taman Sari → Alun-Alun Kidul', profile: 'foot', distance: '~1,4 km', duration: '~18 mnt', traffic: 'Jalur gang Taman Sari', isLow: true, color: '#8b4a2b', outline: '#582e1a', waypoints: [[-7.8054, 110.3642], [-7.8101, 110.3593], [-7.8119, 110.3632]] },
      { id: 'w4', title: 'Terminal Ngabean → Taman Sari', profile: 'foot', distance: '~1,1 km', duration: '~14 mnt', traffic: 'Via gang Ngasem', isLow: true, color: '#2c4c3e', outline: '#1b3026', waypoints: [[-7.8027, 110.3563], [-7.8101, 110.3593]] },
      { id: 'w5', title: 'TPB Katamso 1 → Alun-Alun Kidul', profile: 'foot', distance: '~850 m', duration: '~11 mnt', traffic: 'Via gang Langenastran', isLow: true, color: '#4c3f7a', outline: '#2f264f', waypoints: [[-7.8124, 110.3698], [-7.8119, 110.3632]] },
      { id: 'w6', title: 'Jokteng Kulon → Alkid → Wijilan', profile: 'foot', distance: '~1,8 km', duration: '~22 mnt', traffic: 'Lintas selatan / Gading', isLow: true, color: '#a66a1d', outline: '#6e4510', waypoints: [[-7.8147, 110.3568], [-7.8119, 110.3632], [-7.8074, 110.3663]] },
      { id: 'w7', title: 'Halte KHA Dahlan 1 → Pasar Ngasem → Keraton', profile: 'foot', distance: '~1,5 km', duration: '~19 mnt', traffic: 'Padat pada jam pasar', isLow: false, color: '#9e2a2b', outline: '#641819', waypoints: [[-7.8012, 110.3587], [-7.8068, 110.3585], [-7.8054, 110.3642]] },
      { id: 'w8', title: 'Halte Jokteng Wetan → Plengkung Nirbaya → Alkid', profile: 'foot', distance: '~1,1 km', duration: '~14 mnt', traffic: 'Akses tenggara / Gading', isLow: true, color: '#2c4c3e', outline: '#1b3026', waypoints: [[-7.8152, 110.3692], [-7.8134, 110.3631], [-7.8119, 110.3632]] },
      { id: 'w9', title: 'Museum Sonobudoyo → Alun-Alun Utara → Keraton', profile: 'foot', distance: '~600 m', duration: '~8 mnt', traffic: 'Koridor utara', isLow: true, color: '#2c4c3e', outline: '#1b3026', waypoints: [[-7.8022, 110.3639], [-7.8035, 110.3643], [-7.8054, 110.3642]] },
      { id: 'w10', title: 'Taman Sari → Sumur Gumuling → Plengkung Wijilan', profile: 'foot', distance: '~1,6 km', duration: '~21 mnt', traffic: 'Jalur gang cagar budaya', isLow: true, color: '#2c4c3e', outline: '#1b3026', waypoints: [[-7.8101, 110.3593], [-7.8089, 110.3582], [-7.8074, 110.3663]] }
    ],
    driving: [
      { id: 'd1', title: 'Keraton → Alun-Alun Kidul (Pembanding)', profile: 'driving', distance: '~1,5 km', duration: '~6 mnt', traffic: 'Akses terbatas / pembanding', isLow: false, color: '#8b4a2b', outline: '#582e1a', waypoints: [[-7.8054, 110.3642], [-7.8119, 110.3632]] },
      { id: 'd2', title: 'Halte Senopati → Keraton (Pembanding)', profile: 'driving', distance: '~1,4 km', duration: '~5 mnt', traffic: 'Akses terbatas / pembanding', isLow: false, color: '#8b4a2b', outline: '#582e1a', waypoints: [[-7.8014, 110.3672], [-7.8054, 110.3642]] }
    ],
    transit: [
      {
        id: 't_r3_utara',
        title: 'Ring 3 Utara: Terminal Jombor → RA Monjali → Area Parkir STIE → Abu Bakar Ali',
        profile: 'driving',
        distance: '~8,5 km',
        duration: '~25 mnt',
        traffic: 'Koridor Penyangga Utara → Drop-off ABA',
        isLow: true,
        color: '#2c4c3e',
        outline: '#1b3026',
        waypoints: [
          [-7.7466, 110.3620],
          [-7.7524, 110.3688],
          [-7.7556, 110.3910],
          [-7.7894, 110.3662]
        ]
      },
      {
        id: 't_r3_barat',
        title: 'Ring 3 Barat: RA Ambarketawang → Ngabean',
        profile: 'driving',
        distance: '~5,8 km',
        duration: '~18 mnt',
        traffic: 'Koridor Penyangga Barat → Drop-off Ngabean',
        isLow: true,
        color: '#4c3f7a',
        outline: '#2f264f',
        waypoints: [
          [-7.8017, 110.3204],
          [-7.8027, 110.3563]
        ]
      },
      {
        id: 't_r3_timur',
        title: 'Ring 3 Timur: Stasiun Maguwo → JEC → Gembira Loka → Purawisata',
        profile: 'driving',
        distance: '~9,2 km',
        duration: '~28 mnt',
        traffic: 'Koridor Penyangga Timur → Drop-off Purawisata',
        isLow: true,
        color: '#8b4a2b',
        outline: '#582e1a',
        waypoints: [
          [-7.7867, 110.4288],
          [-7.7984, 110.4027],
          [-7.8062, 110.3967],
          [-7.8124, 110.3698]
        ]
      },
      {
        id: 't_r3_selatan',
        title: 'Ring 3 Selatan: Terminal Giwangan → Purawisata → Ngabean',
        profile: 'driving',
        distance: '~6,4 km',
        duration: '~20 mnt',
        traffic: 'Koridor Penyangga Selatan → Drop-off Purawisata & Ngabean',
        isLow: true,
        color: '#a66a1d',
        outline: '#6e4510',
        waypoints: [
          [-7.8342, 110.3926],
          [-7.8124, 110.3698],
          [-7.8147, 110.3568],
          [-7.8027, 110.3563]
        ]
      },
      {
        id: 't_r2_feeder',
        title: 'Ring 2 (Feeder Drop-off): Abu Bakar Ali → Ngabean → Purawisata',
        profile: 'driving',
        distance: '~4,8 km',
        duration: '~15 mnt',
        traffic: 'Shuttle Penghubung Antar Kantong Drop-off',
        isLow: true,
        color: '#0f766e',
        outline: '#115e59',
        waypoints: [
          [-7.7894, 110.3662],
          [-7.8027, 110.3563],
          [-7.8124, 110.3698]
        ]
      },
      {
        id: 't_r1_ev',
        title: 'Ring 1 (Inti): Bus Listrik EV — Abu Bakar Ali → Keraton → Alkid → Purawisata',
        profile: 'driving',
        distance: '~4,6 km',
        duration: '~18 mnt',
        traffic: '08.00–17.00 • Rendah Emisi (Inti Jeron Beteng)',
        isLow: true,
        color: '#059669',
        outline: '#065f46',
        waypoints: [
          [-7.7894, 110.3662],
          [-7.8035, 110.3643],
          [-7.8054, 110.3642],
          [-7.8119, 110.3632],
          [-7.8124, 110.3698]
        ]
      }
    ],
    cycling: [
      { id: 'c1', title: 'Jalur Sepeda Kawasan', profile: 'bike', distance: '~2,1 km', duration: '~11 mnt', traffic: 'Lancar • rendah emisi', isLow: true, color: '#2c4c3e', outline: '#1b3026', waypoints: [[-7.8054, 110.3642], [-7.8101, 110.3593], [-7.8119, 110.3632]] }
    ]
  };

  // === 2. ROUTING OSRM ===
  const osrmCache = {};

  function parseOsrmSteps(routeObj) {
    const steps = [];
    routeObj.legs.forEach(leg => {
      leg.steps.forEach(st => {
        const name = st.name && st.name.trim() ? st.name : 'gang/jalan kecil';
        const dist = Math.round(st.distance);
        let icon = 'fa-arrow-up';
        const mod = (st.maneuver && st.maneuver.modifier) || '';
        if (mod.includes('left')) icon = 'fa-arrow-turn-left';
        else if (mod.includes('right')) icon = 'fa-arrow-turn-right';
        else if (st.maneuver && st.maneuver.type === 'arrive') icon = 'fa-flag-checkered';
        steps.push({
          icon,
          text: st.maneuver.type === 'arrive' ? 'Tiba di tujuan' : `${dist} m • ${name}`,
          loc: [st.maneuver.location[1], st.maneuver.location[0]]
        });
      });
    });
    return steps;
  }

  async function fetchOsrmRoute(route) {
    if (osrmCache[route.id]) return osrmCache[route.id];
    const coordStr = route.waypoints.map(p => `${p[1]},${p[0]}`).join(';');
    const profile = route.profile || 'foot';
    const url = `https://router.project-osrm.org/route/v1/${profile}/${coordStr}?overview=full&geometries=geojson&steps=true&alternatives=true`;
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error('OSRM error');
      const data = await res.json();
      if (!data.routes || !data.routes.length) throw new Error('No route');
      const r0 = data.routes[0];
      const result = {
        coords: r0.geometry.coordinates.map(c => [c[1], c[0]]),
        distanceText: r0.distance >= 1000 ? `${(r0.distance / 1000).toFixed(2).replace('.', ',')} km` : `${Math.round(r0.distance)} m`,
        durationText: `${Math.max(1, Math.round(r0.duration / 60))} mnt`,
        steps: parseOsrmSteps(r0),
        altCoords: data.routes.slice(1).map(alt => alt.geometry.coordinates.map(c => [c[1], c[0]]))
      };
      osrmCache[route.id] = result;
      return result;
    } catch (err) {
      return {
        coords: route.waypoints,
        distanceText: route.distance,
        durationText: route.duration,
        steps: [{ icon: 'fa-arrow-up', text: 'Mode luring: garis penghubung' }],
        altCoords: []
      };
    }
  }

  // === 3. NAVIGASI RINGKASAN <-> PETA ===
  const dashView = document.getElementById('dashboardView');
  const mapView = document.getElementById('mapView');
  const btnDash = document.getElementById('btnViewDash');
  const btnMap = document.getElementById('btnViewMap');

  function openMapView() {
    dashView.classList.remove('active'); mapView.classList.add('active');
    btnDash.classList.remove('active'); btnMap.classList.add('active');
    setTimeout(() => map.invalidateSize(), 120);
  }
  function openDashView() {
    mapView.classList.remove('active'); dashView.classList.add('active');
    btnMap.classList.remove('active'); btnDash.classList.add('active');
  }
  btnDash.addEventListener('click', openDashView);
  btnMap.addEventListener('click', openMapView);
  document.getElementById('btnHeroOpenMap').addEventListener('click', openMapView);

  // === 4. INISIALISASI PETA LEAFLET ===
  const map = L.map('map', { zoomControl: false }).setView([-7.8082, 110.3622], 14);
  L.control.zoom({ position: 'topright' }).addTo(map);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap',
    maxZoom: 19
  }).addTo(map);

  const lezLayers = {};
  Object.keys(LEZ_ZONES).forEach(k => {
    lezLayers[k] = L.polygon(LEZ_ZONES[k].coords, LEZ_ZONES[k].style).bindTooltip(LEZ_ZONES[k].tooltip).addTo(map);
  });
  document.querySelectorAll('input[data-zone]').forEach(cb => {
    cb.addEventListener('change', e => e.target.checked ? map.addLayer(lezLayers[e.target.dataset.zone]) : map.removeLayer(lezLayers[e.target.dataset.zone]));
  });

  const trafficLayer = L.layerGroup().addTo(map);
  L.polyline([[-7.8027, 110.3563], [-7.8068, 110.3578]], { color: '#9e2a2b', weight: 6, opacity: 0.45 }).bindTooltip('Ruas padat (simulasi)').addTo(trafficLayer);
  document.querySelectorAll('input[data-overlay="trafficLayer"]').forEach(cb => {
    cb.addEventListener('change', e => e.target.checked ? map.addLayer(trafficLayer) : map.removeLayer(trafficLayer));
  });

  const sensorList = document.getElementById('sensorList');
  SENSORS.forEach(s => {
    L.marker(s.coords, {
      icon: L.divIcon({
        className: '',
        html: `<div style="background:${s.color};color:#fff;padding:2px 7px;border-radius:4px;font-size:10px;font-weight:600;border:1px solid #fff">${s.pm25} µg</div>`,
        iconSize: [52, 20], iconAnchor: [26, 10]
      })
    }).addTo(map);
    const row = document.createElement('div');
    row.className = 'card';
    row.style.cssText = 'display:flex;justify-content:space-between;padding:8px 10px;';
    row.innerHTML = `<span style="font-size:11.5px;font-weight:500">${s.name}</span><b style="font-size:11.5px;color:${s.color}">${s.pm25} µg</b>`;
    row.addEventListener('click', () => map.flyTo(s.coords, 17));
    sensorList.appendChild(row);
  });

  const busStopList = document.getElementById('busStopList');
  BUS_STOPS.forEach(b => {
    L.marker(b.coords, {
      icon: L.divIcon({
        className: '',
        html: `<div style="width:24px;height:24px;border-radius:50%;background:#4c3f7a;color:#fff;border:2px solid #fff;display:flex;align-items:center;justify-content:center;font-size:9.5px"><i class="fa-solid fa-bus"></i></div>`,
        iconSize: [24, 24], iconAnchor: [12, 12]
      })
    }).bindTooltip(`<b>${b.name}</b><br>${b.note}`).addTo(map);
    const row = document.createElement('div');
    row.className = 'card';
    row.innerHTML = `<b style="font-size:11.5px;color:#4c3f7a">${b.name}</b><div style="font-size:10px;color:#5a625e">${b.note}</div>`;
    row.addEventListener('click', () => map.flyTo(b.coords, 16));
    busStopList.appendChild(row);
  });

  const qrModal = document.getElementById('qrModal');
  document.getElementById('qrCloseBtn').addEventListener('click', () => qrModal.classList.remove('open'));
  function openQr(id, name) {
    const url = window.location.href.split('?')[0] + '?halte=' + id;
    document.getElementById('qrTitle').textContent = name;
    document.getElementById('qrUrlText').textContent = url;
    const c = document.getElementById('qrcodeContainer');
    c.innerHTML = '';
    if (typeof QRCode !== 'undefined') new QRCode(c, { text: url, width: 140, height: 140 });
    qrModal.classList.add('open');
  }

  const halteList = document.getElementById('halteList');
  HALTES.forEach(h => {
    L.marker(h.coords, {
      icon: L.divIcon({
        className: '',
        html: `<div style="width:24px;height:24px;border-radius:50%;background:#8b4a2b;color:#fff;border:2px solid #fff;display:flex;align-items:center;justify-content:center;font-size:9.5px"><i class="fa-solid fa-bus-simple"></i></div>`,
        iconSize: [24, 24], iconAnchor: [12, 12]
      })
    }).bindTooltip(h.name).addTo(map);
    const row = document.createElement('div');
    row.className = 'card';
    row.style.cssText = 'display:flex;justify-content:space-between;align-items:center;';
    row.innerHTML = `<div><b style="font-size:11.5px">${h.name}</b><div style="font-size:10px;color:#5a625e">${h.facilities}</div></div><i class="fa-solid fa-qrcode" style="color:#8b4a2b"></i>`;
    row.addEventListener('click', () => openQr(h.id, h.name));
    halteList.appendChild(row);
  });

  // === 5. NAVIGASI RUTE ===
  function getBearing(p1, p2) {
    const lat1 = p1[0] * Math.PI / 180, lat2 = p2[0] * Math.PI / 180;
    const dLng = (p2[1] - p1[1]) * Math.PI / 180;
    return (Math.atan2(Math.sin(dLng) * Math.cos(lat2), Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng)) * 180 / Math.PI + 360) % 360;
  }

  const activeRouteGroup = L.layerGroup().addTo(map);
  const sidebar = document.getElementById('mapSidebar');
  const gmapTop = document.getElementById('gmapTopBanner');
  const gmapEta = document.getElementById('gmapEtaBar');
  const btnSim = document.getElementById('btnSimToggle');
  let userMarker = null, simTimer = null, currentOsrmData = null;

  function stopSimulation() {
    if (simTimer) { clearInterval(simTimer); simTimer = null; }
    btnSim.innerHTML = '<i class="fa-solid fa-play"></i> Simulasi';
  }

  function drawRoadSnappedRoute(route, osrm) {
    activeRouteGroup.clearLayers();
    if (osrm.altCoords && osrm.altCoords.length) {
      osrm.altCoords.forEach(alt => {
        L.polyline(alt, { color: '#9ca3af', weight: 5, opacity: 0.55, dashArray: '6 8' })
          .bindTooltip('Rute alternatif').addTo(activeRouteGroup);
      });
    }
    L.polyline(osrm.coords, { color: route.outline || '#1b3026', weight: 9, opacity: 0.8, lineCap: 'round', lineJoin: 'round' }).addTo(activeRouteGroup);
    const poly = L.polyline(osrm.coords, { color: route.color || '#2c4c3e', weight: 5.5, opacity: 1, lineCap: 'round', lineJoin: 'round' }).addTo(activeRouteGroup);

    const step = Math.max(1, Math.floor(osrm.coords.length / 9));
    for (let i = step; i < osrm.coords.length - 1; i += step) {
      const ang = getBearing(osrm.coords[i], osrm.coords[i + 1]);
      L.marker(osrm.coords[i], {
        icon: L.divIcon({
          className: 'gmap-chevron',
          html: `<div style="transform:rotate(${ang}deg)"><i class="fa-solid fa-chevron-up"></i></div>`,
          iconSize: [12, 12], iconAnchor: [6, 6]
        }),
        interactive: false
      }).addTo(activeRouteGroup);
    }

    const end = osrm.coords[osrm.coords.length - 1];
    L.circleMarker(end, { radius: 7, color: '#fff', weight: 2, fillColor: '#9e2a2b', fillOpacity: 1 })
      .bindTooltip('Tujuan').addTo(activeRouteGroup);
    return poly;
  }

  function placeUserDot(latlng) {
    const icon = L.divIcon({
      className: '',
      html: `<div class="gmap-user-wrap"><div class="gmap-user-dot"></div></div>`,
      iconSize: [40, 40], iconAnchor: [20, 20]
    });
    if (userMarker) activeRouteGroup.removeLayer(userMarker);
    userMarker = L.marker(latlng, { icon, zIndexOffset: 1000 }).addTo(activeRouteGroup);
  }

  async function startGmapNavigation(route) {
    stopSimulation();
    openMapView();
    sidebar.classList.add('nav-hidden');
    gmapTop.classList.add('show');
    gmapEta.classList.add('show');
    document.getElementById('gmapTurnInstruction').textContent = 'Menghitung rute tercepat...';
    document.getElementById('gmapTurnSub').textContent = route.title;

    const osrm = await fetchOsrmRoute(route);
    currentOsrmData = osrm;
    const poly = drawRoadSnappedRoute(route, osrm);
    map.fitBounds(poly.getBounds(), { padding: [70, 70] });
    placeUserDot(osrm.coords[0]);

    const st0 = osrm.steps[0] || { icon: 'fa-arrow-up', text: 'Ikuti jalur menuju tujuan' };
    document.getElementById('gmapTurnIcon').className = 'fa-solid ' + st0.icon;
    document.getElementById('gmapTurnInstruction').textContent = st0.text;
    document.getElementById('gmapEtaTime').textContent = osrm.durationText;
    document.getElementById('gmapEtaSub').textContent = `${osrm.distanceText} • ${route.traffic}`;
  }

  btnSim.addEventListener('click', () => {
    if (!currentOsrmData || currentOsrmData.coords.length < 2) return;
    if (simTimer) { stopSimulation(); return; }
    btnSim.innerHTML = '<i class="fa-solid fa-pause"></i> Jeda';
    const coords = currentOsrmData.coords;
    let idx = 0;
    simTimer = setInterval(() => {
      if (idx >= coords.length - 1) {
        stopSimulation();
        document.getElementById('gmapTurnIcon').className = 'fa-solid fa-flag-checkered';
        document.getElementById('gmapTurnInstruction').textContent = 'Tiba di tujuan';
        return;
      }
      placeUserDot(coords[idx]);
      map.panTo(coords[idx], { animate: true, duration: 0.25 });
      const stepIdx = Math.min(currentOsrmData.steps.length - 1, Math.floor((idx / coords.length) * currentOsrmData.steps.length));
      const st = currentOsrmData.steps[stepIdx];
      if (st) {
        document.getElementById('gmapTurnIcon').className = 'fa-solid ' + st.icon;
        document.getElementById('gmapTurnInstruction').textContent = st.text;
      }
      idx++;
    }, 220);
  });

  document.getElementById('btnExitNav').addEventListener('click', () => {
    stopSimulation();
    gmapTop.classList.remove('show');
    gmapEta.classList.remove('show');
    sidebar.classList.remove('nav-hidden');
  });

  // === 6. RENDER MODE, KALKULATOR CO2 & TABEL ===
  const footTipBox = document.getElementById('footTipBox');

  function renderMode(mode) {
    document.querySelectorAll('.mode-btn').forEach(b => b.className = 'mode-btn' + (b.dataset.mode === mode ? ' active-' + mode : ''));
    footTipBox.style.display = mode === 'walking' ? 'block' : 'none';

    const list = ROUTES[mode];
