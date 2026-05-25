/* ==========================================================================
   APPLICATION LOGIC - HANGZHOU ACADEMIC WEB GIS
   ========================================================================== */

// 1. DATABASE PROFIL UNIVERSITAS (PENGAYAAN DATA ATRIBUT)
// ==========================================================================
const universityProfiles = [
    {
        key: "浙江大学",
        nameId: "Universitas Zhejiang (Zhejiang University)",
        year: 1897,
        type: "Umum",
        status: "Negeri",
        featured: true,
        website: "https://www.zju.edu.cn",
        description: "Salah satu universitas riset tertua, paling bergengsi, dan paling selektif di China. Bagian dari Liga C9 elit (C9 League) dan terkemuka di tingkat dunia."
    },
    {
        key: "浙江工业大学",
        nameId: "Universitas Teknologi Zhejiang (Zhejiang University of Technology)",
        year: 1953,
        type: "Teknologi",
        status: "Negeri",
        featured: false,
        website: "https://www.zjut.edu.cn",
        description: "Universitas utama di Provinsi Zhejiang yang berfokus kuat pada sains, teknologi, rekayasa industri, farmasi, serta manajemen bisnis."
    },
    {
        key: "杭州电子科技大学",
        nameId: "Universitas Dianzi Hangzhou (Hangzhou Dianzi University)",
        year: 1956,
        type: "Teknologi",
        status: "Negeri",
        featured: false,
        website: "https://www.hdu.edu.cn",
        description: "Terkenal dengan fokus unggulan pada bidang mikroelektronika, ilmu komputer, rekayasa informasi, dan ekonomi digital digital di China."
    },
    {
        key: "西湖大学",
        nameId: "Universitas Westlake (Westlake University)",
        year: 2018,
        type: "Umum",
        status: "Swasta",
        featured: true,
        website: "https://www.westlake.edu.cn",
        description: "Universitas riset swasta elit pertama di China modern, didirikan oleh ilmuwan terkemuka dunia dengan fokus pada sains tingkat lanjut, teknologi tinggi, dan kedokteran."
    },
    {
        key: "中国美术学院",
        nameId: "Akademi Seni China (China Academy of Art)",
        year: 1928,
        type: "Seni",
        status: "Negeri",
        featured: true,
        website: "https://www.caa.edu.cn",
        description: "Akademi seni rupa tertua, paling bergengsi, dan paling berpengaruh di China. Memiliki reputasi seni rupa dan desain kelas dunia."
    },
    {
        key: "杭州师范大学",
        nameId: "Universitas Normal Hangzhou (Hangzhou Normal University)",
        year: 1908,
        type: "Keguruan",
        status: "Negeri",
        featured: false,
        website: "https://www.hznu.edu.cn",
        description: "Universitas komprehensif bersejarah dengan fokus kuat pada keguruan dan humaniora. Lulusan paling terkenalnya adalah Jack Ma, pendiri Alibaba Group."
    },
    {
        key: "中国计量大学",
        nameId: "Universitas Metrologi China (China Metrology University)",
        year: 1978,
        type: "Teknologi",
        status: "Negeri",
        featured: false,
        website: "https://www.cjlu.edu.cn",
        description: "Satu-satunya universitas di dunia yang mendedikasikan fokusnya pada metrologi, standardisasi, inspeksi mutu, pengawasan produk, dan regulasi keselamatan."
    },
    {
        key: "浙江中医药大学",
        nameId: "Universitas Pengobatan Tradisional China Zhejiang (Zhejiang Chinese Medical University)",
        year: 1953,
        type: "Kedokteran",
        status: "Negeri",
        featured: false,
        website: "https://www.zcmu.edu.cn",
        description: "Universitas medis terkemuka yang memadukan pendidikan Pengobatan Tradisional China (TCM) dengan sains medis klinis modern."
    },
    {
        key: "浙江工商大学",
        nameId: "Universitas Gongshang Zhejiang (Zhejiang Gongshang University)",
        year: 1911,
        type: "Bisnis",
        status: "Negeri",
        featured: false,
        website: "https://www.zjgsu.edu.cn",
        description: "Pelopor pendidikan perdagangan dan bisnis di Zhejiang, sangat unggul dalam bidang e-commerce, hukum ekonomi, ilmu pangan, dan manajemen."
    },
    {
        key: "浙江理工大学",
        nameId: "Universitas Sains dan Teknologi Zhejiang (Zhejiang Sci-Tech University)",
        year: 1897,
        type: "Teknologi",
        status: "Negeri",
        featured: false,
        website: "https://www.zstu.edu.cn",
        description: "Berawal dari sekolah sutra tertua di Hangzhou, berkembang menjadi universitas riset sains dengan keunggulan teknik tekstil, kimia serat, dan fesyen global."
    },
    {
        key: "浙江农林大学",
        nameId: "Universitas Pertanian dan Kehutanan Zhejiang (Zhejiang A&F University)",
        year: 1958,
        type: "Pertanian",
        status: "Negeri",
        featured: false,
        website: "https://www.zafu.edu.cn",
        description: "Universitas riset kehutanan dan pertanian utama, berkomitmen pada kelestarian bambu, ilmu ekologi, serta teknologi ramah lingkungan."
    },
    {
        key: "浙江树人",
        nameId: "Universitas Shuren Zhejiang (Zhejiang Shuren University)",
        year: 1984,
        type: "Umum",
        status: "Swasta",
        featured: false,
        website: "https://www.zjsru.edu.cn",
        description: "Salah satu universitas swasta percontohan pertama di China, fokus pada pendidikan vokasi praktis dan aplikasi teknologi terapan."
    },
    {
        key: "杭州医学院",
        nameId: "Sekolah Tinggi Kedokteran Hangzhou (Hangzhou Medical College)",
        year: 1925,
        type: "Kedokteran",
        status: "Negeri",
        featured: false,
        website: "https://www.hmc.edu.cn",
        description: "Institusi kedokteran milik pemerintah provinsi yang melatih profesional di bidang pencegahan penyakit klinis, keperawatan, dan farmasi."
    },
    {
        key: "浙江科技",
        nameId: "Universitas Sains Terapan Zhejiang (Zhejiang University of Science and Technology)",
        year: 1980,
        type: "Teknologi",
        status: "Negeri",
        featured: false,
        website: "https://www.zust.edu.cn",
        description: "Universitas teknik berorientasi internasional dengan kolaborasi erat bersama perguruan tinggi teknologi terapan di Jerman."
    },
    {
        key: "浙江音乐学院",
        nameId: "Konservatorium Musik Zhejiang (Zhejiang Conservatory of Music)",
        year: 2016,
        type: "Seni",
        status: "Negeri",
        featured: false,
        website: "https://www.zjcm.edu.cn",
        description: "Konservatorium seni pertunjukan musik dan tari megah berskala nasional dengan fasilitas teater akustik terbaik di Hangzhou."
    },
    {
        key: "浙江传媒学院",
        nameId: "Universitas Media dan Komunikasi Zhejiang (Zhejiang University of Media and Communications)",
        year: 1978,
        type: "Seni",
        status: "Negeri",
        featured: false,
        website: "https://www.zjicm.edu.cn",
        description: "Pusat pendidikan media, penyiaran televisi, jurnalisme penulisan kreatif, film, dan seni sinematik terkemuka di China Timur."
    },
    {
        key: "浙江水利水电学院",
        nameId: "Sekolah Tinggi Pengairan dan Hidroelektrik Zhejiang (Zhejiang Water Conservancy and Hydropower College)",
        year: 1953,
        type: "Teknologi",
        status: "Negeri",
        featured: false,
        website: "https://www.zjweu.edu.cn",
        description: "Lembaga pendidikan tinggi spesialis teknik sipil pengairan, konservasi air, pembangkit listrik, dan manajemen ketenagalistrikan."
    },
    {
        key: "浙江同济科技",
        nameId: "Sekolah Tinggi Kejuruan Vokasi Tongji Zhejiang (Zhejiang Tongji Vocational College of Science and Technology)",
        year: 1959,
        type: "Vokasi",
        status: "Negeri",
        featured: false,
        website: "https://www.zjtongji.edu.cn",
        description: "Sekolah tinggi kejuruan vokasional teknik sipil, rekayasa konstruksi arsitektur, dan teknologi konservasi air."
    },
    {
        key: "浙江商业职业",
        nameId: "Sekolah Tinggi Kejuruan Bisnis Zhejiang (Zhejiang Business Technology Institute)",
        year: 1911,
        type: "Vokasi",
        status: "Negeri",
        featured: false,
        website: "https://www.zjsj.edu.cn",
        description: "Perguruan tinggi kejuruan bisnis tertua di Zhejiang, fokus pada manajemen e-commerce, kuliner oriental, dan logistik internasional."
    },
    {
        key: "浙江金融职业",
        nameId: "Sekolah Tinggi Kejuruan Keuangan Zhejiang (Zhejiang Financial College)",
        year: 1975,
        type: "Vokasi",
        status: "Negeri",
        featured: false,
        website: "https://www.zjhz.edu.cn",
        description: "Pioneer pendidikan vokasi akuntansi keuangan dan perbankan di Zhejiang dengan jaringan industri perbankan yang sangat kuat."
    },
    {
        key: "浙江警官职业",
        nameId: "Sekolah Tinggi Kejuruan Polisi dan Sipir Zhejiang (Zhejiang Police Vocational College)",
        year: 1984,
        type: "Vokasi",
        status: "Negeri",
        featured: false,
        website: "https://www.zjpvc.edu.cn",
        description: "Melatih kadet di bidang hukum pemasyarakatan sipil, administrasi kepolisian peradilan, serta keahlian pengamanan negara."
    },
    {
        key: "浙江经济职业",
        nameId: "Sekolah Tinggi Kejuruan Ekonomi Zhejiang (Zhejiang Vocational Academy of Commerce)",
        year: 1978,
        type: "Vokasi",
        status: "Negeri",
        featured: false,
        website: "https://www.zjtie.edu.cn",
        description: "Fokus mendidik talenta unggul di bidang logistik pintar, teknik otomotif modern, serta pariwisata ekologis."
    },
    {
        key: "浙江经贸职业",
        nameId: "Sekolah Tinggi Kejuruan Perdagangan Zhejiang (Zhejiang Institute of Economics and Trade)",
        year: 1979,
        type: "Vokasi",
        status: "Negeri",
        featured: false,
        website: "https://www.zjiet.edu.cn",
        description: "Pendidikan vokasi yang berfokus pada e-commerce lintas negara, akuntansi koperasi, informatika, dan bioteknologi pangan."
    },
    {
        key: "杭州职业技术",
        nameId: "Sekolah Tinggi Kejuruan Vokasi Hangzhou (Hangzhou Vocational and Technical College)",
        year: 1998,
        type: "Vokasi",
        status: "Negeri",
        featured: false,
        website: "https://www.hzvtc.edu.cn",
        description: "Sekolah vokasi milik pemerintah Kota Hangzhou dengan laboratorium canggih manufaktur cerdas, desain pakaian, dan kimia terapan."
    }
];

