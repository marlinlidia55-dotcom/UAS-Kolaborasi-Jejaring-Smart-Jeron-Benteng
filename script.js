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
      tooltip: 'Ring 2 — Drop-off'
    },
    ring3: {
      coords: [[-7.8085, 110.3575], [-7.8085, 110.3680], [-7.8138, 110.3680], [-7.8138, 110.3575]],
      style: { color: '#8b4a2b', weight: 1.8, dashArray: '4 4', fillColor: '#8b4a2b', fillOpacity: 0.07 },
      tooltip: 'Ring 3 — Parkir Luar'
    }
  };

  const SENSORS = [
    { name: 'Plataran Rotowijayan', coords: [-7.8054, 110.3635], pm25: 11, color: '#2c4c3e' },
    { name: 'Taman Sari Timur', coords: [-7.8096, 110.3602], pm25: 14, color: '#2c4c3e' },
    { name: 'Jl. Ngasem – Kadipaten', coords: [-7.8068, 110.3585], pm25: 21, color: '#a66a1d' },
    { name: 'Alun-Alun Kidul', coords: [-7.8118, 110.3632], pm25: 49, color: '#9e2a2b' }
  ];

  const BUS_STOPS = [
    { name: 'Terminal Ngabean (Drop-off)', coords: [-7.8027, 110.3563], note: 'Ring 2 • Drop-off Barat', nextArrival: '±6 mnt (Ring 3 Barat / Feeder)', schedule: 'Tiap 10–15 mnt (05.30–20.30 WIB)' },
    { name: 'TPB Katamso 1 Purawisata (Drop-off)', coords: [-7.8124, 110.3698], note: 'Ring 2 • Drop-off Timur/Selatan', nextArrival: '±4 mnt (Ring 3 Timur / EV)', schedule: 'Tiap 10–15 mnt (05.30–20.30 WIB)' },
    { name: 'Abu Bakar Ali (Drop-off)', coords: [-7.7894, 110.3662], note: 'Ring 2 • Drop-off Utara', nextArrival: '±8 mnt (Ring 3 Utara / EV)', schedule: 'Tiap 10–15 mnt (05.30–21.00 WIB)' },
    { name: 'Terminal Jombor', coords: [-7.7466, 110.3620], note: 'Ring 3 • Penyangga Utara', nextArrival: '±5 mnt (Koridor Utara → ABA)', schedule: 'Tiap 12–15 mnt (05.30–20.30 WIB)' },
    { name: 'RA Monjali', coords: [-7.7524, 110.3688], note: 'Ring 3 • Penyangga Utara', nextArrival: '±9 mnt (Koridor Utara → ABA)', schedule: 'Tiap 12–15 mnt (05.30–20.30 WIB)' },
    { name: 'Area Parkir STIE', coords: [-7.7556, 110.3910], note: 'Ring 3 • Penyangga Utara', nextArrival: '±11 mnt (Koridor Utara → ABA)', schedule: 'Tiap 12–15 mnt (05.30–20.30 WIB)' },
    { name: 'RA Ambarketawang', coords: [-7.8017, 110.3204], note: 'Ring 3 • Penyangga Barat', nextArrival: '±7 mnt (Koridor Barat → Ngabean)', schedule: 'Tiap 15 mnt (05.30–20.30 WIB)' },
    { name: 'Stasiun Maguwo', coords: [-7.7867, 110.4288], note: 'Ring 3 • Penyangga Timur', nextArrival: '±10 mnt (Koridor Timur → Purawisata)', schedule: 'Tiap 15 mnt (05.30–20.30 WIB)' },
    { name: 'JEC (Jogja Expo Center)', coords: [-7.7984, 110.4027], note: 'Ring 3 • Penyangga Timur', nextArrival: '±6 mnt (Koridor Timur → Purawisata)', schedule: 'Tiap 12–15 mnt (05.30–20.30 WIB)' },
    { name: 'Gembira Loka', coords: [-7.8062, 110.3967], note: 'Ring 3 • Penyangga Timur', nextArrival: '±4 mnt (Koridor Timur → Purawisata)', schedule: 'Tiap 12–15 mnt (05.30–20.30 WIB)' },
    { name: 'Terminal Giwangan', coords: [-7.8342, 110.3926], note: 'Ring 3 • Penyangga Selatan', nextArrival: '±8 mnt (Koridor Selatan → Ngabean)', schedule: 'Tiap 10–15 mnt (05.30–20.30 WIB)' },
    { name: 'Halte KHA Dahlan 1', coords: [-7.8012, 110.3587], note: 'Jl. KH. Ahmad Dahlan No. 60 • 05.29–22.00', nextArrival: '±5 mnt', schedule: 'Tiap 10–15 mnt' },
    { name: 'Halte Senopati', coords: [-7.8014, 110.3672], note: 'Prawirodirjan • Terdekat ke Keraton', nextArrival: '±7 mnt', schedule: 'Tiap 10–15 mnt' },
    { name: 'Halte Jokteng Wetan', coords: [-7.8152, 110.3692], note: 'Jl. Kolonel Sugiyono • 06.00–22.00', nextArrival: '±6 mnt', schedule: 'Tiap 10–15 mnt' },
    { name: 'TPB MT Haryono 1 Jokteng Kulon', coords: [-7.8147, 110.3568], note: 'Suryodiningratan • Sisi Barat Daya', nextArrival: '±9 mnt', schedule: 'Tiap 12–15 mnt' }
  ];

  const HALTES = [
    { id: 'H1', name: 'Halte H1 — Rotowijayan', coords: [-7.8058, 110.3627], facilities: 'Ramp akses, rak sepeda, papan QR' },
    { id: 'H2', name: 'Halte H2 — Taman Sari', coords: [-7.8101, 110.3592], facilities: 'Ramp akses, ruang teduh, papan QR' },
    { id: 'H3', name: 'Halte H3 — Alun-Alun Kidul', coords: [-7.8115, 110.3622], facilities: 'Rak sepeda, jalur pemandu' },
    { id: 'H4', name: 'Halte H4 — Plengkung Wijilan', coords: [-7.8074, 110.3663], facilities: 'Ramp akses, rak sepeda, papan QR' }
  ];

  const ROUTES = {
    walking: [
      { id: 'w1', title: 'Halte Senopati → Keraton', profile: 'foot', distance: '~750 m', duration: '~10 mnt', traffic: 'Jalur pedestrian', isLow: true, color: '#2c4c3e', outline: '#1b3026', waypoints: [[-7.8014, 110.3672], [-7.8054, 110.3642]] },
      { id: 'w2', title: 'Keraton → Alun-Alun Kidul', profile: 'foot', distance: '~1,1 km', duration: '~14 mnt', traffic: 'Lewat gang kampung', isLow: true, color: '#2c4c3e', outline: '#1b3026', waypoints: [[-7.8054, 110.3642], [-7.8119, 110.3632]] },
      { id: 'w3', title: 'Keraton → Taman Sari → Alun-Alun Kidul', profile: 'foot', distance: '~1,4 km', duration: '~18 mnt', traffic: 'Gang Taman Sari', isLow: true, color: '#2c4c3e', outline: '#1b3026', waypoints: [[-7.8054, 110.3642], [-7.8101, 110.3593], [-7.8119, 110.3632]] },
      { id: 'w4', title: 'Terminal Ngabean → Taman Sari', profile: 'foot', distance: '~1,1 km', duration: '~14 mnt', traffic: 'Lewat gang Ngasem', isLow: true, color: '#2c4c3e', outline: '#1b3026', waypoints: [[-7.8027, 110.3563], [-7.8101, 110.3593]] },
      { id: 'w5', title: 'TPB Katamso 1 → Alun-Alun Kidul', profile: 'foot', distance: '~850 m', duration: '~11 mnt', traffic: 'Lewat gang Langenastran', isLow: true, color: '#2c4c3e', outline: '#1b3026', waypoints: [[-7.8124, 110.3698], [-7.8119, 110.3632]] },
      { id: 'w6', title: 'Jokteng Kulon → Alkid → Wijilan', profile: 'foot', distance: '~1,8 km', duration: '~22 mnt', traffic: 'Lintas selatan / Gading', isLow: true, color: '#2c4c3e', outline: '#1b3026', waypoints: [[-7.8147, 110.3568], [-7.8119, 110.3632], [-7.8074, 110.3663]] },
      { id: 'w7', title: 'Halte KHA Dahlan 1 → Pasar Ngasem → Keraton', profile: 'foot', distance: '~1,5 km', duration: '~19 mnt', traffic: 'Ramai saat jam pasar', isLow: false, color: '#9e2a2b', outline: '#641819', waypoints: [[-7.8012, 110.3587], [-7.8068, 110.3585], [-7.8054, 110.3642]] },
      { id: 'w8', title: 'Halte Jokteng Wetan → Plengkung Nirbaya → Alkid', profile: 'foot', distance: '~1,1 km', duration: '~14 mnt', traffic: 'Akses tenggara / Gading', isLow: true, color: '#2c4c3e', outline: '#1b3026', waypoints: [[-7.8152, 110.3692], [-7.8134, 110.3631], [-7.8119, 110.3632]] },
      { id: 'w9', title: 'Museum Sonobudoyo → Alun-Alun Utara → Keraton', profile: 'foot', distance: '~600 m', duration: '~8 mnt', traffic: 'Jalur utara', isLow: true, color: '#2c4c3e', outline: '#1b3026', waypoints: [[-7.8022, 110.3639], [-7.8035, 110.3643], [-7.8054, 110.3642]] },
      { id: 'w10', title: 'Taman Sari → Sumur Gumuling → Plengkung Wijilan', profile: 'foot', distance: '~1,6 km', duration: '~21 mnt', traffic: 'Gang permukiman', isLow: true, color: '#2c4c3e', outline: '#1b3026', waypoints: [[-7.8101, 110.3593], [-7.8089, 110.3582], [-7.8074, 110.3663]] }
    ],
    transit: [
      { id: 't_r3_utara', title: 'Ring 3 Utara: Jombor → Monjali → STIE → Abu Bakar Ali', profile: 'driving', distance: '~8,5 km', duration: '~25 mnt', durationMin: 25, traffic: 'Penyangga Utara → ABA', isLow: true, color: '#4c3f7a', outline: '#2f264f', stops: ['Terminal Jombor', 'RA Monjali', 'Area Parkir STIE', 'Abu Bakar Ali (Drop-off)'], waypoints: [[-7.7466, 110.3620], [-7.7524, 110.3688], [-7.7556, 110.3910], [-7.7894, 110.3662]] },
      { id: 't_r3_barat', title: 'Ring 3 Barat: RA Ambarketawang → Ngabean', profile: 'driving', distance: '~5,8 km', duration: '~18 mnt', durationMin: 18, traffic: 'Penyangga Barat → Ngabean', isLow: true, color: '#4c3f7a', outline: '#2f264f', stops: ['RA Ambarketawang', 'Terminal Ngabean (Drop-off)'], waypoints: [[-7.8017, 110.3204], [-7.8027, 110.3563]] },
      { id: 't_r3_timur', title: 'Ring 3 Timur: Maguwo → JEC → Gembira Loka → Purawisata', profile: 'driving', distance: '~9,2 km', duration: '~28 mnt', durationMin: 28, traffic: 'Penyangga Timur → Purawisata', isLow: true, color: '#4c3f7a', outline: '#2f264f', stops: ['Stasiun Maguwo', 'JEC (Jogja Expo Center)', 'Gembira Loka', 'TPB Purawisata (Drop-off)'], waypoints: [[-7.7867, 110.4288], [-7.7984, 110.4027], [-7.8062, 110.3967], [-7.8124, 110.3698]] },
      { id: 't_r3_selatan', title: 'Ring 3 Selatan: Giwangan → Purawisata → Ngabean', profile: 'driving', distance: '~6,4 km', duration: '~20 mnt', durationMin: 20, traffic: 'Penyangga Selatan → Ngabean', isLow: true, color: '#4c3f7a', outline: '#2f264f', stops: ['Terminal Giwangan', 'TPB Purawisata (Drop-off)', 'Jokteng Kulon', 'Terminal Ngabean (Drop-off)'], waypoints: [[-7.8342, 110.3926], [-7.8124, 110.3698], [-7.8147, 110.3568], [-7.8027, 110.3563]] },
      { id: 't_r2_feeder', title: 'Ring 2 Feeder: Abu Bakar Ali → Ngabean → Purawisata', profile: 'driving', distance: '~4,8 km', duration: '~15 mnt', durationMin: 15, traffic: 'Penghubung 3 Drop-off', isLow: true, color: '#4c3f7a', outline: '#2f264f', stops: ['Abu Bakar Ali (Drop-off)', 'Terminal Ngabean (Drop-off)', 'TPB Purawisata (Drop-off)'], waypoints: [[-7.7894, 110.3662], [-7.8027, 110.3563], [-7.8124, 110.3698]] },
      { id: 't_r1_ev', title: 'Ring 1 EV: Abu Bakar Ali → Keraton → Alkid → Purawisata', profile: 'driving', distance: '~4,6 km', duration: '~18 mnt', durationMin: 18, traffic: '08.00–17.00 • Bus Listrik', isLow: true, color: '#059669', outline: '#065f46', stops: ['Abu Bakar Ali', 'Alun-Alun Utara', 'Keraton', 'Alun-Alun Kidul', 'TPB Purawisata'], waypoints: [[-7.7894, 110.3662], [-7.8035, 110.3643], [-7.8054, 110.3642], [-7.8119, 110.3632], [-7.8124, 110.3698]] }
    ],
    cycling: [
      { id: 'c1', title: 'Tilik Jeron Beteng (Rute Resmi Pemkot): Pasar Pakuncen → Ketanggungan → Sindurejan → Suryodiningratan → Magangan → Pasar Ngasem', profile: 'bike', distance: '~8,6 km', duration: '~35 mnt', traffic: 'Rute wisata sepeda resmi', isLow: true, color: '#0f766e', outline: '#115e59', waypoints: [[-7.7988, 110.3526], [-7.8035, 110.3518], [-7.8082, 110.3522], [-7.8147, 110.3568], [-7.8088, 110.3645], [-7.8068, 110.3585]] },
      { id: 'c2', title: 'Sumbu Filosofi & Heritage: Malioboro → Titik Nol → Keraton → Alun-Alun Kidul → Taman Sari → Plengkung Gading', profile: 'bike', distance: '~4,8 km', duration: '~22 mnt', traffic: 'Koridor wisata & sejarah', isLow: true, color: '#0f766e', outline: '#115e59', waypoints: [[-7.7926, 110.3658], [-7.8012, 110.3648], [-7.8054, 110.3642], [-7.8119, 110.3632], [-7.8101, 110.3593], [-7.8134, 110.3631]] },
      { id: 'c3', title: 'Putaran Santai Dalam Benteng: Keraton → Taman Sari → Alun-Alun Kidul', profile: 'bike', distance: '~2,6 km', duration: '~14 mnt', traffic: 'Ramah pemula • bebas asap', isLow: true, color: '#0f766e', outline: '#115e59', waypoints: [[-7.8054, 110.3642], [-7.8101, 110.3593], [-7.8119, 110.3632], [-7.8054, 110.3642]] }
    ]
  };

  // === 2. ROUTING OSRM ===
  const osrmCache = {};

  function parseOsrmSteps(routeObj) {
    const steps = [];
    if (!routeObj || !routeObj.legs) return steps;
    routeObj.legs.forEach(leg => {
      if (!leg.steps) return;
      leg.steps.forEach(st => {
        const name = st.name && st.name.trim() ? st.name : 'jalan / gang kecil';
        const dist = Math.round(st.distance || 0);
        let icon = 'fa-arrow-up';
        let label = `Lurus ${dist} m di ${name}`;
        const type = (st.maneuver && st.maneuver.type) || '';
        const mod = (st.maneuver && st.maneuver.modifier) || '';

        if (type === 'arrive') {
          icon = 'fa-flag-checkered';
          label = 'Sampai di tujuan';
        } else if (type === 'depart') {
          icon = 'fa-location-arrow';
          label = `Mulai jalan ${dist} m menuju ${name}`;
        } else if (mod.includes('slight left')) {
          icon = 'fa-arrow-up';
          label = `Belok kiri landai ${dist} m ke ${name}`;
        } else if (mod.includes('left')) {
          icon = 'fa-arrow-turn-left';
          label = `Belok kiri ${dist} m ke ${name}`;
        } else if (mod.includes('slight right')) {
          icon = 'fa-arrow-up';
          label = `Belok kanan landai ${dist} m ke ${name}`;
        } else if (mod.includes('right')) {
          icon = 'fa-arrow-turn-right';
          label = `Belok kanan ${dist} m ke ${name}`;
        } else if (mod.includes('uturn')) {
          icon = 'fa-rotate-left';
          label = `Putar balik menuju ${name}`;
        }

        steps.push({
          icon,
          text: label,
          loc: st.maneuver && st.maneuver.location ? [st.maneuver.location[1], st.maneuver.location[0]] : null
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
        durationSec: r0.duration,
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
        durationSec: (route.durationMin || 15) * 60,
        steps: [{ icon: 'fa-arrow-up', text: 'Offline: ikuti garis penghubung di peta' }],
        altCoords: []
      };
    }
  }

  // === 3. PINDAH RINGKASAN <-> PETA ===
  const dashView = document.getElementById('dashboardView');
  const mapView = document.getElementById('mapView');
  const btnDash = document.getElementById('btnViewDash');
  const btnMap = document.getElementById('btnViewMap');
  const btnHeroOpenMap = document.getElementById('btnHeroOpenMap');

  function openMapView() {
    if (dashView) dashView.classList.remove('active');
    if (mapView) mapView.classList.add('active');
    if (btnDash) btnDash.classList.remove('active');
    if (btnMap) btnMap.classList.add('active');
    setTimeout(() => map.invalidateSize(), 120);
  }
  function openDashView() {
    if (mapView) mapView.classList.remove('active');
    if (dashView) dashView.classList.add('active');
    if (btnMap) btnMap.classList.remove('active');
    if (btnDash) btnDash.classList.add('active');
  }
  if (btnDash) btnDash.addEventListener('click', openDashView);
  if (btnMap) btnMap.addEventListener('click', openMapView);
  if (btnHeroOpenMap) btnHeroOpenMap.addEventListener('click', openMapView);

  // === 4. PETA LEAFLET ===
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
    cb.addEventListener('change', e => {
      const layer = lezLayers[e.target.dataset.zone];
      if (!layer) return;
      if (e.target.checked) map.addLayer(layer);
      else map.removeLayer(layer);
    });
  });

  const trafficLayer = L.layerGroup().addTo(map);
  L.polyline([[-7.8027, 110.3563], [-7.8068, 110.3578]], { color: '#9e2a2b', weight: 6, opacity: 0.45 }).bindTooltip('Ruas padat (simulasi)').addTo(trafficLayer);
  document.querySelectorAll('input[data-overlay="trafficLayer"]').forEach(cb => {
    cb.addEventListener('change', e => {
      if (e.target.checked) map.addLayer(trafficLayer);
      else map.removeLayer(trafficLayer);
    });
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
    if (sensorList) {
      const row = document.createElement('div');
      row.className = 'card';
      row.style.cssText = 'display:flex;justify-content:space-between;padding:8px 10px;';
      row.innerHTML = `<span style="font-size:11.5px;font-weight:500">${s.name}</span><b style="font-size:11.5px;color:${s.color}">${s.pm25} µg</b>`;
      row.addEventListener('click', () => map.flyTo(s.coords, 17));
      sensorList.appendChild(row);
    }
  });

  const busStopList = document.getElementById('busStopList');
  BUS_STOPS.forEach(b => {
    L.marker(b.coords, {
      icon: L.divIcon({
        className: '',
        html: `<div style="width:24px;height:24px;border-radius:50%;background:#4c3f7a;color:#fff;border:2px solid #fff;display:flex;align-items:center;justify-content:center;font-size:9.5px"><i class="fa-solid fa-bus"></i></div>`,
        iconSize: [24, 24], iconAnchor: [12, 12]
      })
    }).bindTooltip(`<b>${b.name}</b><br>${b.note}<br>Bus berikutnya: <b>${b.nextArrival}</b>`).addTo(map);

    if (busStopList) {
      const row = document.createElement('div');
      row.className = 'card';
      row.innerHTML = `
        <b style="font-size:11.5px;color:#4c3f7a">${b.name}</b>
        <div style="font-size:10px;color:#5a625e">${b.note}</div>
        <div style="font-size:10px;color:#2c4c3e;margin-top:3px;"><b>Bus berikutnya:</b> ${b.nextArrival} • ${b.schedule}</div>
      `;
      row.addEventListener('click', () => map.flyTo(b.coords, 16));
      busStopList.appendChild(row);
    }
  });

  const qrModal = document.getElementById('qrModal');
  const qrCloseBtn = document.getElementById('qrCloseBtn');
  if (qrCloseBtn && qrModal) qrCloseBtn.addEventListener('click', () => qrModal.classList.remove('open'));
  function openQr(id, name) {
    const url = window.location.href.split('?')[0] + '?halte=' + id;
    const qrTitle = document.getElementById('qrTitle');
    const qrUrlText = document.getElementById('qrUrlText');
    const c = document.getElementById('qrcodeContainer');
    if (qrTitle) qrTitle.textContent = name;
    if (qrUrlText) qrUrlText.textContent = url;
    if (c) {
      c.innerHTML = '';
      if (typeof QRCode !== 'undefined') new QRCode(c, { text: url, width: 140, height: 140 });
    }
    if (qrModal) qrModal.classList.add('open');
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
    if (halteList) {
      const row = document.createElement('div');
      row.className = 'card';
      row.style.cssText = 'display:flex;justify-content:space-between;align-items:center;';
      row.innerHTML = `<div><b style="font-size:11.5px">${h.name}</b><div style="font-size:10px;color:#5a625e">${h.facilities}</div></div><i class="fa-solid fa-qrcode" style="color:#8b4a2b"></i>`;
      row.addEventListener('click', () => openQr(h.id, h.name));
      halteList.appendChild(row);
    }
  });

  // === 5. NAVIGASI ALA GOOGLE MAPS (JALAN KAKI, BUS, SEPEDA) ===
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
  let userMarker = null, simTimer = null, currentOsrmData = null, currentRouteObj = null;

  // Bangun struktur banner atas dengan tombol daftar langkah
  let stepsDrawer = null;
  if (gmapTop) {
    gmapTop.innerHTML = `
      <div class="gmap-banner-main">
        <div class="gmap-turn-icon"><i id="gmapTurnIcon" class="fa-solid fa-arrow-up"></i></div>
        <div class="gmap-turn-text">
          <b id="gmapTurnInstruction">Menyiapkan rute...</b>
          <span id="gmapTurnSub">Mengikuti jaringan jalan</span>
        </div>
      </div>
      <button type="button" id="btnToggleSteps" class="gmap-steps-toggle">Lihat Langkah</button>
      <div id="gmapStepsDrawer" class="gmap-steps-drawer"></div>
    `;
    stepsDrawer = document.getElementById('gmapStepsDrawer');
    const btnToggleSteps = document.getElementById('btnToggleSteps');
    if (btnToggleSteps && stepsDrawer) {
      btnToggleSteps.addEventListener('click', () => {
        const isOpen = stepsDrawer.classList.toggle('open');
        btnToggleSteps.textContent = isOpen ? 'Tutup Langkah' : 'Lihat Langkah';
      });
    }
  }

  function renderStepsDrawer(route, osrm, activeIdx) {
    if (!stepsDrawer) return;
    const isBus = route && Array.isArray(route.stops) && route.stops.length > 1;
    const items = isBus
      ? route.stops.map((st, i) => ({
          icon: i === route.stops.length - 1 ? 'fa-flag-checkered' : 'fa-bus',
          text: i === 0 ? `Naik di ${st}` : (i === route.stops.length - 1 ? `Turun di ${st}` : `Lewati / halte ${st}`)
        }))
      : (osrm.steps || []);

    stepsDrawer.innerHTML = items.map((it, i) => `
      <div class="gmap-step-item ${i === activeIdx ? 'active-step' : ''}">
        <i class="fa-solid ${it.icon}"></i>
        <span>${it.text}</span>
      </div>
    `).join('');
  }

  function stopSimulation() {
    if (simTimer) { clearInterval(simTimer); simTimer = null; }
    if (btnSim) btnSim.innerHTML = '<i class="fa-solid fa-play"></i> Simulasi';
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

    const start = osrm.coords[0];
    const end = osrm.coords[osrm.coords.length - 1];
    L.circleMarker(start, { radius: 6, color: '#fff', weight: 2, fillColor: route.color || '#2c4c3e', fillOpacity: 1 })
      .bindTooltip('Titik awal').addTo(activeRouteGroup);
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
    currentRouteObj = route;
    openMapView();
    if (sidebar) sidebar.classList.add('nav-hidden');
    if (gmapTop) {
      gmapTop.classList.add('show');
      gmapTop.style.background = route.color || '#2c4c3e';
    }
    if (gmapEta) gmapEta.classList.add('show');

    const turnText = document.getElementById('gmapTurnInstruction');
    const turnSub = document.getElementById('gmapTurnSub');
    if (turnText) turnText.textContent = 'Menyiapkan rute...';
    if (turnSub) turnSub.textContent = route.title;

    const osrm = await fetchOsrmRoute(route);
    currentOsrmData = osrm;
    const poly = drawRoadSnappedRoute(route, osrm);
    map.fitBounds(poly.getBounds(), { padding: [90, 90] });
    placeUserDot(osrm.coords[0]);

    const st0 = osrm.steps[0] || { icon: 'fa-arrow-up', text: 'Ikuti jalur menuju tujuan' };
    const turnIcon = document.getElementById('gmapTurnIcon');
    const etaTime = document.getElementById('gmapEtaTime');
    const etaSub = document.getElementById('gmapEtaSub');

    if (turnIcon) turnIcon.className = 'fa-solid ' + (route.stops ? 'fa-bus' : (route.profile === 'bike' ? 'fa-bicycle' : st0.icon));
    if (turnText) turnText.textContent = route.stops ? `Naik di ${route.stops[0]}` : st0.text;
    if (etaTime) etaTime.textContent = osrm.durationText;
    if (etaSub) etaSub.textContent = `${osrm.distanceText} • ${route.traffic}`;

    renderStepsDrawer(route, osrm, 0);
  }

  if (btnSim) {
    btnSim.addEventListener('click', () => {
      if (!currentOsrmData || currentOsrmData.coords.length < 2) return;
      if (simTimer) { stopSimulation(); return; }
      btnSim.innerHTML = '<i class="fa-solid fa-pause"></i> Jeda';

      const coords = currentOsrmData.coords;
      const totalMinutes = currentRouteObj && currentRouteObj.durationMin
        ? currentRouteObj.durationMin
        : Math.max(1, Math.round((currentOsrmData.durationSec || 600) / 60));
      const isBusRoute = currentRouteObj && Array.isArray(currentRouteObj.stops) && currentRouteObj.stops.length > 1;
      let idx = 0;

      simTimer = setInterval(() => {
        const turnIcon = document.getElementById('gmapTurnIcon');
        const turnText = document.getElementById('gmapTurnInstruction');
        const etaTime = document.getElementById('gmapEtaTime');
        const etaSub = document.getElementById('gmapEtaSub');

        if (idx >= coords.length - 1) {
          stopSimulation();
          if (turnIcon) turnIcon.className = 'fa-solid fa-flag-checkered';
          if (turnText) turnText.textContent = isBusRoute
            ? `Sampai di ${currentRouteObj.stops[currentRouteObj.stops.length - 1]}`
            : 'Sampai di tujuan';
          if (etaTime) etaTime.textContent = '0 mnt';
          if (etaSub) etaSub.textContent = 'Perjalanan selesai';
          const lastIdx = isBusRoute ? currentRouteObj.stops.length - 1 : Math.max(0, currentOsrmData.steps.length - 1);
          renderStepsDrawer(currentRouteObj, currentOsrmData, lastIdx);
          return;
        }

        placeUserDot(coords[idx]);
        map.panTo(coords[idx], { animate: true, duration: 0.25 });

        const progress = idx / (coords.length - 1);
        const remainingMin = Math.max(1, Math.ceil(totalMinutes * (1 - progress)));
        if (etaTime) etaTime.textContent = `Sisa ${remainingMin} mnt`;

        if (isBusRoute) {
          const stops = currentRouteObj.stops;
          const nextStopIdx = Math.min(stops.length - 1, Math.floor(progress * (stops.length - 1)) + 1);
          const stopProgressStart = (nextStopIdx - 1) / (stops.length - 1);
          const stopProgressEnd = nextStopIdx / (stops.length - 1);
          const ratioToNextStop = Math.max(0, (stopProgressEnd - progress) / (stopProgressEnd - stopProgressStart));
          const minToNextStop = Math.max(1, Math.ceil((totalMinutes / (stops.length - 1)) * ratioToNextStop));

          if (turnIcon) turnIcon.className = 'fa-solid fa-bus';
          if (turnText) turnText.textContent = `Berikutnya: ${stops[nextStopIdx]} (±${minToNextStop} mnt)`;
          if (etaSub) etaSub.textContent = `Di dalam bus • ${Math.round(progress * 100)}%`;
          renderStepsDrawer(currentRouteObj, currentOsrmData, nextStopIdx);
        } else {
          const stepIdx = Math.min(currentOsrmData.steps.length - 1, Math.floor(progress * currentOsrmData.steps.length));
          const st = currentOsrmData.steps[stepIdx];
          if (st) {
            if (turnIcon) turnIcon.className = 'fa-solid ' + st.icon;
            if (turnText) turnText.textContent = st.text;
          }
          if (etaSub) etaSub.textContent = `${currentOsrmData.distanceText} • ${Math.round(progress * 100)}%`;
          renderStepsDrawer(currentRouteObj, currentOsrmData, stepIdx);
        }

        idx++;
      }, 220);
    });
  }

  const btnExitNav = document.getElementById('btnExitNav');
  if (btnExitNav) {
    btnExitNav.addEventListener('click', () => {
      stopSimulation();
      if (gmapTop) gmapTop.classList.remove('show');
      if (gmapEta) gmapEta.classList.remove('show');
      if (sidebar) sidebar.classList.remove('nav-hidden');
      if (stepsDrawer) stepsDrawer.classList.remove('open');
      const btnToggleSteps = document.getElementById('btnToggleSteps');
      if (btnToggleSteps) btnToggleSteps.textContent = 'Lihat Langkah';
    });
  }

  // === 6. RENDER MODE, HITUNGAN CO2 & TABEL ===
  const footTipBox = document.getElementById('footTipBox');

  function renderMode(mode) {
    const safeMode = ROUTES[mode] ? mode : 'walking';
    document.querySelectorAll('.mode-btn').forEach(b => {
      b.className = 'mode-btn' + (b.dataset.mode === safeMode ? ' active-' + safeMode : '');
    });
    if (footTipBox) {
      footTipBox.style.display = safeMode === 'walking' ? 'block' : 'none';
    }

    const list = ROUTES[safeMode];
    const badge = document.getElementById('routeCountBadge');
    if (badge) badge.textContent = list.length + ' jalur';

    const c = document.getElementById('routeCardsContainer');
    if (!c) return;
    c.innerHTML = '';

    list.forEach((r, idx) => {
      const card = document.createElement('div');
      card.className = 'card' + (idx === 0 ? ' selected' : '');

      const distMatch = (r.distance || '').replace(',', '.').match(/[\d.]+/);
      let distKm = distMatch ? parseFloat(distMatch[0]) : 1;
      if ((r.distance || '').includes('m') && !(r.distance || '').includes('km')) {
        distKm = distKm / 1000;
      }
      const savedCo2 = Math.round(distKm * 170);
      const co2Badge = (safeMode === 'walking' || safeMode === 'cycling')
        ? `<div style="font-size:10.5px;color:#2c4c3e;margin-top:5px;">Hemat sekitar <b>${savedCo2} g CO₂</b> dibanding naik mobil</div>`
        : `<div style="font-size:10.5px;color:#4c3f7a;margin-top:5px;">Klik <b>Perjalanan Bus</b> untuk lihat arah &amp; halte</div>`;

      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;gap:6px;margin-bottom:4px;">
          <b style="font-size:12px;font-weight:600">${r.title}</b>
          <span style="font-size:11px;color:#5a625e;white-space:nowrap">${r.distance}</span>
        </div>
        <span class="pill ${r.isLow ? 'pill-low' : 'pill-high'}">${r.traffic}</span>
        ${co2Badge}
        <button class="btn-start-nav">${safeMode === 'transit' ? 'Perjalanan Bus' : 'Lihat Arah'}</button>
      `;
      const navBtn = card.querySelector('.btn-start-nav');
      if (navBtn) {
        navBtn.addEventListener('click', e => {
          e.stopPropagation();
          startGmapNavigation(r);
        });
      }
      card.addEventListener('click', async () => {
        document.querySelectorAll('#routeCardsContainer .card').forEach(x => x.classList.remove('selected'));
        card.classList.add('selected');
        const osrm = await fetchOsrmRoute(r);
        const p = drawRoadSnappedRoute(r, osrm);
        map.fitBounds(p.getBounds(), { padding: [50, 50] });
      });
      c.appendChild(card);
    });

    if (list.length) {
      fetchOsrmRoute(list[0]).then(osrm => drawRoadSnappedRoute(list[0], osrm));
    }
  }

  document.querySelectorAll('.mode-btn').forEach(b => {
    b.addEventListener('click', () => renderMode(b.dataset.mode));
  });
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.tab-content').forEach(ct => ct.classList.toggle('active', ct.id === 'content-' + btn.dataset.tab));
    });
  });
  document.querySelectorAll('[data-fly]').forEach(btn => {
    btn.addEventListener('click', () => {
      openMapView();
      setTimeout(() => map.flyTo(JSON.parse(btn.dataset.fly), 17), 180);
    });
  });

  const dashTable = document.getElementById('dashRouteTable');
  if (dashTable) {
    ROUTES.walking.forEach(w => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td><b>${w.title}</b></td><td>${w.distance} • ${w.duration}</td><td><span class="pill ${w.isLow ? 'pill-low' : 'pill-high'}">${w.traffic}</span></td><td class="col-action"><button class="link-btn">Lihat →</button></td>`;
      tr.querySelector('button').addEventListener('click', () => startGmapNavigation(w));
      dashTable.appendChild(tr);
    });
  }

  const BUS_SCHEDULES = [
    { koridor: 'Ring 3 — Utara', routeId: 't_r3_utara', rute: 'Terminal Jombor – RA Monjali – Area Parkir STIE – Abu Bakar Ali', jam: '05.30 – 20.30 WIB', info: 'Tiap 12–15 mnt • ±25 mnt' },
    { koridor: 'Ring 3 — Barat', routeId: 't_r3_barat', rute: 'RA Ambarketawang – Drop-off Ngabean', jam: '05.30 – 20.30 WIB', info: 'Tiap 15 mnt • ±18 mnt' },
    { koridor: 'Ring 3 — Timur', routeId: 't_r3_timur', rute: 'Stasiun Maguwo – JEC – Gembira Loka – Drop-off Purawisata', jam: '05.30 – 20.30 WIB', info: 'Tiap 12–15 mnt • ±28 mnt' },
    { koridor: 'Ring 3 — Selatan', routeId: 't_r3_selatan', rute: 'Terminal Giwangan – Purawisata – Jokteng Kulon – Ngabean', jam: '05.30 – 20.30 WIB', info: 'Tiap 10–15 mnt • ±20 mnt' },
    { koridor: 'Ring 2 — Feeder', routeId: 't_r2_feeder', rute: 'Abu Bakar Ali – Ngabean – Purawisata', jam: '06.00 – 21.00 WIB', info: 'Tiap 10–15 mnt • ±15 mnt' },
    { koridor: 'Ring 1 — EV', routeId: 't_r1_ev', rute: 'Abu Bakar Ali – Alun-Alun Utara – Keraton – Alkid – Purawisata', jam: '08.00 – 17.00 WIB', info: 'Tiap 15–25 mnt • ±18 mnt' }
  ];

  const dashBusTable = document.getElementById('dashBusScheduleTable');
  if (dashBusTable) {
    BUS_SCHEDULES.forEach(s => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td><b>${s.koridor}</b></td><td>${s.rute}</td><td style="white-space:nowrap">${s.jam}</td><td><span class="pill pill-low">${s.info}</span></td><td class="col-action"><button class="link-btn">Perjalanan Bus →</button></td>`;
      tr.querySelector('button').addEventListener('click', () => {
        const target = ROUTES.transit.find(r => r.id === s.routeId);
        if (target) startGmapNavigation(target);
      });
      dashBusTable.appendChild(tr);
    });
  }

  renderMode('walking');

  // === 7. INFO HALTE SAAT QR DIPINDAI ===
  const HALTE_DETAILS = {
    H1: { nearby: 'Keraton Ngayogyakarta (±200 m) • Pasar Ngasem (±450 m)', routeId: 'w2' },
    H2: { nearby: 'Kampung Wisata Taman Sari (±100 m) • Sumur Gumuling (±250 m)', routeId: 'w10' },
    H3: { nearby: 'Alun-Alun Kidul (±50 m) • Plengkung Nirbaya (±300 m)', routeId: 'w6' },
    H4: { nearby: 'Plengkung Wijilan / Kampung Gudeg (±120 m) • Alun-Alun Kidul (±700 m)', routeId: 'w6' }
  };

  const halteInfoModal = document.getElementById('halteInfoModal');
  const halteInfoCloseBtn = document.getElementById('halteInfoCloseBtn');
  if (halteInfoCloseBtn && halteInfoModal) {
    halteInfoCloseBtn.addEventListener('click', () => halteInfoModal.classList.remove('open'));
  }

  function showHalteInfoById(halteId) {
    const halte = HALTES.find(h => h.id === halteId);
    if (!halte) return;
    const detail = HALTE_DETAILS[halte.id] || { nearby: 'Kawasan Jeron Beteng', routeId: 'w1' };
    const hiTitle = document.getElementById('hiTitle');
    const hiFacilities = document.getElementById('hiFacilities');
    const hiNearby = document.getElementById('hiNearby');
    const hiNavBtn = document.getElementById('hiNavBtn');

    if (hiTitle) hiTitle.textContent = halte.name;
    if (hiFacilities) hiFacilities.innerHTML = `<b>Fasilitas:</b> ${halte.facilities}`;
    if (hiNearby) hiNearby.textContent = detail.nearby;
    openMapView();
    setTimeout(() => map.flyTo(halte.coords, 18), 200);
    if (halteInfoModal) halteInfoModal.classList.add('open');
    if (hiNavBtn) {
      hiNavBtn.onclick = () => {
        if (halteInfoModal) halteInfoModal.classList.remove('open');
        const targetRoute = ROUTES.walking.find(r => r.id === detail.routeId);
        if (targetRoute) startGmapNavigation(targetRoute);
      };
    }
  }

  const urlParams = new URLSearchParams(window.location.search);
  const scannedHalteId = urlParams.get('halte');
  if (scannedHalteId) showHalteInfoById(scannedHalteId.toUpperCase());
});
