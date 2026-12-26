(() => {
  // ../shared/planning/catalog/displays/profiles.js
  (function() {
    const models2 = /* @__PURE__ */ Object.create(null);
    const main = {}, auxiliary = {};
    function register(assetId, dimensions2, style, activeArea) {
      const [widthMm, heightMm, depthMm] = dimensions2;
      models2[assetId] = { assetId, widthMm, heightMm, depthMm, style, activeArea };
      return dimensions2;
    }
    for (const [size, dimensions2] of Object.entries({
      65: [1490, 920, 100],
      75: [1710, 1050, 100],
      86: [1960, 1190, 100],
      98: [2220, 1340, 105],
      110: [2500, 1450, 110]
    })) main[size] = register("qa1400-pro/" + size, dimensions2, "interactive");
    for (const [size, dimensions2] of Object.entries({
      55: [1226, 699, 63],
      65: [1447, 823, 63],
      75: [1668, 948, 67]
    })) auxiliary[size] = register("auxiliary-tv/" + size, dimensions2, "television");
    for (const [size, dimensions2] of Object.entries({
      65: [1501, 930, 115],
      75: [1723, 1055, 115],
      86: [1968, 1194, 115]
    })) {
      const id = "hn1000-pro/" + size;
      register(id, dimensions2, "interactive");
      models2[id].camera = { heightAboveTop: 0.047, lensOffset: 0.04, field: [110, 70] };
    }
    register("qa1400-pro/86-aviation", [1968, 1194, 87], "interactive", [1895, 1066]);
    const ledByName = /* @__PURE__ */ Object.create(null);
    for (const [assetId, name, values] of [
      ["le163md", "LE163MD 163\u2033 LED", [3620, 2030, 62.5]],
      ["le110ml", "LE110ML 110\u2033 LED", [2440, 1370, 100]]
    ]) {
      register(assetId, values, "led");
      models2[assetId].name = name;
      ledByName[name] = assetId;
    }
    register("meeting/generic-ifp", [2e3, 1130, 35], "meeting");
    register("exhibition/ifp", [1501, 930, 90], "exhibition");
    register("iqpodium.pd150-gen2", [518, 325, 40], "pen-display");
    register("exhibition/pd150", [518, 300, 70], "exhibition");
    register("iqpodium.pd300", [523.6, 315.1, 48], "pen-display", [476.64, 268.11]);
    register("le18f80", [665, 2080, 67], "led", [640, 1920]);
    const styles = {
      interactive: { bezelMm: 12, chinMm: 32, color: 2699318 },
      television: { bezelMm: 9, chinMm: 12, color: 2304560 },
      led: { bezelMm: 10, topMm: 2.5, chinMm: 2.5, color: 1645856 },
      meeting: { bezelMm: 40, chinMm: 40, color: 2374473 },
      exhibition: { bezelMm: 25, chinMm: 25, color: 2571080 },
      "pen-display": { bezelMm: 23.5, chinMm: 23.5, color: 2236962 }
    };
    function dimensions(spec) {
      return { widthMm: spec.widthMm, heightMm: spec.heightMm, depthMm: spec.depthMm };
    }
    globalThis.DisplayAssets = { models: models2, main, auxiliary, ledByName, styles, dimensions };
  })();

  // ../shared/planning/catalog/devices/pd300.json
  var pd300_default = {
    modelId: "iqpodium.pd300",
    label: "IQPodium PD300",
    identification: "Historical PD300 / P22ATV specifications. The NDP200 centre display and SKD are designated NDP300; do not transfer specifications by name alone.",
    brand: "IQPodium",
    aliases: ["PD300", "IQ Podium PD300"],
    measurement: "specified",
    dimensions: { widthMm: 523.6, heightMm: 315.1, depthMm: 48 },
    dimensionSource: "NDP100 v3-2024-10-22.xlsx, Interactive Pen Display sheet, model PD300, row 23. The P22ATV drawing independently dimensions the same enclosure.",
    display: {
      panel: "TFT-LCD",
      diagonalInches: 21.5,
      activeAreaMm: { width: 476.64, height: 268.11 },
      resolution: [1920, 1080],
      brightnessCdM2: 250,
      contrastRatio: "1000:1",
      viewingAngleDeg: { horizontal: 178, vertical: 178 }
    },
    touch: { technology: "capacitive", points: 10, pen: "active", scanningResolution: [4096, 4096], responseTimeMsExclusiveMax: 15 },
    mount: { standAngleDeg: [12, 130], envelope: "body including rear mounting plate; stand footprint unknown" },
    referenceGeometry: {
      frontLayerDepthMm: 18,
      rearCoverWidthMm: 410,
      rearCoverHeightMm: 220,
      rearCoverBottomInsetMm: 45,
      nominalBezelMm: 23.5,
      source: "1\u3001NewCircles\u89E6\u63A7\u663E\u793A\u5668P22ATV.docx, \u5C3A\u5BF8\u56FE; source model P22ATV. The center aperture and rear fixing features follow the drawing; their unmarked sizes and positions are approximate. Mounting pattern and camera function are unverified for the commercial PD300."
    },
    defaultColor: "#222222",
    portDefs: [
      { portKey: "HDMI IN", medium: "hdmi", direction: "in" },
      { portKey: "VGA IN", medium: "vga", direction: "in" },
      { portKey: "VGA AUDIO IN", medium: "audio", direction: "in" },
      { portKey: "DC 12V IN", medium: "power", direction: "in" },
      { portKey: "TOUCH USB", medium: "usb" }
    ]
  };

  // ../shared/planning/catalog/devices/pd300.js
  var modelNames = new Set([pd300_default.modelId, pd300_default.label, ...pd300_default.aliases].map((s) => s.toLowerCase()));

  // ../shared/planning/catalog/devices/irqk-60c.json
  var irqk_60c_default = {
    modelId: "iqboard.irqk-60c",
    label: "IRQK-60C",
    dimensions: { widthMm: 1141, heightMm: 1194, depthMm: 142.5 },
    dimensionSource: "Smart Classroom 104 MEMO pair. Width and adjustment ranges from the project equipment register. Height is the selected frame setting. Depth includes the tray in the project drawing model.",
    frameDepthMm: 85,
    frameHeightRangeMm: [1169, 1215],
    wallStandoffRangeMm: [110, 155],
    portDefs: []
  };

  // ../shared/planning/catalog/devices/irqk-60c.js
  var writingBoardFootprint = {
    ...irqk_60c_default.dimensions,
    frameHeightRangeMm: irqk_60c_default.frameHeightRangeMm,
    wallStandoffRangeMm: irqk_60c_default.wallStandoffRangeMm,
    centreOffsetMm: (irqk_60c_default.dimensions.depthMm - irqk_60c_default.frameDepthMm) / 2
  };

  // ../shared/planning/catalog/ndp200.json
  var ndp200_default = {
    modelId: "qnex.ndp200",
    label: "NDP200",
    dimensions: { widthMm: 870, depthMm: 609, heightMm: 1212 },
    companionDisplayModelId: "qnex.ndp300",
    envelope: "closed",
    anchor: "closed-top-centre-projected-on-support",
    dimensionSource: "AISpeech/assets/ndp200/README.md",
    portSource: "SystemArchitecture/js/data/devices-infrastructure.js#ndp200",
    portDefs: [
      { portKey: "hdmi-in-1", medium: "hdmi", direction: "in" },
      { portKey: "hdmi-in-2", medium: "hdmi", direction: "in" },
      { portKey: "hdmi-in-3", medium: "hdmi", direction: "in" },
      { portKey: "hdmi-out-1", medium: "hdmi", direction: "out" },
      { portKey: "hdmi-out-2", medium: "hdmi", direction: "out" }
    ]
  };

  // ../shared/planning/catalog/devices/ndp200-scale.js
  function ndp200DimensionsM() {
    const { widthMm, depthMm, heightMm } = ndp200_default.dimensions;
    return { width: widthMm / 1e3, depth: depthMm / 1e3, height: heightMm / 1e3 };
  }
  function ndp200ModelScale() {
    const { width: width3, height: height3, depth: depth2 } = ndp200DimensionsM();
    return { x: width3 / 0.87, y: height3 / 1.212, z: depth2 / 0.609 };
  }
  function ndp200Footprints(pose) {
    const { width: width3, depth: depth2 } = ndp200DimensionsM();
    const scale = ndp200ModelScale();
    const parts = [{ part: "closed-footprint", x: -width3 / 2, z: -depth2 / 2, width: width3, depth: depth2 }];
    if (pose.slide) parts.push({
      part: "open-sliding-cover",
      x: 0.848 * scale.x - width3 / 2,
      z: -0.591 * scale.z / 2,
      width: width3,
      depth: 0.591 * scale.z
    });
    if (pose.shelf) parts.push({
      part: "open-shelf",
      x: (-0.301 - 0.578) * scale.x,
      z: (6e-3 - 0.545 / 2) * scale.z,
      width: 0.578 * scale.x,
      depth: 0.545 * scale.z
    });
    return parts;
  }

  // ../shared/planning/catalog/devices/lcs810-gen2.json
  var lcs810_gen2_default = {
    modelId: "qnex.lcs810-gen2",
    label: "LCS810 GEN2",
    brand: "IQVideo",
    component: "wall-station",
    dimensions: { widthMm: 369.43, heightMm: 235.59, depthMm: 41.2 },
    activeAreaMm: { width: 345.35, height: 194.26, offsetY: 5 },
    finish: { enclosure: "#515451", glass: "#121518" },
    dimensionSource: "Emulators/AISpeech/three-demo/src/hall115/SOURCES.md \u2014 K3200N1-D15 factory drawing for the display enclosure",
    portDefs: []
  };

  // ../shared/planning/catalog/devices/nmp311-panel.js
  var sl100Panel = {
    width: 465,
    height: 56,
    reset: -213,
    indicators: -203.4,
    lan: -180.5,
    card: -149.3,
    ir: [-134.5, -126.8],
    video: ["1", "2", "3", "A", "B", "C"].map((id, i) => ({ id, input: i < 3, x: -145.6 + 24.25 * i })),
    control: [
      { label: "PANEL", x: -110.1, pins: ["+", "-", "R", "T"] },
      { label: "RS232", x: -87.7, pins: ["R1", "T1", "-", "R2", "T2", "-"] },
      { label: "RS485", x: -61.2, pins: ["A1", "B1", "-", "A2", "B2", "-"] }
    ],
    audio: [
      { label: "AUDIO IN", x: -41.1, bore: 3.5, labelOffset: 0.42, labelWidth: 12.7 },
      { label: "MIC IN", x: -25.9, bore: 6.35, labelOffset: 0, labelWidth: 14.28 },
      { label: "MIC OUT", x: -2.1, bore: 3.5, labelOffset: -0.42, labelWidth: 11.25 },
      { label: "AUDIO OUT", x: 11.5, bore: 3.5, labelOffset: 0.68, labelWidth: 14.28 }
    ],
    trim: { x: -12, y: -11.1, label: "MIC VOL." },
    speaker: 37.2,
    polarity: ["L+", "L\u2212", "R\u2212", "R+"],
    topHoles: [11.5, 59.7, 76.8, 93.9],
    lock: 66.3,
    lockPins: ["12V", "G", "X1", "X2", "C", "O"],
    fuse: 93.9,
    power: 141.1,
    entry: 198.5
  };
  var shift = 16.15;
  var rackPanel = {
    ...sl100Panel,
    width: 440,
    height: 48,
    reset: -203.5,
    indicators: -188,
    lan: -165.3,
    card: -134,
    ir: [-119, -111],
    video: sl100Panel.video.map((v) => ({ ...v, x: v.x + 15.6 })),
    control: sl100Panel.control.map((t) => ({ ...t, x: t.x + shift })),
    audio: sl100Panel.audio.map((a) => ({ ...a, x: a.x + shift })),
    trim: { ...sl100Panel.trim, x: sl100Panel.trim.x + shift },
    speaker: 53.5,
    topHoles: [93.5, 110.6],
    lock: 82.8,
    fuse: 110.6,
    mains: [
      { name: "Display", x: 137.3, y: 10.4 },
      { name: "Up-Down", x: 167.65, y: 10.4 },
      { name: "External", x: 137.3, y: -10.4 },
      { name: "Power", x: 167.65, y: -10.4 }
    ],
    power: 196.2
  };
  var rackDrawingPanel = { ...rackPanel, auxHoles: [27.8, 75.8] };

  // ../shared/planning/catalog/devices/sl100.json
  var sl100_default = {
    modelId: "qnex.sl100",
    label: "SL100",
    aliases: ["Q-NEX SL100"],
    dimensions: { widthMm: 619.8, heightMm: 1050, depthMm: 610 },
    measurement: "cad",
    dimensionSource: "SL100\u516D\u89C6\u56FE-\u672A\u5C55\u5F00.DXF and matching six-view PDF. Closed base footprint and floor-to-worktop height, without a plug-in microphone.",
    geometryMm: {
      worktop: { width: 608.8, depth: 494, thickness: 60 },
      baseThickness: 80,
      floorToBaseUnderside: 62,
      cabinetWidth: 440,
      foldedSidePanel: { width: 242, height: 494 },
      extendedSideTable: { reachFromCabinetSide: 470.6, edgeHeightAboveFloor: 759.2 },
      lowerDrawer: { width: 465, depth: 245, height: 59.5, extendedFrontFromBaseSide: 500 }
    },
    extensionSource: "SL100\u516D\u89C6\u56FE-\u5C55\u5F00.DXF for extension datums. SL100\u5E95\u90E8\u62BD\u62C9\u67DC.DXF for the separate drawer enclosure.",
    portDefs: []
  };

  // ../shared/planning/catalog/devices/sl100.js
  var sl100PlanningSize = sl100_default.dimensions;
  var modelNames2 = new Set([sl100_default.modelId, sl100_default.label, ...sl100_default.aliases].map((name) => name.toLowerCase()));

  // ../shared/planning/catalog/devices/teaching-stands.json
  var teaching_stands_default = {
    "jy-d03a": {
      id: "jy-d03a",
      label: "JY-D03A",
      width: 1.24,
      depth: 0.62,
      workHeight: 0.77,
      minWorkHeight: 0.77,
      maxWorkHeight: 1.25,
      workWidth: 1.2,
      workDepth: 0.6,
      computerZ: 0,
      overallHeight: 0.9,
      travel: 0.48,
      maxLoadKg: 100,
      motors: 2,
      source: "Q-NEX Height-adjustable Stand datasheet 20240731, JY-D03A, PDF page 2 (specifications)"
    },
    has10: {
      id: "has10",
      label: "HAS10",
      width: 1.3,
      depth: 0.73375,
      topDepth: 0.69,
      workDepth: 0.4882,
      workHeight: 0.716,
      minWorkHeight: 0.716,
      maxWorkHeight: null,
      guardWidth: 1.275,
      guardHeight: 0.846,
      computerZ: -0.122775,
      source: "HAS10 CAD.pdf, closed desk without casters"
    },
    "hanyang-1600": {
      id: "hanyang-1600",
      label: "Hanyang University desk",
      labelZh: "\u6C49\u9633\u5927\u5B66\u6B3E",
      width: 1.6,
      depth: 0.8,
      workHeight: 0.9,
      minWorkHeight: 0.9,
      maxWorkHeight: 0.9,
      overallHeight: 1.055,
      guardWidth: 1.416,
      skirtWidth: 1.5,
      computerZ: 0.07,
      source: "Hanyang University classroom photographs, including Business Building rooms 306 and 602 and four desk views supplied by Zhang Jing. The original 1.60 \xD7 0.80 m planning footprint and 0.90 m work surface are retained. Guard, skirt, holes, connection recess, total height and other component dimensions are visual estimates; sales model and rated lift range are unconfirmed."
    }
  };

  // ../shared/planning/catalog/devices/footprints-entry.js
  globalThis.TeachingStandCatalog = teaching_stands_default;
  var opened = ndp200Footprints({ slide: true, shelf: true });
  var openWidthMm = 1e3 * (Math.max(...opened.map((p) => p.x + p.width)) - Math.min(...opened.map((p) => p.x)));
  globalThis.DeviceFootprints = {
    "IRQK-60C": writingBoardFootprint,
    NDP200: { ...ndp200_default.dimensions, openWidthMm },
    SL100: sl100PlanningSize,
    station: lcs810_gen2_default.dimensions
  };

  // ../shared/planning/display-fit.js
  (function() {
    const zones = ["front", "left", "right"];
    const { main, auxiliary, models: models2, dimensions, ledByName } = globalThis.DisplayAssets;
    const standardId = (zone, size) => (zone === "front" ? "qa1400-pro/" : "auxiliary-tv/") + size;
    const stamp = (s) => [s.widthMm, s.heightMm, s.depthMm].join("/");
    const legacyFront = { 65: "1490/920/100", 75: "1710/1050/100", 86: "1960/1190/100", 98: "2220/1340/105", 110: "2500/1450/110" };
    const legacyAux = { 55: "1226/699/63", 65: "1447/823/63", 75: "1668/948/67" };
    const legacyLed = { le163md: "3620/2030/62.5", le110ml: "2440/1370/100" };
    const matchesStamp = (values, savedStamp) => stamp(values) === savedStamp;
    function bind(screen2, assetId) {
      const values = dimensions(models2[assetId]);
      return { ...screen2, ...values, ...models2[assetId].name && { name: models2[assetId].name }, assetId, assetStamp: stamp(values) };
    }
    function resolve(screen2) {
      if (!screen2) return screen2;
      if (screen2.size === null) {
        const led = ledByName[screen2.name];
        if (!led || screen2.zone !== "front" || screen2.customDimensions) return screen2;
        const inherited = screen2.assetId ? screen2.assetId === led && matchesStamp(screen2, screen2.assetStamp) : matchesStamp(screen2, legacyLed[led]);
        return inherited ? bind(screen2, led) : screen2;
      }
      const key2 = standardId(screen2.zone, screen2.size);
      if (!models2[key2]) return screen2;
      const aviation = "qa1400-pro/86-aviation";
      if (screen2.assetId) {
        const allowed = screen2.assetId === key2 || key2 === "qa1400-pro/86" && screen2.assetId === aviation;
        return allowed && screen2.assetStamp === stamp(screen2) ? bind(screen2, screen2.assetId) : screen2;
      }
      const saved = stamp(screen2);
      if (key2 === "qa1400-pro/86" && saved === "1968/1194/87") return bind(screen2, aviation);
      if (saved === stamp(models2[key2]) || saved === (screen2.zone === "front" ? legacyFront : legacyAux)[screen2.size]) return bind(screen2, key2);
      return screen2;
    }
    function resolvePlan(plan) {
      return Array.isArray(plan?.screens) ? { ...plan, screens: plan.screens.map(resolve) } : plan;
    }
    const mm = (metres) => Math.round(metres * 1e3);
    const catalog = (zone) => zone === "front" ? main : auxiliary;
    function standard(zone, size, id, x, y) {
      const assetId = standardId(zone, size);
      return bind({
        id: String(id),
        zone,
        size: Number(size),
        name: zone === "front" ? "QA1400 Pro" : "Auxiliary Display",
        offsetMm: zone === "front" ? 0 : 180,
        x,
        y
      }, assetId);
    }
    function valid(plan) {
      const dimension = (n) => Number.isSafeInteger(n) && n > 0 && n <= 1e5;
      if (!plan || !dimension(plan.stageMm) || !Array.isArray(plan.screens) || plan.screens.length > 300)
        return false;
      const ids = /* @__PURE__ */ new Set();
      return plan.screens.every((s) => {
        const led = s && ledByName[s.name];
        const knownLedDepth = led && Number.isFinite(s.depthMm) && s.depthMm > 0 && s.depthMm <= 1e5 && (s.depthMm === models2[led].depthMm || s.assetId === led && matchesStamp(s, s.assetStamp) || s.depthMm === Number(legacyLed[led].split("/")[2]));
        if (!s || !zones.includes(s.zone) || typeof s.id !== "string" || !s.id || s.id.length > 100 || ids.has(s.id) || typeof s.name !== "string" || !s.name.trim() || s.name.length > 100 || ![s.widthMm, s.heightMm].every(dimension) || !(dimension(s.depthMm) || knownLedDepth) || !Number.isSafeInteger(s.offsetMm) || s.offsetMm < 0 || s.offsetMm > 1e5 || !Number.isFinite(s.x) || !Number.isFinite(s.y))
          return false;
        ids.add(s.id);
        if (s.size === null) return true;
        const resolved = resolve(s);
        return Boolean(resolved.assetId && models2[resolved.assetId] && (resolved.assetId === standardId(s.zone, s.size) || s.zone === "front" && s.size === 86 && resolved.assetId === "qa1400-pro/86-aviation") && resolved.assetStamp === stamp(resolved) && stamp(resolved) === stamp(models2[resolved.assetId]));
      });
    }
    function label(s) {
      return s.size ? s.name + " " + s.size + "\u2033" : s.name;
    }
    function quotationName(screen2) {
      if (screen2.size === null) return screen2.name;
      const model = screen2.zone === "front" ? screen2.name : "Auxiliary Display / TV";
      return model + " " + screen2.size + "-inch";
    }
    function viewingGuide(depth2) {
      return depth2 <= 5 ? [[1, 65]] : depth2 <= 6 ? [[1, 75]] : depth2 <= 8 ? [[1, 86]] : depth2 <= 10 ? [
        [1, 98],
        [2, 75]
      ] : [
        [1, 110],
        [2, 86]
      ];
    }
    const viewingHeight = { 65: 0.8, 75: 0.93, 86: 1.07, 98: 1.22, 110: 1.37 };
    function groups(screens) {
      const grouped = /* @__PURE__ */ new Map();
      for (const screen2 of screens) {
        const key2 = JSON.stringify([
          screen2.zone === "front",
          screen2.name,
          screen2.size,
          screen2.widthMm,
          screen2.heightMm,
          screen2.depthMm
        ]);
        if (!grouped.has(key2)) grouped.set(key2, { screen: screen2, count: 0 });
        grouped.get(key2).count++;
      }
      return [...grouped.values()];
    }
    function doorSpans(depth2) {
      const width3 = Math.min(1.16, (depth2 - 0.36) / 2);
      const inset = Math.max(width3 / 2 + 0.08, Math.min(1.45, depth2 * 0.2));
      return [inset, depth2 - inset].map((c) => [mm(c - width3 / 2), mm(c + width3 / 2)]);
    }
    function freeSpans(start, end, blocked) {
      const free = [];
      let cursor = start;
      for (const [a, b] of blocked.sort((p, q) => p[0] - q[0])) {
        if (b <= cursor || a >= end) continue;
        if (a > cursor) free.push([cursor, a]);
        cursor = Math.max(cursor, b);
      }
      if (cursor < end) free.push([cursor, end]);
      return free;
    }
    function arrange(items, spans, front, margin, gap, fixed) {
      const axis = front ? "x" : "y";
      const extent = (s) => front ? s.widthMm : s.depthMm;
      const placed = /* @__PURE__ */ new Map();
      const sorted = [...items].sort((a, b) => a[axis] - b[axis]);
      let previousEnd = -Infinity;
      if (sorted.every((s) => {
        const center = s[axis] * 1e3, start = center - extent(s) / 2, end = center + extent(s) / 2;
        const fits = start >= previousEnd + gap - 1e-3 && spans.some(([a, b]) => start >= a + margin - 1e-3 && end <= b - margin + 1e-3);
        previousEnd = end;
        placed.set(s.id, center);
        return fits;
      }))
        return placed;
      if (fixed) return null;
      const bins = spans.map(([a, b]) => ({ a, b, left: b - a - margin * 2, items: [] }));
      const ordered = [...items].sort((a, b) => extent(b) - extent(a));
      const required = ordered.reduce((total, s) => total + extent(s), 0) + Math.max(0, ordered.length - bins.length) * gap;
      if (required > bins.reduce((total, b) => total + Math.max(0, b.left), 0)) return null;
      function fill(i) {
        if (i === ordered.length) return true;
        const seen = /* @__PURE__ */ new Set(), s = ordered[i];
        for (const bin of bins) {
          const available = bin.left - (bin.items.length ? gap : 0);
          if (seen.has(available) || extent(s) > available) continue;
          seen.add(available);
          const left = bin.left;
          bin.items.push(s);
          bin.left = available - extent(s);
          if (fill(i + 1)) return true;
          bin.items.pop();
          bin.left = left;
        }
        return false;
      }
      if (!fill(0)) return null;
      for (const bin of bins) {
        let cursor = bin.a + margin + bin.left / 2;
        bin.items.sort((a, b) => a[axis] - b[axis]);
        for (const s of bin.items) {
          placed.set(s.id, cursor + extent(s) / 2);
          cursor += extent(s) + gap;
        }
      }
      return placed;
    }
    function fit(plan, room, { fixed = false } = {}) {
      const fail = (zone, reason, missing = 0) => ({ status: "blocked", zone, reason, missing });
      if (!valid(plan) || ![room.width, room.depth, room.height].every((n) => Number.isFinite(n) && n > 0))
        return fail("front", "dimensions");
      if (plan.stageMm > mm(room.width)) return fail("front", "stage", plan.stageMm - mm(room.width));
      const ceiling = (y) => room.profile?.mode === "split" && y >= room.profile.split ? room.profile.rear : room.height;
      const screens = resolvePlan(plan).screens.map((s) => ({ ...s })), results = [];
      for (const zone of zones) {
        const front = zone === "front", items = screens.filter((s) => s.zone === zone);
        const start = front ? (mm(room.width) - plan.stageMm) / 2 : 0;
        const blocked = front ? (room.stations || []).filter((d) => d.y < 0.8).map((d) => [mm(d.x) - DeviceFootprints.station.widthMm / 2, mm(d.x) + DeviceFootprints.station.widthMm / 2]) : zone === (room.doorSide || "right") ? doorSpans(room.depth) : [];
        const spans = freeSpans(start, front ? start + plan.stageMm : mm(room.depth), blocked);
        const free = spans.reduce((sum, [a, b]) => sum + b - a, 0);
        const slack = free - items.reduce((sum, s) => sum + (front ? s.widthMm : s.depthMm), 0);
        if (slack < 0) return fail(zone, "width", -slack);
        for (const s of items) {
          const height3 = mm(front ? ceiling(s.y) : Math.max(room.height, room.profile?.rear || 0));
          if (front && (s.y < 0 || Math.max(s.depthMm, s.y * 1e3 + s.depthMm / 2) > mm(room.depth)))
            return fail(zone, "projection");
          const mount = room.mainHeight;
          if (s.heightMm > height3) return fail(zone, "height", s.heightMm - height3);
          if (front && mount != null && (s.heightMm / 2 > mm(mount) || s.heightMm / 2 + mm(mount) > height3))
            return fail(
              zone,
              "height",
              Math.ceil(Math.max(s.heightMm / 2 - mm(mount), s.heightMm / 2 + mm(mount) - height3))
            );
          if (!front && s.offsetMm + s.widthMm > mm(room.width))
            return fail(zone, "projection", s.offsetMm + s.widthMm - mm(room.width));
        }
        const roomy = arrange(items, spans, front, 300, 150, fixed);
        const positions = roomy || arrange(items, spans, front, 0, 0, fixed);
        if (!positions) return fail(zone, "obstacle");
        for (const s of items) {
          if (front) s.x = positions.get(s.id) / 1e3;
          else {
            s.y = positions.get(s.id) / 1e3;
            const center = (s.offsetMm + s.widthMm / 2) / 1e3;
            s.x = zone === "left" ? center : room.width - center;
          }
        }
        results.push({
          zone,
          slack,
          tight: items.length > 0 && (!roomy || slack <= 600 + (items.length - 1) * 150)
        });
      }
      const leftPanels = screens.filter((s) => s.zone === "left");
      const rightPanels = screens.filter((s) => s.zone === "right");
      const projectsAcross = (a, b) => a.offsetMm + a.widthMm + b.offsetMm + b.widthMm > mm(room.width);
      for (const b of rightPanels) {
        const across = leftPanels.filter((a) => projectsAcross(a, b));
        if (!across.some((a) => Math.abs(a.y - b.y) * 1e3 < (a.depthMm + b.depthMm) / 2)) continue;
        if (fixed) return fail("right", "opposite");
        const others = [...across, ...rightPanels.filter((p) => p !== b)];
        const blocked = others.map((p) => [p.y * 1e3 - p.depthMm / 2, p.y * 1e3 + p.depthMm / 2]);
        if ((room.doorSide || "right") === "right") blocked.push(...doorSpans(room.depth));
        const spans = freeSpans(0, mm(room.depth), blocked);
        const comfortable = arrange([b], spans, false, 300, 150, false);
        const placement = comfortable || arrange([b], spans, false, 0, 0, false);
        if (!placement) return fail("right", "opposite");
        b.y = placement.get(b.id) / 1e3;
        if (!comfortable) results.find((r) => r.zone === "right").tight = true;
      }
      for (const a of screens.filter((s) => s.zone === "left")) {
        for (const b of screens.filter((s) => s.zone === "right")) {
          if (Math.abs(a.y - b.y) * 1e3 < (a.depthMm + b.depthMm) / 2 && a.offsetMm + a.widthMm + b.offsetMm + b.widthMm > mm(room.width))
            return fail("right", "opposite");
        }
      }
      for (const s of screens) {
        if (s.heightMm > mm(ceiling(s.y))) return fail(s.zone, "height", s.heightMm - mm(ceiling(s.y)));
      }
      return {
        status: results.some((r) => r.tight) ? "tight" : "ok",
        plan: { stageMm: plan.stageMm, screens },
        results
      };
    }
    function nextId(screens) {
      let i = 1;
      while (screens.some((s) => s.id === "lcd-" + i)) i++;
      return "lcd-" + i;
    }
    function counts(plan, zone, count, room, size) {
      if (!Number.isInteger(count) || count < 0 || count > 99) return null;
      const current = plan.screens.filter((s) => s.zone === zone);
      const screens = plan.screens.filter((s) => s.zone !== zone || current.indexOf(s) < count);
      for (let i = current.length; i < count; i++)
        screens.push(
          standard(
            zone,
            size || (zone === "front" ? 86 : 55),
            nextId(screens),
            room.width / 2,
            zone === "front" ? 0.15 : room.depth / 2
          )
        );
      return { ...plan, screens };
    }
    function resizeStage(plan, stageMm, room) {
      const candidate = { ...plan, stageMm };
      if (!valid(candidate)) return fit(candidate, room);
      const sides = plan.screens.filter((s) => s.zone !== "front");
      function placeStage(layout) {
        const placed = fit(layout, room);
        if (!sides.length || placed.status === "blocked") return placed;
        const positions = new Map(placed.plan.screens.map((s) => [s.id, s]));
        const screens = layout.screens.map((s) => s.zone === "front" ? positions.get(s.id) : s);
        const retained = fit({ stageMm, screens }, room, { fixed: true });
        return retained.status === "blocked" ? placed : retained;
      }
      const original = placeStage(candidate);
      if (original.status !== "blocked" || original.zone !== "front" || ["stage", "dimensions"].includes(original.reason))
        return original;
      const previous = plan.screens.filter((s) => s.zone === "front");
      if (!previous.length) return original;
      const empty = placeStage({ stageMm, screens: sides });
      if (empty.status === "blocked") return empty;
      const guide = viewingGuide(room.depth);
      const smaller = Object.keys(main).map(Number).filter((size) => size < guide[0][1]).reverse();
      function tryConfiguration(count, size) {
        const screens = [...sides];
        for (let i = 0; i < count; i++) {
          const prior = previous[i];
          screens.push(
            standard(
              "front",
              size,
              prior?.id ?? nextId([...screens, ...previous]),
              prior?.x ?? room.width / 2,
              0.15
            )
          );
        }
        return placeStage({ stageMm, screens });
      }
      for (const choices of [guide, smaller.map((size) => [1, size])]) {
        let tight;
        for (const [count, size] of choices) {
          const trial = tryConfiguration(count, size);
          if (trial.status === "blocked") continue;
          if (!trial.results.find((row) => row.zone === "front").tight)
            return { ...trial, replacedBecause: original };
          tight ?? (tight = trial);
        }
        if (tight) return { ...tight, replacedBecause: original };
      }
      return { ...empty, replacedBecause: original };
    }
    globalThis.DisplayFit = {
      catalog,
      bind,
      resolve,
      resolvePlan,
      matchesStamp,
      standard,
      valid,
      label,
      quotationName,
      viewingGuide,
      viewingHeight,
      groups,
      doorSpans,
      fit,
      resizeStage,
      counts,
      nextId
    };
  })();

  // ../shared/interiors/projection-case.js
  var caseId = "hall26x15";
  var caseSize = [26, 15, 3.5];
  var width = 200 * 0.0254 * 16 / Math.sqrt(337);
  var height = width * 9 / 16;
  var caseStudentCameraX = (roomWidth) => roomWidth / 2 + width / 2 + 0.65;
  function projectionPositions(roomWidth, ceiling) {
    return [
      { part: "screen", x: roomWidth / 2, z: 0.22, elevation: ceiling - 0.24 - height / 2 },
      { part: "projector", x: roomWidth / 2, z: 6.2, elevation: ceiling - 0.42 }
    ];
  }
  function caseCeilingDisplays(roomWidth, roomDepth, size = 75) {
    return ["L0", "L1", "R0", "R1"].map((id, index) => ({
      id,
      side: index < 2 ? "left" : "right",
      size: Number(size),
      mount: "ceiling",
      x: roomWidth * (index + 0.5) / 4,
      y: roomDepth / 2
    }));
  }
  var bracketDrop = 0.12;
  function auxiliaryPanel(size) {
    return DisplayFit.standard("left", Number(size), "aux", 0, 0);
  }
  function ceilingDisplayHeight(size, ceiling) {
    return ceiling - bracketDrop - auxiliaryPanel(size).heightMm / 2e3;
  }

  // ../shared/planning/display-editor.js
  (function() {
    const F2 = globalThis.DisplayFit;
    const words = {
      en: [
        "Display layout",
        "Stage width (m)",
        "Enter a positive width in metres, to the nearest millimetre.",
        "Stage",
        "Left wall",
        "Right wall",
        "Installation area",
        "Screen count",
        "Custom dimensions",
        "Device name",
        "Width (mm)",
        "Height (mm)",
        "Thickness (mm)",
        "Bracket offset (mm)",
        "Apply",
        "Cancel",
        "Remove",
        "Remaining",
        "Tight \xB7 not recommended",
        "Cannot install",
        "Stage exceeds room width",
        "Insufficient width",
        "Insufficient mounting height",
        "Insufficient inward space",
        "No continuous space at this position",
        "Opposite side panels overlap",
        "Enter valid dimensions",
        "Screen size",
        "Add custom screen",
        "Change dimensions",
        "Next screen size",
        "Available",
        "Select fewer or smaller screens"
      ],
      zh: [
        "\u6DB2\u6676\u5C4F\u5E03\u5C40",
        "\u821E\u53F0\u603B\u5BBD\uFF08\u7C73\uFF09",
        "\u8BF7\u8F93\u5165\u5927\u4E8E\u96F6\u7684\u821E\u53F0\u5BBD\u5EA6\uFF0C\u6700\u591A\u4FDD\u7559\u4E09\u4F4D\u5C0F\u6570\uFF081 \u6BEB\u7C73\uFF09\u3002",
        "\u821E\u53F0",
        "\u5DE6\u4FA7\u5899",
        "\u53F3\u4FA7\u5899",
        "\u5B89\u88C5\u533A\u57DF",
        "\u5C4F\u5E55\u6570\u91CF",
        "\u81EA\u5B9A\u4E49\u5C3A\u5BF8",
        "\u8BBE\u5907\u540D\u79F0",
        "\u6574\u673A\u5BBD\uFF08\u6BEB\u7C73\uFF09",
        "\u6574\u673A\u9AD8\uFF08\u6BEB\u7C73\uFF09",
        "\u6574\u673A\u539A\uFF08\u6BEB\u7C73\uFF09",
        "\u652F\u67B6\u79BB\u5899\u8DDD\u79BB\uFF08\u6BEB\u7C73\uFF09",
        "\u5E94\u7528",
        "\u53D6\u6D88",
        "\u79FB\u9664",
        "\u5269\u4F59",
        "\u7D27\u51D1 \xB7 \u4E0D\u63A8\u8350",
        "\u65E0\u6CD5\u5B89\u88C5",
        "\u821E\u53F0\u6BD4\u623F\u95F4\u5BBD",
        "\u53EF\u5B89\u88C5\u5BBD\u5EA6\u4E0D\u8DB3",
        "\u53EF\u5B89\u88C5\u9AD8\u5EA6\u4E0D\u8DB3",
        "\u5411\u5BA4\u5185\u4F38\u51FA\u7A7A\u95F4\u4E0D\u8DB3",
        "\u5C4F\u5E55\u653E\u4E0D\u8FDB\u8FDE\u7EED\u7A7A\u4F4D\uFF0C\u8BF7\u68C0\u67E5\u8BBE\u5907\u6216\u95E8\u6D1E\u4F4D\u7F6E",
        "\u4E24\u4FA7\u5C4F\u4F53\u76F8\u4EA4",
        "\u8BF7\u8F93\u5165\u6709\u6548\u5C3A\u5BF8",
        "\u5C4F\u5E55\u5C3A\u5BF8",
        "\u6DFB\u52A0\u81EA\u5B9A\u4E49\u5C4F",
        "\u4FEE\u6539\u5C3A\u5BF8",
        "\u4E0B\u4E00\u53F0\u5C4F\u5E55\u5C3A\u5BF8",
        "\u53EF\u5B89\u88C5",
        "\u5EFA\u8BAE\u51CF\u5C0F\u5C3A\u5BF8\u6216\u51CF\u5C11\u53F0\u6570"
      ]
    };
    const zoneIndex = { front: 3, left: 4, right: 5 }, reasons = {
      stage: 20,
      width: 21,
      height: 22,
      projection: 23,
      obstacle: 24,
      opposite: 25,
      dimensions: 26
    };
    function message(result, lang, zone = "front") {
      const w = words[lang] || words.en;
      if (result.status === "blocked")
        return [
          w[19],
          w[zoneIndex[result.zone]],
          w[reasons[result.reason]],
          result.missing ? (lang === "zh" ? "\u8FD8\u5DEE " : "short by ") + Math.ceil(result.missing) / 1e3 + " m" : ""
        ].filter(Boolean).join(" \xB7 ");
      const row = result.results.find((r) => r.zone === zone);
      return [w[row.tight ? 18 : 31], w[17] + " " + Math.round(row.slack) + " mm", row.tight ? w[32] : ""].filter(Boolean).join(" \xB7 ");
    }
    function bind(host, read, save) {
      const root = host.shadowRoot || host.attachShadow({ mode: "open" });
      const addSizes = {};
      let zone = "front", editing = null, notice = "", previous = "", noticeState = "blocked", repairPlan = null;
      const node = (tag, txt) => {
        const n = document.createElement(tag);
        if (txt != null) n.textContent = txt;
        return n;
      };
      function refresh(force = false) {
        const { plan, room, lang, frontWall } = read(), w = words[lang] || words.en;
        const key2 = JSON.stringify([plan, room, lang, frontWall, zone, editing, notice, noticeState]);
        if (!force && previous === key2) return;
        previous = key2;
        const base = repairPlan || plan;
        const result = F2.fit(base, room);
        const current = base.screens.filter((s) => s.zone === zone);
        root.replaceChildren();
        const style = node("style");
        style.textContent = ":host{display:block;min-width:0;color:inherit;font:inherit}section{padding:12px;border:1px solid #8295a755;border-radius:8px;display:grid;gap:9px}h3,p{margin:0}h3{font-size:14px}label,.row{display:flex;gap:6px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-size:12px}input,select,button{font:inherit;color:inherit;background:transparent;border:1px solid #8295a788;border-radius:5px;padding:5px;max-width:100%;box-sizing:border-box}input[type=number]{width:85px}option{background:Canvas;color:CanvasText}button{cursor:pointer}button:disabled,select:disabled{opacity:.55}output{font-size:12px;line-height:1.45}output[data-state=tight]{color:#b6790c}output[data-state=blocked]{color:#dc5549}output[data-state=adjusted],output[data-state=blocked]{border-inline-start:3px solid #de6652;padding:6px 9px;background:#b7483315}output[data-state=adjusted]{font-weight:600;color:#822d20;background:#fff1ec}small.limit{line-height:1.4}fieldset{margin:0;padding:9px;display:grid;gap:6px;border:1px solid #8295a755}";
        root.append(style);
        const box = node("section");
        root.append(box);
        box.append(node("h3", w[0]));
        function field(title, control, parent = box) {
          const label = node("label");
          control.setAttribute("aria-label", title);
          label.append(node("span", title), control);
          parent.append(label);
          return control;
        }
        function button(title, fn, parent = box) {
          const b = node("button", title);
          b.type = "button";
          b.onclick = fn;
          parent.append(b);
          return b;
        }
        function select(options, value, fn, label, parent = box) {
          const s = node("select");
          for (const [v, t, disabled, hint] of options) {
            const o = new Option(t, v);
            o.disabled = Boolean(disabled);
            if (hint) o.title = hint;
            s.add(o);
          }
          s.value = String(value);
          s.onchange = () => fn(s.value);
          return field(label, s, parent);
        }
        function apply(next, feedback = "") {
          notice = feedback;
          noticeState = feedback ? "adjusted" : "blocked";
          editing = null;
          repairPlan = null;
          if (save(next.plan) === false) {
            notice = lang === "zh" ? "\u5F53\u524D\u573A\u666F\u672A\u80FD\u5E94\u7528\u8FD9\u9879\u4FEE\u6539\uFF0C\u5DF2\u4FDD\u7559\u539F\u914D\u7F6E\u3002" : "The scene could not apply this change. The previous layout was kept.";
            noticeState = "blocked";
          }
          refresh(true);
        }
        function commit(candidate2) {
          const next = F2.fit(candidate2, room);
          if (next.status === "blocked") {
            if (result.status === "blocked" && F2.valid(candidate2)) {
              repairPlan = candidate2;
              editing = null;
            }
            notice = message(next, lang);
            noticeState = "blocked";
            refresh(true);
            return;
          }
          apply(next);
        }
        const width3 = node("input");
        width3.type = "number";
        width3.step = "0.001";
        width3.min = "0.001";
        width3.max = room.width;
        width3.value = base.stageMm / 1e3;
        field(frontWall ? lang === "zh" ? "\u524D\u5899\u5E03\u5C4F\u5BBD\u5EA6\uFF08\u7C73\uFF09" : "Front display wall width (m)" : w[1], width3);
        width3.onkeydown = (event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            width3.blur();
          }
        };
        width3.onchange = () => {
          const metres = width3.valueAsNumber;
          const stageMm = Math.round(metres * 1e3);
          if (!Number.isFinite(metres) || width3.validity.stepMismatch || stageMm < 1) {
            notice = w[2];
            noticeState = "blocked";
            refresh(true);
            return;
          }
          const next = F2.resizeStage(base, stageMm, room);
          if (next.status === "blocked") {
            notice = message(next, lang);
            if (next.reason === "stage")
              notice += lang === "zh" ? "\u3002\u5F53\u524D\u623F\u95F4\u5BBD " + room.width + " \u7C73\uFF0C\u8BF7\u5148\u8C03\u6574\u623F\u95F4\u5BBD\u5EA6\u3002" : ". Room width is " + room.width + " m. Increase the room width first.";
            noticeState = "blocked";
            refresh(true);
            return;
          }
          let feedback = "";
          if (next.replacedBecause) {
            const describe = (screens) => F2.groups(screens.filter((s) => s.zone === "front")).map(
              ({ screen: screen2, count }) => count + " \xD7 " + (screen2.size ? screen2.size + "\u2033" : screen2.name)
            ).join(" + ");
            const from = describe(base.screens);
            const to = describe(next.plan.screens);
            const why = message(next.replacedBecause, lang);
            feedback = lang === "zh" ? (frontWall ? "\u524D\u5899\u5E03\u5C4F\u5BBD\u5EA6\u5DF2\u6539\u4E3A " : "\u821E\u53F0\u5BBD\u5EA6\u5DF2\u6539\u4E3A ") + metres + " \u7C73\u3002\u539F\u914D\u7F6E " + from + "\uFF1A" + why + "\u3002" + (to ? "\u5DF2\u81EA\u52A8\u6539\u4E3A\u63A8\u8350\u914D\u7F6E " + to + "\u3002" : "\u6CA1\u6709\u53EF\u5B89\u88C5\u7684\u6807\u51C6\u4E3B\u5C4F\uFF0C\u4E3B\u5C4F\u6570\u91CF\u5DF2\u8BBE\u4E3A 0\u3002\u53EF\u8F93\u5165\u81EA\u5B9A\u4E49\u5C4F\u5C3A\u5BF8\u3002") : (frontWall ? "Front display wall width changed to " : "Stage width changed to ") + metres + " m. " + from + " \u2014 " + why + ". " + (to ? "Switched to the recommended " + to + "." : "No standard screen fits. Stage screen count is now 0. You can enter custom dimensions.");
            delete addSizes.front;
          }
          apply(next, feedback);
        };
        select(
          Object.entries(zoneIndex).map(([k, i]) => [k, w[i]]),
          zone,
          (v) => {
            zone = v;
            editing = null;
            notice = "";
            refresh(true);
          },
          w[6]
        );
        const zoneSizes = Object.keys(F2.catalog(zone)).map(Number);
        const seedSize = addSizes[zone] ?? current[current.length - 1]?.size ?? (zone === "front" ? 86 : 55);
        const max = Math.min(
          99,
          Math.max(
            current.length + 1,
            Math.floor(
              (zone === "front" ? base.stageMm : room.depth * 1e3) / Math.min(
                ...Object.values(F2.catalog(zone)).map(
                  (d) => zone === "front" ? d[0] : d[2]
                )
              )
            ) + 1
          )
        );
        const countOptions = [];
        let firstBlocked;
        for (let n = 0; n <= max; n++) {
          const candidate2 = F2.counts(base, zone, n, room, seedSize);
          const trial = n > current.length ? F2.fit(candidate2, room) : null;
          const disabled = trial?.status === "blocked";
          if (disabled && !firstBlocked) firstBlocked = { n, trial };
          countOptions.push([n, String(n), disabled, disabled ? message(trial, lang, zone) : ""]);
        }
        select(
          countOptions,
          current.length,
          (v) => commit(F2.counts(base, zone, Number(v), room, seedSize)),
          w[7]
        );
        const sizeLimits = /* @__PURE__ */ new Map();
        for (const [index, s] of current.entries()) {
          const row = node("div");
          row.className = "row";
          box.append(row);
          const change = (size) => ({
            ...base,
            screens: base.screens.map(
              (p) => p.id === s.id ? F2.standard(zone, size, s.id, s.x, s.y) : p
            )
          });
          const options = zoneSizes.map((size) => {
            const test = F2.fit(change(size), room);
            if (test.status === "blocked" && result.status !== "blocked") {
              const reason = message(test, lang, zone);
              if (!sizeLimits.has(reason)) sizeLimits.set(reason, []);
              sizeLimits.get(reason).push("#" + (index + 1) + " \xB7 " + size + "\u2033");
            }
            return [
              size,
              size + "\u2033",
              test.status === "blocked" && result.status !== "blocked",
              message(test, lang, zone)
            ];
          });
          options.push(["custom", s.size === null ? s.name : w[8]]);
          select(
            options,
            s.size ?? "custom",
            (v) => {
              if (v === "custom") {
                editing = s.id;
                notice = "";
                refresh(true);
              } else {
                delete addSizes[zone];
                commit(change(Number(v)));
              }
            },
            w[27] + " #" + (index + 1),
            row
          );
          if (s.size === null)
            button(
              w[29],
              () => {
                editing = s.id;
                refresh(true);
              },
              row
            );
          button(
            w[16],
            () => commit({ ...base, screens: base.screens.filter((p) => p.id !== s.id) }),
            row
          );
        }
        const nextSizes = zoneSizes.map((size) => {
          const trial = F2.fit(F2.counts(base, zone, current.length + 1, room, size), room);
          const disabled = trial.status === "blocked";
          const reason = disabled ? message(trial, lang, zone) : "";
          if (disabled) {
            if (!sizeLimits.has(reason)) sizeLimits.set(reason, []);
            sizeLimits.get(reason).push(w[30] + " " + size + "\u2033");
          }
          return [size, size + "\u2033", disabled, reason];
        });
        select(
          nextSizes,
          seedSize,
          (v) => {
            addSizes[zone] = Number(v);
            notice = "";
            refresh(true);
          },
          w[30]
        );
        button(w[28], () => {
          editing = "new";
          notice = "";
          refresh(true);
        });
        const output = node("output");
        output.setAttribute("role", notice ? "alert" : "status");
        output.setAttribute("aria-atomic", "true");
        if (notice && !editing) width3.parentElement.after(output);
        else box.append(output);
        output.dataset.state = notice ? noticeState : result.status;
        output.textContent = notice || message(result, lang, zone);
        if (!editing) {
          let showLimit = function(text) {
            const hint = node("small", text);
            hint.className = "limit";
            box.append(hint);
          };
          if (firstBlocked) {
            showLimit(
              (lang === "zh" ? "\u6309\u4E0B\u4E00\u53F0 " + seedSize + "\u2033 \u589E\u81F3 " + firstBlocked.n + " \u53F0\uFF1A" : "Increasing to " + firstBlocked.n + " with another " + seedSize + "\u2033: ") + message(firstBlocked.trial, lang, zone)
            );
          }
          if (sizeLimits.size) {
            const details = node("details");
            details.append(
              node("summary", lang === "zh" ? "\u54EA\u4E9B\u5C3A\u5BF8\u53D7\u9650\uFF1F" : "Which sizes are unavailable?")
            );
            for (const [reason, entries] of sizeLimits)
              details.append(node("p", entries.join(", ") + " \xB7 " + reason));
            box.append(details);
          }
        }
        if (zone === "front" && room.depth > 0 && !editing) {
          const zh = lang === "zh";
          const recommended = F2.viewingGuide(room.depth);
          const guide = recommended.map(([n, size]) => n + " \xD7 " + size + "\u2033").join(zh ? " \u6216 " : " or ");
          const distances = [
            ...new Set(current.map((s) => s.size).filter((size) => F2.viewingHeight[size]))
          ].map((size) => size + "\u2033 \u2264 " + (6 * F2.viewingHeight[size]).toFixed(2) + " m").join(" \xB7 ");
          box.append(
            node(
              "small",
              (zh ? "\u6309\u6559\u5BA4\u6DF1\u5EA6\u9009\u578B" : "Room-depth guide") + " (" + room.depth + " m) \xB7 " + guide + (distances ? " \xB7 " + (zh ? "\u6587\u5B57\u89C2\u770B\u8DDD\u79BB\uFF086H\uFF09" : "Text viewing distance (6H)") + " " + distances : "")
            )
          );
          if (current.length && current.every((s) => s.size !== null) && current.some(
            (s) => recommended.some(
              ([n, size]) => s.size === size && current.filter((p) => p.size === size).length > n
            )
          )) {
            box.append(
              node(
                "small",
                zh ? "\u667A\u6167\u63A8\u8350\uFF1A\u53EF\u6309\u4E0A\u65B9\u5EFA\u8BAE\u8C03\u6574\u5C3A\u5BF8\u6216\u51CF\u5C11\u53F0\u6570\u3002" : "Consider the recommended screen sizes and counts above."
              )
            );
          }
        }
        if (!editing) return;
        const old = current.find((s) => s.id === editing);
        const form = node("fieldset");
        form.append(node("legend", w[8]));
        box.insertBefore(form, output);
        const inputs = {};
        for (const [key3, i, defaultValue] of [
          ["name", 9, ""],
          ["widthMm", 10, ""],
          ["heightMm", 11, ""],
          ["depthMm", 12, zone === "front" ? 70 : ""],
          ["offsetMm", 13, zone === "front" ? null : 180]
        ]) {
          if (defaultValue === null) continue;
          const input = node("input");
          input.type = key3 === "name" ? "text" : "number";
          input.required = true;
          input.maxLength = 100;
          if (input.type === "number") {
            input.min = key3 === "offsetMm" ? "0" : "1";
            input.max = 1e5;
            input.step = "1";
          }
          input.value = old?.[key3] ?? defaultValue;
          inputs[key3] = field(w[i], input, form);
        }
        function candidate() {
          const screen2 = {
            id: old?.id || F2.nextId(base.screens),
            zone,
            size: null,
            customDimensions: true,
            name: inputs.name.value.trim(),
            widthMm: Number(inputs.widthMm.value),
            heightMm: Number(inputs.heightMm.value),
            depthMm: Number(inputs.depthMm?.value ?? old?.depthMm ?? 70),
            offsetMm: Number(inputs.offsetMm?.value ?? 0),
            x: old?.x ?? room.width / 2,
            y: old?.y ?? (zone === "front" ? 0.15 : room.depth / 2)
          };
          return {
            ...base,
            screens: old ? base.screens.map((s) => s.id === old.id ? screen2 : s) : [...base.screens, screen2]
          };
        }
        const applyButton = button(w[14], () => commit(candidate()), form);
        function preview() {
          const r = F2.fit(candidate(), room);
          applyButton.disabled = r.status === "blocked" && !(result.status === "blocked" && F2.valid(candidate()));
          output.dataset.state = r.status;
          output.textContent = message(r, lang, zone);
        }
        form.oninput = preview;
        preview();
        button(
          w[15],
          () => {
            editing = null;
            notice = "";
            refresh(true);
          },
          form
        );
      }
      refresh();
      return {
        refresh,
        report(msg) {
          notice = msg;
          noticeState = "blocked";
          refresh(true);
        }
      };
    }
    globalThis.DisplayEditor = { bind, message };
  })();

  // src/domain/display-layout.js
  var F = globalThis.DisplayFit;
  function lcsRoom(width3, depth2, height3, hub, doorSide = "right") {
    return { width: width3, depth: depth2, height: height3, stations: hub ? [hub] : [], doorSide };
  }
  function legacyDisplays(width3, panel, enabled, displays, size) {
    const screens = [];
    if (enabled && panel) {
      const screen2 = F.standard("front", 86, "ifp-1", panel.x, panel.y);
      const nominal = 86 * 0.0254 * 16 / Math.sqrt(337);
      if (Math.abs(panel.width - nominal) > 0.015) {
        Object.assign(screen2, {
          size: null,
          assetId: void 0,
          assetStamp: void 0,
          name: "IFP",
          widthMm: Math.round(panel.width * 1e3),
          heightMm: Math.round(panel.width * 9e3 / 16)
        });
      }
      screens.push(screen2);
    }
    for (const d of displays) {
      const zone = String(d.id).startsWith("L") ? "left" : "right";
      screens.push(F.standard(zone, Number(size), "display-" + d.id, d.x, d.y));
    }
    return { stageMm: Math.round(width3 * 1e3), screens };
  }
  function applyDisplayScene(data, layout, visibility = {}) {
    if (!layout || data.error) return data;
    const devices = data.devices.filter((d) => d.kind !== "ifp" && d.kind !== "display");
    for (const panel of F.resolvePlan(layout).screens) {
      const front = panel.zone === "front", kind = front ? "ifp" : "display";
      if (visibility[kind] === false) continue;
      devices.push({
        id: panel.id,
        kind,
        name: F.label(panel),
        size: panel.size,
        panel,
        color: front ? "#488cbe" : "#6e7cda",
        x: front ? panel.x : panel.zone === "left" ? 0 : data.room.width,
        depth: panel.y,
        planX: panel.x,
        planDepth: panel.y,
        height: front ? 1.65 : 2.1,
        direction: "rear",
        wallSide: panel.zone,
        mount: front ? "front-wall" : "side-wall"
      });
    }
    return { ...data, room: { ...data.room, stageWidth: layout.stageMm / 1e3 }, devices };
  }

  // src/i18n.js
  var i18n = {
    en: {
      title: "General Auditorium LCS Simulation",
      subtitle: "Interactive Camera & Audio Layout Generator",
      teacherCam: "TEACHER CAM (To Stage)",
      studentCam: "STUDENT CAM (To Audience)",
      cv210Cam: "CV210 ePTZ CAM",
      s210Mic: "S210 CEILING MIC",
      dist: "Distance",
      cov: "Coverage",
      warnDist: "WARNING: Exceeds 10m limit!",
      stage: "STAGE AREA",
      audience: "AUDIENCE AREA",
      tCamLbl: "Teacher Cam",
      sCamLbl: "Student Cam",
      cv210Lbl: "CV210",
      s210Lbl: "S210 Mic",
      spk: "Speaker",
      width: "Room Width (m)",
      length: "Room Depth (m)",
      dispSize: "Auxiliary Displays",
      theme: "Theme",
      hubRename: "Hub Name",
      dispRename: "Display Name",
      titleRename: "Project Title",
      cutoffMsg: "10m MAX LIMIT (CANNOT TRACK BEYOND)",
      bestRange: "Best Pickup (6m)",
      limitRange: "Limit Pickup (8m)",
      toggleVis: "Visibility Controls",
      preset: "Room Preset",
      presetCustom: "Custom",
      presetStandard: "Standard Classroom (8 \xD7 10)",
      presetLarge: "Group classroom (10 \xD7 20)",
      presetLecture: "Large classroom (12 \xD7 15)",
      presetUltra: "Ultra-large Hall (17 \xD7 37)",
      s210Count: "S210 Mics Qty",
      recalculate: "Recalculate",
      deviceStats: "Device BOM Summary",
      addS210: "Add S210",
      spkStats: "Wall Speaker",
      dispStats: "Auxiliary Displays",
      largeScreen: "Large Screen / IFP",
      rotate90: "Rotate 90\xB0",
      mixerStats: "Audio Mixer (A3006)",
      paramTitle: "Device Specifications",
      paramS210: "S210 Ceiling Mic",
      paramS210Best: "Best Pickup: Radius 6m (Dia 12m)",
      paramS210Limit: "Limit Pickup: Radius 8m (Dia 16m)",
      paramTcam: "Teacher Camera",
      paramTcamSpec: "Lens 8mm, HFOV 43\xB0, Max 10m",
      paramScam: "Student Camera",
      paramScamSpec: "Lens 2.8mm, HFOV 94\xB0, Max 10m",
      exportPng: "Export PNG",
      mixerWarn: "(A3006) Max support is 8 channels!",
      disclaimer: "* Disclaimer: This simulation is for reference only. Actual deployment and coverage may vary depending on on-site construction, acoustic treatment, physical obstacles, and ambient lighting conditions."
    },
    zh: {
      title: "\u901A\u7528\u62A5\u544A\u5385\u5F55\u64AD\u4EFF\u771F\u5E03\u5C40",
      subtitle: "\u4EA4\u4E92\u5F0F\u6444\u50CF\u673A\u4E0E\u97F3\u9891\u5E03\u5C40\u751F\u6210\u5668",
      teacherCam: "\u6559\u5E08\u6444\u50CF\u673A (\u671D\u5411\u8BB2\u53F0)",
      studentCam: "\u5B66\u751F\u6444\u50CF\u673A (\u671D\u5411\u89C2\u4F17)",
      cv210Cam: "CV210 ePTZ\u6444\u50CF\u673A",
      s210Mic: "S210 \u5FC3\u5F62\u6307\u5411\u540A\u9EA6",
      dist: "\u62CD\u6444\u8DDD\u79BB",
      cov: "\u8986\u76D6\u5BBD\u5EA6",
      warnDist: "\u8B66\u544A\uFF1A\u8D85\u8FC7\u6700\u5927\u652F\u6301\u8DDD\u79BB 10 \u7C73\uFF01",
      stage: "\u8BB2\u53F0\u533A\u57DF",
      audience: "\u89C2\u4F17\u5E2D\u533A\u57DF",
      tCamLbl: "\u6559\u5E08\u6444\u50CF\u673A",
      sCamLbl: "\u5B66\u751F\u6444\u50CF\u673A",
      cv210Lbl: "CV210",
      s210Lbl: "S210\u540A\u9EA6",
      spk: "\u97F3\u7BB1",
      width: "\u623F\u95F4\u5BBD\u5EA6 (\u7C73)",
      length: "\u623F\u95F4\u6DF1\u5EA6 (\u7C73)",
      dispSize: "\u8F85\u52A9\u5C4F\u5E55\u5C3A\u5BF8",
      theme: "\u754C\u9762\u4E3B\u9898",
      hubRename: "\u63A7\u5236\u4E2D\u5FC3\u540D\u79F0",
      dispRename: "\u8F85\u52A9\u5C4F\u540D\u79F0",
      titleRename: "\u9879\u76EE\u6807\u9898",
      cutoffMsg: "10\u7C73\u8DDF\u8E2A\u6781\u9650 (\u65E0\u6CD5\u8DDF\u8E2A\u6B64\u533A\u57DF\u5916)",
      bestRange: "\u6700\u4F73\u62FE\u97F3 (6m)",
      limitRange: "\u6781\u9650\u62FE\u97F3 (8m)",
      toggleVis: "\u8BBE\u5907\u663E\u793A\u63A7\u5236 (\u53EF\u9690\u85CF)",
      preset: "\u623F\u95F4\u9884\u8BBE",
      presetCustom: "\u81EA\u5B9A\u4E49",
      presetStandard: "\u6807\u51C6\u6559\u5BA4 (8 \xD7 10)",
      presetLarge: "\u96C6\u4F53\u6559\u5BA4 (10 \xD7 20)",
      presetLecture: "\u5927\u6559\u5BA4 (12 \xD7 15)",
      presetUltra: "\u8D85\u5927\u578B\u6559\u5BA4 (17 \xD7 37)",
      s210Count: "S210\u9EA6\u514B\u98CE\u6570\u91CF",
      recalculate: "\u91CD\u65B0\u8BA1\u7B97",
      deviceStats: "\u8BBE\u5907\u6E05\u5355\u7EDF\u8BA1",
      addS210: "\u6DFB\u52A0 S210",
      spkStats: "\u58C1\u6302\u97F3\u7BB1",
      dispStats: "\u8F85\u52A9\u663E\u793A\u5C4F",
      largeScreen: "\u5927\u5C4F / IFP",
      rotate90: "\u65CB\u8F6C 90\xB0",
      mixerStats: "\u97F3\u9891\u6DF7\u97F3\u5668 (A3006)",
      paramTitle: "\u8BBE\u5907\u53C2\u6570\u8BF4\u660E",
      paramS210: "S210\u540A\u9876\u9EA6\u514B\u98CE",
      paramS210Best: "\u6700\u4F73\u62FE\u97F3\uFF1A\u534A\u5F84 6m (\u76F4\u5F84 12m)",
      paramS210Limit: "\u6781\u9650\u62FE\u97F3\uFF1A\u534A\u5F84 8m (\u76F4\u5F84 16m)",
      paramTcam: "\u6559\u5E08\u6444\u50CF\u673A",
      paramTcamSpec: "\u955C\u5934 8mm, \u89C6\u89D2 43\xB0, \u6700\u5927\u8DDD\u79BB 10m",
      paramScam: "\u5B66\u751F\u6444\u50CF\u673A",
      paramScamSpec: "\u955C\u5934 2.8mm, \u89C6\u89D2 94\xB0, \u6700\u5927\u8DDD\u79BB 10m",
      exportPng: "\u5BFC\u51FA PNG",
      mixerWarn: "\uFF08A3006\uFF09\u6700\u9AD8\u53EA\u652F\u63018\u8DEF\uFF01",
      disclaimer: "* \u514D\u8D23\u58F0\u660E\uFF1A\u6B64\u4EFF\u771F\u5E03\u5C40\u56FE\u4EC5\u4F9B\u53C2\u8003\u3002\u5B9E\u9645\u8986\u76D6\u8303\u56F4\u548C\u90E8\u7F72\u60C5\u51B5\u53EF\u80FD\u56E0\u73B0\u573A\u65BD\u5DE5\u3001\u58F0\u5B66\u88C5\u4FEE\u73AF\u5883\u3001\u5B89\u88C5\u9AD8\u5EA6\u3001\u7269\u7406\u969C\u788D\u7269\u53CA\u73AF\u5883\u5149\u7167\u6761\u4EF6\u7B49\u56E0\u7D20\u800C\u6709\u6240\u4E0D\u540C\u3002"
    },
    es: {
      title: "Simulaci\xF3n de LCS para Auditorio",
      subtitle: "Generador interactivo de dise\xF1o de audio y c\xE1mara",
      teacherCam: "C\xC1MARA DEL PROFESOR (Hacia el escenario)",
      studentCam: "C\xC1MARA DEL ESTUDIANTE (Hacia el p\xFAblico)",
      cv210Cam: "C\xE1mara ePTZ CV210",
      s210Mic: "MICR\xD3FONO DE TECHO S210",
      dist: "Distancia",
      cov: "Cobertura",
      warnDist: "\xA1ADVERTENCIA: Excede el l\xEDmite de 10m!",
      stage: "\xC1REA DEL ESCENARIO",
      audience: "\xC1REA DEL P\xDABLICO",
      tCamLbl: "C\xE1mara del profesor",
      sCamLbl: "C\xE1mara del estudiante",
      cv210Lbl: "CV210",
      s210Lbl: "Micr\xF3fono S210",
      spk: "Altavoz",
      width: "Ancho de la sala (m)",
      length: "Profundidad de la sala (m)",
      dispSize: "Tama\xF1o de pantalla",
      theme: "Tema",
      hubRename: "Nombre del Hub",
      dispRename: "Nombre de Pantalla",
      titleRename: "T\xEDtulo del proyecto",
      cutoffMsg: "L\xCDMITE M\xC1XIMO DE 10M (NO SE PUEDE SEGUIR M\xC1S ALL\xC1)",
      bestRange: "Captura \xF3ptima (6m)",
      limitRange: "Captura l\xEDmite (8m)",
      toggleVis: "Controles de visibilidad",
      preset: "Preajuste de sala",
      presetCustom: "Personalizado",
      presetStandard: "Aula est\xE1ndar (8 \xD7 10)",
      presetLarge: "Aula para grupos (10 \xD7 20)",
      presetLecture: "Aula grande (12 \xD7 15)",
      presetUltra: "Sal\xF3n ultra grande (17 \xD7 37)",
      s210Count: "Cant. de micr\xF3fonos S210",
      deviceStats: "Resumen de BOM de dispositivos",
      addS210: "A\xF1adir S210",
      spkStats: "Altavoz de pared",
      dispStats: "Pantalla auxiliar",
      rotate90: "Rotar 90\xB0",
      mixerStats: "Mezclador de audio (A3006)",
      paramTitle: "Especificaciones de Dispositivos",
      paramS210: "Micr\xF3fono de Techo S210",
      paramS210Best: "Captura \xD3ptima: Radio 6m (Di\xE1m 12m)",
      paramS210Limit: "Captura L\xEDmite: Radio 8m (Di\xE1m 16m)",
      paramTcam: "C\xE1mara del Profesor",
      paramTcamSpec: "Lente 8mm, HFOV 43\xB0, M\xE1x 10m",
      paramScam: "C\xE1mara del Estudiante",
      paramScamSpec: "Lente 2.8mm, HFOV 94\xB0, M\xE1x 10m",
      exportPng: "Exportar PNG",
      mixerWarn: "\xA1(A3006) Admite un m\xE1ximo de 8 canales!",
      disclaimer: "* Descargo de responsabilidad: Esta simulaci\xF3n es solo para referencia. El despliegue y la cobertura reales pueden variar seg\xFAn la construcci\xF3n del sitio, el tratamiento ac\xFAstico, los obst\xE1culos f\xEDsicos y las condiciones de iluminaci\xF3n ambiental."
    },
    ja: {
      title: "\u8B1B\u5802\u7528LCS\u30EC\u30A4\u30A2\u30A6\u30C8\u30B7\u30DF\u30E5\u30EC\u30FC\u30B7\u30E7\u30F3",
      subtitle: "\u30A4\u30F3\u30BF\u30E9\u30AF\u30C6\u30A3\u30D6\u306A\u30AB\u30E1\u30E9\uFF06\u30AA\u30FC\u30C7\u30A3\u30AA\u914D\u7F6E\u30B8\u30A7\u30CD\u30EC\u30FC\u30BF\u30FC",
      teacherCam: "\u6559\u5E2B\u7528\u30AB\u30E1\u30E9 (\u30B9\u30C6\u30FC\u30B8\u65B9\u5411)",
      studentCam: "\u751F\u5F92\u7528\u30AB\u30E1\u30E9 (\u89B3\u5BA2\u65B9\u5411)",
      cv210Cam: "CV210 ePTZ \u30AB\u30E1\u30E9",
      s210Mic: "S210 \u5929\u4E95\u30DE\u30A4\u30AF",
      dist: "\u8DDD\u96E2",
      cov: "\u30AB\u30D0\u30FC\u7BC4\u56F2",
      warnDist: "\u8B66\u544A\uFF1A10m\u306E\u9650\u754C\u3092\u8D85\u3048\u3066\u3044\u307E\u3059\uFF01",
      stage: "\u30B9\u30C6\u30FC\u30B8\u30A8\u30EA\u30A2",
      audience: "\u89B3\u5BA2\u5E2D\u30A8\u30EA\u30A2",
      tCamLbl: "\u6559\u5E2B\u7528\u30AB\u30E1\u30E9",
      sCamLbl: "\u751F\u5F92\u7528\u30AB\u30E1\u30E9",
      cv210Lbl: "CV210",
      s210Lbl: "S210\u30DE\u30A4\u30AF",
      spk: "\u30B9\u30D4\u30FC\u30AB\u30FC",
      width: "\u90E8\u5C4B\u306E\u5E45 (m)",
      length: "\u90E8\u5C4B\u306E\u5965\u884C\u304D (m)",
      dispSize: "\u30C7\u30A3\u30B9\u30D7\u30EC\u30A4\u30B5\u30A4\u30BA",
      theme: "\u30C6\u30FC\u30DE",
      hubRename: "\u30CF\u30D6\u540D",
      dispRename: "\u30C7\u30A3\u30B9\u30D7\u30EC\u30A4\u540D",
      titleRename: "\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u540D",
      cutoffMsg: "10m\u5236\u9650 (\u3053\u308C\u4EE5\u4E0A\u306F\u8FFD\u5C3E\u4E0D\u53EF)",
      bestRange: "\u6700\u9069\u96C6\u97F3\u7BC4\u56F2 (6m)",
      limitRange: "\u9650\u754C\u96C6\u97F3\u7BC4\u56F2 (8m)",
      toggleVis: "\u8868\u793A\u30B3\u30F3\u30C8\u30ED\u30FC\u30EB",
      preset: "\u90E8\u5C4B\u306E\u30D7\u30EA\u30BB\u30C3\u30C8",
      presetCustom: "\u30AB\u30B9\u30BF\u30E0",
      presetStandard: "\u6A19\u6E96\u6559\u5BA4 (8 \xD7 10)",
      presetLarge: "\u96C6\u56E3\u6559\u5BA4 (10 \xD7 20)",
      presetLecture: "\u5927\u6559\u5BA4 (12 \xD7 15)",
      presetUltra: "\u8D85\u5927\u578B\u30DB\u30FC\u30EB (17 \xD7 37)",
      s210Count: "S210\u30DE\u30A4\u30AF\u6570\u91CF",
      deviceStats: "\u69CB\u6210\u30C7\u30D0\u30A4\u30B9\u4E00\u89A7",
      addS210: "S210\u3092\u8FFD\u52A0",
      spkStats: "\u58C1\u639B\u3051\u30B9\u30D4\u30FC\u30AB\u30FC",
      dispStats: "\u88DC\u52A9\u30C7\u30A3\u30B9\u30D7\u30EC\u30A4",
      rotate90: "90\xB0\u56DE\u8EE2",
      mixerStats: "\u30AA\u30FC\u30C7\u30A3\u30AA\u30DF\u30AD\u30B5\u30FC (A3006)",
      paramTitle: "\u4E3B\u8981\u30C7\u30D0\u30A4\u30B9\u4ED5\u69D8",
      paramS210: "S210\u5929\u4E95\u96C6\u97F3\u30DE\u30A4\u30AF",
      paramS210Best: "\u6700\u9069\u96C6\u97F3\uFF1A\u534A\u5F84 6m (\u76F4\u5F84 12m)",
      paramS210Limit: "\u9650\u754C\u96C6\u97F3\uFF1A\u534A\u5F84 8m (\u76F4\u5F84 16m)",
      paramTcam: "\u6559\u5E2B\u8FFD\u5C3E\u7528\u30AB\u30E1\u30E9",
      paramTcamSpec: "\u30EC\u30F3\u30BA 8mm, HFOV 43\xB0, \u6700\u592710m",
      paramScam: "\u751F\u5F92\u4FEF\u77B0\u7528\u30AB\u30E1\u30E9",
      paramScamSpec: "\u30EC\u30F3\u30BA 2.8mm, HFOV 94\xB0, \u6700\u592710m",
      exportPng: "PNG\u30A8\u30AF\u30B9\u30DD\u30FC\u30C8",
      mixerWarn: "(A3006) \u6700\u59278\u30C1\u30E3\u30F3\u30CD\u30EB\u306E\u307F\u5BFE\u5FDC\uFF01",
      disclaimer: "* \u514D\u8CAC\u4E8B\u9805\uFF1A\u3053\u306E\u30B7\u30DF\u30E5\u30EC\u30FC\u30B7\u30E7\u30F3\u306F\u53C2\u8003\u7528\u3067\u3059\u3002\u5B9F\u969B\u306E\u914D\u7F6E\u3068\u30AB\u30D0\u30FC\u7BC4\u56F2\u306F\u3001\u73FE\u5730\u306E\u65BD\u5DE5\u3001\u97F3\u97FF\u8A2D\u8A08\u3001\u969C\u5BB3\u7269\u3001\u74B0\u5883\u306E\u7167\u5EA6\u6761\u4EF6\u306A\u3069\u306B\u3088\u3063\u3066\u7570\u306A\u308B\u5834\u5408\u304C\u3042\u308A\u307E\u3059\u3002"
    },
    ko: {
      title: "\uAC15\uB2F9 LCS \uB808\uC774\uC544\uC6C3 \uC2DC\uBBAC\uB808\uC774\uC158",
      subtitle: "\uB300\uD654\uD615 \uCE74\uBA54\uB77C \uBC0F \uC624\uB514\uC624 \uB808\uC774\uC544\uC6C3 \uC0DD\uC131\uAE30",
      teacherCam: "\uAD50\uC0AC\uC6A9 \uCE74\uBA54\uB77C (\uAC15\uB2E8 \uBC29\uD5A5)",
      studentCam: "\uD559\uC0DD\uC6A9 \uCE74\uBA54\uB77C (\uAC1D\uC11D \uBC29\uD5A5)",
      cv210Cam: "CV210 ePTZ \uCE74\uBA54\uB77C",
      s210Mic: "S210 \uCC9C\uC7A5\uD615 \uB9C8\uC774\uD06C",
      dist: "\uAC70\uB9AC",
      cov: "\uCEE4\uBC84\uB9AC\uC9C0",
      warnDist: "\uACBD\uACE0: 10m \uD55C\uACC4\uB97C \uCD08\uACFC\uD588\uC2B5\uB2C8\uB2E4!",
      stage: "\uAC15\uB2E8 \uAD6C\uC5ED",
      audience: "\uAC1D\uC11D \uAD6C\uC5ED",
      tCamLbl: "\uAD50\uC0AC\uC6A9 \uCE74\uBA54\uB77C",
      sCamLbl: "\uD559\uC0DD\uC6A9 \uCE74\uBA54\uB77C",
      cv210Lbl: "CV210",
      s210Lbl: "S210 \uB9C8\uC774\uD06C",
      spk: "\uC2A4\uD53C\uCEE4",
      width: "\uBC29 \uB108\uBE44 (m)",
      length: "\uBC29 \uAE4A\uC774 (m)",
      dispSize: "\uB514\uC2A4\uD50C\uB808\uC774 \uD06C\uAE30",
      theme: "\uD14C\uB9C8",
      hubRename: "\uD5C8\uBE0C \uC774\uB984",
      dispRename: "\uB514\uC2A4\uD50C\uB808\uC774 \uC774\uB984",
      titleRename: "\uD504\uB85C\uC81D\uD2B8 \uC774\uB984",
      cutoffMsg: "10m \uD55C\uACC4 (\uC774\uD6C4 \uC601\uC5ED\uC740 \uCD94\uC801 \uBD88\uAC00)",
      bestRange: "\uCD5C\uC801 \uC9D1\uC74C \uBC94\uC704 (6m)",
      limitRange: "\uD55C\uACC4 \uC9D1\uC74C \uBC94\uC704 (8m)",
      toggleVis: "\uD45C\uC2DC \uC81C\uC5B4",
      preset: "\uBC29 \uD504\uB9AC\uC14B",
      presetCustom: "\uC0AC\uC6A9\uC790 \uC815\uC758",
      presetStandard: "\uD45C\uC900 \uAD50\uC2E4 (8 \xD7 10)",
      presetLarge: "\uB2E8\uCCB4 \uAD50\uC2E4 (10 \xD7 20)",
      presetLecture: "\uB300\uD615 \uAD50\uC2E4 (12 \xD7 15)",
      presetUltra: "\uCD08\uB300\uD615 \uAC15\uB2F9 (17 \xD7 37)",
      s210Count: "S210 \uB9C8\uC774\uD06C \uC218\uB7C9",
      deviceStats: "\uC7A5\uBE44 BOM \uC694\uC57D",
      addS210: "S210 \uCD94\uAC00",
      spkStats: "\uBCBD\uAC78\uC774 \uC2A4\uD53C\uCEE4",
      dispStats: "\uBCF4\uC870 \uB514\uC2A4\uD50C\uB808\uC774",
      rotate90: "90\xB0 \uD68C\uC804",
      mixerStats: "\uC624\uB514\uC624 \uBBF9\uC11C (A3006)",
      paramTitle: "\uB514\uBC14\uC774\uC2A4 \uC138\uBD80 \uC0AC\uC591",
      paramS210: "S210 \uCC9C\uC7A5\uD615 \uB9C8\uC774\uD06C",
      paramS210Best: "\uCD5C\uC801 \uC218\uC74C: \uBC18\uACBD 6m (\uC9C1\uACBD 12m)",
      paramS210Limit: "\uD55C\uACC4 \uC218\uC74C: \uBC18\uACBD 8m (\uC9C1\uACBD 16m)",
      paramTcam: "\uAD50\uC0AC \uCD94\uC801\uC6A9 \uCE74\uBA54\uB77C",
      paramTcamSpec: "\uB80C\uC988 8mm, HFOV 43\xB0, \uCD5C\uB300 10m",
      paramScam: "\uD559\uC0DD \uBD80\uAC10\uC6A9 \uCE74\uBA54\uB77C",
      paramScamSpec: "\uB80C\uC988 2.8mm, HFOV 94\xB0, \uCD5C\uB300 10m",
      exportPng: "PNG \uB0B4\uBCF4\uB0B4\uAE30",
      mixerWarn: "(A3006) \uCD5C\uB300 8\uCC44\uB110\uB9CC \uC9C0\uC6D0!",
      disclaimer: "* \uBA74\uCC45 \uC870\uD56D: \uBCF8 \uC2DC\uBBAC\uB808\uC774\uC158\uC740 \uCC38\uACE0\uC6A9\uC785\uB2C8\uB2E4. \uC2E4\uC81C \uBC30\uCE58 \uBC0F \uCEE4\uBC84\uB9AC\uC9C0\uB294 \uD604\uC7A5 \uC2DC\uACF5 \uC0C1\uD0DC, \uC74C\uD5A5 \uCC98\uB9AC, \uBB3C\uB9AC\uC801 \uC7A5\uC560\uBB3C \uBC0F \uC8FC\uBCC0 \uC870\uBA85 \uC870\uAC74\uC5D0 \uB530\uB77C \uB2EC\uB77C\uC9C8 \uC218 \uC788\uC2B5\uB2C8\uB2E4."
    },
    it: {
      title: "Simulazione LCS per Aula Magna",
      subtitle: "Generatore interattivo di layout telecamera e audio",
      teacherCam: "TELECAMERA DOCENTE (Verso il palco)",
      studentCam: "TELECAMERA STUDENTI (Verso la platea)",
      cv210Cam: "Telecamera ePTZ CV210",
      s210Mic: "MICROFONO A SOFFITTO S210",
      dist: "Distanza",
      cov: "Copertura",
      warnDist: "ATTENZIONE: Supera il limite di 10m!",
      stage: "AREA PALCO",
      audience: "AREA PLATEA",
      tCamLbl: "Telecamera docente",
      sCamLbl: "Telecamera studenti",
      cv210Lbl: "CV210",
      s210Lbl: "Microfono S210",
      spk: "Altoparlante",
      width: "Larghezza stanza (m)",
      length: "Profondit\xE0 stanza (m)",
      dispSize: "Dimensione display",
      theme: "Tema",
      hubRename: "Nome Hub",
      dispRename: "Nome Display",
      titleRename: "Titolo del progetto",
      cutoffMsg: "LIMITE MASSIMO 10M (IMPOSSIBILE TRACCIARE OLTRE)",
      bestRange: "Ripresa ottimale (6m)",
      limitRange: "Ripresa limite (8m)",
      toggleVis: "Controlli di visibilit\xE0",
      preset: "Preset stanza",
      presetCustom: "Personalizzato",
      presetStandard: "Aula standard (8 \xD7 10)",
      presetLarge: "Aula per gruppi (10 \xD7 20)",
      presetLecture: "Aula grande (12 \xD7 15)",
      presetUltra: "Aula ultra grande (17 \xD7 37)",
      s210Count: "Q.t\xE0 microfoni S210",
      deviceStats: "Riepilogo BOM dispositivi",
      addS210: "Aggiungi S210",
      spkStats: "Altoparlante a parete",
      dispStats: "Display ausiliario",
      rotate90: "Ruota 90\xB0",
      mixerStats: "Mixer audio (A3006)",
      paramTitle: "Specifiche dei Dispositivi",
      paramS210: "Microfono a Soffitto S210",
      paramS210Best: "Ripresa Ottimale: Raggio 6m (Diam 12m)",
      paramS210Limit: "Ripresa Limite: Raggio 8m (Diam 16m)",
      paramTcam: "Telecamera Docente",
      paramTcamSpec: "Lente 8mm, HFOV 43\xB0, Max 10m",
      paramScam: "Telecamera Studenti",
      paramScamSpec: "Lente 2.8mm, HFOV 94\xB0, Max 10m",
      exportPng: "Esporta PNG",
      mixerWarn: "(A3006) Supporta un massimo di 8 canali!",
      disclaimer: "* Dichiarazione di limitazione di responsabilit\xE0: Questa simulazione \xE8 solo di riferimento. La disposizione e la copertura effettive possono variare a seconda della costruzione del sito, del trattamento acustico, degli ostacoli fisici e delle condizioni di illuminazione ambientale."
    },
    hu: {
      title: "\xC1ltal\xE1nos el\u0151ad\xF3termi LCS szimul\xE1ci\xF3",
      subtitle: "Interakt\xEDv kamera \xE9s audio elrendez\xE9s tervez\u0151",
      teacherCam: "TAN\xC1RI KAMERA (Sz\xEDnpad fel\xE9)",
      studentCam: "DI\xC1K KAMERA (K\xF6z\xF6ns\xE9g fel\xE9)",
      cv210Cam: "CV210 ePTZ kamera",
      s210Mic: "S210 MENNYEZETI MIKROFON",
      dist: "T\xE1vols\xE1g",
      cov: "Lefedetts\xE9g",
      warnDist: "FIGYELMEZTET\xC9S: Meghaladja a 10m-es korl\xE1tot!",
      stage: "SZ\xCDNPAD TER\xDCLET",
      audience: "N\xC9Z\u0150T\xC9R",
      tCamLbl: "Tan\xE1ri kamera",
      sCamLbl: "Di\xE1k kamera",
      cv210Lbl: "CV210",
      s210Lbl: "S210 mikrofon",
      spk: "Hangsz\xF3r\xF3",
      width: "Terem sz\xE9less\xE9ge (m)",
      length: "Terem m\xE9lys\xE9ge (m)",
      dispSize: "Kijelz\u0151 m\xE9ret",
      theme: "T\xE9ma",
      hubRename: "K\xF6zpont neve",
      dispRename: "Kijelz\u0151 neve",
      titleRename: "Projekt c\xEDme",
      cutoffMsg: "10M MAX HAT\xC1R (EZEN T\xDAL NEM K\xD6VETHET\u0150)",
      bestRange: "Legjobb v\xE9tel (6m)",
      limitRange: "Hat\xE1r v\xE9tel (8m)",
      toggleVis: "L\xE1that\xF3s\xE1g vez\xE9rl\xE9se",
      preset: "Terem sablon",
      presetCustom: "Egyedi",
      presetStandard: "Standard oszt\xE1lyterem (8 \xD7 10)",
      presetLarge: "Csoportos tanterem (10 \xD7 20)",
      presetLecture: "Nagy tanterem (12 \xD7 15)",
      presetUltra: "Ultra-nagy terem (17 \xD7 37)",
      s210Count: "S210 mikrofonok sz\xE1ma",
      deviceStats: "Eszk\xF6z BOM \xF6sszes\xEDt\u0151",
      addS210: "S210 hozz\xE1ad\xE1sa",
      spkStats: "Fali hangsz\xF3r\xF3",
      dispStats: "Kieg\xE9sz\xEDt\u0151 kijelz\u0151",
      rotate90: "90\xB0-os forgat\xE1s",
      mixerStats: "Audio kever\u0151 (A3006)",
      paramTitle: "Eszk\xF6z\xF6k Technikai Param\xE9terei",
      paramS210: "S210 Mennyezeti Mikrofon",
      paramS210Best: "Legjobb v\xE9tel: Sug\xE1r 6m (\xC1tm 12m)",
      paramS210Limit: "Hat\xE1r v\xE9tel: Sug\xE1r 8m (\xC1tm 16m)",
      paramTcam: "Tan\xE1ri Kamera",
      paramTcamSpec: "Lencse 8mm, HFOV 43\xB0, Max 10m",
      paramScam: "Di\xE1k Kamera",
      paramScamSpec: "Lencse 2.8mm, HFOV 94\xB0, Max 10m",
      exportPng: "PNG Export\xE1l\xE1sa",
      mixerWarn: "(A3006) Legfeljebb 8 csatorn\xE1t t\xE1mogat!",
      disclaimer: "* Felel\u0151ss\xE9gkiz\xE1r\xE1s: Ez a szimul\xE1ci\xF3 csak t\xE1j\xE9koztat\xF3 jelleg\u0171. A t\xE9nyleges elrendez\xE9s \xE9s lefedetts\xE9g v\xE1ltozhat a helysz\xEDni \xE9p\xEDt\xE9si adotts\xE1gok, akusztikai kezel\xE9s, fizikai akad\xE1lyok \xE9s k\xF6rnyezeti f\xE9nyviszonyok f\xFCggv\xE9ny\xE9ben."
    },
    ar: {
      title: "\u0645\u062D\u0627\u0643\u0627\u0629 \u0646\u0638\u0627\u0645 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A \u0644\u0644\u0642\u0627\u0639\u0627\u062A \u0627\u0644\u0639\u0627\u0645\u0629",
      subtitle: "\u0645\u0648\u0644\u062F \u062A\u0641\u0627\u0639\u0644\u064A \u0644\u0645\u062E\u0637\u0637 \u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627\u062A \u0648\u0627\u0644\u0635\u0648\u062A\u064A\u0627\u062A",
      teacherCam: "\u0643\u0627\u0645\u064A\u0631\u0627 \u0627\u0644\u0645\u0639\u0644\u0645 (\u0646\u062D\u0648 \u0627\u0644\u0645\u0646\u0635\u0629)",
      studentCam: "\u0643\u0627\u0645\u064A\u0631\u0627 \u0627\u0644\u0637\u0644\u0627\u0628 (\u0646\u062D\u0648 \u0627\u0644\u062C\u0645\u0647\u0648\u0631)",
      cv210Cam: "\u0643\u0627\u0645\u064A\u0631\u0627 CV210 ePTZ",
      s210Mic: "\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u0633\u0642\u0641\u064A S210",
      dist: "\u0627\u0644\u0645\u0633\u0627\u0641\u0629",
      cov: "\u0627\u0644\u062A\u063A\u0637\u064A\u0629",
      warnDist: "\u062A\u062D\u0630\u064A\u0631: \u062A\u062C\u0627\u0648\u0632 \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 10 \u0623\u0645\u062A\u0627\u0631!",
      stage: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0645\u0646\u0635\u0629",
      audience: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062C\u0645\u0647\u0648\u0631",
      tCamLbl: "\u0643\u0627\u0645\u064A\u0631\u0627 \u0627\u0644\u0645\u0639\u0644\u0645",
      sCamLbl: "\u0643\u0627\u0645\u064A\u0631\u0627 \u0627\u0644\u0637\u0644\u0627\u0628",
      cv210Lbl: "CV210",
      s210Lbl: "\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 S210",
      spk: "\u0645\u0643\u0628\u0631 \u0635\u0648\u062A",
      width: "\u0639\u0631\u0636 \u0627\u0644\u063A\u0631\u0641\u0629 (\u0645\u062A\u0631)",
      length: "\u0639\u0645\u0642 \u0627\u0644\u063A\u0631\u0641\u0629 (\u0645\u062A\u0631)",
      dispSize: "\u062D\u062C\u0645 \u0627\u0644\u0634\u0627\u0634\u0629",
      theme: "\u0627\u0644\u0645\u0638\u0647\u0631",
      hubRename: "\u0627\u0633\u0645 \u0627\u0644\u0645\u0648\u0632\u0639",
      dispRename: "\u0627\u0633\u0645 \u0627\u0644\u0634\u0627\u0634\u0629",
      titleRename: "\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0645\u0634\u0631\u0648\u0639",
      cutoffMsg: "\u0623\u0642\u0635\u0649 \u062D\u062F 10 \u0623\u0645\u062A\u0627\u0631 (\u0644\u0627 \u064A\u0645\u0643\u0646 \u0627\u0644\u062A\u062A\u0628\u0639 \u0623\u0628\u0639\u062F \u0645\u0646 \u0630\u0644\u0643)",
      bestRange: "\u0627\u0644\u062A\u0642\u0627\u0637 \u0645\u0645\u062A\u0627\u0632 (6\u0645)",
      limitRange: "\u0627\u0644\u062A\u0642\u0627\u0637 \u0623\u0642\u0635\u0649 (8\u0645)",
      toggleVis: "\u0639\u0646\u0627\u0635\u0631 \u0627\u0644\u062A\u062D\u0643\u0645 \u0641\u064A \u0627\u0644\u0631\u0624\u064A\u0629",
      preset: "\u0642\u0648\u0627\u0644\u0628 \u0627\u0644\u063A\u0631\u0641",
      presetCustom: "\u0645\u062E\u0635\u0635",
      presetStandard: "\u0641\u0635\u0644 \u062F\u0631\u0627\u0633\u064A \u0642\u064A\u0627\u0633\u064A (8 \xD7 10)",
      presetLarge: "\u0642\u0627\u0639\u0629 \u062A\u062F\u0631\u064A\u0633 \u062C\u0645\u0627\u0639\u064A (10 \xD7 20)",
      presetLecture: "\u0642\u0627\u0639\u0629 \u062F\u0631\u0627\u0633\u064A\u0629 \u0643\u0628\u064A\u0631\u0629 (12 \xD7 15)",
      presetUltra: "\u0642\u0627\u0639\u0629 \u0636\u062E\u0645\u0629 (17 \xD7 37)",
      s210Count: "\u0643\u0645\u064A\u0629 \u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646\u0627\u062A S210",
      deviceStats: "\u0645\u0644\u062E\u0635 \u0641\u0627\u062A\u0648\u0631\u0629 \u0627\u0644\u0623\u062C\u0647\u0632\u0629",
      addS210: "\u0625\u0636\u0627\u0641\u0629 S210",
      spkStats: "\u0645\u0643\u0628\u0631 \u0635\u0648\u062A \u062C\u062F\u0627\u0631\u064A",
      dispStats: "\u0634\u0627\u0634\u0629 \u0625\u0636\u0627\u0641\u064A\u0629",
      rotate90: "\u062A\u062F\u0648\u064A\u0631 90 \u062F\u0631\u062C\u0629",
      mixerStats: "\u062E\u0644\u0627\u0637 \u0635\u0648\u062A\u064A (A3006)",
      paramTitle: "\u0645\u0648\u0627\u0635\u0641\u0627\u062A \u0627\u0644\u0623\u062C\u0647\u0632\u0629",
      paramS210: "\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u0633\u0642\u0641\u064A S210",
      paramS210Best: "\u0627\u0644\u062A\u0642\u0627\u0637 \u0645\u0645\u062A\u0627\u0632: \u0646\u0635\u0641 \u0627\u0644\u0642\u0637\u0631 6\u0645 (\u0627\u0644\u0642\u0637\u0631 12\u0645)",
      paramS210Limit: "\u0627\u0644\u062A\u0642\u0627\u0637 \u0623\u0642\u0635\u0649: \u0646\u0635\u0641 \u0627\u0644\u0642\u0637\u0631 8\u0645 (\u0627\u0644\u0642\u0637\u0631 16\u0645)",
      paramTcam: "\u0643\u0627\u0645\u064A\u0631\u0627 \u0627\u0644\u0645\u0639\u0644\u0645",
      paramTcamSpec: "\u0639\u062F\u0633\u0629 8\u0645\u0645\u060C \u0632\u0627\u0648\u064A\u0629 43\xB0\u060C \u0623\u0642\u0635\u0649 10\u0645",
      paramScam: "\u0643\u0627\u0645\u064A\u0631\u0627 \u0627\u0644\u0637\u0644\u0627\u0628",
      paramScamSpec: "\u0639\u062F\u0633\u0629 2.8\u0645\u0645\u060C \u0632\u0627\u0648\u064A\u0629 94\xB0\u060C \u0623\u0642\u0635\u0649 10\u0645",
      exportPng: "\u062A\u0635\u062F\u064A\u0631 PNG",
      disclaimer: "* \u0625\u062E\u0644\u0627\u0621 \u0645\u0633\u0624\u0648\u0644\u064A\u0629: \u0647\u0630\u0647 \u0627\u0644\u0645\u062D\u0627\u0643\u0627\u0629 \u0645\u0631\u062C\u0639\u064A\u0629 \u0641\u0642\u0637. \u0642\u062F \u062A\u062E\u062A\u0644\u0641 \u0627\u0644\u062A\u063A\u0637\u064A\u0629 \u0648\u0627\u0644\u062A\u0631\u0643\u064A\u0628 \u0627\u0644\u0641\u0639\u0644\u064A\u0627\u0646 \u062D\u0633\u0628 \u0638\u0631\u0648\u0641 \u0627\u0644\u0628\u0646\u0627\u0621 \u0641\u064A \u0627\u0644\u0645\u0648\u0642\u0639\u060C \u0648\u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0627\u0644\u0635\u0648\u062A\u064A\u0629\u060C \u0648\u0627\u0644\u0639\u0648\u0627\u0626\u0642 \u0627\u0644\u0645\u0627\u062F\u064A\u0629\u060C \u0648\u0627\u0644\u0625\u0636\u0627\u0621\u0629 \u0627\u0644\u0645\u062D\u064A\u0637\u0629."
    }
  };
  Object.assign(i18n.en, {
    language: "Language",
    themeDark: "Dark",
    themeLight: "Light",
    themeHighContrast: "Extreme HC",
    maximumShort: "Max",
    distanceLimitWarn: "WARNING: Exceeds the {distance}m distance limit!",
    standard: "standard",
    projectOnly: "Project only",
    cameraPackage: "Camera Package",
    cv870Package: "CV870 Pro \xB7 Teacher + Student",
    cv210Package: "CV210 \xB7 Teacher + Student",
    cv210PackageNote: "Budget pair: Teacher HFOV 40\xB0 (typical 5\u201312m), Student HFOV 120\xB0 (typical 1\u201310m). It cannot be mixed with CV870 Pro in a standard complete set.",
    paramCv210Teacher: "HFOV 40\xB0, 4\xD7 digital zoom, typical coverage 5\u201312m; confirm missing ePTZ ranges by datasheet",
    paramCv210Student: "HFOV 120\xB0, 4\xD7 digital zoom, typical coverage 1\u201310m; confirm missing ePTZ ranges by datasheet",
    invalidDimensions: "Enter finite room dimensions greater than 0m before recalculating.",
    stageCoverageWarn: "Teacher full-view coverage is narrower than the drawn stage. Reconfirm camera position, lens coverage and the teacher movement area.",
    typicalRangeWarn: "Outside the camera's typical deployment distance; confirm by datasheet and on site.",
    longDistancePlan: "Long-distance camera plan",
    longTitle: "Long-Distance Camera Alternative (Project Only)",
    longIntro: "Room depth above 12m: replace CV870 Pro independently for teacher and student roles.",
    longTeacher: "Teacher role",
    longStudent: "Student role",
    longStudentQty: "Student camera quantity",
    longRecommend: "Recommendation based on maximum room depth",
    longFraming: "Wide-to-tele frame height",
    longCanvasNote: "The canvas cone shows the telephoto/minimum-HFOV precision framing range.",
    longNote: "PVC-G5xxP are project-only options. Final selection depends on actual camera-to-target distance, mounting point and on-site zoom commissioning.",
    longSourceNote: "A selection replaces the corresponding CV870 Pro BOM line; 2\u20133 student cameras are available only for a selected PVC project camera.",
    longProjectWarning: "Project-only: reconfirm supply, price, lead time, firmware, Logo/OEM, warranty and support owner before quotation.",
    longCollapse: "Collapse \xD7",
    longShowWide: "Show maximum-HFOV (wide-end) coverage on canvas: translucent dashed cones",
    longApply: "Apply recommendation",
    longReasonNear: "12\u201320m: G520P is the balanced option; G512P is for full-body/wide shots, not tight close-ups.",
    longReasonMid: "20\u201330m: G520P balances teacher cost and medium framing; G530P is preferred for distant student detail.",
    longReasonFar: "Above 30m: G530P 30x optical zoom is preferred for distant teacher close-ups and rear-student detail.",
    cameraPoEExpansion: "External PoE switch / camera power expansion (over LCS810 3-PoE limit)",
    cameraPoEReview: "Confirm source-channel assignment, network bandwidth, PoE budget and camera-control compatibility before quotation.",
    pvcCameraSpec: "optical zoom, HFOV {wide}\xB0 (wide)\u2013{tele}\xB0 (tele); commission final zoom on site",
    ps610Speaker: "PS610 passive wall speaker",
    ps610AmpReview: "PS610 is passive. Confirm amplifier power, final impedance, per-channel load and zone routing; do not assume the LCS810 2\xD740W amplifier can drive the full distributed layout.",
    delayReview: "Room depth exceeds 18m with front/rear speaker zones: review precedence delay and independent DSP/amplifier outputs. Do not add a processor until the topology is confirmed.",
    s210CoverageUnmet: "S210 coverage target is not met. Reposition microphones or request an engineered audio design.",
    s210OverCapacity: "More than 10 S210 microphones exceeds the supported layout limit: up to 8 A3006 channels plus 2 direct to the LCS810.",
    lcsLifecycleReview: "LCS810 is the simulation baseline. Reconfirm current host availability, board generation, interfaces and lifecycle before quotation."
  });
  Object.assign(i18n.zh, {
    language: "\u8BED\u8A00",
    themeDark: "\u6DF1\u8272",
    themeLight: "\u6D45\u8272",
    themeHighContrast: "\u6781\u9AD8\u5BF9\u6BD4\u5EA6",
    maximumShort: "\u6700\u5927",
    distanceLimitWarn: "\u8B66\u544A\uFF1A\u8D85\u8FC7 {distance} \u7C73\u8DDD\u79BB\u9650\u5236\uFF01",
    standard: "\u6807\u51C6",
    projectOnly: "\u9879\u76EE\u578B",
    cameraPackage: "\u6444\u50CF\u673A\u5957\u88C5",
    cv870Package: "CV870 Pro \xB7 Teacher + Student",
    cv210Package: "CV210 \xB7 Teacher + Student",
    cv210PackageNote: "\u964D\u672C\u5957\u88C5\uFF1A\u6559\u5E08\u673A HFOV 40\xB0\uFF08\u5178\u578B 5\u201312m\uFF09\uFF0C\u5B66\u751F\u673A HFOV 120\xB0\uFF08\u5178\u578B 1\u201310m\uFF09\uFF1B\u6807\u51C6\u5B8C\u6574\u5957\u88C5\u4E0D\u5F97\u4E0E CV870 Pro \u6DF7\u7528\u3002",
    paramCv210Teacher: "HFOV 40\xB0\u30014\xD7\u6570\u5B57\u53D8\u7126\u3001\u5178\u578B\u8986\u76D6 5\u201312m\uFF1B\u7F3A\u5931\u7684 ePTZ \u8303\u56F4\u9700\u6309\u89C4\u683C\u4E66\u786E\u8BA4",
    paramCv210Student: "HFOV 120\xB0\u30014\xD7\u6570\u5B57\u53D8\u7126\u3001\u5178\u578B\u8986\u76D6 1\u201310m\uFF1B\u7F3A\u5931\u7684 ePTZ \u8303\u56F4\u9700\u6309\u89C4\u683C\u4E66\u786E\u8BA4",
    invalidDimensions: "\u91CD\u65B0\u8BA1\u7B97\u524D\u8BF7\u8F93\u5165\u5927\u4E8E 0 \u7C73\u7684\u6709\u6548\u623F\u95F4\u5C3A\u5BF8\u3002",
    stageCoverageWarn: "\u6559\u5E08\u673A\u56FA\u5B9A\u5168\u666F\u8986\u76D6\u7A84\u4E8E\u56FE\u793A\u821E\u53F0\uFF0C\u8BF7\u590D\u6838\u6444\u50CF\u673A\u4F4D\u7F6E\u3001\u955C\u5934\u8986\u76D6\u548C\u6559\u5E08\u6D3B\u52A8\u8303\u56F4\u3002",
    typicalRangeWarn: "\u8D85\u51FA\u8BE5\u6444\u50CF\u673A\u7684\u5178\u578B\u90E8\u7F72\u8DDD\u79BB\uFF0C\u8BF7\u6309\u89C4\u683C\u4E66\u548C\u73B0\u573A\u6761\u4EF6\u590D\u6838\u3002",
    longDistancePlan: "\u8FDC\u8DDD\u6444\u50CF\u673A\u65B9\u6848",
    longTitle: "\u8FDC\u8DDD\u79BB\u6444\u50CF\u673A\u66FF\u4EE3\u65B9\u6848\uFF08\u9879\u76EE\u578B\uFF09",
    longIntro: "\u623F\u95F4\u6DF1\u5EA6\u8D85\u8FC7 12m\uFF1A\u53EF\u6309\u6559\u5E08/\u5B66\u751F\u673A\u4F4D\u72EC\u7ACB\u66FF\u6362 CV870 Pro\u3002",
    longTeacher: "\u6559\u5E08\u673A\u4F4D",
    longStudent: "\u5B66\u751F\u673A\u4F4D",
    longStudentQty: "\u5B66\u751F\u673A\u4F4D\u6570\u91CF",
    longRecommend: "\u6309\u623F\u95F4\u6700\u5927\u6DF1\u5EA6\u4F30\u7B97\u7684\u5EFA\u8BAE",
    longFraming: "\u5E7F\u89D2\u81F3\u957F\u7126\u7684\u753B\u9762\u9AD8\u5EA6",
    longCanvasNote: "\u753B\u5E03\u8986\u76D6\u9525\u89D2\u56FA\u5B9A\u663E\u793A\u957F\u7126\u7AEF\uFF08\u6700\u5C0F HFOV\uFF09\u7684\u7CBE\u786E\u53D6\u666F\u8303\u56F4\u3002",
    longNote: "PVC-G5xxP \u4E3A\u9879\u76EE\u578B\u673A\u4F4D\uFF1B\u6700\u7EC8\u4EE5\u6444\u50CF\u673A\u5230\u76EE\u6807\u7684\u5B9E\u9645\u8DDD\u79BB\u3001\u5B89\u88C5\u4F4D\u7F6E\u548C\u73B0\u573A\u53D8\u7126\u6807\u5B9A\u4E3A\u51C6\u3002",
    longSourceNote: "\u9009\u4E2D\u540E\u5C06\u66FF\u6362\u5BF9\u5E94 CV870 Pro BOM\uFF1B\u4EC5\u5F53\u5B66\u751F\u673A\u9009\u62E9 PVC \u9879\u76EE\u6444\u50CF\u673A\u65F6\u624D\u5141\u8BB8\u914D\u7F6E 2\u20133 \u53F0\u3002",
    longProjectWarning: "\u9879\u76EE\u578B\u4EA7\u54C1\uFF1A\u62A5\u4EF7\u524D\u786E\u8BA4\u4F9B\u8D27\u3001\u4EF7\u683C\u3001\u4EA4\u671F\u3001\u56FA\u4EF6\u3001Logo/OEM\u3001\u4FDD\u4FEE\u4E0E\u552E\u540E\u8D23\u4EFB\u3002",
    longCollapse: "\u6536\u8D77 \xD7",
    longShowWide: "\u5728\u753B\u5E03\u663E\u793A\u6700\u5927 HFOV\uFF08\u5E7F\u89D2\u7AEF\uFF09\u8986\u76D6\uFF1A\u534A\u900F\u660E\u865A\u7EBF",
    longApply: "\u91C7\u7528\u63A8\u8350\u7EC4\u5408",
    longReasonNear: "12\u201320m\uFF1AG520P \u4E3A\u4F18\u5148\u5E73\u8861\u65B9\u6848\uFF1BG512P \u4EC5\u9002\u5408\u5168\u8EAB/\u5BBD\u666F\uFF0C\u4E0D\u4F5C\u4E3A\u7D27\u7279\u5199\u63A8\u8350\u3002",
    longReasonMid: "20\u201330m\uFF1A\u6559\u5E08\u4EE5 G520P \u53D6\u5F97\u6210\u672C\u4E0E\u534A\u8EAB/\u4E2D\u666F\u7684\u5E73\u8861\uFF1B\u5B66\u751F\u8FDC\u7AEF\u7EC6\u8282\u4F18\u5148 G530P\u3002",
    longReasonFar: "\u8D85\u8FC7 30m\uFF1AG530P \u7684 30\xD7\u5149\u5B66\u53D8\u7126\u4F18\u5148\u6EE1\u8DB3\u8FDC\u8DDD\u79BB\u6559\u5E08\u7D27\u7279\u5199\uFF1B\u5B66\u751F\u540E\u6392\u7EC6\u8282\u4EA6\u4F18\u5148\u91C7\u7528 G530P\u3002",
    cameraPoEExpansion: "\u6444\u50CF\u673A\u5916\u7F6E PoE \u4EA4\u6362\u673A / \u4F9B\u7535\u6269\u5C55\uFF08\u8D85\u8FC7 LCS810 \u7684 3 \u8DEF PoE\uFF09",
    cameraPoEReview: "\u62A5\u4EF7\u524D\u786E\u8BA4\u6765\u6E90\u901A\u9053\u5206\u914D\u3001\u7F51\u7EDC\u5E26\u5BBD\u3001PoE \u529F\u7387\u9884\u7B97\u548C\u6444\u50CF\u673A\u63A7\u5236\u517C\u5BB9\u6027\u3002",
    pvcCameraSpec: "\u5149\u5B66\u53D8\u7126\uFF0CHFOV {wide}\xB0\uFF08\u5E7F\u89D2\uFF09\u2013{tele}\xB0\uFF08\u957F\u7126\uFF09\uFF1B\u4EE5\u73B0\u573A\u53D8\u7126\u6807\u5B9A\u4E3A\u51C6",
    ps610Speaker: "PS610 \u65E0\u6E90\u58C1\u6302\u97F3\u7BB1",
    ps610AmpReview: "PS610 \u4E3A\u65E0\u6E90\u97F3\u7BB1\uFF0C\u5FC5\u987B\u786E\u8BA4\u529F\u653E\u529F\u7387\u3001\u6700\u7EC8\u963B\u6297\u3001\u6BCF\u901A\u9053\u8D1F\u8F7D\u548C\u5206\u533A\u8DEF\u7531\uFF1B\u4E0D\u5F97\u5047\u8BBE LCS810 \u5185\u7F6E 2\xD740W \u529F\u653E\u53EF\u4EE5\u9A71\u52A8\u5168\u90E8\u5206\u5E03\u5F0F\u97F3\u7BB1\u3002",
    delayReview: "\u623F\u95F4\u6DF1\u5EA6\u8D85\u8FC7 18m \u4E14\u5B58\u5728\u524D\u540E\u97F3\u7BB1\u533A\uFF1A\u9700\u590D\u6838\u4F18\u5148\u6548\u5E94\u5EF6\u65F6\u53CA\u72EC\u7ACB DSP/\u529F\u653E\u8F93\u51FA\uFF1B\u62D3\u6251\u786E\u8BA4\u524D\u4E0D\u81EA\u52A8\u52A0\u5165\u5904\u7406\u5668\u3002",
    s210CoverageUnmet: "S210 \u8986\u76D6\u76EE\u6807\u672A\u8FBE\u5230\uFF0C\u8BF7\u8C03\u6574\u9EA6\u514B\u98CE\u4F4D\u7F6E\u6216\u8FDB\u884C\u4E13\u9879\u97F3\u9891\u8BBE\u8BA1\u3002",
    s210OverCapacity: "S210\u8D85\u8FC710\u652F\uFF0C\u8D85\u51FA\u652F\u6301\u4E0A\u9650\uFF1AA3006\u6700\u591A\u63A58\u652F\uFF0C\u53E6\u67092\u652F\u53EF\u76F4\u8FDELCS810\u3002",
    lcsLifecycleReview: "LCS810 \u4E3A\u6A21\u62DF\u57FA\u51C6\uFF1B\u62A5\u4EF7\u524D\u8BF7\u590D\u6838\u5F53\u524D\u4E3B\u673A\u4F9B\u8D27\u3001\u4E3B\u677F\u4EE3\u6B21\u3001\u63A5\u53E3\u548C\u751F\u547D\u5468\u671F\u3002"
  });
  i18n.fr = {
    title: "Simulation LCS pour auditorium",
    subtitle: "G\xE9n\xE9rateur interactif d\u2019implantation des cam\xE9ras et de l\u2019audio",
    teacherCam: "CAM\xC9RA ENSEIGNANT (vers la sc\xE8ne)",
    studentCam: "CAM\xC9RA \xC9TUDIANTS (vers le public)",
    cv210Cam: "CAM\xC9RA ePTZ CV210",
    s210Mic: "MICROPHONE DE PLAFOND S210",
    dist: "Distance",
    cov: "Couverture",
    warnDist: "AVERTISSEMENT : limite de distance d\xE9pass\xE9e !",
    stage: "ZONE DE SC\xC8NE",
    audience: "ZONE DU PUBLIC",
    tCamLbl: "Cam\xE9ra enseignant",
    sCamLbl: "Cam\xE9ra \xE9tudiants",
    cv210Lbl: "CV210",
    s210Lbl: "Microphone S210",
    spk: "Enceinte",
    width: "Largeur de la salle (m)",
    length: "Profondeur de la salle (m)",
    dispSize: "Taille de l\u2019\xE9cran",
    theme: "Th\xE8me",
    hubRename: "Nom de l\u2019unit\xE9 centrale",
    dispRename: "Nom de l\u2019\xE9cran",
    titleRename: "Titre du projet",
    cutoffMsg: "LIMITE MAXIMALE DE 10m (SUIVI IMPOSSIBLE AU-DEL\xC0)",
    bestRange: "Captation optimale (6m)",
    limitRange: "Captation limite (8m)",
    toggleVis: "Commandes de visibilit\xE9",
    preset: "Pr\xE9r\xE9glage de salle",
    presetCustom: "Personnalis\xE9",
    presetStandard: "Salle standard (8 \xD7 10)",
    presetLarge: "Salle de cours en groupe (10 \xD7 20)",
    presetLecture: "Grande salle de classe (12 \xD7 15)",
    presetUltra: "Tr\xE8s grand auditorium (17 \xD7 37)",
    s210Count: "Nombre de microphones S210",
    recalculate: "Recalculer",
    deviceStats: "R\xE9sum\xE9 de la nomenclature",
    addS210: "Ajouter un S210",
    spkStats: "Enceinte murale",
    dispStats: "\xC9cran auxiliaire",
    largeScreen: "Grand \xE9cran / IFP",
    rotate90: "Rotation \xE0 90\xB0",
    mixerStats: "Processeur audio (A3006)",
    paramTitle: "Caract\xE9ristiques des appareils",
    paramS210: "Microphone de plafond S210",
    paramS210Best: "Captation optimale : rayon 6m (diam\xE8tre 12m)",
    paramS210Limit: "Captation limite : rayon 8m (diam\xE8tre 16m)",
    paramTcam: "Cam\xE9ra enseignant",
    paramTcamSpec: "Objectif 8mm, HFOV 43\xB0, maximum 10m",
    paramScam: "Cam\xE9ra \xE9tudiants",
    paramScamSpec: "Objectif 2,8mm, HFOV 94\xB0, maximum 10m",
    exportPng: "Exporter en PNG",
    mixerWarn: "L\u2019A3006 accepte au maximum 8 canaux !",
    disclaimer: "* Avertissement : cette simulation est fournie \xE0 titre indicatif. L\u2019implantation et la couverture r\xE9elles d\xE9pendent de la construction, de l\u2019acoustique, des obstacles, de la hauteur d\u2019installation et de l\u2019\xE9clairage du site.",
    language: "Langue",
    themeDark: "Sombre",
    themeLight: "Clair",
    themeHighContrast: "Contraste extr\xEAme",
    maximumShort: "Max.",
    distanceLimitWarn: "AVERTISSEMENT : limite de distance de {distance}m d\xE9pass\xE9e !",
    standard: "standard",
    projectOnly: "projet uniquement",
    cameraPackage: "Ensemble de cam\xE9ras",
    cv870Package: "CV870 Pro \xB7 Teacher + Student",
    cv210Package: "CV210 \xB7 Teacher + Student",
    cv210PackageNote: "Paire \xE9conomique : enseignant HFOV 40\xB0 (5\u201312m typiques), \xE9tudiants HFOV 120\xB0 (1\u201310m typiques). Elle ne doit pas \xEAtre combin\xE9e avec le CV870 Pro dans un ensemble standard.",
    paramCv210Teacher: "HFOV 40\xB0, zoom num\xE9rique 4\xD7, couverture typique 5\u201312m ; confirmer les plages ePTZ manquantes dans la fiche technique",
    paramCv210Student: "HFOV 120\xB0, zoom num\xE9rique 4\xD7, couverture typique 1\u201310m ; confirmer les plages ePTZ manquantes dans la fiche technique",
    invalidDimensions: "Saisissez des dimensions de salle finies et sup\xE9rieures \xE0 0m avant de recalculer.",
    stageCoverageWarn: "La couverture panoramique de la cam\xE9ra enseignant est plus \xE9troite que la sc\xE8ne dessin\xE9e. V\xE9rifiez la position, l\u2019objectif et la zone de d\xE9placement de l\u2019enseignant.",
    typicalRangeWarn: "Distance hors de la plage d\u2019installation typique de la cam\xE9ra ; v\xE9rifiez la fiche technique et le site.",
    longDistancePlan: "Plan de cam\xE9ras longue distance",
    longTitle: "Alternative de cam\xE9ra longue distance (projet uniquement)",
    longIntro: "Profondeur sup\xE9rieure \xE0 12m : remplacez ind\xE9pendamment les r\xF4les enseignant et \xE9tudiants du CV870 Pro.",
    longTeacher: "R\xF4le enseignant",
    longStudent: "R\xF4le \xE9tudiants",
    longStudentQty: "Nombre de cam\xE9ras \xE9tudiants",
    longRecommend: "Recommandation selon la profondeur maximale",
    longFraming: "Hauteur de cadrage du grand-angle au t\xE9l\xE9objectif",
    longCanvasNote: "Le c\xF4ne du plan repr\xE9sente le cadrage pr\xE9cis au t\xE9l\xE9objectif, avec le HFOV minimal.",
    longNote: "Les PVC-G5xxP sont des options de projet. La s\xE9lection finale d\xE9pend de la distance r\xE9elle, du point de montage et du r\xE9glage du zoom sur site.",
    longSourceNote: "La s\xE9lection remplace la ligne CV870 Pro correspondante ; 2 \xE0 3 cam\xE9ras \xE9tudiants ne sont disponibles qu\u2019avec une cam\xE9ra PVC de projet.",
    longProjectWarning: "Produit de projet : confirmez l\u2019approvisionnement, le prix, le d\xE9lai, le micrologiciel, le logo/OEM, la garantie et le responsable du support avant devis.",
    longCollapse: "R\xE9duire \xD7",
    longShowWide: "Afficher sur le plan la couverture au HFOV maximal (grand-angle) : c\xF4nes translucides en pointill\xE9s",
    longApply: "Appliquer la recommandation",
    longReasonNear: "12\u201320m : le G520P offre le meilleur \xE9quilibre ; le G512P convient aux plans larges/en pied, pas aux gros plans serr\xE9s.",
    longReasonMid: "20\u201330m : le G520P \xE9quilibre co\xFBt et plan moyen pour l\u2019enseignant ; le G530P est pr\xE9f\xE9rable pour les d\xE9tails \xE9loign\xE9s des \xE9tudiants.",
    longReasonFar: "Au-del\xE0 de 30m : le zoom optique 30\xD7 du G530P est pr\xE9f\xE9rable pour les gros plans \xE9loign\xE9s de l\u2019enseignant et les d\xE9tails des \xE9tudiants au fond.",
    cameraPoEExpansion: "Commutateur PoE externe / extension d\u2019alimentation des cam\xE9ras (au-del\xE0 des 3 ports PoE du LCS810)",
    cameraPoEReview: "Confirmez l\u2019affectation des sources, la bande passante, le budget PoE et la compatibilit\xE9 de commande avant devis.",
    pvcCameraSpec: "zoom optique, HFOV {wide}\xB0 (grand-angle)\u2013{tele}\xB0 (t\xE9l\xE9objectif) ; r\xE9gler le zoom final sur site",
    ps610Speaker: "Enceinte murale passive PS610",
    ps610AmpReview: "La PS610 est passive. Confirmez la puissance d\u2019amplification, l\u2019imp\xE9dance finale, la charge par canal et le routage des zones ; ne supposez pas que l\u2019amplificateur 2\xD740W du LCS810 peut alimenter toute l\u2019implantation distribu\xE9e.",
    delayReview: "La profondeur d\xE9passe 18m avec des zones avant/arri\xE8re : \xE9tudiez le retard de pr\xE9c\xE9dence et les sorties DSP/amplificateur ind\xE9pendantes. N\u2019ajoutez pas de processeur avant confirmation de la topologie.",
    s210CoverageUnmet: "L\u2019objectif de couverture S210 n\u2019est pas atteint. Repositionnez les microphones ou demandez une \xE9tude audio.",
    s210OverCapacity: "Plus de 10 microphones S210 d\xE9passe la limite : 8 entr\xE9es A3006 et 2 microphones directement raccord\xE9s au LCS810.",
    lcsLifecycleReview: "Le LCS810 est la r\xE9f\xE9rence de simulation. Confirmez la disponibilit\xE9 actuelle, la g\xE9n\xE9ration de carte, les interfaces et le cycle de vie avant devis."
  };
  var workspaceCopy = {
    en: ["Room Height (m)", "Height is recorded for mounting review; 2D coverage is unchanged.", "More options", "Coverage status", "Room height is 3.5m or more. Verify equipment mounting height and use a pendant/drop mount if needed."],
    zh: ["\u623F\u95F4\u9AD8\u5EA6 (\u7C73)", "\u9AD8\u5EA6\u7528\u4E8E\u5B89\u88C5\u590D\u6838\uFF0C\u4E0D\u6539\u53D8\u4E8C\u7EF4\u8986\u76D6\u8BA1\u7B97\u3002", "\u66F4\u591A\u9009\u9879", "\u8986\u76D6\u72B6\u6001", "\u623F\u95F4\u9AD8\u5EA6\u8FBE\u5230 3.5m\uFF1A\u8BF7\u6838\u5BF9\u8BBE\u5907\u5B89\u88C5\u9AD8\u5EA6\uFF0C\u5FC5\u8981\u65F6\u4F7F\u7528\u4E0B\u5782\u652F\u67B6\u964D\u4F4E\u5B89\u88C5\u4F4D\u7F6E\u3002"],
    fr: ["Hauteur (m)", "Hauteur relev\xE9e pour la pose ; la couverture 2D reste inchang\xE9e.", "Plus d\u2019options", "\xC9tat de couverture", "Hauteur \u2265 3,5 m : v\xE9rifiez la hauteur de pose et utilisez une suspension si n\xE9cessaire."],
    es: ["Altura (m)", "La altura sirve para revisar el montaje; la cobertura 2D no cambia.", "M\xE1s opciones", "Estado de cobertura", "Altura \u2265 3,5 m: revise la altura de instalaci\xF3n y use un soporte colgante si es necesario."],
    ja: ["\u5BA4\u5185\u9AD8\u3055 (m)", "\u9AD8\u3055\u306F\u8A2D\u7F6E\u78BA\u8A8D\u7528\u3067\u3059\u30022D \u30AB\u30D0\u30EC\u30C3\u30B8\u306F\u5909\u308F\u308A\u307E\u305B\u3093\u3002", "\u8A73\u7D30\u8A2D\u5B9A", "\u30AB\u30D0\u30FC\u72B6\u6CC1", "\u9AD8\u3055\u304C 3.5 m \u4EE5\u4E0A\u3067\u3059\u3002\u8A2D\u7F6E\u9AD8\u3055\u3092\u78BA\u8A8D\u3057\u3001\u5FC5\u8981\u306B\u5FDC\u3058\u3066\u540A\u308A\u4E0B\u3052\u91D1\u5177\u3092\u4F7F\u7528\u3057\u3066\u304F\u3060\u3055\u3044\u3002"],
    ko: ["\uC2E4\uB0B4 \uB192\uC774 (m)", "\uB192\uC774\uB294 \uC124\uCE58 \uAC80\uD1A0\uC6A9\uC774\uBA70 2D \uCEE4\uBC84\uB9AC\uC9C0\uB294 \uBCC0\uACBD\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.", "\uCD94\uAC00 \uC124\uC815", "\uCEE4\uBC84\uB9AC\uC9C0 \uC0C1\uD0DC", "\uB192\uC774\uAC00 3.5m \uC774\uC0C1\uC785\uB2C8\uB2E4. \uC124\uCE58 \uB192\uC774\uB97C \uD655\uC778\uD558\uACE0 \uD544\uC694\uD558\uBA74 \uCC9C\uC7A5 \uB4DC\uB86D \uB9C8\uC6B4\uD2B8\uB97C \uC0AC\uC6A9\uD558\uC138\uC694."],
    it: ["Altezza (m)", "L\u2019altezza serve alla verifica del montaggio; la copertura 2D non cambia.", "Altre opzioni", "Stato copertura", "Altezza \u2265 3,5 m: verificare la quota di installazione e usare un supporto sospeso se necessario."],
    hu: ["Teremmagass\xE1g (m)", "A magass\xE1g a szerel\xE9si ellen\u0151rz\xE9shez kell; a 2D lefedetts\xE9g nem v\xE1ltozik.", "Tov\xE1bbi be\xE1ll\xEDt\xE1sok", "Lefedetts\xE9g \xE1llapota", "A terem magass\xE1ga legal\xE1bb 3,5 m. Ellen\u0151rizze a szerel\xE9si magass\xE1got, \xE9s sz\xFCks\xE9g eset\xE9n haszn\xE1ljon f\xFCggesztett konzolt."],
    ar: ["\u0627\u0631\u062A\u0641\u0627\u0639 \u0627\u0644\u063A\u0631\u0641\u0629 (\u0645)", "\u064A\u064F\u0633\u062C\u0644 \u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639 \u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0628\u061B \u0644\u0627 \u062A\u062A\u063A\u064A\u0631 \u0627\u0644\u062A\u063A\u0637\u064A\u0629 \u062B\u0646\u0627\u0626\u064A\u0629 \u0627\u0644\u0623\u0628\u0639\u0627\u062F.", "\u062E\u064A\u0627\u0631\u0627\u062A \u0625\u0636\u0627\u0641\u064A\u0629", "\u062D\u0627\u0644\u0629 \u0627\u0644\u062A\u063A\u0637\u064A\u0629", "\u0627\u0631\u062A\u0641\u0627\u0639 \u0627\u0644\u063A\u0631\u0641\u0629 3.5 \u0645 \u0623\u0648 \u0623\u0643\u062B\u0631. \u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0631\u062A\u0641\u0627\u0639 \u0627\u0644\u062A\u0631\u0643\u064A\u0628 \u0648\u0627\u0633\u062A\u062E\u062F\u0645 \u062D\u0627\u0645\u0644\u0627\u064B \u0645\u0639\u0644\u0642\u0627\u064B \u0639\u0646\u062F \u0627\u0644\u062D\u0627\u062C\u0629."]
  };
  var optionTabs = {
    en: ["Engineering", "Project", "Equipment", "Displays", "View"],
    zh: ["\u5DE5\u7A0B", "\u9879\u76EE", "\u8BBE\u5907", "\u5C4F\u5E55", "\u89C6\u56FE"],
    fr: ["Ing\xE9nierie", "Projet", "\xC9quipement", "\xC9crans", "Vue"],
    es: ["Ingenier\xEDa", "Proyecto", "Equipos", "Pantallas", "Vista"],
    ja: ["\u8A2D\u8A08", "\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8", "\u6A5F\u5668", "\u753B\u9762", "\u8868\u793A"],
    ko: ["\uC124\uACC4", "\uD504\uB85C\uC81D\uD2B8", "\uC7A5\uBE44", "\uD654\uBA74", "\uBCF4\uAE30"],
    it: ["Ingegneria", "Progetto", "Apparati", "Schermi", "Vista"],
    hu: ["Tervez\xE9s", "Projekt", "Eszk\xF6z\xF6k", "Kijelz\u0151k", "N\xE9zet"],
    ar: ["\u0627\u0644\u0647\u0646\u062F\u0633\u0629", "\u0627\u0644\u0645\u0634\u0631\u0648\u0639", "\u0627\u0644\u0623\u062C\u0647\u0632\u0629", "\u0627\u0644\u0634\u0627\u0634\u0627\u062A", "\u0627\u0644\u0639\u0631\u0636"]
  };
  for (const [language, [height3, heightNote, moreOptions, coverageStatus, heightWarning]] of Object.entries(workspaceCopy)) {
    Object.assign(i18n[language], { height: height3, heightNote, moreOptions, coverageStatus, heightWarning, optionTabs: optionTabs[language] });
  }

  // src/themes.js
  var themes = {
    dark: {
      appBg: "bg-slate-950",
      text: "text-slate-200",
      headerText: "text-blue-400",
      subText: "text-slate-500",
      panelBg: "bg-slate-900",
      panelBorder: "border-slate-800",
      inputBg: "bg-slate-800",
      inputText: "text-white",
      inputBorder: "border-slate-700",
      svgBg: "#020617",
      gridLines: "#1e293b",
      roomBorder: "#334155",
      roomFill: "#020617",
      stageFill: "rgba(30, 41, 59, 0.6)",
      stageText: "fill-slate-500",
      pillarFill: "#475569",
      pillarStroke: "#94a3b8",
      rulerStroke: "#475569",
      rulerTick: "#64748b"
    },
    light: {
      appBg: "bg-slate-50",
      text: "text-slate-800",
      headerText: "text-blue-600",
      subText: "text-slate-500",
      panelBg: "bg-white",
      panelBorder: "border-slate-300",
      inputBg: "bg-white",
      inputText: "text-slate-900",
      inputBorder: "border-slate-300",
      svgBg: "#ffffff",
      gridLines: "#cbd5e1",
      roomBorder: "#64748b",
      roomFill: "#ffffff",
      stageFill: "rgba(226, 232, 240, 0.6)",
      stageText: "fill-slate-400",
      pillarFill: "#cbd5e1",
      pillarStroke: "#94a3b8",
      rulerStroke: "#94a3b8",
      rulerTick: "#64748b"
    },
    highContrast: {
      appBg: "bg-black",
      text: "text-white font-bold",
      headerText: "text-yellow-400",
      subText: "text-gray-300",
      panelBg: "bg-black",
      panelBorder: "border-white border-2",
      inputBg: "bg-black",
      inputText: "text-white font-bold",
      inputBorder: "border-white",
      svgBg: "#000000",
      gridLines: "#333333",
      roomBorder: "#ffffff",
      roomFill: "#000000",
      stageFill: "rgba(255, 255, 255, 0.1)",
      stageText: "fill-white font-bold",
      pillarFill: "#ffffff",
      pillarStroke: "#ffffff",
      rulerStroke: "#ffffff",
      rulerTick: "#ffffff"
    }
  };

  // ../shared/planning/cameras.js
  var cameraModels = {
    CV870: {
      label: "CV870 Pro",
      projectOnly: false,
      roleHfov: { teacher: 43, student: 94 },
      roleMinDistance: { teacher: 0, student: 0 },
      roleMaxDistance: { teacher: 10, student: 10 }
    },
    CV210: {
      label: "CV210",
      projectOnly: false,
      budgetPair: true,
      roleHfov: { teacher: 40, student: 120 },
      roleMinDistance: { teacher: 5, student: 1 },
      roleMaxDistance: { teacher: 12, student: 10 }
    },
    "PVC-G530P": { label: "PVC-G530P", opticalZoom: "30x", minHfov: 2, maxHfov: 56.5, projectOnly: true },
    "PVC-G520P": { label: "PVC-G520P", opticalZoom: "20x", minHfov: 2.8, maxHfov: 56.5, projectOnly: true },
    "PVC-G512P": { label: "PVC-G512P", opticalZoom: "12x", minHfov: 7.6, maxHfov: 81, projectOnly: true }
  };
  var isLongRoomEnabled = (roomLength, roomIsValid, cameraPackage) => roomIsValid && roomLength > 12 && cameraPackage === "CV870";
  var getPvcFrameHeight = (model, roomLength, hfov = model.minHfov) => {
    if (!hfov) return null;
    const frameWidth = 2 * roomLength * Math.tan(hfov / 2 * (Math.PI / 180));
    return frameWidth * 9 / 16;
  };
  var getLongRoomRecommendation = (roomLength, roomWidth, roomArea, t) => {
    const suggestedStudentQty = roomArea > 500 || roomWidth > 16 ? 3 : roomArea > 300 || roomWidth > 12 ? 2 : 1;
    if (roomLength > 30) {
      return {
        teacher: "PVC-G530P",
        student: "PVC-G530P",
        studentQty: suggestedStudentQty,
        reason: t.longReasonFar
      };
    }
    if (roomLength > 20) {
      return {
        teacher: "PVC-G520P",
        student: "PVC-G530P",
        studentQty: suggestedStudentQty,
        reason: t.longReasonMid
      };
    }
    return {
      teacher: "PVC-G520P",
      student: "PVC-G520P",
      studentQty: 1,
      reason: t.longReasonNear
    };
  };

  // src/domain/audio.js
  var s210BestRange = 6;
  var s210LimitRange = 8;
  var getCardioidPath = (cx, cy, maxR, tx, ty, facing = "up") => {
    const points = [];
    const a = maxR / 2;
    for (let i = 0; i <= 360; i += 5) {
      const rad = i * Math.PI / 180;
      const r = facing === "down" ? a * (1 + Math.sin(rad)) : a * (1 - Math.sin(rad));
      const px = cx + r * Math.cos(rad);
      const py = cy + r * Math.sin(rad);
      points.push(`${tx(px)},${ty(py)}`);
    }
    return `M ${points.join(" L ")} Z`;
  };
  function requiredS210Range(x, y, mic2) {
    const dx = x - mic2.x, dy = y - mic2.y;
    const squared = dx * dx + dy * dy;
    if (squared === 0) return 0;
    const forward = mic2.facing === "down" ? dy : -dy;
    return 2 * squared / (Math.sqrt(squared) + forward);
  }
  var calculateS210Coverage = (mics, width3, length, cols = 30) => {
    if (!mics || mics.length === 0 || width3 <= 0 || length <= 0) return { best: 0, limit: 0 };
    const rows = Math.round(cols * (length / width3));
    if (isNaN(rows) || rows <= 0) return { best: 0, limit: 0 };
    let bestCovered = 0;
    let limitCovered = 0;
    const totalPoints = cols * rows;
    for (let r = 0; r < rows; r++) {
      const y = (r + 0.5) * (length / rows);
      for (let c = 0; c < cols; c++) {
        const x = (c + 0.5) * (width3 / cols);
        let isBest = false;
        let isLimit = false;
        for (const mic2 of mics) {
          const range = requiredS210Range(x, y, mic2);
          if (range <= s210BestRange) {
            isBest = true;
            isLimit = true;
            break;
          }
          if (range <= s210LimitRange) isLimit = true;
        }
        if (isBest) bestCovered++;
        if (isLimit) limitCovered++;
      }
    }
    return {
      best: bestCovered / totalPoints * 100,
      limit: limitCovered / totalPoints * 100
    };
  };

  // ../shared/planning/speaker-mount.js
  function speakerMount(room, point, index, count) {
    if (point.mount) return { ...point, depth: point.y ?? point.depth };
    const front = index < 2;
    const rear = !front && index >= count - 2;
    const left = point.x < room.width / 2;
    return {
      x: front || rear ? point.x : left ? 0 : room.width,
      depth: front ? 0 : rear ? room.depth : point.y,
      mount: front ? "front-wall" : rear ? "rear-wall" : "side-wall",
      direction: front ? "rear" : rear ? "front" : left ? "right" : "left"
    };
  }
  function speakerPoint(room, point, index, count) {
    const { x, depth: depth2 } = speakerMount(room, point, index, count);
    return { ...point, x, y: depth2 };
  }

  // src/domain/layout.js
  var clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  var s210DirectHostTarget = { best: 80, limit: 95 };
  var S210_A3006_CAPACITY = 8;
  var S210_DIRECT_HOST_CAPACITY = 2;
  var S210_MAX_COUNT = S210_A3006_CAPACITY + S210_DIRECT_HOST_CAPACITY;
  var placeS210FrontRow = (mics, width3, length) => {
    if (mics.length === 0) return mics;
    const frontRowY = Math.min(...mics.map((mic2) => mic2.y));
    const frontRow = mics.filter((mic2) => Math.abs(mic2.y - frontRowY) < 1e-6);
    const frontRowIds = new Set(frontRow.map((mic2) => mic2.id));
    const frontY = clamp(0.8, 0.3, length - 0.3);
    return mics.map((mic2) => {
      if (!frontRowIds.has(mic2.id)) return { ...mic2, facing: "up" };
      const index = frontRow.findIndex((item) => item.id === mic2.id);
      const x = frontRow.length === 1 ? width3 / 2 : width3 * (0.3 + 0.4 * index / (frontRow.length - 1));
      return { ...mic2, x: clamp(x, 0.3, width3 - 0.3), y: frontY, facing: "down" };
    });
  };
  var buildAuxDisplays = (width3, length, size) => {
    if (width3 <= 8 && length <= 10) return [];
    let maxDist = 4.1;
    if (size === "65") maxDist = 5;
    if (size === "75") maxDist = 5.6;
    const remainingDepth = length - 6;
    const nextDisplays = [];
    if (remainingDepth > 0) {
      const rows = Math.ceil(remainingDepth / maxDist);
      for (let i = 0; i < rows; i++) {
        const yPos = 6 + i * maxDist;
        if (yPos < length - 2) {
          nextDisplays.push({ id: `L${i}`, x: 0.5, y: yPos });
          nextDisplays.push({ id: `R${i}`, x: width3 - 0.5, y: yPos });
        }
      }
    }
    return nextDisplays;
  };
  var buildLargeScreen = (width3) => ({
    x: width3 / 2,
    y: 0.35,
    width: 86 * 0.0254 * 16 / Math.sqrt(337)
  });
  var buildS210CandidateLayout = (width3, length, count, colCount, spreadRows = true) => {
    const rowCount = Math.ceil(count / colCount);
    const mics = [];
    for (let row = 0; row < rowCount; row++) {
      const unitsInRow = Math.min(colCount, count - mics.length);
      for (let col = 0; col < unitsInRow; col++) {
        const id = mics.length;
        const x = unitsInRow === 1 ? width3 / 2 : (col + 0.5) * width3 / unitsInRow;
        const lastRowY = clamp(length - 0.5, 1.2, length - 0.3);
        const firstRearRowY = Math.min(0.8 + 2 * s210BestRange, lastRowY);
        const legacyRatio = rowCount === 1 ? 0.5 : 0.32 + 0.58 * row / (rowCount - 1);
        const y = rowCount === 1 ? length / 2 : !spreadRows ? clamp(length * legacyRatio, 1.2, length - 0.5) : row === 0 ? 0.8 : firstRearRowY + (lastRowY - firstRearRowY) * (row - 1) / Math.max(1, rowCount - 2);
        mics.push({
          id,
          x,
          y,
          label: `S${id + 1}`,
          facing: "up"
        });
      }
    }
    return placeS210FrontRow(mics, width3, length);
  };
  var scoreS210Layout = (mics, width3, length) => {
    const coverage = calculateS210Coverage(mics, width3, length);
    return { ...coverage, score: coverage.best + coverage.limit };
  };
  var optimizeS210RearRows = (mics, width3, length) => {
    let optimized = mics.map((mic2) => ({ ...mic2 }));
    let currentScore = scoreS210Layout(optimized, width3, length).score;
    const rowYs = [...new Set(optimized.map((mic2) => mic2.y))].sort((a, b) => a - b);
    if (rowYs.length < 2) return optimized;
    for (const step of [0.5, 0.1]) {
      for (let round = 0; round < 4; round++) {
        let improved = false;
        for (let rowIndex = 1; rowIndex < rowYs.length; rowIndex++) {
          const oldY = rowYs[rowIndex];
          const lower = Math.max(rowYs[rowIndex - 1] + 1.2, 1.2);
          const upper = Math.min(rowIndex + 1 < rowYs.length ? rowYs[rowIndex + 1] - 1.2 : length - 0.3, length - 0.3);
          let bestY = oldY;
          let bestScore = currentScore;
          for (const delta of [-2, -1, 0, 1, 2]) {
            const candidateY = clamp(oldY + delta * step, lower, upper);
            if (Math.abs(candidateY - bestY) < 1e-8) continue;
            const candidate = optimized.map((mic2) => Math.abs(mic2.y - oldY) < 1e-8 ? { ...mic2, y: candidateY } : mic2);
            const candidateScore = scoreS210Layout(candidate, width3, length).score;
            if (candidateScore > bestScore + 1e-8) {
              bestY = candidateY;
              bestScore = candidateScore;
            }
          }
          if (bestY !== oldY) {
            optimized = optimized.map((mic2) => Math.abs(mic2.y - oldY) < 1e-8 ? { ...mic2, y: bestY } : mic2);
            rowYs[rowIndex] = bestY;
            currentScore = bestScore;
            improved = true;
          }
        }
        if (!improved) break;
      }
    }
    return optimized;
  };
  var buildCoverageOptimizedS210Layout = (width3, length) => {
    const expandedTarget = { best: 75, limit: 85 };
    let bestFallback = null;
    const bestPickupArea = 3 * Math.PI * s210BestRange ** 2 / 8;
    const areaLimitedStart = Math.ceil(expandedTarget.best * width3 * length / (bestPickupArea * 100));
    const startCount = Math.max(3, Math.min(S210_MAX_COUNT, areaLimitedStart));
    for (let count = startCount; count <= S210_MAX_COUNT; count++) {
      const columnOptions = width3 >= 9 ? [2, 1] : [1];
      let qualifyingLayout = null;
      let qualifyingScore = -Infinity;
      for (const colCount of columnOptions) {
        if (colCount > count) continue;
        const seeds = [
          buildS210CandidateLayout(width3, length, count, colCount, false),
          buildS210CandidateLayout(width3, length, count, colCount, true)
        ];
        const baseline = seeds.map((layout) => ({ layout, ...scoreS210Layout(layout, width3, length) })).sort((a, b) => b.score - a.score)[0];
        if (!bestFallback || baseline.score > bestFallback.score) {
          bestFallback = { layout: baseline.layout, score: baseline.score };
        }
        const candidate = optimizeS210RearRows(baseline.layout, width3, length);
        const candidateCoverage = scoreS210Layout(candidate, width3, length);
        if (!bestFallback || candidateCoverage.score > bestFallback.score) {
          bestFallback = { layout: candidate, score: candidateCoverage.score };
        }
        if (candidateCoverage.best >= expandedTarget.best && candidateCoverage.limit >= expandedTarget.limit && candidateCoverage.score > qualifyingScore) {
          qualifyingLayout = candidate;
          qualifyingScore = candidateCoverage.score;
        }
      }
      if (qualifyingLayout) return qualifyingLayout;
    }
    return bestFallback ? bestFallback.layout : optimizeS210RearRows(buildS210CandidateLayout(width3, length, 3, 1), width3, length);
  };
  var buildDirectHostPairLayout = (width3, length) => {
    if (width3 >= 13) {
      return placeS210FrontRow([
        { id: 0, x: width3 * 0.3, y: length * 0.5, label: "S1", facing: "up" },
        { id: 1, x: width3 * 0.7, y: length * 0.5, label: "S2", facing: "up" }
      ], width3, length);
    }
    const frontY = clamp(Math.min(length * 0.46, s210BestRange), 1.2, length - 1.2);
    const rearY = clamp(length - 0.5, frontY + 1.2, length - 0.3);
    return placeS210FrontRow([
      { id: 0, x: width3 / 2, y: frontY, label: "S1", facing: "up" },
      { id: 1, x: width3 / 2, y: rearY, label: "S2", facing: "up" }
    ], width3, length);
  };
  var meetsDirectHostTarget = (mics, width3, length) => {
    const coverage = calculateS210Coverage(mics, width3, length);
    return coverage.best >= s210DirectHostTarget.best && coverage.limit >= s210DirectHostTarget.limit;
  };
  var buildFixedS210Layout = (width3, length, count) => {
    if (!Number.isInteger(count) || count < 0 || count > S210_MAX_COUNT) throw new RangeError("Invalid S210 count");
    if (count === 0) return [];
    const candidates2 = (width3 >= 9 ? [1, 2] : [1]).filter((cols) => cols <= count).flatMap((cols) => [false, true].map((spread) => optimizeS210RearRows(buildS210CandidateLayout(width3, length, count, cols, spread), width3, length)));
    return candidates2.sort((a, b) => scoreS210Layout(b, width3, length).score - scoreS210Layout(a, width3, length).score)[0];
  };
  var buildS210Layout = (width3, length, s210s, fixedCount = null) => {
    if (fixedCount !== null) return buildFixedS210Layout(width3, length, fixedCount);
    const shallowRoom = length <= 6;
    if (shallowRoom) {
      const single = buildS210CandidateLayout(width3, length, 1, 1);
      if (meetsDirectHostTarget(single, width3, length)) return single;
    }
    const existingPair = s210s.length === 2 ? placeS210FrontRow(s210s.map((mic2, index) => ({
      ...mic2,
      id: index,
      x: clamp(mic2.x, 0.3, width3 - 0.3),
      y: clamp(mic2.y, 0.3, length - 0.3),
      label: mic2.label || `S${index + 1}`
    })), width3, length) : null;
    if (existingPair && meetsDirectHostTarget(existingPair, width3, length)) {
      return existingPair;
    }
    const proposedPair = buildDirectHostPairLayout(width3, length);
    if (meetsDirectHostTarget(proposedPair, width3, length)) {
      return proposedPair;
    }
    if (shallowRoom) {
      const optimizedPair = buildFixedS210Layout(width3, length, 2);
      if (meetsDirectHostTarget(optimizedPair, width3, length)) return optimizedPair;
    }
    return buildCoverageOptimizedS210Layout(width3, length);
  };
  var buildSpeakerLayout = (width3, length, pairCount = Math.max(2, Math.ceil(length / 9.5)), displaySize = "55") => {
    if (!Number.isInteger(pairCount) || pairCount < 1) throw new RangeError("Expected complete PS610 pairs");
    const leftX = clamp(0.8, 0.3, width3 / 2);
    const rightX = clamp(width3 - 0.8, width3 / 2, width3 - 0.3);
    const nextSpeakers = [];
    const panels = pairCount > 2 ? buildAuxDisplays(width3, length, displaySize) : [];
    for (let i = 0; i < pairCount; i++) {
      let y = length * i / Math.max(1, pairCount - 1);
      if (i > 0 && i < pairCount - 1) {
        const panel = panels.find((p) => Math.abs(p.y - y) < 1);
        if (panel) y = panel.y + (y <= panel.y ? -1 : 1);
      }
      nextSpeakers.push({ id: nextSpeakers.length, x: leftX, y });
      nextSpeakers.push({ id: nextSpeakers.length, x: rightX, y });
    }
    return nextSpeakers.map((p, i) => speakerPoint({ width: width3, depth: length }, p, i, nextSpeakers.length));
  };

  // src/domain/presets.js
  function getPresetLayout(preset) {
    if (preset === "hall26x15") return { width: 26, length: 15, teacherCam: { x: 13, y: 10 }, studentCams: [{ id: 0, x: 13, y: 0.15 }], hub: { x: 0.41, y: 0 }, largeScreen: buildLargeScreen(26), displaySize: "75" };
    if (preset === "standard") {
      const width3 = 8;
      const length = 10;
      return {
        width: width3,
        length,
        teacherCam: { x: width3 / 2, y: 5 },
        studentCams: [{ id: 0, x: width3 / 2, y: 1 }],
        speakers: buildSpeakerLayout(width3, length, void 0, "55"),
        largeScreen: buildLargeScreen(width3),
        hub: { x: 1.5, y: 1 },
        displaySize: "55"
      };
    }
    if (preset === "large") {
      const width3 = 10;
      const length = 20;
      return {
        width: width3,
        length,
        teacherCam: { x: width3 / 2, y: 7 },
        studentCams: [{ id: 0, x: width3 / 2, y: 1 }],
        speakers: buildSpeakerLayout(width3, length, void 0, "65"),
        largeScreen: buildLargeScreen(width3),
        hub: { x: 1.5, y: 1 },
        displaySize: "65"
      };
    }
    if (preset === "lecture") {
      const width3 = 12;
      const length = 15;
      return {
        width: width3,
        length,
        teacherCam: { x: width3 / 2, y: 7 },
        studentCams: [{ id: 0, x: width3 / 2, y: 1 }],
        speakers: buildSpeakerLayout(width3, length, void 0, "65"),
        largeScreen: buildLargeScreen(width3),
        hub: { x: 1.5, y: 1 },
        displaySize: "65"
      };
    }
    if (preset === "ultra") {
      const width3 = 17;
      const length = 37;
      return {
        width: width3,
        length,
        teacherCam: { x: width3 / 2, y: 9 },
        studentCams: [{ id: 0, x: width3 / 2, y: 1 }],
        speakers: buildSpeakerLayout(width3, length, void 0, "75"),
        largeScreen: buildLargeScreen(width3),
        hub: { x: 2, y: 1.5 },
        displaySize: "75"
      };
    }
    return null;
  }

  // src/domain/camera-layout.js
  function placeCv870Cameras({ width: width3, depth: depth2, teacher, students, teacherModel, studentModel }) {
    const center = width3 / 2;
    return {
      teacher: teacherModel === "CV870" ? { x: center, y: Math.min(depth2, 10) } : teacher,
      students: studentModel === "CV870" ? [{ id: 0, x: center, y: 0 }] : students
    };
  }
  function coversWholeStage(camera, hfov, roomWidth, roomDepth, stageWidth = roomWidth * 0.7) {
    const halfStageWidth = stageWidth / 2;
    const center = roomWidth / 2;
    const halfAngleTangent = Math.tan(hfov * Math.PI / 360);
    const stageRear = Math.min(2.2, roomDepth);
    return [0, stageRear].every((y) => {
      const distance2 = camera.y - y;
      return distance2 > 0 && [center - halfStageWidth, center + halfStageWidth].every(
        (x) => Math.abs(x - camera.x) <= distance2 * halfAngleTangent + 0.025
      );
    });
  }

  // src/domain/recalculate.js
  function recalculateLayout({ width: width3, depth: depth2, teacher, students, teacherModel = "CV870", studentModel = "CV870", s210s = [], displaySize = "55", s210Count = null }) {
    const cameras = placeCv870Cameras({ width: width3, depth: depth2, teacher, students, teacherModel, studentModel });
    return {
      teacherCam: cameras.teacher,
      studentCams: cameras.students,
      s210s: buildS210Layout(width3, depth2, s210s, s210Count),
      speakers: buildSpeakerLayout(width3, depth2, void 0, displaySize),
      displays: buildAuxDisplays(width3, depth2, displaySize),
      largeScreen: buildLargeScreen(width3)
    };
  }

  // ../shared/planning/handoff.js
  (() => {
    const prefix = "qnex:handoff:";
    const lifetime = 24 * 60 * 60 * 1e3;
    const pattern = /^#(ref|draft)=([a-z-]+)\.([a-z0-9]+)\.([0-9a-f]{24})$/;
    function makeRef(scope, kind) {
      const random = Array.from(crypto.getRandomValues(new Uint8Array(12)), (n) => n.toString(16).padStart(2, "0")).join("");
      return "#" + scope + "=" + kind + "." + Date.now().toString(36) + "." + random;
    }
    function share(kind, text) {
      const ref = makeRef("ref", kind);
      for (const key2 of Object.keys(localStorage)) {
        if (!key2.startsWith(prefix)) continue;
        const match = pattern.exec(key2.slice(prefix.length));
        if (match && Date.now() - parseInt(match[3], 36) > lifetime) localStorage.removeItem(key2);
      }
      localStorage.setItem(prefix + ref, text);
      return ref;
    }
    function draft(kind, text, previous) {
      const match = pattern.exec(previous);
      const ref = match?.[1] === "draft" && match[2] === kind ? previous : makeRef("draft", kind);
      sessionStorage.setItem(prefix + ref, text);
      return ref;
    }
    function read(ref, kind) {
      const match = pattern.exec(ref);
      if (!match || match[2] !== kind) throw new Error("Invalid project reference / \u5DE5\u7A0B\u5F15\u7528\u65E0\u6548");
      const key2 = prefix + ref;
      const text = sessionStorage.getItem(key2) ?? (match[1] === "ref" ? localStorage.getItem(key2) : null);
      if (text === null) throw new Error("Open the plan again or import its JSON / \u8BF7\u4ECE\u89C4\u5212\u5668\u91CD\u65B0\u6253\u5F00\u6216\u5BFC\u5165\u5DE5\u7A0B JSON");
      return text;
    }
    function referenced(hash) {
      return hash.startsWith("#ref=") || hash.startsWith("#draft=");
    }
    function retain(kind, text) {
      const ref = draft(kind, text, location.hash);
      if (location.hash !== ref) history.replaceState(history.state, "", ref);
      return ref;
    }
    globalThis.QnexHandoff = { share, read, draft, retain, referenced };
  })();

  // ../shared/planning/catalog/furniture/styles.js
  (() => {
    const pickerLabels = {
      en: "Student desks",
      zh: "\u5B66\u751F\u8BFE\u684C",
      fr: "Tables des \xE9l\xE8ves",
      es: "Mesas de alumnos",
      it: "Banchi degli studenti",
      hu: "Tanul\xF3i asztalok",
      ja: "\u751F\u5F92\u7528\u673A",
      ko: "\uD559\uC0DD\uC6A9 \uCC45\uC0C1",
      mn: "\u0421\u0443\u0440\u0430\u0433\u0447\u0438\u0439\u043D \u0448\u0438\u0440\u044D\u044D",
      ar: "\u0637\u0627\u0648\u0644\u0627\u062A \u0627\u0644\u0637\u0644\u0627\u0628"
    };
    const standard = {
      id: "classroom-standard",
      label: {
        en: "Standard classroom",
        zh: "\u901A\u7528\u6559\u5BA4\u53CC\u4EBA\u8BFE\u684C",
        fr: "Salle de classe standard",
        es: "Aula est\xE1ndar",
        it: "Aula standard",
        hu: "Norm\xE1l tanterem",
        ja: "\u6A19\u6E96\u6559\u5BA4",
        ko: "\uC77C\uBC18 \uAD50\uC2E4",
        mn: "\u0415\u0440\u0434\u0438\u0439\u043D \u0430\u043D\u0433\u0438",
        ar: "\u0641\u0635\u0644 \u062F\u0631\u0627\u0633\u064A \u0642\u064A\u0627\u0633\u064A"
      },
      widthMm: 1200,
      depthMm: 550,
      heightMm: 750,
      topColor: "#c99f73",
      colors: { frame: "#829ca9", seat: "#729baa" },
      seatOffsetX: 0.27,
      seatCenterZ: 0.58,
      rearExtent: 0.78
    };
    const smart = {
      id: "smart-classroom-104",
      label: { en: "Smart Classroom 104", zh: "\u57C3\u822A Smart Classroom \u53CC\u4EBA\u8BFE\u684C" },
      widthMm: 1600,
      depthMm: 800,
      heightMm: 764,
      topColor: "#bf9d76",
      seatOffsetX: 0.39,
      seatCenterZ: 0.59,
      rearExtent: 0.825,
      colors: { frame: "#46494b", seat: "#455256", back: "#292d2f" }
    };
    const teacher = {
      id: "teacher-desk-104",
      widthMm: 1450,
      depthMm: 680,
      heightMm: 764,
      topColor: "#bf9d76",
      colors: { frame: "#46494b" }
    };
    const meeting = {
      id: "meeting-table",
      topColor: "#82593f",
      topCenterM: 0.75,
      thicknessM: 0.09,
      colors: { frame: "#69808a", seat: "#68432e" },
      finishes: { bronze: "#75624b", base: "#302b28", stone: "#74604c" },
      maxWidthM: 2.2,
      maxDepthM: 5,
      aisleAllowanceM: 3,
      legInsetM: 0.15
    };
    function roomTable(room) {
      return {
        w: Math.min(meeting.maxWidthM, room.width - meeting.aisleAllowanceM),
        d: Math.min(meeting.maxDepthM, room.depth - meeting.aisleAllowanceM),
        x: room.width / 2,
        z: room.depth / 2 + 0.25
      };
    }
    function classroom(id = standard.id) {
      if (id === smart.id) return smart;
      if (id === standard.id) return standard;
      throw new Error("Unknown classroom furniture: " + id);
    }
    function rows(width3, depth2, first, last) {
      const columns = Math.max(1, Math.floor(width3 / 3.2));
      const count = Math.max(1, Math.floor((depth2 - 2.5) / 2.5));
      const step = count > 1 ? (last - first) / (count - 1) : 0;
      return Array.from({ length: columns * count }, (_, index) => [
        (index % columns + 0.5) * width3 / columns,
        0,
        first + Math.floor(index / columns) * step
      ]);
    }
    globalThis.FurnitureCatalog = { standard, smart, teacher, meeting, classroom, roomTable, rows, pickerLabels };
  })();

  // ../shared/planning/catalog/devices/audio/ebs630.json
  var ebs630_default = {
    modelId: "qnex.ebs-630",
    label: "EBS-630",
    electrical: { ratedPowerW: 60, lowImpedance: { ohms: 8, powerW: 60 } },
    electricalSource: "Manufacturer specification, AES rating and nominal impedance, verified 2026-12-19",
    dimensions: null,
    nominalCoverageDegrees: 110,
    grilleDiameterMm: 235,
    visualSource: "Existing LCS ceiling loudspeaker rendering. Grille diameter is a drawing dimension.",
    portDefs: []
  };

  // src/domain/audio-labels.js
  var { lowImpedance, ratedPowerW } = ebs630_default.electrical;
  var ceilingSpec = (lang) => lang === "zh" ? `\u5B9A\u963B ${lowImpedance.ohms} \u03A9\uFF0F\u53EA \xB7 ${ratedPowerW} W` : `Low impedance \xB7 ${lowImpedance.ohms} \u03A9 per speaker \xB7 ${ratedPowerW} W`;
  var ceilingLabel = (lang) => lang === "zh" ? "\u5438\u9876\u97F3\u7BB1" : "Ceiling speaker";
  var amplifierLabel = (lang) => lang === "zh" ? "\u56DB\u901A\u9053\u529F\u653E" : "4-channel amplifier";
  function audioText(value, lang = globalThis.document?.documentElement.lang?.split("-")[0]) {
    if (typeof value !== "string") return value;
    return value.replace(/(?:(?:qnex|takstar|得胜)[. ]+)?ebs-?630/gi, ceilingLabel(lang)).replace(/(?:(?:takstar|得胜)[. ]+)?eka-?415/gi, amplifierLabel(lang)).replace(/(?:(?:takstar|得胜)[. ]+)?fe-?224n/gi, lang === "zh" ? "\u53CD\u9988\u6291\u5236\u5668" : "Feedback suppressor");
  }
  function audioQuoteFields(model) {
    const customerModel = audioText(model, "en");
    if (customerModel === model) return {};
    const speaker = customerModel === ceilingLabel("en");
    return { customerModel, customerProduct: customerModel, customerDescription: speaker ? ceilingSpec("en") : "One loudspeaker per amplifier output. Verify the gain and limiter settings on site." };
  }
  function customerBom(report, lang) {
    return {
      ...report,
      lines: report.lines.map((line) => ({ ...line, ...audioQuoteFields(line.model), model: audioText(line.model, lang) })),
      tables: report.tables.map((table) => ({ ...table, rows: table.rows.map((row) => row.map((cell) => audioText(cell, lang))) }))
    };
  }

  // src/domain/bom.js
  var requiresA3006 = (count) => count > S210_DIRECT_HOST_CAPACITY && count <= S210_MAX_COUNT;
  function getBomDecisions({
    showTeacherCam,
    showStudentCam,
    teacherCameraModel,
    studentCameraModel,
    activeStudentQty,
    teacherRole,
    studentRole,
    roomArea,
    showS210,
    s210s,
    showSpeakers,
    speakers,
    roomLength,
    coverage
  }) {
    const cameraBomLines = [
      ...showTeacherCam ? [{ model: teacherCameraModel, role: teacherRole, quantity: 1 }] : [],
      ...showStudentCam ? [{ model: studentCameraModel, role: studentRole, quantity: activeStudentQty }] : []
    ];
    const totalCameraQty = cameraBomLines.reduce((total, line) => total + line.quantity, 0);
    const needsCameraPoEExpansion = totalCameraQty > 3;
    const needsA3006 = showS210 && requiresA3006(s210s.length);
    const needsFeedbackSuppressor = false;
    const needsFeedbackMicCountReview = false;
    const activeS210CoverageTarget = s210s.length <= 2 ? { best: 80, limit: 95 } : { best: 75, limit: 85 };
    const s210CoverageUnmet = showS210 && s210s.length > 0 && (coverage.best < activeS210CoverageTarget.best || coverage.limit < activeS210CoverageTarget.limit);
    const s210OverCapacity = showS210 && s210s.length > S210_MAX_COUNT;
    const needsPs610AmpReview = showSpeakers && speakers.length > 0;
    return {
      cameraBomLines,
      totalCameraQty,
      needsCameraPoEExpansion,
      needsFeedbackSuppressor,
      needsA3006,
      needsFeedbackMicCountReview,
      activeS210CoverageTarget,
      s210CoverageUnmet,
      s210OverCapacity,
      needsPs610AmpReview
    };
  }

  // ../shared/planning/room-scheduler.js
  (function(root) {
    const isTiered = (width3, depth2, namedHall = false) => width3 > 0 && depth2 > 0 && (namedHall || width3 > 15 || depth2 > 15);
    function forRoom(width3, depth2, namedHall = false, doorSide = "right") {
      if (!isTiered(width3, depth2, namedHall)) return null;
      const left = doorSide === "left";
      const doorCenter = Math.min(1.45, depth2 * 0.2);
      return {
        id: "cpl50",
        model: "CPL50",
        x: left ? 0 : width3,
        y: doorCenter + 1.14,
        mountHeight: 1.38,
        wallSide: left ? "left" : "right"
      };
    }
    const label = (lang) => lang === "zh" ? "CPL50 \xB7 \u6559\u5BA4\u9884\u7EA6\u5C4F" : "CPL50 \xB7 Room Scheduler";
    root.RoomScheduler = { forRoom, isTiered, label };
  })(globalThis);

  // ../shared/planning/tiered-seating.js
  (function() {
    function hallLayout2({ width: width3, depth: depth2, height: height3 = 3 }) {
      if (!RoomScheduler.isTiered(width3, depth2) || width3 < 4 || width3 > 30 || depth2 < 5 || depth2 > 50) return null;
      const start = Math.min(3.25, depth2 * 0.34);
      const pitch = Math.min(1.5, (depth2 - start - 1.6) / 2);
      const rows = Math.max(2, 1 + Math.floor((depth2 - 2.15 - start) / pitch));
      const rise = Math.min(0.115, Math.max(0, height3 - 2.22) / (rows - 1));
      const bank = Math.max(1, Math.floor((width3 / 2 - 1.35) / 1.03));
      const tiers = [], seats = [];
      for (let row = 0; row < rows; row++) {
        const z = start + row * pitch, top = 0.02 + row * rise;
        tiers.push({ start: z, end: row === rows - 1 ? depth2 : z + pitch, top });
        for (let column = 0; column < bank * 2; column++) {
          const side = column < bank ? -1 : 1;
          const index = column < bank ? bank - column - 1 : column - bank;
          const x = width3 / 2 + side * (0.71 + (0.5 + index) * (width3 / 2 - 1.1) / bank);
          seats.push({ row, column, x, y: z + pitch * 0.47, rise: top });
        }
      }
      return { tiers, seats, bank, rows };
    }
    globalThis.TieredSeating = { hallLayout: hallLayout2 };
  })();

  // ../shared/planning/lecture-hall.js
  var tieredRoom = ({ width: width3, depth: depth2 }) => RoomScheduler.isTiered(width3, depth2);
  var hallLayout = TieredSeating.hallLayout;
  var WALL_BASE_DEPTH = 0.08;
  var FIRST_ROW = 3;
  var REAR_CLEARANCE = 0.6;
  function furniturePositions({ width: width3, depth: depth2 }, rearExtent) {
    const last = depth2 - WALL_BASE_DEPTH / 2 - REAR_CLEARANCE - rearExtent;
    return FurnitureCatalog.rows(width3, depth2, FIRST_ROW, last);
  }
  function listeningLayout(room, hall = hallLayout(room)) {
    if (hall) return hall;
    if (!(room.width >= 4 && room.width <= 30 && room.depth >= 5 && room.depth <= 50)) return null;
    const bank = Math.max(1, Math.floor(room.width / 3.2));
    const style = FurnitureCatalog.classroom(room.furnitureStyle);
    const tables = furniturePositions(room, style.rearExtent);
    return { rows: tables.length / bank, bank, seats: tables.flatMap(([x, , z], i) => [-style.seatOffsetX, style.seatOffsetX].map((offset, j) => ({ x: x + offset, y: z + style.seatCenterZ, rise: 0, row: Math.floor(i / bank), column: i % bank * 2 + j }))) };
  }
  function arrivals(seat, main, fill) {
    const distance2 = (speaker) => Math.hypot(seat.x - speaker.x, seat.y - speaker.depth, seat.rise + 1.2 - speaker.height);
    const primary = distance2(main), secondary = distance2(fill);
    const lead = (primary - secondary) / 0.343;
    return { primary, secondary, lead, low: Math.max(0, lead + 5), high: Math.max(0, lead + 10) };
  }
  function zonePairs(speakers, width3, right) {
    return speakers.filter((s) => s.x >= width3 / 2 === right).sort((a, b) => a.depth - b.depth).filter((s, i, all) => !i || s.depth > all[i - 1].depth + 0.01);
  }
  function acousticReview(room, speakers) {
    const hall = listeningLayout(room);
    const zones = [false, true].map((side) => zonePairs(speakers, room.width, side));
    const lateral = room.width > 18 && zones.every((group) => group.some((s) => s.mount === "side-wall"));
    let maxDifference = 0;
    for (const [side, group] of zones.entries()) {
      for (const fill of group.slice(1)) {
        for (const seat of hall?.seats || []) {
          if (seat.x >= room.width / 2 !== Boolean(side)) continue;
          const { primary, secondary } = arrivals(seat, group[0], fill);
          maxDifference = Math.max(maxDifference, primary - secondary);
        }
      }
    }
    return { lateral, maxDifference, delay: zones.some((group) => group.length > 1) && (room.depth > 18 || maxDifference >= 10) };
  }
  var routingOptions = {
    unknown: ["\u5F85\u6838\u5B9E\u5206\u533A\u63A5\u7EBF\u4E0E\u5EF6\u65F6\u80FD\u529B", "Verify zone routing and delay capability"],
    shared: ["\u5171\u7528\u8F93\u51FA\uFF0C\u5148\u590D\u6838\u5206\u533A\u63A5\u7EBF", "Shared output: review zone wiring first"],
    available: ["\u5DF2\u786E\u8BA4\u72EC\u7ACB\u5EF6\u65F6\u8F93\u51FA\uFF0C\u53EF\u590D\u7528", "Confirmed independent delay outputs: reuse existing processing"],
    required: ["\u5DF2\u786E\u8BA4\u9700\u8865\u507F\u4E14\u6709\u72EC\u7ACB\u5206\u533A\uFF0C\u73B0\u6709\u8F93\u51FA\u65E0\u5EF6\u65F6\uFF1A\u5DE5\u7A0B\u9009\u914D\u591A\u901A\u9053 DSP", "Compensation confirmed; separate zones without delay: review an optional multichannel DSP"]
  };
  function reviewNotes(review, route, zh) {
    if (!review) return [];
    const notes = [];
    if (review.delay) {
      const path = review.maxDifference.toFixed(1);
      const ms = (review.maxDifference / 0.343).toFixed(1);
      const wiring = Object.hasOwn(routingOptions, route) ? routingOptions[route] : routingOptions.unknown;
      notes.push((zh ? `\u524D\u540E\u533A\u5EF6\u65F6\u590D\u6838\u3002\u793A\u610F\u5E2D\u4F4D\u7684\u6700\u5927\u58F0\u7A0B\u5DEE ${path} m\uFF08${ms} ms\uFF09\u3002\u8BF7\u5728\u8986\u76D6\u4EA4\u754C\u5B9E\u6D4B\u3002` : `Review main/fill delay. Maximum modelled seat path difference: ${path} m (${ms} ms). Measure the coverage overlap. `) + wiring[zh ? 0 : 1]);
    }
    if (review.lateral) notes.push(zh ? "\u8D85\u5BBD\u5385\u5DE6\u53F3\u4FA7\u5899\u6269\u58F0\uFF1A\u590D\u6838\u6307\u5411\u3001\u4E0B\u503E\u548C\u7535\u5E73\uFF0C\u8BC4\u4F30\u4E2D\u533A\u8865\u58F0\uFF1B\u7EDF\u4E00\u5EF6\u65F6\u65E0\u6CD5\u5BF9\u9F50\u4E24\u4FA7\u542C\u4F17\u3002" : "Wide hall with opposing side-wall speakers: review aiming, tilt, level and centre fill. One delay cannot align both sides.");
    return notes;
  }

  // ../shared/planning/catalog/devices/audio/ps610.json
  var ps610_default = {
    modelId: "qnex.ps610",
    label: "PS610",
    brand: "Q-NEX",
    aliases: ["BS-280B"],
    measurement: "specified",
    dimensions: { widthMm: 289, heightMm: 417, depthMm: 255 },
    dimensionSource: "PS610 English manual (BS-280B), page 1, Mechanical and Three View. Cabinet dimensions, excluding mounting hardware.",
    defaultColor: "#191919",
    manufacturerFinishes: ["white", "black"],
    electrical: {
      ratedPowerW: 60,
      maxPowerW: 90,
      lowImpedance: { ohms: 8, powerW: 60 },
      lineTaps: {
        "100V": { watts: [7.5, 15, 30, 60], ohms: [1300, 667, 333, 167] },
        "70V": { watts: [3.75, 7.5, 15, 30, 60], ohms: [1300, 667, 333, 167, 83] }
      },
      connection: "Two binding posts, banana plug compatible. Red positive and black negative on the physical product."
    },
    acoustics: {
      frequencyResponseHz: [80, 6500],
      sensitivity: { dBSPL: 89, distanceM: 1, powerW: 1 },
      soundPressureLevel: { dBSPL: 107, distanceM: 1, powerW: 60 },
      dispersion: { degrees: 75, frequencyHz: 1e3, levelDB: -6 },
      wooferDiameterInches: 8,
      tweeterDiameterInches: 1
    },
    mechanical: {
      netWeightKg: 6.24,
      enclosureMaterial: "HIPS",
      grilleMaterial: "Powder-coated iron mesh"
    },
    mount: {
      bracketHeightMm: 425,
      wallAnchorSize: "M8",
      estimatedWallClearanceMm: 65,
      verticalAnchorSpacingMm: 291
    },
    environment: {
      operatingTemperatureC: [-25, 55],
      storageTemperatureC: [-40, 70],
      relativeHumidityPercentExclusiveMax: 95
    },
    packing: {
      innerBoxUnits: 1,
      innerBoxSizeCm: [36, 34, 50],
      outerBoxUnits: 2,
      outerBoxSizeCm: [69.5, 37.5, 52.5],
      outerBoxGrossWeightKg: 17
    },
    source: {
      file: "Blogs/Product/Hardware/AudioSystem/PassiveSpeaker/PS610  \u82F1\u6587\u8BF4\u660E\u4E66.pdf",
      page1: "Electrical, mechanical and environmental tables; dimensioned three-view; crossover and tap schematic.",
      page2: "SPL versus frequency, impedance and polar plots; binding posts and adjustable bracket installation."
    },
    portDefs: []
  };

  // ../shared/planning/catalog/devices/audio/ps610.js
  var modelNames3 = new Set([ps610_default.modelId, ps610_default.label, ...ps610_default.aliases].map((name) => name.toLowerCase()));
  function isPS610Model(nameOrId) {
    return typeof nameOrId === "string" && modelNames3.has(nameOrId.trim().toLowerCase());
  }
  var width2 = ps610_default.dimensions.widthMm / 1e3;
  var height2 = ps610_default.dimensions.heightMm / 1e3;
  var depth = ps610_default.dimensions.depthMm / 1e3;
  var bodyBackM = ps610_default.mount.estimatedWallClearanceMm / 1e3;
  var ps610Mount = Object.freeze({ bodyBackM, frontM: bodyBackM + depth });

  // src/domain/reinforcement.js
  var EBS630 = ebs630_default.label;
  var ceilingRadius = (height3, rise = 0) => Math.max(0, height3 - rise - 1.2) * Math.tan(ebs630_default.nominalCoverageDegrees * Math.PI / 360);
  function audioProfile(room, options = {}, model = "NDP600") {
    const ceiling = options.speakerModel === EBS630;
    const compatible = ["NDP200", "NDP600", "NMP311"].includes(model);
    const wireless = ceiling || compatible && (options.pickupMode ? options.pickupMode === "wireless" : tieredRoom(room));
    const studentPickup = wireless && options.studentPickup === true;
    const count = options.studentCount;
    return {
      ...options,
      speakerModel: isPS610Model(options.speakerModel) ? ps610_default.label : options.speakerModel ?? ps610_default.label,
      pickupMode: wireless ? "wireless" : "distributed",
      studentPickup,
      studentCount: studentPickup && Number.isInteger(count) && count >= 1 && count <= S210_A3006_CAPACITY ? count : null,
      d90: wireless || compatible && Boolean(options.d90)
    };
  }
  function stageMics(width3, depth2) {
    return [0.32, 0.68].map((fraction, id) => ({ id, x: width3 * fraction, y: Math.min(2, depth2 * 0.23), facing: "up", label: "S" + (id + 1) }));
  }
  function ceilingCoverage(room, speakers) {
    const seats = listeningLayout(room)?.seats || [];
    const missed = seats.filter((seat) => !speakers.some((p) => Math.hypot(p.x - seat.x, (p.depth ?? p.y) - seat.y) <= ceilingRadius(p.height ?? room.height, seat.rise)));
    return {
      total: seats.length,
      missed,
      columns: new Set(speakers.map((s) => s.x)).size,
      rows: new Set(speakers.map((s) => s.depth ?? s.y)).size
    };
  }
  function ceilingGrid(room) {
    const { width: width3, depth: depth2, height: height3 } = room;
    const hall = hallLayout(room);
    const seats = listeningLayout(room, hall)?.seats || [];
    if (!seats.length) return [];
    const start = hall?.tiers[0].start ?? Math.max(0, Math.min(...seats.map((s) => s.y)) - 1.2);
    const span = depth2 - start;
    let best = [], bestMiss = Infinity;
    for (let count = 2; count <= 100; count += 2) {
      const shapes = [];
      for (let rows = 1; rows <= count / 2; rows++) if (count % (2 * rows) === 0) {
        const cols = count / rows;
        shapes.push({ rows, cols, aspect: Math.abs(Math.log(width3 / cols / (span / rows))) });
      }
      shapes.sort((a, b) => a.aspect - b.aspect);
      for (const { rows, cols } of shapes) {
        let missed = 0;
        for (const s of seats) {
          const col = Math.min(cols - 1, Math.max(0, Math.floor(s.x / width3 * cols)));
          const row = Math.min(rows - 1, Math.max(0, Math.floor((s.y - start) / span * rows)));
          if (Math.hypot(s.x - (col + 0.5) * width3 / cols, s.y - start - (row + 0.5) * span / rows) > ceilingRadius(height3, s.rise)) missed++;
          if (missed >= bestMiss) break;
        }
        if (missed >= bestMiss) continue;
        bestMiss = missed;
        best = Array.from({ length: count }, (_, id) => {
          const left = Math.floor(id % cols / 2), col = id % 2 ? cols - 1 - left : left;
          return {
            id,
            model: EBS630,
            mount: "ceiling",
            direction: "down",
            x: (col + 0.5) * width3 / cols,
            y: start + (Math.floor(id / cols) + 0.5) * span / rows,
            height: height3
          };
        });
        if (!missed) return best;
      }
    }
    return best;
  }
  function reinforcementLayout(room, model, preset) {
    if (model === EBS630) return ceilingGrid(room);
    const { width: width3, depth: depth2, height: height3 } = room;
    if (preset !== "hall26x15") return buildSpeakerLayout(width3, depth2, void 0, room.displaySize);
    const pair = (y, mount, direction, fraction) => [fraction, 1 - fraction].map((f) => ({
      x: width3 * f,
      y,
      mount,
      direction: direction || (f < 0.5 ? "right" : "left"),
      model: model ?? ps610_default.label,
      height: mount === "rear-overhead" ? height3 - 0.35 : Math.min(2.5, height3 - 0.3)
    }));
    return [
      ...pair(0.08, "front-wall", "rear", 0.27),
      ...pair(depth2 * 0.32, "side-wall", null, 0),
      ...pair(depth2 * 0.65, "side-wall", null, 0),
      ...pair(depth2 - 0.65, "rear-overhead", "front", 0.27)
    ].map((point, id) => ({ ...point, id }));
  }

  // src/domain/student-pickup.js
  function assessStudentPickup(room, mics) {
    let best = 0, limit = 0;
    const seats = (listeningLayout(room)?.seats || []).map((seat) => {
      let range = Infinity;
      for (const mic2 of mics) range = Math.min(range, requiredS210Range(seat.x, seat.y, mic2));
      const status = range <= s210BestRange ? "best" : range <= s210LimitRange ? "limit" : "miss";
      if (status === "best") best++;
      if (status !== "miss") limit++;
      return { ...seat, status };
    });
    return { total: seats.length, best, limit, seats };
  }
  function candidates({ width: width3, depth: depth2 }, seats) {
    const columns = /* @__PURE__ */ new Set();
    for (let n = 1; n <= Math.min(S210_A3006_CAPACITY, Math.ceil(width3 / 3) + 1); n++) {
      for (let i = 0; i < n; i++) columns.add(width3 * ((i + 0.5) / n));
    }
    const positions = [];
    const front = Math.ceil((seats[0].y - 0.75) * 2) / 2;
    const rear = depth2 - 0.3;
    for (let y = front; y < rear + 0.5; y += 0.5) {
      for (const x of columns) {
        const point = { x, y: Math.min(y, rear), facing: "up" };
        const hits = [];
        for (let i = 0; i < seats.length; i++) {
          const seat = seats[i];
          if (Math.abs(point.y - seat.y) > s210LimitRange || Math.abs(x - seat.x) > s210LimitRange) continue;
          const range = requiredS210Range(seat.x, seat.y, point);
          if (range <= s210LimitRange) hits.push({ i, range });
        }
        positions.push({ point, hits });
      }
    }
    const useful = positions.filter((p) => p.hits.some((hit) => hit.range <= s210BestRange));
    return useful.length >= S210_A3006_CAPACITY ? useful : positions;
  }
  function bestAddition(options, chosen, total) {
    const current = new Float64Array(total).fill(Infinity);
    for (const mic2 of chosen) {
      for (const { i, range } of mic2.hits) current[i] = Math.min(current[i], range);
    }
    let winner, best = -1, limit = -1, margin = -1, spacing = -1;
    for (const candidate of options) {
      if (chosen.includes(candidate)) continue;
      let extraBest = 0, extraLimit = 0, extraMargin = 0;
      for (const { i, range } of candidate.hits) {
        if (range >= current[i]) continue;
        if (range <= s210BestRange && current[i] > s210BestRange) extraBest++;
        if (current[i] > s210LimitRange) extraLimit++;
        extraMargin += Math.min(s210LimitRange, current[i]) - range;
      }
      if (extraBest < best || extraBest === best && extraLimit < limit) continue;
      const sameCoverage = extraBest === best && extraLimit === limit;
      if (sameCoverage && extraMargin < margin - 1e-8) continue;
      let separation = Infinity;
      for (const { point } of chosen) {
        const dx = candidate.point.x - point.x, dy = candidate.point.y - point.y;
        separation = Math.min(separation, dx * dx + dy * dy);
      }
      if (sameCoverage && extraMargin <= margin + 1e-8 && separation <= spacing) continue;
      winner = candidate;
      best = extraBest;
      limit = extraLimit;
      margin = extraMargin;
      spacing = separation;
    }
    return winner;
  }
  function search(room) {
    const seats = listeningLayout(room)?.seats;
    if (!seats?.length) return { recommended: 0, layouts: [[]] };
    const options = candidates(room, seats);
    const chosen = [], layouts = [[]];
    let recommended = 0;
    for (let n = 1; n <= S210_A3006_CAPACITY; n++) {
      chosen.push(bestAddition(options, chosen, seats.length));
      for (let pass = 0; pass < 2 && n > 1; pass++) {
        let changed = false;
        for (let i = 0; i < n; i++) {
          const next = bestAddition(options, chosen.filter((_, j) => i !== j), seats.length);
          if (next !== chosen[i]) changed = true;
          chosen[i] = next;
        }
        if (!changed) break;
      }
      const points = chosen.map((c) => c.point).sort((a, b) => a.y - b.y || a.x - b.x);
      layouts.push(points);
      if (!recommended && seats.every((s) => points.some((p) => requiredS210Range(s.x, s.y, p) <= s210BestRange))) {
        recommended = n;
      }
    }
    return { recommended: recommended || S210_A3006_CAPACITY, layouts };
  }
  var lastKey;
  var lastSearch;
  function planStudentPickup(room, fixedCount = null) {
    if (fixedCount !== null && (!Number.isInteger(fixedCount) || fixedCount < 1 || fixedCount > S210_A3006_CAPACITY)) {
      throw new RangeError("Invalid student S210 count");
    }
    const { width: width3, depth: depth2, height: height3, furnitureStyle } = room;
    const key2 = JSON.stringify([width3, depth2, height3, furnitureStyle]);
    if (lastKey !== key2) {
      lastSearch = search(room);
      lastKey = key2;
    }
    const { recommended, layouts } = lastSearch;
    const count = fixedCount ?? recommended;
    const stage = stageMics(width3, depth2);
    const points = layouts[count] || Array.from({ length: count }, (_, i) => ({ x: width3 * (i + 0.5) / count, y: depth2 * 0.75, facing: "up" }));
    const mics = stage.concat(points.map((point, i) => {
      const id = stage.length + i;
      return { ...point, id, label: "S" + (id + 1) };
    }));
    return { mics, recommended, coverage: assessStudentPickup(room, mics) };
  }

  // src/domain/audio-plan.js
  var AUDIO_POLICY_VERSION = "2026-12-19";
  var BUILTIN_AMP_MODELS = ["NDP600", "NDP200", "NMP311", "SL100"];
  var emptyAudioConfig = () => ({ useBuiltInAmp: true, amplifier: {}, feedback: {} });
  function confirmedEquipment(item, requiredCapacity) {
    return item?.confirmed === true && typeof item.model === "string" && item.model.trim().length > 0 && typeof item.notes === "string" && item.notes.trim().length > 0 && Number.isInteger(item.capacity) && item.capacity >= requiredCapacity;
  }
  function minimumPickup(width3, depth2) {
    if (![width3, depth2].every((n) => Number.isFinite(n) && n > 0)) return null;
    const layout = buildS210Layout(width3, depth2, []);
    const coverage = calculateS210Coverage(layout, width3, depth2);
    const target = layout.length <= 2 ? { best: 80, limit: 95 } : { best: 75, limit: 85 };
    return {
      count: layout.length,
      coverage,
      unmet: coverage.best < target.best || coverage.limit < target.limit
    };
  }
  function evaluateAudioPlan({
    width: width3,
    depth: depth2,
    s210s,
    s210Count = s210s?.length,
    stageCount = S210_DIRECT_HOST_CAPACITY,
    speakerCount,
    qnexModel = "NDP600",
    speakers = [],
    height: height3 = 3,
    furnitureStyle,
    audioConfig = {},
    minimum = audioConfig.pickupMode === "wireless" ? null : minimumPickup(width3, depth2)
  }) {
    const largeRoom = width3 * depth2 > 150;
    const hasBuiltIn = BUILTIN_AMP_MODELS.includes(qnexModel) && audioConfig.useBuiltInAmp !== false;
    const builtInSpeakers = hasBuiltIn && speakerCount <= 4 && !(largeRoom && speakerCount <= 2) ? Math.min(2, speakerCount) : 0;
    const externalSpeakers = speakerCount - builtInSpeakers;
    const amplifierRequired = externalSpeakers > 0;
    const wireless = audioConfig.pickupMode === "wireless";
    const studentPickup = wireless && audioConfig.studentPickup === true;
    const room = { width: width3, depth: depth2, height: height3, furnitureStyle };
    let studentRecommended = 0, studentCoverage = null;
    if (studentPickup && s210Count !== 0) {
      const count = s210Count == null ? audioConfig.studentCount : s210Count - stageCount;
      const fixed = Number.isInteger(count) && count > 0 && count <= S210_A3006_CAPACITY;
      const studentPlan = planStudentPickup(room, fixed ? count : null);
      studentRecommended = studentPlan.recommended;
      s210Count ?? (s210Count = studentPlan.mics.length);
      const deployed = s210s ?? studentPlan.mics.slice(0, s210Count);
      studentCoverage = s210s || s210Count !== studentPlan.mics.length ? assessStudentPickup(room, deployed) : studentPlan.coverage;
    }
    s210Count ?? (s210Count = wireless ? stageCount : 0);
    const reviewCoverage = studentCoverage && (!studentCoverage.total || studentCoverage.best < studentCoverage.total);
    const belowMinimum = !wireless && s210Count > 0 && s210Count < minimum?.count;
    const amplifierProvided = amplifierRequired && confirmedEquipment(audioConfig.amplifier, externalSpeakers || 1);
    const amplifierQuantity = amplifierRequired ? Math.max(1, Math.ceil(externalSpeakers / 4)) : 0;
    const mounts = speakers.slice(0, speakerCount).map((p, i) => p.mount ? { ...p, depth: p.depth ?? p.y } : { ...speakerMount({ width: width3, depth: depth2 }, p, i, speakers.length), height: Math.min(2.5, height3 - 0.3) });
    const review = acousticReview(room, mounts.filter((s) => s.mount !== "ceiling"));
    const model = audioConfig.speakerModel || "PS610";
    const ceiling = model === EBS630 ? ceilingCoverage(room, mounts) : null;
    const amplifierLoads = Array.from({ length: amplifierQuantity }, (_, i) => Math.min(4, externalSpeakers - i * 4));
    return {
      review,
      model,
      ceiling,
      amplifierLoads,
      wireless,
      d90: Boolean(audioConfig.d90 || wireless),
      miniMixer: qnexModel === "NDP200" && Boolean(audioConfig.d90 || wireless),
      policyVersion: AUDIO_POLICY_VERSION,
      minimum,
      actualCount: s210Count,
      studentPickup,
      studentCoverage,
      studentRecommended,
      stageCount: wireless ? Math.min(stageCount, s210Count) : 0,
      reviewSuggested: !wireless && s210Count > 0 && minimum?.count >= 4,
      suggestedCount: !wireless && minimum ? Math.min(S210_MAX_COUNT, minimum.count + 2) : null,
      belowMinimum,
      engineeringReview: belowMinimum || s210Count >= S210_MAX_COUNT || Boolean(reviewCoverage) || Boolean(ceiling && (!ceiling.total || speakerCount && ceiling.missed.length)) || !wireless && !!minimum && (minimum.unmet || minimum.count >= S210_MAX_COUNT),
      a3006Required: requiresA3006(s210Count),
      overCapacity: s210Count > S210_MAX_COUNT,
      amplifierRequired,
      amplifierQuantity,
      amplifierProvided,
      purchaseAmplifiers: amplifierProvided ? 0 : amplifierQuantity,
      // Retain the legacy CLI result shape. S210 is exclusively a recording
      // input, so its presence never triggers a local PA feedback processor.
      feedbackRequired: false,
      feedbackProvided: false,
      purchaseFeedback: 0,
      feedbackDeclarationInvalid: false,
      builtInSpeakers,
      externalSpeakers,
      amplifierDeclarationInvalid: amplifierRequired && audioConfig.amplifier?.confirmed === true && !amplifierProvided
    };
  }
  function audioEquipmentSummary(plan, lang = "en") {
    const speakers = plan.builtInSpeakers + plan.externalSpeakers;
    const items = [
      speakers && `${audioText(plan.model, lang)} \xD7${speakers}`,
      plan.d90 && "D90 \xD71",
      plan.miniMixer && "4-Channel Mini Line Mixer \xD71",
      plan.actualCount && `S210 \xD7${plan.actualCount}`,
      plan.a3006Required && "A3006 \xD71",
      plan.purchaseAmplifiers && `${amplifierLabel(lang)} \xD7${plan.purchaseAmplifiers}`
    ].filter(Boolean);
    return items.length ? (lang === "zh" ? "\u5FC5\u914D\u91C7\u8D2D\u3000" : "Required purchases \xB7 ") + items.join(" \xB7 ") : "";
  }
  function ceilingWarning(plan, lang = "en") {
    if (!plan.ceiling) return "";
    if (!plan.ceiling.total) return lang === "zh" ? "\u5F53\u524D\u5C3A\u5BF8\u6CA1\u6709\u53EF\u9A8C\u8BC1\u7684\u5EA7\u4F4D\u5E03\u5C40\uFF0C\u9700\u63D0\u4F9B\u5EA7\u4F4D\u56FE\u540E\u8BA1\u7B97\u3002" : "Provide a seating plan to size loudspeakers for these dimensions.";
    const missing = plan.ceiling.missed.length;
    if (!missing || !(plan.builtInSpeakers + plan.externalSpeakers)) return "";
    return lang === "zh" ? `\u6709 ${missing} \u4E2A\u5EA7\u4F4D\u672A\u8986\u76D6\uFF0C\u8BF7\u590D\u6838\u97F3\u7BB1\u5E03\u70B9\u53CA\u5B89\u88C5\u9AD8\u5EA6\u3002` : `${missing} seats outside coverage. Review speaker positions and mounting heights.`;
  }
  function audioPlanNotes(plan, config = {}, lang = "en") {
    const zh = lang === "zh", notes = [];
    if (plan.d90) notes.push(zh ? "D90 \u6559\u5E08\u8170\u5305\u9EA6\u4E0E\u5B66\u751F\u624B\u6301\u9EA6\u7528\u4E8E\u73B0\u573A\u6269\u58F0\u548C\u5F55\u64AD\u3002" : "The D90 teacher bodypack and student handheld feed local PA and recording.");
    if (plan.actualCount) notes.push(zh ? "S210 \u4EC5\u9001\u5F55\u64AD\uFF0C\u5F55\u64AD\u62FE\u97F3\u4FE1\u53F7\u4E0D\u63A5\u5165\u672C\u5730\u6269\u58F0\u3002" : "S210 microphones feed recording only. Keep their signal out of local PA.");
    if (plan.studentCoverage) {
      const { total, best, limit } = plan.studentCoverage;
      const stage = plan.stageCount;
      const students = plan.actualCount - stage;
      notes.push(zh ? `S210 \u8BB2\u53F0 ${stage} \u6839\uFF0C\u5B66\u751F\u533A ${students} \u6839\uFF0C\u5408\u8BA1 ${plan.actualCount} \u6839\u3002` : `S210 recording microphones on stage ${stage}, in student seating ${students}, total ${plan.actualCount}.`);
      if (total) notes.push(zh ? `\u5B66\u751F\u533A\u63A8\u8350 ${plan.studentRecommended} \u6839\u3002\u6700\u4F73\u8303\u56F4 ${best}/${total} \u5E2D\uFF0C\u4EC5\u5728\u6781\u9650\u8303\u56F4 ${limit - best} \u5E2D\uFF0C\u672A\u8986\u76D6 ${total - limit} \u5E2D\u3002` : `Recommended for student seating: ${plan.studentRecommended}. Best range ${best}/${total} seats, limit only ${limit - best}, outside range ${total - limit}.`);
      else notes.push(zh ? "\u7F3A\u5C11\u6709\u6548\u5EA7\u4F4D\u6570\u636E\uFF0C\u65E0\u6CD5\u6838\u7B97\u5B66\u751F\u533A\u8986\u76D6\u3002" : "No valid seating layout is available to assess student pickup.");
      if (plan.engineeringReview) notes.push(zh ? "\u5DF2\u8FBE\u5BB9\u91CF\u4E0A\u9650\u6216\u672A\u80FD\u786E\u8BA4\u5168\u90E8\u5EA7\u4F4D\u5904\u4E8E\u6700\u4F73\u8303\u56F4\uFF0C\u8BF7\u5DE5\u7A0B\u590D\u6838\u3002" : "Engineering review required. Capacity reached or best coverage unconfirmed for some seats.");
      notes.push(zh ? "\u8986\u76D6\u6309\u5E73\u9762\u51E0\u4F55\u4F30\u7B97\uFF0C\u9700\u73B0\u573A\u590D\u6838\u5B89\u88C5\u9AD8\u5EA6\u3001\u6DF7\u54CD\u3001\u566A\u58F0\u4E0E\u6E05\u6670\u5EA6\u3002" : "Coverage is a floor projection. Verify mounting height, reverberation, noise and intelligibility on site.");
    }
    if (plan.miniMixer) notes.push(zh ? "\u9E45\u9888\u9EA6\u5E95\u5EA7\u4E0E D90 \u63A5\u6536\u673A \u2192 \u56DB\u901A\u9053\u7EBF\u8DEF\u6DF7\u97F3\u5668 \u2192 NMP311 MIC IN\u3002" : "Gooseneck base and D90 receiver \u2192 four-channel line mixer \u2192 NMP311 MIC IN.");
    if (plan.ceiling) notes.push(ceilingSpec(lang));
    const gap = ceilingWarning(plan, lang);
    if (gap) notes.push(gap);
    if (plan.ceiling?.total) {
      const { total, missed, columns, rows } = plan.ceiling;
      if (columns && rows && columns * rows === plan.builtInSpeakers + plan.externalSpeakers) notes.push(zh ? `\u6A2A\u5411 ${columns} \u5217 \xD7 \u7EB5\u6DF1 ${rows} \u6392\uFF0C\u6309\u5404\u6392\u5EA7\u4F4D\u6807\u9AD8\u8BA1\u7B97\u3002` : `${columns} across \xD7 ${rows} rows, sized for the elevation of each seating row.`);
      notes.push(zh ? `\u5438\u9876\u97F3\u7BB1\u6807\u79F0 ${ebs630_default.nominalCoverageDegrees}\xB0\uFF0C\u5750\u59FF\u8033\u9AD8 1.2 m\u3002\u51E0\u4F55\u8986\u76D6 ${total - missed.length}/${total} \u5EA7\uFF1B\u73B0\u573A\u590D\u6838\u58F0\u538B\u548C\u6E05\u6670\u5EA6\u3002` : `Ceiling speaker nominal ${ebs630_default.nominalCoverageDegrees}\xB0 cone, seated ear height 1.2 m. Geometric coverage ${total - missed.length}/${total} seats; verify SPL and intelligibility on site.`);
    }
    if (!plan.wireless && plan.actualCount > 0 && plan.minimum) {
      notes.push(zh ? `S210\uFF1A\u7B97\u6CD5\u6700\u4F4E ${plan.minimum.count} \u652F\uFF1B\u5F53\u524D\u91C7\u7528 ${plan.actualCount} \u652F\u3002` : `S210: calculated minimum ${plan.minimum.count}; selected ${plan.actualCount}.`);
      if (plan.reviewSuggested && plan.suggestedCount > plan.minimum.count) notes.push(zh ? `\u5EFA\u8BAE\u4EBA\u5DE5\u6BD4\u8F83 ${plan.minimum.count} \u4E0E ${plan.suggestedCount} \u652F\u65B9\u6848\uFF1B\u589E\u52A0\u6570\u91CF\u987B\u7ECF\u4E1A\u52A1\u786E\u8BA4\u3002` : `Manually compare ${plan.minimum.count} versus ${plan.suggestedCount} microphones; extra units require project confirmation.`);
      if (plan.belowMinimum) notes.push(zh ? "\u5F53\u524D\u6570\u91CF\u4F4E\u4E8E\u63A8\u8350\u4E0B\u9650\uFF0C\u8BF7\u590D\u6838\u5F55\u64AD\u62FE\u97F3\u8986\u76D6\u3002" : "Selected quantity is below the recommended minimum. Review recording coverage.");
      else if (plan.engineeringReview) notes.push(zh ? "\u5DF2\u8FBE\u5230\u5BB9\u91CF\u4E0A\u9650\u6216\u6700\u4F4E\u8986\u76D6\u672A\u8FBE\u6807\uFF0C\u8BF7\u5DE5\u7A0B\u590D\u6838\u3002" : "Engineering review required: capacity limit reached or minimum coverage target unmet.");
      notes.push(zh ? "\u8986\u76D6\u4E3A\u51E0\u4F55\u4F30\u7B97\uFF0C\u9700\u73B0\u573A\u6838\u5B9E\u6DF7\u54CD\u3001\u566A\u58F0\u548C\u5B89\u88C5\u6761\u4EF6\u3002" : "Coverage is a geometric estimate; verify reverberation, noise and mounting on site.");
    }
    if (plan.amplifierRequired) {
      if (plan.externalSpeakers > 4 && !plan.amplifierProvided) {
        const loads = plan.amplifierLoads;
        notes.push(zh ? "\u5404\u53F0\u56DB\u901A\u9053\u529F\u653E\u7684\u97F3\u7BB1\u6570\u91CF\u4E3A " + loads.join(" + ") + "\u3002" : "Speakers per 4-channel amplifier: " + loads.join(" + ") + ".");
      }
      notes.push(zh ? `\u5185\u7F6E\u529F\u653E\u5E26 ${plan.builtInSpeakers} \u53EA\uFF0C\u5916\u7F6E\u529F\u653E\u5E26 ${plan.externalSpeakers} \u53EA${audioText(plan.model, lang)}\u3002\u6BCF\u901A\u9053\u4E00\u53EA\uFF0C\u5728\u7EBF\u8DEF\u7535\u5E73\u4FA7\u5206\u914D\u4FE1\u53F7\u3002\u8BF7\u6838\u5BF9\u9650\u5E45\u3001\u589E\u76CA\u4E0E AC220V/50Hz\u3002` : `Built-in amplifier: ${plan.builtInSpeakers}; external amplifier(s): ${plan.externalSpeakers} ${audioText(plan.model, lang)}. One speaker per channel, line-level distribution. Verify limiter, gain and AC220V/50Hz.`);
    }
    const amp = config.amplifier;
    if (plan.amplifierProvided && amp) notes.push(zh ? `\u5BA2\u6237\u63D0\u4F9B\u529F\u653E ${amp.model}\uFF0C\u5BB9\u91CF ${amp.capacity}\u3002${amp.notes}` : `Customer provided amplifier ${amp.model}, capacity ${amp.capacity}. ${amp.notes}`);
    if (plan.amplifierDeclarationInvalid) notes.push(zh ? "\u529F\u653E\u7684\u5DF2\u6709\u8BBE\u5907\u786E\u8BA4\u4E0D\u5B8C\u6574\u6216\u5BB9\u91CF\u4E0D\u8DB3\uFF0C\u4ECD\u8BA1\u5165\u91C7\u8D2D\u3002" : "Amplifier declaration is incomplete or capacity is insufficient. Purchase remains included.");
    return notes.concat(reviewNotes(plan.review, config?.delayRouting, zh)).map((note) => audioText(note, lang));
  }

  // ../shared/planning/catalog/devices/teaching-stands.js
  var teachingStands = Object.freeze(teaching_stands_default);
  function resolveTeachingStand(model, standId, context = "standalone") {
    const name = String(model ?? "").toUpperCase().replace(/^QNEX\./, "");
    const ndp600 = name === "NDP600", nmp = /^NMP[- ]?\d/.test(name);
    if (!ndp600 && !nmp) return null;
    if (Object.hasOwn(teachingStands, standId)) return teachingStands[standId];
    return context === "exhibition" || ndp600 && context === "standalone" ? teachingStands["jy-d03a"] : teachingStands["hanyang-1600"];
  }

  // src/domain/plan-snapshot.js
  var PLAN_SNAPSHOT_VERSION = 1;
  var snapshotMessages = {
    en: {
      open3D: "Open 3D",
      roomSize: "3D supports width 4\u201330 m, depth 5\u201350 m and height 2.4\u20136 m.",
      screenSpace: "The main screen does not fit on the front wall at its current position.",
      screenHeight: "The main screen is too tall for this room.",
      snapshotInvalid: "This 2D plan could not be imported. Open 3D again from the 2D page.",
      snapshotVersion: "This plan version is unsupported. Open 3D again from the updated 2D page."
    },
    zh: {
      open3D: "\u6253\u5F00 3D",
      roomSize: "3D \u652F\u6301\u5BBD 4\u201330 \u7C73\u3001\u6DF1 5\u201350 \u7C73\u3001\u9AD8 2.4\u20136 \u7C73\u7684\u623F\u95F4\u3002",
      screenSpace: "\u4E3B\u5C4F\u5728\u5F53\u524D\u4F4D\u7F6E\u8D85\u51FA\u524D\u5899\u8303\u56F4\uFF0C\u8BF7\u8C03\u6574\u4F4D\u7F6E\u6216\u623F\u95F4\u5BBD\u5EA6\u3002",
      screenHeight: "\u4E3B\u5C4F\u9AD8\u5EA6\u8D85\u51FA\u623F\u95F4\u53EF\u5B89\u88C5\u7A7A\u95F4\u3002",
      snapshotInvalid: "\u65E0\u6CD5\u5BFC\u5165\u6B64\u4E8C\u7EF4\u65B9\u6848\uFF0C\u8BF7\u4ECE\u4E8C\u7EF4\u9875\u9762\u91CD\u65B0\u6253\u5F00 3D\u3002",
      snapshotVersion: "\u4E0D\u652F\u6301\u6B64\u65B9\u6848\u7248\u672C\uFF0C\u8BF7\u4ECE\u66F4\u65B0\u540E\u7684\u4E8C\u7EF4\u9875\u9762\u91CD\u65B0\u6253\u5F00 3D\u3002"
    }
  };
  var pointIsValid = (point, room) => point && Number.isFinite(point.x) && Number.isFinite(point.y) && point.x >= 0 && point.x <= room.width && point.y >= 0 && point.y <= room.depth;
  function validatePlanSnapshot(snapshot, { geometry = true } = {}) {
    if (!snapshot || ![1, 2].includes(snapshot.version)) return "snapshotVersion";
    const { room, layout, cameraPlan, visibility } = snapshot;
    if (!room || ![room.width, room.depth, room.height].every(Number.isFinite) || room.width < 4 || room.width > 30 || room.depth < 5 || room.depth > 50 || room.height < 2.4 || room.height > 6) return "roomSize";
    if (snapshot.furnitureStyle !== void 0 && ![FurnitureCatalog.standard.id, FurnitureCatalog.smart.id].includes(snapshot.furnitureStyle)) return "snapshotInvalid";
    if (!layout || !cameraPlan || !Object.hasOwn(cameraModels, cameraPlan.teacher) || !Object.hasOwn(cameraModels, cameraPlan.student) || !visibility || ["teacher", "student", "s210", "speaker", "display", "ifp"].some((key2) => typeof visibility[key2] !== "boolean") || typeof snapshot.projectTitle !== "string" || typeof snapshot.lang !== "string" || typeof snapshot.hubName !== "string" || typeof snapshot.displayName !== "string" || !["55", "65", "75"].includes(String(snapshot.displaySize))) return "snapshotInvalid";
    if (!["studentCams", "s210s", "speakers", "displays"].every((key2) => Array.isArray(layout[key2])) || layout.studentCams.length < 1 || layout.studentCams.length > 3 || layout.s210s.length > S210_MAX_COUNT || layout.speakers.length > 100 || layout.displays.length > 100 || ![layout.teacherCam, layout.hub, layout.largeScreen, ...layout.studentCams, ...layout.s210s, ...layout.speakers, ...layout.displays].every((point) => pointIsValid(point, room)) || layout.s210s.some((mic2) => !["up", "down"].includes(mic2.facing)) || !Number.isFinite(layout.largeScreen.width) || layout.largeScreen.width <= 0 || !Number.isInteger(cameraPlan.studentQty) || cameraPlan.studentQty !== layout.studentCams.length || !cameraModels[cameraPlan.student].projectOnly && cameraPlan.studentQty !== 1) return "snapshotInvalid";
    if (snapshot.qnexModel !== void 0 && !["NDP600", "SL100", "NMP311", "NDP200"].includes(snapshot.qnexModel)) return "snapshotInvalid";
    if (snapshot.installation !== void 0) {
      const setup = snapshot.installation;
      const record = (v) => v && typeof v === "object" && !Array.isArray(v);
      if (!record(setup) || setup.doorSide !== void 0 && !["left", "right"].includes(setup.doorSide)) return "snapshotInvalid";
      if (setup.mountHeights !== void 0 && (!record(setup.mountHeights) || Object.values(setup.mountHeights).some((m) => !Number.isFinite(m) || m < 0 || m > 6))) return "snapshotInvalid";
      for (const key2 of ["s210Aim", "cameraSettings"]) if (setup[key2] !== void 0 && (!record(setup[key2]) || Object.values(setup[key2]).some((v) => !record(v) || !Number.isFinite(v.pan) || !Number.isFinite(v.tilt)))) return "snapshotInvalid";
    }
    if (snapshot.standId !== void 0 && (!Object.hasOwn(teachingStands, snapshot.standId) || !resolveTeachingStand(snapshot.qnexModel, snapshot.standId, "classroom"))) return "snapshotInvalid";
    if (snapshot.podium !== void 0 && (!snapshot.podium || typeof snapshot.podium !== "object" || Array.isArray(snapshot.podium) || ["slide", "shelf", "d90"].some((key2) => snapshot.podium[key2] !== void 0 && typeof snapshot.podium[key2] !== "boolean"))) return "snapshotInvalid";
    if (snapshot.s210Request !== void 0 && (!snapshot.s210Request || !["auto", "fixed"].includes(snapshot.s210Request.mode) || snapshot.s210Request.mode === "fixed" && (!Number.isInteger(snapshot.s210Request.count) || snapshot.s210Request.count < 0 || snapshot.s210Request.count > S210_MAX_COUNT))) return "snapshotInvalid";
    if (snapshot.audioConfig !== void 0) {
      const config = snapshot.audioConfig;
      if (!config || typeof config !== "object" || Array.isArray(config) || config.useBuiltInAmp !== void 0 && typeof config.useBuiltInAmp !== "boolean") return "snapshotInvalid";
      if (config.speakerModel !== void 0 && config.speakerModel !== "EBS-630" && !isPS610Model(config.speakerModel) || config.pickupMode !== void 0 && !["wireless", "distributed"].includes(config.pickupMode) || config.studentPickup !== void 0 && typeof config.studentPickup !== "boolean" || config.studentCount != null && (!Number.isInteger(config.studentCount) || config.studentCount < 1 || config.studentCount > S210_A3006_CAPACITY) || config.d90 !== void 0 && typeof config.d90 !== "boolean") return "snapshotInvalid";
      for (const key2 of ["amplifier", "feedback"]) {
        const item = config[key2];
        if (item === void 0) continue;
        if (!item || typeof item !== "object" || Array.isArray(item) || item.confirmed !== void 0 && typeof item.confirmed !== "boolean" || item.model !== void 0 && (typeof item.model !== "string" || item.model.length > 120) || item.notes !== void 0 && (typeof item.notes !== "string" || item.notes.length > 1e3) || item.capacity !== void 0 && (!Number.isFinite(item.capacity) || item.capacity < 0 || item.capacity > 100)) return "snapshotInvalid";
      }
    }
    if (snapshot.version === 2) {
      if (!DisplayFit.valid(snapshot.displayPlan)) return "snapshotInvalid";
      if (geometry) {
        const fit = DisplayFit.fit(snapshot.displayPlan, lcsRoom(room.width, room.depth, room.height, layout.hub, snapshot.installation?.doorSide), { fixed: true });
        if (fit.status === "blocked") return fit.reason === "height" ? "screenHeight" : "screenSpace";
      }
      return null;
    }
    if (geometry && visibility.ifp) {
      const seed = legacyDisplays(room.width, layout.largeScreen, true, [], snapshot.displaySize);
      const fit = DisplayFit.fit(seed, lcsRoom(room.width, room.depth, room.height, layout.hub, snapshot.installation?.doorSide), { fixed: true });
      if (fit.status === "blocked") return fit.reason === "height" ? "screenHeight" : "screenSpace";
    }
    return null;
  }
  function createPlanSnapshot({
    projectTitle,
    lang,
    roomWidth,
    roomLength,
    roomHeight,
    activeCameraPlan,
    activeStudentQty,
    teacherCam,
    studentCams,
    s210s,
    speakers,
    displays,
    largeScreen,
    hub,
    hubName,
    displayName,
    displaySize,
    showTeacherCam,
    showStudentCam,
    showS210,
    showSpeakers,
    showDisplays,
    showLargeScreen,
    displayPlan,
    preset,
    namedHall,
    furnitureStyle,
    qnexModel = "NDP600",
    standId,
    audioConfig = emptyAudioConfig(),
    s210Request = { mode: "fixed", count: s210s.length }
  }) {
    const stand = resolveTeachingStand(qnexModel, standId, "classroom");
    return JSON.parse(JSON.stringify({
      version: displayPlan ? 2 : PLAN_SNAPSHOT_VERSION,
      ...displayPlan ? { displayPlan } : {},
      projectTitle,
      lang,
      ...furnitureStyle ? { furnitureStyle } : {},
      ...preset === "hall26x15" || preset === "lecture" ? { preset } : {},
      ...namedHall ? { namedHall: true } : {},
      room: { width: roomWidth, depth: roomLength, height: roomHeight },
      cameraPlan: { teacher: activeCameraPlan.teacher, student: activeCameraPlan.student, studentQty: activeStudentQty },
      layout: { teacherCam, studentCams: studentCams.slice(0, activeStudentQty), s210s, speakers, displays, largeScreen, hub },
      hubName,
      displayName,
      displaySize: String(displaySize),
      qnexModel,
      ...stand && { standId: stand.id },
      audioConfig,
      s210Request,
      visibility: {
        teacher: showTeacherCam,
        student: showStudentCam,
        s210: showS210,
        speaker: showSpeakers,
        display: showDisplays,
        ifp: showLargeScreen
      }
    }));
  }
  function sharePlanSnapshot(snapshot) {
    const error = validatePlanSnapshot(snapshot);
    if (error) throw new Error(error);
    return QnexHandoff.share("lcs-plan", JSON.stringify(snapshot));
  }

  // ../shared/planning/catalog/devices/common-ports.js
  var net = (portKey) => ({ portKey, medium: "ethernet" });
  var hdmi = (portKey, direction) => ({ portKey, medium: "hdmi", direction });
  var numbered = (count, prefix, make) => Array.from({ length: count }, (_, i) => make(prefix + (i + 1)));
  var mic = (portKey, direction) => ({ portKey, medium: "audio", direction });
  var commonPorts = {
    "lcs.ifp": [hdmi("HDMI IN", "in"), hdmi("HDMI OUT", "out"), { portKey: "RS232", medium: "rs232" }],
    "lcs.display": [hdmi("HDMI IN", "in")],
    "takstar.eka415": [mic("MUSIC IN", "in"), ...numbered(4, "CH ", (portKey) => ({ portKey, medium: "speaker", direction: "out" }))],
    "takstar.fe224n": [mic("LINE IN 1", "in"), mic("LINE OUT 1", "out")],
    "site.switch": numbered(8, "P", net),
    "qnex.cv870": [net("LAN"), hdmi("HDMI OUT", "out"), { portKey: "USB", medium: "usb", direction: "out" }],
    "qnex.cv210": [net("LAN")],
    "qnex.lcs810-gen2": [
      ...numbered(3, "PoE ", net),
      hdmi("HDMI IN 1", "in"),
      hdmi("HDMI OUT 1", "out"),
      { portKey: "USB UVC", medium: "usb", direction: "out" },
      mic("MIC 1", "in"),
      mic("MIC 2", "in"),
      mic("LINE OUT", "out")
    ],
    "qnex.ebs-630": [{ portKey: "SPK IN", medium: "speaker", direction: "in" }],
    "qnex.ps610": [{ portKey: "SPK IN", medium: "speaker", direction: "in" }],
    "qnex.s210": [mic("MIC OUT", "out")],
    "qnex.ndp600": [
      ...numbered(2, "LAN ", net),
      { portKey: "OPS USB", medium: "usb", direction: "in" },
      { portKey: "RS232", medium: "rs232" },
      mic("LINE IN", "in"),
      mic("AUDIO OUT", "out"),
      ...numbered(3, "HDMI IN ", (key2) => hdmi(key2, "in")),
      ...numbered(3, "HDMI OUT ", (key2) => hdmi(key2, "out")),
      ...["L", "R"].map((side) => ({ portKey: "SPK " + side, medium: "speaker", direction: "out" }))
    ],
    "qnex.ndp200": numbered(4, "LAN ", net)
  };

  // ../shared/planning/catalog/devices/audio/s210.js
  var s210 = { modelId: "qnex.s210", label: "S210", dimensions: null, portDefs: [] };

  // ../shared/planning/catalog/devices/cv810-gen2.js
  var cv810Gen2 = {
    modelId: "iqmeet.cv810-gen2",
    label: "CV810 Gen 2",
    dimensions: { widthMm: 181, depthMm: 115, heightMm: 149 },
    portDefs: []
  };

  // ../shared/planning/catalog/devices/meeting/tabletop.js
  var s330 = {
    modelId: "iqmeet.s330",
    label: "S330",
    dimensions: { widthMm: 180, depthMm: 180, heightMm: 42 },
    dimensionSource: "IQSpeakerphone S330 User Manual 20221206, pp. 4, 6, 10",
    portDefs: []
  };
  var wp50 = {
    modelId: "iqshare.wp50",
    label: "WP50",
    dimensions: { widthMm: 187, depthMm: 123, heightMm: 28 },
    dimensionSource: "IQShare WP50 brochure 20260803, p. 16; housing excluding antennas",
    portDefs: []
  };
  var shareButton = {
    modelId: "iqshare.button",
    label: "IQShare Button",
    dimensions: { widthMm: 63, depthMm: 78, heightMm: 17 },
    totalLengthMm: 175,
    dimensionSource: "42-button, USB-C version (C5)",
    portDefs: []
  };

  // ../shared/planning/catalog/devices/meeting/share-button-h5.js
  var shareButtonH5 = {
    modelId: "iqshare.button-h5",
    label: "IQShare Button H5",
    dimensions: { ...shareButton.dimensions },
    totalLengthMm: 175,
    dimensionSource: "IQShare Button brochure 20260803 pp. 15, 17; housing depth from C5, extended USB lead from H5 photo",
    portDefs: []
  };

  // ../shared/planning/catalog/devices/meeting/s350.js
  var s350 = { modelId: "iqmeet.s350", label: "S350", dimensions: null, portDefs: [] };

  // ../shared/planning/catalog/devices/ceiling-audio.json
  var ceiling_audio_default = {
    M100: {
      modelId: "aispeech.m100",
      label: "M100",
      dimensions: { widthMm: 597, depthMm: 597, heightMm: 53.5 },
      dimensionSource: "Emulators/AISpeech/three-demo/README.md, measured product envelope excluding suspension",
      portDefs: []
    },
    DC20: {
      modelId: "aispeech.dc20",
      label: "DC20",
      diameterMm: 279,
      heightMm: 176,
      dimensionSource: "Emulators/AISpeech/three-demo/README.md, product envelope excluding ceiling tile",
      portDefs: []
    }
  };

  // ../shared/planning/catalog/devices/recording-cameras.js
  var cv870 = { modelId: "qnex.cv870", label: "CV870 Pro", dimensions: { widthMm: 245, heightMm: 165, depthMm: 145 }, measurement: "specified" };
  var cv210 = { modelId: "qnex.cv210", label: "CV210", dimensions: { widthMm: 190, heightMm: 46, depthMm: 60 }, measurement: "specified" };
  var pvc = { widthMm: 205, heightMm: 160, depthMm: 160 };
  var cameraProducts = /* @__PURE__ */ [cv870, cv210, ...["PVC-G530P", "PVC-G520P", "PVC-G512P"].map((label) => ({
    modelId: "qnex." + label.toLowerCase(),
    label,
    dimensions: pvc,
    measurement: "family estimate"
  }))].map((product) => ({ ...product, portDefs: [], dimensionSource: "Emulators/THREE_FIDELITY_GUIDE.md" }));
  function cameraSize(family) {
    const { widthMm, heightMm, depthMm } = family === "CV870" ? cv870.dimensions : family === "CV210" ? cv210.dimensions : pvc;
    return [widthMm, heightMm, depthMm].map((mm) => mm / 1e3);
  }

  // ../shared/planning/catalog/devices/cpl50.json
  var cpl50_default = {
    modelId: "qnex.cpl50",
    label: "CPL50",
    dimensions: {
      widthMm: 244.2,
      depthMm: 23,
      heightMm: 171.7
    },
    dimensionSource: "AISpeech/three-demo/src/hall115/SOURCES.md (CPL50 brochure)",
    portDefs: []
  };

  // ../shared/planning/catalog/devices/wp55.json
  var wp55_default = {
    modelId: "iqshare.wp55",
    label: "IQShare WP55",
    brand: "IQShare",
    aliases: ["WP55", "IQShare Matrix WP55", "IQ Share Matrix (WP55)"],
    measurement: "specified",
    dimensions: { widthMm: 225, heightMm: 45, depthMm: 171 },
    dimensionSource: "WP55\u4E1D\u5370.pdf, page 1, drawing Z45-IQ (2025-12-24); WP55\u4EA7\u54C1\u9700\u6C42\u89C4\u683C\u4E6620261116.pdf, sections 3.2 and 11.1. Desktop enclosure W \xD7 D \xD7 H: 225 \xD7 171 \xD7 45 mm. Antenna connectors, removable antennas and cable clearances are outside this envelope.",
    defaultColor: "#222222",
    coverMark: "IQSHARE MATRIX",
    tagline: "Connect, Share, Learn Together",
    mount: {
      desktop: true,
      wallKeyholes: 2,
      removableAntennas: 4,
      fieldDeployment: "Install all four detachable Wi-Fi antennas on every deployed WP55.",
      estimatedWhipLengthMm: 135,
      antennaGeometrySource: "Approximate pivot-to-tip length and profile from the WP55 product image; not a surveyed installation clearance."
    },
    portDefs: [
      { portKey: "LAN", medium: "lan", panel: "antenna-side" },
      { portKey: "UVC (1080P)", medium: "usb", panel: "antenna-side" },
      { portKey: "USB 2.0 1", medium: "usb", panel: "antenna-side" },
      { portKey: "USB 2.0 2", medium: "usb", panel: "antenna-side" },
      { portKey: "HDMI OUT (4K)", medium: "hdmi", direction: "out", panel: "antenna-side" },
      { portKey: "DC 12V (antenna side)", medium: "power", direction: "in", panel: "antenna-side" },
      { portKey: "DC 12V (opposite side)", medium: "power", direction: "in", panel: "opposite-io" },
      { portKey: "RS232 (VTRG)", medium: "rs232", panel: "opposite-io" },
      { portKey: "USB 3.0 1", medium: "usb", panel: "opposite-io" },
      { portKey: "USB 3.0 2", medium: "usb", panel: "opposite-io" },
      { portKey: "USB 2.0 (OTG)", medium: "usb", panel: "opposite-io" },
      { portKey: "HDMI IN (1080P)", medium: "hdmi", direction: "in", panel: "opposite-io" },
      { portKey: "LINE IN", medium: "audio", direction: "in", panel: "opposite-io" },
      { portKey: "LINE OUT", medium: "audio", direction: "out", panel: "opposite-io" },
      { portKey: "LAN (POE)", medium: "lan", panel: "opposite-io" },
      { portKey: "HDMI OUT (1080P)", medium: "hdmi", direction: "out", panel: "opposite-io" }
    ]
  };

  // ../shared/planning/catalog/devices/pd150-gen2.json
  var pd150_gen2_default = {
    modelId: "iqpodium.pd150-gen2",
    label: "PD150 GEN2",
    brand: "IQPodium",
    aliases: [
      "IQPodium PD150 GEN2",
      "PD150 Gen 2",
      "IQPodium PD150 Gen 2"
    ],
    currentUse: "Left-wall group teaching display, generation 2.",
    dimensionSource: "IQPodium PD150 Gen2 Specification 20260821.pdf, p. 2; corroborated by IQPodium PD150 Gen2 Brochure 20261119.pdf, p. 8.",
    measurement: "specified",
    dimensions: {
      widthMm: 518,
      heightMm: 325,
      depthMm: 40
    },
    envelope: "without stand",
    dimensionToleranceMm: 10,
    netWeightKg: 4.8,
    display: {
      diagonalInches: 21.5,
      panel: "IPS",
      resolution: [
        1920,
        1080
      ],
      brightnessCdM2: 250
    },
    portDefs: [
      {
        portKey: "HDMI IN",
        medium: "hdmi",
        direction: "in"
      },
      {
        portKey: "HDMI OUT",
        medium: "hdmi",
        direction: "out"
      },
      {
        portKey: "VGA IN",
        medium: "vga",
        direction: "in"
      },
      {
        portKey: "VGA AUDIO IN",
        medium: "audio",
        direction: "in"
      },
      {
        portKey: "USB-A",
        medium: "usb"
      },
      {
        portKey: "TOUCH USB-B",
        medium: "usb"
      },
      {
        portKey: "DC 12V IN",
        medium: "power",
        direction: "in"
      }
    ]
  };

  // ../shared/planning/catalog/devices/ndp300.json
  var ndp300_default = {
    modelId: "qnex.ndp300",
    label: "NDP300",
    application: ["NDP200 centre display", "SKD"],
    identificationSource: "Product owner, 2026-12-03",
    dimensions: null,
    portDefs: [],
    specificationStatus: "Dedicated mechanical and port data unverified. Hardware equivalence with PD150 GEN2 is unconfirmed."
  };

  // ../shared/planning/catalog/devices/ndp600.json
  var ndp600_default = {
    modelId: "qnex.ndp600",
    label: "NDP600",
    dimensions: { widthMm: 716.8, heightMm: 242, depthMm: 350 },
    dimensionSource: "NDP600\u516D\u9762\u56FE, rev A, sheet 1. Panel width 716.8 \xB10.5 mm; base depth 350 \xB10.5 mm; 242 mm from lower chassis face to panel top edge. Feet, connectors and panel overhang have separate extents. July 2025 product sheet lists nominal 716 \xD7 350 \xD7 242 mm.",
    base: { widthMm: 690, heightMm: 68, planCornerRadiusMm: 30 },
    panel: { lengthMm: 334.2, thicknessMm: 23, angleDeg: 26, leftBezelMm: 16.5, centerOffsetTowardOperatorMm: 40.8773 },
    rearProfile: {
      source: "NDP600\u516D\u9762\u56FE.dwg. Rear arc 840F, upper tangent fillet 840E, lower seam 8449, outer width 9EE7/9EF2, base outline 8B88/8B89/8B8F/8B90. Coordinates are [z,y] mm from the base centre and lower chassis face, with +z toward the operator. Angle zero is along -z, positive toward +y.",
      widthMm: 651,
      bottomRearZMm: -158.6002,
      arc: { centerMm: [118, 24.5], radiusMm: 280, startRad: 0.1596053363, endRad: 0.7157549251 },
      upperFillet: { centerMm: [-91.778272, 206.920061], radiusMm: 2, startRad: 0.7157549251, endRad: 2.0245819323 },
      operatorUpperMm: [160.775, 85.967],
      operatorLowerMm: [157.607, 68]
    },
    sideInput: { "line-in": "LINE IN", "mic-in-2": "MIC IN 2" },
    portDefs: []
  };

  // ../shared/planning/device-catalog.js
  var CATALOG_VERSION = "1";
  var labels = {
    "lcs.a3006": "A3006",
    "lcs.d90": "D90",
    "takstar.eka415": "EKA-415",
    "takstar.fe224n": "FE-224N",
    "site.switch": "Network switch",
    "qnex.nmp311": "NMP311",
    "lcs.ifp": "Interactive flat panel",
    "lcs.display": "Auxiliary display",
    "lcs.screen": "Projection screen",
    "lcs.projector": "Projector"
  };
  var models = new Map(Object.entries(labels).map(([modelId, label]) => [modelId, {
    modelId,
    label,
    dimensions: null,
    portDefs: [],
    classification: modelId.startsWith("lcs.") ? "planning-category" : "model"
  }]));
  var dc20 = { ...ceiling_audio_default.DC20, dimensions: {
    widthMm: ceiling_audio_default.DC20.diameterMm,
    depthMm: ceiling_audio_default.DC20.diameterMm,
    heightMm: ceiling_audio_default.DC20.heightMm
  } };
  for (const product of [irqk_60c_default, ceiling_audio_default.M100, dc20, ...cameraProducts, s210, s350, s330, wp50, shareButton, shareButtonH5, cv810Gen2, sl100_default, ndp200_default, lcs810_gen2_default, ndp600_default, cpl50_default, ps610_default, ebs630_default, wp55_default, pd150_gen2_default, ndp300_default, pd300_default]) models.set(product.modelId, product);
  function getDeviceModel(modelId) {
    return models.get(modelId);
  }
  function instancePorts(device) {
    const nominal = getDeviceModel(device.modelId).portDefs;
    const surveyed = device.sitePorts ?? [];
    const siteKeys = new Set(surveyed.map((p) => p.portKey.toLowerCase()));
    const presets = commonPorts[device.modelId] || [];
    const available = presets.filter((p) => !siteKeys.has(p.portKey.toLowerCase()));
    const ports = new Map([...available, ...nominal].map((port) => [port.portKey, port]));
    for (const port of surveyed) {
      const base = nominal.find((p) => p.portKey === port.portKey);
      const preset = presets.find((p) => p.portKey.toLowerCase() === port.portKey.toLowerCase() && samePortMedium(p.medium, port.medium));
      ports.set(port.portKey, { ...preset?.direction && { planningDirection: preset.direction }, ...base, ...port });
    }
    return [...ports.values()];
  }
  function samePortMedium(a, b) {
    return a === b || [a, b].every((m) => ["lan", "ethernet"].includes(m?.toLowerCase()));
  }
  function canPairPorts(fromDevice, fromPort, toDevice, toPort) {
    const fromDirection = fromPort.direction || fromPort.planningDirection;
    const toDirection = toPort.direction || toPort.planningDirection;
    return fromDevice !== toDevice && samePortMedium(fromPort.medium, toPort.medium) && !(fromDirection === toDirection && ["in", "out"].includes(fromDirection));
  }

  // ../shared/planning/topology.js
  var samePort = (a, b) => a.instanceId === b.instanceId && a.portKey === b.portKey;
  function followCables(connections, ids, source, allowsHop = () => true) {
    let end = source;
    const seen = /* @__PURE__ */ new Set();
    for (const id of ids) {
      const c = connections.get(id);
      if (!c || seen.has(id)) return null;
      const match = (port) => seen.size ? end.instanceId === port.instanceId : samePort(end, port);
      if (match(c.from) && allowsHop(c.from, c.to)) end = c.to;
      else if (match(c.to) && allowsHop(c.to, c.from)) end = c.from;
      else return null;
      seen.add(id);
    }
    return ids.length ? end : null;
  }
  function dropPhysicalCable(project, id) {
    project.physicalConnections = project.physicalConnections.filter((c) => c.connectionId !== id);
    project.cableRoutes = project.cableRoutes.filter((r) => r.connectionId !== id);
    project.signalFlows = project.signalFlows.filter((f) => !f.connectionIds.includes(id));
  }
  var cardWidth = 230;
  var cardHeight = 76;
  function automaticLayout(project, heightOf = () => cardHeight, columns = 3) {
    const neighbors = new Map(project.devices.map((d) => [d.instanceId, /* @__PURE__ */ new Set()]));
    for (const edge of [...project.physicalConnections, ...project.signalFlows]) {
      neighbors.get(edge.from.instanceId).add(edge.to.instanceId);
      neighbors.get(edge.to.instanceId).add(edge.from.instanceId);
    }
    const positions = /* @__PURE__ */ new Map();
    let y = 0;
    for (const id of neighbors.keys()) {
      if (!neighbors.get(id).size || positions.has(id)) continue;
      const adjacent = neighbors.get(id);
      if (columns > 1 && adjacent.size === 1) {
        const other = [...adjacent][0];
        if (neighbors.get(other).size === 1) {
          placeRow([id, other], 52);
          continue;
        }
      }
      let row = [id];
      const visited = new Set(row);
      while (row.length) {
        const next = [];
        placeRow(row, 100);
        row.forEach((key2) => {
          for (const other of neighbors.get(key2)) {
            if (visited.has(other)) continue;
            visited.add(other);
            next.push(other);
          }
        });
        row = next;
      }
    }
    const unconnected = [...neighbors.keys()].filter((id) => !positions.has(id));
    placeRow(unconnected, 38);
    function placeRow(ids, gap) {
      for (let i = 0; i < ids.length; i += columns) {
        const row = ids.slice(i, i + columns);
        row.forEach((id, index) => positions.set(id, { x: index * 300, y }));
        y += Math.max(...row.map(heightOf)) + gap;
      }
    }
    return positions;
  }

  // ../shared/planning/project-schema.json
  var project_schema_default = {
    $schema: "https://json-schema.org/draft/2020-12/schema",
    title: "Q-NEX AV Solution Designer project 1.0 / 1.1 / 1.2 / 1.3",
    description: "Room coordinates in metres. Origin at the front-left floor, +X right, +Y up, +Z towards the rear. Cross-record reference checks use the pinned device catalog.",
    type: "object",
    required: [
      "schemaVersion",
      "catalogVersion",
      "projectId",
      "rooms",
      "devices",
      "physicalConnections",
      "signalFlows",
      "cableRoutes",
      "source"
    ],
    properties: {
      schemaVersion: { enum: ["1.0.0", "1.1.0", "1.2.0", "1.3.0"] },
      catalogVersion: { const: "1" },
      projectId: { $ref: "#/$defs/id" },
      rooms: {
        type: "array",
        items: { $ref: "#/$defs/room" },
        minItems: 1
      },
      devices: {
        type: "array",
        items: { $ref: "#/$defs/device" }
      },
      physicalConnections: {
        type: "array",
        items: { $ref: "#/$defs/connection" }
      },
      signalFlows: {
        type: "array",
        items: { $ref: "#/$defs/signal" }
      },
      cableRoutes: {
        type: "array",
        items: { $ref: "#/$defs/route" }
      },
      materials: { type: "array", items: { $ref: "#/$defs/material" } },
      commercial: {
        type: "object",
        properties: {
          currency: { enum: ["USD", "CNY", "EUR"] },
          discountPercent: { type: "number", minimum: 0, maximum: 100 },
          taxPercent: { type: "number", minimum: 0, maximum: 100 },
          prices: { type: "array", items: { type: "object", required: ["key", "currency", "unitPrice"], properties: {
            key: { $ref: "#/$defs/id" },
            currency: { enum: ["USD", "CNY", "EUR"] },
            unitPrice: { type: "number", minimum: 0 }
          } } }
        }
      },
      source: {
        description: "Version 1.0.0 supports provenance from LCS v1/v2 snapshots. Other applications require a versioned source adapter. The LCS adapter validates its full historical snapshot before use.",
        type: "object",
        required: ["application", "snapshotVersion", "snapshot"],
        properties: {
          application: { const: "LCS" },
          snapshotVersion: { enum: [1, 2] },
          snapshot: {
            type: "object",
            required: ["version"],
            properties: {
              version: { enum: [1, 2] }
            }
          }
        }
      }
    },
    $defs: {
      id: { type: "string", pattern: "\\S" },
      material: {
        type: "object",
        required: ["materialId", "roomId", "name", "unit", "quantity", "reason"],
        properties: {
          materialId: { $ref: "#/$defs/id" },
          roomId: { $ref: "#/$defs/id" },
          name: { $ref: "#/$defs/id" },
          unit: { $ref: "#/$defs/id" },
          quantity: { type: ["number", "null"], exclusiveMinimum: 0 },
          reason: { $ref: "#/$defs/id" }
        }
      },
      purchase: { anyOf: [
        { type: "object", required: ["kind", "stepM"], properties: { kind: { const: "bulk" }, stepM: { type: "number", minimum: 0 } } },
        { type: "object", required: ["kind", "lengthM"], properties: { kind: { const: "fixed" }, lengthM: { type: "number", exclusiveMinimum: 0 } } }
      ] },
      pointM: {
        type: "object",
        required: ["x", "y", "z"],
        properties: {
          x: { type: "number" },
          y: { type: "number" },
          z: { type: "number" }
        }
      },
      room: {
        type: "object",
        required: ["roomId", "interiorSizeM"],
        properties: {
          roomId: { $ref: "#/$defs/id" },
          frame: { const: "front-left-floor/x-right/y-up/z-depth" },
          furnitureStyle: { $ref: "#/$defs/id" },
          routingHeightM: { type: "number", minimum: 0 },
          stageWidthM: { type: "number", exclusiveMinimum: 0 },
          interiorSizeM: {
            type: "object",
            required: ["width", "depth", "height"],
            properties: {
              width: { type: "number", exclusiveMinimum: 0 },
              depth: { type: "number", exclusiveMinimum: 0 },
              height: { type: "number", exclusiveMinimum: 0 }
            }
          }
        }
      },
      device: {
        type: "object",
        required: ["instanceId", "modelId", "roomId", "role", "positionM", "placementSource"],
        properties: {
          instanceId: { $ref: "#/$defs/id" },
          modelId: { $ref: "#/$defs/id" },
          roomId: { $ref: "#/$defs/id" },
          role: { $ref: "#/$defs/id" },
          topologyPosition: {
            description: "Top-left of the topology card in diagram units, independent of room coordinates.",
            type: "object",
            required: ["x", "y"],
            properties: { x: { type: "number" }, y: { type: "number" } }
          },
          sitePorts: {
            description: "Ports surveyed in this project. Offsets are metres in installation-local axes.",
            type: "array",
            items: { type: "object", required: ["portKey", "medium", "offsetM"], properties: {
              portKey: { $ref: "#/$defs/id" },
              medium: { $ref: "#/$defs/id" },
              offsetM: { $ref: "#/$defs/pointM" }
            } }
          },
          legacyId: { $ref: "#/$defs/id" },
          panel: {
            description: "LCS v2 display dimensions and mounting offset in metres; a custom panel can omit the nominal diagonal with null.",
            type: "object",
            required: ["widthM", "heightM", "depthM", "offsetM", "diagonalInches"],
            properties: {
              widthM: { type: "number", exclusiveMinimum: 0 },
              heightM: { type: "number", exclusiveMinimum: 0 },
              depthM: { type: "number", exclusiveMinimum: 0 },
              offsetM: { type: "number", minimum: 0 },
              diagonalInches: { type: ["number", "null"] },
              assetId: { type: "string" },
              assetStamp: { type: "string", description: "Millimetre W/H/D at the time the catalogue model was resolved." }
            }
          },
          rotation: {
            description: "Optional room-frame rotation relative to the model's nominal installation pose, stored as a unit quaternion x/y/z/w.",
            type: "object",
            required: ["x", "y", "z", "w"],
            properties: {
              x: { type: "number" },
              y: { type: "number" },
              z: { type: "number" },
              w: { type: "number" }
            }
          },
          scale: { description: "Optional uniform visual scale; omitted means one.", type: "number", exclusiveMinimum: 0 },
          positionM: { description: "Null for inventory without a placement.", anyOf: [{ type: "null" }, { $ref: "#/$defs/pointM" }] },
          mountingMethod: { $ref: "#/$defs/id" },
          placementSource: { $ref: "#/$defs/id" }
        }
      },
      portRef: {
        type: "object",
        required: ["instanceId", "portKey"],
        properties: {
          instanceId: { $ref: "#/$defs/id" },
          portKey: {
            description: "null marks an explicitly unassigned port.",
            type: ["string", "null"],
            pattern: "\\S"
          }
        }
      },
      connection: {
        type: "object",
        required: ["connectionId", "from", "to", "medium"],
        properties: {
          connectionId: { $ref: "#/$defs/id" },
          from: { $ref: "#/$defs/portRef" },
          to: { $ref: "#/$defs/portRef" },
          materialIds: { type: "array", items: { $ref: "#/$defs/id" } },
          purchase: { $ref: "#/$defs/purchase" },
          medium: { $ref: "#/$defs/id" }
        }
      },
      signal: {
        type: "object",
        required: ["flowId", "from", "to", "connectionIds"],
        properties: {
          flowId: { $ref: "#/$defs/id" },
          signalType: { $ref: "#/$defs/id" },
          from: { $ref: "#/$defs/portRef" },
          to: { $ref: "#/$defs/portRef" },
          connectionIds: {
            type: "array",
            items: { $ref: "#/$defs/id" }
          }
        }
      },
      route: {
        type: "object",
        required: ["routeId", "connectionId", "roomId", "status", "nodesM"],
        properties: {
          routeId: { $ref: "#/$defs/id" },
          connectionId: { $ref: "#/$defs/id" },
          roomId: { $ref: "#/$defs/id" },
          status: { enum: ["unplanned", "planned", "needs-review"] },
          reserve: {
            type: "object",
            required: ["percent", "fixedM", "order"],
            properties: {
              percent: { type: "number", minimum: 0 },
              fixedM: { type: "number", minimum: 0 },
              order: { enum: ["percent-first", "fixed-first"] }
            }
          },
          nodesM: {
            type: "array",
            items: { $ref: "#/$defs/pointM" }
          }
        }
      }
    }
  };

  // ../shared/planning/project-data.js
  var PROJECT_SCHEMA_VERSION = project_schema_default.properties.schemaVersion.enum.at(-1);
  function invalid(path, reason) {
    throw new TypeError(`${path}: ${reason}`);
  }
  function assertJson(value, path, ancestors) {
    if (value === null || typeof value === "string" || typeof value === "boolean" || Number.isFinite(value)) return;
    if (typeof value !== "object") invalid(path, "expected a JSON value");
    if (typeof value.toJSON === "function") invalid(path, "custom JSON conversion is unsupported");
    if (ancestors.has(value)) invalid(path, "circular reference");
    ancestors.add(value);
    if (Array.isArray(value)) {
      for (let i = 0; i < value.length; i++) assertJson(value[i], `${path}[${i}]`, ancestors);
    } else {
      const prototype = Object.getPrototypeOf(value);
      if (prototype !== Object.prototype && prototype !== null) invalid(path, "expected a plain JSON object");
      for (const [key2, item] of Object.entries(value)) assertJson(item, `${path}.${key2}`, ancestors);
    }
    ancestors.delete(value);
  }
  function checkShape(value, rule, path) {
    if (rule.anyOf) {
      for (const choice of rule.anyOf) {
        try {
          checkShape(value, choice, path);
          return;
        } catch (error) {
          if (!(error instanceof TypeError)) throw error;
        }
      }
      invalid(path, "value does not match an allowed shape");
    }
    if (rule.$ref) return checkShape(value, project_schema_default.$defs[rule.$ref.slice("#/$defs/".length)], path);
    if ("const" in rule && value !== rule.const) invalid(path, `expected ${rule.const}`);
    if (rule.enum && !rule.enum.includes(value)) invalid(path, `expected one of ${rule.enum.join(", ")}`);
    const type = value === null ? "null" : Array.isArray(value) ? "array" : typeof value;
    if (rule.type && ![rule.type].flat().includes(type)) invalid(path, `expected ${rule.type}`);
    if (type === "string" && rule.pattern && !new RegExp(rule.pattern).test(value)) invalid(path, "expected a non-empty identifier");
    if (type === "number" && rule.exclusiveMinimum !== void 0 && value <= rule.exclusiveMinimum) invalid(path, `must exceed ${rule.exclusiveMinimum}`);
    if (rule.minimum !== void 0 && value < rule.minimum) invalid(path, `must be at least ${rule.minimum}`);
    if (rule.maximum !== void 0 && value > rule.maximum) invalid(path, `must be at most ${rule.maximum}`);
    if (rule.items) {
      if (value.length < (rule.minItems ?? 0)) invalid(path, "at least one entry is required");
      value.forEach((item, i) => checkShape(item, rule.items, `${path}[${i}]`));
    }
    for (const key2 of rule.required ?? []) {
      if (!Object.hasOwn(value, key2)) invalid(`${path}.${key2}`, "required");
    }
    for (const [key2, field] of Object.entries(rule.properties ?? {})) {
      if (Object.hasOwn(value, key2)) checkShape(value[key2], field, `${path}.${key2}`);
    }
  }
  function indexBy(records, key2, path) {
    const index = /* @__PURE__ */ new Map();
    records.forEach((record, i) => {
      if (index.has(record[key2])) invalid(`${path}[${i}].${key2}`, `duplicate ID ${record[key2]}`);
      index.set(record[key2], record);
    });
    return index;
  }
  function resolvePort(endpoint, devices, path) {
    const device = devices.get(endpoint.instanceId);
    if (!device) invalid(path + ".instanceId", `unknown instance ${endpoint.instanceId}`);
    if (endpoint.portKey === null) return null;
    const port = instancePorts(device).find((item) => item.portKey === endpoint.portKey);
    if (!port) invalid(path + ".portKey", `unknown port ${endpoint.portKey} on ${device.modelId}`);
    return port;
  }
  function validateProject(project) {
    assertJson(project, "project", /* @__PURE__ */ new Set());
    checkShape(project, project_schema_default, "project");
    if (project.schemaVersion !== "1.3.0" && (project.materials || project.commercial || project.devices.some((d) => d.mountingMethod) || project.physicalConnections.some((c) => c.purchase || c.materialIds)))
      invalid("project.schemaVersion", "procurement and quotation edits require version 1.3.0");
    if (["1.0.0", "1.1.0"].includes(project.schemaVersion) && (project.devices.some((d) => d.topologyPosition) || project.signalFlows.some((f) => f.signalType !== void 0))) invalid("project.schemaVersion", "topology edits require version 1.2.0");
    if (project.schemaVersion === "1.0.0" && (project.rooms.some((r) => r.routingHeightM !== void 0) || project.devices.some((d) => d.sitePorts !== void 0 || d.modelId === "site.switch") || project.cableRoutes.some((r) => r.reserve !== void 0))) {
      invalid("project.schemaVersion", "site surveys and route reserves require version 1.1.0");
    }
    if (project.catalogVersion !== CATALOG_VERSION) invalid("project.catalogVersion", "catalog unavailable");
    if (project.source.snapshotVersion !== project.source.snapshot.version) invalid("source.snapshotVersion", "snapshot version mismatch");
    const rooms = indexBy(project.rooms, "roomId", "rooms");
    const materials = indexBy(project.materials ?? [], "materialId", "materials");
    for (const m of materials.values()) if (!rooms.has(m.roomId)) invalid("materials.roomId", "unknown room");
    const priceKeys = /* @__PURE__ */ new Set();
    for (const price of project.commercial?.prices ?? []) {
      const id = JSON.stringify([price.key, price.currency]);
      if (priceKeys.has(id)) invalid("commercial.prices", "duplicate item and currency");
      priceKeys.add(id);
    }
    for (const room of rooms.values()) {
      if (room.routingHeightM > room.interiorSizeM.height) invalid("room.routingHeightM", "routing height exceeds room height");
    }
    const devices = indexBy(project.devices, "instanceId", "devices");
    const connections = indexBy(project.physicalConnections, "connectionId", "physicalConnections");
    indexBy(project.signalFlows, "flowId", "signalFlows");
    indexBy(project.cableRoutes, "routeId", "cableRoutes");
    project.devices.forEach((device, i) => {
      if (!rooms.has(device.roomId)) invalid(`devices[${i}].roomId`, `unknown room ${device.roomId}`);
      if (!getDeviceModel(device.modelId)) invalid(`devices[${i}].modelId`, `unknown model ${device.modelId}`);
      if (device.positionM === null !== (device.placementSource === "unplaced")) invalid(`devices[${i}].positionM`, "unplaced devices require a null position and vice versa");
      if (device.topologyPosition && Math.max(Math.abs(device.topologyPosition.x), Math.abs(device.topologyPosition.y)) > 1e5)
        invalid(`devices[${i}].topologyPosition`, "diagram coordinate outside supported extent");
      indexBy(device.sitePorts ?? [], "portKey", `devices[${i}].sitePorts`);
      for (const port of device.sitePorts ?? []) {
        const nominal = getDeviceModel(device.modelId).portDefs.find((p) => p.portKey === port.portKey);
        if (nominal && !samePortMedium(nominal.medium, port.medium)) invalid(`devices[${i}].sitePorts`, "catalog port medium mismatch");
      }
      if (device.rotation) {
        const { x, y, z, w } = device.rotation;
        if (Math.abs(Math.hypot(x, y, z, w) - 1) > 1e-6) invalid(`devices[${i}].rotation`, "expected a unit quaternion");
      }
    });
    const occupied = /* @__PURE__ */ new Set();
    project.physicalConnections.forEach((connection, i) => {
      const shared = connection.materialIds ?? [];
      if (shared.some((id) => !materials.has(id)) || new Set(shared).size !== shared.length)
        invalid(`physicalConnections[${i}].materialIds`, "unknown or duplicate material");
      for (const end of ["from", "to"]) {
        const path = `physicalConnections[${i}].${end}`;
        const endpoint = connection[end];
        const port = resolvePort(endpoint, devices, path);
        if (!port) continue;
        if (port.medium && !samePortMedium(port.medium, connection.medium)) invalid(path, `port medium is ${port.medium}`);
        const identity = JSON.stringify([endpoint.instanceId, endpoint.portKey]);
        if (occupied.has(identity)) invalid(path, "port is already physically connected");
        occupied.add(identity);
      }
    });
    project.signalFlows.forEach((flow, i) => {
      const sourcePort = resolvePort(flow.from, devices, `signalFlows[${i}].from`);
      const targetPort = resolvePort(flow.to, devices, `signalFlows[${i}].to`);
      if (flow.signalType && (sourcePort?.direction === "in" || targetPort?.direction === "out"))
        invalid(`signalFlows[${i}]`, "signal direction conflicts with port");
      if (flow.signalType && flow.connectionIds.length) {
        const allowsHop = (from, to) => resolvePort(from, devices, "signal path")?.direction !== "in" && resolvePort(to, devices, "signal path")?.direction !== "out";
        const end = followCables(connections, flow.connectionIds, flow.from, allowsHop);
        if (!end || !samePort(end, flow.to)) invalid(`signalFlows[${i}].connectionIds`, "disconnected or misdirected signal path");
      }
      flow.connectionIds.forEach((id, j) => {
        if (!connections.has(id)) invalid(`signalFlows[${i}].connectionIds[${j}]`, `unknown connection ${id}`);
      });
    });
    project.cableRoutes.forEach((route, i) => {
      if (!connections.has(route.connectionId)) invalid(`cableRoutes[${i}].connectionId`, `unknown connection ${route.connectionId}`);
      if (!rooms.has(route.roomId)) invalid(`cableRoutes[${i}].roomId`, `unknown room ${route.roomId}`);
      if (route.status === "unplanned" && route.nodesM.length) invalid(`cableRoutes[${i}].nodesM`, "unplanned routes must have no nodes");
      if (route.status === "planned" && route.nodesM.length < 2) invalid(`cableRoutes[${i}].nodesM`, "planned routes require two or more nodes");
    });
    return project;
  }
  function serializeProject(project) {
    return JSON.stringify(validateProject(project), null, 2);
  }
  function parseProject(text) {
    if (typeof text !== "string") invalid("project", "expected JSON text");
    return validateProject(JSON.parse(text));
  }

  // src/domain/stage-placement.js
  var STAGE_HEIGHT = 0.08;
  var PLAN_STAGE_DEPTH = 2.2;
  var stageDepth = (roomDepth) => Math.min(1.8, roomDepth * 0.2);
  function standardStage(roomDepth) {
    return { depth: Math.min(2.1, roomDepth * 0.22), center: Math.min(1.08, roomDepth * 0.12) };
  }
  function stagePlacement(width3, depth2, stageWidth, footprint, floorStartZ = 0) {
    const preferredX = Math.max(1.1, width3 * 0.32);
    const platformDepth = stageDepth(depth2);
    const standard = standardStage(depth2);
    const front = Math.max(0, standard.center - standard.depth / 2);
    const back = Math.min(platformDepth, standard.center + standard.depth / 2);
    if (stageWidth >= footprint.width && back - front >= footprint.depth) {
      const travel = (stageWidth - footprint.width) / 2;
      return {
        x: Math.max(width3 / 2 - travel, Math.min(preferredX, width3 / 2 + travel)),
        y: STAGE_HEIGHT,
        z: Math.max(front + footprint.depth / 2, Math.min(1.2, back - footprint.depth / 2))
      };
    }
    const stageEnd = Math.max(floorStartZ, platformDepth, standard.center + standard.depth / 2);
    return { x: preferredX, y: 0, z: stageEnd + footprint.depth / 2 + 0.03 };
  }

  // ../shared/planning/catalog/devices/ndp600.js
  function ndp600Size() {
    const { widthMm, heightMm, depthMm } = ndp600_default.dimensions;
    return [widthMm, heightMm, depthMm].map((mm) => mm / 1e3);
  }

  // ../shared/interiors/fidelity-dimensions.js
  var FIDELITY_DIMENSIONS = {
    CV870: cameraSize("CV870"),
    CV210: cameraSize("CV210"),
    PVC: cameraSize("PVC"),
    NDP600: ndp600Size()
  };

  // src/domain/ndp200-placement.js
  function ndp200Placement(width3, depth2, stageWidth = width3) {
    return stagePlacement(width3, depth2, stageWidth, ndp200DimensionsM(), PLAN_STAGE_DEPTH);
  }
  function ndp200Pose(room, options, d90) {
    const open = tieredRoom(room);
    return { slide: options?.slide ?? open, shelf: options?.shelf ?? open, d90: d90 ?? options?.d90 ?? false };
  }

  // three-demo/src/scene-data.js
  var ROOM = Object.freeze({ width: 8, depth: 10, defaultHeight: 3 });
  var PRESETS = Object.freeze(["standard", "large", "lecture", "ultra"]);
  var DEFAULT_CAMERA_PLAN = Object.freeze({ teacher: "CV870", student: "CV870", studentQty: 1 });
  var colors = { s210: "#1ca78d", teacher: "#e87836", student: "#288fda", station: "#5576c7", ndp: "#b9783c", ifp: "#488cbe", display: "#6e7cda", speaker: "#75879b" };
  function podiumDevice(model, room, displayPlan, options, d90, standId) {
    const stageWidth = displayPlan ? displayPlan.stageMm / 1e3 : room.width;
    const device = { id: model.toLowerCase(), kind: "ndp", name: model, model, direction: "front", color: colors.ndp, mount: "floor" };
    if (model === "NDP200") {
      const { x: x2, y, z: z2 } = ndp200Placement(room.width, room.depth, stageWidth);
      return { ...device, x: x2, depth: z2, height: y, supportHeight: y, podium: ndp200Pose(room, options, d90) };
    }
    const stand = resolveTeachingStand(model, standId, "classroom");
    const footprint = stand || { width: sl100PlanningSize.widthMm / 1e3, depth: sl100PlanningSize.depthMm / 1e3 };
    const { x, y: supportHeight, z } = stagePlacement(room.width, room.depth, stageWidth, footprint);
    const height3 = model === "NDP600" ? supportHeight + stand.workHeight + FIDELITY_DIMENSIONS.NDP600[1] : supportHeight;
    return {
      ...device,
      x,
      depth: z,
      supportHeight,
      height: height3,
      podium: options,
      ...stand && { standId: stand.id, name: model + " \xB7 " + stand.label }
    };
  }
  function addScheduler(devices, room, namedHall) {
    const panel = RoomScheduler.forRoom(room.width, room.depth, namedHall);
    if (panel) devices.push({
      ...panel,
      kind: "scheduler",
      name: "CPL50 \xB7 Room Scheduler",
      planX: panel.x,
      planDepth: panel.y,
      depth: panel.y,
      height: panel.mountHeight,
      direction: panel.wallSide,
      mount: "side-wall",
      color: "#228877"
    });
  }
  function buildSnapshotScene(snapshot, options) {
    const error = validatePlanSnapshot(snapshot, options);
    if (error) return { error };
    const { room, layout, cameraPlan, visibility, displaySize } = snapshot;
    const { width: width3, depth: depth2 } = room;
    const devices = [];
    const add = (id, kind, source, x, z, height3, direction, extra = {}) => devices.push({
      id,
      kind,
      name: id,
      x,
      depth: z,
      height: height3,
      direction,
      color: colors[kind],
      planX: source.x,
      planDepth: source.y,
      ...extra
    });
    if (visibility.s210) layout.s210s.forEach((mic2, i) => add(
      `s210-${i + 1}`,
      "s210",
      mic2,
      mic2.x,
      mic2.y,
      2.7,
      mic2.facing === "down" ? "rear" : "front",
      { name: `S210 ${mic2.label || `S${i + 1}`}` }
    ));
    for (const role of ["teacher", "student"]) {
      if (!visibility[role]) continue;
      const modelId = cameraPlan[role], model = cameraModels[modelId];
      const cameras = role === "teacher" ? [layout.teacherCam] : layout.studentCams;
      cameras.forEach((camera, i) => add(
        role === "teacher" ? "teacher-camera" : `student-camera-${i + 1}`,
        role,
        camera,
        camera.x,
        camera.y,
        2.4,
        role === "teacher" ? "front" : "rear",
        {
          model: modelId,
          name: `${model.label} \xB7 ${role === "teacher" ? "Teacher" : `Student ${i + 1}`}`,
          hfov: model.roleHfov?.[role] || model.maxHfov,
          teleHfov: model.minHfov,
          maxDistance: model.roleMaxDistance?.[role]
        }
      ));
    }
    addScheduler(devices, room, snapshot.preset === "lecture" || snapshot.namedHall === true);
    const panel = layout.largeScreen;
    if (["NDP200", "NDP600", "NMP311"].includes(snapshot.qnexModel) || snapshot.qnexModel === "SL100" && snapshot.audioConfig?.pickupMode) {
      const device = podiumDevice(snapshot.qnexModel, room, snapshot.displayPlan, snapshot.podium, snapshot.audioConfig?.d90, snapshot.standId);
      devices.push({ ...device, planX: device.x, planDepth: device.depth });
    }
    const stationX = visibility.ifp ? Math.max(0.5, Math.min(layout.hub.x, panel.x - panel.width / 2 - 0.55)) : layout.hub.x;
    add("lcs-station", "station", layout.hub, stationX, 0, 1.5, "rear", { name: snapshot.hubName, mount: "front-wall" });
    if (visibility.ifp && snapshot.preset === caseId) for (const { part, x, z, elevation } of projectionPositions(width3, room.height)) {
      add("projection-" + part, "ifp", { x, y: z }, x, z, elevation, "rear", { projection: part, name: part, mount: part === "screen" ? "front-wall" : "ceiling" });
    }
    if (visibility.ifp && snapshot.preset !== caseId) add("ifp-1", "ifp", panel, panel.x, 0, 1.65, "rear", {
      name: snapshot.lang === "zh" ? "\u4E3B\u5C4F / IFP" : "Main Screen / IFP",
      mount: "front-wall",
      size: panel.width * Math.sqrt(337) / (0.0254 * 16),
      panel: legacyDisplays(width3, panel, true, [], displaySize).screens[0]
    });
    if (visibility.display) layout.displays.forEach((display, i) => {
      if (display.mount === "ceiling") {
        add(
          "display-" + display.id,
          "display",
          display,
          display.x,
          display.y,
          ceilingDisplayHeight(displaySize, room.height),
          "rear",
          { name: snapshot.displayName + " " + display.id, size: Number(displaySize), mount: "ceiling" }
        );
        return;
      }
      const left = String(display.id).startsWith("L");
      add(`display-${i + 1}`, "display", display, left ? 0 : width3, display.y, 2.1, "rear", {
        name: `${snapshot.displayName} ${display.id} \xB7 ${displaySize}"`,
        size: Number(displaySize),
        mount: "side-wall",
        wallSide: left ? "left" : "right",
        panel: DisplayFit.standard(left ? "left" : "right", Number(displaySize), `display-${i + 1}`, display.x, display.y)
      });
    });
    if (visibility.speaker) layout.speakers.forEach((speaker, i) => {
      const mount = speakerMount(room, speaker, i, layout.speakers.length);
      const specified = speaker.model || snapshot.audioConfig?.speakerModel || ps610_default.label;
      const model = isPS610Model(specified) ? ps610_default.label : specified;
      add(`${model.toLowerCase()}-${i + 1}`, "speaker", speaker, mount.x, mount.depth, mount.height ?? 2.5, mount.direction, {
        model,
        name: `${audioText(model, "en")} ${i + 1}`,
        mount: mount.mount
      });
    });
    const warnings = devices.some((device) => device.maxDistance && (device.kind === "teacher" ? device.depth : depth2 - device.depth) > device.maxDistance) ? ["cameraRange"] : [];
    if (snapshot.audioConfig?.pickupMode !== "wireless") warnings.push(...microphoneWarnings(layout.s210s, width3, depth2));
    return {
      room: { ...room, ...snapshot.furnitureStyle && { furnitureStyle: snapshot.furnitureStyle } },
      devices,
      plan: layout,
      warnings,
      audioPlan: evaluateAudioPlan({
        width: width3,
        depth: depth2,
        height: room.height,
        furnitureStyle: snapshot.furnitureStyle,
        speakers: devices.filter((d) => d.kind === "speaker"),
        s210s: visibility.s210 ? layout.s210s : [],
        s210Count: visibility.s210 ? layout.s210s.length : 0,
        speakerCount: visibility.speaker ? layout.speakers.length : 0,
        qnexModel: snapshot.qnexModel || "NDP600",
        audioConfig: snapshot.audioConfig
      }),
      recommendation: getLongRoomRecommendation(
        depth2,
        width3,
        width3 * depth2,
        { longReasonFar: "", longReasonMid: "", longReasonNear: "" }
      )
    };
  }
  function microphoneWarnings(mics, width3, depth2) {
    if (!mics.length) return [];
    const coverage = calculateS210Coverage(mics, width3, depth2);
    const target = mics.length <= 2 ? [80, 95] : [75, 85];
    return coverage.best < target[0] || coverage.limit < target[1] ? ["pickupUnmet"] : [];
  }

  // three-demo/src/has10-layout.js
  var HAS10 = resolveTeachingStand("NDP600", "has10", "classroom");
  function has10Placement(width3, depth2, stageWidth = width3) {
    const { x, y: supportHeight, z } = stagePlacement(width3, depth2, stageWidth, HAS10);
    return { x, depth: z, supportHeight, height: supportHeight + HAS10.workHeight + FIDELITY_DIMENSIONS.NDP600[1] };
  }

  // src/domain/standard-wiring.js
  var standardWiringId = "lcs-classroom-10x8";
  function wireStandardClassroom(project) {
    const snapshot = project.source.snapshot, { width: width3, depth: depth2, height: height3 } = snapshot.room;
    if (!(width3 === 8 && depth2 === 10 || width3 === 10 && depth2 === 8) || snapshot.qnexModel !== "NDP600") return;
    const { devices, physicalConnections, cableRoutes } = project;
    const roomId2 = project.rooms[0].roomId, flags = snapshot.visibility;
    const station = devices.find((d) => d.modelId === "qnex.lcs810-gen2");
    const podium = devices.find((d) => d.modelId === "qnex.ndp600");
    if (!station || !podium || project.source.wiringPreset || physicalConnections.length) return;
    project.source.wiringPreset = standardWiringId;
    const enabled = devices.filter((d) => flags[d.role] !== false);
    const microphones = enabled.filter((d) => d.modelId === "qnex.s210");
    const speakers = enabled.filter((d) => d.modelId === "qnex.ps610" || d.modelId === "qnex.ebs-630");
    const screens = enabled.filter((d) => d.modelId === "lcs.ifp" || d.modelId === "lcs.display");
    function cable(a, portA, b, portB, medium) {
      const connectionId = "std-" + (physicalConnections.length + 1);
      physicalConnections.push({ connectionId, medium, from: { instanceId: a.instanceId, portKey: portA }, to: { instanceId: b.instanceId, portKey: portB } });
      cableRoutes.push({ routeId: "route-" + connectionId, connectionId, roomId: roomId2, status: "unplanned", nodesM: [] });
    }
    function accessory(modelId, name) {
      const d = { instanceId: roomId2 + "/" + modelId, modelId, roomId: roomId2, role: "site-equipment", legacyId: name, positionM: null, placementSource: "unplaced" };
      devices.push(d);
      return d;
    }
    enabled.filter((d) => ["qnex.cv870", "qnex.cv210"].includes(d.modelId)).slice(0, 3).forEach((d, i) => cable(d, "LAN", station, "PoE " + (i + 1), "ethernet"));
    microphones.slice(0, 2).forEach((d, i) => cable(d, "MIC OUT", station, "MIC " + (i + 1), "audio"));
    cable(station, "USB UVC", podium, "OPS USB", "usb");
    screens.slice(0, 3).forEach((d, i) => cable(podium, "HDMI OUT " + (i + 1), d, "HDMI IN", "hdmi"));
    const front = screens.find((d) => d.modelId === "lcs.ifp");
    if (front) {
      cable(podium, "RS232", front, "RS232", "rs232");
      cable(front, "HDMI OUT", station, "HDMI IN 1", "hdmi");
    }
    const audio = evaluateAudioPlan({
      width: width3,
      depth: depth2,
      height: height3,
      qnexModel: snapshot.qnexModel,
      s210Count: microphones.length,
      speakerCount: speakers.length,
      audioConfig: snapshot.audioConfig || {},
      minimum: null
    });
    speakers.slice(0, audio.builtInSpeakers).forEach((d, i) => cable(podium, i ? "SPK R" : "SPK L", d, "SPK IN", "speaker"));
    if (audio.purchaseAmplifiers === 1) {
      const amplifier = accessory("takstar.eka415", "EKA-415");
      cable(podium, "AUDIO OUT", amplifier, "MUSIC IN", "audio");
      speakers.slice(audio.builtInSpeakers, audio.builtInSpeakers + 4).forEach((d, i) => cable(amplifier, "CH " + (i + 1), d, "SPK IN", "speaker"));
    }
  }

  // src/domain/lcs-project.js
  var roomId = "room-1";
  var frame = "front-left-floor/x-right/y-up/z-depth";
  var collectionForRole = { student: "studentCams", s210: "s210s", speaker: "speakers", display: "displays" };
  var fixedModels = { station: "qnex.lcs810-gen2", s210: "qnex.s210", ifp: "lcs.ifp", display: "lcs.display" };
  function modelIdOf(device) {
    if (device.kind === "speaker" && isPS610Model(device.model)) return ps610_default.modelId;
    const id = device.projection ? "lcs." + device.projection : fixedModels[device.kind] || "qnex." + device.model.toLowerCase();
    if (!getDeviceModel(id)) throw new Error("Unknown LCS device model: " + id);
    return id;
  }
  function installationScene(snapshot) {
    const error = validatePlanSnapshot(snapshot);
    if (error) throw new Error(error);
    const visibility = Object.fromEntries(Object.keys(snapshot.visibility).map((key2) => [key2, true]));
    const complete = { ...snapshot, visibility };
    const scene = buildSnapshotScene(complete, { geometry: false });
    if (scene.error) throw new Error(scene.error);
    if (snapshot.version === 2 && snapshot.preset !== "hall26x15") {
      const host = scene.devices.find((d) => d.kind === "station");
      host.x = snapshot.layout.hub.x;
      host.depth = snapshot.layout.hub.y;
      return applyDisplayScene(scene, snapshot.displayPlan).devices;
    }
    if (!snapshot.visibility.ifp) scene.devices.find((d) => d.kind === "station").x = snapshot.layout.hub.x;
    return scene.devices;
  }
  function importInstances(snapshot, legacyController = false) {
    const ordinals = /* @__PURE__ */ new Map(), used = /* @__PURE__ */ new Set();
    const devices = installationScene(snapshot).filter((device) => device.kind !== "ndp" || device.model !== "NMP311" && !legacyController).map((device) => {
      const role = device.kind;
      const index = ordinals.get(role) || 0;
      ordinals.set(role, index + 1);
      const point = snapshot.layout[collectionForRole[role]]?.[index];
      const key2 = snapshot.version === 2 && device.panel ? device.panel.id : point?.id;
      let instanceId = roomId + "/" + role + "/" + (key2 == null ? "legacy-" + device.id : "id-" + encodeURIComponent(key2));
      while (used.has(instanceId)) instanceId += "~";
      used.add(instanceId);
      const record = {
        instanceId,
        roomId,
        role,
        modelId: modelIdOf(device),
        legacyId: device.id,
        positionM: { x: device.x, y: snapshot.installation?.mountHeights?.[device.id] ?? device.height, z: device.depth },
        placementSource: "legacy-rule"
      };
      if (device.panel) {
        const panel = device.panel;
        record.panel = {
          widthM: panel.widthMm / 1e3,
          heightM: panel.heightMm / 1e3,
          depthM: panel.depthMm / 1e3,
          offsetM: panel.offsetMm / 1e3,
          diagonalInches: panel.size,
          ...panel.assetId && panel.assetStamp && { assetId: panel.assetId, assetStamp: panel.assetStamp }
        };
      }
      return record;
    });
    const selected = snapshot.qnexModel && "qnex." + snapshot.qnexModel.toLowerCase();
    if (selected && !devices.some((device) => device.modelId === selected)) {
      devices.push({
        instanceId: roomId + "/controller",
        roomId,
        role: "controller",
        modelId: selected,
        legacyId: "system-controller",
        positionM: null,
        placementSource: "unplaced"
      });
    }
    return devices;
  }
  function createLcsProject(snapshot, projectId) {
    const devices = importInstances(snapshot);
    const addAudioUnit = (modelId, legacyId, ordinal = 1) => devices.push({
      instanceId: roomId + "/" + modelId + (ordinal > 1 ? "/" + ordinal : ""),
      modelId,
      legacyId,
      roomId,
      role: "site-equipment",
      positionM: null,
      placementSource: "unplaced"
    });
    if (snapshot.visibility.s210 && requiresA3006(snapshot.layout.s210s.length))
      addAudioUnit("lcs.a3006", "A3006");
    if (snapshot.audioConfig?.pickupMode === "wireless" || snapshot.audioConfig?.d90)
      addAudioUnit("lcs.d90", "D90");
    const project = {
      schemaVersion: "1.0.0",
      catalogVersion: CATALOG_VERSION,
      projectId,
      rooms: [{ roomId, frame, ...snapshot.furnitureStyle && { furnitureStyle: snapshot.furnitureStyle }, interiorSizeM: { ...snapshot.room }, ...snapshot.version === 2 && { stageWidthM: snapshot.displayPlan.stageMm / 1e3 } }],
      devices,
      physicalConnections: [],
      signalFlows: [],
      cableRoutes: [],
      source: { application: "LCS", snapshotVersion: snapshot.version, snapshot: JSON.parse(JSON.stringify(snapshot)) }
    };
    wireStandardClassroom(project);
    if (snapshot.visibility.speaker && snapshot.audioConfig?.speakerModel === "EBS-630") {
      const { purchaseAmplifiers } = evaluateAudioPlan({
        ...snapshot.room,
        qnexModel: snapshot.qnexModel,
        audioConfig: snapshot.audioConfig,
        speakerCount: snapshot.layout.speakers.length,
        minimum: null,
        s210Count: 0
      });
      const existing = devices.filter((d) => d.modelId === "takstar.eka415").length;
      for (let i = existing + 1; i <= purchaseAmplifiers; i++) addAudioUnit("takstar.eka415", "EKA-415 " + i, i);
    }
    return validateProject(project);
  }
  function restoreProjectScreen(screen2, panel) {
    const current = DisplayFit.resolve(screen2);
    if (!panel) return current;
    const mm = (metres) => Number((metres * 1e3).toFixed(6));
    const cached = { widthMm: mm(panel.widthM), heightMm: mm(panel.heightM), depthMm: mm(panel.depthM) };
    const matches = (spec) => Object.keys(cached).every((key2) => cached[key2] === spec[key2]);
    const inherited = panel.assetId ? panel.assetId === current.assetId && DisplayFit.matchesStamp(cached, panel.assetStamp) : matches(screen2) || matches(current);
    if (current.assetId && panel.diagonalInches === screen2.size && inherited) {
      return { ...current, offsetMm: mm(panel.offsetM) };
    }
    const { assetId, assetStamp, ...custom } = screen2;
    return { ...custom, ...cached, offsetMm: mm(panel.offsetM), size: panel.diagonalInches };
  }
  function openLcsProject(project) {
    validateProject(project);
    if (project.rooms.length !== 1 || project.source?.application !== "LCS") throw new Error("Expected a single-room LCS project");
    const room = project.rooms[0];
    const snapshot = { ...project.source.snapshot, room: { ...room.interiorSizeM }, ...room.furnitureStyle && { furnitureStyle: room.furnitureStyle } };
    if (snapshot.version === 2) {
      const mm = (metres) => Number((metres * 1e3).toFixed(6));
      if (!DisplayFit.valid(snapshot.displayPlan)) throw new Error("Invalid source display plan");
      const panelById = new Map(project.devices.filter((d) => d.panel).map((d) => [d.legacyId, d.panel]));
      snapshot.displayPlan = {
        ...snapshot.displayPlan,
        stageMm: room.stageWidthM === void 0 ? snapshot.displayPlan.stageMm : mm(room.stageWidthM),
        screens: snapshot.displayPlan.screens.map((screen2) => restoreProjectScreen(screen2, panelById.get(screen2.id)))
      };
    }
    const legacyController = snapshot.qnexModel === "NDP600" && !snapshot.standId && !snapshot.audioConfig?.pickupMode && project.devices.some((device) => device.role === "controller" && device.modelId === "qnex.ndp600" && device.legacyId === "system-controller");
    const originals = importInstances(snapshot, legacyController);
    const originalById = new Map(originals.map((device) => [device.instanceId, device]));
    const originalByRole = new Map(originals.map((device) => [device.role + ":" + device.legacyId, device]));
    const edits = /* @__PURE__ */ new Map();
    for (const device of project.devices) {
      if (device.role === "site-equipment" && ["site.switch", "takstar.eka415", "takstar.fe224n", "lcs.a3006", "lcs.d90"].includes(device.modelId)) continue;
      const key2 = device.role + ":" + device.legacyId;
      const old = originalById.get(device.instanceId) || originalByRole.get(key2);
      if (!old || old.modelId !== device.modelId || old.role !== device.role || device.roomId !== project.rooms[0].roomId) {
        throw new Error("Unsupported LCS scene instance: " + device.instanceId);
      }
      const binding = old.role + ":" + old.legacyId;
      if (edits.has(binding)) throw new Error("Duplicate LCS scene binding: " + binding);
      if (device.scale !== void 0 && device.scale !== 1) throw new Error("LCS uses the catalogue dimensions at 1:1 scale");
      let p = device.positionM;
      if (p && !old.positionM && device.placementSource !== "site") throw new Error("No LCS scene model for " + device.modelId);
      if (p && old.positionM && device.modelId === "qnex.ndp600" && !snapshot.standId && device.placementSource === "legacy-rule") {
        const legacy = has10Placement(snapshot.room.width, snapshot.room.depth, room.stageWidthM);
        const previous = { x: legacy.x, y: legacy.height, z: legacy.depth };
        p = Object.fromEntries(Object.entries(p).map(([axis, value]) => [axis, Math.abs(value - previous[axis]) < 1e-8 ? old.positionM[axis] : value]));
      }
      const changed = p && old.positionM && ["x", "y", "z"].some((axis) => p[axis] !== old.positionM[axis]);
      edits.set(binding, {
        modelId: old.modelId,
        instanceId: device.instanceId,
        removed: !p,
        position: changed ? p : null,
        rotation: device.rotation
      });
    }
    for (const old of originals) {
      if (!edits.has(old.role + ":" + old.legacyId)) edits.set(old.role + ":" + old.legacyId, { modelId: old.modelId, removed: true });
    }
    if (legacyController) edits.set("ndp:ndp600", edits.get("controller:system-controller"));
    return { snapshot, edits, project };
  }
  function readLcsProjectFile(text, projectId, { bom = false } = {}) {
    const raw = JSON.parse(text);
    const project = raw && Object.hasOwn(raw, "schemaVersion") ? parseProject(text) : createLcsProject(raw, projectId);
    if (bom) {
      const error = validatePlanSnapshot(project.source.snapshot);
      if (error) throw new Error(error);
    } else openLcsProject(project);
    return project;
  }
  function shareProject(project, { forScene = false } = {}) {
    const data = { ...project };
    if (forScene) delete data.commercial;
    return QnexHandoff.share("project", serializeProject(data));
  }

  // src/domain/quotation.js
  function quotationForPlan(v) {
    const { line } = window.Quotation;
    const stand = resolveTeachingStand(v.qnexModel, v.standId, "classroom");
    const lines = [...window.Quotation.qnexLines(v.qnexModel, stand), line("LCS810 GEN2", 1, "K3200N1-D15 recording host for lecture capture and USB hybrid learning. Audio-processing and interaction modules are optional; confirm ordered options.")];
    if (v.scheduler) lines.push(line("CPL50", 1, "Room Scheduler mounted outside the main entrance."));
    v.cameraBomLines.forEach((l) => lines.push(line(l.model.label, l.quantity, `${l.role === v.longDistanceCopy.teacher ? "Teacher" : "Student"} camera for lecture recording; confirm GEN2 protocol, tracking and power compatibility.`)));
    if (v.audioPlan.d90) lines.push(line("D90", 1, "Dual-channel wireless system for teacher and student speech."));
    if (v.audioPlan.miniMixer) lines.push(line("4-Channel Mini Line Mixer", 1, "Combines the gooseneck base and the D90 receiver for the NDP200 microphone input."));
    if (v.showS210 && v.s210s.length) {
      const zone = v.audioPlan.studentPickup ? "Stage and student seating" : v.audioPlan.wireless ? "Stage" : "Distributed room";
      lines.push(line("S210", v.s210s.length, zone + " pickup for recording only. Keep the recording mix out of local PA."));
    }
    if (v.audioPlan.a3006Required) lines.push(line("A3006", 1, "Recording input expansion for S210 microphones. Confirm GEN2 routing and USB conferencing compatibility."));
    if (v.showSpeakers) lines.push({ ...line(v.audioPlan.model, v.speakers.length, "Room sound reinforcement speaker. Amplification and load matching require confirmation."), ...audioQuoteFields(v.audioPlan.model) });
    if (v.needsCameraPoEExpansion) lines.push(line("External PoE switch", 1, "Camera network expansion; select model, PoE budget, VLAN and control path."));
    if (v.audioPlan.purchaseAmplifiers) lines.push({ ...line("EKA-415", v.audioPlan.purchaseAmplifiers, `Required external amplifier. Q-NEX serves ${v.audioPlan.builtInSpeakers} speakers; external amplifier(s) serve ${v.audioPlan.externalSpeakers}. One speaker per channel; confirm limiter/gain commissioning and AC220V/50Hz supply.`), ...audioQuoteFields("EKA-415") });
    if (v.displayPlan) {
      const included = v.displayPlan.screens.filter((screen2) => screen2.zone === "front" ? v.showLargeScreen : v.showDisplays);
      for (const { screen: screen2, count } of DisplayFit.groups(included)) {
        lines.push(line(DisplayFit.quotationName(screen2), count, `${screen2.widthMm} \xD7 ${screen2.heightMm} \xD7 ${screen2.depthMm} mm`));
      }
    } else if (v.showLargeScreen && v.preset === "hall26x15") {
      lines.push(line("200-inch motorized projection screen", 1, "Stage presentation screen."), line("Laser projector", 1, "Ceiling projector for the stage screen. Confirm throw and light output."));
    } else if (v.showLargeScreen) lines.push(line("QA1400 Pro 86-inch", 1, "86-inch interactive flat panel for teaching presentations, touch interaction and hybrid learning."));
    if (!v.displayPlan && v.showDisplays) lines.push(line(`Auxiliary Display / TV ${v.displaySize}-inch`, v.displays.length, "Auxiliary display coverage; model, mounting and signal distribution require selection."));
    return {
      sceneKind: "lcs",
      qnexModel: v.qnexModel,
      sceneHash: () => sharePlanSnapshot({ ...createPlanSnapshot({ ...v, lang: "en" }), installation: v.installation }),
      title: "LCS GEN2 Hybrid Learning",
      projectTitle: v.projectTitle.trim(),
      width: v.roomWidth,
      depth: v.roomLength,
      lines,
      notes: [
        ...v.showStudentCam && v.studentDistanceWarning ? [`The farthest student is beyond the ${v.studentMaxDistance} m tracking range. Verify framing at the back row and adjust camera placement or lens selection.`] : [],
        ...v.showTeacherCam && v.teacherDistanceWarning ? [`The teacher camera exceeds its ${v.teacherMaxDistance} m tracking range. Check the teaching area and camera position.`] : [],
        ...audioPlanNotes(v.audioPlan, v.audioConfig)
      ],
      audioPlan: v.audioPlan,
      summary: `Teaching, hybrid learning and unified room control with ${v.qnexModel} and LCS lecture capture.`,
      detail: window.Quotation.scenarioDetail(v.qnexModel, true)
    };
  }

  // src/drag.js
  var createDragHandler = ({
    isDragging,
    svgRef,
    roomWidth,
    roomLength,
    revX,
    revY,
    moveDisplay,
    setTeacherCam,
    setStudentCams,
    s210s,
    setS210s,
    setHub,
    setLargeScreen,
    speakers,
    setSpeakers,
    displays,
    setDisplays
  }) => (e) => {
    if (!isDragging || !svgRef.current) return;
    const svg = svgRef.current;
    const group = svg.getElementById("rotated-group");
    if (!group) return;
    const point = svg.createSVGPoint();
    point.x = e.clientX;
    point.y = e.clientY;
    const CTM = group.getScreenCTM();
    if (!CTM) return;
    const localPoint = point.matrixTransform(CTM.inverse());
    const px = localPoint.x;
    const py = localPoint.y;
    const nx = Math.max(0.1, Math.min(roomWidth - 0.1, revX(px)));
    const ny = Math.max(0.1, Math.min(roomLength - 0.1, revY(py)));
    const cameraX = Math.max(0, Math.min(roomWidth, revX(px)));
    const cameraY = Math.max(0, Math.min(roomLength, revY(py)));
    if (isDragging.startsWith("lcd:")) moveDisplay(isDragging.slice(4), nx, ny);
    else if (isDragging === "teacher") setTeacherCam({ x: cameraX, y: cameraY });
    else if (isDragging.startsWith("student-")) {
      const cameraId = parseInt(isDragging.split("-")[1]);
      setStudentCams((cameras) => cameras.map(
        (camera) => camera.id === cameraId ? { ...camera, x: cameraX, y: cameraY } : camera
      ));
    } else if (isDragging.startsWith("s210-")) {
      const idx = parseInt(isDragging.split("-")[1]);
      const newS210s = [...s210s];
      const targetIdx = newS210s.findIndex((m) => m.id === idx);
      if (targetIdx > -1) {
        newS210s[targetIdx] = { ...newS210s[targetIdx], x: nx, y: ny };
        setS210s(newS210s);
      }
    } else if (isDragging === "hub") setHub({ x: nx, y: ny });
    else if (isDragging === "largeScreen") setLargeScreen((screen2) => ({ ...screen2, x: nx, y: ny }));
    else if (isDragging.startsWith("spk-")) {
      const idx = speakers.findIndex((p) => String(p.id) === isDragging.slice(4));
      if (idx < 0) return;
      const newSpks = [...speakers];
      const moved = { ...newSpks[idx], x: nx, y: ny };
      newSpks[idx] = moved.mount === "ceiling" ? moved : speakerPoint(
        { width: roomWidth, depth: roomLength },
        moved,
        idx,
        speakers.length
      );
      setSpeakers(newSpks);
    } else if (isDragging.startsWith("disp-")) {
      const idParts = isDragging.split("-");
      const targetId = idParts[1];
      const newDisps = [...displays];
      const idx = newDisps.findIndex((d) => d.id === targetId);
      if (idx > -1) {
        newDisps[idx] = { ...newDisps[idx], x: nx, y: ny };
        setDisplays(newDisps);
      }
    }
  };

  // src/exportPng.js
  var exportSvgPng = ({ svgRef, isRotated, vbW, vbH, projectTitle }) => {
    if (!svgRef.current) return;
    const svgElement = svgRef.current;
    const copy2 = svgElement.cloneNode(true);
    const originalLabels = svgElement.querySelectorAll("text");
    copy2.querySelectorAll("text").forEach((label, index) => {
      const style = getComputedStyle(originalLabels[index]);
      for (const property of ["font-family", "font-size", "font-weight", "letter-spacing"]) {
        label.style.setProperty(property, style.getPropertyValue(property));
      }
    });
    const svgString = new XMLSerializer().serializeToString(copy2);
    const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      const dpiScale = 2;
      const w = isRotated ? vbH : vbW;
      const h = isRotated ? vbW : vbH;
      canvas.width = w * dpiScale;
      canvas.height = h * dpiScale;
      const context = canvas.getContext("2d");
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";
      context.scale(dpiScale, dpiScale);
      context.drawImage(image, 0, 0);
      const pngUrl = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.href = pngUrl;
      downloadLink.download = `${projectTitle.trim().replace(/\s+/g, "-")}-layout.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      URL.revokeObjectURL(url);
    };
    image.src = url;
  };

  // src/appContext.js
  var AppContext = React.createContext(null);
  var useApp = () => React.useContext(AppContext);

  // src/student-pickup-copy.js
  var keys = [
    "distributed",
    "wireless",
    "enable",
    "stageOnly",
    "student",
    "auto",
    "stage",
    "total",
    "recommended",
    "best",
    "limit",
    "miss",
    "rows",
    "unknown",
    "hidden",
    "review"
  ];
  var copy = {
    en: [
      "Distributed S210 recording",
      "D90 PA + S210 recording",
      "Record students with S210 too",
      "2 S210 fixed on stage for recording. Students use the D90 handheld.",
      "Student S210",
      "Auto",
      "Stage",
      "Total",
      "Recommended",
      "Seats in best range",
      "Limit only",
      "Out of range",
      "Affected rows",
      "No seat layout to verify pickup",
      "S210 hidden. Enable student pickup to restore it.",
      "Engineering review"
    ],
    zh: [
      "S210 \u5206\u5E03\u5F0F\u5F55\u64AD\u62FE\u97F3",
      "D90 \u6269\u58F0 + S210 \u5F55\u64AD",
      "\u5B66\u751F\u533A\u4E5F\u4F7F\u7528 S210 \u5F55\u64AD\u62FE\u97F3",
      "\u8BB2\u53F0\u56FA\u5B9A 2 \u6839 S210\uFF0C\u4EC5\u7528\u4E8E\u5F55\u64AD\u3002\u5B66\u751F\u53D1\u8A00\u7528 D90 \u624B\u6301\u9EA6\u3002",
      "\u5B66\u751F\u533A S210",
      "\u81EA\u52A8",
      "\u8BB2\u53F0",
      "\u5408\u8BA1",
      "\u63A8\u8350",
      "\u6700\u4F73\u8303\u56F4\u5185\u5EA7\u4F4D",
      "\u4EC5\u5728\u6781\u9650\u8303\u56F4",
      "\u672A\u8986\u76D6",
      "\u53D7\u5F71\u54CD\u7684\u6392",
      "\u65E0\u6709\u6548\u5EA7\u4F4D\u6570\u636E\uFF0C\u65E0\u6CD5\u6838\u7B97\u8986\u76D6",
      "S210 \u5DF2\u9690\u85CF\u3002\u5F00\u542F\u5B66\u751F\u533A\u62FE\u97F3\u5C06\u6062\u590D\u663E\u793A\u3002",
      "\u9700\u5DE5\u7A0B\u590D\u6838"
    ],
    ko: [
      "S210 \uBD84\uC0B0 \uB179\uC74C",
      "D90 \uD655\uC131 + S210 \uB179\uC74C",
      "\uD559\uC0DD\uC11D\uB3C4 S210\uC73C\uB85C \uB179\uC74C",
      "\uBB34\uB300 S210 2\uAC1C\uB294 \uB179\uC74C \uC804\uC6A9\uC785\uB2C8\uB2E4. \uD559\uC0DD\uC740 D90 \uD578\uB4DC \uB9C8\uC774\uD06C\uB97C \uC0AC\uC6A9\uD569\uB2C8\uB2E4.",
      "\uD559\uC0DD\uC11D S210",
      "\uC790\uB3D9",
      "\uBB34\uB300",
      "\uD569\uACC4",
      "\uAD8C\uC7A5",
      "\uCD5C\uC801 \uBC94\uC704 \uC88C\uC11D",
      "\uD55C\uACC4 \uBC94\uC704\uB9CC",
      "\uBC94\uC704 \uBC16",
      "\uD574\uB2F9 \uC5F4",
      "\uC88C\uC11D \uBC30\uCE58\uAC00 \uC5C6\uC5B4 \uD655\uC778\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4",
      "S210 \uC228\uAE40. \uD559\uC0DD\uC11D \uB179\uC74C\uC744 \uCF1C\uBA74 \uD45C\uC2DC\uB429\uB2C8\uB2E4.",
      "\uAE30\uC220 \uAC80\uD1A0 \uD544\uC694"
    ],
    ja: [
      "S210 \u5206\u6563\u9332\u97F3",
      "D90 \u62E1\u58F0 + S210 \u9332\u97F3",
      "\u5B66\u751F\u5E2D\u3067\u3082 S210 \u3092\u4F7F\u3063\u3066\u9332\u97F3",
      "\u6559\u58C7\u306E S210 \u306F\u9332\u97F3\u5C02\u7528\u3067 2 \u672C\u56FA\u5B9A\u3067\u3059\u3002\u5B66\u751F\u306F D90 \u306E\u30CF\u30F3\u30C9\u30DE\u30A4\u30AF\u3092\u4F7F\u7528\u3057\u307E\u3059\u3002",
      "\u5B66\u751F\u5E2D S210",
      "\u81EA\u52D5",
      "\u6559\u58C7",
      "\u5408\u8A08",
      "\u63A8\u5968",
      "\u6700\u9069\u7BC4\u56F2\u5185\u306E\u5E2D",
      "\u9650\u754C\u7BC4\u56F2\u306E\u307F",
      "\u7BC4\u56F2\u5916",
      "\u8A72\u5F53\u5217",
      "\u5EA7\u5E2D\u60C5\u5831\u304C\u306A\u3044\u305F\u3081\u7B97\u51FA\u3067\u304D\u307E\u305B\u3093",
      "S210 \u306F\u975E\u8868\u793A\u3067\u3059\u3002\u5B66\u751F\u5E2D\u9332\u97F3\u3092\u6709\u52B9\u306B\u3059\u308B\u3068\u8868\u793A\u3055\u308C\u307E\u3059\u3002",
      "\u6280\u8853\u78BA\u8A8D\u304C\u5FC5\u8981"
    ],
    mn: [
      "S210 \u0442\u0430\u0440\u0445\u043C\u0430\u043B \u0431\u0438\u0447\u043B\u044D\u0433",
      "D90 \u04E9\u0441\u0433\u04E9\u043B\u0442 + S210 \u0431\u0438\u0447\u043B\u044D\u0433",
      "\u0421\u0443\u0440\u0430\u0433\u0447\u0434\u044B\u043D \u0434\u0443\u0443\u0433 \u043C\u04E9\u043D S210-\u0430\u0430\u0440 \u0431\u0438\u0447\u0438\u0445",
      "\u0422\u0430\u0439\u0437\u043D\u044B 2 S210 \u0437\u04E9\u0432\u0445\u04E9\u043D \u0431\u0438\u0447\u043B\u044D\u0433\u0442 \u0430\u0448\u0438\u0433\u043B\u0430\u0433\u0434\u0430\u043D\u0430. \u0421\u0443\u0440\u0430\u0433\u0447\u0438\u0434 D90 \u0433\u0430\u0440 \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D \u0445\u044D\u0440\u044D\u0433\u043B\u044D\u043D\u044D.",
      "\u0421\u0443\u0440\u0430\u0433\u0447\u0434\u044B\u043D S210",
      "\u0410\u0432\u0442\u043E\u043C\u0430\u0442",
      "\u0422\u0430\u0439\u0437",
      "\u041D\u0438\u0439\u0442",
      "\u0421\u0430\u043D\u0430\u043B",
      "\u041E\u043D\u043E\u0432\u0447\u0442\u043E\u0439 \u0431\u04AF\u0441\u0438\u0439\u043D \u0441\u0443\u0443\u0434\u0430\u043B",
      "\u0417\u0430\u0445\u044B\u043D \u0431\u04AF\u0441",
      "\u0425\u0430\u043C\u0440\u0430\u0445\u0433\u04AF\u0439",
      "\u041D\u04E9\u043B\u04E9\u04E9\u043B\u0441\u04E9\u043D \u044D\u0433\u043D\u044D\u044D",
      "\u0421\u0443\u0443\u0434\u043B\u044B\u043D \u043C\u044D\u0434\u044D\u044D\u043B\u044D\u043B \u0430\u043B\u0433\u0430",
      "S210 \u043D\u0443\u0443\u0433\u0434\u0441\u0430\u043D. \u0421\u0443\u0440\u0430\u0433\u0447\u0434\u044B\u043D \u0431\u0438\u0447\u043B\u044D\u0433\u0438\u0439\u0433 \u0430\u0441\u0430\u0430\u0436 \u0445\u0430\u0440\u0443\u0443\u043B\u043D\u0430 \u0443\u0443.",
      "\u0418\u043D\u0436\u0435\u043D\u0435\u0440\u0438\u0439\u043D \u0445\u044F\u043D\u0430\u043B\u0442"
    ],
    es: [
      "Grabaci\xF3n distribuida S210",
      "Refuerzo D90 + grabaci\xF3n S210",
      "Grabar tambi\xE9n a los alumnos con S210",
      "2 S210 fijos en el escenario solo para grabar. Los alumnos usan el micr\xF3fono de mano D90.",
      "S210 para alumnos",
      "Auto",
      "Escenario",
      "Total",
      "Recomendado",
      "Asientos en zona \xF3ptima",
      "Solo en el l\xEDmite",
      "Sin cobertura",
      "Filas afectadas",
      "Falta el plano de asientos",
      "S210 ocultos. Active la captaci\xF3n de alumnos para verlos.",
      "Revisi\xF3n t\xE9cnica"
    ],
    fr: [
      "Enregistrement r\xE9parti S210",
      "Sonorisation D90 + enregistrement S210",
      "Enregistrer aussi les \xE9l\xE8ves avec des S210",
      "2 S210 fixes sur sc\xE8ne pour l\u2019enregistrement uniquement. Les \xE9l\xE8ves utilisent le micro \xE0 main D90.",
      "S210 \xE9l\xE8ves",
      "Auto",
      "Sc\xE8ne",
      "Total",
      "Recommand\xE9",
      "Places en zone optimale",
      "En limite seule",
      "Hors zone",
      "Rangs concern\xE9s",
      "Plan des places non disponible",
      "S210 masqu\xE9s. Activez la captation des \xE9l\xE8ves pour les afficher.",
      "V\xE9rification technique"
    ],
    it: [
      "Registrazione distribuita S210",
      "Amplificazione D90 + registrazione S210",
      "Registra gli studenti anche con S210",
      "2 S210 fissi sul palco solo per la registrazione. Gli studenti usano il palmare D90.",
      "S210 studenti",
      "Auto",
      "Palco",
      "Totale",
      "Consigliati",
      "Posti in zona ottimale",
      "Solo al limite",
      "Fuori portata",
      "File interessate",
      "Nessuna disposizione dei posti valida",
      "S210 nascosti. Attiva la ripresa degli studenti per mostrarli.",
      "Verifica tecnica"
    ],
    hu: [
      "Elosztott S210 hangfelv\xE9tel",
      "D90 hangos\xEDt\xE1s + S210 felv\xE9tel",
      "Di\xE1kok hangj\xE1nak r\xF6gz\xEDt\xE9se S210 mikrofonokkal is",
      "A k\xE9t r\xF6gz\xEDtett sz\xEDnpadi S210 csak felv\xE9telre szolg\xE1l. A di\xE1kok a D90 k\xE9zi mikrofonj\xE1t haszn\xE1lj\xE1k.",
      "Di\xE1kt\xE9ri S210",
      "Automatikus",
      "Sz\xEDnpad",
      "\xD6sszesen",
      "Javasolt",
      "Optim\xE1lis lefedetts\xE9g",
      "Csak hat\xF3t\xE1von bel\xFCl",
      "Hat\xF3t\xE1von k\xEDv\xFCl",
      "\xC9rintett sorok",
      "Nincs \xE9rv\xE9nyes \xFCl\xE9srend",
      "Az S210 rejtett. A di\xE1kok felv\xE9tel\xE9nek bekapcsol\xE1sa megjelen\xEDti.",
      "M\u0171szaki ellen\u0151rz\xE9s"
    ],
    ar: [
      "\u062A\u0633\u062C\u064A\u0644 \u0645\u0648\u0632\u0639 \u0639\u0628\u0631 S210",
      "\u062A\u0636\u062E\u064A\u0645 D90 \u0648\u062A\u0633\u062C\u064A\u0644 S210",
      "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u0637\u0644\u0627\u0628 \u0623\u064A\u0636\u064B\u0627 \u0639\u0628\u0631 S210",
      "\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646\u0627 S210 \u062B\u0627\u0628\u062A\u0627\u0646 \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u0635\u0629 \u0644\u0644\u062A\u0633\u062C\u064A\u0644 \u0641\u0642\u0637. \u064A\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0637\u0644\u0627\u0628 \u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 D90 \u0627\u0644\u0645\u062D\u0645\u0648\u0644.",
      "S210 \u0644\u0644\u0637\u0644\u0627\u0628",
      "\u062A\u0644\u0642\u0627\u0626\u064A",
      "\u0627\u0644\u0645\u0646\u0635\u0629",
      "\u0627\u0644\u0645\u062C\u0645\u0648\u0639",
      "\u0627\u0644\u0645\u0642\u062A\u0631\u062D",
      "\u0627\u0644\u0645\u0642\u0627\u0639\u062F \u0636\u0645\u0646 \u0627\u0644\u0646\u0637\u0627\u0642 \u0627\u0644\u0623\u0645\u062B\u0644",
      "\u0639\u0646\u062F \u0627\u0644\u062D\u062F \u0641\u0642\u0637",
      "\u062E\u0627\u0631\u062C \u0627\u0644\u0646\u0637\u0627\u0642",
      "\u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u0645\u062A\u0623\u062B\u0631\u0629",
      "\u0644\u0627 \u062A\u062A\u0648\u0641\u0631 \u062E\u0631\u064A\u0637\u0629 \u0645\u0642\u0627\u0639\u062F",
      "\u062A\u0645 \u0625\u062E\u0641\u0627\u0621 S210. \u0641\u0639\u0651\u0644 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u0637\u0644\u0627\u0628 \u0644\u0625\u0638\u0647\u0627\u0631\u0647.",
      "\u0645\u0631\u0627\u062C\u0639\u0629 \u0641\u0646\u064A\u0629"
    ]
  };
  function pickupLabels(lang) {
    const entries = copy[lang] || copy.en;
    return Object.fromEntries(keys.map((key2, i) => [key2, entries[i]]));
  }

  // src/components/AudioPlanning.jsx
  function StudentSummary({ compact = false }) {
    const { audioPlan: p, lang, showS210, studentPickup, s210s } = useApp();
    const zh = lang === "zh", c = p.studentCoverage, labels2 = pickupLabels(lang);
    if (!showS210) return /* @__PURE__ */ React.createElement("span", null, zh ? "S210 \u5DF2\u9690\u85CF\uFF0C\u672A\u8BA1\u5165\u62A5\u4EF7\u3002" : lang === "en" ? "S210 is hidden and excluded from the quote." : labels2.hidden);
    if (!studentPickup) return /* @__PURE__ */ React.createElement("span", null, labels2.stageOnly);
    const count = s210s.length;
    const weak = c?.total ? c.total - c.best : 0;
    const rows = weak ? [...new Set(c.seats.filter((s) => s.status !== "best").map((s) => s.row + 1))].join(", ") : "";
    const review = !c?.total || weak > 0 || count >= S210_MAX_COUNT;
    return /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "student-result" + (review ? " needs-review" : ""),
        id: compact ? "student-pickup-warning" : "student-pickup-status",
        role: compact ? "status" : void 0,
        "data-student-best": c?.best,
        "data-student-total": c?.total
      },
      compact ? /* @__PURE__ */ React.createElement("b", null, zh ? `S210 \u5171 ${count} \u6839` : `S210 \xD7 ${count}`) : /* @__PURE__ */ React.createElement("b", null, zh ? `\u8BB2\u53F0 2 \uFF0B \u5B66\u751F\u533A ${count - 2} \uFF1D \u5171 ${count} \u6839` : `${labels2.stage} 2 + ${labels2.student} ${count - 2} \xB7 ${labels2.total} ${count}`),
      c?.total ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("span", null, zh ? `\u63A8\u8350\u5171 ${p.studentRecommended + 2} \u6839 \xB7 \u6700\u4F73 ${c.best}/${c.total} \u5E2D` : `${labels2.recommended} ${p.studentRecommended + 2} \xB7 ${labels2.best} ${c.best}/${c.total}`), weak > 0 && /* @__PURE__ */ React.createElement("strong", null, zh ? `\u26A0 ${weak} \u5E2D\u672A\u8FBE\u6700\u4F73\u8986\u76D6` : lang === "en" ? `\u26A0 ${weak} seats outside best range` : `\u26A0 ${labels2.review} \xB7 ${weak}`), !compact && /* @__PURE__ */ React.createElement("span", null, zh ? `\u4EC5\u6781\u9650\u8303\u56F4 ${c.limit - c.best} \u5E2D \xB7 \u672A\u8986\u76D6 ${c.total - c.limit} \u5E2D` : `${labels2.limit} ${c.limit - c.best} \xB7 ${labels2.miss} ${c.total - c.limit}`), !compact && weak > 0 && /* @__PURE__ */ React.createElement("span", null, zh ? `\u8BF7\u590D\u6838\u7B2C ${rows} \u6392` : `${labels2.rows} ${rows}`)) : /* @__PURE__ */ React.createElement("strong", null, labels2.unknown),
      count >= S210_MAX_COUNT && /* @__PURE__ */ React.createElement("strong", null, labels2.review)
    );
  }
  function PickupSuggestion() {
    const { audioPlan: p, audioConfig, s210Request, lang, showS210, handleAdoptSuggested, roomIsValid } = useApp();
    if (!roomIsValid) return null;
    if (p.wireless) return /* @__PURE__ */ React.createElement("div", { id: "pickup-suggestion", "data-mode": audioConfig.studentPickup ? audioConfig.studentCount == null ? "auto" : "fixed" : "stage", className: "lcs-pickup-summary" }, /* @__PURE__ */ React.createElement(StudentSummary, { compact: true }));
    if (!showS210 || !p.minimum) return null;
    const zh = lang === "zh";
    return /* @__PURE__ */ React.createElement("div", { id: "pickup-suggestion", className: "lcs-pickup-summary", "data-mode": s210Request.mode }, /* @__PURE__ */ React.createElement("span", null, zh ? `S210\uFF1A\u6700\u4F4E ${p.minimum.count} \xB7 \u5F53\u524D ${p.actualCount}` : `S210: minimum ${p.minimum.count} \xB7 selected ${p.actualCount}`, " \xB7 ", s210Request.mode === "auto" ? zh ? "\u81EA\u52A8" : "Automatic" : zh ? "\u6307\u5B9A\u6570\u91CF" : "Specified quantity"), p.reviewSuggested && p.suggestedCount > p.minimum.count && /* @__PURE__ */ React.createElement("span", null, zh ? `\u5EFA\u8BAE\u4EBA\u5DE5\u8BC4\u4F30 ${p.suggestedCount} \u652F\uFF1B\u8986\u76D6\u4E3A\u4F30\u7B97\u3002` : `Review ${p.suggestedCount} microphones on site; coverage is estimated.`), p.reviewSuggested && p.suggestedCount > p.actualCount && /* @__PURE__ */ React.createElement(
      "button",
      {
        id: "adopt-s210-suggestion",
        onClick: handleAdoptSuggested,
        className: "border rounded px-2 py-1"
      },
      zh ? `\u91C7\u7528 ${p.suggestedCount} \u652F` : `Use ${p.suggestedCount}`
    ), p.belowMinimum ? /* @__PURE__ */ React.createElement("strong", { role: "alert", className: "lcs-warning" }, zh ? "\u26A0 \u4F4E\u4E8E\u63A8\u8350\u4E0B\u9650\uFF0C\u8BF7\u590D\u6838\u62FE\u97F3\u8986\u76D6" : "\u26A0 Below minimum. Review pickup coverage.") : p.engineeringReview && /* @__PURE__ */ React.createElement("strong", null, zh ? "\u5BB9\u91CF\u6216\u8986\u76D6\u9700\u5DE5\u7A0B\u590D\u6838" : "Capacity / coverage needs engineering review"));
  }
  function AudioEquipmentControls({ children }) {
    const { audioConfig, setAudioConfig, setSpeakerModel, audioPlan, qnexModel, lang, th, studentPickup, changeStudentPickup, showS210, setShowS210 } = useApp();
    const zh = lang === "zh", labels2 = pickupLabels(lang);
    const update = (key2, field, value) => setAudioConfig((current) => ({ ...current, [key2]: { ...current[key2], [field]: value } }));
    const gap = ceilingWarning(audioPlan, lang);
    const inputClass = `${th.inputBg} ${th.inputText} border rounded p-1 w-full`;
    return /* @__PURE__ */ React.createElement("fieldset", { id: "audio-equipment", className: "lcs-audio-equipment" }, /* @__PURE__ */ React.createElement("legend", null, zh ? "\u5F55\u64AD\u62FE\u97F3\u4E0E\u73B0\u573A\u6269\u58F0" : "Recording and room audio"), /* @__PURE__ */ React.createElement("label", null, zh ? "\u97F3\u7BB1\u90E8\u7F72" : "Loudspeaker deployment", /* @__PURE__ */ React.createElement("select", { id: "speaker-model", className: inputClass, value: audioConfig.speakerModel, onChange: (e) => setSpeakerModel(e.target.value) }, /* @__PURE__ */ React.createElement("option", { value: "PS610" }, zh ? "PS610 \u58C1\u6302\u6269\u58F0" : "PS610 wall speakers"), /* @__PURE__ */ React.createElement("option", { value: "EBS-630" }, zh ? "\u5438\u9876\u6269\u58F0\u65B9\u6848" : "Ceiling speaker system"))), audioPlan.ceiling && /* @__PURE__ */ React.createElement("div", { "data-ceiling-spec": true }, ceilingSpec(lang)), gap && /* @__PURE__ */ React.createElement("p", { className: "lcs-warning", role: "alert" }, gap), /* @__PURE__ */ React.createElement("label", null, zh ? "\u8BDD\u7B52\u7528\u9014" : "Microphone routing", /* @__PURE__ */ React.createElement("select", { id: "pickup-mode", disabled: audioConfig.speakerModel === "EBS-630", className: inputClass, value: audioConfig.pickupMode, onChange: (e) => setAudioConfig((c) => ({ ...c, pickupMode: e.target.value, studentPickup: false, studentCount: null })) }, /* @__PURE__ */ React.createElement("option", { value: "distributed" }, labels2.distributed), /* @__PURE__ */ React.createElement("option", { value: "wireless", disabled: qnexModel === "SL100" && audioConfig.speakerModel !== "EBS-630" }, labels2.wireless))), children, audioPlan.wireless && /* @__PURE__ */ React.createElement("div", { className: "student-options" }, /* @__PURE__ */ React.createElement("label", null, /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "checkbox",
        id: "student-pickup",
        checked: studentPickup,
        onChange: (e) => changeStudentPickup(e.target.checked)
      }
    ), " ", labels2.enable), !showS210 && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setShowS210(true) }, zh ? "\u6062\u590D S210 \u663E\u793A\u548C\u62A5\u4EF7" : "Restore S210 to plan and quote"), studentPickup && showS210 && /* @__PURE__ */ React.createElement("label", null, labels2.student, /* @__PURE__ */ React.createElement(
      "select",
      {
        id: "student-s210-count",
        className: inputClass,
        value: audioConfig.studentCount ?? "auto",
        onChange: (e) => changeStudentPickup(true, e.target.value === "auto" ? null : Number(e.target.value))
      },
      /* @__PURE__ */ React.createElement("option", { value: "auto" }, labels2.auto, audioPlan.studentRecommended > 0 ? ` \xB7 ${audioPlan.studentRecommended}` : ""),
      Array.from({ length: S210_A3006_CAPACITY }, (_, i) => /* @__PURE__ */ React.createElement("option", { key: i, value: i + 1 }, zh ? `\u624B\u52A8 \xB7 ${i + 1} \u6839` : i + 1))
    )), /* @__PURE__ */ React.createElement(StudentSummary, null)), /* @__PURE__ */ React.createElement("p", { id: "audio-plan-summary" }, audioEquipmentSummary(audioPlan, lang)), /* @__PURE__ */ React.createElement("label", null, /* @__PURE__ */ React.createElement(
      "input",
      {
        id: "use-built-in-amp",
        type: "checkbox",
        disabled: audioPlan.externalSpeakers > 4,
        checked: audioConfig.useBuiltInAmp !== false && audioPlan.externalSpeakers <= 4,
        onChange: (e) => setAudioConfig((current) => ({ ...current, useBuiltInAmp: e.target.checked }))
      }
    ), " ", zh ? "\u4F7F\u7528Q-NEX\u5185\u7F6E\u529F\u653E\u5E26\u524D\u4E24\u53EA\u97F3\u7BB1\uFF082\xD740W\uFF09" : "Use Q-NEX built-in amplification for the first two speakers (2 x 40W)"), audioPlan.review.delay && /* @__PURE__ */ React.createElement("label", null, zh ? "\u524D\u540E\u533A\u4FE1\u53F7\u8DEF\u7531" : "Front/fill signal routing", /* @__PURE__ */ React.createElement(
      "select",
      {
        className: inputClass,
        value: audioConfig.delayRouting || "unknown",
        onChange: (e) => setAudioConfig((current) => ({ ...current, delayRouting: e.target.value }))
      },
      Object.entries(routingOptions).map(([k, v]) => /* @__PURE__ */ React.createElement("option", { key: k, value: k }, v[zh ? 0 : 1]))
    )), /* @__PURE__ */ React.createElement("details", { className: "lcs-group" }, /* @__PURE__ */ React.createElement("summary", null, zh ? "\u97F3\u9891\u8DEF\u7531\u4E0E\u5DE5\u7A0B\u590D\u6838" : "Audio routing and engineering review"), /* @__PURE__ */ React.createElement("ul", null, audioPlanNotes(audioPlan, audioConfig, lang).map((note, i) => /* @__PURE__ */ React.createElement("li", { key: i }, note)))), /* @__PURE__ */ React.createElement("details", { className: "lcs-group", id: "customer-audio" }, /* @__PURE__ */ React.createElement("summary", null, zh ? "\u5BA2\u6237\u5DF2\u6709\u6269\u58F0\u8BBE\u5907" : "Existing PA equipment"), ["amplifier", "feedback"].map((key2) => {
      const item = audioConfig[key2] || {};
      const label = key2 === "amplifier" ? zh ? "\u529F\u653E" : "Amplifier" : zh ? "\u53CD\u9988\u6291\u5236\u5668" : "Feedback suppressor";
      return /* @__PURE__ */ React.createElement("div", { key: key2, className: "lcs-customer-equipment" }, /* @__PURE__ */ React.createElement("label", null, /* @__PURE__ */ React.createElement(
        "input",
        {
          id: `existing-${key2}`,
          type: "checkbox",
          checked: item.confirmed === true,
          onChange: (e) => update(key2, "confirmed", e.target.checked)
        }
      ), " ", zh ? `\u5BA2\u6237\u660E\u786E\u786E\u8BA4\u5DF2\u6709\u53EF\u590D\u7528${label}` : `Customer explicitly confirmed a reusable ${label.toLowerCase()}`), item.confirmed && /* @__PURE__ */ React.createElement("div", { className: "lcs-equipment-fields" }, /* @__PURE__ */ React.createElement("label", null, zh ? "\u578B\u53F7" : "Model", /* @__PURE__ */ React.createElement(
        "input",
        {
          id: `${key2}-model`,
          className: inputClass,
          maxLength: 120,
          value: item.model || "",
          onChange: (e) => update(key2, "model", e.target.value)
        }
      )), /* @__PURE__ */ React.createElement("label", null, key2 === "amplifier" ? zh ? "\u53EF\u5E26\u97F3\u7BB1\u6570\u91CF" : "Supported speaker quantity" : zh ? "\u53EF\u7528\u9EA6\u514B\u98CE\u901A\u9053" : "Usable microphone channels", /* @__PURE__ */ React.createElement(
        "input",
        {
          id: `${key2}-capacity`,
          className: inputClass,
          type: "number",
          min: "1",
          max: "100",
          step: "1",
          value: item.capacity || "",
          onChange: (e) => update(key2, "capacity", Number(e.target.value))
        }
      )), /* @__PURE__ */ React.createElement("label", { className: "lcs-equipment-note" }, zh ? "\u786E\u8BA4\u4EBA/\u4F9D\u636E\u4E0E\u63A5\u7EBF\u517C\u5BB9\u6027\u8BF4\u660E" : "Confirmation source and routing / compatibility notes", /* @__PURE__ */ React.createElement(
        "textarea",
        {
          id: `${key2}-notes`,
          className: inputClass,
          maxLength: 1e3,
          value: item.notes || "",
          onChange: (e) => update(key2, "notes", e.target.value)
        }
      ))));
    }), /* @__PURE__ */ React.createElement("p", null, zh ? "\u529F\u653E\u7684\u578B\u53F7\u3001\u5BB9\u91CF\u548C\u517C\u5BB9\u6027\u786E\u8BA4\u540E\u624D\u80FD\u4ECE\u91C7\u8D2D\u6E05\u5355\u4E2D\u6263\u9664\u3002\u53CD\u9988\u6291\u5236\u5668\u4EC5\u4F5C\u73B0\u573A\u8BBE\u5907\u8BB0\u5F55\uFF0CS210 \u59CB\u7EC8\u53EA\u9001\u5F55\u64AD\u3002" : "Confirm the amplifier model, capacity and compatibility to exclude it from purchases. Feedback suppressors are recorded for site inventory only. S210 always feeds recording only.")));
  }

  // src/components/OptionsMenu.jsx
  var tabs = ["setup", "equipment", "coverage", "view"];
  function OptionsMenu({ open, label, labels: labels2, onClose, panels }) {
    const [active, setActive] = React.useState(tabs[0]);
    const tabList = React.useRef(null);
    function activate(tab) {
      const list = tabList.current;
      const pinned = window.matchMedia("(max-width: 980px)").matches && list.getBoundingClientRect().top <= 1;
      setActive(tab);
      if (pinned) list.parentElement.scrollIntoView({ block: "start" });
    }
    function navigate(event, index) {
      const forward = document.documentElement.dir === "rtl" ? -1 : 1;
      const nextIndex = {
        ArrowRight: index + forward,
        ArrowLeft: index - forward,
        Home: 0,
        End: tabs.length - 1
      }[event.key];
      if (nextIndex === void 0) return;
      event.preventDefault();
      const next = (nextIndex + tabs.length) % tabs.length;
      activate(tabs[next]);
      tabList.current.children[next].focus();
    }
    return /* @__PURE__ */ React.createElement(
      "aside",
      {
        id: "lcs-options",
        "aria-label": label,
        className: "lcs-options-panel",
        hidden: !open,
        onKeyDown: (event) => {
          if (event.key === "Escape") onClose();
        }
      },
      /* @__PURE__ */ React.createElement("div", { ref: tabList, role: "tablist", "aria-label": label, className: "lcs-option-tabs" }, tabs.map((tab, index) => /* @__PURE__ */ React.createElement(
        "button",
        {
          key: tab,
          type: "button",
          role: "tab",
          id: `lcs-tab-${tab}`,
          "aria-controls": `lcs-panel-${tab}`,
          "aria-selected": active === tab,
          tabIndex: active === tab ? 0 : -1,
          onClick: () => activate(tab),
          onKeyDown: (event) => navigate(event, index)
        },
        labels2[index]
      ))),
      tabs.map((tab) => /* @__PURE__ */ React.createElement(
        "section",
        {
          key: tab,
          role: "tabpanel",
          tabIndex: "0",
          id: `lcs-panel-${tab}`,
          "aria-labelledby": `lcs-tab-${tab}`,
          hidden: active !== tab
        },
        panels[tab]
      ))
    );
  }

  // src/components/DisplayLayout.jsx
  function DisplayLayout() {
    const { screenContext, applyDisplayPlan } = useApp();
    const host = React.useRef(null), editor = React.useRef(null), current = React.useRef(null);
    current.current = { screenContext, applyDisplayPlan };
    React.useLayoutEffect(() => {
      editor.current = globalThis.DisplayEditor.bind(
        host.current,
        () => current.current.screenContext,
        // The shared editor reads its host again before the next native input event.
        (plan) => ReactDOM.flushSync(() => current.current.applyDisplayPlan(plan))
      );
      return () => {
        editor.current = null;
      };
    }, []);
    React.useLayoutEffect(() => {
      editor.current?.refresh();
    });
    return /* @__PURE__ */ React.createElement("div", { id: "display-layout", ref: host });
  }

  // src/components/BomPanel.jsx
  function BomPanel() {
    const { quote, t, audioPlan, audioConfig, lang } = useApp();
    return /* @__PURE__ */ React.createElement("div", { className: "lcs-details-card" }, /* @__PURE__ */ React.createElement("h3", null, t.deviceStats), quote.lines.filter((line) => line.quantity > 0).map(
      (line, index) => /* @__PURE__ */ React.createElement("div", { key: index, className: "flex justify-between gap-2 text-xs py-1" }, /* @__PURE__ */ React.createElement("span", null, audioText(line.model, lang)), /* @__PURE__ */ React.createElement("strong", null, line.quantity))
    ), /* @__PURE__ */ React.createElement("ul", { className: "lcs-audio-notes" }, audioPlanNotes(audioPlan, audioConfig, lang).map((note, index) => /* @__PURE__ */ React.createElement("li", { key: index }, note))), /* @__PURE__ */ React.createElement("p", { className: "mt-3" }, lang === "zh" ? "GEN2 \u63D0\u4F9B 2 \u8DEF HDMI \u8F93\u5165\u548C 2 \u8DEF\u8F93\u51FA\u30014 \u8DEF\u7F51\u7EDC\u89C6\u9891\u30013 \u4E2A PoE \u53E3\u53CA 2 \u8DEF\u5E7B\u8C61\u4F9B\u7535\u9EA6\u514B\u98CE\u8F93\u5165\u3002\u97F3\u9891\u5904\u7406\u4E0E\u4E92\u52A8\u6A21\u5757\u9009\u914D\u3002\u8986\u76D6\u4E3A\u4F30\u7B97\uFF0C\u517C\u5BB9\u6027\u4E0E\u4F9B\u8D27\u987B\u6838\u5B9E\u3002" : "GEN2 supports two HDMI inputs and two outputs, four network video channels, three PoE ports and two phantom-powered microphone inputs. Audio processing and interaction modules are optional. Coverage is estimated. Verify compatibility and availability."));
  }

  // src/components/DeviceSpecs.jsx
  function DeviceSpecs() {
    const { getCameraSpecText, studentCameraModel, t, teacherCameraModel, lang, audioPlan } = useApp();
    return /* @__PURE__ */ React.createElement("div", { className: "lcs-details-card" }, /* @__PURE__ */ React.createElement("h3", null, t.paramTitle), audioPlan.ceiling && /* @__PURE__ */ React.createElement("div", { className: "mb-3" }, /* @__PURE__ */ React.createElement("b", null, ceilingLabel(lang)), /* @__PURE__ */ React.createElement("p", null, ceilingSpec(lang))), /* @__PURE__ */ React.createElement("b", null, t.paramS210), /* @__PURE__ */ React.createElement("p", null, t.paramS210Best), /* @__PURE__ */ React.createElement("p", null, t.paramS210Limit), /* @__PURE__ */ React.createElement("b", { className: "block mt-3" }, t.paramTcam, " \xB7 ", teacherCameraModel.label), /* @__PURE__ */ React.createElement("p", null, getCameraSpecText(teacherCameraModel, t.paramTcamSpec, "teacher")), /* @__PURE__ */ React.createElement("b", { className: "block mt-3" }, t.paramScam, " \xB7 ", studentCameraModel.label), /* @__PURE__ */ React.createElement("p", null, getCameraSpecText(studentCameraModel, t.paramScamSpec, "student")));
  }

  // src/components/PlanningPanels.jsx
  function EquipmentPanel() {
    const {
      t,
      lang,
      qnexModel,
      setQnexModel,
      standId,
      setStandId,
      roomWidth,
      roomLength,
      furnitureStyle,
      setFurnitureStyle,
      cameraPackage,
      handleCameraPackageChange,
      longRoomEnabled,
      setIsLongDistancePanelOpen,
      hubName,
      setHubName,
      preset,
      displayPlan,
      displayName,
      setDisplayName,
      displaySize,
      setDisplaySize,
      audioPlan,
      showS210,
      s210s
    } = useApp();
    const zh = lang === "zh";
    const stand = resolveTeachingStand(qnexModel, standId, "classroom");
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "lcs-options-grid" }, /* @__PURE__ */ React.createElement("label", { className: "lcs-option-field" }, "Q-NEX ", zh ? "\u7CFB\u7EDF" : "System", /* @__PURE__ */ React.createElement("select", { id: "qnex-model", value: qnexModel, onChange: (e) => {
      setQnexModel(e.target.value);
      setStandId(void 0);
    } }, [.../* @__PURE__ */ new Set([...window.Quotation.qnexModels, "NDP200"])].map((model) => /* @__PURE__ */ React.createElement("option", { key: model }, model)))), stand && /* @__PURE__ */ React.createElement("label", { className: "lcs-option-field" }, zh ? "\u914D\u5957\u8BB2\u684C" : "Teaching desk", /* @__PURE__ */ React.createElement("select", { id: "teaching-stand", value: stand.id, onChange: (e) => setStandId(e.target.value) }, Object.values(teachingStands).map(
      (item) => /* @__PURE__ */ React.createElement("option", { key: item.id, value: item.id }, zh ? item.labelZh || item.label : item.label)
    ))), !RoomScheduler.isTiered(roomWidth, roomLength) && /* @__PURE__ */ React.createElement("label", { className: "lcs-option-field" }, FurnitureCatalog.pickerLabels[lang] || FurnitureCatalog.pickerLabels.en, /* @__PURE__ */ React.createElement("select", { id: "furniture-style", value: furnitureStyle, onChange: (e) => setFurnitureStyle(e.target.value) }, [FurnitureCatalog.standard, FurnitureCatalog.smart].map(
      (style) => /* @__PURE__ */ React.createElement("option", { key: style.id, value: style.id }, style.label[lang] || style.label.en)
    ))), /* @__PURE__ */ React.createElement("label", { className: "lcs-option-field" }, t.hubRename, /* @__PURE__ */ React.createElement("input", { type: "text", value: hubName, onChange: (e) => setHubName(e.target.value) })), /* @__PURE__ */ React.createElement("label", { className: "lcs-option-field" }, t.cameraPackage, /* @__PURE__ */ React.createElement("select", { value: cameraPackage, onChange: (e) => handleCameraPackageChange(e.target.value) }, /* @__PURE__ */ React.createElement("option", { value: "CV870" }, t.cv870Package), /* @__PURE__ */ React.createElement("option", { value: "CV210" }, t.cv210Package))), cameraPackage === "CV210" && /* @__PURE__ */ React.createElement("p", { className: "lcs-warning" }, t.cv210PackageNote), longRoomEnabled && /* @__PURE__ */ React.createElement("button", { id: "long-camera-plan", type: "button", onClick: () => setIsLongDistancePanelOpen(true) }, "\u{1F4F7} ", t.longDistancePlan)), /* @__PURE__ */ React.createElement("details", { className: "lcs-group" }, /* @__PURE__ */ React.createElement("summary", { id: "lcs-tab-displays" }, t.optionTabs[3]), preset !== "hall26x15" && /* @__PURE__ */ React.createElement(DisplayLayout, null), /* @__PURE__ */ React.createElement("div", { className: "lcs-options-grid" }, !displayPlan && /* @__PURE__ */ React.createElement("label", { className: "lcs-option-field" }, t.dispSize, /* @__PURE__ */ React.createElement("select", { value: displaySize, onChange: (e) => setDisplaySize(e.target.value) }, /* @__PURE__ */ React.createElement("option", { value: "55" }, '55" (', t.maximumShort, " 4.1m)"), /* @__PURE__ */ React.createElement("option", { value: "65" }, '65" (', t.maximumShort, " 5.0m)"), /* @__PURE__ */ React.createElement("option", { value: "75" }, '75" (', t.maximumShort, " 5.6m)"))), /* @__PURE__ */ React.createElement("label", { className: "lcs-option-field" }, t.dispRename, /* @__PURE__ */ React.createElement("input", { type: "text", value: displayName, onChange: (e) => setDisplayName(e.target.value) })))), audioPlan.wireless && showS210 && /* @__PURE__ */ React.createElement("section", { className: "lcs-card" }, /* @__PURE__ */ React.createElement("h3", null, "S210 \xD7 ", s210s.length, " \xB7 ", zh ? "\u4EC5\u5F55\u64AD" : "Recording only"), /* @__PURE__ */ React.createElement("p", null, zh ? "\u8BB2\u53F0\u56FA\u5B9A 2 \u6839\uFF0C\u5B66\u751F\u533A " + (s210s.length - 2) + " \u6839\u3002" : "2 fixed on stage \xB7 " + (s210s.length - 2) + " in the student area."), s210s.length > 2 && /* @__PURE__ */ React.createElement("p", null, zh ? "\u53EF\u5728\u56FE\u4E0A\u62D6\u52A8\u5B66\u751F\u533A\u9EA6\u514B\u98CE\u3001\u6539\u53D8\u671D\u5411\u6216\u5220\u9664\u3002" : "Drag, turn or remove student microphones on the plan.")), /* @__PURE__ */ React.createElement(DisplayPanel, { inventory: true }), /* @__PURE__ */ React.createElement("details", { className: "lcs-group" }, /* @__PURE__ */ React.createElement("summary", { className: "lcs-canvas-trigger", "aria-controls": "lcs-details" }, t.deviceStats, " \xB7 ", t.paramTitle), /* @__PURE__ */ React.createElement("div", { id: "lcs-details" }, /* @__PURE__ */ React.createElement(DeviceSpecs, null), /* @__PURE__ */ React.createElement(BomPanel, null))));
  }
  function CameraReport({ name, distance: distance2, width: width3, over, below, stage, limit }) {
    const { t, formatDistanceLimitWarning } = useApp();
    return /* @__PURE__ */ React.createElement("section", { className: "lcs-card" }, /* @__PURE__ */ React.createElement("h3", null, name), /* @__PURE__ */ React.createElement("div", { className: "lcs-metrics" }, /* @__PURE__ */ React.createElement("span", null, t.dist, /* @__PURE__ */ React.createElement("b", null, distance2, " m")), /* @__PURE__ */ React.createElement("span", null, t.cov, /* @__PURE__ */ React.createElement("b", null, width3, " m"))), over && /* @__PURE__ */ React.createElement("p", { className: "lcs-error" }, formatDistanceLimitWarning(limit)), below && /* @__PURE__ */ React.createElement("p", { className: "lcs-warning" }, t.typicalRangeWarn), stage && /* @__PURE__ */ React.createElement("p", { className: "lcs-warning" }, t.stageCoverageWarn));
  }
  function StudentCoverage({ coverage, zh }) {
    if (!coverage?.total) return /* @__PURE__ */ React.createElement("p", { className: "lcs-warning" }, zh ? "\u65E0\u6709\u6548\u5EA7\u4F4D\u6570\u636E\uFF0C\u65E0\u6CD5\u4F30\u7B97\u8986\u76D6\u3002" : "Seat coverage is unavailable.");
    const { seats, best, limit, total } = coverage;
    const rows = /* @__PURE__ */ new Map();
    for (const seat of seats) {
      if (seat.status === "best") continue;
      if (!rows.has(seat.row)) rows.set(seat.row, { limit: [], miss: [] });
      rows.get(seat.row)[seat.status].push(seat.column + 1);
    }
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "lcs-metrics" }, /* @__PURE__ */ React.createElement("span", null, zh ? "\u6700\u4F73\u8303\u56F4" : "Best range", /* @__PURE__ */ React.createElement("b", null, best, " / ", total)), /* @__PURE__ */ React.createElement("span", null, zh ? "\u4EC5\u6781\u9650\u8303\u56F4" : "Limit only", /* @__PURE__ */ React.createElement("b", null, limit - best)), /* @__PURE__ */ React.createElement("span", null, zh ? "\u672A\u8986\u76D6" : "Uncovered", /* @__PURE__ */ React.createElement("b", null, total - limit))), rows.size > 0 && /* @__PURE__ */ React.createElement("table", { className: "lcs-seat-report" }, /* @__PURE__ */ React.createElement("caption", null, zh ? "\u9700\u590D\u6838\u7684\u5EA7\u53F7\uFF08\u4ECE\u56FE\u5DE6\u4FA7\u8D77\u7B97\uFF09" : "Seats to review (from the left of the plan)"), /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement("th", null, zh ? "\u6392" : "Row"), /* @__PURE__ */ React.createElement("th", null, zh ? "\u4EC5\u6781\u9650\u8303\u56F4" : "Limit only"), /* @__PURE__ */ React.createElement("th", null, zh ? "\u672A\u8986\u76D6" : "Uncovered"))), /* @__PURE__ */ React.createElement("tbody", null, [...rows].map(([row, failed]) => /* @__PURE__ */ React.createElement("tr", { key: row }, /* @__PURE__ */ React.createElement("th", { scope: "row" }, row + 1), /* @__PURE__ */ React.createElement("td", null, failed.limit.join(", ") || "\u2013"), /* @__PURE__ */ React.createElement("td", null, failed.miss.join(", ") || "\u2013"))))));
  }
  function CoveragePanel() {
    const {
      t,
      lang,
      audioPlan,
      handleAddS210,
      showS210,
      s210s,
      coverage,
      s210CoverageUnmet,
      s210OverCapacity,
      showTeacherCam,
      teacherCameraModel,
      teacherDistanceWarning,
      teacherBelowTypicalRange,
      teacherStageCoverageWarning,
      tDist,
      tWidth,
      teacherMaxDistance,
      showStudentCam,
      studentCameraModel,
      studentDistanceWarning,
      studentBelowTypicalRange,
      studentDistances,
      studentWidths,
      studentMaxDistance,
      formatMetricRange,
      activeStudentQty,
      studentPickup
    } = useApp();
    const zh = lang === "zh";
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h2", null, t.coverageStatus), showS210 && /* @__PURE__ */ React.createElement("section", { className: "lcs-card" }, /* @__PURE__ */ React.createElement("h3", null, t.s210Mic, " \xD7 ", s210s.length), audioPlan.wireless ? studentPickup ? /* @__PURE__ */ React.createElement(StudentCoverage, { coverage: audioPlan.studentCoverage, zh }) : /* @__PURE__ */ React.createElement("p", null, zh ? "\u8BB2\u53F0\u56FA\u5B9A 2 \u6839\u3002\u53EF\u5728\u201C\u8BBE\u7F6E\u201D\u4E2D\u5F00\u542F\u5B66\u751F\u533A\u5F55\u64AD\u62FE\u97F3\u3002" : "2 fixed on stage. Enable student recording in Setup to check seat coverage.") : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "lcs-metrics" }, /* @__PURE__ */ React.createElement("span", null, t.bestRange, /* @__PURE__ */ React.createElement("b", null, coverage.best.toFixed(0), "%")), /* @__PURE__ */ React.createElement("span", null, t.limitRange, /* @__PURE__ */ React.createElement("b", null, coverage.limit.toFixed(0), "%"))), /* @__PURE__ */ React.createElement("div", { className: "lcs-range-bar" }, /* @__PURE__ */ React.createElement("div", { style: { width: coverage.best + "%" } }), /* @__PURE__ */ React.createElement("div", { style: { width: coverage.limit - coverage.best + "%" } })), s210OverCapacity && /* @__PURE__ */ React.createElement("p", { className: "lcs-error" }, t.s210OverCapacity), !s210OverCapacity && s210CoverageUnmet && /* @__PURE__ */ React.createElement("p", { className: "lcs-warning" }, t.s210CoverageUnmet)), !audioPlan.wireless && /* @__PURE__ */ React.createElement("button", { id: "add-s210", type: "button", onClick: handleAddS210, disabled: s210s.length >= S210_MAX_COUNT }, "+ ", t.addS210)), showTeacherCam && /* @__PURE__ */ React.createElement(
      CameraReport,
      {
        name: t.teacherCam + " \xB7 " + teacherCameraModel.label,
        distance: tDist.toFixed(1),
        width: tWidth.toFixed(1),
        over: teacherDistanceWarning,
        below: teacherBelowTypicalRange,
        stage: teacherStageCoverageWarning,
        limit: teacherMaxDistance
      }
    ), showStudentCam && /* @__PURE__ */ React.createElement(
      CameraReport,
      {
        name: t.studentCam + " \xB7 " + studentCameraModel.label + " \xD7" + activeStudentQty,
        distance: formatMetricRange(studentDistances),
        width: formatMetricRange(studentWidths),
        over: studentDistanceWarning,
        below: studentBelowTypicalRange,
        limit: studentMaxDistance
      }
    ), !showTeacherCam && !showStudentCam && !showS210 && /* @__PURE__ */ React.createElement("p", null, zh ? "\u8BF7\u5728\u201C\u663E\u793A\u201D\u4E2D\u52FE\u9009\u8981\u68C0\u67E5\u7684\u8BBE\u5907\u3002" : "Select a camera or microphone in Display to review coverage."));
  }
  function DisplayPanel({ inventory = false }) {
    const { layers, setLayers } = useApp();
    const {
      t,
      lang,
      audioConfig,
      showDisplays,
      setShowDisplays,
      showLargeScreen,
      setShowLargeScreen,
      showS210,
      setShowS210,
      showSpeakers,
      setShowSpeakers,
      showStudentCam,
      setShowStudentCam,
      showTeacherCam,
      setShowTeacherCam,
      displayName
    } = useApp();
    const options = [
      [t.tCamLbl, showTeacherCam, setShowTeacherCam],
      [t.sCamLbl, showStudentCam, setShowStudentCam],
      [t.s210Lbl, showS210, setShowS210],
      [audioConfig.speakerModel === "EBS-630" ? ceilingLabel(lang) : t.ps610Speaker, showSpeakers, setShowSpeakers],
      [displayName, showDisplays, setShowDisplays],
      [lang === "zh" ? "\u4E3B\u5C4F / IFP" : "Main screen / IFP", showLargeScreen, setShowLargeScreen]
    ];
    if (!inventory) return /* @__PURE__ */ React.createElement("fieldset", { id: "view-layers" }, /* @__PURE__ */ React.createElement("legend", null, t.toggleVis), /* @__PURE__ */ React.createElement("p", null, lang === "zh" ? "\u56FE\u5C42\u4EC5\u5F71\u54CD\u5F53\u524D\u89C6\u56FE\u3002\u8C03\u6574\u6E05\u5355\u4E0E\u62A5\u4EF7\u8BF7\u5230\u201C\u8BBE\u5907\u201D\u3002" : "Layers affect this view only. Edit the equipment list and quote under Devices."), options.map(([name, configured], index) => /* @__PURE__ */ React.createElement("label", { key: index }, /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "checkbox",
        disabled: !configured,
        checked: configured && layers[index] !== false,
        onChange: (e) => setLayers({ ...layers, [index]: e.target.checked })
      }
    ), name)));
    return /* @__PURE__ */ React.createElement("fieldset", { id: "device-visibility" }, /* @__PURE__ */ React.createElement("legend", null, lang === "zh" ? "\u8BBE\u5907\u9009\u914D\u4E0E\u62A5\u4EF7" : "Equipment and quotation"), /* @__PURE__ */ React.createElement("p", { className: "lcs-warning" }, lang === "zh" ? "\u53D6\u6D88\u52FE\u9009\u4F1A\u9690\u85CF\u8BBE\u5907\uFF0C\u5E76\u4ECE\u6E05\u5355\u548C\u62A5\u4EF7\u4E2D\u79FB\u9664\u3002\u5B66\u751F\u533A\u62FE\u97F3\u8BF7\u5728\u201C\u8BBE\u7F6E\u201D\u4E2D\u8C03\u6574\u3002" : "Unchecked devices are hidden and excluded from the equipment list and quotation. Adjust student recording in Setup."), options.map(([name, checked, update], index) => /* @__PURE__ */ React.createElement("label", { key: index }, /* @__PURE__ */ React.createElement("input", { type: "checkbox", checked, onChange: (e) => update(e.target.checked) }), name)));
  }

  // src/components/Controls.jsx
  var navigation = {
    en: ["English", "Classroom design", "Setup", "Coverage", "Display", "Export", "Hide sidebar", "Show sidebar", "Reset"],
    zh: ["\u7B80\u4F53\u4E2D\u6587", "\u6559\u5BA4\u8BBE\u8BA1", "\u914D\u7F6E", "\u8986\u76D6", "\u663E\u793A", "\u5BFC\u51FA", "\u6536\u8D77\u4FA7\u680F", "\u5C55\u5F00\u4FA7\u680F", "\u91CD\u7F6E"],
    fr: ["Fran\xE7ais", "Salle de classe", "R\xE9glages", "Couverture", "Affichage", "Exporter", "Masquer le panneau", "Afficher le panneau", "R\xE9initialiser"],
    es: ["Espa\xF1ol", "Dise\xF1o del aula", "Ajustes", "Cobertura", "Vista", "Exportar", "Ocultar panel", "Mostrar panel", "Restablecer"],
    ja: ["\u65E5\u672C\u8A9E", "\u6559\u5BA4\u8A2D\u8A08", "\u8A2D\u5B9A", "\u30AB\u30D0\u30FC\u7BC4\u56F2", "\u8868\u793A", "\u30A8\u30AF\u30B9\u30DD\u30FC\u30C8", "\u30B5\u30A4\u30C9\u30D0\u30FC\u3092\u96A0\u3059", "\u30B5\u30A4\u30C9\u30D0\u30FC\u3092\u8868\u793A", "\u30EA\u30BB\u30C3\u30C8"],
    ko: ["\uD55C\uAD6D\uC5B4", "\uAD50\uC2E4 \uC124\uACC4", "\uC124\uC815", "\uCEE4\uBC84\uB9AC\uC9C0", "\uD45C\uC2DC", "\uB0B4\uBCF4\uB0B4\uAE30", "\uC0AC\uC774\uB4DC\uBC14 \uC228\uAE30\uAE30", "\uC0AC\uC774\uB4DC\uBC14 \uD45C\uC2DC", "\uCD08\uAE30\uD654"],
    it: ["Italiano", "Progetto aula", "Impostazioni", "Copertura", "Vista", "Esporta", "Nascondi pannello", "Mostra pannello", "Ripristina"],
    hu: ["Magyar", "Tanteremtervez\xE9s", "Be\xE1ll\xEDt\xE1s", "Lefedetts\xE9g", "N\xE9zet", "Export\xE1l\xE1s", "Oldals\xE1v elrejt\xE9se", "Oldals\xE1v megjelen\xEDt\xE9se", "Alaphelyzet"],
    ar: ["\u0627\u0644\u0639\u0631\u0628\u064A\u0629", "\u062A\u0635\u0645\u064A\u0645 \u0627\u0644\u0641\u0635\u0644", "\u0627\u0644\u0625\u0639\u062F\u0627\u062F", "\u0627\u0644\u062A\u063A\u0637\u064A\u0629", "\u0627\u0644\u0639\u0631\u0636", "\u062A\u0635\u062F\u064A\u0631", "\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0644\u0648\u062D\u0629", "\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0644\u0648\u062D\u0629", "\u0625\u0639\u0627\u062F\u0629 \u0636\u0628\u0637"]
  };
  function RoomControls({ resetLabel }) {
    const {
      t,
      lang,
      preset,
      roomWidth,
      roomLength,
      roomHeight,
      roomIsValid,
      handlePresetChange,
      changeRoomDimension,
      handleRecalculate,
      handleReset
    } = useApp();
    return /* @__PURE__ */ React.createElement("div", { className: "lcs-room-controls" }, /* @__PURE__ */ React.createElement("label", null, t.preset, /* @__PURE__ */ React.createElement("select", { id: "room-preset", value: preset, onChange: (e) => handlePresetChange(e.target.value) }, /* @__PURE__ */ React.createElement("option", { value: "custom" }, t.presetCustom), /* @__PURE__ */ React.createElement("option", { value: "standard" }, t.presetStandard), /* @__PURE__ */ React.createElement("option", { value: "large" }, t.presetLarge), /* @__PURE__ */ React.createElement("option", { value: "lecture" }, t.presetLecture), /* @__PURE__ */ React.createElement("option", { value: "hall26x15" }, lang === "zh" ? "\u9AD8\u6821\u9636\u68AF\u793C\u5802 \xB7 26 \xD7 15" : "Tiered auditorium \xB7 26 \xD7 15"), /* @__PURE__ */ React.createElement("option", { value: "ultra" }, t.presetUltra))), [["width", t.width, roomWidth], ["depth", t.length, roomLength], ["height", t.height, roomHeight]].map(
      ([key2, title, value]) => /* @__PURE__ */ React.createElement("label", { key: key2, title: key2 === "height" ? t.heightNote : title }, /* @__PURE__ */ React.createElement("span", null, lang === "en" ? title.replace(/^Room /, "") : title), /* @__PURE__ */ React.createElement(
        "input",
        {
          id: "room-" + key2,
          "aria-label": title,
          type: "number",
          key: value,
          defaultValue: value,
          min: "0.1",
          step: "0.1",
          onBlur: (e) => {
            if (!changeRoomDimension(key2, Number(e.target.value))) e.target.value = value;
          },
          onKeyDown: (e) => {
            if (e.key === "Enter") e.currentTarget.blur();
          }
        }
      ))
    ), /* @__PURE__ */ React.createElement("button", { type: "button", id: "recalculate-button", className: "lcs-primary", disabled: !roomIsValid, onClick: handleRecalculate }, t.recalculate), /* @__PURE__ */ React.createElement(
      "button",
      {
        id: "reset-plan",
        type: "button",
        disabled: !roomIsValid,
        onClick: handleReset,
        title: lang === "zh" ? "\u4FDD\u7559\u623F\u95F4\u914D\u7F6E\uFF0C\u6062\u590D\u81EA\u52A8\u5E03\u5C40" : "Keep room settings and restore the automatic layout"
      },
      resetLabel
    ));
  }
  function ToolbarMenu({ name, title, children }) {
    const [open, setOpen] = React.useState(false);
    const host = React.useRef(null);
    const button = React.useRef(null);
    React.useEffect(() => {
      if (!open) return;
      const closeOutside = (e) => {
        if (!host.current.contains(e.target)) setOpen(false);
      };
      document.addEventListener("pointerdown", closeOutside);
      document.addEventListener("focusin", closeOutside);
      return () => {
        document.removeEventListener("pointerdown", closeOutside);
        document.removeEventListener("focusin", closeOutside);
      };
    }, [open]);
    return /* @__PURE__ */ React.createElement("div", { ref: host, className: "lcs-menu", onKeyDown: (e) => {
      if (open && e.key === "Escape") {
        setOpen(false);
        button.current.focus();
      }
    } }, /* @__PURE__ */ React.createElement(
      "button",
      {
        id: "lcs-tab-" + name,
        type: "button",
        ref: button,
        "aria-expanded": open,
        className: name === "export" ? "lcs-primary" : void 0,
        "aria-controls": "lcs-menu-" + name,
        onClick: () => setOpen(!open)
      },
      title,
      /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true", className: "lcs-chevron" })
    ), /* @__PURE__ */ React.createElement(
      "div",
      {
        id: "lcs-menu-" + name,
        className: "lcs-popover",
        hidden: !open,
        onClick: (e) => {
          if (!e.target.closest("button")) return;
          setOpen(false);
          button.current.focus({ preventScroll: true });
        },
        onChange: (e) => {
          if (e.target.type === "file") setOpen(false);
        }
      },
      children
    ));
  }
  function ToolbarActions({ exportLabel }) {
    const {
      t,
      lang,
      setLang,
      roomIsValid,
      screenError,
      projectTitle,
      setProjectTitle,
      quote,
      saveProject,
      openProject,
      openEngineering,
      handleOpen3D,
      threeDCopy,
      handleExportPNG
    } = useApp();
    const zh = lang === "zh";
    const blocked = !roomIsValid || Boolean(screenError);
    const [exportStatus, setExportStatus] = React.useState(null);
    async function downloadQuote(event) {
      const button = event.currentTarget;
      setExportStatus(1);
      await window.Quotation.download(button, quote);
      setExportStatus(button.textContent === window.Quotation.words(lang)[2] ? 2 : null);
    }
    return /* @__PURE__ */ React.createElement("div", { className: "lcs-actions" }, /* @__PURE__ */ React.createElement(ToolbarMenu, { name: "project", title: t.optionTabs[1] }, /* @__PURE__ */ React.createElement("label", { className: "lcs-option-field" }, t.titleRename, /* @__PURE__ */ React.createElement("input", { id: "project-title", type: "text", value: projectTitle, onChange: (e) => setProjectTitle(e.target.value) })), /* @__PURE__ */ React.createElement("button", { type: "button", id: "save-project", disabled: blocked, onClick: saveProject }, zh ? "\u4FDD\u5B58\u5DE5\u7A0B JSON" : "Save project JSON"), /* @__PURE__ */ React.createElement("button", { id: "open-3d-button", type: "button", onClick: handleOpen3D }, zh ? "\u6253\u5F00\u72EC\u7ACB 3D \u5FEB\u7167" : "Open standalone 3D snapshot", " ", /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, "\u2197")), /* @__PURE__ */ React.createElement("label", { className: "lcs-file-picker" }, zh ? "\u5728 3D \u4E2D\u6253\u5F00\u5DE5\u7A0B JSON" : "Open project JSON in 3D", /* @__PURE__ */ React.createElement("input", { id: "open-project", type: "file", accept: ".json,application/json", onChange: (e) => {
      const file = e.target.files[0];
      e.target.value = "";
      openProject(file);
    } })), /* @__PURE__ */ React.createElement("a", { className: "lcs-home-button", href: new URLSearchParams(location.search).get("home") || "../../index.html" }, /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, lang === "ar" ? "\u2192 " : "\u2190 "), window.Quotation.words(lang)[3])), /* @__PURE__ */ React.createElement(ToolbarMenu, { name: "engineering", title: t.optionTabs[0] }, [
      ["engineering", zh ? "\u5DE5\u7A0B\u5E03\u7EBF" : "Engineering"],
      ["topology", zh ? "\u7CFB\u7EDF\u62D3\u6251" : "Topology"],
      ["bom", zh ? "\u5DE5\u7A0B\u6E05\u5355" : "Engineering BOM"]
    ].map(
      ([mode, label]) => /* @__PURE__ */ React.createElement("button", { key: mode, type: "button", id: "open-" + mode, disabled: blocked, onClick: () => openEngineering(mode) }, label, " ", /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, "\u2197"))
    )), /* @__PURE__ */ React.createElement("div", { id: "lcs-sync" }), /* @__PURE__ */ React.createElement("select", { id: "language-button", "aria-label": t.language, title: t.language, value: lang, onChange: (e) => setLang(e.target.value) }, Object.entries(navigation).map(([code, [label]]) => /* @__PURE__ */ React.createElement("option", { key: code, value: code, lang: code }, label))), /* @__PURE__ */ React.createElement(ToolbarMenu, { name: "export", title: exportStatus ? window.Quotation.words(lang)[exportStatus] : exportLabel }, /* @__PURE__ */ React.createElement("button", { id: "export-png", type: "button", disabled: blocked, onClick: handleExportPNG }, t.exportPng), /* @__PURE__ */ React.createElement(
      "button",
      {
        id: "export-quotation",
        type: "button",
        disabled: blocked,
        onClick: downloadQuote
      },
      window.Quotation.words(lang)[0]
    )));
  }
  function SetupPanel() {
    const { audioPlan, s210s, t, lang, s210Draft, setS210Draft } = useApp();
    return /* @__PURE__ */ React.createElement(AudioEquipmentControls, null, !audioPlan.wireless && /* @__PURE__ */ React.createElement("label", { className: "lcs-option-field" }, t.s210Count, /* @__PURE__ */ React.createElement(
      "select",
      {
        id: "s210-count",
        "data-pending": s210Draft !== null,
        value: s210Draft ?? s210s.length,
        onChange: (e) => setS210Draft(Number(e.target.value))
      },
      Array.from({ length: S210_MAX_COUNT + 1 }, (_, n) => /* @__PURE__ */ React.createElement("option", { key: n, value: n }, n))
    ), s210Draft !== null && /* @__PURE__ */ React.createElement("span", { role: "status", className: "lcs-warning" }, lang === "zh" ? "\u70B9\u51FB\u201C\u91CD\u65B0\u8BA1\u7B97\u201D\u5E94\u7528\u65B0\u6570\u91CF\u3002" : "Select Recalculate to apply this quantity.")));
  }
  function Controls({ heading, children }) {
    const {
      t,
      lang,
      roomIsValid,
      roomHeight,
      screenError,
      threeDError,
      themeKey,
      setThemeKey,
      isRotated,
      setIsRotated,
      showTeacherCam,
      showStudentCam,
      teacherDistanceWarning,
      teacherMaxDistance,
      studentDistanceWarning,
      studentMaxDistance,
      formatDistanceLimitWarning
    } = useApp();
    const [, title, setup, coverage, display, exportLabel, hidePanel, showPanel, reset] = navigation[lang] || navigation.en;
    const [expanded, setExpanded] = React.useState(true);
    const trigger = React.useRef(null);
    const cameraWarnings = [];
    if (showTeacherCam && teacherDistanceWarning) cameraWarnings.push(t.tCamLbl + " \xB7 " + formatDistanceLimitWarning(teacherMaxDistance));
    if (showStudentCam && studentDistanceWarning) cameraWarnings.push(t.sCamLbl + " \xB7 " + formatDistanceLimitWarning(studentMaxDistance));
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("header", { className: "lcs-toolbar" }, /* @__PURE__ */ React.createElement("div", { className: "lcs-toolbar-main" }, /* @__PURE__ */ React.createElement("div", { className: "lcs-brand" }, /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, "LCS"), /* @__PURE__ */ React.createElement("h1", { title: heading }, heading && heading !== "LCS 2D" ? heading : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("span", null, title, " \xB7 "), "2D"))), /* @__PURE__ */ React.createElement(RoomControls, { resetLabel: reset }), /* @__PURE__ */ React.createElement(ToolbarActions, { exportLabel })), /* @__PURE__ */ React.createElement("div", { className: "lcs-tools" }, /* @__PURE__ */ React.createElement("div", { className: "lcs-notices", "aria-live": "polite" }, /* @__PURE__ */ React.createElement(PickupSuggestion, null), !roomIsValid && /* @__PURE__ */ React.createElement("p", { className: "lcs-error" }, t.invalidDimensions), (threeDError || screenError) && /* @__PURE__ */ React.createElement("p", { id: "open-3d-error", role: "alert", className: "lcs-error" }, threeDError || screenError), roomHeight >= 3.5 && /* @__PURE__ */ React.createElement("p", { className: "lcs-height-warning lcs-warning" }, "\u26A0 ", t.heightWarning), cameraWarnings.map((text) => /* @__PURE__ */ React.createElement("p", { key: text, className: "lcs-warning" }, "\u26A0 ", text))), /* @__PURE__ */ React.createElement("div", { className: "lcs-view-tools" }, /* @__PURE__ */ React.createElement("button", { id: "rotate-plan", type: "button", "aria-pressed": isRotated, onClick: () => setIsRotated(!isRotated) }, /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, "\u21BB "), t.rotate90), /* @__PURE__ */ React.createElement("select", { id: "theme-select", title: t.theme, "aria-label": t.theme, value: themeKey, onChange: (e) => setThemeKey(e.target.value) }, /* @__PURE__ */ React.createElement("option", { value: "dark" }, t.themeDark), /* @__PURE__ */ React.createElement("option", { value: "light" }, t.themeLight), /* @__PURE__ */ React.createElement("option", { value: "highContrast" }, t.themeHighContrast)), /* @__PURE__ */ React.createElement(
      "button",
      {
        ref: trigger,
        type: "button",
        className: "lcs-panel-trigger",
        "aria-expanded": expanded,
        "aria-controls": "lcs-options",
        onClick: () => setExpanded(!expanded)
      },
      /* @__PURE__ */ React.createElement("span", { className: "lcs-panel-icon", "aria-hidden": "true" }),
      expanded ? hidePanel : showPanel
    )))), /* @__PURE__ */ React.createElement("main", { className: "lcs-workspace" }, children, /* @__PURE__ */ React.createElement(
      OptionsMenu,
      {
        open: expanded,
        label: setup,
        labels: [setup, t.optionTabs[2], coverage, display],
        onClose: () => {
          setExpanded(false);
          trigger.current?.focus();
        },
        panels: { setup: /* @__PURE__ */ React.createElement(SetupPanel, null), equipment: /* @__PURE__ */ React.createElement(EquipmentPanel, null), coverage: /* @__PURE__ */ React.createElement(CoveragePanel, null), view: /* @__PURE__ */ React.createElement(DisplayPanel, null) }
      }
    )));
  }

  // src/components/LongDistancePanel.jsx
  function LongDistancePanel() {
    const {
      cameraModels: cameraModels2,
      cameraPoEExpansionLabel,
      getPvcFrameRangeText,
      isLongDistancePanelOpen,
      longDistanceCameras,
      longDistanceCopy,
      longRoomEnabled,
      longRoomRecommendation,
      needsCameraPoEExpansion,
      roomLength,
      scale,
      setIsLongDistancePanelOpen,
      setLongDistanceCameras,
      setShowWideFovCones,
      showWideFovCones,
      studentCameraModel,
      t,
      teacherCameraModel,
      th
    } = useApp();
    return /* @__PURE__ */ React.createElement(React.Fragment, null, longRoomEnabled && isLongDistancePanelOpen && /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "fixed inset-0 z-50 bg-slate-950/45 p-4 sm:p-6 flex items-start justify-start",
        onClick: () => setIsLongDistancePanelOpen(false)
      },
      /* @__PURE__ */ React.createElement(
        "aside",
        {
          role: "dialog",
          "aria-modal": "true",
          "aria-label": longDistanceCopy.title,
          className: `w-full max-w-3xl max-h-[calc(100vh-3rem)] overflow-y-auto p-4 rounded-2xl border shadow-2xl ${th.panelBg} ${th.panelBorder}`,
          onClick: (e) => e.stopPropagation()
        },
        /* @__PURE__ */ React.createElement("div", { className: "flex flex-wrap justify-between items-start gap-3 mb-3" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", { className: `text-sm font-black ${th.headerText}` }, "\u{1F4F7} ", longDistanceCopy.title), /* @__PURE__ */ React.createElement("p", { className: `text-[10px] mt-1 ${th.subText}` }, longDistanceCopy.intro)), /* @__PURE__ */ React.createElement(
          "button",
          {
            onClick: () => setIsLongDistancePanelOpen(false),
            className: "bg-slate-700 hover:bg-slate-600 active:scale-95 text-white font-bold text-[10px] px-3 py-1.5 rounded transition border border-slate-500"
          },
          t.longCollapse
        )),
        /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-3" }, /* @__PURE__ */ React.createElement("label", { className: "text-[11px] font-bold flex flex-col gap-1" }, longDistanceCopy.teacher, /* @__PURE__ */ React.createElement(
          "select",
          {
            value: longDistanceCameras.teacher,
            onChange: (e) => setLongDistanceCameras((prev) => ({ ...prev, teacher: e.target.value })),
            className: `${th.inputBg} ${th.inputText} ${th.inputBorder} p-2 rounded border`
          },
          /* @__PURE__ */ React.createElement("option", { value: "CV870" }, "CV870 Pro (", t.standard, ")"),
          /* @__PURE__ */ React.createElement("option", { value: "PVC-G530P" }, "PVC-G530P \xB7 30x \xB7 HFOV 56.5\xB0\u20132\xB0"),
          /* @__PURE__ */ React.createElement("option", { value: "PVC-G520P" }, "PVC-G520P \xB7 20x \xB7 HFOV 56.5\xB0\u20132.8\xB0"),
          /* @__PURE__ */ React.createElement("option", { value: "PVC-G512P" }, "PVC-G512P \xB7 12x \xB7 HFOV 81\xB0\u20137.6\xB0")
        )), /* @__PURE__ */ React.createElement("label", { className: "text-[11px] font-bold flex flex-col gap-1" }, longDistanceCopy.student, /* @__PURE__ */ React.createElement(
          "select",
          {
            value: longDistanceCameras.student,
            onChange: (e) => setLongDistanceCameras((prev) => ({
              ...prev,
              student: e.target.value,
              studentQty: e.target.value === "CV870" ? 1 : prev.studentQty
            })),
            className: `${th.inputBg} ${th.inputText} ${th.inputBorder} p-2 rounded border`
          },
          /* @__PURE__ */ React.createElement("option", { value: "CV870" }, "CV870 Pro (", t.standard, ")"),
          /* @__PURE__ */ React.createElement("option", { value: "PVC-G530P" }, "PVC-G530P \xB7 30x \xB7 HFOV 56.5\xB0\u20132\xB0"),
          /* @__PURE__ */ React.createElement("option", { value: "PVC-G520P" }, "PVC-G520P \xB7 20x \xB7 HFOV 56.5\xB0\u20132.8\xB0"),
          /* @__PURE__ */ React.createElement("option", { value: "PVC-G512P" }, "PVC-G512P \xB7 12x \xB7 HFOV 81\xB0\u20137.6\xB0")
        )), /* @__PURE__ */ React.createElement("label", { className: "text-[11px] font-bold flex flex-col gap-1" }, longDistanceCopy.studentQty, /* @__PURE__ */ React.createElement(
          "select",
          {
            value: longDistanceCameras.studentQty,
            disabled: !studentCameraModel.projectOnly,
            onChange: (e) => setLongDistanceCameras((prev) => ({ ...prev, studentQty: Number(e.target.value) })),
            className: `${th.inputBg} ${th.inputText} ${th.inputBorder} p-2 rounded border ${!studentCameraModel.projectOnly ? "opacity-50 cursor-not-allowed" : ""}`
          },
          /* @__PURE__ */ React.createElement("option", { value: "1" }, "1"),
          /* @__PURE__ */ React.createElement("option", { value: "2" }, "2"),
          /* @__PURE__ */ React.createElement("option", { value: "3" }, "3")
        ))),
        /* @__PURE__ */ React.createElement("label", { className: `mt-3 inline-flex items-center gap-2 text-[10px] cursor-pointer ${th.subText}` }, /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "checkbox",
            checked: showWideFovCones,
            onChange: (e) => setShowWideFovCones(e.target.checked),
            disabled: !teacherCameraModel.projectOnly && !studentCameraModel.projectOnly
          }
        ), t.longShowWide),
        /* @__PURE__ */ React.createElement("div", { className: "mt-4 flex flex-wrap justify-between items-center gap-2" }, /* @__PURE__ */ React.createElement("p", { className: `text-[11px] font-black ${th.headerText}` }, longDistanceCopy.recommend), /* @__PURE__ */ React.createElement(
          "button",
          {
            onClick: () => setLongDistanceCameras({
              teacher: longRoomRecommendation.teacher,
              student: longRoomRecommendation.student,
              studentQty: longRoomRecommendation.studentQty
            }),
            className: "bg-violet-600 hover:bg-violet-700 active:scale-95 text-white font-bold text-[10px] px-3 py-1.5 rounded transition"
          },
          t.longApply
        )),
        /* @__PURE__ */ React.createElement("div", { className: "mt-2 rounded bg-violet-500/10 border border-violet-400/30 p-3 text-[10px]" }, /* @__PURE__ */ React.createElement("p", { className: "font-bold text-violet-300" }, longRoomRecommendation.teacher, " (", longDistanceCopy.teacher, ") + ", longRoomRecommendation.student, " \xD7 ", longRoomRecommendation.studentQty, " (", longDistanceCopy.student, ")"), /* @__PURE__ */ React.createElement("p", { className: `${th.subText} mt-1.5` }, longRoomRecommendation.reason), /* @__PURE__ */ React.createElement("p", { className: `${th.subText} mt-1.5` }, longDistanceCopy.framing, " @ ", roomLength.toFixed(1), "m \u2014 G530P (56.5\xB0\u21922\xB0): ", getPvcFrameRangeText(cameraModels2["PVC-G530P"]), " \xB7 G520P (56.5\xB0\u21922.8\xB0): ", getPvcFrameRangeText(cameraModels2["PVC-G520P"]), " \xB7 G512P (81\xB0\u21927.6\xB0): ", getPvcFrameRangeText(cameraModels2["PVC-G512P"]))),
        /* @__PURE__ */ React.createElement("div", { className: "mt-3 text-[9px] space-y-1.5" }, /* @__PURE__ */ React.createElement("p", { className: th.subText }, longDistanceCopy.sourceNote), /* @__PURE__ */ React.createElement("p", { className: th.subText }, longDistanceCopy.canvasNote), needsCameraPoEExpansion && /* @__PURE__ */ React.createElement("p", { className: "text-amber-500 font-bold" }, "\u26A0 ", cameraPoEExpansionLabel), /* @__PURE__ */ React.createElement("p", { className: "text-amber-500 font-bold" }, "\u26A0 ", longDistanceCopy.note), /* @__PURE__ */ React.createElement("p", { className: "text-amber-500" }, longDistanceCopy.projectWarning))
      )
    ));
  }

  // src/components/RoomCanvas.jsx
  function Seating({ seats, tx, ty, light, zh }) {
    return /* @__PURE__ */ React.createElement("g", { "data-layer": "seating", pointerEvents: "none" }, seats.map(({ row, column, x, y, status }) => {
      const weak = status === "limit" || status === "miss";
      const ink = status === "miss" ? "#b91c1c" : status === "limit" ? "#a04b04" : status === "best" ? light ? "#00766e" : "#5eead4" : light ? "#48687e" : "#aac2da";
      const fill = status === "miss" ? "#ffe4e6" : status === "limit" ? "#ffedbb" : light ? "#f8fafc" : "#11283a";
      return /* @__PURE__ */ React.createElement(
        "g",
        {
          key: row + "-" + column,
          "data-seat": `${row + 1}-${column + 1}`,
          "data-coverage": status,
          transform: `translate(${tx(x)},${ty(y)})`,
          opacity: status ? 1 : 0.58
        },
        /* @__PURE__ */ React.createElement("title", null, zh ? `\u7B2C ${row + 1} \u6392 \xB7 ${column + 1} \u5EA7` : `Row ${row + 1}, seat ${column + 1}`),
        /* @__PURE__ */ React.createElement("rect", { x: "-8", y: "-6", width: "16", height: "13", rx: "3", stroke: ink, strokeWidth: weak ? 1.6 : 1, fill }),
        /* @__PURE__ */ React.createElement("path", { d: "M-8 4 Q0 7 8 4", stroke: ink, fill: "none", strokeWidth: "2" }),
        weak && /* @__PURE__ */ React.createElement("text", { x: "0", y: "3", fontSize: "10", fontWeight: "bold", textAnchor: "middle", fill: ink }, status === "miss" ? "\xD7" : "!")
      );
    }));
  }
  function RoomCanvas() {
    const app = useApp();
    const [showTeacherCam, showStudentCam, showS210, showSpeakers, showDisplays, showLargeScreen] = [
      app.showTeacherCam,
      app.showStudentCam,
      app.showS210,
      app.showSpeakers,
      app.showDisplays,
      app.showLargeScreen
    ].map((included, index) => included && app.layers[index] !== false);
    const {
      scheduler,
      preset,
      lang,
      furnitureStyle,
      displayPlan,
      stageWidth,
      displayName,
      displaySize,
      displays,
      getCardioidPath: getCardioidPath2,
      getRulerTicks,
      getWidthTicks,
      qnexModel,
      standId,
      handleDeleteS210,
      handleToggleS210Facing,
      hub,
      hubName,
      isRotated,
      largeScreen,
      roomHeight,
      audioConfig,
      audioPlan,
      maxDistance,
      padding,
      roomIsValid,
      roomLength,
      roomWidth,
      s210BestRange: s210BestRange2,
      s210LimitRange: s210LimitRange2,
      s210s,
      scale,
      setIsDragging,
      showWideFovCones,
      speakers,
      studentCameraMetrics,
      studentCameraModel,
      studentHfov,
      svgRef,
      t,
      tDist,
      tWideWidth,
      tWidth,
      teacherBelowTypicalRange,
      teacherCam,
      teacherCameraModel,
      teacherDistanceWarning,
      teacherHfov,
      th,
      themeKey,
      tx,
      ty,
      vbH,
      vbW
    } = app;
    const hall = hallLayout({ width: roomWidth, depth: roomLength, height: roomHeight });
    const tiers = audioPlan.ceiling && hall?.tiers;
    const seats = showS210 && audioPlan.studentCoverage?.seats || hall?.seats || [];
    const coverage = showS210 && audioPlan.studentCoverage;
    const rearTeacherLabel = showTeacherCam && roomLength - teacherCam.y < 1;
    const labels2 = pickupLabels(lang);
    const labelInk = themeKey === "light" ? "#33485f" : "#cfdeec";
    const bands = tiers ? [{ start: 0, end: tiers[0].start, top: 0 }, ...tiers] : [{ start: 0, end: roomLength, top: 0 }];
    const desk = FurnitureCatalog.classroom(furnitureStyle);
    const deskWidth = desk.widthMm / 1e3, deskDepth = desk.depthMm / 1e3;
    const hasClassroom = roomWidth >= 4 && roomWidth <= 30 && roomLength >= 5 && roomLength <= 50 && !tieredRoom({ width: roomWidth, depth: roomLength });
    const deskPositions = hasClassroom ? furniturePositions({ width: roomWidth, depth: roomLength }, desk.rearExtent) : [];
    const stationSize = DeviceFootprints.station;
    const speakerWidth = ps610_default.dimensions.widthMm * scale / 1e3;
    const speakerDepth = ps610_default.dimensions.depthMm * scale / 1e3;
    const defaultPanel = DisplayAssets.models["qa1400-pro/86"];
    const auxiliaryPanel2 = DisplayAssets.models["auxiliary-tv/" + displaySize];
    const primaryWidth = preset === "hall26x15" ? largeScreen.width : defaultPanel.widthMm / 1e3;
    const primaryDepth = preset === "hall26x15" ? 0.36 : defaultPanel.depthMm / 1e3;
    const ndp200 = qnexModel === "NDP200";
    const stand = resolveTeachingStand(qnexModel, standId, "classroom");
    const standFootprint = stand || { width: sl100PlanningSize.widthMm / 1e3, depth: sl100PlanningSize.depthMm / 1e3 };
    const podiumPosition = ndp200 ? ndp200Placement(roomWidth, roomLength, stageWidth) : stagePlacement(roomWidth, roomLength, stageWidth, standFootprint);
    const podiumParts = ndp200 && ndp200Footprints(ndp200Pose({ width: roomWidth, depth: roomLength }, void 0, audioConfig.d90));
    return /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "lcs-canvas flex-1 rounded-3xl border relative flex items-center justify-center shadow-inner overflow-hidden",
        style: {
          backgroundColor: th.svgBg,
          borderColor: th.roomBorder
        }
      },
      roomIsValid && /* @__PURE__ */ React.createElement(
        "svg",
        {
          ref: svgRef,
          viewBox: isRotated ? `0 0 ${vbH} ${vbW}` : `0 0 ${vbW} ${vbH}`,
          width: isRotated ? vbH : vbW,
          height: isRotated ? vbW : vbH,
          xmlns: "http://www.w3.org/2000/svg",
          className: "lcs-room-svg drop-shadow-2xl opacity-95 transition-all duration-300"
        },
        /* @__PURE__ */ React.createElement("defs", null, /* @__PURE__ */ React.createElement("clipPath", { id: "room-clip" }, /* @__PURE__ */ React.createElement("rect", { x: padding, y: padding, width: roomWidth * scale, height: roomLength * scale })), audioPlan.ceiling && bands.map((band, i) => /* @__PURE__ */ React.createElement("clipPath", { key: i, id: "speaker-band-" + i }, /* @__PURE__ */ React.createElement("rect", { x: tx(0), y: ty(band.start), width: roomWidth * scale, height: (band.end - band.start) * scale }))), /* @__PURE__ */ React.createElement("pattern", { id: "grid-pattern", width: "25", height: "25", patternUnits: "userSpaceOnUse" }, /* @__PURE__ */ React.createElement("circle", { cx: "1.5", cy: "1.5", r: "1", fill: th.gridLines }))),
        /* @__PURE__ */ React.createElement("rect", { width: "100%", height: "100%", fill: th.svgBg }),
        /* @__PURE__ */ React.createElement("rect", { width: "100%", height: "100%", fill: "url(#grid-pattern)" }),
        /* @__PURE__ */ React.createElement("g", { id: "rotated-group", transform: isRotated ? `translate(0, ${vbW}) rotate(-90)` : "" }, /* @__PURE__ */ React.createElement("rect", { x: padding, y: padding, width: roomWidth * scale, height: roomLength * scale, stroke: th.roomBorder, strokeWidth: themeKey === "highContrast" ? 6 : 4, fill: th.roomFill }), /* @__PURE__ */ React.createElement("g", { opacity: ".26", pointerEvents: "none" }, deskPositions.map(([x, , z], index) => /* @__PURE__ */ React.createElement(
          "rect",
          {
            key: index,
            "data-furniture": desk.id,
            x: tx(x - deskWidth / 2),
            y: ty(z - deskDepth / 2),
            width: deskWidth * scale,
            height: deskDepth * scale,
            rx: "2",
            fill: desk.topColor
          }
        ))), displayPlan && DisplayFit.doorSpans(roomLength).map(([a, b]) => /* @__PURE__ */ React.createElement("path", { key: a, d: `M ${tx(app.installation.doorSide === "left" ? 0 : roomWidth)} ${ty(a / 1e3)} v ${(b - a) * scale / 1e3}`, stroke: "#f39950", strokeWidth: "4" })), /* @__PURE__ */ React.createElement("rect", { x: tx((roomWidth - stageWidth) / 2), y: ty(0), width: stageWidth * scale, height: PLAN_STAGE_DEPTH * scale, fill: th.stageFill, stroke: th.pillarStroke, strokeWidth: "1" }), roomWidth >= 10 && /* @__PURE__ */ React.createElement("text", { x: tx(roomWidth * 0.73), y: ty(0.8), textAnchor: "middle", fill: labelInk, fontSize: "9", opacity: ".75" }, t.stage), !seats.length && /* @__PURE__ */ React.createElement("text", { x: tx(roomWidth / 2), y: ty(roomLength / 2 + 2), textAnchor: "middle", fill: labelInk, fontSize: "18", opacity: ".2" }, t.audience), showSpeakers && audioPlan.ceiling && /* @__PURE__ */ React.createElement("g", { clipPath: "url(#room-clip)", pointerEvents: "none" }, bands.map((band, i) => /* @__PURE__ */ React.createElement("g", { key: i, clipPath: "url(#speaker-band-" + i + ")" }, speakers.map((p) => /* @__PURE__ */ React.createElement("circle", { key: p.id, cx: tx(p.x), cy: ty(p.y), r: ceilingRadius(roomHeight, band.top) * scale, fill: "#44adaa", fillOpacity: ".035", stroke: "#44adaa", strokeOpacity: ".45", strokeDasharray: "4 3" }))))), showS210 && s210s.map((mic2) => /* @__PURE__ */ React.createElement("g", { key: `s210-range-${mic2.id}`, clipPath: "url(#room-clip)" }, /* @__PURE__ */ React.createElement(
          "path",
          {
            d: getCardioidPath2(mic2.x, mic2.y, s210LimitRange2, mic2.facing),
            className: "cardioid-limit",
            fill: "rgba(56, 189, 248, 0.05)",
            stroke: "rgba(56, 189, 248, 0.4)",
            strokeWidth: "1.5"
          }
        ), /* @__PURE__ */ React.createElement(
          "path",
          {
            d: getCardioidPath2(mic2.x, mic2.y, s210BestRange2, mic2.facing),
            className: "cardioid-best",
            fill: "rgba(52, 211, 153, 0.1)",
            stroke: "rgba(52, 211, 153, 0.6)",
            strokeWidth: "2"
          }
        ))), showWideFovCones && showTeacherCam && teacherCameraModel.projectOnly && /* @__PURE__ */ React.createElement(
          "path",
          {
            d: `M ${tx(teacherCam.x)},${ty(teacherCam.y)} L ${tx(teacherCam.x - tWideWidth / 2)},${ty(0)} L ${tx(teacherCam.x + tWideWidth / 2)},${ty(0)} Z`,
            fill: "rgba(250, 204, 21, 0.06)",
            stroke: "rgba(250, 204, 21, 0.85)",
            strokeWidth: "1.5",
            strokeDasharray: "8 5",
            clipPath: "url(#room-clip)"
          }
        ), showWideFovCones && showStudentCam && studentCameraModel.projectOnly && studentCameraMetrics.map((camera) => /* @__PURE__ */ React.createElement(
          "path",
          {
            key: `student-wide-${camera.id}`,
            d: `M ${tx(camera.x)},${ty(camera.y)} L ${tx(camera.x - camera.wideWidth / 2)},${ty(roomLength)} L ${tx(camera.x + camera.wideWidth / 2)},${ty(roomLength)} Z`,
            fill: "rgba(239, 68, 68, 0.06)",
            stroke: "rgba(239, 68, 68, 0.85)",
            strokeWidth: "1.5",
            strokeDasharray: "8 5",
            clipPath: "url(#room-clip)"
          }
        )), showTeacherCam && (() => {
          const isWarning = teacherCameraModel.label === "CV870 Pro" && tDist > maxDistance;
          const w10 = 2 * maxDistance * Math.tan(teacherHfov / 2 * (Math.PI / 180));
          if (isWarning) {
            return /* @__PURE__ */ React.createElement("g", { clipPath: "url(#room-clip)" }, /* @__PURE__ */ React.createElement(
              "path",
              {
                d: `M ${tx(teacherCam.x)},${ty(teacherCam.y)} L ${tx(teacherCam.x - w10 / 2)},${ty(teacherCam.y - 10)} L ${tx(teacherCam.x + w10 / 2)},${ty(teacherCam.y - 10)} Z`,
                className: "camera-cone",
                fill: "rgba(250, 204, 21, 0.15)",
                stroke: "rgba(250, 204, 21, 0.6)",
                strokeWidth: "1.5"
              }
            ), /* @__PURE__ */ React.createElement(
              "path",
              {
                d: `M ${tx(teacherCam.x - w10 / 2)},${ty(teacherCam.y - 10)} L ${tx(teacherCam.x - tWidth / 2)},${ty(0)} L ${tx(teacherCam.x + tWidth / 2)},${ty(0)} L ${tx(teacherCam.x + w10 / 2)},${ty(teacherCam.y - 10)} Z`,
                fill: seats.length ? "rgba(239, 68, 68, 0.095)" : "rgba(239, 68, 68, 0.22)",
                stroke: "rgba(239, 68, 68, 0.7)",
                strokeWidth: "1"
              }
            ), /* @__PURE__ */ React.createElement("line", { x1: tx(teacherCam.x - w10 / 2 - 0.5), y1: ty(teacherCam.y - 10), x2: tx(teacherCam.x + w10 / 2 + 0.5), y2: ty(teacherCam.y - 10), stroke: "#ef4444", strokeWidth: "3", strokeDasharray: "6 4" }), /* @__PURE__ */ React.createElement("text", { x: tx(teacherCam.x), y: ty(teacherCam.y - 10 - 0.3), textAnchor: "middle", fill: "#dc2626", className: "font-bold text-[9px] uppercase drop-shadow-md bg-white", style: { fontFamily: "sans-serif", fontWeight: "bold" } }, t.cutoffMsg));
          }
          return /* @__PURE__ */ React.createElement(
            "path",
            {
              d: `M ${tx(teacherCam.x)},${ty(teacherCam.y)} L ${tx(teacherCam.x - tWidth / 2)},${ty(0)} L ${tx(teacherCam.x + tWidth / 2)},${ty(0)} Z`,
              className: "camera-cone",
              fill: "rgba(250, 204, 21, 0.15)",
              stroke: "rgba(250, 204, 21, 0.6)",
              strokeWidth: "1.5",
              clipPath: "url(#room-clip)"
            }
          );
        })(), showStudentCam && studentCameraMetrics.map((camera) => {
          const isWarning = studentCameraModel.label === "CV870 Pro" && camera.distance > maxDistance;
          const w10 = 2 * maxDistance * Math.tan(studentHfov / 2 * (Math.PI / 180));
          if (isWarning) {
            return /* @__PURE__ */ React.createElement("g", { key: `student-cone-${camera.id}`, clipPath: "url(#room-clip)" }, /* @__PURE__ */ React.createElement(
              "path",
              {
                d: `M ${tx(camera.x)},${ty(camera.y)} L ${tx(camera.x - w10 / 2)},${ty(camera.y + 10)} L ${tx(camera.x + w10 / 2)},${ty(camera.y + 10)} Z`,
                className: "camera-cone",
                fill: "rgba(239, 68, 68, 0.15)",
                stroke: "rgba(239, 68, 68, 0.6)",
                strokeWidth: "1.5"
              }
            ), /* @__PURE__ */ React.createElement(
              "path",
              {
                d: `M ${tx(camera.x - w10 / 2)},${ty(camera.y + 10)} L ${tx(camera.x - camera.width / 2)},${ty(roomLength)} L ${tx(camera.x + camera.width / 2)},${ty(roomLength)} L ${tx(camera.x + w10 / 2)},${ty(camera.y + 10)} Z`,
                fill: seats.length ? "rgba(239, 68, 68, 0.095)" : "rgba(239, 68, 68, 0.22)",
                stroke: "rgba(239, 68, 68, 0.7)",
                strokeWidth: "1"
              }
            ), /* @__PURE__ */ React.createElement("line", { x1: tx(camera.x - w10 / 2 - 0.5), y1: ty(camera.y + 10), x2: tx(camera.x + w10 / 2 + 0.5), y2: ty(camera.y + 10), stroke: "#ef4444", strokeWidth: "3", strokeDasharray: "6 4" }), /* @__PURE__ */ React.createElement("text", { x: tx(roomWidth) + 6, y: ty(camera.y + 10) + 4, textAnchor: "start", fill: themeKey === "light" ? "#b91c1c" : "#fca5a5", className: "font-bold text-[9px] uppercase drop-shadow-md", style: { fontFamily: "sans-serif", fontWeight: "bold" } }, /* @__PURE__ */ React.createElement("title", null, t.cutoffMsg), "10 m \xB7 CV"));
          }
          return /* @__PURE__ */ React.createElement(
            "path",
            {
              key: `student-cone-${camera.id}`,
              d: `M ${tx(camera.x)},${ty(camera.y)} L ${tx(camera.x - camera.width / 2)},${ty(roomLength)} L ${tx(camera.x + camera.width / 2)},${ty(roomLength)} Z`,
              className: "camera-cone",
              fill: "rgba(239, 68, 68, 0.15)",
              stroke: "rgba(239, 68, 68, 0.6)",
              strokeWidth: "1.5",
              clipPath: "url(#room-clip)"
            }
          );
        }), /* @__PURE__ */ React.createElement(Seating, { seats, tx, ty, zh: lang === "zh", light: themeKey === "light" }), displayPlan?.screens.filter((p) => p.zone === "front" ? showLargeScreen : showDisplays).map((p) => /* @__PURE__ */ React.createElement("g", { key: p.id, "data-screen-id": p.id, className: "draggable", onMouseDown: () => setIsDragging("lcd:" + p.id), transform: `translate(${tx(p.x)},${ty(p.y)})` }, /* @__PURE__ */ React.createElement("rect", { x: -p.widthMm * scale / 2e3, y: -p.depthMm * scale / 2e3, width: p.widthMm * scale / 1e3, height: p.depthMm * scale / 1e3, rx: "2", fill: p.zone === "front" ? "#0072ce" : "#387fb8" }), /* @__PURE__ */ React.createElement("text", { textAnchor: "middle", y: "-8", fill: "#38bdf8", fontSize: "10" }, DisplayFit.label(p)))), !displayPlan && showLargeScreen && /* @__PURE__ */ React.createElement("g", { className: "draggable", "data-screen-id": preset === "hall26x15" ? "projection-screen" : "ifp-1", onMouseDown: () => preset !== "hall26x15" && setIsDragging("largeScreen"), transform: `translate(${tx(largeScreen.x)}, ${ty(largeScreen.y)})` }, /* @__PURE__ */ React.createElement(
          "rect",
          {
            x: -(primaryWidth * scale) / 2,
            y: -primaryDepth * scale / 2,
            width: primaryWidth * scale,
            height: primaryDepth * scale,
            fill: "#111827",
            stroke: "#38bdf8",
            strokeWidth: "2",
            rx: "4"
          }
        ), /* @__PURE__ */ React.createElement(
          "rect",
          {
            x: -(primaryWidth * scale) / 2 + 4,
            y: -primaryDepth * scale / 2 + 4,
            width: primaryWidth * scale - 8,
            height: Math.max(0, primaryDepth * scale - 8),
            fill: "rgba(59, 130, 246, 0.25)",
            stroke: "none",
            rx: "2"
          }
        ), /* @__PURE__ */ React.createElement("text", { y: largeScreen.y < 0.8 ? -66 - largeScreen.y * scale : -10, textAnchor: "middle", fill: themeKey === "light" ? "#0369a1" : "#7dd3fc", fontSize: "10", fontWeight: "bold" }, preset === "hall26x15" ? lang === "zh" ? "200\u2033 \u7535\u52A8\u5E55\u5E03" : "200\u2033 motorized screen" : "QA1400 Pro 86\u2033 IFP")), !displayPlan && showDisplays && displays.map((disp) => /* @__PURE__ */ React.createElement("g", { key: `disp-${disp.id}`, className: "draggable", onMouseDown: () => !disp.mount && setIsDragging(`disp-${disp.id}`), transform: `translate(${tx(disp.x)}, ${ty(disp.y)})` }, /* @__PURE__ */ React.createElement("rect", { x: -auxiliaryPanel2.widthMm * scale / 2e3, y: -auxiliaryPanel2.depthMm * scale / 2e3, width: auxiliaryPanel2.widthMm * scale / 1e3, height: auxiliaryPanel2.depthMm * scale / 1e3, fill: "#3b82f6", stroke: "#1d4ed8", strokeWidth: "1", rx: "2" }), /* @__PURE__ */ React.createElement("title", null, displayName, " (", displaySize, '")'), /* @__PURE__ */ React.createElement("text", { x: disp.x < roomWidth / 2 ? -8 : 8, y: "-8", textAnchor: disp.x < roomWidth / 2 ? "end" : "start", fill: themeKey === "light" ? "#1d4ed8" : "#93c5fd", fontSize: "9", fontWeight: "bold" }, displayName === "Auxiliary Displays" ? "TV" : displayName.slice(0, 7), " ", displaySize, "\u2033"))), showSpeakers && audioPlan.ceiling?.missed.map((s) => /* @__PURE__ */ React.createElement("circle", { key: s.row + "-" + s.column, cx: tx(s.x), cy: ty(s.y), r: "4", fill: "#d74733" })), showSpeakers && speakers.map((spk, index) => {
          const model = spk.model ?? audioConfig.speakerModel ?? ps610_default.label;
          const mount = speakerMount({ width: roomWidth, depth: roomLength }, spk, index, speakers.length);
          const angle = { rear: 0, front: 180, right: -90, left: 90 }[mount.direction] || 0;
          return /* @__PURE__ */ React.createElement(
            "g",
            {
              key: `spk-${spk.id}`,
              className: "draggable",
              onMouseDown: () => (!spk.mount || spk.mount === "ceiling") && setIsDragging(`spk-${spk.id}`),
              "data-speaker-mount": mount.mount,
              "data-speaker-direction": mount.direction,
              "data-mount-x": mount.x,
              "data-mount-depth": mount.depth,
              transform: `translate(${tx(mount.x)}, ${ty(mount.depth)})`
            },
            model === "EBS-630" ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("circle", { r: 0.23 * scale, fill: "#fafafa", stroke: "#657a80" }), /* @__PURE__ */ React.createElement("circle", { cx: "0", cy: "0", r: "4", fill: "#94a3b8" })) : isPS610Model(model) && /* @__PURE__ */ React.createElement("g", { transform: `rotate(${angle})` }, /* @__PURE__ */ React.createElement("rect", { x: -0.4 * scale, y: -0.4 * scale, width: 0.8 * scale, height: 0.8 * scale, fill: "transparent" }), /* @__PURE__ */ React.createElement(
              "rect",
              {
                "data-model-id": ps610_default.modelId,
                x: -speakerWidth / 2,
                y: mount.mount === "rear-overhead" ? -speakerDepth / 2 : ps610_default.mount.estimatedWallClearanceMm * scale / 1e3,
                width: speakerWidth,
                height: speakerDepth,
                fill: ps610_default.defaultColor,
                stroke: ps610_default.defaultColor,
                strokeWidth: ".9",
                rx: "1"
              }
            )),
            /* @__PURE__ */ React.createElement(
              "text",
              {
                x: mount.direction === "right" ? 24 : mount.direction === "left" ? -24 : 0,
                y: mount.mount === "rear-wall" ? -speakerDepth - 10 : mount.mount === "front-wall" ? -5 : mount.mount === "side-wall" ? -7 : model === "EBS-630" ? 18 : speakerDepth + 13,
                textAnchor: "middle",
                fill: themeKey === "light" ? "#475569" : "#94a3b8",
                className: "text-[8px] font-bold",
                style: { fontFamily: "sans-serif", fontWeight: "bold" }
              },
              audioText(model, lang),
              " ",
              spk.id + 1
            )
          );
        }), ndp200 ? /* @__PURE__ */ React.createElement("g", { "data-device": "ndp200", transform: `translate(${tx(podiumPosition.x)}, ${ty(podiumPosition.z)})`, pointerEvents: "none" }, /* @__PURE__ */ React.createElement("title", null, "Q-NEX NDP200"), podiumParts.map(({ part, x, z, width: width3, depth: depth2 }) => /* @__PURE__ */ React.createElement(
          "rect",
          {
            key: part,
            "data-part": part,
            x: x * scale,
            y: z * scale,
            width: width3 * scale,
            height: depth2 * scale,
            fill: part === "closed-footprint" ? "#0072ce" : "#a9cdea",
            stroke: "#134b75",
            strokeWidth: "1",
            strokeDasharray: part === "closed-footprint" ? void 0 : "3 2"
          }
        )), /* @__PURE__ */ React.createElement("text", { textAnchor: "middle", y: "-17", fill: labelInk, fontSize: "9" }, "NDP200")) : /* @__PURE__ */ React.createElement("g", { "data-stand": stand?.id, transform: `translate(${tx(podiumPosition.x)}, ${ty(podiumPosition.z)})`, pointerEvents: "none" }, /* @__PURE__ */ React.createElement("title", null, [qnexModel, lang === "zh" ? stand?.labelZh || stand?.label : stand?.label].filter(Boolean).join(" \xB7 ")), /* @__PURE__ */ React.createElement(
          "rect",
          {
            x: -standFootprint.width * scale / 2,
            y: -standFootprint.depth * scale / 2,
            width: standFootprint.width * scale,
            height: standFootprint.depth * scale,
            rx: "3",
            fill: "#0072ce"
          }
        ), /* @__PURE__ */ React.createElement("text", { textAnchor: "middle", y: "3", fill: "#fff", fontWeight: "bold", fontSize: "8" }, qnexModel)), scheduler && /* @__PURE__ */ React.createElement("g", { "data-device": "cpl50", transform: `translate(${tx(scheduler.x)}, ${ty(scheduler.y)})` }, /* @__PURE__ */ React.createElement("title", null, RoomScheduler.label(lang)), /* @__PURE__ */ React.createElement("rect", { x: "1", y: "-6", width: "6", height: "12", rx: "2", fill: "#224c52", stroke: "#76d9bd" }), /* @__PURE__ */ React.createElement("text", { x: "-5", y: "4", textAnchor: "end", fill: th.roomBorder, fontSize: "10", fontWeight: "bold" }, "CPL50")), /* @__PURE__ */ React.createElement("g", { className: "draggable", onMouseDown: () => setIsDragging("hub"), transform: `translate(${tx(hub.x)}, ${ty(hub.y)})` }, /* @__PURE__ */ React.createElement("title", null, hubName), /* @__PURE__ */ React.createElement("rect", { x: "-20", y: "-8", width: "40", height: "20", fill: "transparent" }), /* @__PURE__ */ React.createElement(
          "rect",
          {
            "data-part": "station-footprint",
            x: -stationSize.widthMm * scale / 2e3,
            y: -stationSize.depthMm * scale / 2e3,
            width: stationSize.widthMm * scale / 1e3,
            height: stationSize.depthMm * scale / 1e3,
            fill: "#0f172a",
            stroke: "#3b82f6",
            strokeWidth: ".7"
          }
        ), /* @__PURE__ */ React.createElement("text", { textAnchor: hub.x < 1 ? "start" : "middle", y: "-8", fill: labelInk, fontSize: "9", fontWeight: "bold" }, hubName)), showTeacherCam && /* @__PURE__ */ React.createElement("g", { className: "draggable", onMouseDown: () => setIsDragging("teacher"), transform: `translate(${tx(teacherCam.x)}, ${ty(teacherCam.y)})` }, /* @__PURE__ */ React.createElement("circle", { r: 0.5 * scale, fill: "rgba(250, 204, 21, 0.3)" }), /* @__PURE__ */ React.createElement("circle", { r: 0.25 * scale, fill: "#facc15", stroke: teacherDistanceWarning || teacherBelowTypicalRange ? "#ef4444" : "#000000", strokeWidth: "2" }), /* @__PURE__ */ React.createElement(
          "text",
          {
            y: rearTeacherLabel ? (roomLength - teacherCam.y) * scale + 27 : -16,
            textAnchor: "middle",
            fill: themeKey === "light" ? "#a45106" : "#fbbf24",
            fontSize: "10",
            fontFamily: "sans-serif",
            fontWeight: "bold"
          },
          t.tCamLbl,
          " \xB7 ",
          teacherCameraModel.label
        )), showStudentCam && studentCameraMetrics.map((camera) => /* @__PURE__ */ React.createElement("g", { key: `student-camera-${camera.id}`, className: "draggable", onMouseDown: () => setIsDragging(`student-${camera.id}`), transform: `translate(${tx(camera.x)}, ${ty(camera.y)})` }, /* @__PURE__ */ React.createElement("circle", { r: 0.5 * scale, fill: "rgba(239, 68, 68, 0.3)" }), /* @__PURE__ */ React.createElement("circle", { r: 0.25 * scale, fill: "#ef4444", stroke: camera.overDistance || camera.belowTypicalRange ? "#ffffff" : "#000000", strokeWidth: "2" }), /* @__PURE__ */ React.createElement("text", { y: camera.y < 0.8 ? -48 - camera.y * scale : 24, textAnchor: "middle", fill: themeKey === "light" ? "#b91c1c" : "#fda4af", fontSize: "10", fontWeight: "bold" }, t.sCamLbl, " ", camera.id + 1, " \xB7 ", studentCameraModel.label))), showS210 && s210s.map((mic2) => {
          const fixed = audioPlan.wireless && mic2.id < 2;
          const drag = () => !fixed && setIsDragging(`s210-${mic2.id}`);
          return /* @__PURE__ */ React.createElement("g", { key: `s210-${mic2.id}`, "data-mic": mic2.id, "data-locked": fixed, className: fixed ? "group" : "draggable group", transform: `translate(${tx(mic2.x)}, ${ty(mic2.y)})` }, /* @__PURE__ */ React.createElement("circle", { r: 0.4 * scale, fill: "rgba(52, 211, 153, 0.3)", stroke: "#10b981", strokeWidth: "2", strokeDasharray: "2 2", onMouseDown: drag }), /* @__PURE__ */ React.createElement("circle", { r: 0.25 * scale, fill: "#047d70", onMouseDown: drag }), /* @__PURE__ */ React.createElement(
            "path",
            {
              d: mic2.facing === "down" ? "M -4,-2 L 0,3 L 4,-2 Z" : "M -4,2 L 0,-3 L 4,2 Z",
              fill: "white",
              pointerEvents: "none"
            }
          ), /* @__PURE__ */ React.createElement("text", { y: fixed || mic2.y < 1.5 ? 23 : -15, textAnchor: "middle", fill: themeKey === "light" ? "#065f55" : "#5eead4", stroke: th.svgBg, strokeWidth: "2.5", paintOrder: "stroke", fontSize: "9", fontWeight: "bold", pointerEvents: "none" }, "S210 ", mic2.label), /* @__PURE__ */ React.createElement(
            "g",
            {
              style: fixed ? { display: "none" } : void 0,
              onClick: (e) => {
                e.stopPropagation();
                handleDeleteS210(mic2.id);
              },
              className: "cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity duration-150",
              opacity: "0",
              transform: `translate(${0.35 * scale}, ${-0.35 * scale})`
            },
            /* @__PURE__ */ React.createElement("circle", { r: 7, fill: "#ef4444", stroke: "#ffffff", strokeWidth: "1" }),
            /* @__PURE__ */ React.createElement("line", { x1: "-3.5", y1: "-3.5", x2: "3.5", y2: "3.5", stroke: "white", strokeWidth: "1.5" }),
            /* @__PURE__ */ React.createElement("line", { x1: "3.5", y1: "-3.5", x2: "-3.5", y2: "3.5", stroke: "white", strokeWidth: "1.5" })
          ), /* @__PURE__ */ React.createElement(
            "g",
            {
              style: fixed ? { display: "none" } : void 0,
              onClick: (e) => {
                e.stopPropagation();
                handleToggleS210Facing(mic2.id);
              },
              className: "cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity duration-150",
              opacity: "0",
              transform: `translate(${-0.35 * scale}, ${-0.35 * scale})`
            },
            /* @__PURE__ */ React.createElement("circle", { r: 7, fill: "#3b82f6", stroke: "#ffffff", strokeWidth: "1" }),
            /* @__PURE__ */ React.createElement("path", { d: "M -3,-1 A 3,3 0 0,1 3,-1 A 3,3 0 0,1 1,2", fill: "none", stroke: "white", strokeWidth: "1.2" }),
            /* @__PURE__ */ React.createElement("path", { d: "M -1,1 L -3,-1 L -1,-3", fill: "none", stroke: "white", strokeWidth: "1" })
          ));
        }), coverage && /* @__PURE__ */ React.createElement(
          "g",
          {
            "data-layer": "pickup-legend",
            transform: `translate(${tx(roomWidth / 2)},${ty(roomLength) + (rearTeacherLabel ? 45 : 37)})`,
            textAnchor: "middle",
            fontSize: "10",
            pointerEvents: "none"
          },
          /* @__PURE__ */ React.createElement("text", { fill: labelInk, fontWeight: "bold" }, coverage.total ? `S210 \xD7 ${s210s.length}  \xB7  ${labels2.best} ${coverage.best}/${coverage.total}` : labels2.unknown),
          coverage.total > 0 && coverage.best < coverage.total && /* @__PURE__ */ React.createElement(
            "text",
            {
              y: "16",
              fontWeight: "bold",
              fill: themeKey === "light" ? "#9a400d" : "#fdba74"
            },
            `!  ${labels2.limit} ${coverage.limit - coverage.best}     \xD7  ${labels2.miss} ${coverage.total - coverage.limit}`
          )
        ), /* @__PURE__ */ React.createElement("g", { transform: `translate(${padding - 20}, ${padding})` }, /* @__PURE__ */ React.createElement("line", { x1: "10", y1: "0", x2: "10", y2: roomLength * scale, stroke: th.rulerStroke, strokeWidth: "2" }), getRulerTicks().map((val, i) => /* @__PURE__ */ React.createElement("g", { key: i, transform: `translate(0, ${val * scale})` }, /* @__PURE__ */ React.createElement("line", { x1: "0", y1: "0", x2: "10", y2: "0", stroke: th.rulerTick, strokeWidth: "2" }), /* @__PURE__ */ React.createElement("text", { x: "-5", y: "4", textAnchor: "end", fill: themeKey === "light" ? "#475569" : "#94a3b8", className: "font-mono text-[10px] font-bold", style: { fontFamily: "monospace", fontWeight: "bold" } }, val, "m")))), /* @__PURE__ */ React.createElement("g", { transform: `translate(${padding}, ${padding - 27})` }, /* @__PURE__ */ React.createElement("line", { x1: "0", y1: "10", x2: roomWidth * scale, y2: "10", stroke: th.rulerStroke, strokeWidth: "2" }), getWidthTicks().map((val, i) => /* @__PURE__ */ React.createElement("g", { key: i, transform: `translate(${val * scale}, 0)` }, /* @__PURE__ */ React.createElement("line", { x1: "0", y1: "0", x2: "0", y2: "10", stroke: th.rulerTick, strokeWidth: "2" }), /* @__PURE__ */ React.createElement("text", { x: "0", y: "-5", textAnchor: "middle", fill: themeKey === "light" ? "#475569" : "#94a3b8", className: "font-mono text-[10px] font-bold", style: { fontFamily: "monospace", fontWeight: "bold" } }, val, "m")))))
      )
    );
  }

  // src/useLinkedPlan.js
  function useLinkedPlan({ read, apply, lang, dragging }) {
    const link = React.useRef(null);
    const latest = React.useRef();
    const dragStart = React.useRef(null);
    const incoming = React.useRef(false);
    const previous = React.useRef();
    latest.current = { read, apply, lang };
    React.useLayoutEffect(() => {
      const restore = (data) => {
        const issue = validatePlanSnapshot(data);
        if (issue) throw Error(issue);
        incoming.current = true;
        latest.current.apply(data);
      };
      const current = globalThis.QnexSync?.current("lcs");
      if (current && !validatePlanSnapshot(current)) restore(current);
      const api = globalThis.QnexSync?.connect({
        kind: "lcs",
        view: "2d",
        target: "../../demos/lcs/index.html",
        host: document.getElementById("lcs-sync"),
        lang: () => latest.current.lang,
        read: () => {
          const data = latest.current.read();
          const issue = validatePlanSnapshot(data);
          if (issue) throw Error(issue);
          return data;
        },
        apply: (data) => ReactDOM.flushSync(() => restore(data))
      });
      link.current = api;
      const cancel = (event) => {
        if (event.type === "keydown" && event.key !== "Escape" || !dragStart.current) return;
        const original = dragStart.current;
        dragStart.current = null;
        restore(original);
        api?.cancel();
      };
      window.addEventListener("keydown", cancel);
      window.addEventListener("blur", cancel);
      return () => {
        window.removeEventListener("keydown", cancel);
        window.removeEventListener("blur", cancel);
        api?.close();
      };
    }, []);
    React.useLayoutEffect(() => link.current?.refresh(), [lang]);
    React.useLayoutEffect(() => {
      const data = read(), text = JSON.stringify({ ...data, lang: void 0 });
      const changed = previous.current !== void 0 && text !== previous.current;
      const first = previous.current === void 0;
      previous.current = text;
      if (first) return;
      if (incoming.current) {
        incoming.current = false;
        dragStart.current = null;
      } else if (dragging) {
        dragStart.current ?? (dragStart.current = data);
        if (changed) link.current?.preview();
      } else if (changed || dragStart.current) {
        dragStart.current = null;
        link.current?.changed();
      }
    });
  }

  // src/domain/quantity-draft.js
  var key = (view) => "lcs-count-" + view + ":" + location.hash;
  function readQuantityDraft(view) {
    if (!globalThis.QnexSync?.current("lcs")) return null;
    try {
      const value = JSON.parse(sessionStorage.getItem(key(view)));
      if (Number.isInteger(value) && value >= 0 && value <= S210_MAX_COUNT) return value;
    } catch {
    }
    return null;
  }
  function keepQuantityDraft(view, read) {
    function store() {
      if (!location.hash.startsWith("#session=lcs.")) return;
      try {
        const value = read();
        if (value === null) sessionStorage.removeItem(key(view));
        else sessionStorage.setItem(key(view), JSON.stringify(value));
      } catch {
      }
    }
    window.addEventListener("pagehide", store);
    return () => window.removeEventListener("pagehide", store);
  }

  // src/App.jsx
  var { useState, useRef, useEffect } = React;
  var defaultRoomHeight = 3;
  var defaultProjectTitle = "Auditorium LCS Simulation";
  var studentExample = new URLSearchParams(location.search).get("example") === "student8x16";
  var standardCameraSeed = { ...getPresetLayout("standard"), ...studentExample && { length: 16 } };
  var initialLayout = recalculateLayout({
    width: standardCameraSeed.width,
    depth: standardCameraSeed.length,
    teacher: standardCameraSeed.teacherCam,
    students: standardCameraSeed.studentCams,
    teacherModel: "CV870",
    studentModel: "CV870",
    s210s: standardCameraSeed.s210s,
    displaySize: standardCameraSeed.displaySize
  });
  var App = () => {
    const [lang, setLang] = useState(() => {
      const linked = globalThis.QnexSync?.current("lcs");
      const language = linked && (new URLSearchParams(location.search).get("lang") || linked.lang);
      return language && Object.hasOwn(i18n, language) ? language : "en";
    });
    const [themeKey, setThemeKey] = useState(new URLSearchParams(location.search).get("theme") === "dark" ? "dark" : "light");
    const t = { ...i18n.en, ...i18n[lang] || {} };
    const th = themes[themeKey];
    const [roomWidth, setRoomWidth] = useState(standardCameraSeed.width);
    const [roomLength, setRoomLength] = useState(standardCameraSeed.length);
    const [roomHeight, setRoomHeight] = useState(defaultRoomHeight);
    const [displaySize, setDisplaySize] = useState("55");
    const [furnitureStyle, setFurnitureStyle] = useState(FurnitureCatalog.standard.id);
    const [qnexModel, setQnexModel] = useState("NDP600");
    const [standId, setStandId] = useState();
    const [hubName, setHubName] = useState("LCS810 GEN2");
    const [projectTitle, setProjectTitle] = useState(defaultProjectTitle);
    const [displayName, setDisplayName] = useState("Auxiliary Displays");
    const [preset, setPreset] = useState(studentExample ? "custom" : "standard");
    const [namedHall, setNamedHall] = useState(false);
    const [isRotated, setIsRotated] = useState(false);
    const [threeDError, setThreeDError] = useState("");
    const [projectId, setProjectId] = useState(() => "lcs-" + Array.from(crypto.getRandomValues(new Uint32Array(4)), (n) => n.toString(16).padStart(8, "0")).join(""));
    const [installation, setInstallation] = useState({});
    const [layers, setLayers] = useState({});
    const [cameraPackage, setCameraPackage] = useState("CV870");
    useEffect(() => {
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    }, [lang]);
    const prevWidthRef = useRef(roomWidth);
    const prevLengthRef = useRef(roomLength);
    const [showTeacherCam, setShowTeacherCam] = useState(true);
    const [showStudentCam, setShowStudentCam] = useState(true);
    const [showS210, setShowS210] = useState(true);
    const [showSpeakers, setShowSpeakers] = useState(true);
    const [showDisplays, setShowDisplays] = useState(true);
    const [showLargeScreen, setShowLargeScreen] = useState(true);
    const [longDistanceCameras, setLongDistanceCameras] = useState({
      teacher: "CV870",
      student: "CV870",
      studentQty: 1
    });
    const [isLongDistancePanelOpen, setIsLongDistancePanelOpen] = useState(false);
    const [showWideFovCones, setShowWideFovCones] = useState(false);
    const scale = 30;
    const padding = 80;
    const roomIsValid = Number.isFinite(roomWidth) && Number.isFinite(roomLength) && Number.isFinite(roomHeight) && roomWidth > 0 && roomLength > 0 && roomHeight > 0;
    const renderRoomWidth = roomIsValid ? roomWidth : 1;
    const renderRoomLength = roomIsValid ? roomLength : 1;
    const vbW = renderRoomWidth * scale + padding * 2;
    const vbH = renderRoomLength * scale + padding * 2;
    const hfovTeacher = 43;
    const hfovStudent = 94;
    const maxDistance = 10;
    const [teacherCam, setTeacherCam] = useState(initialLayout.teacherCam);
    const [studentCams, setStudentCams] = useState(initialLayout.studentCams);
    const [distributedMics, setS210s] = useState(initialLayout.s210s);
    const [s210Request, setS210Request] = useState({ mode: "auto" });
    const [s210Draft, setS210Draft] = useState(() => readQuantityDraft("2d"));
    useEffect(() => keepQuantityDraft("2d", () => s210Draft), [s210Draft]);
    const [audioChoices, setAudioConfig] = useState(() => ({
      ...emptyAudioConfig(),
      ...studentExample && { pickupMode: "wireless", studentPickup: true }
    }));
    const [resetKey, setResetKey] = useState(0);
    const [hub, setHub] = useState({ x: 1.5, y: 1 });
    const [wallSpeakers, setSpeakers] = useState(initialLayout.speakers);
    const [wallDisplays, setDisplays] = useState(initialLayout.displays);
    const [interactiveScreen, setLargeScreen] = useState(initialLayout.largeScreen);
    const isProjectionCase = preset === caseId;
    const displays = isProjectionCase ? caseCeilingDisplays(roomWidth, roomLength, displaySize) : wallDisplays;
    const largeScreen = isProjectionCase ? { x: roomWidth / 2, y: 0.22, width: 200 * 0.0254 * 16 / Math.sqrt(337) } : interactiveScreen;
    const room = { width: roomWidth, depth: roomLength, height: roomHeight, furnitureStyle };
    const audioConfig = audioProfile(room, audioChoices, qnexModel);
    const wireless = audioConfig.pickupMode === "wireless";
    const minimum = React.useMemo(() => wireless ? null : minimumPickup(roomWidth, roomLength), [wireless, roomWidth, roomLength]);
    const studentPickup = wireless && audioConfig.studentPickup === true;
    const stageOnly = wireless && !studentPickup;
    const studentRoom = React.useMemo(
      () => roomIsValid && studentPickup ? room : null,
      [studentPickup, roomIsValid, roomWidth, roomLength, roomHeight, furnitureStyle]
    );
    const studentLayout = React.useMemo(
      () => studentRoom && planStudentPickup(studentRoom, audioConfig.studentCount),
      [studentRoom, audioConfig.studentCount]
    );
    const [studentEdits, setStudentEdits] = useState(null);
    const matchesRoom = (point) => point && ["width", "depth", "height", "furnitureStyle"].every((k) => point[k] === room[k]);
    const s210s = !wireless ? distributedMics : matchesRoom(studentEdits?.room) && studentEdits.count === audioConfig.studentCount && studentEdits.studentPickup === studentPickup ? studentEdits.mics : studentLayout?.mics || stageMics(roomWidth, roomLength);
    function setActiveMics(mics) {
      if (!wireless) setS210s(mics);
      else if (studentLayout) setStudentEdits({ room: studentRoom, studentPickup: true, count: audioConfig.studentCount, mics });
    }
    function changeStudentPickup(enabled, count = null) {
      if (!wireless) return;
      if (enabled) setShowS210(true);
      setAudioConfig((c) => ({ ...c, pickupMode: "wireless", studentPickup: enabled, studentCount: enabled ? count : null }));
      setStudentEdits(null);
      setIsDragging(null);
    }
    const calculatedSpeakers = React.useMemo(
      () => roomIsValid && (audioConfig.speakerModel === EBS630 || preset === "hall26x15") ? reinforcementLayout(room, audioConfig.speakerModel, preset) : null,
      [roomWidth, roomLength, roomHeight, furnitureStyle, preset, audioConfig.speakerModel, roomIsValid]
    );
    const [manualSpeakers, setManualSpeakers] = useState(null);
    const speakers = calculatedSpeakers ? matchesRoom(manualSpeakers?.room) && manualSpeakers.model === audioConfig.speakerModel && manualSpeakers.preset === preset ? manualSpeakers.points : calculatedSpeakers : wallSpeakers;
    const moveSpeakers = (points) => calculatedSpeakers ? setManualSpeakers({ room, model: audioConfig.speakerModel, preset, points }) : setSpeakers(points);
    const [displayPlan, setDisplayPlan] = useState(null);
    const stageWidth = displayPlan ? displayPlan.stageMm / 1e3 : roomWidth;
    const screenContext = {
      room: lcsRoom(roomWidth, roomLength, roomHeight, hub, installation.doorSide),
      lang,
      plan: displayPlan || legacyDisplays(roomWidth, largeScreen, true, displays, displaySize)
    };
    const screenResult = displayPlan ? DisplayFit.fit(displayPlan, screenContext.room, { fixed: true }) : null;
    const screenError = screenResult?.status === "blocked" ? DisplayEditor.message(screenResult, lang) : "";
    const applyDisplayPlan = (next) => {
      setDisplayPlan(next);
      setThreeDError("");
    };
    function admitRoom(room2) {
      if (!displayPlan) return true;
      const fit = DisplayFit.fit(displayPlan, room2);
      if (fit.status === "blocked") {
        setThreeDError(DisplayEditor.message(fit, lang));
        return false;
      }
      applyDisplayPlan(fit.plan);
      return true;
    }
    function changeRoomDimension(key2, value) {
      if (value === room[key2]) return true;
      if (!admitRoom({ ...screenContext.room, [key2]: value })) return false;
      setManualSpeakers(null);
      setStudentEdits(null);
      ({ width: setRoomWidth, depth: setRoomLength, height: setRoomHeight })[key2](value);
      if (key2 !== "height") {
        setPreset("custom");
        setNamedHall(false);
      }
      return true;
    }
    function moveDisplay(id, x, y) {
      const candidate = { ...displayPlan, screens: displayPlan.screens.map((s) => s.id === id ? { ...s, x, y } : s) };
      const result = DisplayFit.fit(candidate, screenContext.room, { fixed: true });
      if (result.status === "blocked") setThreeDError(DisplayEditor.message(result, lang));
      else applyDisplayPlan(result.plan);
    }
    function moveHub(position) {
      if (displayPlan) {
        const result = DisplayFit.fit(displayPlan, { ...screenContext.room, stations: [position] }, { fixed: true });
        if (result.status === "blocked") {
          setThreeDError(DisplayEditor.message(result, lang));
          return;
        }
      }
      setHub(position);
      setThreeDError("");
    }
    const clamp2 = (value, min, max) => Math.max(min, Math.min(max, value));
    const roomArea = roomIsValid ? roomWidth * roomLength : 0;
    const longRoomEnabled = isLongRoomEnabled(roomLength, roomIsValid, cameraPackage);
    const activeCameraPlan = longRoomEnabled ? longDistanceCameras : { teacher: cameraPackage, student: cameraPackage, studentQty: 1 };
    const teacherCameraModel = cameraModels[activeCameraPlan.teacher] || cameraModels.CV870;
    const studentCameraModel = cameraModels[activeCameraPlan.student] || cameraModels.CV870;
    const previousCameraModels = useRef({ teacher: activeCameraPlan.teacher, student: activeCameraPlan.student });
    useEffect(() => {
      const previous = previousCameraModels.current;
      if (!roomIsValid) return;
      if (previous.teacher !== activeCameraPlan.teacher && activeCameraPlan.teacher === "CV870") {
        setTeacherCam(placeCv870Cameras({
          width: roomWidth,
          depth: roomLength,
          teacher: teacherCam,
          students: studentCams,
          teacherModel: "CV870",
          studentModel: null
        }).teacher);
      }
      if (previous.student !== activeCameraPlan.student && activeCameraPlan.student === "CV870") {
        setStudentCams(placeCv870Cameras({
          width: roomWidth,
          depth: roomLength,
          teacher: teacherCam,
          students: studentCams,
          teacherModel: null,
          studentModel: "CV870"
        }).students);
      }
      previousCameraModels.current = { teacher: activeCameraPlan.teacher, student: activeCameraPlan.student };
    }, [activeCameraPlan.teacher, activeCameraPlan.student, roomIsValid]);
    const activeStudentQty = studentCameraModel.projectOnly ? clamp2(Number(activeCameraPlan.studentQty) || 1, 1, 3) : 1;
    const teacherHfov = teacherCameraModel.minHfov || teacherCameraModel.roleHfov?.teacher || hfovTeacher;
    const studentHfov = studentCameraModel.minHfov || studentCameraModel.roleHfov?.student || hfovStudent;
    const teacherWideHfov = teacherCameraModel.maxHfov || teacherHfov;
    const studentWideHfov = studentCameraModel.maxHfov || studentHfov;
    const teacherMaxDistance = teacherCameraModel.projectOnly ? null : teacherCameraModel.roleMaxDistance?.teacher ?? maxDistance;
    const teacherMinDistance = teacherCameraModel.roleMinDistance?.teacher ?? 0;
    const studentMaxDistance = studentCameraModel.projectOnly ? null : studentCameraModel.roleMaxDistance?.student ?? maxDistance;
    const studentMinDistance = studentCameraModel.roleMinDistance?.student ?? 0;
    const longDistanceCopy = {
      title: t.longTitle,
      intro: t.longIntro,
      teacher: t.longTeacher,
      student: t.longStudent,
      studentQty: t.longStudentQty,
      recommend: t.longRecommend,
      framing: t.longFraming,
      canvasNote: t.longCanvasNote,
      note: t.longNote,
      sourceNote: t.longSourceNote,
      projectWarning: t.longProjectWarning
    };
    const getPvcFrameRangeText = (model) => {
      return `${getPvcFrameHeight(model, roomLength, model.maxHfov).toFixed(2)}m \u2192 ${getPvcFrameHeight(model, roomLength, model.minHfov).toFixed(2)}m`;
    };
    const getCameraSpecText = (model, standardSpec, role) => {
      if (!model.projectOnly) {
        if (model.budgetPair) {
          return role === "teacher" ? t.paramCv210Teacher : t.paramCv210Student;
        }
        return standardSpec;
      }
      const detail = t.pvcCameraSpec.replace("{wide}", model.maxHfov).replace("{tele}", model.minHfov);
      return `${model.label}: ${model.opticalZoom} ${detail}`;
    };
    const longRoomRecommendation = getLongRoomRecommendation(roomLength, roomWidth, roomArea, t);
    const coverage = showS210 ? calculateS210Coverage(s210s, roomWidth, roomLength) : { best: 0, limit: 0 };
    const {
      cameraBomLines,
      needsA3006,
      needsCameraPoEExpansion,
      needsFeedbackSuppressor,
      needsFeedbackMicCountReview,
      s210CoverageUnmet,
      s210OverCapacity,
      needsPs610AmpReview
    } = getBomDecisions({
      showTeacherCam,
      showStudentCam,
      teacherCameraModel,
      studentCameraModel,
      activeStudentQty,
      teacherRole: longDistanceCopy.teacher,
      studentRole: longDistanceCopy.student,
      roomArea,
      showS210,
      s210s,
      showSpeakers,
      speakers,
      roomLength,
      coverage
    });
    const audioPlan = evaluateAudioPlan({
      width: roomWidth,
      depth: roomLength,
      s210s,
      s210Count: showS210 ? s210s.length : 0,
      speakerCount: showSpeakers ? speakers.length : 0,
      speakers,
      height: roomHeight,
      qnexModel,
      furnitureStyle,
      audioConfig,
      minimum
    });
    const cameraPoEExpansionLabel = t.cameraPoEExpansion;
    const resizeStudentCameraLayout = (currentCameras, quantity) => {
      const safeQuantity = clamp2(quantity, 1, 3);
      if (currentCameras.length === safeQuantity) return currentCameras;
      const layoutWidth = roomIsValid ? roomWidth : Math.max(1, prevWidthRef.current || 1);
      const existingById = new Map(currentCameras.map((camera) => [camera.id, camera]));
      return Array.from({ length: safeQuantity }, (_, index) => {
        const existing = existingById.get(index);
        return {
          id: index,
          x: layoutWidth * (index + 1) / (safeQuantity + 1),
          y: existing?.y ?? 1
        };
      });
    };
    useEffect(() => {
      setStudentCams((current) => resizeStudentCameraLayout(current, activeStudentQty));
    }, [activeStudentQty, preset]);
    const handleCameraPackageChange = (nextPackage) => {
      setCameraPackage(nextPackage);
      setStudentCams((current) => resizeStudentCameraLayout(current, 1));
      setShowWideFovCones(false);
      setIsLongDistancePanelOpen(false);
    };
    const handleRecalculate = () => {
      if (!roomIsValid) return;
      setManualSpeakers(null);
      setStudentEdits(null);
      const request = !wireless && s210Draft !== null ? { mode: "fixed", count: s210Draft } : s210Request;
      setS210Request(request);
      if (!wireless) setS210Draft(null);
      const next = recalculateLayout({
        width: roomWidth,
        depth: roomLength,
        teacher: teacherCam,
        students: studentCams,
        teacherModel: activeCameraPlan.teacher,
        studentModel: activeCameraPlan.student,
        s210s: [],
        displaySize,
        s210Count: request.mode === "fixed" ? request.count : null
      });
      setTeacherCam(next.teacherCam);
      setStudentCams(next.studentCams);
      setS210s(next.s210s);
      setSpeakers(next.speakers);
      setDisplays(next.displays);
      setLargeScreen(next.largeScreen);
    };
    const handleReset = () => {
      if (!roomIsValid) return;
      setS210Draft(null);
      setManualSpeakers(null);
      setLayers({});
      setInstallation({});
      setStudentEdits(null);
      setAudioConfig((c) => ({ ...c, studentCount: null }));
      const students = Array.from({ length: activeStudentQty }, (_, id) => ({ id, x: roomWidth * (id + 1) / (activeStudentQty + 1), y: 0 }));
      const next = recalculateLayout({
        width: roomWidth,
        depth: roomLength,
        teacher: { x: roomWidth / 2, y: Math.min(roomLength, 10) },
        students,
        teacherModel: activeCameraPlan.teacher,
        studentModel: activeCameraPlan.student,
        displaySize
      });
      setTeacherCam(next.teacherCam);
      setStudentCams(next.studentCams);
      setS210s(next.s210s);
      setSpeakers(next.speakers);
      setDisplays(next.displays);
      setLargeScreen(next.largeScreen);
      setHub({ x: Math.min(1.5, roomWidth / 2), y: Math.min(1, roomLength / 2) });
      setS210Request({ mode: "auto" });
      setIsDragging(null);
      setThreeDError("");
      setIsLongDistancePanelOpen(false);
      setShowWideFovCones(false);
      setIsRotated(false);
      prevWidthRef.current = roomWidth;
      prevLengthRef.current = roomLength;
      previousCameraModels.current = { teacher: activeCameraPlan.teacher, student: activeCameraPlan.student };
      setResetKey((key2) => key2 + 1);
    };
    const handleAdoptSuggested = () => {
      if (!roomIsValid || !audioPlan.reviewSuggested || audioPlan.suggestedCount <= s210s.length) return;
      const count = audioPlan.suggestedCount;
      setS210Draft(null);
      const next = recalculateLayout({
        width: roomWidth,
        depth: roomLength,
        teacher: teacherCam,
        students: studentCams,
        teacherModel: activeCameraPlan.teacher,
        studentModel: activeCameraPlan.student,
        displaySize,
        s210Count: count
      });
      setS210Request({ mode: "fixed", count });
      setS210s(next.s210s);
      setIsDragging(null);
    };
    useEffect(() => {
      const oldW = prevWidthRef.current;
      const oldL = prevLengthRef.current;
      if (oldW !== roomWidth || oldL !== roomLength) {
        if (preset === "custom" && roomIsValid) {
          const insideRoom2 = (point) => ({
            ...point,
            x: Math.min(point.x, roomWidth),
            y: Math.min(point.y, roomLength)
          });
          setTeacherCam(insideRoom2);
          setStudentCams((cameras) => cameras.map(insideRoom2));
          setHub(insideRoom2);
          if (oldW > 0 && roomWidth > 0 && oldW !== roomWidth) {
            const scaleX = (x) => {
              const val = x / oldW * roomWidth;
              return Math.max(0.1, Math.min(roomWidth - 0.1, isNaN(val) ? x : val));
            };
            setS210s((mics) => mics.map((m) => ({ ...m, x: scaleX(m.x) })));
            setSpeakers((spks) => spks.map((s) => ({ ...s, x: scaleX(s.x) })));
            setLargeScreen((screen2) => ({ ...screen2, x: scaleX(screen2.x) }));
          }
          if (oldL > 0 && roomLength > 0 && oldL !== roomLength) {
            const scaleY = (y) => {
              const val = y / oldL * roomLength;
              return Math.max(0.1, Math.min(roomLength - 0.1, isNaN(val) ? y : val));
            };
            setS210s((mics) => mics.map((m) => ({ ...m, y: scaleY(m.y) })));
            setSpeakers((spks) => spks.map((s) => ({ ...s, y: scaleY(s.y) })));
            setLargeScreen((screen2) => ({ ...screen2, y: clamp2(screen2.y, 0.2, Math.max(0.2, roomLength - 0.2)) }));
          }
        }
        if (roomWidth > 0) prevWidthRef.current = roomWidth;
        if (roomLength > 0) prevLengthRef.current = roomLength;
      }
    }, [roomWidth, roomLength, preset]);
    const linkedDisplayKey = useRef(null);
    useEffect(() => {
      if (linkedDisplayKey.current) {
        if (linkedDisplayKey.current === JSON.stringify([roomWidth, roomLength, displaySize])) linkedDisplayKey.current = null;
        return;
      }
      setDisplays(roomIsValid ? buildAuxDisplays(roomWidth, roomLength, displaySize) : []);
    }, [displaySize, roomLength, roomWidth, roomIsValid]);
    const [isDragging, setIsDragging] = useState(null);
    const svgRef = useRef(null);
    const tx = (x) => x * scale + padding;
    const ty = (y) => y * scale + padding;
    const revX = (px) => (px - padding) / scale;
    const revY = (py) => (py - padding) / scale;
    const tDist = teacherCam.y;
    const tWidth = 2 * tDist * Math.tan(teacherHfov / 2 * (Math.PI / 180));
    const tWideWidth = 2 * tDist * Math.tan(teacherWideHfov / 2 * (Math.PI / 180));
    const teacherDistanceWarning = teacherMaxDistance !== null && tDist > teacherMaxDistance;
    const teacherBelowTypicalRange = teacherMinDistance > 0 && tDist < teacherMinDistance;
    const teacherStageCoverageWarning = roomIsValid && teacherCameraModel.label === "CV870 Pro" && !coversWholeStage(teacherCam, teacherHfov, roomWidth, roomLength, stageWidth);
    const studentCameraMetrics = studentCams.map((camera) => {
      const distance2 = roomLength - camera.y;
      return {
        ...camera,
        distance: distance2,
        width: 2 * distance2 * Math.tan(studentHfov / 2 * (Math.PI / 180)),
        wideWidth: 2 * distance2 * Math.tan(studentWideHfov / 2 * (Math.PI / 180)),
        overDistance: studentMaxDistance !== null && distance2 > studentMaxDistance,
        belowTypicalRange: studentMinDistance > 0 && distance2 < studentMinDistance
      };
    });
    const studentDistanceWarning = studentCameraMetrics.some((camera) => camera.overDistance);
    const studentBelowTypicalRange = studentCameraMetrics.some((camera) => camera.belowTypicalRange);
    const studentDistances = studentCameraMetrics.map((camera) => camera.distance);
    const studentWidths = studentCameraMetrics.map((camera) => camera.width);
    const formatMetricRange = (values) => {
      if (!values.length) return "0.0";
      const min = Math.min(...values);
      const max = Math.max(...values);
      return Math.abs(max - min) < 0.05 ? min.toFixed(1) : `${min.toFixed(1)}\u2013${max.toFixed(1)}`;
    };
    const formatDistanceLimitWarning = (distance2) => t.distanceLimitWarn.replace("{distance}", Number(distance2).toFixed(0));
    const handlePresetChange = (p) => {
      const layout = getPresetLayout(p);
      if (!layout) {
        setPreset(p);
        return;
      }
      const nextHeight = p === caseId ? caseSize[2] : isProjectionCase ? defaultRoomHeight : roomHeight;
      if (!admitRoom(lcsRoom(layout.width, layout.length, nextHeight, layout.hub))) return;
      setRoomHeight(nextHeight);
      setPreset(p);
      setS210Draft(null);
      setManualSpeakers(null);
      setNamedHall(p === "lecture");
      setAudioConfig((current) => ({ ...current, pickupMode: void 0, d90: void 0, studentPickup: false, studentCount: null }));
      setStudentEdits(null);
      if (p === caseId) {
        setDisplayPlan(null);
        setQnexModel("NDP200");
      }
      setS210Request({ mode: "auto" });
      setRoomWidth(layout.width);
      setRoomLength(layout.length);
      prevWidthRef.current = layout.width;
      prevLengthRef.current = layout.length;
      const nextCameraPlan = isLongRoomEnabled(layout.length, true, cameraPackage) ? longDistanceCameras : { teacher: cameraPackage, student: cameraPackage };
      const next = recalculateLayout({
        width: layout.width,
        depth: layout.length,
        teacher: layout.teacherCam,
        students: layout.studentCams,
        teacherModel: nextCameraPlan.teacher,
        studentModel: nextCameraPlan.student,
        s210s: layout.s210s,
        displaySize: layout.displaySize
      });
      setTeacherCam(next.teacherCam);
      setStudentCams(p === "hall26x15" ? next.studentCams.map((m) => ({ ...m, x: caseStudentCameraX(layout.width) })) : next.studentCams);
      setS210s(next.s210s);
      setSpeakers(next.speakers);
      setDisplays(next.displays);
      setLargeScreen(next.largeScreen);
      setHub(layout.hub);
      setDisplaySize(layout.displaySize);
    };
    const handleAddS210 = () => {
      if (stageOnly) return;
      if (s210s.length >= S210_MAX_COUNT) return;
      if (studentPickup) return changeStudentPickup(true, s210s.length - 1);
      setS210Draft(null);
      setS210Request({ mode: "fixed", count: s210s.length + 1 });
      const maxId = s210s.length > 0 ? Math.max(...s210s.map((m) => m.id)) : -1;
      const nextId = maxId + 1;
      setS210s([
        ...s210s,
        {
          id: nextId,
          x: roomWidth / 2,
          y: roomLength * 0.4,
          label: `S${nextId + 1}`,
          facing: "up"
          // default all new mics to point UP
        }
      ]);
    };
    const handleDeleteS210 = (id) => {
      if (wireless) {
        if (id < 2 || !studentPickup) return;
        const mics = s210s.filter((mic2) => mic2.id !== id);
        const remaining = mics.length - 2;
        changeStudentPickup(remaining > 0, remaining);
        if (remaining) setStudentEdits({ room: studentRoom, studentPickup: true, count: remaining, mics });
        return;
      }
      setS210Draft(null);
      setS210Request({ mode: "fixed", count: s210s.filter((m) => m.id !== id).length });
      setS210s(s210s.filter((mic2) => mic2.id !== id));
    };
    const handleToggleS210Facing = (id) => {
      if (wireless && id < 2) return;
      const newS210s = s210s.map((mic2) => {
        if (mic2.id === id) {
          return {
            ...mic2,
            facing: mic2.facing === "down" ? "up" : "down"
          };
        }
        return mic2;
      });
      setActiveMics(newS210s);
    };
    const getRulerTicks = () => {
      if (roomLength <= 0) return [];
      const ticks = [];
      for (let i = 0; i < roomLength; i += 5) {
        ticks.push(i);
      }
      const lastTick = Math.floor(roomLength);
      if (!ticks.includes(lastTick)) {
        ticks.push(lastTick);
      }
      return ticks;
    };
    const getWidthTicks = () => {
      if (roomWidth <= 0) return [];
      const ticks = [];
      for (let i = 0; i < roomWidth; i += 5) {
        ticks.push(i);
      }
      const lastTick = Math.floor(roomWidth);
      if (!ticks.includes(lastTick)) {
        ticks.push(lastTick);
      }
      return ticks;
    };
    const handleExportPNG = () => exportSvgPng({ svgRef, isRotated, vbW, vbH, projectTitle });
    const threeDCopy = snapshotMessages[lang] || snapshotMessages.en;
    const currentSnapshot = () => ({
      ...createPlanSnapshot({
        projectTitle,
        lang,
        roomWidth,
        roomLength,
        roomHeight,
        activeCameraPlan,
        activeStudentQty,
        teacherCam,
        studentCams,
        s210s,
        speakers,
        displays,
        largeScreen,
        hub,
        hubName,
        displayName,
        displaySize,
        showTeacherCam,
        showStudentCam,
        showS210,
        showSpeakers,
        showDisplays,
        showLargeScreen,
        namedHall,
        preset,
        qnexModel,
        standId,
        furnitureStyle,
        audioConfig,
        s210Request: wireless ? { mode: "auto" } : s210Request,
        displayPlan
      }),
      installation,
      ...qnexModel === "NDP200" && installation.podium && { podium: installation.podium }
    });
    useLinkedPlan({ lang, dragging: isDragging, read: () => ({ ...currentSnapshot(), preset, projectId }), apply: (data) => {
      const { room: r, layout: l, visibility: v, cameraPlan: camera } = data;
      const model = data.qnexModel || "NDP600", config = audioProfile(r, data.audioConfig, model);
      const style = data.furnitureStyle || FurnitureCatalog.standard.id;
      const restoredRoom = { ...r, furnitureStyle: style };
      const name = data.preset || "custom";
      prevWidthRef.current = r.width;
      prevLengthRef.current = r.depth;
      if (roomWidth !== r.width || roomLength !== r.depth || displaySize !== data.displaySize)
        linkedDisplayKey.current = JSON.stringify([r.width, r.depth, data.displaySize]);
      previousCameraModels.current = camera;
      setRoomWidth(r.width);
      setRoomLength(r.depth);
      setRoomHeight(r.height);
      setFurnitureStyle(style);
      setNamedHall(Boolean(data.namedHall));
      setPreset(name);
      if (data.projectId) setProjectId(data.projectId);
      setInstallation(data.installation || {});
      setProjectTitle(data.projectTitle);
      setQnexModel(model);
      setStandId(data.standId);
      setHub(l.hub);
      setHubName(data.hubName);
      setDisplayName(data.displayName);
      setDisplaySize(data.displaySize);
      setDisplays(l.displays);
      setLargeScreen(l.largeScreen);
      setDisplayPlan(data.displayPlan || null);
      setCameraPackage(camera.teacher === "CV210" ? "CV210" : "CV870");
      setLongDistanceCameras(camera);
      setTeacherCam(l.teacherCam);
      setStudentCams(l.studentCams);
      setAudioConfig({ ...emptyAudioConfig(), ...config });
      setS210Request(data.s210Request || { mode: "auto" });
      const wireless2 = config.pickupMode === "wireless";
      if (!wireless2) setS210s(l.s210s);
      setStudentEdits(wireless2 ? { room: restoredRoom, studentPickup: config.studentPickup, count: config.studentCount, mics: l.s210s } : null);
      const fixed = config.speakerModel === EBS630 || name === "hall26x15";
      if (!fixed) setSpeakers(l.speakers);
      setManualSpeakers(fixed ? { room: restoredRoom, model: config.speakerModel, preset: name, points: l.speakers } : null);
      setShowTeacherCam(v.teacher);
      setShowStudentCam(v.student);
      setShowSpeakers(v.speaker);
      setShowS210(v.s210);
      setShowDisplays(v.display);
      setShowLargeScreen(v.ifp);
      setIsDragging(null);
      setThreeDError("");
    } });
    const handleOpen3D = () => {
      if (screenError) {
        setThreeDError(screenError);
        return;
      }
      try {
        const url = new URL("../../demos/lcs/index.html", window.location.href);
        url.hash = sharePlanSnapshot(currentSnapshot());
        setThreeDError("");
        window.open(url.href, "_blank", "noopener");
      } catch (error) {
        setThreeDError(threeDCopy[error.message] || threeDCopy.snapshotInvalid);
      }
    };
    useEffect(() => {
      const url = new URL(location.href);
      if (url.searchParams.get("example") !== "standard10x8") return;
      try {
        url.searchParams.delete("example");
        url.searchParams.set("mode", "topology");
        const snapshot = { ...currentSnapshot(), projectTitle: lang === "zh" ? "LCS \xB7 10\xD78 \u6559\u5BA4" : "LCS \xB7 10\xD78 classroom" };
        url.hash = shareProject(createLcsProject(snapshot, projectId));
        location.replace(url.href);
      } catch (e) {
        setThreeDError(threeDCopy[e.message] || e.message);
      }
    }, []);
    function openEngineering(mode = "engineering") {
      try {
        const url = new URL(location.href);
        url.searchParams.set("mode", mode);
        url.searchParams.set("lang", lang);
        url.hash = shareProject(createLcsProject(currentSnapshot(), projectId));
        window.open(url.href, "_blank", "noopener");
        setThreeDError("");
      } catch (error) {
        setThreeDError(threeDCopy[error.message] || error.message);
      }
    }
    function saveProject() {
      try {
        const json = serializeProject(createLcsProject(currentSnapshot(), projectId));
        const url = URL.createObjectURL(new Blob([json], { type: "application/json" }));
        const link = document.createElement("a");
        link.href = url;
        link.download = (projectTitle || "LCS") + ".json";
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1e3);
        setThreeDError("");
      } catch (error) {
        setThreeDError(threeDCopy[error.message] || error.message);
      }
    }
    async function openProject(file) {
      if (!file) return;
      try {
        if (file.size > 15e5) throw new Error(lang === "zh" ? "\u5DE5\u7A0B\u6587\u4EF6\u8FC7\u5927" : "Project file is too large");
        const project = readLcsProjectFile(await file.text(), projectId);
        const url = new URL("../../demos/lcs/index.html", location.href);
        url.hash = shareProject(project, { forScene: true });
        location.assign(url.href);
      } catch (error) {
        setThreeDError(threeDCopy[error.message] || error.message);
      }
    }
    const handleMouseMove = createDragHandler({
      isDragging,
      svgRef,
      roomWidth,
      roomLength,
      revX,
      revY,
      setTeacherCam,
      setStudentCams,
      s210s,
      setS210s: setActiveMics,
      setHub: moveHub,
      moveDisplay,
      setLargeScreen,
      speakers,
      setSpeakers: moveSpeakers,
      displays,
      setDisplays
    });
    const getCardioidPath2 = (cx, cy, maxR, facing) => getCardioidPath(cx, cy, maxR, tx, ty, facing);
    const handleMouseUp = () => setIsDragging(null);
    useEffect(() => {
      window.addEventListener("mouseup", handleMouseUp);
      return () => window.removeEventListener("mouseup", handleMouseUp);
    }, []);
    const view = {
      displayPlan,
      stageWidth,
      screenContext,
      screenError,
      applyDisplayPlan,
      saveProject,
      openProject,
      openEngineering,
      layers,
      setLayers,
      installation,
      audioPlan,
      audioConfig,
      setAudioConfig,
      stageOnly,
      studentPickup,
      changeStudentPickup,
      s210Request,
      handleReset,
      handleAdoptSuggested,
      resetKey,
      activeCameraPlan,
      qnexModel,
      setQnexModel,
      standId,
      setStandId,
      furnitureStyle,
      setFurnitureStyle: (value) => {
        setFurnitureStyle(value);
        setManualSpeakers(null);
        setStudentEdits(null);
      },
      activeStudentQty,
      studentCams,
      cameraBomLines,
      cameraModels,
      cameraPackage,
      cameraPoEExpansionLabel,
      coverage,
      displayName,
      displaySize,
      displays,
      formatDistanceLimitWarning,
      formatMetricRange,
      getCameraSpecText,
      getCardioidPath: getCardioidPath2,
      getPvcFrameRangeText,
      getRulerTicks,
      getWidthTicks,
      handleAddS210,
      handleCameraPackageChange,
      handleDeleteS210,
      handleExportPNG,
      handleOpen3D,
      handlePresetChange,
      handleRecalculate,
      s210Draft,
      setS210Draft,
      handleToggleS210Facing,
      hub,
      hubName,
      isLongDistancePanelOpen,
      isRotated,
      lang,
      largeScreen,
      longDistanceCameras,
      longDistanceCopy,
      longRoomEnabled,
      longRoomRecommendation,
      maxDistance,
      needsA3006,
      needsCameraPoEExpansion,
      needsFeedbackMicCountReview,
      needsFeedbackSuppressor,
      needsPs610AmpReview,
      padding,
      preset,
      namedHall,
      scheduler: RoomScheduler.forRoom(roomWidth, roomLength, namedHall),
      projectTitle,
      roomHeight,
      roomIsValid,
      roomLength,
      roomWidth,
      s210BestRange,
      s210CoverageUnmet,
      s210LimitRange,
      s210OverCapacity,
      s210s,
      scale,
      setDisplayName,
      setDisplaySize,
      setHubName,
      setIsDragging,
      setIsLongDistancePanelOpen,
      setIsRotated,
      setLang,
      setLongDistanceCameras,
      setPreset,
      setProjectTitle,
      changeRoomDimension,
      setShowDisplays,
      setShowLargeScreen,
      setShowS210,
      setShowSpeakers,
      setShowStudentCam,
      setShowTeacherCam,
      setShowWideFovCones,
      setThemeKey,
      showDisplays,
      showLargeScreen,
      showS210,
      showSpeakers,
      showStudentCam,
      showTeacherCam,
      showWideFovCones,
      speakers,
      studentBelowTypicalRange,
      studentCameraMetrics,
      studentCameraModel,
      studentDistanceWarning,
      studentDistances,
      studentHfov,
      studentMaxDistance,
      studentWidths,
      svgRef,
      t,
      tDist,
      tWideWidth,
      tWidth,
      teacherBelowTypicalRange,
      teacherCam,
      teacherCameraModel,
      teacherDistanceWarning,
      teacherHfov,
      teacherMaxDistance,
      teacherStageCoverageWarning,
      th,
      themeKey,
      threeDCopy,
      threeDError,
      tx,
      ty,
      vbH,
      vbW
    };
    view.setSpeakerModel = (model) => {
      setManualSpeakers(null);
      setAudioConfig((c) => ({ ...c, speakerModel: model }));
    };
    view.quote = quotationForPlan(view);
    window.currentLcsQuote = view.quote;
    return /* @__PURE__ */ React.createElement(AppContext.Provider, { value: view }, /* @__PURE__ */ React.createElement("div", { "data-theme": themeKey, className: `lcs-app flex flex-col h-screen overflow-hidden select-none ${th.appBg} ${th.text}`, onMouseMove: handleMouseMove }, /* @__PURE__ */ React.createElement(Controls, { heading: projectTitle === defaultProjectTitle ? "LCS 2D" : projectTitle }, /* @__PURE__ */ React.createElement(LongDistancePanel, null), /* @__PURE__ */ React.createElement(RoomCanvas, { key: `canvas-${resetKey}` })), /* @__PURE__ */ React.createElement("footer", { className: "mt-2 text-center flex-shrink-0 pointer-events-none" }, /* @__PURE__ */ React.createElement("p", { className: `${th.subText} text-[10px] italic opacity-80 px-4` }, t.disclaimer))));
  };

  // ../shared/planning/catalog/wiring/standard.js
  (function() {
    const cables = {
      lan: { name: "LAN / Ethernet / PoE+", label: "LAN / Ethernet", color: "#0074D9", media: ["ethernet", "lan", "poe", "poe+", "poe++"] },
      hdmi: { name: "HDMI\uFF08\u89C6\u9891\uFF09", label: "HDMI", color: "#FF4136", media: ["hdmi"] },
      usb: { name: "USB", label: "USB", color: "#FFDC00", outline: true, media: ["usb", "usb-a", "usb-b", "usb-c"] },
      rs232: { name: "RS232 / RS485", label: "RS232 / RS485", color: "#B10DC9", media: ["rs232", "rs485", "rs-232", "rs-485"] },
      audio: { name: "Audio", label: "Audio", color: "#2ECC40", media: ["audio", "speaker"] },
      ir: { name: "IR \u63A7\u5236\u7EBF\uFF08\u53D1\u5C04\u5668\uFF09", label: "IR emitter", color: "#AAAAAA", media: ["ir", "ir-emitter"] },
      relay: { name: "Relay \u63A7\u5236\u7EBF", label: "Relay", color: "#FF851B", media: ["relay"] },
      power: { name: "\u7535\u6E90", label: "AC / DC Power", color: "#111111", media: ["power", "ac", "dc"] }
    };
    const wireless = { label: "Wireless", color: "#111111", dash: "6 4" };
    const byMedium = /* @__PURE__ */ new Map();
    for (const [id, style] of Object.entries(cables)) {
      style.id = id;
      for (const medium of [...style.media, style.label, style.name]) byMedium.set(medium.toLowerCase(), style);
    }
    function cableStyle2(medium) {
      const key2 = medium.trim().toLowerCase();
      return byMedium.get(key2) || { id: "custom:" + key2, label: medium, color: "#596776", custom: true };
    }
    globalThis.QnexWiring = { cables, wireless, cableStyle: cableStyle2 };
  })();

  // src/components/StandardWiring.jsx
  function StandardWiring({ project, t, showPorts }) {
    const devices = new Map(project.devices.map((d) => [d.instanceId, d]));
    const links = project.physicalConnections;
    const wired = new Set(links.flatMap((c) => [c.from.instanceId, c.to.instanceId]));
    const active = project.devices.filter((d) => project.source.snapshot.visibility[d.role] !== false);
    const pending = active.filter((d) => !wired.has(d.instanceId));
    const groups = /* @__PURE__ */ new Map();
    for (const c of links) {
      const group = {
        ethernet: t("\u6444\u50CF\u673A\u8054\u7F51", "Camera network"),
        usb: t("USB \u4F1A\u8BAE", "USB conferencing"),
        hdmi: t("\u663E\u793A\u4E0E\u5F55\u5236", "Display and recording"),
        rs232: t("\u5C4F\u5E55\u63A7\u5236", "Display control"),
        audio: t("\u62FE\u97F3\u4E0E\u97F3\u9891\u5904\u7406", "Microphones and audio processing"),
        speaker: t("\u626C\u58F0\u5668", "Loudspeakers")
      }[c.medium] || c.medium;
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(c);
    }
    function endName(end2) {
      const d = devices.get(end2.instanceId), id = audioText(d.legacyId || d.instanceId);
      if (d.role === "teacher") return getDeviceModel(d.modelId).label + " \xB7 " + t("\u6559\u5E08\u673A", "Teacher");
      if (d.role === "student") return getDeviceModel(d.modelId).label + " \xB7 " + t("\u5B66\u751F\u673A ", "Student ") + id.split("-").pop();
      if (d.role === "ifp") return t("\u524D\u65B9\u4E92\u52A8\u5C4F", "Front IFP") + " \xB7 " + id;
      if (d.role === "speaker" || d.role === "s210" || d.role === "display") return id;
      return d.modelId === "site.switch" ? id : audioText(getDeviceModel(d.modelId).label);
    }
    function end(point) {
      return /* @__PURE__ */ React.createElement("span", { className: "wire-end" }, /* @__PURE__ */ React.createElement("b", null, endName(point)), /* @__PURE__ */ React.createElement("small", null, point.portKey || "\u2014"));
    }
    return /* @__PURE__ */ React.createElement("section", { className: "wiring-overview" }, /* @__PURE__ */ React.createElement("div", { className: "eng-section-title" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", null, t("10 \xD7 8 m \u6559\u5BA4\u63A5\u7EBF\u603B\u89C8", "10 \xD7 8 m classroom wiring")), /* @__PURE__ */ React.createElement("p", null, links.length, t(" \u6839\u7269\u7406\u7EBF\u7F06", " physical cables"), " \xB7 ", t("\u5DF2\u63A5\u8BBE\u5907 ", "Connected devices "), active.filter((d) => wired.has(d.instanceId)).length, " / ", active.length)), /* @__PURE__ */ React.createElement("button", { id: "show-port-diagram", onClick: showPorts }, t("\u67E5\u770B\u6216\u8C03\u6574\u7AEF\u53E3\u56FE", "View or edit port diagram"))), /* @__PURE__ */ React.createElement("div", { className: "wire-groups" }, Array.from(groups, ([group, rows]) => /* @__PURE__ */ React.createElement("section", { key: group }, /* @__PURE__ */ React.createElement("h3", null, group), rows.map((c) => /* @__PURE__ */ React.createElement("div", { className: "wire-row", key: c.connectionId, "data-wire": c.connectionId }, end(c.from), /* @__PURE__ */ React.createElement("span", { className: "wire-line", "aria-label": c.medium, style: { borderColor: QnexWiring.cableStyle(c.medium).color } }), end(c.to)))))), pending.length > 0 && /* @__PURE__ */ React.createElement("p", null, t("\u5F85\u63A5\u8BBE\u5907\uFF1A", "Awaiting connection: "), pending.map((d) => audioText(d.legacyId || d.instanceId)).join(" \xB7 ")));
  }

  // ../shared/planning/engineering.js
  var noReserve = { percent: 0, fixedM: 0, order: "percent-first" };
  var toleranceM = 1e-6;
  var axes = ["x", "y", "z"];
  var distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
  var insideRoom = (p, size) => p && [size.width, size.height, size.depth].every((limit, i) => Number.isFinite(p[axes[i]]) && p[axes[i]] >= -toleranceM && p[axes[i]] <= limit + toleranceM);
  function portPosition(project, end) {
    const device = project.devices.find((item) => item.instanceId === end.instanceId);
    if (!device?.positionM || !end.portKey) return null;
    const offset = instancePorts(device).find((p) => p.portKey === end.portKey)?.offsetM;
    if (!offset) return null;
    const { x, y, z } = offset;
    const q = device.rotation || { x: 0, y: 0, z: 0, w: 1 };
    const tx = 2 * (q.y * z - q.z * y), ty = 2 * (q.z * x - q.x * z), tz = 2 * (q.x * y - q.y * x);
    return {
      x: device.positionM.x + x + q.w * tx + q.y * tz - q.z * ty,
      y: device.positionM.y + y + q.w * ty + q.z * tx - q.x * tz,
      z: device.positionM.z + z + q.w * tz + q.x * ty - q.y * tx
    };
  }
  function routeReport(project, route) {
    const connection = project.physicalConnections.find((c) => c.connectionId === route.connectionId);
    const size = project.rooms.find((r) => r.roomId === route.roomId).interiorSizeM;
    const endpoints = [connection.from, connection.to].map((end) => portPosition(project, end));
    const segments = route.nodesM.slice(1).map((p, i) => distance(route.nodesM[i], p));
    const length = segments.reduce((sum, segment) => sum + segment, 0);
    const issues = [];
    if (endpoints.some((p) => !p)) issues.push("port");
    if ([connection.from, connection.to].some((end) => project.devices.find((d) => d.instanceId === end.instanceId)?.roomId !== route.roomId)) issues.push("room");
    if (route.nodesM.length < 2) issues.push("empty");
    else {
      if (length <= toleranceM) issues.push("zero");
      if (endpoints.some((p, i) => p && distance(p, route.nodesM[i ? route.nodesM.length - 1 : 0]) > toleranceM)) issues.push("endpoint");
    }
    if ([...route.nodesM, ...endpoints.filter(Boolean)].some((p) => !insideRoom(p, size))) issues.push("bounds");
    if (project.cableRoutes.some((r) => r.routeId !== route.routeId && r.connectionId === route.connectionId)) issues.push("duplicate");
    const policy = route.reserve || noReserve;
    const factor = 1 + policy.percent / 100;
    const estimate = policy.order === "fixed-first" ? (length + policy.fixedM) * factor : length * factor + policy.fixedM;
    if (![length, estimate].every(Number.isFinite)) issues.push("overflow");
    const confirmed = route.status === "planned" && issues.length === 0;
    return {
      endpoints,
      issues,
      segments,
      repeated: segments.some((d) => d === 0),
      confirmed,
      directM: endpoints.every(Boolean) ? distance(...endpoints) : null,
      lengthM: issues.length ? null : length,
      estimatedM: issues.length ? null : estimate
    };
  }
  function editEngineering(project, edit) {
    const next = JSON.parse(JSON.stringify(project));
    if (next.schemaVersion === "1.0.0") next.schemaVersion = "1.1.0";
    edit(next);
    validateProject(next);
    for (const route of next.cableRoutes) {
      if (route.status === "planned" && routeReport(next, route).issues.length) route.status = "needs-review";
    }
    return next;
  }
  function clearSurveyPort(project, instanceId, portKey) {
    const device = project.devices.find((d) => d.instanceId === instanceId);
    device.sitePorts = (device.sitePorts || []).filter((p) => p.portKey !== portKey);
    if (getDeviceModel(device.modelId).portDefs.some((p) => p.portKey === portKey)) return;
    for (const record of [...project.physicalConnections, ...project.signalFlows]) {
      for (const end of [record.from, record.to]) {
        if (end.instanceId === instanceId && end.portKey === portKey) end.portKey = null;
      }
    }
  }
  function alignRoute(project, route) {
    const [from, to] = routeReport(project, route).endpoints;
    if (!from || !to) throw new Error("port");
    route.nodesM = [from, ...route.nodesM.slice(1, -1), to];
    route.status = "needs-review";
  }
  function confirmRoute(project, route) {
    const { issues } = routeReport(project, route);
    if (issues.length) throw new Error(issues[0]);
    route.status = "planned";
  }

  // ../shared/planning/engineering-bom.js
  var keyOf = (...parts) => JSON.stringify(parts);
  var millimetres = (n) => Number(n.toFixed(3));
  function displayModel(device, project) {
    const label = getDeviceModel(device.modelId).label;
    if (!["lcs.ifp", "lcs.display"].includes(device.modelId)) return label;
    if (device.panel) {
      const p = device.panel;
      const spec = project.source.snapshot.displayPlan?.screens.find((s) => s.id === device.legacyId);
      const size2 = { widthMm: Math.round(p.widthM * 1e3), heightMm: Math.round(p.heightM * 1e3), depthMm: Math.round(p.depthM * 1e3) };
      if (spec && Object.keys(size2).every((k) => size2[k] === spec[k]) && p.diagonalInches === spec.size)
        return globalThis.DisplayFit.quotationName(spec);
      const asset = globalThis.DisplayAssets.models[p.assetId];
      if (asset && globalThis.DisplayFit.matchesStamp(size2, p.assetStamp)) {
        if (asset.name) return asset.name;
        if (p.diagonalInches && ["interactive", "television"].includes(asset.style)) {
          const zone = asset.style === "interactive" ? "front" : "right";
          if (globalThis.DisplayFit.catalog(zone)[p.diagonalInches]) {
            const screen2 = globalThis.DisplayFit.standard(zone, p.diagonalInches, device.instanceId, 0, 0);
            return globalThis.DisplayFit.quotationName(screen2);
          }
        }
      }
      return label + " \xB7 " + [p.widthM, p.heightM, p.depthM].map((n) => Math.round(n * 1e3)).join(" \xD7 ") + " mm";
    }
    if (device.modelId === "lcs.ifp") return "QA1400 Pro 86-inch";
    const size = project.source.snapshot.displaySize;
    return size ? "Auxiliary Display / TV " + size + "-inch" : label;
  }
  function cableMeasurement(project, connection, routes, t) {
    const route = routes[0];
    const report = route && routeReport(project, route);
    const data = {
      path: null,
      reserve: null,
      estimate: null,
      quantity: null,
      status: t("\u8DEF\u5F84\u672A\u89C4\u5212", "Unplanned path")
    };
    if (routes.length > 1) return { ...data, status: t("\u591A\u6761\u8DEF\u5F84\u5F85\u590D\u6838", "Conflicting routes") };
    if (!route || route.status === "unplanned") return data;
    if (!report.confirmed) return { ...data, status: report.issues.length ? t("\u8DEF\u5F84\u65E0\u6548\uFF0C\u5F85\u590D\u6838", "Invalid path, review required") : t("\u8DEF\u5F84\u5F85\u590D\u6838", "Path needs review") };
    const length = report.estimatedM, policy = connection.purchase;
    Object.assign(data, { path: report.lengthM, reserve: length - report.lengthM, estimate: length });
    if (!policy) return { ...data, status: t("\u91C7\u8D2D\u65B9\u5F0F\u5F85\u5B9A", "Purchase method pending") };
    if (policy.kind === "fixed") {
      if (policy.lengthM + 1e-9 < length) return { ...data, status: t("\u6210\u54C1\u7EBF\u8FC7\u77ED", "Fixed cable too short") };
      return { ...data, quantity: 1, status: t("\u5DF2\u786E\u8BA4", "Confirmed") };
    }
    const ratio = length / policy.stepM;
    const quantity = policy.stepM ? Math.max(1, Math.ceil(ratio - Number.EPSILON * Math.max(1, ratio))) * policy.stepM : length;
    if (!Number.isFinite(quantity)) return { ...data, status: t("\u91C7\u8D2D\u91CF\u5F85\u590D\u6838", "Review procurement quantity") };
    return { ...data, quantity, status: t("\u5DF2\u786E\u8BA4", "Confirmed") };
  }
  function takeoff(project, roomId2, zh) {
    const t = (cn, en) => zh ? cn : en;
    const includes = (id) => !roomId2 || id === roomId2;
    const lines = /* @__PURE__ */ new Map(), devices = [], cables = [], materials = [], byMedium = /* @__PURE__ */ new Map();
    function add(key2, model, quantity, unit, description, imageKey) {
      const group = keyOf(key2, quantity === null);
      if (lines.has(group)) {
        const row = lines.get(group);
        if (quantity !== null) row.quantity += quantity;
      } else {
        lines.set(group, { key: key2, model, quantity, unit, description, imageKey });
      }
    }
    const deviceById = new Map(project.devices.map((d) => [d.instanceId, d]));
    for (const d of project.devices.filter((d2) => includes(d2.roomId))) {
      const model = displayModel(d, project);
      devices.push([d.roomId, model, d.legacyId || d.instanceId, d.mountingMethod || t("\u5F85\u786E\u8BA4", "Pending"), d.instanceId]);
      add(keyOf("device", d.modelId, model), model, 1, t("\u53F0", "ea"), t("\u5DE5\u7A0B\u8BBE\u5907\u5B9E\u4F8B", "Project equipment"), model);
    }
    const routes = /* @__PURE__ */ new Map(), users = /* @__PURE__ */ new Map();
    for (const route of project.cableRoutes) {
      if (!routes.has(route.connectionId)) routes.set(route.connectionId, []);
      routes.get(route.connectionId).push(route);
    }
    const endpoint = (e) => (deviceById.get(e.instanceId).legacyId || e.instanceId) + " / " + (e.portKey || "\u2014");
    for (const c of project.physicalConnections) {
      for (const id of c.materialIds || []) {
        if (!users.has(id)) users.set(id, []);
        users.get(id).push(c.connectionId);
      }
      const room = deviceById.get(c.from.instanceId).roomId;
      if (!includes(room)) continue;
      const q = cableMeasurement(project, c, routes.get(c.connectionId) || [], t);
      const raw = c.medium.trim().toLowerCase(), style = globalThis.QnexWiring.cableStyle(raw);
      const medium = ["lan", "ethernet", "lan / ethernet"].includes(raw) ? "ethernet" : raw.replace(/^rs-(232|485)$/, "rs$1");
      const label = medium === "ethernet" || ["hdmi", "usb", "audio", "relay", "ir", "power"].includes(medium) ? style.label : medium;
      const policy = c.purchase;
      const fixed = policy?.kind === "fixed";
      const unit = policy ? fixed ? t("\u6839", "ea") : "m" : "\u2014";
      const name = policy ? label + (fixed ? " \xB7 " + policy.lengthM + " m" : t(" \xB7 \u6309\u7C73", " \xB7 bulk")) : label;
      const rule = policy?.kind === "bulk" && policy.stepM ? t("\u6BCF\u6839\u5411\u4E0A\u53D6\u6574\u81F3 ", "Round each cut up to ") + policy.stepM + " m" : "";
      const key2 = keyOf("cable", medium, policy?.kind || "pending", fixed ? policy.lengthM : null);
      add(key2, name, q.quantity, unit, q.quantity === null ? t("\u91C7\u8D2D\u6570\u91CF\u5F85\u786E\u8BA4\uFF0C\u89C1\u7EBF\u7F06\u660E\u7EC6", "Quantity pending; see cable schedule") : t("\u5DE5\u7A0B\u7EBF\u7F06", "Project cable"));
      cables.push([
        room,
        c.connectionId,
        c.medium,
        endpoint(c.from),
        endpoint(c.to),
        q.status,
        ...[q.path, q.reserve, q.estimate].map((n) => n === null ? null : millimetres(n)),
        name,
        rule,
        q.quantity,
        unit
      ]);
      if (!byMedium.has(medium)) byMedium.set(medium, { medium: label, count: 0, confirmed: 0, path: 0, estimate: 0 });
      const group = byMedium.get(medium);
      group.count++;
      if (q.estimate !== null) {
        group.confirmed++;
        group.path += q.path;
        group.estimate += q.estimate;
      }
    }
    for (const m of (project.materials || []).filter((m2) => includes(m2.roomId))) {
      materials.push([m.roomId, m.name, m.quantity, m.unit, m.reason, m.materialId, (users.get(m.materialId) || []).join(", ")]);
      add(keyOf("material", m.materialId, m.unit), m.name, m.quantity, m.unit, m.reason);
    }
    const table = (title, headers, rows) => ({ title, headers, rows });
    const tables = [
      table(
        t("\u4ECB\u8D28\u6C47\u603B", "Cable totals"),
        [t("\u4ECB\u8D28", "Medium"), t("\u7269\u7406\u6839\u6570", "Cables"), t("\u5DF2\u786E\u8BA4\u8DEF\u5F84", "Confirmed paths"), t("\u5F85\u786E\u8BA4\u8DEF\u5F84", "Pending paths"), t("\u5DF2\u786E\u8BA4\u8DEF\u5F84 m", "Confirmed path m"), t("\u9884\u7559 m", "Reserve m"), t("\u542B\u9884\u7559 m", "With reserve m")],
        [...byMedium.values()].map((g) => [g.medium, g.count, g.confirmed, g.count - g.confirmed, ...[g.path, g.estimate - g.path, g.estimate].map((n) => g.confirmed ? millimetres(n) : null)])
      ),
      table(t("\u8BBE\u5907\u5B9E\u4F8B", "Equipment"), [t("\u623F\u95F4", "Room"), t("\u578B\u53F7", "Model"), t("\u8BBE\u5907", "Device"), t("\u5B89\u88C5\u65B9\u5F0F", "Mount"), t("\u5B9E\u4F8B ID", "Instance ID")], devices),
      table(t("\u7EBF\u7F06\u660E\u7EC6", "Cable schedule"), [t("\u623F\u95F4", "Room"), "ID", t("\u4ECB\u8D28", "Medium"), t("\u7AEF\u70B9 A", "End A"), t("\u7AEF\u70B9 B", "End B"), t("\u590D\u6838\u72B6\u6001", "Status"), t("\u8DEF\u5F84 m", "Path m"), t("\u9884\u7559 m", "Reserve m"), t("\u542B\u9884\u7559 m", "With reserve m"), t("\u91C7\u8D2D\u89C4\u683C", "Purchase spec"), t("\u88C1\u5207\u89C4\u5219", "Cut rule"), t("\u91C7\u8D2D\u91CF", "Order qty"), t("\u5355\u4F4D", "Unit")], cables),
      table(t("\u8F85\u6750\u767B\u8BB0", "Materials"), [t("\u623F\u95F4", "Room"), t("\u6750\u6599", "Item"), t("\u6570\u91CF", "Quantity"), t("\u5355\u4F4D", "Unit"), t("\u4F9D\u636E\u6216\u539F\u56E0", "Reason"), "ID", t("\u5171\u7528\u7EBF\u7F06", "Linked cables")], materials)
    ];
    return { lines: [...lines.values()], tables, deviceCount: devices.length, cableCount: cables.length };
  }
  function engineeringBom(project, roomId2 = "", zh = true) {
    const facts = takeoff(project, roomId2, zh);
    const costs = project.commercial || {}, currency = costs.currency || "USD";
    const prices = new Map((costs.prices || []).filter((p) => p.currency === currency).map((p) => [p.key, p.unitPrice]));
    return {
      ...facts,
      lines: facts.lines.map((line) => ({ ...line, unitPrice: prices.get(line.key) ?? null })),
      currency,
      discountPercent: costs.discountPercent || 0,
      taxPercent: costs.taxPercent || 0
    };
  }

  // src/components/EngineeringBom.jsx
  function CablePurchase({ project, connections, save, t }) {
    const [id, setId] = React.useState("");
    const cable = connections.find((c) => c.connectionId === id) || connections[0];
    const [kind, setKind] = React.useState(cable?.purchase?.kind || "");
    if (!cable) return null;
    const endpoint = (e) => audioText(project.devices.find((d) => d.instanceId === e.instanceId)?.legacyId || e.instanceId) + " / " + (e.portKey || "\u2014");
    function select(next) {
      setId(next);
      setKind(connections.find((c) => c.connectionId === next)?.purchase?.kind || "");
    }
    return /* @__PURE__ */ React.createElement("form", { className: "bom-form", onSubmit: (event) => {
      event.preventDefault();
      const value = Number(new FormData(event.currentTarget).get("length"));
      save((p) => {
        const c = p.physicalConnections.find((c2) => c2.connectionId === cable.connectionId);
        if (!kind) delete c.purchase;
        else c.purchase = kind === "bulk" ? { kind, stepM: value } : { kind, lengthM: value };
      });
    } }, /* @__PURE__ */ React.createElement("label", null, t("\u7269\u7406\u7EBF\u7F06", "Physical cable"), /* @__PURE__ */ React.createElement("select", { id: "bom-cable", value: cable.connectionId, onChange: (e) => select(e.target.value) }, connections.map((c) => /* @__PURE__ */ React.createElement("option", { key: c.connectionId, value: c.connectionId }, c.medium + " \xB7 " + endpoint(c.from) + " \u2014 " + endpoint(c.to))))), /* @__PURE__ */ React.createElement("label", null, t("\u91C7\u8D2D\u65B9\u5F0F", "Purchase method"), /* @__PURE__ */ React.createElement("select", { id: "bom-purchase", value: kind, onChange: (e) => setKind(e.target.value) }, /* @__PURE__ */ React.createElement("option", { value: "" }, t("\u5F85\u786E\u8BA4", "Pending")), /* @__PURE__ */ React.createElement("option", { value: "bulk" }, t("\u6309\u7C73\u88C1\u5207", "Cut to length")), /* @__PURE__ */ React.createElement("option", { value: "fixed" }, t("\u56FA\u5B9A\u957F\u5EA6\u6210\u54C1\u7EBF", "Fixed-length cable")))), kind && /* @__PURE__ */ React.createElement("label", null, kind === "bulk" ? t("\u6BCF\u6839\u5411\u4E0A\u53D6\u6574\u81F3\uFF08m\uFF0C0 \u4E3A\u4E0D\u53D6\u6574\uFF09", "Round each cut up to (m, 0 for exact)") : t("\u6210\u54C1\u957F\u5EA6\uFF08m\uFF09", "Stock length (m)"), /* @__PURE__ */ React.createElement(
      "input",
      {
        id: "bom-stock-length",
        key: cable.connectionId + kind,
        name: "length",
        type: "number",
        step: "any",
        min: kind === "bulk" ? 0 : "0.000001",
        required: true,
        defaultValue: kind === "bulk" ? cable.purchase?.stepM ?? 0 : cable.purchase?.lengthM ?? ""
      }
    )), /* @__PURE__ */ React.createElement("button", { id: "bom-apply-purchase" }, t("\u5E94\u7528\u91C7\u8D2D\u65B9\u5F0F", "Apply purchase method")));
  }
  function MaterialEditor({ project, roomId: roomId2, save, t, freshId: freshId2 }) {
    const [selected, setSelected] = React.useState("");
    const all = project.materials || [], item = all.find((m) => m.materialId === selected);
    const materials = all.filter((m) => !roomId2 || m.roomId === roomId2);
    function submit(event) {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const id = item?.materialId || freshId2("material");
      const quantity = data.get("quantity").trim();
      const record = {
        materialId: id,
        roomId: data.get("room"),
        name: data.get("name").trim(),
        unit: data.get("unit").trim(),
        quantity: quantity === "" ? null : Number(quantity),
        reason: data.get("reason").trim()
      };
      const linked = new Set(data.getAll("link"));
      if (save((p) => {
        p.materials = [...(p.materials || []).filter((m) => m.materialId !== id), record];
        for (const c of p.physicalConnections) {
          const ids = (c.materialIds || []).filter((x) => x !== id);
          if (linked.has(c.connectionId)) ids.push(id);
          if (ids.length) c.materialIds = ids;
          else delete c.materialIds;
        }
      })) setSelected(id);
    }
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("label", null, t("\u767B\u8BB0\u8BB0\u5F55", "Material record"), /* @__PURE__ */ React.createElement("select", { id: "bom-material-select", value: selected, onChange: (e) => setSelected(e.target.value) }, /* @__PURE__ */ React.createElement("option", { value: "" }, t("\u65B0\u589E\u8F85\u6750", "New material")), materials.map((m) => /* @__PURE__ */ React.createElement("option", { key: m.materialId, value: m.materialId }, m.roomId + " \xB7 " + m.name)))), /* @__PURE__ */ React.createElement("form", { key: selected, onSubmit: submit, className: "bom-form" }, /* @__PURE__ */ React.createElement("label", null, t("\u623F\u95F4", "Room"), /* @__PURE__ */ React.createElement("select", { name: "room", defaultValue: item?.roomId || roomId2 || project.rooms[0].roomId }, project.rooms.filter((r) => !roomId2 || r.roomId === roomId2).map((r) => /* @__PURE__ */ React.createElement("option", { key: r.roomId }, r.roomId)))), /* @__PURE__ */ React.createElement("label", null, t("\u8F85\u6750\u540D\u79F0", "Material name"), /* @__PURE__ */ React.createElement("input", { name: "name", required: true, defaultValue: item?.name })), /* @__PURE__ */ React.createElement("label", null, t("\u6570\u91CF\uFF08\u7559\u7A7A\u5F85\u786E\u8BA4\uFF09", "Quantity (blank if pending)"), /* @__PURE__ */ React.createElement("input", { name: "quantity", type: "number", step: "any", min: "0.000001", defaultValue: item?.quantity ?? "" })), /* @__PURE__ */ React.createElement("label", null, t("\u5355\u4F4D", "Unit"), /* @__PURE__ */ React.createElement("input", { name: "unit", required: true, defaultValue: item?.unit || "m" })), /* @__PURE__ */ React.createElement("label", null, t("\u6570\u91CF\u4F9D\u636E\u6216\u8865\u5145\u539F\u56E0", "Basis or reason"), /* @__PURE__ */ React.createElement("input", { name: "reason", required: true, defaultValue: item?.reason })), project.physicalConnections.length > 0 && /* @__PURE__ */ React.createElement("fieldset", null, /* @__PURE__ */ React.createElement("legend", null, t("\u5171\u7528\u8FD9\u9879\u8F85\u6750\u7684\u7EBF\u7F06", "Cables sharing this material")), project.physicalConnections.map((c) => /* @__PURE__ */ React.createElement("label", { className: "bom-check", key: c.connectionId }, /* @__PURE__ */ React.createElement("input", { name: "link", type: "checkbox", value: c.connectionId, defaultChecked: !!item && c.materialIds?.includes(item.materialId) }), c.medium + " \xB7 " + c.connectionId))), /* @__PURE__ */ React.createElement("button", { id: "bom-save-material" }, t("\u4FDD\u5B58\u8F85\u6750", "Save material")), item && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => {
      if (save((p) => {
        p.materials = p.materials.filter((m) => m.materialId !== selected);
        for (const c of p.physicalConnections) if (c.materialIds) c.materialIds = c.materialIds.filter((id) => id !== selected);
      })) setSelected("");
    } }, t("\u79FB\u9664\u8F85\u6750", "Remove material"))));
  }
  function PriceCell({ line, currency, save, t }) {
    return /* @__PURE__ */ React.createElement("form", { className: "bom-price", onSubmit: (event) => {
      event.preventDefault();
      const raw = new FormData(event.currentTarget).get("price").trim();
      save((p) => {
        const costs = p.commercial || (p.commercial = {});
        const prices = (costs.prices || []).filter((x) => x.key !== line.key || x.currency !== currency);
        if (raw !== "") prices.push({ key: line.key, currency, unitPrice: Number(raw) });
        costs.prices = prices;
      });
    } }, /* @__PURE__ */ React.createElement(
      "input",
      {
        "aria-label": t("\u5355\u4EF7 ", "Unit price ") + line.model,
        name: "price",
        type: "number",
        step: "any",
        min: "0",
        key: currency + ":" + line.unitPrice,
        placeholder: "\u2014",
        defaultValue: line.unitPrice ?? ""
      }
    ), /* @__PURE__ */ React.createElement("button", { "aria-label": t("\u4FDD\u5B58\u5355\u4EF7 ", "Save price ") + line.model }, t("\u5E94\u7528", "Apply")));
  }
  function EngineeringBom({ project, save, t, zh, freshId: freshId2, onError }) {
    const [roomId2, setRoomId] = React.useState("");
    const [busy, setBusy] = React.useState(false);
    const report = React.useMemo(() => customerBom(engineeringBom(project, roomId2, zh), zh ? "zh" : "en"), [project, roomId2, zh]);
    let totals, amountError;
    try {
      totals = window.Quotation.pricedTotals(report);
    } catch {
      amountError = t("\u62A5\u4EF7\u91D1\u989D\u8D85\u51FA\u652F\u6301\u8303\u56F4\uFF0C\u8BF7\u8C03\u6574\u6570\u91CF\u6216\u5355\u4EF7\u3002", "The amount exceeds supported precision. Review quantities or prices.");
    }
    const format = (n) => n == null ? "\u2014" : Number(n.toFixed(6));
    const connections = project.physicalConnections.filter((c) => !roomId2 || project.devices.find((d) => d.instanceId === c.from.instanceId)?.roomId === roomId2);
    const { currency } = report, scope = project.source.application + " \xB7 " + (roomId2 || t("\u6574\u4E2A\u9879\u76EE", "Whole project"));
    async function exportQuote() {
      setBusy(true);
      try {
        const size = project.rooms[0].interiorSizeM;
        await window.Quotation.exportPlan({
          title: "Engineering BOM",
          projectTitle: project.source.snapshot.projectTitle || project.projectId,
          width: size.width,
          depth: size.depth,
          summary: t("\u5DF2\u767B\u8BB0\u7684\u8BBE\u5907\u3001\u7EBF\u7F06\u53CA\u8F85\u6750", "Registered project equipment, cables and materials"),
          scope,
          detail: t("\u8BBE\u5907\u5B9E\u4F8B ", "Equipment instances ") + report.deviceCount + " \xB7 " + t("\u7269\u7406\u7EBF\u7F06 ", "Physical cables ") + report.cableCount,
          lines: report.lines,
          engineering: report,
          notes: [t("\u7A7A\u767D\u6570\u91CF\u6216\u5355\u4EF7\u5F85\u786E\u8BA4\u3002\u5408\u8BA1\u4EC5\u542B\u5DF2\u8BA1\u4EF7\u884C\u3002", "Blank quantities or prices are pending. Totals include priced rows only.")]
        });
      } catch (e) {
        onError(e.message);
      } finally {
        setBusy(false);
      }
    }
    return /* @__PURE__ */ React.createElement("div", { className: "bom-workspace" }, /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("div", { className: "eng-section-title" }, /* @__PURE__ */ React.createElement("h2", null, t("\u5DE5\u7A0B\u7269\u6599\u6E05\u5355", "Engineering bill of materials")), /* @__PURE__ */ React.createElement("button", { id: "export-bom", disabled: busy || !!amountError, onClick: exportQuote }, busy ? t("\u6B63\u5728\u751F\u6210\u2026", "Preparing\u2026") : t("\u5BFC\u51FA Excel", "Export Excel"))), /* @__PURE__ */ React.createElement("div", { className: "bom-form" }, /* @__PURE__ */ React.createElement("label", null, t("\u7EDF\u8BA1\u8303\u56F4", "Scope"), /* @__PURE__ */ React.createElement("select", { id: "bom-room", value: roomId2, onChange: (e) => setRoomId(e.target.value) }, /* @__PURE__ */ React.createElement("option", { value: "" }, project.source.application + " \xB7 " + t("\u6574\u4E2A\u9879\u76EE", "Whole project")), project.rooms.map((r) => /* @__PURE__ */ React.createElement("option", { key: r.roomId }, r.roomId)))), /* @__PURE__ */ React.createElement("output", { id: "bom-counts" }, t("\u8BBE\u5907\u5B9E\u4F8B ", "Equipment instances ") + report.deviceCount + " \xB7 " + t("\u7269\u7406\u7EBF\u7F06 ", "Physical cables ") + report.cableCount)), /* @__PURE__ */ React.createElement("div", { className: "bom-scroll" }, /* @__PURE__ */ React.createElement("table", { id: "bom-lines" }, /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", null, [
      t("\u578B\u53F7 / \u7269\u6599", "Model / item"),
      t("\u91C7\u8D2D\u91CF", "Order qty"),
      t("\u5355\u4F4D", "Unit"),
      t("\u5355\u4EF7", "Unit price") + " (" + currency + ")",
      t("\u5C0F\u8BA1", "Amount") + " (" + currency + ")"
    ].map((h) => /* @__PURE__ */ React.createElement("th", { key: h }, h)))), /* @__PURE__ */ React.createElement("tbody", null, report.lines.map((l, i) => /* @__PURE__ */ React.createElement("tr", { key: JSON.stringify([l.key, l.quantity === null]) }, /* @__PURE__ */ React.createElement("th", { scope: "row" }, l.model), /* @__PURE__ */ React.createElement("td", null, l.quantity === null ? t("\u5F85\u786E\u8BA4", "Pending") : format(l.quantity)), /* @__PURE__ */ React.createElement("td", null, l.unit), /* @__PURE__ */ React.createElement("td", null, /* @__PURE__ */ React.createElement(PriceCell, { line: l, currency, save, t })), /* @__PURE__ */ React.createElement("td", null, totals?.amounts[i]?.toFixed(2) ?? "\u2014")))))), /* @__PURE__ */ React.createElement("form", { className: "bom-form", key: currency + "-" + report.discountPercent + "-" + report.taxPercent, onSubmit: (e) => {
      e.preventDefault();
      const values = new FormData(e.currentTarget);
      save((p) => {
        Object.assign(p.commercial || (p.commercial = {}), { discountPercent: Number(values.get("discount")), taxPercent: Number(values.get("tax")) });
      });
    } }, /* @__PURE__ */ React.createElement("label", null, t("\u5E01\u79CD", "Currency"), /* @__PURE__ */ React.createElement("select", { id: "bom-currency", value: currency, onChange: (e) => save((p) => {
      (p.commercial || (p.commercial = {})).currency = e.target.value;
    }) }, ["USD", "CNY", "EUR"].map((c) => /* @__PURE__ */ React.createElement("option", { key: c }, c)))), /* @__PURE__ */ React.createElement("label", null, t("\u6298\u6263\u7387 %", "Discount %"), /* @__PURE__ */ React.createElement("input", { name: "discount", type: "number", min: "0", max: "100", step: "any", required: true, defaultValue: report.discountPercent })), /* @__PURE__ */ React.createElement("label", null, t("\u7A0E\u7387 %", "Tax %"), /* @__PURE__ */ React.createElement("input", { name: "tax", type: "number", min: "0", max: "100", step: "any", required: true, defaultValue: report.taxPercent })), /* @__PURE__ */ React.createElement("button", { id: "bom-apply-rates" }, t("\u5E94\u7528\u8D39\u7387", "Apply rates"))), amountError ? /* @__PURE__ */ React.createElement("p", { role: "alert" }, amountError) : /* @__PURE__ */ React.createElement("p", { id: "bom-total" }, t("\u5DF2\u8BA1\u4EF7\u5C0F\u8BA1", "Priced subtotal") + " " + totals.subtotal.toFixed(2) + " \xB7 " + t("\u6298\u6263", "Discount") + " " + totals.discount.toFixed(2) + " \xB7 " + t("\u7A0E\u989D", "Tax") + " " + totals.tax.toFixed(2), /* @__PURE__ */ React.createElement("strong", null, " \xB7 " + t("\u5DF2\u8BA1\u4EF7\u542B\u7A0E\u5408\u8BA1", "Priced total") + " " + currency + " " + totals.total.toFixed(2)), " \xB7 " + t("\u5F85\u5B9A\u884C ", "Incomplete lines ") + totals.pending)), report.tables.map(({ title, headers, rows }, i) => /* @__PURE__ */ React.createElement("section", { key: title }, /* @__PURE__ */ React.createElement("h2", null, title), rows.length ? /* @__PURE__ */ React.createElement("div", { className: "bom-scroll" }, /* @__PURE__ */ React.createElement("table", { id: "bom-table-" + i }, /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", null, headers.map((h) => /* @__PURE__ */ React.createElement("th", { key: h }, h)))), /* @__PURE__ */ React.createElement("tbody", null, rows.map((row, index) => /* @__PURE__ */ React.createElement("tr", { key: index }, row.map((value, col) => /* @__PURE__ */ React.createElement("td", { key: col }, value ?? "\u2014"))))))) : /* @__PURE__ */ React.createElement("p", null, t("\u5C1A\u65E0\u8BB0\u5F55", "No records")))), connections.length > 0 && /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("h2", null, t("\u7EBF\u7F06\u91C7\u8D2D\u8BBE\u7F6E", "Cable procurement")), /* @__PURE__ */ React.createElement(CablePurchase, { key: roomId2, project, connections, save, t })), /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("h2", null, t("\u8865\u5145\u6750\u6599\u4E0E\u5171\u7528\u8BBE\u65BD", "Additional materials and shared facilities")), /* @__PURE__ */ React.createElement(MaterialEditor, { key: roomId2, project, roomId: roomId2, save, t, freshId: freshId2 })));
  }

  // src/components/EngineeringInputs.jsx
  var suggestedMedia = [...Object.values(globalThis.QnexWiring.cables).map((style) => style.media[0]), "rs485", "fiber"];
  function deviceName(d) {
    return audioText(getDeviceModel(d.modelId).label + " \xB7 " + (d.legacyId || d.instanceId));
  }
  function Coordinates({ label, value, onChange, unit, prefix }) {
    return /* @__PURE__ */ React.createElement("fieldset", { className: "eng-coords" }, /* @__PURE__ */ React.createElement("legend", null, label, " (", unit, ")"), ["x", "y", "z"].map((axis) => /* @__PURE__ */ React.createElement("label", { key: axis }, axis.toUpperCase(), axis === "y" ? " \u2191" : "", /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "number",
        step: "any",
        id: prefix + "-" + axis,
        value: value[axis],
        required: true,
        onChange: (e) => onChange({ ...value, [axis]: e.target.value })
      }
    ))));
  }
  function scaledFields(p, factor) {
    return Object.fromEntries(["x", "y", "z"].map((k) => [k, p ? String(+(p[k] * factor).toFixed(9)) : ""]));
  }
  function readFields(fields, factor) {
    if (Object.values(fields).some((v) => String(v).trim() === "" || !Number.isFinite(Number(v)))) throw new Error("number");
    return Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, Number(v) / factor]));
  }
  function DeviceInstallation({ device, room, mutate, unit, zh }) {
    const factor = unit === "mm" ? 1e3 : 1;
    const [mount, setMount] = React.useState(device.mountingMethod || "");
    const [position, setPosition] = React.useState(() => scaledFields(device.positionM, factor));
    const [portKey, setPortKey] = React.useState("");
    const [medium, setMedium] = React.useState("ethernet");
    const zero = { x: 0, y: 0, z: 0 };
    const [offset, setOffset] = React.useState(() => scaledFields(null, factor));
    const ports = instancePorts(device);
    function selectPort(key2) {
      setPortKey(key2);
      const existing = ports.find((p) => p.portKey === key2);
      if (existing) setMedium(existing.medium);
      setOffset(scaledFields(existing?.offsetM, factor));
    }
    function update(fn) {
      return mutate((project) => fn(project.devices.find((d) => d.instanceId === device.instanceId), project));
    }
    function savePort() {
      const typed = portKey.trim();
      const match = ports.find((p) => p.portKey === typed) || ports.find((p) => p.portKey.toLowerCase() === typed.toLowerCase());
      const key2 = match?.portKey || typed;
      update((d) => {
        if (!key2 || !medium.trim()) throw new Error("portName");
        const surveyed = { portKey: key2, medium: medium.trim().toLowerCase(), offsetM: readFields(offset, factor) };
        d.sitePorts = [...(d.sitePorts || []).filter((p) => p.portKey !== key2), surveyed];
      });
    }
    return /* @__PURE__ */ React.createElement("div", { className: "eng-stack" }, /* @__PURE__ */ React.createElement(Coordinates, { prefix: "install", label: zh ? "\u5B89\u88C5\u70B9" : "Installation point", value: position, onChange: setPosition, unit }), /* @__PURE__ */ React.createElement("button", { id: "apply-install", onClick: () => update((d) => {
      const point = readFields(position, factor);
      if (!insideRoom(point, room.interiorSizeM)) throw new Error("bounds");
      d.positionM = point;
      d.placementSource = "site";
    }) }, zh ? "\u66F4\u65B0\u5B89\u88C5\u5750\u6807" : "Apply position"), /* @__PURE__ */ React.createElement("div", { className: "eng-inline" }, /* @__PURE__ */ React.createElement("label", null, zh ? "\u5B89\u88C5\u65B9\u5F0F" : "Mounting method", /* @__PURE__ */ React.createElement("input", { id: "mounting-method", value: mount, onChange: (e) => setMount(e.target.value) })), /* @__PURE__ */ React.createElement("button", { id: "apply-mount", onClick: () => update((d, p) => {
      p.schemaVersion = "1.3.0";
      if (mount.trim()) d.mountingMethod = mount.trim();
      else delete d.mountingMethod;
    }) }, zh ? "\u4FDD\u5B58\u5B89\u88C5\u65B9\u5F0F" : "Save mount")), /* @__PURE__ */ React.createElement("div", { className: "eng-inline" }, /* @__PURE__ */ React.createElement("label", null, zh ? "\u63A5\u53E3" : "Port", /* @__PURE__ */ React.createElement(
      "input",
      {
        id: "site-port",
        type: "text",
        list: "eng-ports",
        value: portKey,
        onChange: (e) => selectPort(e.target.value),
        placeholder: zh ? "\u9009\u62E9\u6216\u8F93\u5165\u73B0\u573A\u7AEF\u53E3" : "Select or enter site port"
      }
    )), /* @__PURE__ */ React.createElement("datalist", { id: "eng-ports" }, ports.map((p) => /* @__PURE__ */ React.createElement("option", { key: p.portKey, value: p.portKey }))), /* @__PURE__ */ React.createElement("label", null, zh ? "\u4ECB\u8D28" : "Medium", /* @__PURE__ */ React.createElement("input", { id: "site-medium", list: "eng-media", value: medium, onChange: (e) => setMedium(e.target.value) })), /* @__PURE__ */ React.createElement("datalist", { id: "eng-media" }, suggestedMedia.map((m) => /* @__PURE__ */ React.createElement("option", { key: m, value: m })))), /* @__PURE__ */ React.createElement(Coordinates, { prefix: "port-offset", label: zh ? "\u7AEF\u53E3\u76F8\u5BF9\u5B89\u88C5\u70B9\u7684\u504F\u79FB" : "Port offset from installation point", value: offset, onChange: setOffset, unit }), /* @__PURE__ */ React.createElement("div", { className: "eng-inline" }, /* @__PURE__ */ React.createElement("button", { onClick: () => setOffset(scaledFields(zero, factor)) }, zh ? "\u53D6\u5B89\u88C5\u70B9" : "Use installation point"), /* @__PURE__ */ React.createElement("button", { id: "apply-port", onClick: savePort }, zh ? "\u767B\u8BB0\u7AEF\u53E3" : "Save port"), device.sitePorts?.some((p) => p.portKey === portKey) && /* @__PURE__ */ React.createElement("button", { onClick: () => {
      if (update((d, p) => clearSurveyPort(p, d.instanceId, portKey))) selectPort("");
    } }, zh ? "\u64A4\u9500\u767B\u8BB0" : "Remove survey")));
  }
  function endValue(end) {
    return JSON.stringify([end.instanceId, end.portKey]);
  }
  function ConnectionForm({ project, connection, submit, zh }) {
    const [from, setFrom] = React.useState(connection ? endValue(connection.from) : "");
    const [to, setTo] = React.useState(connection ? endValue(connection.to) : "");
    const occupied = new Set(project.physicalConnections.filter((c) => c.connectionId !== connection?.connectionId).flatMap((c) => [endValue(c.from), endValue(c.to)]));
    const options = project.devices.flatMap((d) => instancePorts(d).map((p) => ({
      value: endValue({ instanceId: d.instanceId, portKey: p.portKey }),
      port: p,
      device: d,
      text: deviceName(d) + " / " + p.portKey + " (" + p.medium + ")"
    }))).filter((o) => !occupied.has(o.value));
    const source = options.find((o) => o.value === from);
    const targets = options.filter((o) => !source || canPairPorts(source.device.instanceId, source.port, o.device.instanceId, o.port));
    const target = targets.find((o) => o.value === to);
    const choices = (opts) => [/* @__PURE__ */ React.createElement("option", { key: "", value: "" }, zh ? "\u9009\u62E9\u7AEF\u53E3" : "Choose port"), ...opts.map((o) => /* @__PURE__ */ React.createElement("option", { key: o.value, value: o.value }, o.text))];
    const endpoint = (o) => ({ instanceId: o.device.instanceId, portKey: o.port.portKey });
    return /* @__PURE__ */ React.createElement("div", { className: "eng-stack" }, /* @__PURE__ */ React.createElement("label", null, zh ? "\u8D77\u70B9\u7AEF\u53E3" : "Start port", /* @__PURE__ */ React.createElement("select", { id: "cable-from", value: source?.value || "", onChange: (e) => {
      setFrom(e.target.value);
      setTo("");
    } }, choices(options))), /* @__PURE__ */ React.createElement("label", null, zh ? "\u7EC8\u70B9\u7AEF\u53E3" : "End port", /* @__PURE__ */ React.createElement("select", { id: "cable-to", value: target?.value || "", onChange: (e) => setTo(e.target.value) }, choices(targets))), /* @__PURE__ */ React.createElement("button", { id: "apply-connection", disabled: !source || !target, onClick: () => submit(endpoint(source), endpoint(target), source.port.medium) }, connection ? zh ? "\u66F4\u65B0\u7AEF\u53E3\u8FDE\u63A5" : "Apply endpoints" : zh ? "\u521B\u5EFA\u5F85\u89C4\u5212\u7EBF\u7F06" : "Create unplanned cable"));
  }

  // src/components/EngineeringView.jsx
  var views = [
    ["plan", "\u5E73\u9762", "Plan"],
    ["front", "\u6B63\u7ACB\u9762", "Front"],
    ["side", "\u4FA7\u7ACB\u9762", "Side"],
    ["iso", "\u8F74\u6D4B", "Isometric"]
  ];
  function EngineeringView({ room, project, selected, setSelected, route, onBend, stopDrawing, zh, unit }) {
    const [view, setView] = React.useState("plan");
    const drawing = Boolean(onBend);
    React.useEffect(() => {
      if (drawing) setView("plan");
    }, [drawing]);
    const [walls, setWalls] = React.useState(true);
    const [ceiling, setCeiling] = React.useState(false);
    const { width: w, depth: d, height: h } = room.interiorSizeM;
    const floor = [[0, 0, 0], [w, 0, 0], [w, 0, d], [0, 0, d]];
    const top = floor.map(([x, , z]) => [x, h, z]);
    function projectPoint([x, y, z]) {
      if (view === "plan") return [x, z];
      if (view === "front") return [x, -y];
      if (view === "side") return [z, -y];
      return [(x - z) * 0.866, (x + z) * 0.5 - y];
    }
    const corners = [...floor, ...top].map(projectPoint);
    const xs = corners.map((p) => p[0]), ys = corners.map((p) => p[1]);
    const minX = Math.min(...xs), minY = Math.min(...ys);
    const width3 = Math.max(...xs) - minX, height3 = Math.max(...ys) - minY;
    const scale = Math.min(548 / width3, 320 / height3);
    const ox = (620 - width3 * scale) / 2 - minX * scale, oy = (400 - height3 * scale) / 2 - minY * scale;
    function point(coords) {
      const [x, y] = projectPoint(coords);
      return [ox + x * scale, oy + y * scale];
    }
    const points = (coords) => coords.map((p) => point(p).join(",")).join(" ");
    const position = (p) => [p.x, p.y, p.z];
    const fmt = (m) => Number((m * (unit === "mm" ? 1e3 : 1)).toFixed(3));
    function clickPlan(event) {
      if (view !== "plan" || !onBend) return;
      const svg = event.currentTarget, mouse = svg.createSVGPoint();
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      const local = mouse.matrixTransform(svg.getScreenCTM().inverse());
      const x = (local.x - ox) / scale, z = (local.y - oy) / scale;
      if (x >= 0 && x <= w && z >= 0 && z <= d) onBend(+x.toFixed(3), +z.toFixed(3));
    }
    return /* @__PURE__ */ React.createElement("section", { className: "eng-figure" }, /* @__PURE__ */ React.createElement("div", { className: "eng-view-tabs" }, views.map(([id, cn, en]) => /* @__PURE__ */ React.createElement("button", { key: id, "aria-pressed": view === id, onClick: () => {
      setView(id);
      if (id !== "plan") stopDrawing();
    } }, zh ? cn : en))), /* @__PURE__ */ React.createElement(
      "svg",
      {
        id: "engineering-drawing",
        viewBox: "0 0 620 400",
        onClick: clickPlan,
        role: "img",
        "aria-label": zh ? "\u623F\u95F4\u5DE5\u7A0B\u6295\u5F71\u548C\u5E03\u7EBF\u8DEF\u5F84" : "Room projection and cable route"
      },
      /* @__PURE__ */ React.createElement("polygon", { points: points(floor), fill: "#edf4f5", stroke: "#557078" }),
      view === "plan" && Array.from({ length: 9 }, (_, i) => /* @__PURE__ */ React.createElement("g", { key: i, stroke: "#cedddd", strokeWidth: "0.8" }, /* @__PURE__ */ React.createElement("polyline", { points: points([[(i + 1) * w / 10, 0, 0], [(i + 1) * w / 10, 0, d]]) }), /* @__PURE__ */ React.createElement("polyline", { points: points([[0, 0, (i + 1) * d / 10], [w, 0, (i + 1) * d / 10]]) }))),
      walls && view !== "plan" && [0, 3].map((i) => /* @__PURE__ */ React.createElement(
        "polygon",
        {
          key: i,
          points: points([floor[i], floor[(i + 1) % 4], top[(i + 1) % 4], top[i]]),
          fill: "#8eb4c5",
          fillOpacity: "0.22",
          stroke: "#6f919a"
        }
      )),
      ceiling && /* @__PURE__ */ React.createElement("polygon", { points: points(top), fill: "#96bdcf", fillOpacity: "0.20", stroke: "#497686", strokeDasharray: "5 4" }),
      project.cableRoutes.filter((r) => r.roomId === room.roomId && r.nodesM.length > 1).map((r) => /* @__PURE__ */ React.createElement(
        "polyline",
        {
          key: r.routeId,
          points: points(r.nodesM.map(position)),
          fill: "none",
          stroke: r.routeId === route?.routeId ? "#be4e15" : "#7b898f",
          strokeWidth: r.routeId === route?.routeId ? 3.5 : 1.5,
          strokeDasharray: r.status === "planned" ? void 0 : "6 3"
        }
      )),
      route?.nodesM.map((p, i) => {
        const [x, y] = point(position(p));
        return /* @__PURE__ */ React.createElement("g", { key: i }, /* @__PURE__ */ React.createElement("circle", { cx: x, cy: y, r: "3.8", fill: "#b84b12" }), /* @__PURE__ */ React.createElement("text", { x: x + 5, y: y - 7, fill: "#803409", fontSize: "13" }, i + 1));
      }),
      project.devices.filter((device) => device.positionM && device.roomId === room.roomId).map((device) => {
        const [x, y] = point(position(device.positionM));
        return /* @__PURE__ */ React.createElement(
          "circle",
          {
            key: device.instanceId,
            cx: x,
            cy: y,
            r: device.instanceId === selected ? 6.8 : 4,
            stroke: "white",
            strokeWidth: "1.5",
            fill: device.instanceId === selected ? "#175f82" : "#507584",
            onClick: (e) => {
              if (view !== "plan" || !onBend) {
                e.stopPropagation();
                setSelected(device.instanceId);
              }
            }
          },
          /* @__PURE__ */ React.createElement("title", null, audioText(device.legacyId || device.instanceId, zh ? "zh" : "en"))
        );
      }),
      /* @__PURE__ */ React.createElement("text", { x: "18", y: "20", fill: "#405b66", fontSize: "13" }, view === "plan" ? "X / Z" : view === "side" ? "Z / Y" : view === "front" ? "X / Y" : "X / Y / Z")
    ), /* @__PURE__ */ React.createElement("div", { className: "eng-inline" }, /* @__PURE__ */ React.createElement("span", null, zh ? "\u5BBD \xD7 \u6DF1 \xD7 \u9AD8" : "W \xD7 D \xD7 H", "\u3000", [w, d, h].map(fmt).join(" \xD7 "), " ", unit), /* @__PURE__ */ React.createElement("label", null, /* @__PURE__ */ React.createElement("input", { type: "checkbox", checked: walls, onChange: (e) => setWalls(e.target.checked) }), zh ? "\u900F\u660E\u5899" : "Walls"), /* @__PURE__ */ React.createElement("label", null, /* @__PURE__ */ React.createElement("input", { type: "checkbox", checked: ceiling, onChange: (e) => setCeiling(e.target.checked) }), zh ? "\u540A\u9876" : "Ceiling")));
  }

  // ../shared/planning/catalog/wiring/routing.js
  (() => {
    const pitch = 14;
    const horizontal = 3, vertical = 12;
    const distance2 = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
    const lead = (p) => ({ x: p.x + p.side * pitch, y: p.y });
    function coordinates(required, borders, lanes) {
      const values = new Set(required);
      const extra = borders.flatMap(([edge, side]) => Array.from({ length: lanes }, (_, i) => edge + side * (i + 1) * pitch));
      for (const value of extra) {
        if (![...values].some((v) => Math.abs(v - value) < 9)) values.add(value);
      }
      return [...values].sort((a, b) => a - b);
    }
    function enqueue(heap, item) {
      let i = heap.length;
      while (i > 0) {
        const parent = i - 1 >> 1;
        if (heap[parent].rank <= item.rank) break;
        heap[i] = heap[parent];
        i = parent;
      }
      heap[i] = item;
    }
    function dequeue(heap) {
      const first = heap[0], last = heap.pop();
      if (heap.length) {
        let i = 0;
        while (2 * i + 1 < heap.length) {
          let j = 2 * i + 1;
          if (j + 1 < heap.length && heap[j + 1].rank < heap[j].rank) j++;
          if (last.rank <= heap[j].rank) break;
          heap[i] = heap[j];
          i = j;
        }
        heap[i] = last;
      }
      return first;
    }
    function simplify(points) {
      const result = [];
      for (const p of points) {
        const a = result[result.length - 2], b = result[result.length - 1];
        if (b && b.x === p.x && b.y === p.y) continue;
        if (a && (a.x === b.x && b.x === p.x || a.y === b.y && b.y === p.y)) result.pop();
        result.push({ x: p.x, y: p.y });
      }
      return result;
    }
    function routeOnGrid(boxes, wires, lanes) {
      const pins = wires.flatMap((w) => [w.from, w.to]);
      const xb = boxes.flatMap((b) => [[b.x, -1], [b.x + b.width, 1]]);
      const yb = boxes.flatMap((b) => [[b.y, -1], [b.y + b.height, 1]]);
      const xs = coordinates([...xb.map((v) => v[0]), ...pins.map((p) => lead(p).x)], xb, lanes);
      const ys = coordinates([...yb.map((v) => v[0]), ...pins.map((p) => p.y)], yb, lanes);
      const cols = xs.length;
      const index = (x, y) => ys.indexOf(y) * cols + xs.indexOf(x);
      const point = (n) => ({ x: xs[n % cols], y: ys[Math.floor(n / cols)] });
      const blocked = new Uint8Array(cols * ys.length), occupied = new Uint8Array(blocked.length);
      for (const b of boxes) {
        const left = xs.findIndex((x) => x > b.x - 8), stop = xs.findIndex((x) => x >= b.x + b.width + 8);
        const right = stop < 0 ? cols : stop;
        for (let y = 0; y < ys.length; y++) {
          if (ys[y] > b.y - 8 && ys[y] < b.y + b.height + 8) blocked.fill(1, y * cols + left, y * cols + right);
        }
      }
      const reserved = /* @__PURE__ */ new Set();
      for (const pin of pins) {
        const outer = lead(pin);
        for (let col = Math.min(xs.indexOf(pin.x), xs.indexOf(outer.x)); col <= Math.max(xs.indexOf(pin.x), xs.indexOf(outer.x)); col++)
          reserved.add(index(xs[col], pin.y));
      }
      const paths = /* @__PURE__ */ new Map();
      for (const wire of wires) {
        const start = lead(wire.from), end = lead(wire.to);
        const begin = index(start.x, start.y), goal = index(end.x, end.y);
        const heap = [], cost = /* @__PURE__ */ new Map(), prev = /* @__PURE__ */ new Map();
        const initial = begin * 2;
        if (!blocked[begin] && !blocked[goal]) {
          cost.set(initial, 0);
          enqueue(heap, { key: initial, cost: 0, rank: distance2(start, end) });
        }
        let finish;
        while (heap.length) {
          const item = dequeue(heap);
          if (item.cost !== cost.get(item.key)) continue;
          const n = Math.floor(item.key / 2), col = n % cols, row = Math.floor(n / cols);
          if (n === goal) {
            finish = item.key;
            break;
          }
          const p = { x: xs[col], y: ys[row] };
          const neighbors = [col > 0 ? n - 1 : -1, col + 1 < cols ? n + 1 : -1, row > 0 ? n - cols : -1, row + 1 < ys.length ? n + cols : -1];
          for (let dir = 0; dir < 4; dir++) {
            const next = neighbors[dir], axis = dir >> 1, mask = axis ? vertical : horizontal;
            if (next < 0 || blocked[next] || next !== goal && reserved.has(next)) continue;
            if (occupied[n] & mask || occupied[next] & mask) continue;
            const q = point(next), key2 = next * 2 + axis;
            const score = item.cost + distance2(p, q) + (axis !== item.key % 2 ? 24 : 0) + (occupied[next] ? 90 : 0);
            if (score >= (cost.get(key2) ?? Infinity)) continue;
            cost.set(key2, score);
            prev.set(key2, item.key);
            enqueue(heap, { key: key2, cost: score, rank: score + distance2(q, end) });
          }
        }
        if (finish === void 0) continue;
        const nodes = [];
        for (let k = finish; k !== void 0; k = prev.get(k)) nodes.push(Math.floor(k / 2));
        nodes.reverse();
        for (let i = 1; i < nodes.length; i++) {
          const a = nodes[i - 1], b = nodes[i], mask = a % cols === b % cols ? vertical : horizontal;
          for (const n of [a, b]) {
            occupied[n] |= mask;
            const across = mask === vertical ? xs : ys, step = mask === vertical ? 1 : cols;
            const origin = mask === vertical ? n % cols : Math.floor(n / cols);
            for (const delta of [-1, 1]) {
              for (let j = origin + delta; Math.abs(across[j] - across[origin]) < 8; j += delta)
                occupied[n + (j - origin) * step] |= mask;
            }
          }
        }
        paths.set(wire.key, simplify([wire.from, ...nodes.map(point), wire.to]));
      }
      return paths;
    }
    function drawPath(points, previous) {
      let path = "M " + points[0].x + " " + points[0].y;
      const segments = [];
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1], b = points[i], flat = a.y === b.y;
        const axis = flat ? "x" : "y", other = flat ? "y" : "x";
        const sign = Math.sign(b[axis] - a[axis]), length = distance2(a, b);
        const hits = [];
        for (const s of previous) {
          if (s.flat === flat) continue;
          const at = sign * (s.a[axis] - a[axis]);
          if (at > 0 && at < length && (a[other] - s.a[other]) * (a[other] - s.b[other]) < 0) hits.push(at);
        }
        hits.sort((u, v) => u - v);
        for (let j = 0; j < hits.length; j++) {
          const at = hits[j], r = Math.min(4, (at - (hits[j - 1] ?? 0)) / 2, ((hits[j + 1] ?? length) - at) / 2);
          const start = a[axis] + sign * (at - r), sweep = (flat ? sign > 0 : sign < 0) ? 1 : 0;
          path += (flat ? " H" : " V") + start + " a " + r + " " + r + " 0 0 " + sweep + " " + (flat ? sign * 2 * r : 0) + " " + (flat ? 0 : sign * 2 * r);
        }
        path += (flat ? " H" : " V") + b[axis];
        segments.push({ a, b, flat });
      }
      previous.push(...segments);
      return path;
    }
    function routeTopology2(boxes, wires) {
      if (!wires.length) return /* @__PURE__ */ new Map();
      let paths = routeOnGrid(boxes, wires, 4);
      if (paths.size < wires.length) {
        const retry = routeOnGrid(boxes, wires, Math.max(8, Math.min(24, wires.length + 2)));
        if (retry.size > paths.size) paths = retry;
      }
      const previous = [], result = /* @__PURE__ */ new Map();
      for (const wire of wires) {
        let points = paths.get(wire.key);
        const obstructed = !points;
        if (!points) {
          const a = lead(wire.from), b = lead(wire.to), y = Math.min(a.y, b.y) - pitch;
          points = simplify([wire.from, a, { x: a.x, y }, { x: b.x, y }, b, wire.to]);
        }
        result.set(wire.key, { points, path: drawPath(points, previous), obstructed });
      }
      return result;
    }
    function cableNumber2(index) {
      return "C" + (index + 1);
    }
    function cableStrokes2(style, selected) {
      const strokes = [{ color: "#fbfcfc", width: selected ? 6.5 : 5.5 }];
      if (style.outline) strokes.push({ color: "#69727a", width: selected ? 4.7 : 3.6 });
      strokes.push({ color: style.color, width: selected ? 3.1 : 2 });
      return strokes;
    }
    globalThis.QnexCableRouting = { routeTopology: routeTopology2, cableNumber: cableNumber2, cableStrokes: cableStrokes2 };
  })();

  // src/components/TopologyDiagram.jsx
  var { routeTopology, cableNumber, cableStrokes } = globalThis.QnexCableRouting;
  var { cableStyle } = globalThis.QnexWiring;
  var inks = { signal: "#a64a19", node: "#253c4a" };
  var icons = {
    camera: "M1 5h15v12H1z M16 9l6-4v12l-6-4",
    switch: "M1 6h21v12H1z M5 10v3m4-3v3m4-3v3m4-3v3",
    display: "M1 3h21v14H1z M11 17v4m-5 0h10",
    audio: "M2 9h4l5-5v15l-5-5H2z M15 7q5 5 0 10",
    device: "M2 5h19v14H2z M5 10h9m-9 4h5"
  };
  var iconFor = (d) => d.modelId === "site.switch" ? "switch" : {
    teacher: "camera",
    student: "camera",
    display: "display",
    ifp: "display",
    speaker: "audio",
    s210: "audio"
  }[d.role] || "device";
  var chipY = (i) => 56 + Math.floor(i / 2) * 36;
  var cameraLabel = (d, label) => d.role === "teacher" ? label("\u6559\u5E08\u6444\u50CF\u673A", "Teacher camera") : d.role === "student" ? label("\u5B66\u751F\u6444\u50CF\u673A ", "Student camera ") + (d.legacyId || "").split("-").pop() : null;
  var portId = (end) => JSON.stringify([end.instanceId, end.portKey]);
  var short = (s, n) => s.length > n ? s.slice(0, n - 1) + "\u2026" : s;
  async function exportDiagram(svg, format, title) {
    const copy2 = svg.cloneNode(true);
    const { width: width3, height: height3 } = svg.viewBox.baseVal;
    copy2.setAttribute("width", width3);
    copy2.setAttribute("height", height3);
    copy2.removeAttribute("class");
    copy2.removeAttribute("id");
    copy2.removeAttribute("style");
    const file = new Blob([new XMLSerializer().serializeToString(copy2)], { type: "image/svg+xml;charset=utf-8" });
    const vectorURL = URL.createObjectURL(file);
    let rasterURL;
    try {
      let url = vectorURL;
      if (format === "png") {
        const img = new Image();
        img.src = vectorURL;
        await img.decode();
        const scale = Math.min(2, 4096 / Math.max(width3, height3));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(width3 * scale));
        canvas.height = Math.max(1, Math.round(height3 * scale));
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
        if (!blob) throw new Error("PNG export failed");
        rasterURL = URL.createObjectURL(blob);
        url = rasterURL;
      }
      const a = document.createElement("a");
      a.href = url;
      a.download = (title || "LCS") + "-topology." + format;
      a.click();
    } finally {
      setTimeout(() => {
        URL.revokeObjectURL(vectorURL);
        if (rasterURL) URL.revokeObjectURL(rasterURL);
      }, 2e3);
    }
  }
  function TopologyDiagram({ project, device, selectDevice, route, selectCable, flow, selectFlow, mutate, locate, addSwitch, connectPorts, showDetails, toggleDetails, showOverview, zh, onError }) {
    const label = (cn, en) => zh ? cn : en;
    const [all, setAll] = React.useState(!project.physicalConnections.length);
    const [start, setStart] = React.useState(null);
    const [notice, setNotice] = React.useState("");
    const [columns, setColumns] = React.useState(3);
    const viewport = React.useRef(null);
    React.useEffect(() => {
      const observer = new ResizeObserver(([entry]) => {
        if (!entry.contentRect.width) return;
        setColumns(Math.max(1, Math.min(3, Math.floor((entry.contentRect.width + 12) / 282))));
      });
      observer.observe(viewport.current);
      return () => observer.disconnect();
    }, []);
    const [layer, setLayer] = React.useState("physical");
    const [drag, setDrag] = React.useState(null);
    const svg = React.useRef(null), graph = React.useRef(null), gesture = React.useRef(null);
    const portsByDevice = React.useMemo(() => new Map(project.devices.map((d) => [d.instanceId, instancePorts(d)])), [project.devices]);
    const cables = project.physicalConnections, flows = project.signalFlows;
    const showPorts = layer !== "signal", showSignals = layer !== "physical";
    const banks = new Map(project.devices.map((d) => [d.instanceId, showPorts ? portsByDevice.get(d.instanceId).map((port) => ({ port })) : []]));
    const connections = [];
    function addWire(record, i, logical) {
      const key2 = logical ? "S" + (i + 1) : cableNumber(i);
      function terminal(end) {
        const bank = banks.get(end.instanceId);
        let index = logical ? -1 : bank.findIndex((cell) => cell.port && cell.port.portKey === end.portKey);
        if (index < 0) index = bank.push({ label: logical ? record.signalType || label("\u4FE1\u53F7", "Signal") : label("\u7AEF\u53E3\u5F85\u5B9A", "TBD") }) - 1;
        bank[index].key = key2;
        return { id: end.instanceId, index };
      }
      connections.push({ record, key: key2, logical, from: terminal(record.from), to: terminal(record.to) });
    }
    if (showPorts) cables.forEach((c, i) => addWire(c, i, false));
    if (showSignals) flows.forEach((f, i) => addWire(f, i, true));
    const heightOf = (id) => Math.max(cardHeight, 60 + Math.ceil(banks.get(id).length / 2) * 36);
    const layout = automaticLayout(project, heightOf, columns);
    const positions = new Map(project.devices.map((d) => [d.instanceId, d.topologyPosition || layout.get(d.instanceId)]));
    const wired = new Set([...cables, ...flows].flatMap((c) => [c.from.instanceId, c.to.instanceId]));
    const busy = new Map(cables.flatMap((c) => [c.from, c.to].map((end) => [portId(end), c])));
    const startPort = start && portsByDevice.get(start.instanceId)?.find((p) => p.portKey === start.portKey);
    const pairing = startPort && !busy.has(portId(start));
    const compatible = (id, port) => canPairPorts(start.instanceId, startPort, id, port);
    const devices = pairing ? project.devices.filter((d) => d.instanceId === start.instanceId || portsByDevice.get(d.instanceId).some((p) => compatible(d.instanceId, p) && !busy.has(portId({ instanceId: d.instanceId, portKey: p.portKey })))) : project.devices.filter((d) => all || !wired.size || wired.has(d.instanceId) || d.instanceId === device?.instanceId);
    if (pairing) {
      const priority = (d) => d.instanceId === start.instanceId ? 0 : d.modelId === "site.switch" ? 1 : 2;
      const choices = [...devices].sort((a, b) => priority(a) - priority(b));
      const compact = automaticLayout({ devices: choices, physicalConnections: [], signalFlows: [] }, heightOf, columns);
      for (const [id, pos] of compact) positions.set(id, pos);
    }
    const visiblePosition = (id) => drag?.id === id ? drag.position : positions.get(id);
    const boxes = devices.map((d) => ({ ...visiblePosition(d.instanceId), width: cardWidth, height: heightOf(d.instanceId) }));
    const geometry = React.useMemo(() => {
      function socket({ id, index }) {
        const p = visiblePosition(id), right = index % 2 === 1;
        return { x: p.x + (right ? cardWidth : 0), y: p.y + chipY(index) + 15, side: right ? 1 : -1 };
      }
      return pairing ? /* @__PURE__ */ new Map() : routeTopology(boxes, connections.map((c) => ({
        key: c.key,
        from: socket(c.from),
        to: socket(c.to)
      })));
    }, [project, columns, layer, drag, all, pairing, device?.instanceId]);
    const points = [...geometry.values()].flatMap((r) => r.points);
    const xs = [...boxes.map((b) => b.x), ...points.map((p) => p.x)], ys = [...boxes.map((b) => b.y), ...points.map((p) => p.y)];
    const minX = xs.length ? Math.min(...xs) : 0, minY = ys.length ? Math.min(...ys) : 0;
    const maxX = Math.max(minX, ...boxes.map((b) => b.x + b.width), ...xs);
    const maxY = Math.max(minY, ...boxes.map((b) => b.y + b.height), ...ys);
    const width3 = Math.max(390, maxX - minX + 52);
    const legend = /* @__PURE__ */ new Map();
    if (showPorts) for (const cable of cables) {
      const style = cableStyle(cable.medium);
      legend.set(style.id, style);
    }
    if (showSignals && flows.length) legend.set("signal", {
      id: "signal",
      label: label("\u903B\u8F91\u4FE1\u53F7\u65B9\u5411", "Signal direction"),
      color: inks.signal
    });
    const legendColumns = Math.max(1, Math.floor((width3 - 44) / 165));
    const graphTop = 75 + Math.ceil(legend.size / legendColumns) * 22;
    const footerY = graphTop + maxY - minY + 27;
    const compactRegister = width3 < 650, rowHeight = compactRegister ? 53 : 37;
    const height3 = footerY + 30 + (showPorts ? cables.length * rowHeight : 0);
    const endpointName = (end, compact = false) => {
      const d = project.devices.find((d2) => d2.instanceId === end.instanceId);
      const camera = cameraLabel(d, label);
      let name = audioText(d.legacyId || d.instanceId);
      if (camera) name = getDeviceModel(d.modelId).label + " \xB7 " + camera;
      if (d.role === "ifp") name = label("\u524D\u65B9\u4E92\u52A8\u5C4F", "Front IFP") + " \xB7 " + name;
      if (d.modelId === "qnex.lcs810-gen2" || d.modelId === "qnex.ndp600") name = getDeviceModel(d.modelId).label;
      return (compact ? short(name, 22) : name) + " / " + (end.portKey || "\u2014");
    };
    function estimatedLength(cable) {
      const route2 = project.cableRoutes.find((r) => r.connectionId === cable.connectionId);
      const report = route2 && routeReport(project, route2);
      if (report?.confirmed) return label("\u8DEF\u5F84 ", "Path ") + Number(report.lengthM.toFixed(3)) + " m   \xB7   " + label("\u542B\u9884\u7559 ", "Including reserve ") + Number(report.estimatedM.toFixed(3)) + " m";
      return route2 && route2.status !== "unplanned" ? label("\u8DEF\u5F84\u5F85\u590D\u6838", "Path needs review") : label("\u8DEF\u5F84\u672A\u89C4\u5212", "Path unplanned");
    }
    function cancelPairing() {
      setStart(null);
      setNotice("");
    }
    React.useEffect(() => {
      if (!start) return;
      const escape = (e) => {
        if (e.key === "Escape") cancelPairing();
      };
      window.addEventListener("keydown", escape);
      return () => window.removeEventListener("keydown", escape);
    }, [start]);
    function pickPort(id, port) {
      const end = { instanceId: id, portKey: port.portKey };
      if (pairing && portId(start) === portId(end)) {
        cancelPairing();
        return;
      }
      const cable = busy.get(portId(end));
      if (cable) {
        if (!pairing) selectCable(cable.connectionId);
        setNotice(label("\u6B64\u7AEF\u53E3\u5DF2\u8FDE\u63A5\uFF1A", "Already connected: ") + endpointName(cable.from) + " \u2014 " + endpointName(cable.to));
        return;
      }
      if (!pairing) {
        setStart(end);
        setNotice("");
        selectDevice(id);
        return;
      }
      if (!compatible(id, port)) {
        setNotice(label("\u8BF7\u9009\u62E9\u53E6\u4E00\u53F0\u8BBE\u5907\u4E0A\u9AD8\u4EAE\u7684\u517C\u5BB9\u7AEF\u53E3\u3002", "Choose a highlighted compatible port on another device."));
        return;
      }
      if (connectPorts(start, end, startPort.medium)) {
        setStart(null);
        setNotice(label("\u5DF2\u8FDE\u63A5 ", "Connected ") + endpointName(start) + " \u2014 " + endpointName(end));
      }
    }
    function portChip(d, port, i, wireNumber) {
      const id = d.instanceId, end = { instanceId: id, portKey: port.portKey };
      const occupied = busy.has(portId(end)), selected = pairing && portId(start) === portId(end);
      const available = pairing && !occupied && compatible(id, port);
      const muted = pairing && !available && !selected;
      const x = i % 2 ? 121 : 9, y = chipY(i), dot = i % 2 ? 89 : 11;
      const ink = selected ? "#ffffff" : muted ? "#66777b" : occupied ? "#345d74" : "#144f55";
      const name = port.portKey.replace(/^hdmi-(in|out)-(\d+)$/i, (_, dir, n) => "HDMI " + dir.toUpperCase() + " " + n);
      const caption = deviceName(d) + " / " + name + (occupied ? label("\uFF0C\u5DF2\u8FDE\u63A5", ", connected") : "");
      return /* @__PURE__ */ React.createElement(
        "g",
        {
          key: port.portKey,
          "data-port": port.portKey,
          "data-occupied": occupied,
          transform: "translate(" + x + " " + y + ")",
          role: "button",
          tabIndex: "0",
          "aria-pressed": !!selected,
          "aria-label": caption,
          className: "topo-port",
          onPointerDown: (e) => e.stopPropagation(),
          onClick: (e) => {
            e.stopPropagation();
            pickPort(id, port);
          },
          onKeyDown: (e) => {
            if (e.key === "Escape") return;
            e.stopPropagation();
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              pickPort(id, port);
            }
          }
        },
        /* @__PURE__ */ React.createElement("title", null, caption + " \xB7 " + port.medium),
        /* @__PURE__ */ React.createElement(
          "rect",
          {
            width: "100",
            height: "30",
            rx: "6",
            fill: selected ? "#136660" : available ? "#e0f5ed" : occupied ? "#eaf1f6" : "#f3f8f8",
            stroke: selected || available ? "#16816a" : muted ? "#dce4e4" : "#91acb0",
            strokeWidth: available || selected ? 2 : 1
          }
        ),
        occupied && /* @__PURE__ */ React.createElement("path", { d: i % 2 ? "M89 15h20" : "M11 15H-9", stroke: cableStyle(port.medium).color, strokeWidth: "2" }),
        /* @__PURE__ */ React.createElement("circle", { cx: dot, cy: "15", r: "3.6", fill: occupied ? cableStyle(port.medium).color : selected ? "white" : "none", stroke: ink }),
        /* @__PURE__ */ React.createElement("text", { x: i % 2 ? 43 : 57, y: wireNumber ? 13 : 19, textAnchor: "middle", fill: ink, fontSize: "12", fontWeight: "600" }, short(name, 12)),
        wireNumber && /* @__PURE__ */ React.createElement("text", { x: i % 2 ? 43 : 57, y: "25", textAnchor: "middle", fill: "#314655", fontSize: "10", fontWeight: "700" }, wireNumber)
      );
    }
    function savePosition(id, p) {
      mutate((next) => {
        if (next.schemaVersion !== "1.3.0") next.schemaVersion = "1.2.0";
        next.devices.find((d) => d.instanceId === id).topologyPosition = { x: Math.round(p.x), y: Math.round(p.y) };
      });
    }
    function pointerDown(event, id) {
      if (pairing || event.button !== 0 || !event.isPrimary) return;
      const target = event.currentTarget;
      const inverse = graph.current.getScreenCTM().inverse();
      const start2 = new DOMPoint(event.clientX, event.clientY).matrixTransform(inverse);
      gesture.current = { id, origin: positions.get(id), start: start2, inverse, pointer: event.pointerId };
      target.setPointerCapture(event.pointerId);
      selectDevice(id);
    }
    function offset(event, g) {
      const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(g.inverse);
      return { x: g.origin.x + point.x - g.start.x, y: g.origin.y + point.y - g.start.y };
    }
    function pointerMove(event) {
      const g = gesture.current;
      if (g && g.pointer === event.pointerId) setDrag({ id: g.id, position: offset(event, g) });
    }
    function finish(event, save) {
      const g = gesture.current;
      if (!g || g.pointer !== event.pointerId) return;
      gesture.current = null;
      setDrag(null);
      const pos = offset(event, g);
      if (save && Math.hypot(pos.x - g.origin.x, pos.y - g.origin.y) > 2) savePosition(g.id, pos);
    }
    function edge({ record, key: key2, logical }) {
      const id = logical ? record.flowId : record.connectionId;
      const selected = logical ? flow?.flowId === id : route?.connectionId === id;
      const style = logical ? null : cableStyle(record.medium);
      const color = logical ? inks.signal : style.color;
      const name = logical ? record.signalType || record.flowId : style.label;
      const { path } = geometry.get(key2);
      const click = () => logical ? selectFlow(id) : selectCable(id);
      return /* @__PURE__ */ React.createElement("g", { key: key2, "data-wire-number": key2, "data-edge": id, "data-kind": logical ? "signal" : "physical", "data-medium": style?.id, onClick: click, style: { cursor: "pointer" } }, /* @__PURE__ */ React.createElement("title", null, key2 + " \xB7 " + name + " \xB7 " + endpointName(record.from) + (logical ? " \u2192 " : " \u2014 ") + endpointName(record.to) + " \xB7 " + id), /* @__PURE__ */ React.createElement("path", { d: path, stroke: "transparent", strokeWidth: "15", fill: "none" }), logical ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("path", { d: path, stroke: "#fbfcfc", strokeWidth: selected ? 6.5 : 5.5, fill: "none" }), /* @__PURE__ */ React.createElement("path", { d: path, stroke: color, strokeWidth: selected ? 3.1 : 2, fill: "none", strokeDasharray: "5 4", markerEnd: "url(#signal-arrow)" })) : cableStrokes(style, selected).map((stroke, i) => /* @__PURE__ */ React.createElement("path", { key: i, d: path, stroke: stroke.color, strokeWidth: stroke.width, fill: "none" })));
    }
    return /* @__PURE__ */ React.createElement("section", { className: "topo-diagram" }, /* @__PURE__ */ React.createElement("div", { className: "eng-section-title" }, /* @__PURE__ */ React.createElement("div", { className: "topo-heading" }, /* @__PURE__ */ React.createElement("h2", null, showPorts ? label("\u8BBE\u5907\u7AEF\u53E3\u56FE", "Device port diagram") : label("\u903B\u8F91\u4FE1\u53F7\u56FE", "Signal flow diagram")), showOverview && /* @__PURE__ */ React.createElement("button", { type: "button", className: "topo-back", onClick: showOverview }, /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, "\u2190 "), label("\u8FD4\u56DE\u63A5\u7EBF\u603B\u89C8", "Back to wiring overview"))), /* @__PURE__ */ React.createElement("div", { className: "eng-inline" }, ["svg", "png"].map((format) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: format,
        id: "export-topology-" + format,
        disabled: !!pairing,
        onClick: () => exportDiagram(svg.current, format, project.source.snapshot.projectTitle).catch((e) => onError(e.message))
      },
      label("\u5BFC\u51FA ", "Export ") + format.toUpperCase()
    )))), /* @__PURE__ */ React.createElement("div", { className: "eng-inline topo-options" }, /* @__PURE__ */ React.createElement("select", { "aria-label": label("\u8FDE\u7EBF\u56FE\u5C42", "Connection layer"), id: "topology-layer", value: layer, onChange: (e) => {
      cancelPairing();
      setLayer(e.target.value);
    } }, [["both", "\u7269\u7406\u7EBF\u4E0E\u4FE1\u53F7", "Cables and signals"], ["physical", "\u7269\u7406\u7EBF", "Physical cables"], ["signal", "\u903B\u8F91\u4FE1\u53F7", "Logical signals"]].map(([key2, cn, en]) => /* @__PURE__ */ React.createElement("option", { key: key2, value: key2 }, label(cn, en)))), /* @__PURE__ */ React.createElement("label", null, /* @__PURE__ */ React.createElement("input", { type: "checkbox", id: "topology-all", checked: all, onChange: (e) => setAll(e.target.checked) }), label("\u663E\u793A\u5168\u90E8\u8BBE\u5907", "All devices")), /* @__PURE__ */ React.createElement("button", { id: "topology-auto", onClick: () => mutate((p) => {
      for (const d of p.devices) delete d.topologyPosition;
    }) }, label("\u81EA\u52A8\u5E03\u5C40", "Auto layout")), /* @__PURE__ */ React.createElement("button", { id: "topology-add-switch", onClick: () => {
      setNotice("");
      addSwitch();
    } }, label("\u6DFB\u52A0\u4EA4\u6362\u673A", "Add switch")), /* @__PURE__ */ React.createElement("button", { id: "topology-details", "aria-expanded": showDetails, onClick: toggleDetails }, label("\u7EBF\u7F06\u4E0E\u4FE1\u53F7\u8BE6\u60C5", "Cable and signal details"))), showPorts && /* @__PURE__ */ React.createElement("div", { className: "topo-prompt" }, /* @__PURE__ */ React.createElement("span", { role: "status" }, notice || (pairing ? endpointName(start) + label(" \u5DF2\u9009\uFF0C\u8BF7\u70B9\u76EE\u6807\u8BBE\u5907\u7684\u9AD8\u4EAE\u7AEF\u53E3\u3002", " selected. Choose a highlighted destination port.") : label("\u70B9\u4E00\u4E2A\u8BBE\u5907\u7AEF\u53E3\uFF0C\u518D\u70B9\u53E6\u4E00\u53F0\u8BBE\u5907\u7684\u7AEF\u53E3\u63A5\u7EBF\u3002", "Click a device port, then a port on another device to connect."))), pairing && /* @__PURE__ */ React.createElement("button", { onClick: cancelPairing }, label("\u53D6\u6D88\u63A5\u7EBF", "Cancel connection"))), [...geometry.values()].some((r) => r.obstructed) && /* @__PURE__ */ React.createElement("p", { className: "eng-note", role: "status" }, label("\u90E8\u5206\u7AEF\u53E3\u5468\u56F4\u7684\u7A7A\u95F4\u4E0D\u8DB3\u3002\u8BF7\u79FB\u5F00\u76F8\u90BB\u8BBE\u5907\uFF0C\u6216\u70B9\u300C\u81EA\u52A8\u5E03\u5C40\u300D\u91CD\u65B0\u6392\u7EBF\u3002", "Some ports need more space. Move nearby devices apart or choose Auto layout.")), /* @__PURE__ */ React.createElement("div", { className: "topo-scroll", ref: viewport }, /* @__PURE__ */ React.createElement(
      "svg",
      {
        id: "topology-svg",
        ref: svg,
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 " + width3 + " " + height3,
        style: { maxWidth: width3 },
        fontFamily: "Segoe UI, Microsoft YaHei, sans-serif",
        role: "group",
        "aria-label": label("\u7CFB\u7EDF\u62D3\u6251\u56FE", "System topology")
      },
      /* @__PURE__ */ React.createElement("title", null, project.source.snapshot.projectTitle + " \xB7 " + label("\u7CFB\u7EDF\u62D3\u6251", "Topology")),
      /* @__PURE__ */ React.createElement("defs", null, /* @__PURE__ */ React.createElement("marker", { id: "signal-arrow", viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "5", markerHeight: "5", orient: "auto-start-reverse" }, /* @__PURE__ */ React.createElement("path", { d: "M0 0 L10 5 L0 10z", fill: inks.signal }))),
      /* @__PURE__ */ React.createElement("g", { id: "topology-drawing" }, /* @__PURE__ */ React.createElement("rect", { width: width3, height: footerY - 12, fill: "#fbfcfc" }), /* @__PURE__ */ React.createElement("text", { x: "22", y: "26", fill: inks.node, fontWeight: "650", fontSize: "16" }, short(project.source.snapshot.projectTitle || "LCS", 38)), Array.from(legend.values(), (style, i) => {
        const signal = style.id === "signal";
        const name = style.custom ? short(style.label, 12) + label("\uFF08\u672A\u6307\u5B9A\u8272\uFF09", " (unassigned)") : style.label;
        return /* @__PURE__ */ React.createElement("g", { key: style.id, "data-legend": style.id, transform: "translate(" + (22 + i % legendColumns * 165) + " " + (48 + Math.floor(i / legendColumns) * 22) + ")" }, /* @__PURE__ */ React.createElement("title", null, style.label), style.outline && /* @__PURE__ */ React.createElement("path", { d: "M0 0h22", stroke: "#69727a", strokeWidth: "4.6" }), /* @__PURE__ */ React.createElement("path", { d: "M0 0h22", stroke: style.color, strokeWidth: signal ? 2 : 3, strokeDasharray: signal ? "5 4" : void 0, markerEnd: signal ? "url(#signal-arrow)" : void 0 }), /* @__PURE__ */ React.createElement("text", { x: "30", y: "4", fill: inks.node, fontSize: "12" }, name));
      }), /* @__PURE__ */ React.createElement("g", { ref: graph, transform: "translate(" + (26 - minX) + " " + (graphTop - minY) + ")" }, !pairing && connections.map(edge), devices.map((d) => {
        const pos = visiblePosition(d.instanceId), selected = d.instanceId === device?.instanceId;
        const portList = portsByDevice.get(d.instanceId), ports = portList.map((p) => p.portKey).join(" \xB7 ");
        return /* @__PURE__ */ React.createElement(
          "g",
          {
            key: d.instanceId,
            "data-device": d.instanceId,
            transform: "translate(" + pos.x + " " + pos.y + ")",
            tabIndex: "0",
            style: { touchAction: "none", cursor: "grab" },
            "aria-label": deviceName(d),
            onPointerDown: (e) => pointerDown(e, d.instanceId),
            onPointerMove: pointerMove,
            onPointerUp: (e) => finish(e, true),
            onPointerCancel: (e) => finish(e, false),
            onKeyDown: (e) => {
              const step = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[e.key];
              if (step) {
                e.preventDefault();
                selectDevice(d.instanceId);
                savePosition(d.instanceId, { x: pos.x + step[0], y: pos.y + step[1] });
              }
              if (e.key === "Enter") selectDevice(d.instanceId);
            }
          },
          /* @__PURE__ */ React.createElement("title", null, deviceName(d) + " \xB7 " + d.instanceId + (ports ? " \xB7 " + ports : "")),
          /* @__PURE__ */ React.createElement("rect", { width: cardWidth, height: heightOf(d.instanceId), rx: "9", fill: "white", stroke: selected ? "#187e75" : "#a4b9bc", strokeWidth: selected ? 2.5 : 1.4 }),
          /* @__PURE__ */ React.createElement("rect", { x: "12", y: "14", width: "35", height: "35", rx: "8", fill: "#e4f2f0" }),
          /* @__PURE__ */ React.createElement("path", { d: icons[iconFor(d)], transform: "translate(18 21)", stroke: "#24665e", strokeWidth: "1.6", strokeLinejoin: "round", fill: "none" }),
          /* @__PURE__ */ React.createElement("text", { x: "56", y: "24", fill: inks.node, fontSize: "16", fontWeight: "650" }, short(d.role === "ifp" ? label("\u524D\u65B9\u4E92\u52A8\u5C4F \xB7 IFP", "Front IFP") : d.modelId === "site.switch" ? label("\u4EA4\u6362\u673A", "Network switch") : audioText(getDeviceModel(d.modelId).label), 20)),
          /* @__PURE__ */ React.createElement("text", { x: "56", y: "44", fill: "#4c6571", fontSize: "12" }, short(cameraLabel(d, label) || audioText(d.legacyId || d.instanceId), 26)),
          banks.get(d.instanceId).map((cell, i) => cell.port ? portChip(d, cell.port, i, cell.key) : /* @__PURE__ */ React.createElement("g", { key: cell.key + "-" + i, transform: "translate(0 " + (chipY(i) + 15) + ")" }, /* @__PURE__ */ React.createElement("path", { d: i % 2 ? "M188 0H230" : "M0 0H42", stroke: inks.node, strokeDasharray: "3 2" }), /* @__PURE__ */ React.createElement("text", { x: i % 2 ? 183 : 47, y: "4", textAnchor: i % 2 ? "end" : "start", fill: inks.node, fontSize: "11" }, cell.key + " " + short(cell.label, 10)))),
          !banks.get(d.instanceId).length && /* @__PURE__ */ React.createElement("text", { x: "14", y: "65", fill: "#536a73", fontSize: "12" }, short(ports || label("\u53EF\u5728\u5DE5\u7A0B\u5E03\u7EBF\u4E2D\u6DFB\u52A0\u7AEF\u53E3", "Add ports in engineering"), 32))
        );
      }))),
      /* @__PURE__ */ React.createElement("rect", { x: "0", y: footerY - 12, width: width3, height: height3 - footerY + 12, fill: "#fbfcfc" }),
      /* @__PURE__ */ React.createElement("path", { d: "M22 " + (footerY - 11) + " H" + (width3 - 22), stroke: "#d5e2e2" }),
      /* @__PURE__ */ React.createElement("text", { x: "22", y: footerY + 5, fill: inks.node, fontSize: "12", fontWeight: "650" }, label("\u7269\u7406\u7EBF\u7F06", "Physical cables") + " " + cables.length + "   \xB7   " + label("\u903B\u8F91\u4FE1\u53F7\u6D41", "Signal flows") + " " + flows.length),
      showPorts && cables.map((c, i) => {
        return /* @__PURE__ */ React.createElement("g", { key: c.connectionId, transform: "translate(22 " + (footerY + 24 + i * rowHeight) + ")" }, /* @__PURE__ */ React.createElement("title", null, c.connectionId + " \xB7 " + endpointName(c.from) + " \u2014 " + endpointName(c.to)), /* @__PURE__ */ React.createElement("text", { fill: "#405d66", fontSize: "11" }, cableNumber(i) + "   " + endpointName(c.from, true), /* @__PURE__ */ React.createElement("tspan", { x: compactRegister ? 18 : void 0, dy: compactRegister ? 15 : 0 }, " \u2014 " + endpointName(c.to, true) + "   " + short(c.medium, 12))), /* @__PURE__ */ React.createElement("text", { y: compactRegister ? 30 : 15, fill: "#176565", fontSize: "11" }, estimatedLength(c)));
      })
    )), !pairing && /* @__PURE__ */ React.createElement("div", { className: "topo-paper" }, /* @__PURE__ */ React.createElement(
      "svg",
      {
        className: "topo-paper-graph",
        viewBox: "0 0 " + width3 + " " + (footerY - 12),
        xmlns: "http://www.w3.org/2000/svg",
        fontFamily: "Segoe UI, Microsoft YaHei, sans-serif"
      },
      /* @__PURE__ */ React.createElement("use", { href: "#topology-drawing" })
    ), connections.length > 0 && /* @__PURE__ */ React.createElement("section", { className: "topo-paper-list" }, /* @__PURE__ */ React.createElement("h2", null, project.source.snapshot.projectTitle + " \xB7 " + label("\u63A5\u7EBF\u660E\u7EC6", "Connection list")), /* @__PURE__ */ React.createElement("table", null, /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", null, [label("\u7F16\u53F7", "ID"), label("\u7C7B\u578B", "Type"), label("\u8D77\u70B9\u7AEF\u53E3", "From"), label("\u7EC8\u70B9\u7AEF\u53E3", "To"), label("\u73B0\u573A\u8DEF\u5F84", "Site route")].map((h) => /* @__PURE__ */ React.createElement("th", { key: h }, h)))), /* @__PURE__ */ React.createElement("tbody", null, connections.map(({ key: key2, record, logical }) => /* @__PURE__ */ React.createElement("tr", { key: key2 }, /* @__PURE__ */ React.createElement("th", null, key2), /* @__PURE__ */ React.createElement("td", null, logical ? record.signalType : cableStyle(record.medium).label), /* @__PURE__ */ React.createElement("td", null, endpointName(record.from)), /* @__PURE__ */ React.createElement("td", null, endpointName(record.to)), /* @__PURE__ */ React.createElement("td", null, logical ? "\u2014" : estimatedLength(record)))))))), device && /* @__PURE__ */ React.createElement("details", { className: "topo-inspector" }, /* @__PURE__ */ React.createElement("summary", null, label("\u8BBE\u5907\u8BE6\u60C5", "Device details")), /* @__PURE__ */ React.createElement("label", null, label("\u8BBE\u5907\u5B9E\u4F8B", "Device instance"), /* @__PURE__ */ React.createElement(
      "select",
      {
        id: "topology-device",
        value: device.instanceId,
        onChange: (e) => {
          selectDevice(e.target.value);
          if (!wired.has(e.target.value)) setAll(true);
        }
      },
      project.devices.map((d) => /* @__PURE__ */ React.createElement("option", { key: d.instanceId, value: d.instanceId }, deviceName(d)))
    )), /* @__PURE__ */ React.createElement("p", null, device.instanceId), /* @__PURE__ */ React.createElement("p", null, instancePorts(device).map((p) => p.portKey + " (" + p.medium + ")").join(" \xB7 ") || label("\u7AEF\u53E3\u5F85\u767B\u8BB0", "Ports pending")), /* @__PURE__ */ React.createElement("button", { id: "topology-locate", onClick: locate }, label("\u5728\u5DE5\u7A0B\u56FE\u5B9A\u4F4D\u8BBE\u5907", "Locate in engineering"))));
  }

  // src/components/TopologySignals.jsx
  var idOf = (d) => audioText(d.legacyId || d.instanceId);
  function portLabel(project, end) {
    const device = project.devices.find((d) => d.instanceId === end.instanceId);
    return (device ? idOf(device) : end.instanceId) + " / " + (end.portKey || "\u2014");
  }
  var types = ["Video", "Audio", "Control", "Data", "PoE"];
  function TopologySignals({ project, flow, setFlowId, connection, mutate, freshId: freshId2, zh }) {
    const label = (cn, en) => zh ? cn : en;
    const cables = new Map(project.physicalConnections.map((c) => [c.connectionId, c]));
    const [ids, setIds] = React.useState(flow ? flow.connectionIds : connection ? [connection.connectionId] : []);
    const first = cables.get(ids[0]);
    const [reverse, setReverse] = React.useState(Boolean(flow && first && samePort(flow.from, first.to)));
    const [type, setType] = React.useState(flow?.signalType || (flow ? "" : "Video"));
    const start = first && (reverse ? first.to : first.from);
    const end = start && followCables(cables, ids, start);
    const nextCables = end ? [...cables.values()].filter((c) => !ids.includes(c.connectionId) && (c.from.instanceId === end.instanceId || c.to.instanceId === end.instanceId)) : [];
    const describe = (c) => portLabel(project, c.from) + " \u2194 " + portLabel(project, c.to);
    function endpointDirection(port) {
      const device = project.devices.find((d) => d.instanceId === port.instanceId);
      return instancePorts(device).find((p) => p.portKey === port.portKey)?.direction;
    }
    const unassigned = ids.some((id) => {
      const c = cables.get(id);
      return !c?.from.portKey || !c.to.portKey;
    });
    const backwards = start && end && !followCables(cables, ids, start, (from, to) => endpointDirection(from) !== "in" && endpointDirection(to) !== "out");
    function save() {
      const flowId = flow?.flowId || freshId2("flow");
      if (mutate((p) => {
        if (p.schemaVersion !== "1.3.0") p.schemaVersion = "1.2.0";
        const next = { ...flow, flowId, signalType: type.trim(), from: { ...start }, to: { ...end }, connectionIds: [...ids] };
        const idx = p.signalFlows.findIndex((f) => f.flowId === flowId);
        if (idx < 0) p.signalFlows.push(next);
        else p.signalFlows[idx] = next;
      })) setFlowId(flowId);
    }
    return /* @__PURE__ */ React.createElement("section", { className: "eng-stack" }, /* @__PURE__ */ React.createElement("h2", null, label("\u903B\u8F91\u4FE1\u53F7\u6D41", "Logical signal flows")), /* @__PURE__ */ React.createElement("label", null, label("\u4FE1\u53F7\u6D41", "Signal flow"), /* @__PURE__ */ React.createElement("select", { id: "signal-select", value: flow?.flowId || "", onChange: (e) => setFlowId(e.target.value) }, /* @__PURE__ */ React.createElement("option", { value: "" }, label("\u65B0\u5EFA\u4FE1\u53F7\u6D41\u2026", "New signal flow\u2026")), project.signalFlows.map((f) => /* @__PURE__ */ React.createElement("option", { key: f.flowId, value: f.flowId }, f.signalType || f.flowId, " \xB7 ", portLabel(project, f.from), " \u2192 ", portLabel(project, f.to))))), /* @__PURE__ */ React.createElement("label", null, label("\u4FE1\u53F7\u7C7B\u578B", "Signal type"), /* @__PURE__ */ React.createElement("input", { id: "signal-type", list: "signal-types", value: type, onChange: (e) => setType(e.target.value) }), /* @__PURE__ */ React.createElement("datalist", { id: "signal-types" }, types.map((t) => /* @__PURE__ */ React.createElement("option", { key: t }, t)))), /* @__PURE__ */ React.createElement("label", null, label("\u7B2C\u4E00\u6BB5\u7269\u7406\u7EBF\u7F06", "First cable"), /* @__PURE__ */ React.createElement(
      "select",
      {
        id: "signal-first",
        value: first?.connectionId || "",
        onChange: (e) => {
          setIds(e.target.value ? [e.target.value] : []);
          setReverse(false);
        }
      },
      /* @__PURE__ */ React.createElement("option", { value: "" }, label("\u9009\u62E9\u7EBF\u7F06", "Choose cable")),
      [...cables.values()].map((c) => /* @__PURE__ */ React.createElement("option", { key: c.connectionId, value: c.connectionId }, describe(c)))
    )), first && /* @__PURE__ */ React.createElement("label", null, label("\u4FE1\u53F7\u65B9\u5411", "Signal direction"), /* @__PURE__ */ React.createElement(
      "select",
      {
        id: "signal-direction",
        value: reverse ? "reverse" : "forward",
        onChange: (e) => {
          setReverse(e.target.value === "reverse");
          setIds([first.connectionId]);
        }
      },
      [false, true].map((rev) => /* @__PURE__ */ React.createElement("option", { key: String(rev), value: rev ? "reverse" : "forward" }, portLabel(project, rev ? first.to : first.from), " \u2192 ", portLabel(project, rev ? first.from : first.to)))
    )), ids.length > 1 && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("ol", { className: "topo-segments" }, ids.map((id) => /* @__PURE__ */ React.createElement("li", { key: id }, describe(cables.get(id))))), /* @__PURE__ */ React.createElement("button", { onClick: () => setIds(ids.slice(0, -1)) }, label("\u79FB\u9664\u6700\u540E\u4E00\u6BB5", "Remove last segment"))), nextCables.length > 0 && /* @__PURE__ */ React.createElement("label", null, label("\u8FFD\u52A0\u4E0B\u4E00\u6BB5", "Append next cable"), /* @__PURE__ */ React.createElement("select", { id: "signal-next", value: "", onChange: (e) => setIds([...ids, e.target.value]) }, /* @__PURE__ */ React.createElement("option", { value: "" }, label("\u9009\u62E9\u540E\u7EED\u7EBF\u7F06", "Select next cable")), nextCables.map((c) => /* @__PURE__ */ React.createElement("option", { key: c.connectionId, value: c.connectionId }, describe(c))))), unassigned && /* @__PURE__ */ React.createElement("p", { className: "eng-note" }, label("\u5148\u4E3A\u6240\u9009\u7EBF\u7F06\u4E24\u7AEF\u5206\u914D\u7AEF\u53E3\u3002", "Assign the ports at both ends of each selected cable.")), backwards && /* @__PURE__ */ React.createElement("p", { className: "eng-note" }, label("\u65B9\u5411\u4E0E\u5DF2\u767B\u8BB0\u7684\u8F93\u5165\u6216\u8F93\u51FA\u7AEF\u53E3\u76F8\u53CD\u3002", "Direction conflicts with a registered input or output.")), /* @__PURE__ */ React.createElement("div", { className: "eng-inline" }, /* @__PURE__ */ React.createElement(
      "button",
      {
        id: "save-signal",
        disabled: !type.trim() || !start?.portKey || !end?.portKey || backwards || unassigned,
        onClick: save
      },
      flow ? label("\u66F4\u65B0\u4FE1\u53F7\u6D41", "Update signal flow") : label("\u6DFB\u52A0\u4FE1\u53F7\u6D41", "Add signal flow")
    ), flow && /* @__PURE__ */ React.createElement("button", { id: "delete-signal", onClick: () => {
      if (mutate((p) => {
        p.signalFlows = p.signalFlows.filter((f) => f.flowId !== flow.flowId);
      })) setFlowId("");
    } }, label("\u5220\u9664\u4FE1\u53F7\u6D41", "Remove signal flow"))));
  }

  // src/components/CableEditor.jsx
  function BendEditor({ point, unit, index, change, remove, zh }) {
    const factor = unit === "mm" ? 1e3 : 1;
    const [fields, setFields] = React.useState(() => scaledFields(point, factor));
    return /* @__PURE__ */ React.createElement("div", { className: "eng-bend" }, /* @__PURE__ */ React.createElement(
      Coordinates,
      {
        prefix: "bend-" + index,
        unit,
        label: (zh ? "\u8282\u70B9 " : "Node ") + (index + 1),
        value: fields,
        onChange: setFields
      }
    ), /* @__PURE__ */ React.createElement("button", { onClick: () => change(() => readFields(fields, factor)) }, zh ? "\u5E94\u7528" : "Apply"), /* @__PURE__ */ React.createElement("button", { onClick: remove, "aria-label": (zh ? "\u5220\u9664\u8282\u70B9 " : "Delete node ") + (index + 1) }, "\xD7"));
  }
  var issuesText = {
    port: ["\u7AEF\u53E3\u672A\u5206\u914D\u6216\u5C1A\u672A\u767B\u8BB0\u504F\u79FB", "Port unassigned or offset not surveyed"],
    room: ["\u7AEF\u53E3\u4E0D\u5728\u540C\u4E00\u623F\u95F4", "Endpoints belong to different rooms"],
    empty: ["\u5C1A\u672A\u89C4\u5212\u8DEF\u5F84", "No path planned"],
    zero: ["\u8DEF\u5F84\u603B\u957F\u4E3A\u96F6", "Zero-length path"],
    endpoint: ["\u8BBE\u5907\u7AEF\u53E3\u5DF2\u79FB\u52A8\uFF0C\u8BF7\u66F4\u65B0\u7AEF\u70B9\u5E76\u590D\u6838", "Endpoint moved. Realign and review the path"],
    bounds: ["\u5750\u6807\u8D85\u51FA\u623F\u95F4\u8303\u56F4", "Coordinate outside the room"],
    duplicate: ["\u540C\u4E00\u8FDE\u63A5\u6709\u591A\u6761\u8DEF\u5F84\uFF0C\u8BF7\u4FDD\u7559\u4E00\u6761", "Multiple routes for one connection"],
    overflow: ["\u957F\u5EA6\u8D85\u51FA\u6570\u503C\u8303\u56F4", "Length exceeds numeric range"],
    number: ["\u8BF7\u8F93\u5165\u6709\u6548\u6570\u503C", "Enter a finite number"],
    reserve: ["\u9884\u7559\u91CF\u987B\u4E3A\u975E\u8D1F\u6570", "Reserve must be non-negative"],
    portName: ["\u8BF7\u8F93\u5165\u7AEF\u53E3\u540D\u548C\u4ECB\u8D28", "Enter a port name and medium"],
    used: ["\u6B64\u8FDE\u63A5\u6709\u5173\u8054\u4FE1\u53F7\u6D41", "Connection is used by a signal flow"]
  };
  function CableEditor({ project, route, mutate, unit, zh, drawing, setDrawing }) {
    const factor = unit === "mm" ? 1e3 : 1;
    const report = routeReport(project, route);
    const modify = (fn) => mutate((p) => fn(p.cableRoutes.find((r) => r.routeId === route.routeId), p));
    const fmt = (value) => value == null ? "\u2014" : Number((value * factor).toFixed(3)) + " " + unit;
    const policy = route.reserve || noReserve;
    const [reserve, setReserve] = React.useState({ percent: String(policy.percent), fixed: String(policy.fixedM * factor), order: policy.order });
    const room = project.rooms.find((r) => r.roomId === route.roomId);
    const routingHeight = room.routingHeightM ?? room.interiorSizeM.height;
    const [height3, setHeight] = React.useState(String(routingHeight * factor));
    const [newBend, setNewBend] = React.useState(() => scaledFields(null, factor));
    const label = (cn, en) => zh ? cn : en;
    const hasPath = route.nodesM.length >= 2;
    const canAlign = report.endpoints.every(Boolean);
    function changeNodes(edit) {
      modify((r) => {
        edit(r.nodesM);
        r.status = "needs-review";
      });
    }
    return /* @__PURE__ */ React.createElement("section", { className: "eng-stack" }, /* @__PURE__ */ React.createElement("h2", null, label("\u8DEF\u5F84\u4E0E\u9884\u7559", "Path and reserve")), /* @__PURE__ */ React.createElement("output", { id: "route-status", "data-state": route.status }, route.status === "planned" && report.confirmed ? label("\u5DF2\u786E\u8BA4", "Confirmed") : route.status === "unplanned" ? label("\u672A\u89C4\u5212", "Unplanned") : label("\u5F85\u590D\u6838", "Needs review")), report.issues.length > 0 && /* @__PURE__ */ React.createElement("p", { className: "eng-note" }, report.issues.map((key2) => issuesText[key2][zh ? 0 : 1]).join(" \xB7 ")), report.repeated && /* @__PURE__ */ React.createElement("p", { className: "eng-note" }, label("\u6709\u91CD\u5408\u8282\u70B9\uFF0C\u76F8\u5E94\u6BB5\u6309 0 \u8BA1\u3002", "Coincident nodes contribute zero to their segment.")), /* @__PURE__ */ React.createElement("div", { className: "eng-inline" }, /* @__PURE__ */ React.createElement("button", { id: "align-route", disabled: !canAlign, onClick: () => modify((r, p) => alignRoute(p, r)) }, hasPath ? label("\u6309\u5F53\u524D\u7AEF\u53E3\u66F4\u65B0\u7AEF\u70B9", "Realign endpoints") : label("\u5B9A\u4F4D\u4E24\u7AEF\uFF0C\u5F00\u59CB\u5E03\u7EBF", "Locate endpoints and start")), hasPath && /* @__PURE__ */ React.createElement("button", { id: "clear-route", onClick: () => {
      if (modify((r) => {
        r.nodesM = [];
        r.status = "unplanned";
      })) setDrawing(false);
    } }, label("\u6E05\u9664\u8DEF\u5F84", "Clear path"))), hasPath && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "eng-inline" }, /* @__PURE__ */ React.createElement("label", null, label("\u5E73\u9762\u7ED8\u7EBF\u9AD8\u5EA6", "Plan drawing height"), " (", unit, ")", /* @__PURE__ */ React.createElement("input", { type: "number", id: "routing-height", step: "any", value: height3, onChange: (e) => setHeight(e.target.value) })), /* @__PURE__ */ React.createElement("button", { onClick: () => mutate((p) => {
      const value = Number(height3) / factor;
      if (!height3.trim() || !Number.isFinite(value) || value < 0 || value > room.interiorSizeM.height) throw new Error("bounds");
      p.rooms.find((r) => r.roomId === room.roomId).routingHeightM = value;
    }) }, label("\u5E94\u7528\u9AD8\u5EA6", "Apply height")), /* @__PURE__ */ React.createElement("button", { id: "draw-bends", "aria-pressed": drawing, onClick: () => setDrawing(!drawing) }, label("\u70B9\u5E73\u9762\u52A0\u8282\u70B9", "Draw bends on plan"))), drawing && /* @__PURE__ */ React.createElement("p", null, label("\u5728\u5E73\u9762\u56FE\u4F9D\u6B21\u70B9\u9009\u9014\u7ECF\u70B9\u3002\u65B0\u8282\u70B9\u63D2\u5728\u7EC8\u70B9\u4E4B\u524D\u3002", "Click the plan in travel order. New bends go before the endpoint."), " (", fmt(routingHeight), ")"), /* @__PURE__ */ React.createElement(Coordinates, { prefix: "new-bend", label: label("\u65B0\u8282\u70B9\u5750\u6807", "New bend"), unit, value: newBend, onChange: setNewBend }), /* @__PURE__ */ React.createElement("button", { id: "add-bend", onClick: () => changeNodes((nodes) => nodes.splice(-1, 0, readFields(newBend, factor))) }, label("\u6DFB\u52A0\u8282\u70B9", "Add bend")), route.nodesM.slice(1, -1).map((point, i) => /* @__PURE__ */ React.createElement(
      BendEditor,
      {
        key: i + "-" + JSON.stringify(point),
        point,
        index: i + 1,
        unit,
        zh,
        change: (read) => changeNodes((nodes) => {
          nodes[i + 1] = read();
        }),
        remove: () => changeNodes((nodes) => nodes.splice(i + 1, 1))
      }
    )), /* @__PURE__ */ React.createElement("button", { id: "confirm-route", disabled: report.issues.length > 0 || report.confirmed, onClick: () => {
      if (modify((r, p) => confirmRoute(p, r))) setDrawing(false);
    } }, label("\u786E\u8BA4\u5B9E\u9645\u8D70\u7EBF\u8DEF\u5F84", "Confirm routed path"))), /* @__PURE__ */ React.createElement("div", { className: "eng-inline" }, /* @__PURE__ */ React.createElement("label", null, label("\u6BD4\u4F8B\u9884\u7559", "Reserve"), " (%)", /* @__PURE__ */ React.createElement("input", { type: "number", id: "reserve-percent", min: "0", step: "any", value: reserve.percent, onChange: (e) => setReserve({ ...reserve, percent: e.target.value }) })), /* @__PURE__ */ React.createElement("label", null, label("\u56FA\u5B9A\u9884\u7559", "Fixed reserve"), " (", unit, ")", /* @__PURE__ */ React.createElement("input", { type: "number", id: "reserve-fixed", min: "0", step: "any", value: reserve.fixed, onChange: (e) => setReserve({ ...reserve, fixed: e.target.value }) }))), /* @__PURE__ */ React.createElement("label", null, label("\u9884\u7559\u8BA1\u7B97\u987A\u5E8F", "Reserve order"), /* @__PURE__ */ React.createElement("select", { id: "reserve-order", value: reserve.order, onChange: (e) => setReserve({ ...reserve, order: e.target.value }) }, /* @__PURE__ */ React.createElement("option", { value: "percent-first" }, label("\u5148\u6BD4\u4F8B\uFF0C\u518D\u52A0\u56FA\u5B9A\u91CF", "Percentage then fixed")), /* @__PURE__ */ React.createElement("option", { value: "fixed-first" }, label("\u5148\u52A0\u56FA\u5B9A\u91CF\uFF0C\u518D\u6309\u6BD4\u4F8B", "Fixed then percentage")))), /* @__PURE__ */ React.createElement("button", { id: "apply-reserve", onClick: () => modify((r) => {
      if ([reserve.percent, reserve.fixed].some((s) => !s.trim() || !Number.isFinite(+s) || +s < 0)) throw new Error("reserve");
      r.reserve = { percent: +reserve.percent, fixedM: +reserve.fixed / factor, order: reserve.order };
    }) }, label("\u5E94\u7528\u9884\u7559", "Apply reserve")), /* @__PURE__ */ React.createElement("dl", { className: "eng-results" }, [
      [label("\u4E24\u7AEF\u76F4\u7EBF\u8DDD\u79BB", "Direct distance"), report.directM, "direct"],
      [label("\u89C4\u5212\u8DEF\u5F84\u957F\u5EA6", "Routed length"), report.lengthM, "length"],
      [label("\u542B\u9884\u7559\u4F30\u7B97", "Including reserve"), report.estimatedM, "estimated"]
    ].map(([title, value, id]) => /* @__PURE__ */ React.createElement(React.Fragment, { key: id }, /* @__PURE__ */ React.createElement("dt", null, title), /* @__PURE__ */ React.createElement("dd", { id: "route-" + id }, fmt(value))))), report.segments.length > 0 && /* @__PURE__ */ React.createElement("p", null, label("\u5206\u6BB5", "Segments"), "\u3000", report.segments.map(fmt).join(" + ")));
  }

  // src/components/EngineeringWorkspace.jsx
  var freshId = (prefix) => prefix + "-" + Array.from(crypto.getRandomValues(new Uint32Array(2)), (n) => n.toString(16)).join("-");
  var textOf = (error, zh) => issuesText[error.message]?.[zh ? 0 : 1] || error.message;
  function loadProject(text, bom = false) {
    const project = readLcsProjectFile(text, freshId("lcs"), { bom });
    if (bom) return project;
    return editEngineering(project, (p) => {
      for (const c of p.physicalConnections) {
        if (!p.cableRoutes.some((r) => r.connectionId === c.connectionId))
          p.cableRoutes.push({ routeId: freshId("route"), connectionId: c.connectionId, roomId: p.rooms[0].roomId, status: "unplanned", nodesM: [] });
      }
    });
  }
  function firstLoad() {
    try {
      const hash = location.hash;
      if (!hash) return {};
      const ref = QnexHandoff.referenced(hash);
      if (!ref && (!hash.startsWith("#project=") || hash.length > 15e5)) throw new Error("Invalid project URL");
      const text = ref ? QnexHandoff.read(hash, "project") : decodeURIComponent(hash.slice(9));
      return { project: loadProject(text, new URLSearchParams(location.search).get("mode") === "bom") };
    } catch (e) {
      return { error: e.message };
    }
  }
  function EngineeringWorkspace() {
    const [initial] = React.useState(firstLoad);
    const [mode, setMode] = React.useState(new URLSearchParams(location.search).get("mode") || "engineering");
    const bom = mode === "bom";
    const topology = mode === "topology";
    const [portView, setPortView] = React.useState(false);
    const [showDetails, setShowDetails] = React.useState(false);
    const [flowId, setFlowId] = React.useState("");
    const [project, setProject] = React.useState(initial.project);
    const [error, setError] = React.useState(initial.error || "");
    const [unit, setUnit] = React.useState("m");
    const [deviceId, setDeviceId] = React.useState("");
    const [routeId, setRouteId] = React.useState(initial.project?.cableRoutes[0]?.routeId || "");
    const [drawing, setDrawing] = React.useState(false);
    const [fileEpoch, setFileEpoch] = React.useState(0);
    const importTicket = React.useRef(0);
    const zh = (new URLSearchParams(location.search).get("lang") || project?.source.snapshot.lang) === "zh";
    const label = (cn, en) => zh ? cn : en;
    const heading = bom ? label("LCS \u5DE5\u7A0B\u6E05\u5355", "LCS Engineering BOM") : topology ? label("LCS \u7CFB\u7EDF\u62D3\u6251", "LCS Topology") : label("LCS \u5DE5\u7A0B\u5E03\u7EBF", "LCS Engineering");
    React.useEffect(() => {
      document.title = heading;
      document.documentElement.lang = zh ? "zh" : "en";
    }, [heading, zh]);
    React.useEffect(() => {
      if (initial.project) {
        try {
          QnexHandoff.retain("project", serializeProject(initial.project));
        } catch (e) {
          setError(textOf(e, zh));
        }
      }
    }, [initial]);
    function switchMode(next) {
      if (bom && next !== "bom") {
        try {
          remember(loadProject(serializeProject(project)));
        } catch (e) {
          setError(textOf(e, zh));
          return;
        }
      }
      const url = new URL(location.href);
      url.searchParams.set("mode", next);
      history.replaceState(null, "", url);
      setMode(next);
      setDrawing(false);
    }
    function remember(p) {
      QnexHandoff.retain("project", serializeProject(p));
      setProject(p);
      setError("");
    }
    function mutate(edit) {
      try {
        remember(editEngineering(project, edit));
        return true;
      } catch (e) {
        setError(textOf(e, zh));
        return false;
      }
    }
    function saveBom(edit) {
      try {
        const draft = JSON.parse(JSON.stringify(project));
        draft.schemaVersion = "1.3.0";
        edit(draft);
        remember(draft);
        return true;
      } catch (e) {
        setError(textOf(e, zh));
        return false;
      }
    }
    function replaceProject(p) {
      remember(p);
      setPortView(false);
      setShowDetails(false);
      setFlowId("");
      setDeviceId("");
      setRouteId(p.cableRoutes[0]?.routeId || "");
      setDrawing(false);
      setFileEpoch((v) => v + 1);
    }
    React.useEffect(() => {
      function changedLink() {
        const incoming = firstLoad();
        if (incoming.error) {
          setError(incoming.error);
          return;
        }
        if (incoming.project) {
          ++importTicket.current;
          try {
            replaceProject(incoming.project);
          } catch (e) {
            setError(textOf(e, zh));
          }
        }
      }
      window.addEventListener("hashchange", changedLink);
      return () => window.removeEventListener("hashchange", changedLink);
    }, [zh]);
    async function openFile(file) {
      if (!file) return;
      const ticket = ++importTicket.current;
      try {
        if (file.size > 15e5) throw new Error(label("\u5DE5\u7A0B\u6587\u4EF6\u8FC7\u5927", "Project file too large"));
        const p = loadProject(await file.text(), bom);
        if (ticket !== importTicket.current) return;
        replaceProject(p);
      } catch (e) {
        if (ticket === importTicket.current) setError(textOf(e, zh));
      }
    }
    function saveFile() {
      const link = document.createElement("a");
      link.href = URL.createObjectURL(new Blob([serializeProject(project)], { type: "application/json" }));
      link.download = (project.source.snapshot.projectTitle || "LCS") + "-engineering.json";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1e3);
    }
    const template = topology && project?.source.wiringPreset === standardWiringId;
    const overview = template && !portView;
    const room = project?.rooms[0];
    const focus = deviceId || topology && project?.physicalConnections[0]?.from.instanceId;
    const device = project?.devices.find((d) => d.instanceId === focus) || project?.devices[0];
    const flow = project?.signalFlows.find((f) => f.flowId === flowId);
    const route = project?.cableRoutes.find((r) => r.routeId === routeId);
    const connection = route && project.physicalConnections.find((c) => c.connectionId === route.connectionId);
    function selectRoute(id) {
      setRouteId(id);
      setDrawing(false);
    }
    function selectCable(id) {
      selectRoute(project.cableRoutes.find((r) => r.connectionId === id)?.routeId || "");
    }
    function selectFlow(id) {
      setFlowId(id);
      const cable = project.signalFlows.find((f) => f.flowId === id)?.connectionIds[0];
      if (cable) selectCable(cable);
    }
    function connect(from, to, medium, existing = connection) {
      const newId = existing && route?.routeId || freshId("route");
      const saved = mutate((p) => {
        if (existing) {
          const c = p.physicalConnections.find((c2) => c2.connectionId === existing.connectionId);
          if (c.from.instanceId !== from.instanceId || c.from.portKey !== from.portKey || c.to.instanceId !== to.instanceId || c.to.portKey !== to.portKey) {
            if (p.signalFlows.some((f) => f.connectionIds.includes(c.connectionId))) throw new Error("used");
            Object.assign(c, { from, to, medium });
            const r = p.cableRoutes.find((r2) => r2.routeId === newId);
            if (r.nodesM.length) r.status = "needs-review";
          }
        } else {
          const connectionId = freshId("cable");
          p.physicalConnections.push({ connectionId, from, to, medium });
          p.cableRoutes.push({ routeId: newId, connectionId, roomId: room.roomId, status: "unplanned", nodesM: [] });
        }
      });
      if (saved) selectRoute(newId);
      return saved;
    }
    function deleteCable() {
      const id = connection.connectionId;
      const lastRoute = !project.cableRoutes.some((r) => r.connectionId === id && r.routeId !== routeId);
      const affected = project.signalFlows.filter((f) => f.connectionIds.includes(id));
      if (lastRoute && affected.length && !window.confirm(label(
        "\u5220\u9664\u8FD9\u6761\u7269\u7406\u7EBF\u7F06\u53CA\u5176\u8DEF\u5F84\uFF0C\u5E76\u5220\u9664\u5F15\u7528\u5B83\u7684 " + affected.length + " \u6761\u4FE1\u53F7\u6D41\uFF1F",
        "Remove this cable, its route and " + affected.length + " dependent signal flow(s)?"
      ))) return;
      if (mutate((p) => {
        if (lastRoute) dropPhysicalCable(p, id);
        else p.cableRoutes = p.cableRoutes.filter((r) => r.routeId !== routeId);
      })) {
        selectRoute("");
        if (lastRoute && affected.some((f) => f.flowId === flowId)) setFlowId("");
      }
    }
    function addSwitch() {
      const id = freshId("switch");
      if (mutate((p) => {
        const used = new Set(p.devices.map((d) => d.legacyId));
        let i = 1;
        while (used.has("SW-" + i)) i++;
        p.devices.push({
          instanceId: id,
          roomId: room.roomId,
          modelId: "site.switch",
          role: "site-equipment",
          legacyId: "SW-" + i,
          positionM: null,
          placementSource: "unplaced"
        });
      })) setDeviceId(id);
    }
    const reports = project?.cableRoutes.map((r) => routeReport(project, r)) || [];
    const confirmed = reports.filter((r) => r.confirmed);
    const total = confirmed.reduce((sum, r) => sum + r.estimatedM, 0);
    return /* @__PURE__ */ React.createElement("main", { className: "eng-app" }, /* @__PURE__ */ React.createElement("header", { className: "eng-header" }, /* @__PURE__ */ React.createElement("div", { className: "eng-heading" }, /* @__PURE__ */ React.createElement("h1", null, heading), /* @__PURE__ */ React.createElement("p", null, project?.source.snapshot.projectTitle)), project && /* @__PURE__ */ React.createElement("nav", { className: "eng-mode-tabs", "aria-label": label("\u5DE5\u4F5C\u6A21\u5F0F", "Workspace mode") }, /* @__PURE__ */ React.createElement("button", { id: "mode-engineering", disabled: project.rooms.length !== 1, "aria-pressed": mode === "engineering", onClick: () => switchMode("engineering") }, label("\u5DE5\u7A0B\u5E03\u7EBF", "Engineering")), /* @__PURE__ */ React.createElement("button", { id: "mode-topology", disabled: project.rooms.length !== 1, "aria-pressed": topology, onClick: () => switchMode("topology") }, label("\u7CFB\u7EDF\u62D3\u6251", "Topology")), /* @__PURE__ */ React.createElement("button", { id: "mode-bom", "aria-pressed": bom, onClick: () => switchMode("bom") }, label("\u5DE5\u7A0B\u6E05\u5355", "Engineering BOM"))), /* @__PURE__ */ React.createElement("div", { className: "eng-inline eng-project-actions" }, /* @__PURE__ */ React.createElement("label", { className: "eng-file" }, label("\u6253\u5F00\u5DE5\u7A0B JSON", "Open project JSON"), /* @__PURE__ */ React.createElement(
      "input",
      {
        id: "engineering-open",
        type: "file",
        accept: ".json,application/json",
        onChange: (e) => {
          const file = e.target.files[0];
          e.target.value = "";
          openFile(file);
        }
      }
    )), project && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("button", { id: "engineering-save", onClick: saveFile }, label("\u4FDD\u5B58\u5DE5\u7A0B JSON", "Save project JSON")), project.rooms.length === 1 && /* @__PURE__ */ React.createElement("button", { id: "engineering-3d", onClick: () => {
      try {
        window.open("../../demos/lcs/index.html?mode=engineering" + shareProject(project, { forScene: true }), "_blank", "noopener");
      } catch (e) {
        setError(textOf(e, zh));
      }
    } }, label("\u67E5\u770B 3D", "View in 3D"))))), error && /* @__PURE__ */ React.createElement("p", { role: "alert", className: "eng-error" }, error), !bom && !project?.physicalConnections.length && /* @__PURE__ */ React.createElement("div", { className: "eng-wiring-link" }, /* @__PURE__ */ React.createElement("span", null, project ? label("\u5F53\u524D\u5DE5\u7A0B\u8FD8\u6CA1\u6709\u8BBE\u5907\u63A5\u7EBF\u3002", "This project has no device connections yet.") : label("\u6253\u5F00\u5DE5\u7A0B\u6587\u4EF6\uFF0C\u6216\u67E5\u770B\u5DF2\u63A5\u597D\u7684\u6559\u5BA4\u793A\u4F8B\u3002", "Open a project file or explore the prewired classroom.")), /* @__PURE__ */ React.createElement("a", { href: "?lang=" + (zh ? "zh" : "en") + "&example=standard10x8", target: "_blank", rel: "noopener" }, label("\u6253\u5F00 10\xD78 \u9ED8\u8BA4\u63A5\u7EBF\u793A\u4F8B \u2197", "Open the prewired 10\xD78 example \u2197"))), mode === "engineering" && project?.rooms.length === 1 && project.physicalConnections.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "eng-wiring-link" }, /* @__PURE__ */ React.createElement("span", null, label("\u6B64\u5E73\u9762\u7528\u4E8E\u6807\u6CE8\u73B0\u573A\u8D70\u7EBF\u8DEF\u5F84\u3002", "Use this floor plan to mark on-site cable routes.")), /* @__PURE__ */ React.createElement("button", { onClick: () => {
      setPortView(false);
      switchMode("topology");
    } }, label("\u67E5\u770B\u8BBE\u5907\u63A5\u7EBF\uFF08" + project.physicalConnections.length + " \u6839\uFF09", "View device wiring (" + project.physicalConnections.length + " cables)"))), project && bom && /* @__PURE__ */ React.createElement(EngineeringBom, { key: fileEpoch, project, save: saveBom, t: label, zh, freshId, onError: setError }), project && !bom && /* @__PURE__ */ React.createElement("div", { className: "eng-layout" + (topology && !showDetails ? " topo-wide" : ""), key: fileEpoch }, /* @__PURE__ */ React.createElement("div", { className: "eng-left" }, overview ? /* @__PURE__ */ React.createElement(StandardWiring, { project, t: label, showPorts: () => setPortView(true) }) : topology ? /* @__PURE__ */ React.createElement(
      TopologyDiagram,
      {
        project,
        device,
        selectDevice: setDeviceId,
        route,
        showOverview: template ? () => {
          setPortView(false);
          setShowDetails(false);
        } : void 0,
        addSwitch,
        connectPorts: (a, b, medium) => connect(a, b, medium, null),
        showDetails,
        toggleDetails: () => setShowDetails(!showDetails),
        selectCable,
        flow,
        selectFlow,
        mutate,
        locate: () => {
          setDeviceId(device.instanceId);
          switchMode("engineering");
        },
        zh,
        onError: setError
      }
    ) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "eng-section-title" }, /* @__PURE__ */ React.createElement("h2", null, label("\u5DE5\u7A0B\u89C6\u56FE", "Engineering view")), /* @__PURE__ */ React.createElement("label", null, label("\u5355\u4F4D", "Unit"), /* @__PURE__ */ React.createElement("select", { id: "eng-unit", value: unit, onChange: (e) => setUnit(e.target.value) }, /* @__PURE__ */ React.createElement("option", null, "m"), /* @__PURE__ */ React.createElement("option", null, "mm")))), /* @__PURE__ */ React.createElement(
      EngineeringView,
      {
        room,
        project,
        selected: device?.instanceId,
        setSelected: setDeviceId,
        route,
        zh,
        unit,
        stopDrawing: () => setDrawing(false),
        onBend: drawing && route?.nodesM.length >= 2 ? (x, z) => mutate((p) => {
          const r = p.cableRoutes.find((r2) => r2.routeId === routeId);
          r.nodesM.splice(-1, 0, { x, y: room.routingHeightM ?? room.interiorSizeM.height, z });
          r.status = "needs-review";
        }) : null
      }
    ), /* @__PURE__ */ React.createElement("div", { className: "eng-summary", id: "engineering-summary" }, label("\u5DF2\u786E\u8BA4\u7EBF\u7F06", "Confirmed cables"), "\u3000", confirmed.length, " / ", reports.length, label("\u542B\u9884\u7559\u5408\u8BA1", "Total including reserve"), "\u3000", confirmed.length ? Number((total * (unit === "mm" ? 1e3 : 1)).toFixed(3)) + " " + unit : "\u2014"), /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("h2", null, label("\u8BBE\u5907\u4E0E\u7AEF\u53E3", "Devices and ports")), /* @__PURE__ */ React.createElement("div", { className: "eng-inline" }, /* @__PURE__ */ React.createElement("label", null, label("\u8BBE\u5907\u5B9E\u4F8B", "Device instance"), /* @__PURE__ */ React.createElement("select", { id: "engineering-device", value: device?.instanceId || "", onChange: (e) => setDeviceId(e.target.value) }, project.devices.map((d) => /* @__PURE__ */ React.createElement("option", { key: d.instanceId, value: d.instanceId }, deviceName(d))))), /* @__PURE__ */ React.createElement("button", { id: "add-switch", onClick: addSwitch }, label("\u6DFB\u52A0\u73B0\u573A\u4EA4\u6362\u673A", "Add site switch"))), device && /* @__PURE__ */ React.createElement(DeviceInstallation, { key: device.instanceId + "-" + unit, device, room, mutate, zh, unit })))), /* @__PURE__ */ React.createElement("div", { className: "eng-right", hidden: topology && !showDetails }, /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("h2", null, label("\u7269\u7406\u7EBF\u7F06", "Physical cables")), /* @__PURE__ */ React.createElement("select", { id: "engineering-route", "aria-label": label("\u9009\u62E9\u7EBF\u7F06", "Select cable"), value: routeId, onChange: (e) => selectRoute(e.target.value) }, /* @__PURE__ */ React.createElement("option", { value: "" }, label("\u65B0\u5EFA\u7EBF\u7F06\u2026", "New cable\u2026")), project.cableRoutes.map((r) => {
      const c = project.physicalConnections.find((c2) => c2.connectionId === r.connectionId);
      const name = (end) => audioText(project.devices.find((d) => d.instanceId === end.instanceId)?.legacyId || end.instanceId);
      return /* @__PURE__ */ React.createElement("option", { key: r.routeId, value: r.routeId }, name(c.from), " \u2192 ", name(c.to), " \xB7 ", c.medium, " \xB7 ", r.routeId);
    })), !connection && /* @__PURE__ */ React.createElement("p", { className: "eng-help" }, label("\u9009\u62E9\u4E24\u4E2A\u53EF\u8FDE\u63A5\u7684\u7AEF\u53E3\u3002\u73B0\u573A\u81EA\u5B9A\u4E49\u63A5\u53E3\u53EF\u5728\u300C\u8BBE\u5907\u4E0E\u7AEF\u53E3\u300D\u4E2D\u767B\u8BB0\u3002", "Choose compatible ports. Register additional site ports under Devices and ports.")), /* @__PURE__ */ React.createElement(ConnectionForm, { key: routeId + JSON.stringify(connection?.from) + JSON.stringify(connection?.to), project, connection, submit: connect, zh }), connection && /* @__PURE__ */ React.createElement("button", { id: "delete-cable", onClick: deleteCable }, label("\u5220\u9664\u7EBF\u7F06", "Delete cable"))), topology ? /* @__PURE__ */ React.createElement(
      TopologySignals,
      {
        key: fileEpoch + "-" + flowId + "-" + routeId,
        project,
        connection,
        flow,
        setFlowId: selectFlow,
        mutate,
        freshId,
        zh
      }
    ) : route && /* @__PURE__ */ React.createElement(CableEditor, { key: routeId + "-" + unit, project, route, mutate, zh, unit, drawing, setDrawing }))));
  }

  // src/main.jsx
  var engineering = ["engineering", "topology", "bom"].includes(new URLSearchParams(location.search).get("mode"));
  ReactDOM.createRoot(document.getElementById("root")).render(engineering ? /* @__PURE__ */ React.createElement(EngineeringWorkspace, null) : /* @__PURE__ */ React.createElement(App, null));
})();