// 2. STATE APLIKASI WEB GIS
// ==========================================================================
let map;
let baseMaps = {};
let activeBaseMap;
let boundaryLayer;
let clusterGroup;
let rawUniversities = []; // Semua data universitas (sudah difilter di dalam wilayah Hangzhou & centroid dihitung)
let filteredUniversities = []; // Universitas setelah disaring oleh filter UI
let districtBoundaries = []; // Polygon distrik Hangzhou hasil PIP
let mapMarkers = {}; // Menyimpan objek marker Leaflet untuk manipulasi langsung (search/zoom)

// Default Extent Map: Pusat Hangzhou, China
const DEFAULT_CENTER = [30.15, 119.85];
const DEFAULT_ZOOM = 9.5;

// 3. RAY CASTING POINT IN POLYGON (PIP) ALGORITHM
// ==========================================================================
function isPointInPolygon(lng, lat, polyCoordinates) {
    let inside = false;
    const x = lng;
    const y = lat;
    const n = polyCoordinates.length;
    let p1x = polyCoordinates[0][0];
    let p1y = polyCoordinates[0][1];
    
    for (let i = 1; i <= n; i++) {
        const p2x = polyCoordinates[i % n][0];
        const p2y = polyCoordinates[i % n][1];
        if (y > Math.min(p1y, p2y)) {
            if (y <= Math.max(p1y, p2y)) {
                if (x <= Math.max(p1x, p2x)) {
                    if (p1y !== p2y) {
                        var xinters = (y - p1y) * (p2x - p1x) / (p2y - p1y) + p1x;
                    }
                    if (p1x === p2x || x <= xinters) {
                        inside = !inside;
                    }
                }
            }
        }
        p1x = p2x;
        p1y = p2y;
    }
    return inside;
}

