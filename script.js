document.addEventListener('DOMContentLoaded', function () {
  // === 1. DATA SPASIAL ===
  const LEZ_ZONES = {
    ring1: {
      coords: [[-7.8038, 110.3620], [-7.8038, 110.3665], [-7.8085, 110.3665], [-7.8085, 110.3620]],
      style: { color: '#059669', weight: 2, fillColor: '#10b981', fillOpacity: 0.14 },
      tooltip: 'LEZ Ring 1 — Inti Keraton'
    },
    ring2: {
      coords: [[-7.8050, 110.3575], [-7.8050, 110.3620], [-7.8105, 110.3620], [-7.8105, 110.3575]],
      style: { color: '#d97706', weight: 2, dashArray: '6 4', fillColor: '#f59e0b', fillOpacity: 0.10 },
      tooltip: 'LEZ Ring 2 — Penyangga'
    },
    ring3: {
      coords: [[-7.8085, 110.3575], [-7.8085, 110.3680], [-7.8138, 110.3680], [-7.8138, 110.3575]],
      style: { color: '#9A5B32', weight: 2, dashArray: '4 4', fillColor: '#b45309', fillOpacity: 0.08 },
      tooltip: 'LEZ Ring 3 — Akses Luar'
    }
  };

  const SENSORS = [
    { name: 'Plataran Rotowijayan', coords: [-7.8054, 110.3635], pm25: 11, color: '#059669' },
    { name: 'Taman Sari Timur', coords: [-7.8096, 110.3602], pm25: 14, color: '#059669' },
    { name: 'Jl. Ngasem - Kadipaten', coords: [-7.8068, 110.3585], pm25: 21, color: '#d97706' },
    { name: 'Alun-Alun Kidul', coords: [-7.8118, 110.3632], pm25: 49, color: '#e11d48' }
  ];

  // Halte & Terminal Trans Jogja aktif — disesuaikan dengan jenis & titik sebenarnya di lapangan
  const BUS_STOPS = [
    { name: 'Terminal Ngabean', coords: [-7.8027, 110.3563], note: 'Notoprajan, Ngampilan • Simpul Barat' },
    { name: 'Halte KHA Dahlan 1', coords: [-7.8012, 110.3587], note: 'Jl. KH. Ahmad Dahlan No.60 • 05.29–22.00' },
    { name: 'Halte Senopati', coords: [-7.8014, 110.3672], note: 'Prawirodirjan • Terdekat ke Keraton' },
    { name: 'TPB Katamso 1 Purawisata', coords: [-7.8124, 110.3698], note: 'Jl. Brigjen Katamso • Sisi Timur' },
    { name: 'Halte Jokteng Wetan', coords: [-7.8152, 110.3692], note: 'Jl. Kolonel Sugiyono • 06.00–22.00' },
    { name: 'TPB MT Haryono 1 Jokteng Kulon', coords: [-7.8147, 110.3568], note: 'Suryodiningratan • Sisi Barat Daya' }
  ];

  const HALTES = [
    { id: 'H1', name: 'Halte H1 — Rotowijayan', coords: [-7.8058, 110.3627], facilities: 'Ramp • Rak Sepeda • QR' },
    { id: 'H2', name: 'Halte H2 — Taman Sari', coords: [-7.8101, 110.3592], facilities: 'Ramp • Ruang Teduh • QR' },
    { id: 'H3', name: 'Halte H3 — Alun-Alun Kidul', coords: [-7.8115, 110.3622], facilities: 'Rak Sepeda • Jalur Pemandu' },
    { id: 'H4', name: 'Halte H4 — Plengkung Wijilan', coords: [-7.8074, 110.3663], facilities: 'Ramp • Rak Sepeda • QR' }
  ];

  // Profil 'foot' mengizinkan OSRM melewati gang/jalan setapak tercepat di OpenStreetMap
  const ROUTES = {
    walking: [
      { id: 'w1', title: 'Halte Senopati → Keraton', profile: 'foot', distance: '~750 m', duration: '~10 mnt', traffic: 'Tercepat • Via Gang/Pedestrian', isLow: true, color: '#1a73e8', outline: '#174ea6', waypoints: [[-7.8014, 110.3672], [-7.8054, 110.3642]] },
      { id: 'w2', title: 'Keraton → Alun-Alun Kidul', profile: 'foot', distance: '~1,1 km', duration: '~14 mnt', traffic: 'Tercepat • Via Gang Kampung', isLow: true, color: '#059669', outline: '#065f46', waypoints: [[-7.8054, 110.3642], [-7.8119, 110.3632]] },
      { id: 'w3', title: 'Keraton → Taman Sari → Alkid', profile: 'foot', distance: '~1,4 km', duration: '~18 mnt', traffic: 'Heritage • Via Gang Taman Sari', isLow: true, color: '#9A5B32', outline: '#5c341a', waypoints: [[-7.8054, 110.3642], [-7.8101, 110.3593], [-7.8119, 110.3632]] },
      { id: 'w4', title: 'Terminal Ngabean → Taman Sari', profile: 'foot', distance: '~1,1 km', duration: '~14 mnt', traffic: 'Via Gang Ngasem', isLow: true, color: '#0284c7', outline: '#075985', waypoints: [[-7.8027, 110.3563], [-7.8101, 110.3593]] },
      { id: 'w5', title: 'TPB Katamso 1 → Alun-Alun Kidul', profile: 'foot', distance: '~850 m', duration: '~11 mnt', traffic: 'Tercepat • Via Gang Langenastran', isLow: true, color: '#7c3aed', outline: '#4c1d95', waypoints: [[-7.8124, 110.3698], [-7.8119, 110.3632]] },
      { id: 'w6', title: 'Jokteng Kulon → Alkid → Wijilan', profile: 'foot', distance: '~1,8 km', duration: '~22 mnt', traffic: 'Lintas Selatan • Via Gang Gading', isLow: true, color: '#d97706', outline: '#92400e', waypoints: [[-7.8147, 110.3568], [-7.8119, 110.3632], [-7.8074, 110.3663]] },
      { id: 'w7', title: 'Halte KHA Dahlan 1 → Pasar Ngasem → Keraton', profile: 'foot', distance: '~1,5 km', duration: '~19 mnt', traffic: 'Wisata Kuliner & Heritage', isLow: false, color: '#e11d48', outline: '#9f1239', waypoints: [[-7.8012, 110.3587], [-7.8068, 110.3585], [-7.8054, 110.3642]] },
      { id: 'w8', title: 'Halte Jokteng Wetan → Plengkung Nirbaya → Alkid', profile: 'foot', distance: '~1,1 km', duration: '~14 mnt', traffic: 'Akses Tenggara • Via Gading', isLow: true, color: '#0f766e', outline: '#115e59', waypoints: [[-7.8152, 110.3692], [-7.8134, 110.3631], [-7.8119, 110.3632]] },
      { id: 'w9', title: 'Museum Sonobudoyo → Alun-Alun Utara → Keraton', profile: 'foot', distance: '~600 m', duration: '~8 mnt', traffic: 'Koridor Utara • Ramah Pejalan Kaki', isLow: true, color: '#4f46e5', outline: '#312e81', waypoints: [[-7.8022, 110.3639], [-7.8035, 110.3643], [-7.8054, 110.3642]] },
      { id: 'w10', title: 'Taman Sari → Sumur Gumuling → Plengkung Wijilan', profile: 'foot', distance: '~1,6 km', duration: '~21 mnt', traffic: 'Jalur Gang Wisata Heritage', isLow: true, color: '#059669', outline: '#064e3b', waypoints: [[-7.8101, 110.3593], [-7.8089, 110.3582], [-7.8074, 110.3663]] }
    ],
    driving: [
      { id: 'd1', title: 'Keraton → Alun-Alun Kidul', profile: 'driving', distance: '~1,5 km', duration: '~6 mnt', traffic: 'Sedang', isLow: false, color: '#ea580c', outline: '#9a3412', waypoints: [[-7.8054, 110.3642], [-7.8119, 110.3632]] },
      { id: 'd2', title: 'Halte Senopati → Keraton', profile: 'driving', distance: '~1,4 km', duration: '~5 mnt', traffic: 'Sedang', isLow: false, color: '#ea580c', outline: '#9a3412', waypoints: [[-7.8014, 110.3672], [-7.8054, 110.3642]] }
    ],
    transit: [
      {
        id: 't1',
        title: 'Trans Jogja 1B (Terminal Ngabean → KHA Dahlan → Taman Pintar)',
        profile: 'driving',
        distance: '~2,2 km',
        duration: '~10 mnt',
        traffic: '05.30–20.30 • 7 armada',
        isLow: true,
        color: '#6d28d9',
        outline: '#4c1d95',
        waypoints: [[-7.8027, 110.3563], [-7.8012, 110.3587], [-7.8014, 110.3672]]
      },
      {
        id: 't2',
        title: 'Trans Jogja 3B (Jokteng Wetan → Gading → Taman Sari → Terminal Ngabean)',
        profile: 'driving',
        distance: '~2,9 km',
        duration: '~14 mnt',
        traffic: '05.30–20.30 • 9 armada',
        isLow: true,
        color: '#7c3aed',
        outline: '#4c1d95',
        waypoints: [[-7.8152, 110.3692], [-7.8147, 110.3568], [-7.8099, 110.3563], [-7.8027, 110.3563]]
      },
      {
        id: 't3',
        title: 'Bus Listrik EV 3 (Taman Pintar → Alun-Alun Utara → Keraton → Alkid → Jokteng)',
        profile: 'driving',
        distance: '~4,1 km',
        duration: '~18 mnt',
        traffic: '08.00–17.00 • 2 armada',
        isLow: true,
        color: '#059669',
        outline: '#065f46',
        waypoints: [[-7.8014, 110.3672], [-7.8035, 110.3643], [-7.8054, 110.3642], [-7.8119, 110.3632], [-7.8147, 110.3568], [-7.8152, 110.3692]]
      }
    ],
    cycling: [
      { id: 'c1', title: 'Jalur Sepeda Heritage', profile: 'bike', distance: '~2,1 km', duration: '~11 mnt', traffic: 'Lancar • Low Emission', isLow: true, color: '#0d9488', outline: '#115e59', waypoints: [[-7.8054, 110.3642], [-7.8101, 110.3593], [-7.8119, 110.3632]] }
    ]
  };

  // === 2. ROUTING OSRM (TERMASUK ALTERNATIF & JALUR GANG) ===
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
          text: st.maneuver.type === 'arrive' ? 'Anda telah tiba di tujuan' : `${dist} m • Ikuti ${name}`,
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
        steps: [{ icon: 'fa-arrow-up', text: 'Mode offline: menampilkan garis penghubung' }],
        altCoords: []
      };
    }
  }

  // === 3. NAVIGASI DASHBOARD <-> PETA ===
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
  const map = L.map('map', { zoomControl: false }).setView([-7.8082, 110.3622], 15);
  L.control.zoom({ position: 'topright' }).addTo(map);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap',
    maxZoom: 19
  }).addTo(map);

  // Zona LEZ
  const lezLayers = {};
  Object.keys(LEZ_ZONES).forEach(k => {
    lezLayers[k] = L.polygon(LEZ_ZONES[k].coords, LEZ_ZONES[k].style).bindTooltip(LEZ_ZONES[k].tooltip).addTo(map);
  });
  document.querySelectorAll('input[data-zone]').forEach(cb => {
    cb.addEventListener('change', e => e.target.checked ? map.addLayer(lezLayers[e.target.dataset.zone]) : map.removeLayer(lezLayers[e.target.dataset.zone]));
  });

  // Overlay Lalu Lintas
  const trafficLayer = L.layerGroup().addTo(map);
  L.polyline([[-7.8027, 110.3563], [-7.8068, 110.3578]], { color: '#e11d48', weight: 7, opacity: 0.45 }).bindTooltip('Lalu Lintas Padat (Simulasi)').addTo(trafficLayer);
  document.querySelectorAll('input[data-overlay="trafficLayer"]').forEach(cb => {
    cb.addEventListener('change', e => e.target.checked ? map.addLayer(trafficLayer) : map.removeLayer(trafficLayer));
  });

  // Sensor PM2.5
  const sensorList = document.getElementById('sensorList');
  SENSORS.forEach(s => {
    L.marker(s.coords, {
      icon: L.divIcon({
        className: '',
        html: `<div style="background:${s.color};color:#fff;padding:2px 7px;border-radius:999px;font-size:10px;font-weight:700;border:1.5px solid #fff">${s.pm25} µg</div>`,
        iconSize: [54, 20], iconAnchor: [27, 10]
      })
    }).addTo(map);
    const row = document.createElement('div');
    row.className = 'card';
    row.style.cssText = 'display:flex;justify-content:space-between;padding:8px 10px;';
    row.innerHTML = `<span style="font-size:11px;font-weight:600">${s.name}</span><b style="font-size:11px;color:${s.color}">${s.pm25} µg</b>`;
    row.addEventListener('click', () => map.flyTo(s.coords, 17));
    sensorList.appendChild(row);
  });

  // Bus Stop Ring Luar (Titik Riil)
  const busStopList = document.getElementById('busStopList');
  BUS_STOPS.forEach(b => {
    L.marker(b.coords, {
      icon: L.divIcon({
        className: '',
        html: `<div style="width:26px;height:26px;border-radius:50%;background:#6d28d9;color:#fff;border:2px solid #fff;display:flex;align-items:center;justify-content:center;font-size:10px"><i class="fa-solid fa-bus"></i></div>`,
        iconSize: [26, 26], iconAnchor: [13, 13]
      })
    }).bindTooltip(`<b>${b.name}</b><br>${b.note}`).addTo(map);
    const row = document.createElement('div');
    row.className = 'card';
    row.innerHTML = `<b style="font-size:11.5px;color:#6d28d9">${b.name}</b><div style="font-size:10px;color:#64748b">${b.note}</div>`;
    row.addEventListener('click', () => map.flyTo(b.coords, 17));
    busStopList.appendChild(row);
  });

  // Modal QR Code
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

  // Halte Heritage
  const halteList = document.getElementById('halteList');
  HALTES.forEach(h => {
    L.marker(h.coords, {
      icon: L.divIcon({
        className: '',
        html: `<div style="width:26px;height:26px;border-radius:50%;background:#9A5B32;color:#fff;border:2px solid #fff;display:flex;align-items:center;justify-content:center;font-size:10px"><i class="fa-solid fa-bus-simple"></i></div>`,
        iconSize: [26, 26], iconAnchor: [13, 13]
      })
    }).bindTooltip(h.name).addTo(map);
    const row = document.createElement('div');
    row.className = 'card';
    row.style.cssText = 'display:flex;justify-content:space-between;align-items:center;';
    row.innerHTML = `<div><b style="font-size:11.5px">${h.name}</b><div style="font-size:9.5px;color:#64748b">${h.facilities}</div></div><i class="fa-solid fa-qrcode" style="color:#9A5B32"></i>`;
    row.addEventListener('click', () => openQr(h.id, h.name));
    halteList.appendChild(row);
  });

  // === 5. NAVIGASI ALA GOOGLE MAPS ===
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
        L.polyline(alt, { color: '#94a3b8', weight: 6, opacity: 0.6, dashArray: '6 8' })
          .bindTooltip('Rute alternatif')
          .addTo(activeRouteGroup);
      });
    }

    L.polyline(osrm.coords, { color: route.outline || '#174ea6', weight: 10, opacity: 0.85, lineCap: 'round', lineJoin: 'round' }).addTo(activeRouteGroup);
    const poly = L.polyline(osrm.coords, { color: route.color || '#1a73e8', weight: 6.5, opacity: 1, lineCap: 'round', lineJoin: 'round' }).addTo(activeRouteGroup);

    const step = Math.max(1, Math.floor(osrm.coords.length / 10));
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
    L.circleMarker(end, { radius: 8, color: '#fff', weight: 2.5, fillColor: '#e11d48', fillOpacity: 1 })
      .bindTooltip('Tujuan').addTo(activeRouteGroup);
    return poly;
  }

  function placeUserDot(latlng, angle) {
    const icon = L.divIcon({
      className: '',
      html: `<div class="gmap-user-wrap"><div class="gmap-user-cone" style="transform:rotate(${angle}deg)"></div><div class="gmap-user-dot"></div></div>`,
      iconSize: [44, 44], iconAnchor: [22, 22]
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
    document.getElementById('gmapTurnInstruction').textContent = 'Mencari rute tercepat (termasuk gang)...';
    document.getElementById('gmapTurnSub').textContent = route.title;

    const osrm = await fetchOsrmRoute(route);
    currentOsrmData = osrm;
    const poly = drawRoadSnappedRoute(route, osrm);
    map.fitBounds(poly.getBounds(), { padding: [70, 70] });

    const ang0 = osrm.coords.length > 1 ? getBearing(osrm.coords[0], osrm.coords[1]) : 0;
    placeUserDot(osrm.coords[0], ang0);

    const st0 = osrm.steps[0] || { icon: 'fa-arrow-up', text: 'Ikuti jalan menuju tujuan' };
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
        document.getElementById('gmapTurnInstruction').textContent = 'Anda telah tiba di tujuan';
        return;
      }
      const ang = getBearing(coords[idx], coords[idx + 1]);
      placeUserDot(coords[idx], ang);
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

  // === 6. RENDER MODE & TAB ===
  const footTipBox = document.getElementById('footTipBox');

  function renderMode(mode) {
    document.querySelectorAll('.mode-btn').forEach(b => b.className = 'mode-btn' + (b.dataset.mode === mode ? ' active-' + mode : ''));
    footTipBox.style.display = mode === 'walking' ? 'flex' : 'none';

    const list = ROUTES[mode];
    document.getElementById('routeCountBadge').textContent = list.length + ' jalur';
    const c = document.getElementById('routeCardsContainer');
    c.innerHTML = '';
    list.forEach((r, idx) => {
      const card = document.createElement('div');
      card.className = 'card' + (idx === 0 ? ' selected' : '');
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;gap:6px;margin-bottom:4px;">
          <b style="font-size:11.5px">${r.title}</b>
          <span style="font-size:10.5px;font-weight:800;white-space:nowrap">${r.distance}</span>
        </div>
        <span class="pill ${r.isLow ? 'pill-low' : 'pill-high'}">${r.traffic}</span>
        <button class="btn-start-nav"><i class="fa-solid fa-location-arrow"></i> Mulai Navigasi</button>
      `;
      card.querySelector('.btn-start-nav').addEventListener('click', e => { e.stopPropagation(); startGmapNavigation(r); });
      card.addEventListener('click', async () => {
        document.querySelectorAll('#routeCardsContainer .card').forEach(x => x.classList.remove('selected'));
        card.classList.add('selected');
        const osrm = await fetchOsrmRoute(r);
        const p = drawRoadSnappedRoute(r, osrm);
        map.fitBounds(p.getBounds(), { padding: [50, 50] });
      });
      c.appendChild(card);
    });
    if (list.length) fetchOsrmRoute(list[0]).then(osrm => drawRoadSnappedRoute(list[0], osrm));
  }

  document.querySelectorAll('.mode-btn').forEach(b => b.addEventListener('click', () => renderMode(b.dataset.mode)));
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.tab-content').forEach(ct => ct.classList.toggle('active', ct.id === 'content-' + btn.dataset.tab));
    });
  });
  document.querySelectorAll('[data-fly]').forEach(btn => {
    btn.addEventListener('click', () => { openMapView(); setTimeout(() => map.flyTo(JSON.parse(btn.dataset.fly), 17), 180); });
  });

  // Render Tabel Rute di Dashboard
  const dashTable = document.getElementById('dashRouteTable');
  ROUTES.walking.forEach(w => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td><b>${w.title}</b></td><td>${w.distance} • ${w.duration}</td><td><span class="pill ${w.isLow ? 'pill-low' : 'pill-high'}">${w.traffic}</span></td><td><button class="link-btn">Navigasi →</button></td>`;
    tr.querySelector('button').addEventListener('click', () => startGmapNavigation(w));
    dashTable.appendChild(tr);
  });

  // Render Tabel Jadwal Bus Trans Jogja di Dashboard
  const BUS_SCHEDULES = [
    {
      koridor: '1B',
      routeId: 't1',
      rute: 'Terminal Ngabean – KHA Dahlan – Taman Pintar – Pakualaman – Bandara Adisutjipto',
      jam: '05.30 – 20.30 WIB',
      info: '7 armada • ±10–15 mnt'
    },
    {
      koridor: '3B',
      routeId: 't2',
      rute: 'Terminal Giwangan – Jokteng Wetan – Pasar Gading – Tejokusuman (Taman Sari) – Terminal Ngabean',
      jam: '05.30 – 20.30 WIB',
      info: '9 armada • ±10–15 mnt'
    },
    {
      koridor: 'EV 3 (Listrik)',
      routeId: 't3',
      rute: 'Malioboro – Taman Pintar – Alun-Alun Utara – Keraton – Alkid – Jokteng Kulon/Wetan',
      jam: '08.00 – 17.00 WIB',
      info: '2 armada • ±15–25 mnt'
    }
  ];

  const dashBusTable = document.getElementById('dashBusScheduleTable');
  if (dashBusTable) {
    BUS_SCHEDULES.forEach(s => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><b>${s.koridor}</b></td>
        <td>${s.rute}</td>
        <td>${s.jam}</td>
        <td><span class="pill pill-low">${s.info}</span></td>
        <td><button class="link-btn">Lihat Rute →</button></td>
      `;
      tr.querySelector('button').addEventListener('click', () => {
        const target = ROUTES.transit.find(r => r.id === s.routeId);
        if (target) startGmapNavigation(target);
      });
      dashBusTable.appendChild(tr);
    });
  }

  renderMode('walking');

  // === 7. TAMPILKAN INFO HALTE OTOMATIS SAAT QR CODE DISCAN ===
  const HALTE_DETAILS = {
    H1: { nearby: 'Keraton Ngayogyakarta (±200 m) • Pasar Ngasem (±450 m)', routeId: 'w2' },
    H2: { nearby: 'Kampung Wisata Taman Sari (±100 m) • Sumur Gumuling (±250 m)', routeId: 'w10' },
    H3: { nearby: 'Alun-Alun Kidul (±50 m) • Plengkung Nirbaya (±300 m)', routeId: 'w6' },
    H4: { nearby: 'Plengkung Wijilan / Kampung Gudeg (±120 m) • Alun-Alun Kidul (±700 m)', routeId: 'w6' }
  };

  const halteInfoModal = document.getElementById('halteInfoModal');
  document.getElementById('halteInfoCloseBtn').addEventListener('click', () => {
    halteInfoModal.classList.remove('open');
  });

  function showHalteInfoById(halteId) {
    const halte = HALTES.find(h => h.id === halteId);
    if (!halte) return;

    const detail = HALTE_DETAILS[halte.id] || { nearby: 'Kawasan Heritage Jeron Beteng', routeId: 'w1' };
    document.getElementById('hiTitle').textContent = halte.name;
    document.getElementById('hiFacilities').innerHTML = `<b>Fasilitas:</b> ${halte.facilities}`;
    document.getElementById('hiNearby').textContent = detail.nearby;

    openMapView();
    setTimeout(() => map.flyTo(halte.coords, 18), 200);
    halteInfoModal.classList.add('open');

    document.getElementById('hiNavBtn').onclick = () => {
      halteInfoModal.classList.remove('open');
      const targetRoute = ROUTES.walking.find(r => r.id === detail.routeId);
      if (targetRoute) startGmapNavigation(targetRoute);
    };
  }

  // Cek apakah URL mengandung parameter ?halte=H1 / H2 / H3 / H4
  const urlParams = new URLSearchParams(window.location.search);
  const scannedHalteId = urlParams.get('halte');
  if (scannedHalteId) {
    showHalteInfoById(scannedHalteId.toUpperCase());
  }
});
