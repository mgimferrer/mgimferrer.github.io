// Small, dependency-free helpers: mobile navigation, footer year and the research map.
(function () {
  'use strict';

  // Mobile navigation
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Footer year
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // ── Research map (collaborations.html) ────────────────────────
  function initMap() {
    var el = document.getElementById('research-map');
    if (!el || typeof L === 'undefined') return;

    var map = L.map('research-map', { scrollWheelZoom: false });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors',
      maxZoom: 18
    }).addTo(map);

    var C = { current: '#e8590c', phd: '#3f63b5', stay: '#16213a', collab: '#8a93ad' };

    // type: current | phd | stay | collab
    var locations = [
      { ll: [51.537, 9.923], t: 'current', p: '<strong>University of Göttingen</strong><br>Postdoctoral researcher (Aug 2023–present)<br>Institute of Physical Chemistry<br>Computational Chemistry &amp; Biochemistry Group<br><em>Group of Prof. Ricardo Mata</em>' },
      { ll: [41.979, 2.821], t: 'phd', p: '<strong>University of Girona</strong><br>BSc (2016) · MSc (2017) · PhD (2023)<br>Research assistant (2016–2018) · FI fellow (2018–2023)<br><em>Group of Prof. Pedro Salvador</em>' },
      { ll: [49.235, 7.003], t: 'stay', p: '<strong>Universität des Saarlandes</strong><br>Research stays (2020, 2022)<br>Chemical bonding in Lewis acid/base adducts &amp; 1,3-diradicaloids<br><em>Group of Prof. D. M. Andrada · HPC-Europa3</em>' },
      { ll: [37.872, -122.273], t: 'stay', p: '<strong>University of California, Berkeley</strong><br>Research stay · 4 months (2020)<br>Oxidation-state localized orbitals implemented in Q-Chem<br><em>Group of Prof. Martin Head-Gordon · MOB2019</em>' },
      { ll: [43.318, -1.981], t: 'stay', p: '<strong>Donostia International Physics Center</strong><br>Research stay · 3 months (2017)<br><em>Group of Prof. Eduard Matito · DIPC fellowship</em>' },
      { ll: [51.524, -0.040], t: 'stay', p: '<strong>Queen Mary University of London</strong><br>Research stay · 3 months (2015)<br>Nonadiabatic quantum dynamics of excited states<br><em>Group of Dr. Rachel Crespo-Otero · Erasmus+</em>' },
      { ll: [43.361, -5.853], t: 'collab', p: '<strong>Universidad de Oviedo</strong><br>Collaboration with Á. Martín Pendás' },
      { ll: [48.846, 2.356], t: 'collab', p: '<strong>Sorbonne Université</strong><br>Collaboration with J. Contreras-García · invited seminar 2026' },
      { ll: [40.775, 14.789], t: 'collab', p: '<strong>Università di Salerno</strong><br>Collaboration' },
      { ll: [50.778, 6.065], t: 'collab', p: '<strong>RWTH Aachen</strong><br>Collaboration with F. Kleemiss (NoSpherA2)' },
      { ll: [51.571, -1.308], t: 'collab', p: '<strong>ISIS Neutron and Muon Source</strong><br>Neutron reference data' }
    ];

    var markers = locations.map(function (l) {
      return L.circleMarker(l.ll, { radius: 9, fillColor: C[l.t], color: '#fff', weight: 2, opacity: 1, fillOpacity: 0.92 })
        .addTo(map).bindPopup(l.p, { maxWidth: 300 });
    });

    map.setView([48, 5], 3);
    try { map.fitBounds(L.featureGroup(markers).getBounds().pad(0.2)); } catch (e) { /* keep default view */ }
    setTimeout(function () { map.invalidateSize(); }, 200);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initMap);
  else initMap();
})();