function isPointInMultiPolygon(lng, lat, multiPolyCoords) {
    for (let poly of multiPolyCoords) {
        // Outer ring adalah index ke-0
        const outerRing = poly[0];
        if (isPointInPolygon(lng, lat, outerRing)) {
            // Cek apakah ada di dalam lubang (holes) jika ada
            let inHole = false;
            for (let i = 1; i < poly.length; i++) {
                if (isPointInPolygon(lng, lat, poly[i])) {
                    inHole = true;
                    break;
                }
            }
            if (!inHole) return true;
        }
    }
    return false;
}

// 4. LOGIKA CENTROID GEOMETRI (Polygon -> Point)
// ==========================================================================
function calculateCentroid(coordinates, geomType) {
    if (geomType === 'Point') {
        return { lng: coordinates[0], lat: coordinates[1] };
    }
    
    let lngs = [], lats = [];
    
    if (geomType === 'Polygon') {
        const outerRing = coordinates[0];
        lngs = outerRing.map(c => c[0]);
        lats = outerRing.map(c => c[1]);
    } else if (geomType === 'MultiPolygon') {
        // Gunakan ring luar dari polygon pertama
        const outerRing = coordinates[0][0];
        lngs = outerRing.map(c => c[0]);
        lats = outerRing.map(c => c[1]);
    }
    
    if (lngs.length === 0 || lats.length === 0) return null;
    
    const sumLng = lngs.reduce((a, b) => a + b, 0);
    const sumLat = lats.reduce((a, b) => a + b, 0);
    
    return {
        lng: sumLng / lngs.length,
        lat: sumLat / lats.length
    };
}

// 5. INISIALISASI PETA & BASEMAPS
// ==========================================================================
function initMap() {
    // Inisialisasi basemaps
    const cartoPositron = L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
    });

    const cartoDark = L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
    });
    
    const osmStandard = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
    });

    baseMaps = {
        "CartoDB Positron (Light)": cartoPositron,
        "CartoDB Dark Matter (Dark)": cartoDark,
        "OpenStreetMap Standard": osmStandard
    };

    // Inisialisasi map dengan default theme light
    map = L.map('map', {
        center: DEFAULT_CENTER,
        zoom: DEFAULT_ZOOM,
        layers: [cartoPositron],
        zoomControl: true
    });
    
    activeBaseMap = cartoPositron;

    // Tambahkan layer control bawaan Leaflet (opsional, disembunyikan agar minimalis, tapi aktif di latar belakang)
    L.control.layers(baseMaps, null, { position: 'topright', collapsed: true }).addTo(map);

    // Tambahkan Scale Bar
    L.control.scale({ imperial: false, metric: true, position: 'bottomleft' }).addTo(map);

    // Set tracker koordinat mouse
    map.on('mousemove', function(e) {
        document.getElementById('coords-display').innerHTML = `
            <i class="fa-solid fa-crosshairs"></i> Lat: ${e.latlng.lat.toFixed(5)} | Lng: ${e.latlng.lng.toFixed(5)}
        `;
    });

    // Inisialisasi cluster group
    clusterGroup = L.markerClusterGroup({
        showCoverageOnHover: false,
        zoomToBoundsOnClick: true,
        maxClusterRadius: 40
    }).addTo(map);
}

// 6. MEMPROSES GEOJSON & PIP FILTER
// ==========================================================================
function loadGeoJsonData() {
    try {
        // 1. Memuat Batas Administrasi Hangzhou dari variabel global offline (CORS-free)
        const hzData = hangzhouGeojson;
        
        // Simpan data polygon distrik untuk PIP check
        districtBoundaries = hzData.features;
        
        // Render boundary ke peta (abu-abu transparan elegan, outline hitam)
        renderHangzhouBoundary(hzData);
        
        // 2. Memuat data spasial universitas dari variabel global offline (CORS-free)
        const univData = univHangzhouGeojson;
        
        // Proses universitas secara dinamis (PIP filter & centroid)
        processUniversityData(univData.features);
        
        // Sembunyikan loading screen setelah selesai
        setTimeout(() => {
            const loader = document.getElementById('loading-screen');
            if (loader) {
                loader.style.opacity = '0';
                loader.style.visibility = 'hidden';
            }
        }, 800);
        
    } catch (error) {
        console.error("GIS Error:", error);
        alert("Gagal memproses data Web GIS. Pastikan file GeoJSON terkonversi dengan benar.");
    }
}

// Render polygon batas administrasi Hangzhou dengan hover effect
function renderHangzhouBoundary(geojsonData) {
    boundaryLayer = L.geoJSON(geojsonData, {
        style: function(feature) {
            return {
                color: "#1e293b", // Abu-abu gelap / Outline hitam tipis
                weight: 1.5,
                opacity: 0.7,
                fillColor: "#94a3b8", // Abu-abu terang transparan
                fillOpacity: 0.1,
                dashArray: "3, 5"
            };
        },
        onEachFeature: function(feature, layer) {
            const distNameEn = feature.properties.NAME_3 || "Hangzhou District";
            const distNameZh = feature.properties.NL_NAME_3 || "";
            
            // Tambahkan interaksi tooltip ringan saat hover
            layer.bindTooltip(`<strong>${distNameEn} (${distNameZh})</strong>`, {
                sticky: true,
                className: 'district-tooltip'
            });
            
            // Hover effect ringan
            layer.on({
                mouseover: function(e) {
                    const lyr = e.target;
                    lyr.setStyle({
                        fillColor: "#3b82f6", // Berubah ke aksen biru saat di-hover
                        fillOpacity: 0.15,
                        weight: 2
                    });
                },
                mouseout: function(e) {
                    boundaryLayer.resetStyle(e.target);
                }
            });
        }
    }).addTo(map);
}

// Memproses data universitas (filter PIP, Centroid, Enrichment, Deduplikasi)
function processUniversityData(features) {
    rawUniversities = [];
    const seenCoordinates = new Set();
    const seenNames = new Set();
    
    for (let feat of features) {
        const props = feat.properties;
        const geom = feat.geometry;
        const origName = props.name;
        
        if (!origName) continue;
        
        // 1. Hitung centroid secara dinamis jika geometry adalah Polygon/MultiPolygon
        const centroid = calculateCentroid(geom.coordinates, geom.type);
        if (!centroid) continue;
        
        // 2. Ray-casting PIP check: Cek apakah koordinat berada di dalam salah satu distrik Hangzhou
        let insideDistrict = null;
        for (let dist of districtBoundaries) {
            const distGeom = dist.geometry;
            const distProps = dist.properties;
            const distName = distProps.NAME_3 || distProps.NAME_2 || "Hangzhou";
            const distNameZh = distProps.NL_NAME_3 || distProps.NL_NAME_2 || "";
            
            let isInside = false;
            if (distGeom.type === 'Polygon') {
                isInside = isPointInMultiPolygon(centroid.lng, centroid.lat, [distGeom.coordinates]);
            } else if (distGeom.type === 'MultiPolygon') {
                isInside = isPointInMultiPolygon(centroid.lng, centroid.lat, distGeom.coordinates);
            }
            
            if (isInside) {
                insideDistrict = {
                    en: distName,
                    zh: distNameZh
                };
                break;
            }
        }
        
        // Saring: Abaikan jika titik berada di luar wilayah administratif Hangzhou
        if (!insideDistrict) continue;
        
        // 3. Deduplikasi koordinat dan nama identik untuk visualisasi peta yang clean
        const coordKey = `${centroid.lat.toFixed(5)},${centroid.lng.toFixed(5)}`;
        if (seenCoordinates.has(coordKey) || seenNames.has(origName)) {
            continue; // Lewati jika duplikat
        }
        seenCoordinates.add(coordKey);
        seenNames.add(origName);
        
        // 4. Enrichment: Cocokkan nama dengan database profil untuk mendapatkan detail kaya
        let enrichedProps = enrichProperties(origName);
        
        // Tambahkan lokasi distrik ke properties
        enrichedProps.district_en = insideDistrict.en;
        enrichedProps.district_zh = insideDistrict.zh;
        enrichedProps.original_name = origName;
        enrichedProps.lat = centroid.lat;
        enrichedProps.lng = centroid.lng;
        
        rawUniversities.push(enrichedProps);
    }
    
    // Aktifkan visualisasi awal
    filteredUniversities = [...rawUniversities];
    renderUniversityMarkers();
    updateStatistics();
    populateAutocompleteSource();
}

// Enrichment pencarian metadata universitas (Indonesian translation & detail)
function enrichProperties(osmName) {
    // Cari kecocokan kata kunci nama OSM di database
    let profile = universityProfiles.find(p => osmName.includes(p.key));
    
    if (profile) {
        return {
            name: profile.nameId,
            name_zh: osmName,
            year: profile.year,
            type: profile.type,
            status: profile.status,
            featured: profile.featured,
            website: profile.website,
            description: profile.description
        };
    }
    
    // Klasifikasi default cerdas jika tidak cocok dengan profile mana pun
    let guessedType = "Umum";
    if (osmName.includes("职业") || osmName.includes("技术") || osmName.includes("专科") || osmName.includes("中专")) {
        guessedType = "Vokasi";
    } else if (osmName.includes("科技") || osmName.includes("工业") || osmName.includes("电子") || osmName.includes("理工") || osmName.includes("计量") || osmName.includes("水利")) {
        guessedType = "Teknologi";
    } else if (osmName.includes("美术") || osmName.includes("音乐") || osmName.includes("艺术") || osmName.includes("传媒") || osmName.includes("戏剧")) {
        guessedType = "Seni";
    } else if (osmName.includes("医") || osmName.includes("药") || osmName.includes("护理")) {
        guessedType = "Kedokteran";
    } else if (osmName.includes("师范")) {
        guessedType = "Keguruan";
    }
    
    let guessedStatus = "Negeri"; // Default status pendidikan tinggi di China mayoritas publik
    if (osmName.includes("树人") || osmName.includes("城市学院") || osmName.includes("独立学院") || osmName.includes("私立")) {
        guessedStatus = "Swasta";
    }
    
    return {
        name: osmName, // Biarkan nama aslinya
        name_zh: osmName,
        year: "N/A",
        type: guessedType,
        status: guessedStatus,
        featured: false,
        website: "https://www.hangzhou.gov.cn", // default link pemkot hangzhou
        description: "Institusi pendidikan tinggi terdaftar resmi yang menyelenggarakan pengajaran dan riset akademik di Kota Hangzhou, Zhejiang, China."
    };
}

// 7. RENDER MARKER & POPUP INTERAKTIF
// ==========================================================================
function renderUniversityMarkers() {
    clusterGroup.clearLayers();
    mapMarkers = {};
    
    filteredUniversities.forEach(univ => {
        const isFeatured = univ.featured;
        
        // custom HTML marker pin (biru akademik menyala, cincin emas jika featured)
        const markerHtml = `
            <div class="custom-marker-pin ${isFeatured ? 'featured-pin' : ''}">
                <div class="pin-glow"></div>
                <div class="pin-core">
                    <i class="fa-solid fa-graduation-cap"></i>
                </div>
            </div>
        `;
        
        const customIcon = L.divIcon({
            html: markerHtml,
            className: 'custom-university-icon-container',
            iconSize: [30, 30],
            iconAnchor: [15, 15],
            popupAnchor: [0, -15]
        });
        
        const marker = L.marker([univ.lat, univ.lng], { icon: customIcon });
        
        // Rancang popup modern
        const popupContent = `
            <div class="popup-container">
                <div class="popup-header ${isFeatured ? 'featured-header' : ''}">
                    <h4>${univ.name}</h4>
                    <div class="badge-list">
                        <span class="popup-badge badge-status">${univ.status}</span>
                        <span class="popup-badge badge-type">${univ.type}</span>
                        ${isFeatured ? '<span class="popup-badge badge-featured"><i class="fa-solid fa-star"></i> Unggulan</span>' : ''}
                    </div>
                </div>
                <div class="popup-body">
                    <p class="popup-desc">${univ.description}</p>
                    <div class="popup-divider" style="height: 1px; background-color: var(--border-color); margin: 6px 0;"></div>
                    <div class="popup-info-row">
                        <span class="popup-info-label">Nama Mandarin:</span>
                        <span class="popup-info-value" style="font-size: 0.7rem; font-weight:600;">${univ.name_zh}</span>
                    </div>
                    <div class="popup-info-row">
                        <span class="popup-info-label">Tahun Berdiri:</span>
                        <span class="popup-info-value">${univ.year}</span>
                    </div>
                    <div class="popup-info-row">
                        <span class="popup-info-label">Distrik/Lokasi:</span>
                        <span class="popup-info-value">${univ.district_en} (${univ.district_zh})</span>
                    </div>
                </div>
                <div class="popup-footer">
                    <a href="${univ.website}" target="_blank" class="popup-btn btn-web"><i class="fa-solid fa-earth-americas"></i> Situs Resmi</a>
                    <button class="popup-btn btn-focus" onclick="focusOnCoordinates(${univ.lat}, ${univ.lng})"><i class="fa-solid fa-crosshairs"></i> Fokus</button>
                </div>
            </div>
        `;
        
        marker.bindPopup(popupContent, {
            maxWidth: 280,
            minWidth: 280,
            closeButton: true
        });
        
        // Simpan referensi marker untuk pencarian
        mapMarkers[univ.name] = marker;
        
        clusterGroup.addLayer(marker);
    });
}

// Fungsi global untuk focus camera (digunakan di popup & search)
window.focusOnCoordinates = function(lat, lng) {
    map.flyTo([lat, lng], 16, {
        animate: true,
        duration: 1.5
    });
};

// 8. FILTER & LOGIKA PENCARIAN (UI SEARCH / AUTOCOMPLETE)
// ==========================================================================
function filterData() {
    const statusVal = document.getElementById('filter-status').value;
    const typeVal = document.getElementById('filter-type').value;
    const featuredChecked = document.getElementById('filter-featured').checked;
    
    filteredUniversities = rawUniversities.filter(univ => {
        // Filter Status (Negeri/Swasta)
        const matchStatus = (statusVal === 'all' || univ.status === statusVal);
        
        // Filter Kategori/Jenis
        const matchType = (typeVal === 'all' || univ.type === typeVal);
        
        // Filter Unggulan
        const matchFeatured = (!featuredChecked || univ.featured === true);
        
        return matchStatus && matchType && matchFeatured;
    });
    
    renderUniversityMarkers();
    updateStatistics();
    populateAutocompleteSource();
}

function updateStatistics() {
    const total = filteredUniversities.length;
    const negeri = filteredUniversities.filter(u => u.status === 'Negeri').length;
    const swasta = filteredUniversities.filter(u => u.status === 'Swasta').length;
    
    // Animasi counter dinamis
    animateCounter('stat-total-val', total);
    animateCounter('stat-negeri-val', negeri);
    animateCounter('stat-swasta-val', swasta);
}

function animateCounter(elementId, targetValue) {
    const el = document.getElementById(elementId);
    let current = parseInt(el.innerText) || 0;
    const duration = 400; // ms
    const startTime = performance.now();
    
    function update(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Easing out quad
        const ease = progress * (2 - progress);
        const value = Math.round(current + (targetValue - current) * ease);
        el.innerText = value;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            el.innerText = targetValue;
        }
    }
    requestAnimationFrame(update);
}

// Logika Search Autocomplete
function populateAutocompleteSource() {
    const searchInput = document.getElementById('search-input');
    const resultsContainer = document.getElementById('search-results');
    const clearBtn = document.getElementById('clear-search');
    
    searchInput.oninput = function() {
        const val = this.value.trim().toLowerCase();
        resultsContainer.innerHTML = '';
        
        if (!val) {
            resultsContainer.style.display = 'none';
            clearBtn.style.display = 'none';
            return;
        }
        
        clearBtn.style.display = 'block';
        
        // Cari universitas yang terfilter yang namanya mengandung input kursor
        const matches = filteredUniversities.filter(u => 
            u.name.toLowerCase().includes(val) || 
            u.name_zh.toLowerCase().includes(val)
        ).slice(0, 5); // Batasi maks 5 saran saja
        
        if (matches.length === 0) {
            resultsContainer.innerHTML = `<div class="autocomplete-item" style="cursor:default;color:var(--text-secondary);">Tidak ada hasil cocok</div>`;
            resultsContainer.style.display = 'block';
            return;
        }
        
        matches.forEach(m => {
            const item = document.createElement('div');
            item.className = 'autocomplete-item';
            item.innerHTML = `
                <span class="match-label">${m.name}</span>
                <span class="match-type">${m.type}</span>
            `;
            
            item.onclick = function() {
                searchInput.value = m.name;
                resultsContainer.style.display = 'none';
                
                // Cari marker spasialnya di peta, lalu buka popup dan arahkan kamera
                const marker = mapMarkers[m.name];
                if (marker) {
                    // Zoom to marker & open popup
                    const parentCluster = clusterGroup.getVisibleParent(marker);
                    
                    // Jika marker tersembunyi di dalam cluster, zoom in kluster terlebih dahulu
                    if (parentCluster && typeof parentCluster.spiderfy === 'function') {
                        map.setView(marker.getLatLng(), 15);
                        setTimeout(() => {
                            marker.openPopup();
                        }, 250);
                    } else {
                        map.setView(marker.getLatLng(), 15);
                        marker.openPopup();
                    }
                }
            };
            resultsContainer.appendChild(item);
        });
        
        resultsContainer.style.display = 'block';
    };
    
    // Tutup saran autocomplete saat klik luar area
    document.addEventListener('click', function(e) {
        if (e.target !== searchInput && e.target !== resultsContainer) {
            resultsContainer.style.display = 'none';
        }
    });
}

// 9. EVENT LISTENERS & SISTEM SWITCHING TEMA
// ==========================================================================
function setupEventListeners() {
    // 1. Theme Toggle (Switch Light/Dark Mode)
    const themeBtn = document.getElementById('theme-toggle');
    themeBtn.onclick = function() {
        const body = document.body;
        const icon = themeBtn.querySelector('i');
        
        if (body.classList.contains('light-theme')) {
            // Ubah ke Dark Mode
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            icon.className = 'fa-solid fa-sun';
            
            // Tukar basemap peta ke CartoDB Dark Matter
            map.removeLayer(activeBaseMap);
            map.addLayer(baseMaps["CartoDB Dark Matter (Dark)"]);
            activeBaseMap = baseMaps["CartoDB Dark Matter (Dark)"];
        } else {
            // Ubah ke Light Mode
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            icon.className = 'fa-solid fa-moon';
            
            // Tukar basemap peta ke CartoDB Positron
            map.removeLayer(activeBaseMap);
            map.addLayer(baseMaps["CartoDB Positron (Light)"]);
            activeBaseMap = baseMaps["CartoDB Positron (Light)"];
        }
    };
    
    // 2. Filter change events
    document.getElementById('filter-status').onchange = filterData;
    document.getElementById('filter-type').onchange = filterData;
    document.getElementById('filter-featured').onchange = filterData;
    
    // 3. Reset Filters Button
    document.getElementById('reset-filters').onclick = function() {
        document.getElementById('filter-status').value = 'all';
        document.getElementById('filter-type').value = 'all';
        document.getElementById('filter-featured').checked = false;
        document.getElementById('search-input').value = '';
        document.getElementById('clear-search').style.display = 'none';
        document.getElementById('search-results').style.display = 'none';
        
        filterData();
        map.flyTo(DEFAULT_CENTER, DEFAULT_ZOOM);
    };
    
    // 4. Clear Search Button
    document.getElementById('clear-search').onclick = function() {
        document.getElementById('search-input').value = '';
        this.style.display = 'none';
        document.getElementById('search-results').style.display = 'none';
        filterData();
    };
    
    // 5. Home Extent Control
    document.getElementById('btn-home').onclick = function() {
        map.flyTo(DEFAULT_CENTER, DEFAULT_ZOOM, {
            animate: true,
            duration: 1.5
        });
    };
    
    // 6. Fullscreen Map Toggle
    document.getElementById('btn-fullscreen').onclick = function() {
        const icon = this.querySelector('i');
        
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().then(() => {
                icon.className = 'fa-solid fa-compress';
            }).catch(err => {
                alert(`Gagal mengaktifkan mode fullscreen: ${err.message}`);
            });
        } else {
            document.exitFullscreen().then(() => {
                icon.className = 'fa-solid fa-expand';
            });
        }
    };
    
    // Update fullscreen icon saat escape ditekan manual
    document.addEventListener('fullscreenchange', function() {
        const icon = document.getElementById('btn-fullscreen').querySelector('i');
        if (!document.fullscreenElement) {
            icon.className = 'fa-solid fa-expand';
        } else {
            icon.className = 'fa-solid fa-compress';
        }
    });

    // 7. Legenda Toggle (Collapse/Open)
    const legendToggle = document.getElementById('legend-toggle');
    const legendPanel = document.getElementById('legend-panel');
    legendToggle.onclick = function() {
        legendPanel.classList.toggle('collapsed');
    };
}

// 10. BOOTSTRAP APLIKASI WEB GIS
// ==========================================================================
window.onload = function() {
    initMap();
    setupEventListeners();
    loadGeoJsonData();
};
