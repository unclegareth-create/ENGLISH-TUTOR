// ============================================================================
// PHRAXOS ATMOSPHERE & ARCHITECTURAL GRANDEUR ENGINE (WAVE 21 REMASTER)
// Classic Browser Script (file:// & https:// compatible, zero ES module syntax)
// Exposes window.PhraxosAtmosphere:
//   - init(ctx)
//   - update(dt, now, ctx)
//   - onLightingChange(mode, ctx)
//   - onAudioToggle(enabled, ctx)
//   - triggerFootstep(surfaceType, ctx)
// ============================================================================
(function () {
  'use strict';

  // Headland centres & walkable radii matching Phraxos world layout
  var HEADLANDS = [
    { cx: 0.0, cz: 8.5, baseR: 16.5, r: 14.8, colR: 13.9, straitNorth: true, straitSouth: false, angles: [-132, -82, 82, 132] },
    { cx: 0.0, cz: -24.0, baseR: 15.0, r: 13.3, colR: 12.4, straitNorth: true, straitSouth: true, angles: [-118, 118] },
    { cx: 0.0, cz: -58.0, baseR: 15.0, r: 13.3, colR: 12.4, straitNorth: true, straitSouth: true, angles: [-138, -112, 112, 138] },
    { cx: 0.0, cz: -92.0, baseR: 15.5, r: 13.8, colR: 12.9, straitNorth: false, straitSouth: true, angles: [-142, -118, 118, 142] }
  ];

  var CAUSEWAY_Z = [-7.5, -41.0, -75.0];

  // Exact world landmarks for camera-proximity reactive pollen, fireflies & brazier ember wisps
  var BRAZIER_ANCHORS = [
    { x: -9.2, y: 2.08, z: 8.8 },
    { x: -1.8, y: 2.08, z: 8.8 },
    { x: 1.8, y: 2.08, z: 8.8 },
    { x: 9.2, y: 2.08, z: 8.8 },
    { x: -3.6, y: 2.08, z: 15.6 },
    { x: 3.6, y: 2.08, z: 15.6 },
    { x: -3.5, y: 2.08, z: -22.5 },
    { x: 3.5, y: 2.08, z: -22.5 },
    { x: -3.5, y: 2.08, z: -56.5 },
    { x: 3.5, y: 2.08, z: -56.5 },
    { x: -3.5, y: 2.08, z: -89.5 },
    { x: 3.5, y: 2.08, z: -89.5 }
  ];

  var ALTAR_ANCHORS = [
    { x: -5.5, y: 1.75, z: 6.8 },
    { x: 5.5, y: 1.75, z: 6.8 },
    { x: 0.0, y: 1.75, z: -25.2 },
    { x: 0.0, y: 1.75, z: -59.2 },
    { x: 0.0, y: 1.75, z: -92.2 }
  ];

  var GROVE_ANCHORS = [
    { x: -6.7, y: 2.3, z: -1.1 },
    { x: 10.6, y: 2.3, z: 13.4 },
    { x: -10.4, y: 2.3, z: 10.5 },
    { x: 8.4, y: 2.3, z: 0.4 },
    { x: -7.4, y: 2.3, z: -31.4 },
    { x: 10.2, y: 2.3, z: -25.8 },
    { x: -5.2, y: 2.3, z: -67.0 },
    { x: 8.5, y: 2.3, z: -64.0 },
    { x: -4.6, y: 2.3, z: -101.8 },
    { x: 8.3, y: 2.3, z: -99.0 }
  ];

  // Lighting presets: 0 = Aegean Noon, 1 = Firelit Bourani Dusk, 2 = Moonlit Masque
  // Tuned to harmonise cleanly with HDR bloom (threshold > 0.88) without washout
  var ATMOS_LIGHT_MODES = [
    {
      beamDir: [-0.34, 0.76, -0.55],
      shaftHex: 0xfff3c4,
      shaftOpacity: 0.068,
      mistColorA: 0xe0f2fe,
      mistColorB: 0xf8fafc,
      mistOpacity: 0.14,
      moteHex: 0xfef08a,
      moteAccentHex: 0xfffbeb,
      moteOpacity: 0.58,
      fireflyMix: 0.0,
      emberOpacity: 0.46,
      foamHex: 0xf0f9ff,
      foamOpacity: 0.68,
      causticHex: 0x67e8f9,
      causticGlowHex: 0xfff8dc,
      causticOpacity: 0.58,
      shoreFoamOpacity: 0.64,
      birdSunHex: 0xfffdf7,
      birdShadeHex: 0xbcd7eb,
      swiftHex: 0x4b5563,
      birdOpacity: 0.96
    },
    {
      beamDir: [-0.38, 0.46, -0.80],
      shaftHex: 0xfdba74,
      shaftOpacity: 0.096,
      mistColorA: 0xfed7aa,
      mistColorB: 0xc084fc,
      mistOpacity: 0.21,
      moteHex: 0xfbbf24,
      moteAccentHex: 0xfd8b2c,
      moteOpacity: 0.78,
      fireflyMix: 0.32,
      emberOpacity: 0.80,
      foamHex: 0xffedd5,
      foamOpacity: 0.60,
      causticHex: 0x38bdf8,
      causticGlowHex: 0xfdba74,
      causticOpacity: 0.50,
      shoreFoamOpacity: 0.54,
      birdSunHex: 0xffdcb0,
      birdShadeHex: 0x674b78,
      swiftHex: 0x36283f,
      birdOpacity: 0.94
    },
    {
      beamDir: [-0.25, 0.54, -0.80],
      shaftHex: 0x93c5fd,
      shaftOpacity: 0.080,
      mistColorA: 0x7dd3fc,
      mistColorB: 0x1e3a5f,
      mistOpacity: 0.26,
      moteHex: 0x6ee7b7,
      moteAccentHex: 0xd9f99d,
      moteOpacity: 0.90,
      fireflyMix: 1.0,
      emberOpacity: 0.92,
      foamHex: 0xbae6fd,
      foamOpacity: 0.52,
      causticHex: 0x2dd4bf,
      causticGlowHex: 0x99f6e4,
      causticOpacity: 0.60,
      shoreFoamOpacity: 0.44,
      birdSunHex: 0xcbe4ff,
      birdShadeHex: 0x1e3454,
      swiftHex: 0x152238,
      birdOpacity: 0.78
    }
  ];

  // Internal module state
  var savedCtx = null;
  var initialised3D = false;
  var elapsedSec = 0;
  var currentLightingMode = 1;
  var explicitAudioEnabled = null;
  var userGestureSeen = false;

  // 3D Scene References
  var rootGroup = null;
  var viaductGroup = null;
  var foamBatches = [];
  var foamSharedUniforms = null;

  var causticBatches = [];
  var causticUniforms = null;
  var currentCausticCol = null;
  var targetCausticCol = null;
  var currentCausticGlow = null;
  var targetCausticGlow = null;
  var currentCausticOpacity = 0.50;
  var targetCausticOpacity = 0.50;
  var currentShoreFoamOpacity = 0.54;
  var targetShoreFoamOpacity = 0.54;

  var birdMesh = null;
  var birdUniforms = null;
  var currentBirdSunCol = null;
  var targetBirdSunCol = null;
  var currentBirdShadeCol = null;
  var targetBirdShadeCol = null;
  var currentSwiftCol = null;
  var targetSwiftCol = null;
  var currentBirdOpacity = 0.94;
  var targetBirdOpacity = 0.94;
  var currentSunDirVec = null;
  var targetSunDirVec = null;

  var shaftBatches = [];
  var shaftUniforms = null;
  var currentBeamQuat = null;
  var targetBeamQuat = null;
  var currentShaftColor = null;
  var targetShaftColor = null;
  var currentShaftOpacity = 0.096;
  var targetShaftOpacity = 0.096;

  var mistRibbons = [];
  var mistUniforms = null;
  var currentMistColA = null;
  var targetMistColA = null;
  var currentMistColB = null;
  var targetMistColB = null;
  var currentMistOpacity = 0.21;
  var targetMistOpacity = 0.21;

  var motePoints = null;
  var moteUniforms = null;
  var moteData = [];
  var moteUpdateAccum = 1.0;
  var currentMoteColor = null;
  var targetMoteColor = null;
  var currentMoteAccent = null;
  var targetMoteAccent = null;
  var currentMoteOpacity = 0.78;
  var targetMoteOpacity = 0.78;
  var currentFireflyMix = 0.32;
  var targetFireflyMix = 0.32;
  var smoothedLandmarkProx = 0.0;

  var emberWispPoints = null;
  var emberWispUniforms = null;
  var currentEmberOpacity = 0.80;
  var targetEmberOpacity = 0.80;

  var currentFoamColor = null;
  var targetFoamColor = null;
  var currentFoamOpacity = 0.60;
  var targetFoamOpacity = 0.60;

  // Web Audio Soundscape References
  var audioNodes = null;
  var fallbackAudioCtx = null;
  var stepParity = 0;
  var lastFootstepAt = 0;
  var owlCooldown = 9.5;
  var smoothedProximity = 0.55;

  // Passive user-gesture detector so audio never initialises before interaction
  if (typeof window !== 'undefined' && window.addEventListener) {
    var markGesture = function () {
      userGestureSeen = true;
    };
    window.addEventListener('pointerdown', markGesture, { passive: true, once: true });
    window.addEventListener('keydown', markGesture, { passive: true, once: true });
    window.addEventListener('touchstart', markGesture, { passive: true, once: true });
  }

  function getTHREE(ctx) {
    if (ctx && ctx.THREE) return ctx.THREE;
    if (savedCtx && savedCtx.THREE) return savedCtx.THREE;
    if (typeof window !== 'undefined' && window.THREE) return window.THREE;
    return null;
  }

  function isInIntro(ctx) {
    var c = ctx || savedCtx;
    if (!c || c.inIntro === undefined) return false;
    return typeof c.inIntro === 'function' ? !!c.inIntro() : !!c.inIntro;
  }

  function disableRaycastRecursive(obj) {
    if (!obj || !obj.traverse) return;
    var noop = function () {};
    obj.traverse(function (child) {
      if (child && (child.isMesh || child.isPoints || child.isLine)) {
        child.raycast = noop;
      }
    });
  }

  function smoothstepJS(edge0, edge1, x) {
    var t = Math.max(0.0, Math.min(1.0, (x - edge0) / (edge1 - edge0)));
    return t * t * (3.0 - 2.0 * t);
  }

  // Fast static world-space BufferGeometry batcher (collapses hundreds of stone parts into 1 VBO draw call per material)
  function pushBakedPart(bucket, geo, px, py, pz, rx, ry, rz, sx, sy, sz) {
    if (!geo || !geo.attributes || !geo.attributes.position) return;
    bucket.push({
      geo: geo,
      px: px || 0,
      py: py || 0,
      pz: pz || 0,
      rx: rx || 0,
      ry: ry || 0,
      rz: rz || 0,
      sx: sx !== undefined ? sx : 1.0,
      sy: sy !== undefined ? sy : 1.0,
      sz: sz !== undefined ? sz : 1.0
    });
  }

  function buildMergedMaterialMesh(THREE, bucket, material, castShadow, receiveShadow, meshName) {
    if (!bucket || bucket.length === 0) return null;

    var totalVerts = 0;
    for (var i = 0; i < bucket.length; i++) {
      var g0 = bucket[i].geo;
      var p0 = g0.attributes.position;
      var cnt0 = g0.index ? (g0.index.count || g0.index.array.length) : (p0.count || (p0.array ? p0.array.length / 3 : 0));
      totalVerts += cnt0;
    }
    if (totalVerts === 0) return null;

    var outPos = new Float32Array(totalVerts * 3);
    var outNorm = new Float32Array(totalVerts * 3);
    var outUv = new Float32Array(totalVerts * 2);
    var writeVert = 0;

    for (var b = 0; b < bucket.length; b++) {
      var item = bucket[b];
      var g = item.geo;
      var posAttr = g.attributes.position;
      var normAttr = g.attributes.normal || null;
      var uvAttr = g.attributes.uv || null;
      var posArr = posAttr.array || null;
      var normArr = normAttr ? (normAttr.array || null) : null;
      var uvArr = uvAttr ? (uvAttr.array || null) : null;
      var idxArr = g.index ? g.index.array : null;
      var vertCount = idxArr ? idxArr.length : (posAttr.count || (posArr ? posArr.length / 3 : 0));

      var cx = Math.cos(item.rx), sxr = Math.sin(item.rx);
      var cy = Math.cos(item.ry), syr = Math.sin(item.ry);
      var cz = Math.cos(item.rz), szr = Math.sin(item.rz);

      // Intrinsic XYZ Euler rotation matrix matching Three.js Object3D default order
      var r00 = cy * cz;
      var r01 = -cy * szr;
      var r02 = syr;
      var r10 = sxr * syr * cz + cx * szr;
      var r11 = -sxr * syr * szr + cx * cz;
      var r12 = -sxr * cy;
      var r20 = -cx * syr * cz + sxr * szr;
      var r21 = cx * syr * szr + sxr * cz;
      var r22 = cx * cy;

      var scX = item.sx, scY = item.sy, scZ = item.sz;
      var invScX = 1.0 / (scX || 1.0);
      var invScY = 1.0 / (scY || 1.0);
      var invScZ = 1.0 / (scZ || 1.0);
      var tx = item.px, ty = item.py, tz = item.pz;

      for (var k = 0; k < vertCount; k++) {
        var vi = idxArr ? idxArr[k] : k;
        var vi3 = vi * 3;
        var vi2 = vi * 2;

        var vx = posArr ? posArr[vi3] : posAttr.getX(vi);
        var vy = posArr ? posArr[vi3 + 1] : posAttr.getY(vi);
        var vz = posArr ? posArr[vi3 + 2] : posAttr.getZ(vi);

        var svx = vx * scX;
        var svy = vy * scY;
        var svz = vz * scZ;

        var pOut = writeVert * 3;
        outPos[pOut] = tx + r00 * svx + r01 * svy + r02 * svz;
        outPos[pOut + 1] = ty + r10 * svx + r11 * svy + r12 * svz;
        outPos[pOut + 2] = tz + r20 * svx + r21 * svy + r22 * svz;

        var nx = normArr ? normArr[vi3] : (normAttr && normAttr.getX ? normAttr.getX(vi) : 0.0);
        var ny = normArr ? normArr[vi3 + 1] : (normAttr && normAttr.getY ? normAttr.getY(vi) : 1.0);
        var nz = normArr ? normArr[vi3 + 2] : (normAttr && normAttr.getZ ? normAttr.getZ(vi) : 0.0);

        var inx = nx * invScX;
        var iny = ny * invScY;
        var inz = nz * invScZ;

        var wnx = r00 * inx + r01 * iny + r02 * inz;
        var wny = r10 * inx + r11 * iny + r12 * inz;
        var wnz = r20 * inx + r21 * iny + r22 * inz;
        var nLen = Math.hypot(wnx, wny, wnz) || 1.0;

        outNorm[pOut] = wnx / nLen;
        outNorm[pOut + 1] = wny / nLen;
        outNorm[pOut + 2] = wnz / nLen;

        var uOut = writeVert * 2;
        outUv[uOut] = uvArr ? uvArr[vi2] : (uvAttr && uvAttr.getX ? uvAttr.getX(vi) : 0.0);
        outUv[uOut + 1] = uvArr ? uvArr[vi2 + 1] : (uvAttr && uvAttr.getY ? uvAttr.getY(vi) : 0.0);

        writeVert++;
      }
    }

    var mergedGeo = new THREE.BufferGeometry();
    mergedGeo.setAttribute('position', new THREE.Float32BufferAttribute(outPos, 3));
    mergedGeo.setAttribute('normal', new THREE.Float32BufferAttribute(outNorm, 3));
    mergedGeo.setAttribute('uv', new THREE.Float32BufferAttribute(outUv, 2));
    if (typeof mergedGeo.computeBoundingSphere === 'function') mergedGeo.computeBoundingSphere();
    if (typeof mergedGeo.computeBoundingBox === 'function') mergedGeo.computeBoundingBox();

    var mesh = new THREE.Mesh(mergedGeo, material);
    mesh.name = meshName;
    mesh.castShadow = !!castShadow;
    mesh.receiveShadow = !!receiveShadow;
    mesh.raycast = function () {};
    mesh.userData = { phraxosPreBatched: true };
    return mesh;
  }

  // ==========================================================================
  // 1. PROCEDURAL PBR TEXTURES: COURSED ASHLAR MASONRY & MOSSY TIDAL ROCK
  // ==========================================================================
  function buildSobelNormalTexture(THREE, hCanvas, strength, repeatX, repeatY) {
    var size = hCanvas.width;
    var hCtx = hCanvas.getContext('2d');
    var src = hCtx.getImageData(0, 0, size, size).data;

    var normCanvas = document.createElement('canvas');
    normCanvas.width = size;
    normCanvas.height = size;
    var nCtx = normCanvas.getContext('2d');
    var nImg = nCtx.createImageData(size, size);
    var dst = nImg.data;

    var sampleH = function (px, py) {
      var sx = (px + size) % size;
      var sy = (py + size) % size;
      return src[(sy * size + sx) * 4] / 255.0;
    };

    for (var py = 0; py < size; py++) {
      for (var px = 0; px < size; px++) {
        var dx = (sampleH(px + 1, py) - sampleH(px - 1, py)) * strength;
        var dy = (sampleH(px, py + 1) - sampleH(px, py - 1)) * strength;
        var nz = 1.0;
        var invLen = 1.0 / Math.sqrt(dx * dx + dy * dy + nz * nz);
        var idx = (py * size + px) * 4;
        dst[idx] = Math.round((-dx * invLen * 0.5 + 0.5) * 255);
        dst[idx + 1] = Math.round((-dy * invLen * 0.5 + 0.5) * 255);
        dst[idx + 2] = Math.round((nz * invLen * 0.5 + 0.5) * 255);
        dst[idx + 3] = 255;
      }
    }
    nCtx.putImageData(nImg, 0, 0);

    var normalMap = new THREE.CanvasTexture(normCanvas);
    normalMap.wrapS = THREE.RepeatWrapping;
    normalMap.wrapT = THREE.RepeatWrapping;
    normalMap.repeat.set(repeatX, repeatY);
    return normalMap;
  }

  function createViaductAshlarPBR(THREE) {
    var size = 256;
    var diffCanvas = document.createElement('canvas');
    diffCanvas.width = size;
    diffCanvas.height = size;
    var dCtx = diffCanvas.getContext('2d');

    var hCanvas = document.createElement('canvas');
    hCanvas.width = size;
    hCanvas.height = size;
    var hCtx = hCanvas.getContext('2d');

    // Warm Cycladic Pentelic / travertine stone base
    dCtx.fillStyle = '#ddd5c4';
    dCtx.fillRect(0, 0, size, size);

    hCtx.fillStyle = '#d0d0d0';
    hCtx.fillRect(0, 0, size, size);

    // Fine sedimentary limestone pores & warm sun-baked patina
    for (var i = 0; i < 1200; i++) {
      var gx = (i * 79) % size;
      var gy = (i * 149) % size;
      var gw = 3 + (i % 13);
      var gh = 2 + ((i * 5) % 7);
      dCtx.fillStyle = (i % 3 === 0)
        ? 'rgba(255, 252, 242, 0.16)'
        : (i % 3 === 1 ? 'rgba(88, 76, 60, 0.12)' : 'rgba(148, 132, 106, 0.10)');
      dCtx.fillRect(gx, gy, gw, gh);
      hCtx.fillStyle = (i % 2 === 0) ? 'rgba(235,235,235,0.16)' : 'rgba(155,155,155,0.16)';
      hCtx.fillRect(gx, gy, gw, gh);
    }

    // Rusticated classical ashlar courses with bevelled block margins & deep mortar joints
    var rows = 8;
    var rowH = size / rows;
    for (var r = 0; r < rows; r++) {
      var y0 = Math.round(r * rowH);
      var cols = (r % 2 === 0) ? 3 : 4;
      var colW = size / cols;
      var offset = (r % 2) * (colW * 0.48);

      for (var c = 0; c < cols + 1; c++) {
        var x0 = Math.round((c * colW + offset) % size);
        var bw = Math.round(colW);
        var shade = ((r * 11 + c * 17) % 7) - 3;
        if (shade !== 0) {
          dCtx.fillStyle = shade > 0 ? 'rgba(255, 250, 240, 0.09)' : 'rgba(84, 72, 55, 0.09)';
          dCtx.fillRect(x0 + 3, y0 + 3, Math.max(8, bw - 6), rowH - 6);
        }
        hCtx.fillStyle = 'rgba(246, 246, 246, 0.45)';
        hCtx.fillRect(x0 + 5, y0 + 5, Math.max(6, bw - 10), rowH - 10);

        dCtx.fillStyle = 'rgba(62, 53, 41, 0.48)';
        dCtx.fillRect(x0, y0, 2, rowH);
        dCtx.fillStyle = 'rgba(255, 252, 244, 0.28)';
        dCtx.fillRect(x0 + 2, y0 + 2, 1, rowH - 3);
        hCtx.fillStyle = '#424242';
        hCtx.fillRect(x0, y0, 3, rowH);
      }

      dCtx.fillStyle = 'rgba(58, 49, 38, 0.52)';
      dCtx.fillRect(0, y0, size, 2);
      dCtx.fillStyle = 'rgba(255, 252, 244, 0.30)';
      dCtx.fillRect(0, y0 + 2, size, 1);
      hCtx.fillStyle = '#3c3c3c';
      hCtx.fillRect(0, y0, size, 3);
    }

    var map = new THREE.CanvasTexture(diffCanvas);
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(0.55, 0.55);
    if (THREE.sRGBEncoding) map.encoding = THREE.sRGBEncoding;

    var normalMap = buildSobelNormalTexture(THREE, hCanvas, 2.6, 0.55, 0.55);
    return { map: map, normalMap: normalMap };
  }

  function createMossyTidalRockPBR(THREE) {
    var size = 256;
    var diffCanvas = document.createElement('canvas');
    diffCanvas.width = size;
    diffCanvas.height = size;
    var dCtx = diffCanvas.getContext('2d');

    var hCanvas = document.createElement('canvas');
    hCanvas.width = size;
    hCanvas.height = size;
    var hCtx = hCanvas.getContext('2d');

    dCtx.fillStyle = '#686d5f';
    dCtx.fillRect(0, 0, size, size);
    hCtx.fillStyle = '#808080';
    hCtx.fillRect(0, 0, size, size);

    for (var i = 0; i < 900; i++) {
      var rx = (i * 97) % size;
      var ry = (i * 163) % size;
      var rw = 6 + (i % 20);
      var rh = 4 + ((i * 7) % 14);
      if (i % 4 === 0) {
        dCtx.fillStyle = (i % 8 === 0) ? 'rgba(68, 102, 56, 0.42)' : 'rgba(92, 122, 64, 0.34)';
        hCtx.fillStyle = 'rgba(215, 215, 215, 0.35)';
      } else if (i % 4 === 1) {
        dCtx.fillStyle = 'rgba(38, 44, 42, 0.34)';
        hCtx.fillStyle = 'rgba(42, 42, 42, 0.42)';
      } else if (i % 4 === 2) {
        dCtx.fillStyle = 'rgba(158, 150, 132, 0.28)';
        hCtx.fillStyle = 'rgba(175, 175, 175, 0.25)';
      } else {
        dCtx.fillStyle = 'rgba(220, 216, 202, 0.18)';
        hCtx.fillStyle = 'rgba(235, 235, 235, 0.22)';
      }
      dCtx.beginPath();
      dCtx.ellipse(rx, ry, rw * 0.5, rh * 0.5, (i % 6) * 0.5, 0, Math.PI * 2);
      dCtx.fill();

      hCtx.beginPath();
      hCtx.ellipse(rx, ry, rw * 0.5, rh * 0.5, (i % 6) * 0.5, 0, Math.PI * 2);
      hCtx.fill();
    }

    var map = new THREE.CanvasTexture(diffCanvas);
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(1.4, 1.4);
    if (THREE.sRGBEncoding) map.encoding = THREE.sRGBEncoding;

    var normalMap = buildSobelNormalTexture(THREE, hCanvas, 2.8, 1.4, 1.4);
    return { map: map, normalMap: normalMap };
  }

  // Low-profile tidal reef ledge geometry nestled around pier bases at the waterline
  function buildMossyKarstGeometry(THREE, radius, seed) {
    var geo = new THREE.IcosahedronGeometry(radius, 1);
    var pos = geo.attributes.position;
    for (var i = 0; i < pos.count; i++) {
      var vx = pos.getX(i);
      var vy = pos.getY(i);
      var vz = pos.getZ(i);
      var len = Math.hypot(vx, vy, vz) || 1.0;
      var nx = vx / len;
      var ny = vy / len;
      var nz = vz / len;

      var strata = Math.sin(ny * 6.2 + seed * 1.7) * 0.12;
      var crag = Math.sin(nx * 4.1 + seed) * Math.cos(nz * 3.9 - seed * 0.8) * 0.20;
      var scale = 1.0 + strata + crag;

      vx *= scale * 1.28;
      vz *= scale * 1.22;
      if (vy < 0) {
        vy *= 0.95;
      } else {
        vy *= 0.46 * scale; // Low coastal reef shelf so it never blocks the arch opening
      }
      pos.setXYZ(i, vx, vy, vz);
    }
    geo.computeVertexNormals();
    return geo;
  }

  // Build a true radial wedge-shaped bevelled stone voussoir block
  function buildBevelledVoussoirGeometry(THREE, innerHalfW, outerHalfW, radialH, depthX) {
    var sh = new THREE.Shape();
    sh.moveTo(-innerHalfW, -radialH * 0.5);
    sh.lineTo(innerHalfW, -radialH * 0.5);
    sh.lineTo(outerHalfW, radialH * 0.5);
    sh.lineTo(-outerHalfW, radialH * 0.5);
    sh.closePath();

    var geo = new THREE.ExtrudeGeometry(sh, {
      depth: depthX,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.016,
      bevelSegments: 1
    });
    geo.translate(0, 0, -depthX * 0.5);
    geo.rotateY(Math.PI * 0.5);
    geo.computeVertexNormals();
    return geo;
  }

  // ==========================================================================
  // 2. MONUMENTAL CAUSEWAY SEA-ARCHES, VOUSSOIRS, KEYSTONES & MOSSY FOOTINGS
  // ==========================================================================
  function buildCausewayViaducts(THREE, parent) {
    viaductGroup = new THREE.Group();
    viaductGroup.name = 'PhraxosCausewayViaducts';
    parent.add(viaductGroup);

    var ashlarPBR = createViaductAshlarPBR(THREE);
    var mossyPBR = createMossyTidalRockPBR(THREE);

    var matSpandrelAshlar = new THREE.MeshStandardMaterial({
      map: ashlarPBR.map,
      normalMap: ashlarPBR.normalMap,
      normalScale: new THREE.Vector2(0.95, 0.95),
      color: 0xeae2d0,
      roughness: 0.62,
      metalness: 0.04
    });

    var matVoussoirStone = new THREE.MeshStandardMaterial({
      map: ashlarPBR.map,
      normalMap: ashlarPBR.normalMap,
      normalScale: new THREE.Vector2(0.75, 0.75),
      color: 0xf7f2e7,
      roughness: 0.46,
      metalness: 0.05
    });

    var matTerracottaTrim = new THREE.MeshStandardMaterial({
      map: ashlarPBR.map,
      normalMap: ashlarPBR.normalMap,
      normalScale: new THREE.Vector2(0.65, 0.65),
      color: 0xc25b3f,
      roughness: 0.56,
      metalness: 0.05
    });

    var matMossyFooting = new THREE.MeshStandardMaterial({
      map: mossyPBR.map,
      normalMap: mossyPBR.normalMap,
      normalScale: new THREE.Vector2(1.1, 1.1),
      color: 0x848d77,
      roughness: 0.84,
      metalness: 0.03
    });

    var matBronzeRelief = new THREE.MeshStandardMaterial({
      color: 0xc8933c,
      roughness: 0.32,
      metalness: 0.80
    });

    // Fast 2-octave procedural sea-foam ShaderMaterial (shared across all 3 viaducts, GPU wave-synced, pow()-free!)
    var initPreset = ATMOS_LIGHT_MODES[currentLightingMode] || ATMOS_LIGHT_MODES[1];
    currentFoamColor = new THREE.Color(initPreset.foamHex);
    targetFoamColor = currentFoamColor.clone();
    currentFoamOpacity = initPreset.foamOpacity;
    targetFoamOpacity = currentFoamOpacity;

    foamSharedUniforms = {
      uTime: { value: 0 },
      uWaveTime: { value: 0 },
      uWaveScale: { value: 1.0 },
      uColor: { value: currentFoamColor.clone() },
      uOpacity: { value: currentFoamOpacity }
    };

    var foamShaderMat = new THREE.ShaderMaterial({
      uniforms: foamSharedUniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      vertexShader: [
        'attribute vec4 aPierMeta;',
        'uniform float uWaveTime;',
        'uniform float uWaveScale;',
        'varying vec2 vUv;',
        'varying vec3 vWorldPos;',
        'varying float vPhase;',
        'void main() {',
        '  vUv = uv;',
        '  vPhase = aPierMeta.w;',
        '  float wx = aPierMeta.x;',
        '  float wz = aPierMeta.z + 26.0;',
        '  float w1 = sin(wx * 0.18 + wz * 0.12 + uWaveTime * 1.25) * 0.18;',
        '  float w2 = cos(wx * 0.42 - wz * 0.35 + uWaveTime * 1.7) * 0.08;',
        '  float w3 = sin(wx * 0.95 + wz * 0.82 + uWaveTime * 2.5) * 0.035;',
        '  float waveElev = (w1 + w2 + w3) * uWaveScale;',
        '  float swellScale = 1.0 + 0.055 * sin(uWaveTime * 1.3 + vPhase) - waveElev * 0.12;',
        '  vec3 wp = vec3(',
        '    aPierMeta.x + position.x * swellScale,',
        '    aPierMeta.y + waveElev,',
        '    aPierMeta.z + position.z * swellScale',
        '  );',
        '  vWorldPos = wp;',
        '  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime;',
        'uniform vec3 uColor;',
        'uniform float uOpacity;',
        'varying vec2 vUv;',
        'varying vec3 vWorldPos;',
        'varying float vPhase;',
        'float hash(vec2 p) {',
        '  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);',
        '}',
        'float vnoise(vec2 p) {',
        '  vec2 i = floor(p);',
        '  vec2 f = fract(p);',
        '  f = f * f * (3.0 - 2.0 * f);',
        '  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),',
        '             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);',
        '}',
        'float fbm2(vec2 p) {',
        '  float v = 0.6667 * vnoise(p);',
        '  p = p * 2.07 + vec2(1.7, 9.2);',
        '  return v + 0.3333 * vnoise(p);',
        '}',
        'void main() {',
        '  vec2 c = (vUv - 0.5) * 2.0;',
        '  float r = length(c);',
        '  if (r > 0.99) discard;',
        '  float ux = clamp(vUv.x, 0.0, 1.0);',
        '  float uy = clamp(vUv.y, 0.0, 1.0);',
        '  float bx = clamp(4.0 * ux * (1.0 - ux), 0.0, 1.0);',
        '  float by = clamp(4.0 * uy * (1.0 - uy), 0.0, 1.0);',
        '  float quadMask = bx * bx * by * by;',
        '  float breath = 0.045 * sin(uTime * 1.45 + vPhase);',
        '  float ringBand = smoothstep(0.18, 0.46, r + breath) * (1.0 - smoothstep(0.56, 0.96, r + breath));',
        '  if (ringBand * quadMask < 0.002) discard;',
        '  vec2 swirl = 0.24 * vec2(sin(c.y * 3.8 + uTime * 0.32 + vPhase), cos(c.x * 3.8 - uTime * 0.27 - vPhase));',
        '  float lace = fbm2(c * 4.8 + swirl - vec2(uTime * 0.14, 0.0));',
        '  float ripples = 0.5 + 0.5 * sin((r - uTime * 0.22) * 22.0 + lace * 4.2 + vPhase);',
        '  float foamAlpha = ringBand * quadMask * smoothstep(0.28, 0.78, lace * 0.78 + ripples * 0.28);',
        '  float distFade = 1.0 - smoothstep(50.0, 65.0, length(cameraPosition - vWorldPos));',
        '  float finalA = clamp(foamAlpha * uOpacity * distFade, 0.0, 1.0);',
        '  if (finalA < 0.0004) discard;',
        '  gl_FragColor = vec4(uColor, finalA);',
        '}'
      ].join('\n')
    });

    // Helper to build an open through-vaulted classical segmental spandrel barrel
    var buildOpenArchSpandrelGeo = function (dxSpan, halfBlockZ) {
      var ySpring = -0.58;
      var yCrown = 0.38;
      var rise = yCrown - ySpring;
      var archR = (rise * rise + dxSpan * dxSpan) / (2.0 * rise);
      var archCenterY = yCrown - archR;
      var angRight = Math.atan2(ySpring - archCenterY, dxSpan);
      var angLeft = Math.PI - angRight;

      var spShape = new THREE.Shape();
      spShape.moveTo(-halfBlockZ, ySpring);
      spShape.lineTo(-dxSpan, ySpring);
      spShape.absarc(0.0, archCenterY, archR, angLeft, angRight, true);
      spShape.lineTo(halfBlockZ, ySpring);
      spShape.lineTo(halfBlockZ, 0.50);
      spShape.lineTo(-halfBlockZ, 0.50);
      spShape.closePath();

      var geo = new THREE.ExtrudeGeometry(spShape, {
        depth: 4.16,
        bevelEnabled: false,
        curveSegments: 20
      });
      geo.translate(0, 0, -2.08);
      geo.rotateY(Math.PI * 0.5);
      geo.computeVertexNormals();

      return {
        geo: geo,
        archR: archR,
        archCenterY: archCenterY,
        angRight: angRight,
        yCrown: yCrown
      };
    };

    var VIADUCT_SPECS = [
      {
        zCenter: -7.5,
        arches: [{ az: -1.01, dxSpan: 1.30, halfBlockZ: 1.66 }],
        piers: [-2.62, 0.60],
        abutments: [
          { cz: -4.88, len: 3.94 },
          { cz: 3.88, len: 5.94 }
        ]
      },
      {
        zCenter: -41.0,
        arches: [
          { az: -1.62, dxSpan: 1.28, halfBlockZ: 1.62 },
          { az: 1.62, dxSpan: 1.28, halfBlockZ: 1.62 }
        ],
        piers: [-3.22, 0.00, 3.22],
        abutments: [
          { cz: -5.18, len: 3.34 },
          { cz: 5.18, len: 3.34 }
        ]
      },
      {
        zCenter: -75.0,
        arches: [
          { az: -1.22, dxSpan: 1.16, halfBlockZ: 1.48 },
          { az: 1.74, dxSpan: 1.16, halfBlockZ: 1.48 }
        ],
        piers: [-2.70, 0.26, 3.22],
        abutments: [
          { cz: -4.92, len: 3.86 },
          { cz: 5.18, len: 3.34 }
        ]
      }
    ];

    // Source stonework primitives (disposed immediately after baking into merged VBOs)
    var tempGeos = [];
    var trackGeo = function (g) {
      tempGeos.push(g);
      return g;
    };

    var voussoirGeo = trackGeo(buildBevelledVoussoirGeometry(THREE, 0.098, 0.126, 0.26, 0.14));
    var keystoneGeo = trackGeo(buildBevelledVoussoirGeometry(THREE, 0.132, 0.178, 0.36, 0.20));
    var keystoneScrollGeo = trackGeo(new THREE.BoxGeometry(0.24, 0.10, 0.28));
    var rosetteRingGeo = trackGeo(new THREE.TorusGeometry(0.16, 0.028, 6, 12));
    var rosetteBossGeo = trackGeo(new THREE.SphereGeometry(0.075, 6, 6));

    var corniceTopGeo = trackGeo(new THREE.BoxGeometry(4.36, 0.08, 13.76));
    var corniceFriezeGeo = trackGeo(new THREE.BoxGeometry(4.24, 0.07, 13.72));
    var dentilGeo = trackGeo(new THREE.BoxGeometry(4.30, 0.055, 0.17));

    var pierCoreGeo = trackGeo(new THREE.BoxGeometry(4.18, 2.26, 0.68));
    var pierSubBaseGeo = trackGeo(new THREE.BoxGeometry(4.56, 0.50, 1.06));
    var batteredButtressGeo = trackGeo(new THREE.CylinderGeometry(0.32, 0.46, 2.20, 4));
    var pierCapitalGeo = trackGeo(new THREE.BoxGeometry(0.56, 0.10, 0.68));
    var cutwaterPrismGeo = trackGeo(new THREE.CylinderGeometry(0.26, 0.40, 1.92, 4));
    var cutwaterHoodGeo = trackGeo(new THREE.ConeGeometry(0.28, 0.28, 4));

    // Material buckets across all 3 viaducts (merges ~380 meshes -> 5 static VBO meshes!)
    var bucketSpandrel = [];
    var bucketVoussoir = [];
    var bucketTerracotta = [];
    var bucketMossy = [];
    var bucketBronze = [];
    foamBatches = [];

    for (var vIdx = 0; vIdx < VIADUCT_SPECS.length; vIdx++) {
      var spec = VIADUCT_SPECS[vIdx];
      var zCenter = spec.zCenter;
      var isTerra = (vIdx === 1);
      var accentBucket = isTerra ? bucketTerracotta : bucketVoussoir;

      // Moulded cornice & dentil stringcourse
      pushBakedPart(accentBucket, corniceTopGeo, 0, 0.545, zCenter, 0, 0, 0, 1, 1, 1);
      pushBakedPart(bucketSpandrel, corniceFriezeGeo, 0, 0.47, zCenter, 0, 0, 0, 1, 1, 1);

      for (var d = -13; d <= 13; d++) {
        pushBakedPart(bucketVoussoir, dentilGeo, 0, 0.435, zCenter + d * 0.48, 0, 0, 0, 1, 1, 1);
      }

      // Open through-vaulted sea-arches over the Aegean channel
      for (var a = 0; a < spec.arches.length; a++) {
        var archDef = spec.arches[a];
        var az = archDef.az;
        var builtArch = buildOpenArchSpandrelGeo(archDef.dxSpan, archDef.halfBlockZ);
        trackGeo(builtArch.geo);

        pushBakedPart(bucketSpandrel, builtArch.geo, 0, 0, zCenter + az, 0, 0, 0, 1, 1, 1);

        var totalHalfSweep = Math.PI * 0.5 - builtArch.angRight;
        for (var side = -1; side <= 1; side += 2) {
          var faceX = side * 2.10;
          for (var v = -6; v <= 6; v++) {
            var frac = v / 6.35;
            var theta = Math.PI * 0.5 - frac * totalHalfSweep;
            var isKey = (v === 0);
            var rMid = builtArch.archR + (isKey ? 0.14 : 0.115);
            var vz = zCenter + az + Math.cos(theta) * rMid;
            var vy = builtArch.archCenterY + Math.sin(theta) * rMid;

            pushBakedPart(
              isKey ? accentBucket : bucketVoussoir,
              isKey ? keystoneGeo : voussoirGeo,
              faceX + (isKey ? side * 0.035 : 0),
              vy,
              vz,
              -(theta - Math.PI * 0.5),
              0,
              0,
              1,
              1,
              1
            );

            if (isKey) {
              pushBakedPart(bucketVoussoir, keystoneScrollGeo, faceX + side * 0.045, builtArch.yCrown + 0.12, zCenter + az, 0, 0, 0, 1, 1, 1);
              pushBakedPart(bucketBronze, rosetteBossGeo, faceX + side * 0.12, vy + 0.015, zCenter + az, 0, 0, 0, 0.55, 1.0, 1.0);
            }
          }
        }
      }

      // Monumental battered sea-piers, cutwaters & waterline footings + 1 merged sea-foam mesh per viaduct
      var nPiers = spec.piers.length;
      var foamPos = new Float32Array(nPiers * 6 * 3);
      var foamUv = new Float32Array(nPiers * 6 * 2);
      var foamMeta = new Float32Array(nPiers * 6 * 4);
      var fHw = 2.90;
      var fHz = 1.175;
      var quadCorners = [
        [-fHw, -fHz, 0.0, 1.0],
        [-fHw, fHz, 0.0, 0.0],
        [fHw, -fHz, 1.0, 1.0],
        [-fHw, fHz, 0.0, 0.0],
        [fHw, fHz, 1.0, 0.0],
        [fHw, -fHz, 1.0, 1.0]
      ];

      for (var p = 0; p < nPiers; p++) {
        var pz = spec.piers[p];
        var worldPz = zCenter + pz;

        pushBakedPart(bucketSpandrel, pierCoreGeo, 0, -0.60, worldPz, 0, 0, 0, 1, 1, 1);
        pushBakedPart(bucketMossy, pierSubBaseGeo, 0, -1.52, worldPz, 0, 0, 0, 1, 1, 1);

        for (var sx = -1; sx <= 1; sx += 2) {
          pushBakedPart(bucketSpandrel, batteredButtressGeo, sx * 2.12, -0.58, worldPz, 0, Math.PI * 0.25, 0, 0.76, 1.0, 0.92);
          pushBakedPart(accentBucket, pierCapitalGeo, sx * 2.14, 0.52, worldPz, 0, 0, 0, 1, 1, 1);
          pushBakedPart(bucketVoussoir, rosetteRingGeo, sx * 2.28, 0.33, worldPz, 0, Math.PI * 0.5, 0, 1, 1, 1);
          pushBakedPart(bucketBronze, rosetteBossGeo, sx * 2.30, 0.33, worldPz, 0, 0, 0, 0.45, 0.85, 0.85);
          pushBakedPart(bucketMossy, cutwaterPrismGeo, sx * 2.34, -0.80, worldPz, 0, Math.PI * 0.25, 0, 0.84, 1.0, 1.02);
          pushBakedPart(bucketVoussoir, cutwaterHoodGeo, sx * 2.32, 0.28, worldPz, 0, Math.PI * 0.25, 0, 0.84, 1.0, 1.02);

          var rockSeed = vIdx * 13.7 + p * 5.3 + (sx > 0 ? 2.1 : 0.4);
          var fRockGeo = trackGeo(buildMossyKarstGeometry(THREE, 0.36, rockSeed));
          pushBakedPart(bucketMossy, fRockGeo, sx * 2.38, -0.48, worldPz, 0, rockSeed, 0, 1, 1, 1);
        }

        var phaseVal = vIdx * 2.1 + p * 1.7;
        for (var qc = 0; qc < 6; qc++) {
          var vIndex = p * 6 + qc;
          var corner = quadCorners[qc];
          foamPos[vIndex * 3] = corner[0];
          foamPos[vIndex * 3 + 1] = 0.0;
          foamPos[vIndex * 3 + 2] = corner[1];
          foamUv[vIndex * 2] = corner[2];
          foamUv[vIndex * 2 + 1] = corner[3];
          foamMeta[vIndex * 4] = 0.0;
          foamMeta[vIndex * 4 + 1] = -0.345;
          foamMeta[vIndex * 4 + 2] = worldPz;
          foamMeta[vIndex * 4 + 3] = phaseVal;
        }
      }

      var vFoamGeo = new THREE.BufferGeometry();
      vFoamGeo.setAttribute('position', new THREE.Float32BufferAttribute(foamPos, 3));
      vFoamGeo.setAttribute('uv', new THREE.Float32BufferAttribute(foamUv, 2));
      vFoamGeo.setAttribute('aPierMeta', new THREE.Float32BufferAttribute(foamMeta, 4));
      var vFoamMesh = new THREE.Mesh(vFoamGeo, foamShaderMat);
      vFoamMesh.name = 'PhraxosViaductFoam_' + vIdx;
      vFoamMesh.frustumCulled = false;
      vFoamMesh.renderOrder = 2;
      vFoamMesh.raycast = function () {};
      viaductGroup.add(vFoamMesh);
      foamBatches.push({ mesh: vFoamMesh, anchorZ: zCenter });

      // Flanking ashlar headland abutments
      for (var e = 0; e < spec.abutments.length; e++) {
        var ab = spec.abutments[e];
        var abGeo = trackGeo(new THREE.BoxGeometry(4.14, 0.88, ab.len));
        pushBakedPart(bucketSpandrel, abGeo, 0, 0.06, zCenter + ab.cz, 0, 0, 0, 1, 1, 1);
      }
    }

    // Emit 1 merged BufferGeometry per material; castShadow = true ONLY on structural spandrel/pier mass!
    var mSpandrel = buildMergedMaterialMesh(THREE, bucketSpandrel, matSpandrelAshlar, true, true, 'PhraxosViaducts_SpandrelAshlar');
    var mVoussoir = buildMergedMaterialMesh(THREE, bucketVoussoir, matVoussoirStone, false, true, 'PhraxosViaducts_VoussoirStone');
    var mTerra = buildMergedMaterialMesh(THREE, bucketTerracotta, matTerracottaTrim, false, true, 'PhraxosViaducts_TerracottaTrim');
    var mMossy = buildMergedMaterialMesh(THREE, bucketMossy, matMossyFooting, false, true, 'PhraxosViaducts_MossyFootings');
    var mBronze = buildMergedMaterialMesh(THREE, bucketBronze, matBronzeRelief, false, true, 'PhraxosViaducts_BronzeReliefs');

    if (mSpandrel) viaductGroup.add(mSpandrel);
    if (mVoussoir) viaductGroup.add(mVoussoir);
    if (mTerra) viaductGroup.add(mTerra);
    if (mMossy) viaductGroup.add(mMossy);
    if (mBronze) viaductGroup.add(mBronze);

    for (var tg = 0; tg < tempGeos.length; tg++) {
      if (tempGeos[tg] && typeof tempGeos[tg].dispose === 'function') {
        tempGeos[tg].dispose();
      }
    }

    disableRaycastRecursive(viaductGroup);
  }

  // ==========================================================================
  // 3. BATCHED VOLUMETRIC SUN / MOONLIGHT SHAFTS (4 HEADLAND BATCHES, 65m CULL)
  // ==========================================================================
  function buildVolumetricLightShafts(THREE, parent) {
    var shaftsGroup = new THREE.Group();
    shaftsGroup.name = 'PhraxosLightShafts';
    parent.add(shaftsGroup);

    var modePreset = ATMOS_LIGHT_MODES[currentLightingMode] || ATMOS_LIGHT_MODES[1];
    currentShaftColor = new THREE.Color(modePreset.shaftHex);
    targetShaftColor = currentShaftColor.clone();
    currentShaftOpacity = modePreset.shaftOpacity;
    targetShaftOpacity = modePreset.shaftOpacity;

    var initDir = new THREE.Vector3(
      modePreset.beamDir[0],
      modePreset.beamDir[1],
      modePreset.beamDir[2]
    ).normalize();
    currentBeamQuat = new THREE.Quaternion(initDir.z, 0, -initDir.x, 1.0 + initDir.y).normalize();
    targetBeamQuat = currentBeamQuat.clone();

    var beamQuatUniform = THREE.Vector4
      ? new THREE.Vector4(currentBeamQuat.x, currentBeamQuat.y, currentBeamQuat.z, currentBeamQuat.w)
      : { x: currentBeamQuat.x, y: currentBeamQuat.y, z: currentBeamQuat.z, w: currentBeamQuat.w, set: function (x, y, z, w) { this.x = x; this.y = y; this.z = z; this.w = w; } };

    shaftUniforms = {
      uTime: { value: 0 },
      uColor: { value: currentShaftColor.clone() },
      uOpacity: { value: currentShaftOpacity },
      uBeamQuat: { value: beamQuatUniform }
    };

    var shaftMat = new THREE.ShaderMaterial({
      uniforms: shaftUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      vertexShader: [
        'attribute vec3 aAnchor;',
        'uniform vec4 uBeamQuat;',
        'varying vec2 vUv;',
        'varying vec3 vWorldPos;',
        'varying vec3 vWorldNormal;',
        'vec3 quatRot(vec4 q, vec3 v) {',
        '  return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v);',
        '}',
        'void main() {',
        '  vUv = uv;',
        '  vec3 wp = aAnchor + quatRot(uBeamQuat, position);',
        '  vWorldPos = wp;',
        '  vWorldNormal = quatRot(uBeamQuat, normal);',
        '  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime;',
        'uniform vec3 uColor;',
        'uniform float uOpacity;',
        'varying vec2 vUv;',
        'varying vec3 vWorldPos;',
        'varying vec3 vWorldNormal;',
        'void main() {',
        '  float ux = clamp(vUv.x, 0.0, 1.0);',
        '  float uy = clamp(vUv.y, 0.0, 1.0);',
        '  float bx = clamp(4.0 * ux * (1.0 - ux), 0.0, 1.0);',
        '  float dx = (ux - 0.5) * 2.85;',
        '  float horizFade = bx * bx * exp(-dx * dx);',
        '  float by = clamp(4.0 * uy * (1.0 - uy), 0.0, 1.0);',
        '  float vertFade = by * by * smoothstep(0.0, 0.28, uy) * smoothstep(1.0, 0.46, uy);',
        '  vec3 toCam = cameraPosition - vWorldPos;',
        '  float camDist = length(toCam);',
        '  vec3 viewDir = toCam / max(camDist, 0.001);',
        '  vec3 wn = vWorldNormal / max(length(vWorldNormal), 0.001);',
        '  float ndv = clamp(abs(dot(wn, viewDir)), 0.0, 1.0);',
        '  float grazingFade = ndv * ndv * (3.0 - 2.0 * ndv);',
        '  float nearFade = smoothstep(2.4, 7.0, camDist) * (1.0 - smoothstep(50.0, 65.0, camDist));',
        '  float dustWave = 0.86 + 0.14 * sin(ux * 9.42 + uTime * 0.38 + vWorldPos.z * 0.15)',
        '                        * cos(uy * 6.28 - uTime * 0.24 + vWorldPos.x * 0.12);',
        '  float alpha = clamp(horizFade * vertFade * grazingFade * nearFade * dustWave * uOpacity, 0.0, 1.0);',
        '  if (alpha < 0.0004) discard;',
        '  gl_FragColor = vec4(uColor, alpha);',
        '}'
      ].join('\n')
    });

    var shaftLen = 15.6;
    var segY = 4;
    var starAngles = [0.0, Math.PI / 3.0, (2.0 * Math.PI) / 3.0];
    shaftBatches = [];

    var buildShaftBatchMesh = function (anchors, centerZ, idx) {
      var vertsPerAnchor = starAngles.length * segY * 6;
      var totalV = anchors.length * vertsPerAnchor;
      var posArr = new Float32Array(totalV * 3);
      var normArr = new Float32Array(totalV * 3);
      var uvArr = new Float32Array(totalV * 2);
      var ancArr = new Float32Array(totalV * 3);
      var w = 0;

      var emitVert = function (px, py, pz, nx, ny, nz, u, v, ax, ay, az) {
        posArr[w * 3] = px;
        posArr[w * 3 + 1] = py;
        posArr[w * 3 + 2] = pz;
        normArr[w * 3] = nx;
        normArr[w * 3 + 1] = ny;
        normArr[w * 3 + 2] = nz;
        uvArr[w * 2] = u;
        uvArr[w * 2 + 1] = v;
        ancArr[w * 3] = ax;
        ancArr[w * 3 + 1] = ay;
        ancArr[w * 3 + 2] = az;
        w++;
      };

      for (var a = 0; a < anchors.length; a++) {
        var an = anchors[a];
        for (var p = 0; p < starAngles.length; p++) {
          var ang = starAngles[p];
          var ca = Math.cos(ang);
          var sa = Math.sin(ang);
          for (var iy = 0; iy < segY; iy++) {
            var v0 = iy / segY;
            var v1 = (iy + 1) / segY;
            var y0 = v0 * shaftLen;
            var y1 = v1 * shaftLen;
            var hw0 = 2.1 * (1.26 - 0.50 * v0) * an.ws;
            var hw1 = 2.1 * (1.26 - 0.50 * v1) * an.ws;

            emitVert(-hw0 * ca, y0, hw0 * sa, sa, 0, ca, 0.0, v0, an.x, an.y, an.z);
            emitVert(hw0 * ca, y0, -hw0 * sa, sa, 0, ca, 1.0, v0, an.x, an.y, an.z);
            emitVert(-hw1 * ca, y1, hw1 * sa, sa, 0, ca, 0.0, v1, an.x, an.y, an.z);

            emitVert(hw0 * ca, y0, -hw0 * sa, sa, 0, ca, 1.0, v0, an.x, an.y, an.z);
            emitVert(hw1 * ca, y1, -hw1 * sa, sa, 0, ca, 1.0, v1, an.x, an.y, an.z);
            emitVert(-hw1 * ca, y1, hw1 * sa, sa, 0, ca, 0.0, v1, an.x, an.y, an.z);
          }
        }
      }

      var bGeo = new THREE.BufferGeometry();
      bGeo.setAttribute('position', new THREE.Float32BufferAttribute(posArr, 3));
      bGeo.setAttribute('normal', new THREE.Float32BufferAttribute(normArr, 3));
      bGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvArr, 2));
      bGeo.setAttribute('aAnchor', new THREE.Float32BufferAttribute(ancArr, 3));

      var bMesh = new THREE.Mesh(bGeo, shaftMat);
      bMesh.name = 'PhraxosLightShaftBatch_' + idx;
      bMesh.frustumCulled = false;
      bMesh.renderOrder = 4;
      bMesh.raycast = function () {};
      shaftsGroup.add(bMesh);
      shaftBatches.push({ mesh: bMesh, anchorZ: centerZ });
    };

    for (var h = 0; h < HEADLANDS.length; h++) {
      var hl = HEADLANDS[h];
      var hlAnchors = [];
      for (var k = 0; k < hl.angles.length; k++) {
        var rad = (hl.angles[k] * Math.PI) / 180.0;
        var sx = hl.cx + Math.sin(rad) * (hl.colR - 1.5);
        var sz = hl.cz + Math.cos(rad) * (hl.colR - 1.5);
        hlAnchors.push({ x: sx, y: -0.25, z: sz, ws: 1.05 + (k % 2) * 0.18 });
      }
      if (h === 0) {
        hlAnchors.push({ x: 0.0, y: -0.15, z: 3.8, ws: 1.36 });
        hlAnchors.push({ x: -3.8, y: -0.05, z: 13.6, ws: 1.18 });
      }
      buildShaftBatchMesh(hlAnchors, hl.cz, h);
    }

    disableRaycastRecursive(shaftsGroup);
  }

  // ==========================================================================
  // 4. FAST 2-OCTAVE COVE SEA-MIST RIBBONS (65m CULL) & 30Hz POLLEN/FIREFLIES
  // ==========================================================================
  function buildCoveMistAndMotes(THREE, parent) {
    var mistGroup = new THREE.Group();
    mistGroup.name = 'PhraxosCoveMist';
    parent.add(mistGroup);

    var preset = ATMOS_LIGHT_MODES[currentLightingMode] || ATMOS_LIGHT_MODES[1];
    currentMistColA = new THREE.Color(preset.mistColorA);
    targetMistColA = currentMistColA.clone();
    currentMistColB = new THREE.Color(preset.mistColorB);
    targetMistColB = currentMistColB.clone();
    currentMistOpacity = preset.mistOpacity;
    targetMistOpacity = preset.mistOpacity;

    mistUniforms = {
      uTime: { value: 0 },
      uColorA: { value: currentMistColA.clone() },
      uColorB: { value: currentMistColB.clone() },
      uOpacity: { value: currentMistOpacity }
    };

    // Lightweight 2-octave sea-mist shader (cuts transparent overdraw ALU by >80%, pow()-free!)
    var mistShaderMat = new THREE.ShaderMaterial({
      uniforms: mistUniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      vertexShader: [
        'uniform float uTime;',
        'varying vec2 vUv;',
        'varying vec3 vWorldPos;',
        'void main() {',
        '  vUv = uv;',
        '  vec3 pos = position;',
        '  pos.y += sin(pos.x * 0.24 + uTime * 0.38) * 0.06 + cos(pos.z * 0.31 - uTime * 0.29) * 0.05;',
        '  pos.z += sin(pos.x * 0.18 + uTime * 0.28) * 0.24;',
        '  vec4 wp = modelMatrix * vec4(pos, 1.0);',
        '  vWorldPos = wp.xyz;',
        '  gl_Position = projectionMatrix * viewMatrix * wp;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime;',
        'uniform vec3 uColorA;',
        'uniform vec3 uColorB;',
        'uniform float uOpacity;',
        'varying vec2 vUv;',
        'varying vec3 vWorldPos;',
        'float hash(vec2 p) {',
        '  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);',
        '}',
        'float vnoise(vec2 p) {',
        '  vec2 i = floor(p);',
        '  vec2 f = fract(p);',
        '  f = f * f * (3.0 - 2.0 * f);',
        '  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),',
        '             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);',
        '}',
        'float fbm2(vec2 p) {',
        '  float v = 0.6667 * vnoise(p);',
        '  p = p * 2.03 + vec2(3.1, 5.7);',
        '  return v + 0.3333 * vnoise(p);',
        '}',
        'void main() {',
        '  float ux = clamp(vUv.x, 0.0, 1.0);',
        '  float uy = clamp(vUv.y, 0.0, 1.0);',
        '  float bx = clamp(4.0 * ux * (1.0 - ux), 0.0, 1.0);',
        '  float by = clamp(4.0 * uy * (1.0 - uy), 0.0, 1.0);',
        '  float env = bx * bx * by * by;',
        '  if (env < 0.002) discard;',
        '  vec2 baseP = vUv * vec2(3.2, 2.0) + vec2(uTime * 0.026, -uTime * 0.014);',
        '  vec2 flow = 0.32 * vec2(sin(baseP.y * 2.2 + uTime * 0.14), cos(baseP.x * 1.9 - uTime * 0.11));',
        '  float billow = fbm2(baseP + flow);',
        '  float wisp = smoothstep(0.26, 0.78, billow) * env;',
        '  float camDist = length(cameraPosition - vWorldPos);',
        '  float nearFade = smoothstep(2.6, 8.8, camDist) * (1.0 - smoothstep(50.0, 65.0, camDist));',
        '  vec3 col = mix(uColorB, uColorA, smoothstep(0.28, 0.76, billow));',
        '  float finalA = clamp(wisp * nearFade * uOpacity, 0.0, 1.0);',
        '  if (finalA < 0.0004) discard;',
        '  gl_FragColor = vec4(col, finalA);',
        '}'
      ].join('\n')
    });

    var ribbonGeo = new THREE.PlaneGeometry(24.0, 12.5, 10, 5);
    ribbonGeo.rotateX(-Math.PI * 0.5);

    var mistPlacements = [
      { x: -11.5, y: -0.18, z: -8.5, sx: 1.05, sz: 0.92, rot: 0.16, speed: 0.22 },
      { x: 11.8, y: -0.14, z: -8.0, sx: 1.10, sz: 0.96, rot: -0.20, speed: -0.19 },
      { x: -10.2, y: -0.16, z: -41.0, sx: 1.14, sz: 1.02, rot: -0.15, speed: 0.18 },
      { x: 10.5, y: -0.18, z: -41.2, sx: 1.10, sz: 0.98, rot: 0.24, speed: -0.21 },
      { x: -10.4, y: -0.16, z: -75.0, sx: 1.12, sz: 1.00, rot: 0.14, speed: 0.20 },
      { x: 10.8, y: -0.17, z: -74.6, sx: 1.14, sz: 0.98, rot: -0.19, speed: -0.17 },
      { x: 0.0, y: -0.12, z: -111.0, sx: 1.44, sz: 1.18, rot: 0.06, speed: 0.14 }
    ];

    mistRibbons = [];
    for (var m = 0; m < mistPlacements.length; m++) {
      var mp = mistPlacements[m];
      var rMesh = new THREE.Mesh(ribbonGeo, mistShaderMat);
      rMesh.position.set(mp.x, mp.y, mp.z);
      rMesh.scale.set(mp.sx, 1.0, mp.sz);
      rMesh.rotation.y = mp.rot;
      rMesh.renderOrder = 3;
      mistGroup.add(rMesh);
      mistRibbons.push({
        mesh: rMesh,
        baseX: mp.x,
        baseY: mp.y,
        baseZ: mp.z,
        speed: mp.speed,
        phase: m * 1.37
      });
    }

    disableRaycastRecursive(mistGroup);

    // Camera-proximity reactive Pollen & Nocturnal Bioluminescent Firefly Motes (throttled to 30Hz)
    var moteCount = 168;
    var positions = new Float32Array(moteCount * 3);
    var phases = new Float32Array(moteCount);
    var scales = new Float32Array(moteCount);
    var zoneKinds = new Float32Array(moteCount);
    moteData = [];

    for (var i = 0; i < moteCount; i++) {
      var mx = 0;
      var my = 1.2;
      var mz = 8.5;
      var driftR = 0.38 + (i % 5) * 0.14;
      var speed = 0.36 + (i % 7) * 0.08;
      var zoneKind = 0.0;
      var sc = 0.78 + (i % 5) * 0.16;

      if (i < 48) {
        // Olive groves & cypress canopy pollen / fireflies
        var ga = GROVE_ANCHORS[i % GROVE_ANCHORS.length];
        var gAng = i * 2.39996;
        var gRad = 0.7 + ((i * 29) % 100) * 0.026;
        mx = ga.x + Math.cos(gAng) * gRad;
        mz = ga.z + Math.sin(gAng) * gRad;
        my = ga.y - 0.55 + ((i * 17) % 24) * 0.11;
        zoneKind = 1.0;
        sc = 0.92 + (i % 4) * 0.18;
      } else if (i < 88) {
        // Marble altar sacred sanctuary halo motes
        var aa = ALTAR_ANCHORS[(i - 48) % ALTAR_ANCHORS.length];
        var aAng = i * 2.13;
        var aRad = 1.1 + ((i * 31) % 100) * 0.028;
        mx = aa.x + Math.cos(aAng) * aRad;
        mz = aa.z + Math.sin(aAng) * aRad;
        my = aa.y - 0.35 + ((i * 19) % 22) * 0.10;
        zoneKind = 2.0;
        sc = 0.88 + (i % 5) * 0.15;
      } else if (i < 124) {
        // Warm terrace brazier aura motes
        var ba = BRAZIER_ANCHORS[(i - 88) % BRAZIER_ANCHORS.length];
        var bAng = i * 2.71;
        var bRad = 0.55 + ((i * 23) % 100) * 0.018;
        mx = ba.x + Math.cos(bAng) * bRad;
        mz = ba.z + Math.sin(bAng) * bRad;
        my = ba.y + 0.15 + ((i * 13) % 18) * 0.11;
        zoneKind = 3.0;
        driftR = 0.28 + (i % 4) * 0.09;
        speed = 0.48 + (i % 5) * 0.09;
        sc = 0.82 + (i % 4) * 0.14;
      } else {
        // Broad Aegean headland & cove air motes
        var kGeneral = i - 124;
        var zone = kGeneral % 7;
        var anchorZ = 8.5;
        var spreadR = 13.5;
        var baseY = 1.1;

        if (zone === 0) { anchorZ = 8.5; spreadR = 14.2; baseY = 1.35; }
        else if (zone === 1) { anchorZ = -8.2; spreadR = 11.5; baseY = 0.65; }
        else if (zone === 2) { anchorZ = -24.0; spreadR = 12.8; baseY = 1.25; }
        else if (zone === 3) { anchorZ = -41.0; spreadR = 11.2; baseY = 0.65; }
        else if (zone === 4) { anchorZ = -58.0; spreadR = 12.8; baseY = 1.25; }
        else if (zone === 5) { anchorZ = -75.0; spreadR = 11.2; baseY = 0.65; }
        else { anchorZ = -92.0; spreadR = 13.2; baseY = 1.35; }

        var ang = i * 2.39996;
        var rad = (0.28 + 0.72 * (((i * 37) % 100) / 100.0)) * spreadR;
        mx = Math.cos(ang) * rad;
        mz = anchorZ + Math.sin(ang) * rad * 0.85;
        my = baseY + ((i * 19) % 26) * 0.11;
        zoneKind = 0.0;
      }

      positions[i * 3] = mx;
      positions[i * 3 + 1] = my;
      positions[i * 3 + 2] = mz;
      phases[i] = i * 1.17;
      scales[i] = sc;
      zoneKinds[i] = zoneKind;

      moteData.push({
        ox: mx,
        oy: my,
        oz: mz,
        driftR: driftR,
        speed: speed,
        phase: i * 0.73,
        zoneKind: zoneKind
      });
    }

    var moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    moteGeo.setAttribute('aPhase', new THREE.Float32BufferAttribute(phases, 1));
    moteGeo.setAttribute('aScale', new THREE.Float32BufferAttribute(scales, 1));
    moteGeo.setAttribute('aZoneKind', new THREE.Float32BufferAttribute(zoneKinds, 1));

    currentMoteColor = new THREE.Color(preset.moteHex);
    targetMoteColor = currentMoteColor.clone();
    currentMoteAccent = new THREE.Color(preset.moteAccentHex);
    targetMoteAccent = currentMoteAccent.clone();
    currentMoteOpacity = preset.moteOpacity;
    targetMoteOpacity = preset.moteOpacity;
    currentFireflyMix = preset.fireflyMix;
    targetFireflyMix = preset.fireflyMix;

    var dpr = (typeof window !== 'undefined' && window.devicePixelRatio) ? Math.min(window.devicePixelRatio, 2.0) : 1.0;
    moteUniforms = {
      uTime: { value: 0 },
      uColor: { value: currentMoteColor.clone() },
      uAccentColor: { value: currentMoteAccent.clone() },
      uOpacity: { value: currentMoteOpacity },
      uPixelRatio: { value: dpr },
      uPlayerPos: { value: new THREE.Vector3(-5.5, 2.75, 13.6) },
      uFireflyMix: { value: currentFireflyMix },
      uLandmarkProx: { value: 0.0 }
    };

    var moteShaderMat = new THREE.ShaderMaterial({
      uniforms: moteUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: [
        'attribute float aPhase;',
        'attribute float aScale;',
        'attribute float aZoneKind;',
        'uniform float uTime;',
        'uniform float uPixelRatio;',
        'uniform vec3 uPlayerPos;',
        'uniform float uFireflyMix;',
        'uniform float uLandmarkProx;',
        'varying float vTwinkle;',
        'varying float vAccentMix;',
        'void main() {',
        '  vec3 pos = position;',
        '  vec3 toP = pos - uPlayerPos;',
        '  float pDist = length(toP);',
        '  float nearBoost = 1.0 - smoothstep(1.8, 12.5, pDist);',
        '  float wakeLift = nearBoost * (0.14 + 0.10 * sin(uTime * 2.2 + aPhase));',
        '  pos.y += wakeLift;',
        '  float softWave = 0.45 + 0.55 * (0.5 + 0.5 * sin(uTime * 2.0 + aPhase));',
        '  float ffRaw = 0.5 + 0.5 * sin(uTime * (1.75 + fract(aPhase * 0.37) * 1.45) + aPhase * 3.1);',
        '  float ffPulse = 0.24 + 0.76 * (ffRaw * ffRaw * ffRaw);',
        '  float isGroveOrAltar = step(0.5, aZoneKind) * (1.0 - step(2.5, aZoneKind));',
        '  float isBrazier = step(2.5, aZoneKind);',
        '  float ffWeight = clamp(uFireflyMix * (0.55 + 0.45 * isGroveOrAltar), 0.0, 1.0);',
        '  float baseTwinkle = mix(softWave, ffPulse, ffWeight);',
        '  float proxGlow = 1.0 + nearBoost * (0.48 + 0.34 * uFireflyMix) + uLandmarkProx * 0.22 * step(0.5, aZoneKind);',
        '  vTwinkle = clamp(baseTwinkle * proxGlow, 0.0, 1.85);',
        '  vAccentMix = clamp(isBrazier * 0.78 + isGroveOrAltar * (0.28 + 0.48 * uFireflyMix) + nearBoost * 0.28, 0.0, 1.0);',
        '  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);',
        '  float dist = max(-mvPos.z, 1.2);',
        '  float sizeBoost = 1.0 + nearBoost * 0.36 + ffPulse * uFireflyMix * 0.24;',
        '  gl_PointSize = clamp((88.0 * aScale * sizeBoost * uPixelRatio) / dist, 1.5, 24.0);',
        '  gl_Position = projectionMatrix * mvPos;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform vec3 uColor;',
        'uniform vec3 uAccentColor;',
        'uniform float uOpacity;',
        'varying float vTwinkle;',
        'varying float vAccentMix;',
        'void main() {',
        '  vec2 c = (gl_PointCoord - 0.5) * 2.0;',
        '  float r2 = dot(c, c);',
        '  if (r2 > 1.0) discard;',
        '  float core = exp(-r2 * 10.5);',
        '  float halo = exp(-r2 * 4.0) * (1.0 - r2);',
        '  vec3 col = mix(uColor, uAccentColor, clamp(vAccentMix + core * 0.42, 0.0, 1.0));',
        '  float finalA = clamp((halo * 0.85 + core * 0.35) * vTwinkle * uOpacity, 0.0, 1.0);',
        '  if (finalA < 0.002) discard;',
        '  gl_FragColor = vec4(col, finalA);',
        '}'
      ].join('\n')
    });

    motePoints = new THREE.Points(moteGeo, moteShaderMat);
    motePoints.name = 'PhraxosAtmosphericMotes';
    motePoints.frustumCulled = false;
    motePoints.renderOrder = 5;
    motePoints.raycast = function () {};
    parent.add(motePoints);

    // Subtle Wind-Driven Ember Wisps Rising from Terrace & Sanctuary Fire Braziers (100% GPU animated)
    buildBrazierEmberWisps(THREE, parent, preset, dpr);
  }

  function buildBrazierEmberWisps(THREE, parent, preset, dpr) {
    var wispsPerBrazier = 13;
    var totalWisps = BRAZIER_ANCHORS.length * wispsPerBrazier;
    var origins = new Float32Array(totalWisps * 3);
    var params = new Float32Array(totalWisps * 4);

    for (var i = 0; i < totalWisps; i++) {
      var b = BRAZIER_ANCHORS[i % BRAZIER_ANCHORS.length];
      var idxInB = Math.floor(i / BRAZIER_ANCHORS.length);
      var jAng = (idxInB * 2.39996) + (i * 0.41);
      var jRad = 0.06 + ((i * 19) % 100) * 0.0032;

      origins[i * 3] = b.x + Math.cos(jAng) * jRad;
      origins[i * 3 + 1] = b.y + 0.08;
      origins[i * 3 + 2] = b.z + Math.sin(jAng) * jRad;

      // x = phase [0..1], y = rise speed, z = height span, w = swirl seed
      params[i * 4] = (idxInB / wispsPerBrazier) + ((i * 37) % 100) * 0.004;
      params[i * 4 + 1] = 0.14 + (idxInB % 5) * 0.032;
      params[i * 4 + 2] = 2.6 + (idxInB % 4) * 0.72;
      params[i * 4 + 3] = jAng;
    }

    var wispGeo = new THREE.BufferGeometry();
    wispGeo.setAttribute('position', new THREE.Float32BufferAttribute(origins, 3));
    wispGeo.setAttribute('aWispParam', new THREE.Float32BufferAttribute(params, 4));

    currentEmberOpacity = preset.emberOpacity;
    targetEmberOpacity = preset.emberOpacity;

    emberWispUniforms = {
      uTime: { value: 0 },
      uOpacity: { value: currentEmberOpacity },
      uPixelRatio: { value: dpr || 1.0 },
      uPlayerPos: { value: new THREE.Vector3(-5.5, 2.75, 13.6) }
    };

    var wispMat = new THREE.ShaderMaterial({
      uniforms: emberWispUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: [
        'attribute vec4 aWispParam;',
        'uniform float uTime;',
        'uniform float uPixelRatio;',
        'uniform vec3 uPlayerPos;',
        'varying float vLife;',
        'varying float vHeat;',
        'varying float vDistFade;',
        'void main() {',
        '  float prog = fract(uTime * aWispParam.y + aWispParam.x);',
        '  float swirl = aWispParam.w + prog * 7.2 + uTime * 1.15;',
        '  float gust = 0.65 + 0.35 * sin(uTime * 0.42 + position.z * 0.08);',
        '  vec2 windDir = vec2(0.58 + 0.24 * sin(uTime * 0.23), -0.44 + 0.20 * cos(uTime * 0.19));',
        '  float bend = prog * prog * 1.65 * gust;',
        '  float curlR = (0.14 + prog * 0.42);',
        '  vec3 wp = position;',
        '  wp.x += windDir.x * bend + cos(swirl) * curlR;',
        '  wp.y += prog * aWispParam.z + sin(prog * 6.2831 + aWispParam.w) * 0.08;',
        '  wp.z += windDir.y * bend + sin(swirl) * curlR;',
        '  float pNear = 1.0 - smoothstep(2.0, 14.0, length(wp - uPlayerPos));',
        '  float camDist = length(cameraPosition - wp);',
        '  vDistFade = 1.0 - smoothstep(48.0, 68.0, camDist);',
        '  vLife = smoothstep(0.0, 0.14, prog) * (1.0 - smoothstep(0.58, 1.0, prog));',
        '  vHeat = clamp((1.0 - prog * 0.85) + pNear * 0.22, 0.0, 1.15);',
        '  vec4 mvPos = modelViewMatrix * vec4(wp, 1.0);',
        '  float dist = max(-mvPos.z, 1.0);',
        '  float ptSz = (52.0 * (1.15 - prog * 0.55) * (1.0 + pNear * 0.25) * uPixelRatio) / dist;',
        '  gl_PointSize = clamp(ptSz, 1.4, 15.0);',
        '  gl_Position = projectionMatrix * mvPos;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uOpacity;',
        'varying float vLife;',
        'varying float vHeat;',
        'varying float vDistFade;',
        'void main() {',
        '  if (vDistFade < 0.01 || vLife < 0.01) discard;',
        '  vec2 c = (gl_PointCoord - 0.5) * 2.0;',
        '  c.y *= 0.82;',
        '  float r2 = dot(c, c);',
        '  if (r2 > 1.0) discard;',
        '  float glow = exp(-r2 * 4.8) * (1.0 - r2);',
        '  vec3 hotCol = vec3(1.00, 0.90, 0.55);',
        '  vec3 midCol = vec3(1.00, 0.48, 0.10);',
        '  vec3 coolCol = vec3(0.76, 0.16, 0.04);',
        '  vec3 col = mix(coolCol, midCol, smoothstep(0.12, 0.60, vHeat));',
        '  col = mix(col, hotCol, smoothstep(0.62, 1.05, vHeat));',
        '  float alpha = clamp(glow * vLife * vDistFade * uOpacity, 0.0, 1.0);',
        '  if (alpha < 0.002) discard;',
        '  gl_FragColor = vec4(col, alpha);',
        '}'
      ].join('\n')
    });

    emberWispPoints = new THREE.Points(wispGeo, wispMat);
    emberWispPoints.name = 'PhraxosBrazierEmberWisps';
    emberWispPoints.frustumCulled = false;
    emberWispPoints.renderOrder = 6;
    emberWispPoints.raycast = function () {};
    parent.add(emberWispPoints);
  }

  // ==========================================================================
  // 4B. SHIMMERING SHORELINE UNDERWATER CAUSTIC RINGS & COASTAL FOAM LACE
  // ==========================================================================
  function buildShorelineCaustics(THREE, parent) {
    var causticGroup = new THREE.Group();
    causticGroup.name = 'PhraxosShorelineCaustics';
    parent.add(causticGroup);

    var preset = ATMOS_LIGHT_MODES[currentLightingMode] || ATMOS_LIGHT_MODES[1];
    currentCausticCol = new THREE.Color(preset.causticHex);
    targetCausticCol = currentCausticCol.clone();
    currentCausticGlow = new THREE.Color(preset.causticGlowHex);
    targetCausticGlow = currentCausticGlow.clone();
    currentCausticOpacity = preset.causticOpacity;
    targetCausticOpacity = preset.causticOpacity;
    currentShoreFoamOpacity = preset.shoreFoamOpacity;
    targetShoreFoamOpacity = preset.shoreFoamOpacity;

    causticUniforms = {
      uTime: { value: 0 },
      uWaveTime: { value: 0 },
      uWaveScale: { value: 1.0 },
      uCausticColor: { value: currentCausticCol.clone() },
      uGlowColor: { value: currentCausticGlow.clone() },
      uFoamColor: { value: currentFoamColor ? currentFoamColor.clone() : new THREE.Color(preset.foamHex) },
      uCausticOpacity: { value: currentCausticOpacity },
      uFoamOpacity: { value: currentShoreFoamOpacity }
    };

    var causticMat = new THREE.ShaderMaterial({
      uniforms: causticUniforms,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
      side: THREE.DoubleSide,
      vertexShader: [
        'attribute float aEdgeFade;',
        'uniform float uWaveTime;',
        'uniform float uWaveScale;',
        'varying vec2 vUv;',
        'varying vec3 vWorldPos;',
        'varying float vEdgeFade;',
        'void main() {',
        '  vUv = uv;',
        '  vEdgeFade = aEdgeFade;',
        '  vec4 wp0 = modelMatrix * vec4(position, 1.0);',
        '  float wx = wp0.x;',
        '  float wz = wp0.z + 26.0;',
        '  float w1 = sin(wx * 0.18 + wz * 0.12 + uWaveTime * 1.25) * 0.18;',
        '  float w2 = cos(wx * 0.42 - wz * 0.35 + uWaveTime * 1.7) * 0.08;',
        '  float w3 = sin(wx * 0.95 + wz * 0.82 + uWaveTime * 2.5) * 0.035;',
        '  float waveElev = (w1 + w2 + w3) * uWaveScale;',
        '  wp0.y = -0.348 + waveElev * 0.96;',
        '  vWorldPos = wp0.xyz;',
        '  gl_Position = projectionMatrix * viewMatrix * wp0;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime;',
        'uniform float uWaveTime;',
        'uniform float uWaveScale;',
        'uniform vec3 uCausticColor;',
        'uniform vec3 uGlowColor;',
        'uniform vec3 uFoamColor;',
        'uniform float uCausticOpacity;',
        'uniform float uFoamOpacity;',
        'varying vec2 vUv;',
        'varying vec3 vWorldPos;',
        'varying float vEdgeFade;',
        'float hash(vec2 p) {',
        '  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);',
        '}',
        'float vnoise(vec2 p) {',
        '  vec2 i = floor(p);',
        '  vec2 f = fract(p);',
        '  f = f * f * (3.0 - 2.0 * f);',
        '  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),',
        '             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);',
        '}',
        'float fbm2(vec2 p) {',
        '  float v = 0.6667 * vnoise(p);',
        '  p = p * 2.09 + vec2(2.3, 7.1);',
        '  return v + 0.3333 * vnoise(p);',
        '}',
        'float causticWeb(vec2 p, float t) {',
        '  vec2 q = p + 0.38 * vec2(sin(p.y * 1.7 + t * 0.9), cos(p.x * 1.5 - t * 0.75));',
        '  float a = abs(sin(q.x * 2.3 + q.y * 1.6 + t * 0.65));',
        '  float b = abs(sin(q.x * 1.4 - q.y * 2.5 - t * 0.52));',
        '  float ridge = 1.0 - min(a, b);',
        '  float r2 = ridge * ridge;',
        '  return r2 * r2;',
        '}',
        'void main() {',
        '  if (vEdgeFade < 0.01) discard;',
        '  float uRad = clamp(vUv.y, 0.0, 1.0);',
        '  float theta = vUv.x * 6.2831853;',
        '  float camDist = length(cameraPosition - vWorldPos);',
        '  float distFade = 1.0 - smoothstep(56.0, 74.0, camDist);',
        '  if (distFade < 0.01) discard;',
        '  float breath = 0.055 * sin(uWaveTime * 1.42 + theta * 3.0 + vWorldPos.z * 0.14);',
        '  float rShifted = uRad + breath;',
        '  // Shimmering underwater caustic lattice across limestone shallows',
        '  vec2 wp = vWorldPos.xz * 0.42;',
        '  float c1 = causticWeb(wp, uTime * 0.85);',
        '  float c2 = causticWeb(wp * 1.38 + vec2(4.2, -3.1), -uTime * 0.72);',
        '  float causticBand = smoothstep(0.04, 0.24, uRad) * (1.0 - smoothstep(0.45, 0.98, uRad));',
        '  float causticVal = clamp((c1 * 0.62 + c2 * 0.56) * causticBand, 0.0, 1.0);',
        '  // Softly pulsing coastal foam lace hugging the cliff waterline',
        '  float foamBand = smoothstep(0.01, 0.12, rShifted) * (1.0 - smoothstep(0.20, 0.54, rShifted));',
        '  float laceNoise = fbm2(vWorldPos.xz * 0.68 + vec2(uTime * 0.14, -uTime * 0.11));',
        '  float surfRing = 0.5 + 0.5 * sin((uRad * 18.0 - uWaveTime * 1.95) + laceNoise * 4.5);',
        '  float foamVal = foamBand * smoothstep(0.32, 0.78, laceNoise * 0.72 + surfRing * 0.36) * (0.25 + 0.75 * uWaveScale);',
        '  vec3 cCol = mix(uCausticColor, uGlowColor, smoothstep(0.35, 0.88, causticVal));',
        '  float cAlpha = causticVal * uCausticOpacity;',
        '  float fAlpha = foamVal * uFoamOpacity;',
        '  float sumA = cAlpha + fAlpha;',
        '  if (sumA < 0.004) discard;',
        '  vec3 outCol = (cCol * cAlpha + uFoamColor * fAlpha) / max(sumA, 0.001);',
        '  float finalA = clamp(sumA * vEdgeFade * distFade, 0.0, 0.88);',
        '  if (finalA < 0.003) discard;',
        '  gl_FragColor = vec4(outCol, finalA);',
        '}'
      ].join('\n')
    });

    causticBatches = [];
    var thetaSegs = 72;
    var radialSegs = 4;

    for (var h = 0; h < HEADLANDS.length; h++) {
      var hl = HEADLANDS[h];
      var vPerRing = thetaSegs + 1;
      var totalVerts = vPerRing * (radialSegs + 1);
      var posArr = new Float32Array(totalVerts * 3);
      var uvArr = new Float32Array(totalVerts * 2);
      var fadeArr = new Float32Array(totalVerts);
      var indices = [];

      for (var ri = 0; ri <= radialSegs; ri++) {
        var vFrac = ri / radialSegs;
        for (var ti = 0; ti <= thetaSegs; ti++) {
          var uFrac = ti / thetaSegs;
          var ang = uFrac * Math.PI * 2.0;
          var sinA = Math.sin(ang);
          var cosA = Math.cos(ang);

          // Mirror buildAegeanHeadland strait tuck so caustics hug cliff contours without crossing viaduct arches
          var tuck = 0.0;
          if (hl.straitSouth && cosA > 0.44) {
            tuck = Math.max(tuck, smoothstepJS(0.44, 0.82, cosA));
          }
          if (hl.straitNorth && cosA < -0.44) {
            tuck = Math.max(tuck, smoothstepJS(0.44, 0.82, -cosA));
          }

          var coastalInner = hl.baseR + 0.55;
          var straitInner = hl.baseR - 1.15;
          var rInner = coastalInner + (straitInner - coastalInner) * tuck;
          var bandW = 6.2 * (1.0 - tuck * 0.45);
          var rCur = rInner + vFrac * bandW;

          var wx = hl.cx + sinA * rCur;
          var wz = hl.cz + cosA * rCur;

          // Smoothly fade out directly beneath the viaduct deck opening (handled by dedicated pier foam collars)
          var edgeFade = 1.0;
          if ((hl.straitNorth && cosA < -0.78) || (hl.straitSouth && cosA > 0.78)) {
            edgeFade = smoothstepJS(2.0, 4.4, Math.abs(wx));
          }

          var vIdx = ri * vPerRing + ti;
          posArr[vIdx * 3] = wx;
          posArr[vIdx * 3 + 1] = -0.35;
          posArr[vIdx * 3 + 2] = wz;
          uvArr[vIdx * 2] = uFrac;
          uvArr[vIdx * 2 + 1] = vFrac;
          fadeArr[vIdx] = edgeFade;
        }
      }

      for (var r0 = 0; r0 < radialSegs; r0++) {
        for (var t0 = 0; t0 < thetaSegs; t0++) {
          var a = r0 * vPerRing + t0;
          var b = a + 1;
          var c = (r0 + 1) * vPerRing + t0;
          var d = c + 1;
          indices.push(a, c, b, b, c, d);
        }
      }

      var cGeo = new THREE.BufferGeometry();
      cGeo.setAttribute('position', new THREE.Float32BufferAttribute(posArr, 3));
      cGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvArr, 2));
      cGeo.setAttribute('aEdgeFade', new THREE.Float32BufferAttribute(fadeArr, 1));
      cGeo.setIndex(indices);

      var cMesh = new THREE.Mesh(cGeo, causticMat);
      cMesh.name = 'PhraxosShorelineCaustics_' + h;
      cMesh.frustumCulled = false;
      cMesh.renderOrder = 1;
      cMesh.raycast = function () {};
      causticGroup.add(cMesh);
      causticBatches.push({ mesh: cMesh, anchorZ: hl.cz });
    }

    disableRaycastRecursive(causticGroup);
  }

  // ==========================================================================
  // 4C. SOARING AEGEAN SEAGULLS & MEDITERRANEAN SWIFTS (SINGLE-DRAW GPU FLOCK)
  // ==========================================================================
  function buildAegeanWildlife(THREE, parent) {
    var preset = ATMOS_LIGHT_MODES[currentLightingMode] || ATMOS_LIGHT_MODES[1];
    currentBirdSunCol = new THREE.Color(preset.birdSunHex);
    targetBirdSunCol = currentBirdSunCol.clone();
    currentBirdShadeCol = new THREE.Color(preset.birdShadeHex);
    targetBirdShadeCol = currentBirdShadeCol.clone();
    currentSwiftCol = new THREE.Color(preset.swiftHex);
    targetSwiftCol = currentSwiftCol.clone();
    currentBirdOpacity = preset.birdOpacity;
    targetBirdOpacity = preset.birdOpacity;

    currentSunDirVec = new THREE.Vector3(preset.beamDir[0], preset.beamDir[1], preset.beamDir[2]).normalize();
    targetSunDirVec = currentSunDirVec.clone();

    // 26 soaring birds: 14 Aegean Yellow-Legged Seagulls + 12 swift Mediterranean Swifts
    var FLOCK = [
      // Seagulls soaring high over Bourani Bay, Cove Caïque & Headland Straits
      { cx: 16.5, cy: 13.8, cz: -7.5, rx: 14.5, rz: 11.5, spd: 0.27, ph: 0.4, swift: 0, sc: 1.08, freq: 5.4, amp: 0.34, glide: 0.26, bank: 1.15 },
      { cx: 19.0, cy: 16.4, cz: -10.0, rx: 16.5, rz: 13.0, spd: 0.24, ph: 2.3, swift: 0, sc: 1.14, freq: 5.0, amp: 0.32, glide: 0.32, bank: 1.10 },
      { cx: -15.5, cy: 14.5, cz: -6.0, rx: 13.8, rz: 11.2, spd: -0.26, ph: 1.1, swift: 0, sc: 1.04, freq: 5.2, amp: 0.34, glide: 0.28, bank: 1.15 },
      { cx: -18.5, cy: 17.8, cz: -12.0, rx: 17.0, rz: 14.2, spd: -0.22, ph: 4.0, swift: 0, sc: 1.18, freq: 4.8, amp: 0.30, glide: 0.35, bank: 1.05 },
      { cx: 1.5, cy: 19.2, cz: -18.5, rx: 20.5, rz: 15.5, spd: 0.21, ph: 5.1, swift: 0, sc: 1.22, freq: 4.7, amp: 0.30, glide: 0.38, bank: 1.00 },
      { cx: 14.0, cy: 15.6, cz: -38.0, rx: 15.5, rz: 12.8, spd: -0.25, ph: 0.9, swift: 0, sc: 1.06, freq: 5.3, amp: 0.33, glide: 0.28, bank: 1.15 },
      { cx: -14.5, cy: 14.2, cz: -41.5, rx: 14.2, rz: 12.2, spd: 0.26, ph: 3.1, swift: 0, sc: 1.02, freq: 5.5, amp: 0.35, glide: 0.24, bank: 1.18 },
      { cx: 2.5, cy: 20.5, cz: -43.0, rx: 21.0, rz: 16.5, spd: 0.19, ph: 1.7, swift: 0, sc: 1.20, freq: 4.6, amp: 0.29, glide: 0.40, bank: 0.98 },
      { cx: 16.0, cy: 15.0, cz: -73.0, rx: 15.2, rz: 12.6, spd: 0.24, ph: 2.8, swift: 0, sc: 1.10, freq: 5.1, amp: 0.33, glide: 0.30, bank: 1.12 },
      { cx: -16.0, cy: 16.8, cz: -75.5, rx: 16.4, rz: 13.4, spd: -0.23, ph: 4.7, swift: 0, sc: 1.12, freq: 4.9, amp: 0.31, glide: 0.34, bank: 1.08 },
      { cx: 0.0, cy: 18.6, cz: -96.0, rx: 18.5, rz: 14.8, spd: 0.22, ph: 0.2, swift: 0, sc: 1.16, freq: 5.0, amp: 0.32, glide: 0.32, bank: 1.10 },
      { cx: 24.5, cy: 12.6, cz: 4.5, rx: 12.5, rz: 10.5, spd: -0.28, ph: 3.6, swift: 0, sc: 1.00, freq: 5.6, amp: 0.36, glide: 0.22, bank: 1.20 },
      { cx: -22.5, cy: 13.4, cz: 7.5, rx: 12.8, rz: 10.4, spd: 0.27, ph: 5.4, swift: 0, sc: 1.05, freq: 5.3, amp: 0.34, glide: 0.25, bank: 1.18 },
      { cx: 4.0, cy: 22.4, cz: 2.0, rx: 23.0, rz: 17.0, spd: -0.18, ph: 1.9, swift: 0, sc: 1.24, freq: 4.5, amp: 0.28, glide: 0.42, bank: 0.95 },

      // Mediterranean Swifts wheeling briskly in agile arcs above Bourani cliffs & colonnades
      { cx: 5.5, cy: 9.8, cz: 4.5, rx: 11.2, rz: 8.8, spd: 0.52, ph: 0.6, swift: 1, sc: 0.62, freq: 11.8, amp: 0.36, glide: 0.14, bank: 1.55 },
      { cx: -6.5, cy: 10.4, cz: 3.5, rx: 10.8, rz: 9.2, spd: -0.54, ph: 2.1, swift: 1, sc: 0.58, freq: 12.4, amp: 0.38, glide: 0.12, bank: 1.60 },
      { cx: 11.5, cy: 8.9, cz: -5.5, rx: 9.6, rz: 8.2, spd: 0.56, ph: 3.8, swift: 1, sc: 0.60, freq: 12.1, amp: 0.36, glide: 0.15, bank: 1.55 },
      { cx: -9.5, cy: 9.4, cz: -9.0, rx: 10.2, rz: 8.6, spd: -0.51, ph: 5.0, swift: 1, sc: 0.64, freq: 11.5, amp: 0.35, glide: 0.16, bank: 1.50 },
      { cx: 0.0, cy: 11.6, cz: 14.5, rx: 12.4, rz: 7.4, spd: 0.48, ph: 1.4, swift: 1, sc: 0.60, freq: 12.0, amp: 0.36, glide: 0.14, bank: 1.52 },
      { cx: 6.0, cy: 9.6, cz: -25.0, rx: 11.4, rz: 9.0, spd: -0.53, ph: 2.9, swift: 1, sc: 0.62, freq: 11.9, amp: 0.36, glide: 0.14, bank: 1.55 },
      { cx: -7.5, cy: 10.8, cz: -27.5, rx: 11.0, rz: 8.8, spd: 0.50, ph: 4.3, swift: 1, sc: 0.58, freq: 12.6, amp: 0.38, glide: 0.12, bank: 1.60 },
      { cx: 8.0, cy: 9.5, cz: -57.0, rx: 11.2, rz: 9.2, spd: 0.54, ph: 0.3, swift: 1, sc: 0.60, freq: 12.2, amp: 0.37, glide: 0.13, bank: 1.58 },
      { cx: -8.0, cy: 10.4, cz: -60.5, rx: 10.6, rz: 8.6, spd: -0.52, ph: 3.4, swift: 1, sc: 0.62, freq: 11.7, amp: 0.35, glide: 0.15, bank: 1.52 },
      { cx: 5.0, cy: 10.0, cz: -90.0, rx: 11.6, rz: 9.0, spd: 0.51, ph: 1.8, swift: 1, sc: 0.60, freq: 12.3, amp: 0.37, glide: 0.13, bank: 1.55 },
      { cx: -6.5, cy: 11.2, cz: -93.5, rx: 11.2, rz: 8.8, spd: -0.53, ph: 4.9, swift: 1, sc: 0.58, freq: 12.5, amp: 0.38, glide: 0.12, bank: 1.58 },
      { cx: 14.5, cy: 10.2, cz: -14.0, rx: 10.5, rz: 8.4, spd: -0.55, ph: 5.7, swift: 1, sc: 0.60, freq: 12.0, amp: 0.36, glide: 0.14, bank: 1.55 }
    ];

    // Sculpted low-poly V-wing & articulated primary silhouette per bird (14 triangles per bird = 364 triangles total!)
    var vertsPerBird = 42;
    var totalVerts = FLOCK.length * vertsPerBird;

    var posArr = new Float32Array(totalVerts * 3);
    var shadeArr = new Float32Array(totalVerts * 3);
    var wingArr = new Float32Array(totalVerts * 3);
    var orbit0Arr = new Float32Array(totalVerts * 4);
    var orbit1Arr = new Float32Array(totalVerts * 4);
    var flapArr = new Float32Array(totalVerts * 4);

    var writeV = 0;

    for (var b = 0; b < FLOCK.length; b++) {
      var fd = FLOCK[b];
      var sc = fd.sc;
      var isSwift = fd.swift > 0.5;
      var tipSweep = isSwift ? -0.34 : -0.18;
      var midSpan = isSwift ? 0.44 : 0.36;
      var outerSpan = isSwift ? 0.88 : 0.72;
      var chordRoot = isSwift ? 0.16 : 0.20;
      var chordMid = isSwift ? 0.11 : 0.16;

      var emitBirdVert = function (x, y, z, dorsal, darkTip, wDist, tBend) {
        var i3 = writeV * 3;
        var i4 = writeV * 4;
        posArr[i3] = x * sc;
        posArr[i3 + 1] = y * sc;
        posArr[i3 + 2] = z * sc;

        shadeArr[i3] = dorsal;
        shadeArr[i3 + 1] = darkTip;
        shadeArr[i3 + 2] = fd.swift;

        wingArr[i3] = wDist;
        wingArr[i3 + 1] = tBend;
        wingArr[i3 + 2] = (x >= 0 ? 1.0 : -1.0);

        orbit0Arr[i4] = fd.cx;
        orbit0Arr[i4 + 1] = fd.cy;
        orbit0Arr[i4 + 2] = fd.cz;
        orbit0Arr[i4 + 3] = fd.rx;

        orbit1Arr[i4] = fd.rz;
        orbit1Arr[i4 + 1] = fd.spd;
        orbit1Arr[i4 + 2] = fd.ph;
        orbit1Arr[i4 + 3] = fd.sc;

        flapArr[i4] = fd.freq;
        flapArr[i4 + 1] = fd.amp;
        flapArr[i4 + 2] = fd.glide;
        flapArr[i4 + 3] = fd.bank;
        writeV++;
      };

      var emitTri = function (p0, p1, p2) {
        emitBirdVert(p0[0], p0[1], p0[2], p0[3], p0[4], p0[5], p0[6]);
        emitBirdVert(p1[0], p1[1], p1[2], p1[3], p1[4], p1[5], p1[6]);
        emitBirdVert(p2[0], p2[1], p2[2], p2[3], p2[4], p2[5], p2[6]);
      };

      // Key local points: [x, y, z, dorsalShade, darkWingtip, wingDist, outerBend]
      var beak = [0.0, 0.01, 0.34, 0.92, 0.0, 0.0, 0.0];
      var crest = [0.0, 0.055, 0.08, 1.0, 0.0, 0.0, 0.0];
      var keel = [0.0, -0.05, 0.06, 0.36, 0.0, 0.0, 0.0];
      var rump = [0.0, 0.015, -0.22, 0.88, 0.0, 0.0, 0.0];
      var tailL = [-0.11, 0.01, isSwift ? -0.44 : -0.38, 0.72, isSwift ? 0.3 : 0.15, 0.06, 0.0];
      var tailR = [0.11, 0.01, isSwift ? -0.44 : -0.38, 0.72, isSwift ? 0.3 : 0.15, 0.06, 0.0];
      var tailMid = [0.0, 0.01, isSwift ? -0.30 : -0.39, 0.78, 0.0, 0.0, 0.0];

      // Sculpted aerodynamic fuselage (4 triangles) + forked/fanned tail (2 triangles)
      emitTri(beak, crest, [-0.06, 0.0, 0.06, 0.72, 0.0, 0.04, 0.0]);
      emitTri(beak, [0.06, 0.0, 0.06, 0.72, 0.0, 0.04, 0.0], crest);
      emitTri(beak, [-0.06, 0.0, 0.06, 0.42, 0.0, 0.04, 0.0], keel);
      emitTri(beak, keel, [0.06, 0.0, 0.06, 0.42, 0.0, 0.04, 0.0]);

      emitTri(rump, tailL, tailMid);
      emitTri(rump, tailMid, tailR);

      // Left & Right articulated 2-segment wings (4 triangles per wing = 8 triangles)
      for (var side = -1; side <= 1; side += 2) {
        var rLead = [side * 0.055, 0.02, chordRoot * 0.65, 0.94, 0.0, 0.06, 0.0];
        var rTrail = [side * 0.055, 0.005, -chordRoot * 0.75, 0.62, 0.0, 0.06, 0.0];
        var mLead = [side * midSpan, 0.06, 0.04, 0.96, 0.12, 0.54, 0.08];
        var mTrail = [side * midSpan, 0.025, -chordMid, 0.58, 0.25, 0.54, 0.08];
        var wTipLead = [side * outerSpan, 0.03, tipSweep + 0.04, 0.90, 1.0, 1.0, 1.0];
        var wTipTrail = [side * (outerSpan * 0.92), 0.015, tipSweep - 0.09, 0.52, 1.0, 0.94, 0.88];

        // Inner wing (shoulder -> wrist)
        emitTri(rLead, mLead, mTrail);
        emitTri(rLead, mTrail, rTrail);
        // Outer swept primary wing (wrist -> wingtip)
        emitTri(mLead, wTipLead, wTipTrail);
        emitTri(mLead, wTipTrail, mTrail);
      }
    }

    var birdGeo = new THREE.BufferGeometry();
    birdGeo.setAttribute('position', new THREE.Float32BufferAttribute(posArr, 3));
    birdGeo.setAttribute('aShade', new THREE.Float32BufferAttribute(shadeArr, 3));
    birdGeo.setAttribute('aWingMeta', new THREE.Float32BufferAttribute(wingArr, 3));
    birdGeo.setAttribute('aOrbit0', new THREE.Float32BufferAttribute(orbit0Arr, 4));
    birdGeo.setAttribute('aOrbit1', new THREE.Float32BufferAttribute(orbit1Arr, 4));
    birdGeo.setAttribute('aFlap', new THREE.Float32BufferAttribute(flapArr, 4));

    birdUniforms = {
      uTime: { value: 0 },
      uSunColor: { value: currentBirdSunCol.clone() },
      uShadeColor: { value: currentBirdShadeCol.clone() },
      uSwiftColor: { value: currentSwiftCol.clone() },
      uSunDir: { value: currentSunDirVec.clone() },
      uOpacity: { value: currentBirdOpacity }
    };

    var birdMat = new THREE.ShaderMaterial({
      uniforms: birdUniforms,
      transparent: true,
      depthWrite: true,
      side: THREE.DoubleSide,
      vertexShader: [
        'attribute vec3 aShade;',
        'attribute vec3 aWingMeta;',
        'attribute vec4 aOrbit0;',
        'attribute vec4 aOrbit1;',
        'attribute vec4 aFlap;',
        'uniform float uTime;',
        'uniform vec3 uSunDir;',
        'varying vec3 vShade;',
        'varying float vSunCatch;',
        'varying float vDistFade;',
        'vec3 evalPath(vec4 o0, vec4 o1, float t) {',
        '  float ang = t * o1.y + o1.z;',
        '  float x = o0.x + cos(ang) * o0.w + sin(ang * 2.0 + o1.z) * (o0.w * 0.14);',
        '  float z = o0.z + sin(ang) * o1.x + cos(ang * 2.0 - o1.z) * (o1.x * 0.12);',
        '  float y = o0.y + sin(ang * 1.5 + o1.z * 0.7) * 1.45 + cos(ang * 0.75 + o1.z) * 0.55;',
        '  return vec3(x, y, z);',
        '}',
        'void main() {',
        '  vec3 pPrev = evalPath(aOrbit0, aOrbit1, uTime - 0.06);',
        '  vec3 pCur = evalPath(aOrbit0, aOrbit1, uTime);',
        '  vec3 pNext = evalPath(aOrbit0, aOrbit1, uTime + 0.06);',
        '  vec3 vel = pNext - pPrev;',
        '  float vLen = max(length(vel), 0.0001);',
        '  vec3 fwd = vel / vLen;',
        '  vec3 acc = pNext - 2.0 * pCur + pPrev;',
        '  float turn = (fwd.z * acc.x - fwd.x * acc.z) * 34.0;',
        '  float bank = clamp(turn * aFlap.w, -0.64, 0.64);',
        '  vec3 rawSide = cross(vec3(0.0, 1.0, 0.0), fwd);',
        '  float sLen = max(length(rawSide), 0.0001);',
        '  vec3 side0 = rawSide / sLen;',
        '  vec3 up0 = cross(fwd, side0);',
        '  float cb = cos(bank);',
        '  float sb = sin(bank);',
        '  vec3 rightB = side0 * cb + up0 * sb;',
        '  vec3 upB = -side0 * sb + up0 * cb;',
        '  float glideWave = sin(uTime * (0.36 + aShade.z * 0.30) + aOrbit1.z * 1.9);',
        '  float flapActive = smoothstep(aFlap.z - 0.18, aFlap.z + 0.24, glideWave);',
        '  float fPhase = uTime * aFlap.x + aOrbit1.z * 3.7;',
        '  float innerBeat = sin(fPhase);',
        '  float outerBeat = sin(fPhase - 0.58);',
        '  float glideArch = (0.14 * aWingMeta.x - 0.09 * aWingMeta.y) * (1.0 - flapActive);',
        '  float beatY = (innerBeat * aWingMeta.x * 0.62 + outerBeat * aWingMeta.y * 0.58) * aFlap.y * flapActive;',
        '  vec3 lp = position;',
        '  lp.y += (glideArch + beatY) * aOrbit1.w;',
        '  lp.x *= 1.0 - 0.11 * abs(beatY) * aWingMeta.x;',
        '  lp.y -= innerBeat * 0.04 * aFlap.y * flapActive * (1.0 - aWingMeta.x) * aOrbit1.w;',
        '  vec3 wp = pCur + rightB * lp.x + upB * lp.y + fwd * lp.z;',
        '  vShade = aShade;',
        '  vSunCatch = clamp(dot(upB, uSunDir) * 0.5 + 0.5, 0.0, 1.0);',
        '  float camDist = length(cameraPosition - wp);',
        '  vDistFade = smoothstep(3.5, 8.0, camDist) * (1.0 - smoothstep(108.0, 155.0, camDist));',
        '  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform vec3 uSunColor;',
        'uniform vec3 uShadeColor;',
        'uniform vec3 uSwiftColor;',
        'uniform float uOpacity;',
        'varying vec3 vShade;',
        'varying float vSunCatch;',
        'varying float vDistFade;',
        'void main() {',
        '  float alpha = clamp(uOpacity * vDistFade, 0.0, 1.0);',
        '  if (alpha < 0.06) discard;',
        '  float lit = clamp(vShade.x * 0.65 + vSunCatch * 0.35, 0.0, 1.0);',
        '  vec3 gullCol = mix(uShadeColor, uSunColor, lit);',
        '  vec3 tipSlate = uShadeColor * 0.34;',
        '  gullCol = mix(gullCol, tipSlate, vShade.y * 0.78);',
        '  vec3 swiftCol = mix(uSwiftColor, uSunColor * 0.56, lit * 0.55);',
        '  vec3 finalCol = mix(gullCol, swiftCol, vShade.z);',
        '  gl_FragColor = vec4(finalCol, alpha);',
        '}'
      ].join('\n')
    });

    birdMesh = new THREE.Mesh(birdGeo, birdMat);
    birdMesh.name = 'PhraxosAegeanWildlife';
    birdMesh.frustumCulled = false;
    birdMesh.renderOrder = 3;
    birdMesh.raycast = function () {};
    parent.add(birdMesh);
  }

  // ==========================================================================
  // 5. SAFE OPTIONAL HTTP/HTTPS PHOTOGRAMMETRY PROP LOADER (ZERO file:// CORS)
  // ==========================================================================
  function tryLoadOptionalPhotogrammetryProps(THREE, parent) {
    if (typeof window === 'undefined' || !window.location) return;
    var proto = window.location.protocol;
    if (proto !== 'http:' && proto !== 'https:') return;

    var LoaderClass = (THREE && THREE.GLTFLoader) || window.GLTFLoader;
    if (typeof LoaderClass !== 'function' || typeof window.fetch !== 'function') return;

    var probeAndLoad = function (url, onModelReady) {
      window.fetch(url, { method: 'HEAD' })
        .then(function (res) {
          if (!res || !res.ok) return;
          var ct = (res.headers && res.headers.get('content-type')) || '';
          if (ct.indexOf('text/html') !== -1) return;
          try {
            var loader = new LoaderClass();
            loader.load(
              url,
              function (gltf) {
                if (gltf && gltf.scene) onModelReady(gltf.scene);
              },
              undefined,
              function () { /* silently ignore decode/load failure */ }
            );
          } catch (err) { /* ignore */ }
        })
        .catch(function () { /* silently ignore 404 or offline state */ });
    };

    var normaliseHeight = function (obj, desiredHeight) {
      var box = new THREE.Box3().setFromObject(obj);
      var size = new THREE.Vector3();
      box.getSize(size);
      if (size.y > 0.001) {
        var s = desiredHeight / size.y;
        obj.scale.multiplyScalar(s);
        box.setFromObject(obj);
        obj.position.y -= box.min.y;
      }
      obj.traverse(function (ch) {
        if (ch && ch.isMesh) {
          ch.castShadow = false;
          ch.receiveShadow = true;
          ch.raycast = function () {};
        }
      });
    };

    // 1) Photogrammetry Brass Vase flanking the Villa Bourani Portico steps
    probeAndLoad(
      'myst-grammar-island/assets/models/brass_vase_01/brass_vase_01.gltf',
      function (vaseScene) {
        var spots = [
          { x: -3.25, y: 0.48, z: 16.32, ry: 0.35 },
          { x: 3.25, y: 0.48, z: 16.32, ry: -0.35 }
        ];
        for (var i = 0; i < spots.length; i++) {
          var inst = vaseScene.clone(true);
          normaliseHeight(inst, 0.66);
          inst.position.x += spots[i].x;
          inst.position.y += spots[i].y;
          inst.position.z += spots[i].z;
          inst.rotation.y = spots[i].ry;
          parent.add(inst);
        }
      }
    );

    // 2) Photogrammetry Coastal Mossy Rocks nestled beside the Causeway sea-piers
    probeAndLoad(
      'myst-grammar-island/assets/models/rock_moss_set_01/rock_moss_set_01.gltf',
      function (rockScene) {
        var rockMeshes = [];
        rockScene.traverse(function (ch) {
          if (ch && ch.isMesh) rockMeshes.push(ch);
        });
        if (rockMeshes.length === 0) return;

        var reefSpots = [
          { x: -2.55, y: -0.52, z: -10.12, h: 0.38, ry: 0.6 },
          { x: 2.60, y: -0.50, z: -6.90, h: 0.40, ry: 2.1 },
          { x: -2.55, y: -0.52, z: -41.00, h: 0.42, ry: 1.3 },
          { x: 2.60, y: -0.50, z: -41.00, h: 0.40, ry: 3.7 },
          { x: -2.55, y: -0.52, z: -74.74, h: 0.40, ry: 0.9 },
          { x: 2.60, y: -0.50, z: -74.74, h: 0.38, ry: 2.8 }
        ];
        for (var r = 0; r < reefSpots.length; r++) {
          var sp = reefSpots[r];
          var wrap = new THREE.Group();
          var srcMesh = rockMeshes[r % rockMeshes.length].clone();
          srcMesh.position.set(0, 0, 0);
          wrap.add(srcMesh);
          normaliseHeight(wrap, sp.h);
          wrap.position.x += sp.x;
          wrap.position.y += sp.y;
          wrap.position.z += sp.z;
          wrap.rotation.y = sp.ry;
          parent.add(wrap);
        }
      }
    );
  }

  // ==========================================================================
  // 6. PROCEDURAL WEB AUDIO AEGEAN SOUNDSCAPE, BIOPHONY & MARBLE FOOTSTEPS
  // ==========================================================================
  function inspectHostAudio(ctx, allowEnsure) {
    var c = ctx || savedCtx;
    var enabled = explicitAudioEnabled !== null ? explicitAudioEnabled : true;
    var ac = null;
    var speaking = false;
    var hostCicadaGain = null;

    if (c && typeof c.getAudioState === 'function') {
      try {
        var st = c.getAudioState();
        if (typeof st === 'boolean') {
          enabled = st;
        } else if (st && typeof st === 'object') {
          if (st.audioEnabled !== undefined) enabled = !!st.audioEnabled;
          else if (st.enabled !== undefined) enabled = !!st.enabled;
          ac = st.audioCtx || st.ctx || st.context || null;
          speaking = !!(st.isConchisSpeaking || st.speaking);
          hostCicadaGain = st.cicadaGain || null;
        }
      } catch (e) { /* ignore */ }
    } else if (explicitAudioEnabled === false) {
      enabled = false;
    }

    if (!ac && allowEnsure && enabled && userGestureSeen) {
      if (c && typeof c.ensureAudio === 'function') {
        try {
          var ensured = c.ensureAudio();
          if (ensured && typeof ensured.createGain === 'function') {
            ac = ensured;
          } else if (c.getAudioState) {
            var stAfter = c.getAudioState();
            if (stAfter && typeof stAfter === 'object') {
              ac = stAfter.audioCtx || stAfter.ctx || stAfter.context || null;
            }
          }
        } catch (e2) { /* ignore */ }
      }
      if (!ac && typeof window !== 'undefined') {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (AC) {
          if (!fallbackAudioCtx) {
            try { fallbackAudioCtx = new AC(); } catch (e3) { /* ignore */ }
          }
          ac = fallbackAudioCtx;
        }
      }
    }

    if (!ac && fallbackAudioCtx) {
      ac = fallbackAudioCtx;
    }

    return {
      enabled: enabled,
      ac: ac,
      speaking: speaking,
      hostCicadaGain: hostCicadaGain
    };
  }

  function createPannerOrGain(ac, panVal) {
    if (typeof ac.createStereoPanner === 'function') {
      var p = ac.createStereoPanner();
      p.pan.value = panVal;
      return p;
    }
    return ac.createGain();
  }

  function buildSeamlessPinkBrownBuffer(ac, seconds) {
    var sr = ac.sampleRate;
    var total = Math.floor(sr * seconds);
    var fadeSamples = Math.floor(sr * 0.25);
    var buf = ac.createBuffer(1, total, sr);
    var out = buf.getChannelData(0);

    var b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    var brown = 0;
    var raw = new Float32Array(total + fadeSamples);

    for (var i = 0; i < raw.length; i++) {
      var white = Math.random() * 2.0 - 1.0;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      var pink = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;

      brown = (brown + 0.022 * white) / 1.022;
      raw[i] = pink * 0.62 + brown * 0.85;
    }

    for (var j = 0; j < total; j++) {
      if (j < fadeSamples) {
        var t = j / fadeSamples;
        out[j] = raw[j] * t + raw[total + j] * (1.0 - t);
      } else {
        out[j] = raw[j];
      }
    }

    return buf;
  }

  function ensureSoundscapeNodes(ac) {
    if (!ac) return null;
    if (audioNodes && audioNodes.ac === ac) return audioNodes;

    try {
      var noiseBuf = buildSeamlessPinkBrownBuffer(ac, 6.0);

      var stepLen = Math.floor(ac.sampleRate * 0.12);
      var stepBuf = ac.createBuffer(1, stepLen, ac.sampleRate);
      var stepData = stepBuf.getChannelData(0);
      for (var k = 0; k < stepLen; k++) {
        var uStep = 1.0 - k / stepLen;
        var env = uStep * uStep;
        stepData[k] = (Math.random() * 2.0 - 1.0) * env;
      }

      var masterBus = ac.createGain();
      masterBus.gain.value = 0.0;
      masterBus.connect(ac.destination);

      // 1A) Left Cliff Cove Surf Wash (0.13 Hz Mediterranean swell LFO)
      var surfLeftSrc = ac.createBufferSource();
      surfLeftSrc.buffer = noiseBuf;
      surfLeftSrc.loop = true;

      var surfLeftFilter = ac.createBiquadFilter();
      surfLeftFilter.type = 'bandpass';
      surfLeftFilter.frequency.value = 440;
      surfLeftFilter.Q.value = 0.82;

      var surfLeftLfo = ac.createOscillator();
      surfLeftLfo.type = 'sine';
      surfLeftLfo.frequency.value = 0.13;
      var surfLeftFreqMod = ac.createGain();
      surfLeftFreqMod.gain.value = 185;
      surfLeftLfo.connect(surfLeftFreqMod);
      surfLeftFreqMod.connect(surfLeftFilter.frequency);

      var surfLeftWaveVca = ac.createGain();
      surfLeftWaveVca.gain.value = 0.036;
      var surfLeftAmpMod = ac.createGain();
      surfLeftAmpMod.gain.value = 0.018;
      surfLeftLfo.connect(surfLeftAmpMod);
      surfLeftAmpMod.connect(surfLeftWaveVca.gain);

      var surfLeftPan = createPannerOrGain(ac, -0.66);
      var surfLeftProxGain = ac.createGain();
      surfLeftProxGain.gain.value = 0.55;

      surfLeftSrc.connect(surfLeftFilter);
      surfLeftFilter.connect(surfLeftWaveVca);
      surfLeftWaveVca.connect(surfLeftProxGain);
      surfLeftProxGain.connect(surfLeftPan);
      surfLeftPan.connect(masterBus);

      // 1B) Right Cliff Cove Shingle Wash (0.08 Hz long Aegean swell LFO)
      var surfRightSrc = ac.createBufferSource();
      surfRightSrc.buffer = noiseBuf;
      surfRightSrc.loop = true;

      var surfRightFilter = ac.createBiquadFilter();
      surfRightFilter.type = 'lowpass';
      surfRightFilter.frequency.value = 560;
      surfRightFilter.Q.value = 0.7;

      var surfRightLfo = ac.createOscillator();
      surfRightLfo.type = 'sine';
      surfRightLfo.frequency.value = 0.08;
      var surfRightFreqMod = ac.createGain();
      surfRightFreqMod.gain.value = 220;
      surfRightLfo.connect(surfRightFreqMod);
      surfRightFreqMod.connect(surfRightFilter.frequency);

      var surfRightWaveVca = ac.createGain();
      surfRightWaveVca.gain.value = 0.034;
      var surfRightAmpMod = ac.createGain();
      surfRightAmpMod.gain.value = 0.016;
      surfRightLfo.connect(surfRightAmpMod);
      surfRightAmpMod.connect(surfRightWaveVca.gain);

      var surfRightPan = createPannerOrGain(ac, 0.66);
      var surfRightProxGain = ac.createGain();
      surfRightProxGain.gain.value = 0.55;

      surfRightSrc.connect(surfRightFilter);
      surfRightFilter.connect(surfRightWaveVca);
      surfRightWaveVca.connect(surfRightProxGain);
      surfRightProxGain.connect(surfRightPan);
      surfRightPan.connect(masterBus);

      // 2) Warm Aleppo Pine Cicada Acoustic Shimmer (Noon & Dusk; hushed at Night)
      var cicadaSrc = ac.createBufferSource();
      cicadaSrc.buffer = noiseBuf;
      cicadaSrc.loop = true;

      var cicadaBand = ac.createBiquadFilter();
      cicadaBand.type = 'bandpass';
      cicadaBand.frequency.value = 3920;
      cicadaBand.Q.value = 3.8;

      var cicadaWarmRoll = ac.createBiquadFilter();
      cicadaWarmRoll.type = 'lowpass';
      cicadaWarmRoll.frequency.value = 5200;

      var cicadaPulseVca = ac.createGain();
      cicadaPulseVca.gain.value = 0.65;
      var cicadaPulseLfo = ac.createOscillator();
      cicadaPulseLfo.type = 'sine';
      cicadaPulseLfo.frequency.value = 4.1;
      var cicadaPulseDepth = ac.createGain();
      cicadaPulseDepth.gain.value = 0.28;
      cicadaPulseLfo.connect(cicadaPulseDepth);
      cicadaPulseDepth.connect(cicadaPulseVca.gain);

      var cicadaModeGain = ac.createGain();
      cicadaModeGain.gain.value = currentLightingMode === 2 ? 0.0 : (currentLightingMode === 0 ? 0.013 : 0.009);
      var cicadaPan = createPannerOrGain(ac, 0.28);

      cicadaSrc.connect(cicadaBand);
      cicadaBand.connect(cicadaWarmRoll);
      cicadaWarmRoll.connect(cicadaPulseVca);
      cicadaPulseVca.connect(cicadaModeGain);
      cicadaModeGain.connect(cicadaPan);
      cicadaPan.connect(masterBus);

      // 3) Soft Nocturnal Aegean Pine Breeze (Moonlit Masque mode === 2)
      var breezeSrc = ac.createBufferSource();
      breezeSrc.buffer = noiseBuf;
      breezeSrc.loop = true;

      var breezeFilter = ac.createBiquadFilter();
      breezeFilter.type = 'bandpass';
      breezeFilter.frequency.value = 285;
      breezeFilter.Q.value = 1.55;

      var breezeLfo = ac.createOscillator();
      breezeLfo.type = 'sine';
      breezeLfo.frequency.value = 0.065;
      var breezeLfoDepth = ac.createGain();
      breezeLfoDepth.gain.value = 95;
      breezeLfo.connect(breezeLfoDepth);
      breezeLfoDepth.connect(breezeFilter.frequency);

      var breezeModeGain = ac.createGain();
      breezeModeGain.gain.value = currentLightingMode === 2 ? 0.022 : (currentLightingMode === 1 ? 0.004 : 0.0);

      breezeSrc.connect(breezeFilter);
      breezeFilter.connect(breezeModeGain);
      breezeModeGain.connect(masterBus);

      var nowT = ac.currentTime;
      surfLeftSrc.start(nowT, 0.0);
      surfRightSrc.start(nowT, 2.7);
      surfLeftLfo.start(nowT);
      surfRightLfo.start(nowT);
      cicadaSrc.start(nowT, 1.3);
      cicadaPulseLfo.start(nowT);
      breezeSrc.start(nowT, 4.1);
      breezeLfo.start(nowT);

      audioNodes = {
        ac: ac,
        stepBuf: stepBuf,
        masterBus: masterBus,
        surfLeftProxGain: surfLeftProxGain,
        surfRightProxGain: surfRightProxGain,
        cicadaModeGain: cicadaModeGain,
        breezeModeGain: breezeModeGain
      };

      return audioNodes;
    } catch (e) {
      return null;
    }
  }

  function applyBiophonyTargets(mode, hostCicadaGain) {
    if (audioNodes && audioNodes.ac) {
      var now = audioNodes.ac.currentTime;
      var cicTarget = (mode === 0) ? 0.013 : (mode === 1 ? 0.009 : 0.0);
      var brzTarget = (mode === 2) ? 0.022 : (mode === 1 ? 0.004 : 0.0);
      audioNodes.cicadaModeGain.gain.setTargetAtTime(cicTarget, now, 0.45);
      audioNodes.breezeModeGain.gain.setTargetAtTime(brzTarget, now, 0.55);

      if (hostCicadaGain && hostCicadaGain.gain) {
        var hostTarget = (mode === 2) ? 0.0 : (mode === 1 ? 0.012 : 0.016);
        try { hostCicadaGain.gain.setTargetAtTime(hostTarget, now, 0.45); } catch (e) { /* ignore */ }
      }
    }
  }

  function playDistantScopsOwl(nodes) {
    if (!nodes || !nodes.ac || nodes.ac.state !== 'running') return;
    var ac = nodes.ac;
    var t0 = ac.currentTime + 0.04;
    var panSide = (Math.random() < 0.5 ? -1 : 1) * (0.42 + Math.random() * 0.28);

    var triggerFluteNote = function (startT, baseFreq, peakGain, panPos) {
      var osc = ac.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq * 1.018, startT);
      osc.frequency.exponentialRampToValueAtTime(baseFreq, startT + 0.055);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.992, startT + 0.36);

      var overtone = ac.createOscillator();
      overtone.type = 'sine';
      overtone.frequency.setValueAtTime(baseFreq * 2.0, startT);
      var overGain = ac.createGain();
      overGain.gain.value = 0.05;

      var lp = ac.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 1150;

      var env = ac.createGain();
      env.gain.setValueAtTime(0.0001, startT);
      env.gain.linearRampToValueAtTime(peakGain, startT + 0.038);
      env.gain.setValueAtTime(peakGain * 0.92, startT + 0.16);
      env.gain.exponentialRampToValueAtTime(0.0001, startT + 0.42);

      var panner = createPannerOrGain(ac, panPos);

      osc.connect(lp);
      overtone.connect(overGain);
      overGain.connect(lp);
      lp.connect(env);
      env.connect(panner);
      panner.connect(nodes.masterBus);

      osc.start(startT);
      overtone.start(startT);
      osc.stop(startT + 0.45);
      overtone.stop(startT + 0.45);
    };

    var pitch = 674 + (Math.random() - 0.5) * 16;
    triggerFluteNote(t0, pitch, 0.024, panSide);
    triggerFluteNote(t0 + 0.38, pitch * 0.997, 0.0075, -panSide * 0.65);
  }

  function computeCliffAndCausewayProximity(player) {
    if (!player) return { prox: 0.55, sideBias: 0.0 };
    var px = Number(player.x) || 0;
    var pz = Number(player.z) || 0;

    for (var c = 0; c < CAUSEWAY_Z.length; c++) {
      var dz = Math.abs(pz - CAUSEWAY_Z[c]);
      if (dz < 6.8 && Math.abs(px) < 2.6) {
        var bridgeFactor = 1.0 - (dz / 6.8) * 0.25;
        return { prox: Math.min(1.05, 0.78 + bridgeFactor * 0.27), sideBias: Math.max(-0.25, Math.min(0.25, px * 0.08)) };
      }
    }

    var bestEdgeRatio = 0.4;
    for (var h = 0; h < HEADLANDS.length; h++) {
      var hl = HEADLANDS[h];
      var dist = Math.hypot(px - hl.cx, pz - hl.cz);
      if (dist <= hl.r + 3.0) {
        bestEdgeRatio = Math.min(1.0, dist / hl.r);
        break;
      }
    }

    // Centre of terrace ~0.36, parapet cliff edge ~0.92
    var prox = 0.36 + bestEdgeRatio * Math.sqrt(bestEdgeRatio) * 0.58;
    var sideBias = Math.max(-0.32, Math.min(0.32, (px / 14.5) * 0.32));
    return { prox: prox, sideBias: sideBias };
  }

  // ==========================================================================
  // 7. PUBLIC SHARED CONTRACT METHODS
  // ==========================================================================
  function init(ctx) {
    if (ctx) savedCtx = ctx;
    var c = ctx || savedCtx;
    if (!c || !c.scene) return;
    var THREE = getTHREE(c);
    if (!THREE) return;

    if (typeof c.getLightingMode === 'function') {
      var m = Number(c.getLightingMode());
      if (m === 0 || m === 1 || m === 2) currentLightingMode = m;
    }

    if (!initialised3D) {
      initialised3D = true;

      rootGroup = new THREE.Group();
      rootGroup.name = 'PhraxosAtmosphereRoot';
      c.scene.add(rootGroup);

      buildCausewayViaducts(THREE, rootGroup);
      buildShorelineCaustics(THREE, rootGroup);
      buildVolumetricLightShafts(THREE, rootGroup);
      buildCoveMistAndMotes(THREE, rootGroup);
      buildAegeanWildlife(THREE, rootGroup);
      tryLoadOptionalPhotogrammetryProps(THREE, rootGroup);
    }

    onLightingChange(currentLightingMode, c);

    var audioInfo = inspectHostAudio(c, false);
    if (audioInfo.ac) {
      var nodes = ensureSoundscapeNodes(audioInfo.ac);
      if (nodes) {
        var targetMaster = audioInfo.enabled ? (audioInfo.speaking ? 0.45 : 1.0) : 0.0;
        nodes.masterBus.gain.setValueAtTime(targetMaster, audioInfo.ac.currentTime);
        applyBiophonyTargets(currentLightingMode, audioInfo.hostCicadaGain);
      }
    }
  }

  function onLightingChange(mode, ctx) {
    if (ctx) savedCtx = ctx;
    var c = ctx || savedCtx;
    var THREE = getTHREE(c);
    var m = (mode === 0 || mode === 1 || mode === 2) ? mode : 1;
    var prevMode = currentLightingMode;
    currentLightingMode = m;

    var preset = ATMOS_LIGHT_MODES[m];
    if (THREE && initialised3D) {
      var bDir = new THREE.Vector3(preset.beamDir[0], preset.beamDir[1], preset.beamDir[2]).normalize();
      if (targetBeamQuat) targetBeamQuat.set(bDir.z, 0, -bDir.x, 1.0 + bDir.y).normalize();
      if (targetShaftColor) targetShaftColor.setHex(preset.shaftHex);
      targetShaftOpacity = preset.shaftOpacity;

      if (targetMistColA) targetMistColA.setHex(preset.mistColorA);
      if (targetMistColB) targetMistColB.setHex(preset.mistColorB);
      targetMistOpacity = preset.mistOpacity;

      if (targetMoteColor) targetMoteColor.setHex(preset.moteHex);
      if (targetMoteAccent) targetMoteAccent.setHex(preset.moteAccentHex);
      targetMoteOpacity = preset.moteOpacity;
      targetFireflyMix = preset.fireflyMix;
      targetEmberOpacity = preset.emberOpacity;

      if (targetFoamColor) targetFoamColor.setHex(preset.foamHex);
      targetFoamOpacity = preset.foamOpacity;

      if (targetCausticCol) targetCausticCol.setHex(preset.causticHex);
      if (targetCausticGlow) targetCausticGlow.setHex(preset.causticGlowHex);
      targetCausticOpacity = preset.causticOpacity;
      targetShoreFoamOpacity = preset.shoreFoamOpacity;

      if (targetBirdSunCol) targetBirdSunCol.setHex(preset.birdSunHex);
      if (targetBirdShadeCol) targetBirdShadeCol.setHex(preset.birdShadeHex);
      if (targetSwiftCol) targetSwiftCol.setHex(preset.swiftHex);
      targetBirdOpacity = preset.birdOpacity;
      if (targetSunDirVec) targetSunDirVec.set(preset.beamDir[0], preset.beamDir[1], preset.beamDir[2]).normalize();
    }

    if (m === 2 && prevMode !== 2) {
      owlCooldown = 5.5 + Math.random() * 3.5;
    }

    var audioInfo = inspectHostAudio(c, false);
    applyBiophonyTargets(m, audioInfo.hostCicadaGain);
  }

  function onAudioToggle(enabled, ctx) {
    if (ctx) savedCtx = ctx;
    userGestureSeen = true;
    explicitAudioEnabled = (enabled !== undefined) ? !!enabled : null;

    var c = ctx || savedCtx;
    var audioInfo = inspectHostAudio(c, explicitAudioEnabled !== false);
    var isOn = (explicitAudioEnabled !== null) ? explicitAudioEnabled : audioInfo.enabled;

    if (audioInfo.ac) {
      if (isOn && audioInfo.ac.state === 'suspended') {
        try { audioInfo.ac.resume().catch(function () {}); } catch (e) { /* ignore */ }
      }
      var nodes = ensureSoundscapeNodes(audioInfo.ac);
      if (nodes) {
        var now = audioInfo.ac.currentTime;
        nodes.masterBus.gain.setTargetAtTime(isOn ? (audioInfo.speaking ? 0.45 : 1.0) : 0.0, now, 0.09);
        applyBiophonyTargets(currentLightingMode, audioInfo.hostCicadaGain);
      }
    }
  }

  function triggerFootstep(surfaceType, ctx) {
    if (ctx) savedCtx = ctx;
    userGestureSeen = true;
    var c = ctx || savedCtx;
    if (isInIntro(c)) return;

    var audioInfo = inspectHostAudio(c, true);
    if (!audioInfo.enabled || !audioInfo.ac) return;

    var ac = audioInfo.ac;
    if (ac.state === 'suspended') {
      try { ac.resume().catch(function () {}); } catch (e) { /* ignore */ }
      return;
    }

    var now = ac.currentTime;
    if (now - lastFootstepAt < 0.16) return;
    lastFootstepAt = now;

    var nodes = ensureSoundscapeNodes(ac);
    if (!nodes || !nodes.stepBuf) return;

    stepParity = 1 - stepParity;
    var surf = String(surfaceType || 'marble').toLowerCase();
    var pitchJit = (stepParity === 0 ? 0.97 : 1.03) * (0.98 + Math.random() * 0.04);
    var panVal = (stepParity === 0 ? -0.11 : 0.11);

    var bandFreq = 1680;
    var bandQ = 2.35;
    var bodyStart = 152;
    var bodyEnd = 82;
    var heelDecay = 0.032;
    var level = 0.048;

    if (surf === 'causeway') {
      bandFreq = 1280;
      bandQ = 2.05;
      bodyStart = 126;
      bodyEnd = 66;
      heelDecay = 0.042;
      level = 0.054;
    } else if (surf === 'earth') {
      bandFreq = 980;
      bandQ = 1.35;
      bodyStart = 104;
      bodyEnd = 56;
      heelDecay = 0.052;
      level = 0.042;
    }

    if (audioInfo.speaking) level *= 0.55;

    var panNode = createPannerOrGain(ac, panVal);
    panNode.connect(nodes.masterBus);

    var heelNoise = ac.createBufferSource();
    heelNoise.buffer = nodes.stepBuf;
    heelNoise.playbackRate.value = pitchJit;

    var heelFilter = ac.createBiquadFilter();
    heelFilter.type = 'bandpass';
    heelFilter.frequency.value = bandFreq * pitchJit;
    heelFilter.Q.value = bandQ;

    var heelGain = ac.createGain();
    heelGain.gain.setValueAtTime(0.0001, now);
    heelGain.gain.linearRampToValueAtTime(level, now + 0.004);
    heelGain.gain.exponentialRampToValueAtTime(0.0001, now + heelDecay);

    heelNoise.connect(heelFilter);
    heelFilter.connect(heelGain);
    heelGain.connect(panNode);

    heelNoise.start(now);
    heelNoise.stop(now + heelDecay + 0.015);

    var bodyOsc = ac.createOscillator();
    bodyOsc.type = 'triangle';
    bodyOsc.frequency.setValueAtTime(bodyStart * pitchJit, now);
    bodyOsc.frequency.exponentialRampToValueAtTime(bodyEnd, now + heelDecay * 0.95);

    var bodyGain = ac.createGain();
    bodyGain.gain.setValueAtTime(level * 0.68, now);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + heelDecay * 1.1);

    bodyOsc.connect(bodyGain);
    bodyGain.connect(panNode);
    bodyOsc.start(now);
    bodyOsc.stop(now + heelDecay * 1.15 + 0.01);

    var toeT = now + 0.044;
    var toeNoise = ac.createBufferSource();
    toeNoise.buffer = nodes.stepBuf;
    toeNoise.playbackRate.value = pitchJit * 1.14;

    var toeFilter = ac.createBiquadFilter();
    toeFilter.type = 'bandpass';
    toeFilter.frequency.value = bandFreq * 1.24 * pitchJit;
    toeFilter.Q.value = bandQ * 0.9;

    var toeGain = ac.createGain();
    toeGain.gain.setValueAtTime(0.0001, toeT);
    toeGain.gain.linearRampToValueAtTime(level * 0.34, toeT + 0.003);
    toeGain.gain.exponentialRampToValueAtTime(0.0001, toeT + heelDecay * 0.72);

    toeNoise.connect(toeFilter);
    toeFilter.connect(toeGain);
    toeGain.connect(panNode);

    toeNoise.start(toeT);
    toeNoise.stop(toeT + heelDecay * 0.75 + 0.015);
  }

  function update(dt, now, ctx) {
    if (ctx) savedCtx = ctx;
    var c = ctx || savedCtx;
    var safeDt = Math.min(Math.max(Number(dt) || 0.016, 0.0), 0.1);
    elapsedSec += safeDt;
    var tSec = (typeof now === 'number' && now > 0) ? (now * 0.001) : elapsedSec;

    if (!initialised3D && c && c.scene) {
      init(c);
    }

    var lerpAmt = Math.min(1.0, safeDt * 3.2);
    var hasPlayerPos = !!(c && c.player && typeof c.player.x === 'number' && typeof c.player.z === 'number');
    var playerX = hasPlayerPos ? c.player.x : ((c && c.camera && c.camera.position && typeof c.camera.position.x === 'number') ? c.camera.position.x : -5.5);
    var playerY = hasPlayerPos && typeof c.player.y === 'number' ? c.player.y : ((c && c.camera && c.camera.position && typeof c.camera.position.y === 'number') ? c.camera.position.y : 2.75);
    var playerZ = hasPlayerPos ? c.player.z : ((c && c.camera && c.camera.position && typeof c.camera.position.z === 'number') ? c.camera.position.z : 8.5);
    var camZ = (c && c.camera && c.camera.position && typeof c.camera.position.z === 'number') ? c.camera.position.z : playerZ;
    var cullDistZ = 65.0;
    var freezeVal = (c && c.waterUniforms && c.waterUniforms.uFreeze) ? Number(c.waterUniforms.uFreeze.value) || 0 : 0;

    // Compute smooth camera/player proximity to nearest brazier, olive grove, or marble altar
    var bestLandmarkDistSq = 9999.0;
    var li, dxL, dzL, dSqL;
    for (li = 0; li < BRAZIER_ANCHORS.length; li++) {
      dxL = playerX - BRAZIER_ANCHORS[li].x;
      dzL = playerZ - BRAZIER_ANCHORS[li].z;
      dSqL = dxL * dxL + dzL * dzL;
      if (dSqL < bestLandmarkDistSq) bestLandmarkDistSq = dSqL;
    }
    for (li = 0; li < ALTAR_ANCHORS.length; li++) {
      dxL = playerX - ALTAR_ANCHORS[li].x;
      dzL = playerZ - ALTAR_ANCHORS[li].z;
      dSqL = dxL * dxL + dzL * dzL;
      if (dSqL < bestLandmarkDistSq) bestLandmarkDistSq = dSqL;
    }
    for (li = 0; li < GROVE_ANCHORS.length; li++) {
      dxL = playerX - GROVE_ANCHORS[li].x;
      dzL = playerZ - GROVE_ANCHORS[li].z;
      dSqL = dxL * dxL + dzL * dzL;
      if (dSqL < bestLandmarkDistSq) bestLandmarkDistSq = dSqL;
    }
    var rawLandmarkProx = 1.0 - smoothstepJS(2.0, 11.5, Math.sqrt(bestLandmarkDistSq));
    smoothedLandmarkProx += (rawLandmarkProx - smoothedLandmarkProx) * Math.min(1.0, safeDt * 3.8);

    // 1) Smoothly transition volumetric light-shaft angles, colours & cull batches > 65m from player.z
    if (shaftUniforms) {
      shaftUniforms.uTime.value = tSec;
      if (currentBeamQuat && targetBeamQuat) {
        currentBeamQuat.slerp(targetBeamQuat, lerpAmt);
        var uq = shaftUniforms.uBeamQuat.value;
        if (uq && typeof uq.set === 'function') {
          uq.set(currentBeamQuat.x, currentBeamQuat.y, currentBeamQuat.z, currentBeamQuat.w);
        } else if (uq) {
          uq.x = currentBeamQuat.x;
          uq.y = currentBeamQuat.y;
          uq.z = currentBeamQuat.z;
          uq.w = currentBeamQuat.w;
        }
      }
      if (currentShaftColor && targetShaftColor) {
        currentShaftColor.lerp(targetShaftColor, lerpAmt);
        shaftUniforms.uColor.value.copy(currentShaftColor);
      }
      currentShaftOpacity += (targetShaftOpacity - currentShaftOpacity) * lerpAmt;
      shaftUniforms.uOpacity.value = currentShaftOpacity;

      for (var s = 0; s < shaftBatches.length; s++) {
        var sb = shaftBatches[s];
        var dShaft = Math.min(Math.abs(sb.anchorZ - playerZ), Math.abs(sb.anchorZ - camZ));
        sb.mesh.visible = (dShaft <= cullDistZ);
      }
    }

    // 2) Drift 2-octave Aegean sea-mist ribbons & cull ribbons > 65m from player.z
    if (mistUniforms) {
      mistUniforms.uTime.value = tSec;
      if (currentMistColA && targetMistColA) {
        currentMistColA.lerp(targetMistColA, lerpAmt);
        mistUniforms.uColorA.value.copy(currentMistColA);
      }
      if (currentMistColB && targetMistColB) {
        currentMistColB.lerp(targetMistColB, lerpAmt);
        mistUniforms.uColorB.value.copy(currentMistColB);
      }
      currentMistOpacity += (targetMistOpacity - currentMistOpacity) * lerpAmt;
      mistUniforms.uOpacity.value = currentMistOpacity;

      for (var m = 0; m < mistRibbons.length; m++) {
        var mr = mistRibbons[m];
        var dMist = Math.min(Math.abs(mr.baseZ - playerZ), Math.abs(mr.baseZ - camZ));
        var mistVis = (dMist <= cullDistZ);
        mr.mesh.visible = mistVis;
        if (mistVis) {
          mr.mesh.position.x = mr.baseX + Math.sin(tSec * mr.speed + mr.phase) * 2.1;
          mr.mesh.position.z = mr.baseZ + Math.cos(tSec * mr.speed * 0.75 + mr.phase) * 1.1;
          mr.mesh.position.y = mr.baseY + Math.sin(tSec * 0.45 + mr.phase) * 0.06;
        }
      }
    }

    // 3) Update GPU-driven 2-octave cove sea-foam collars & shoreline underwater caustics
    if (foamSharedUniforms) {
      foamSharedUniforms.uTime.value = tSec;
      if (currentFoamColor && targetFoamColor) {
        currentFoamColor.lerp(targetFoamColor, lerpAmt);
        foamSharedUniforms.uColor.value.copy(currentFoamColor);
      }
      currentFoamOpacity += (targetFoamOpacity - currentFoamOpacity) * lerpAmt;
      foamSharedUniforms.uOpacity.value = currentFoamOpacity;

      foamSharedUniforms.uWaveScale.value = 1.0 - freezeVal * 0.9;
      foamSharedUniforms.uWaveTime.value = tSec * (1.0 - freezeVal * 0.95);

      for (var f = 0; f < foamBatches.length; f++) {
        var fb = foamBatches[f];
        var dFoam = Math.min(Math.abs(fb.anchorZ - playerZ), Math.abs(fb.anchorZ - camZ));
        fb.mesh.visible = (dFoam <= cullDistZ);
      }
    }

    if (causticUniforms) {
      causticUniforms.uTime.value = tSec;
      causticUniforms.uWaveScale.value = 1.0 - freezeVal * 0.9;
      causticUniforms.uWaveTime.value = tSec * (1.0 - freezeVal * 0.95);
      if (currentCausticCol && targetCausticCol) {
        currentCausticCol.lerp(targetCausticCol, lerpAmt);
        causticUniforms.uCausticColor.value.copy(currentCausticCol);
      }
      if (currentCausticGlow && targetCausticGlow) {
        currentCausticGlow.lerp(targetCausticGlow, lerpAmt);
        causticUniforms.uGlowColor.value.copy(currentCausticGlow);
      }
      if (currentFoamColor) {
        causticUniforms.uFoamColor.value.copy(currentFoamColor);
      }
      currentCausticOpacity += (targetCausticOpacity - currentCausticOpacity) * lerpAmt;
      causticUniforms.uCausticOpacity.value = currentCausticOpacity;
      currentShoreFoamOpacity += (targetShoreFoamOpacity - currentShoreFoamOpacity) * lerpAmt;
      causticUniforms.uFoamOpacity.value = currentShoreFoamOpacity;

      for (var cb = 0; cb < causticBatches.length; cb++) {
        var cBatch = causticBatches[cb];
        var dCaust = Math.min(Math.abs(cBatch.anchorZ - playerZ), Math.abs(cBatch.anchorZ - camZ));
        cBatch.mesh.visible = (dCaust <= 76.0);
      }
    }

    // 3B) Update soaring Aegean seagulls & Mediterranean swifts
    if (birdUniforms) {
      birdUniforms.uTime.value = tSec;
      if (currentBirdSunCol && targetBirdSunCol) {
        currentBirdSunCol.lerp(targetBirdSunCol, lerpAmt);
        birdUniforms.uSunColor.value.copy(currentBirdSunCol);
      }
      if (currentBirdShadeCol && targetBirdShadeCol) {
        currentBirdShadeCol.lerp(targetBirdShadeCol, lerpAmt);
        birdUniforms.uShadeColor.value.copy(currentBirdShadeCol);
      }
      if (currentSwiftCol && targetSwiftCol) {
        currentSwiftCol.lerp(targetSwiftCol, lerpAmt);
        birdUniforms.uSwiftColor.value.copy(currentSwiftCol);
      }
      if (currentSunDirVec && targetSunDirVec) {
        currentSunDirVec.lerp(targetSunDirVec, lerpAmt).normalize();
        birdUniforms.uSunDir.value.copy(currentSunDirVec);
      }
      currentBirdOpacity += (targetBirdOpacity - currentBirdOpacity) * lerpAmt;
      birdUniforms.uOpacity.value = currentBirdOpacity;
    }

    // 4) Meander camera-proximity reactive pollen / nocturnal firefly motes (30Hz) & GPU brazier ember wisps
    if (motePoints && moteUniforms && moteData.length > 0) {
      moteUniforms.uTime.value = tSec;
      moteUniforms.uPlayerPos.value.set(playerX, playerY, playerZ);
      moteUniforms.uLandmarkProx.value = smoothedLandmarkProx;
      if (currentMoteColor && targetMoteColor) {
        currentMoteColor.lerp(targetMoteColor, lerpAmt);
        moteUniforms.uColor.value.copy(currentMoteColor);
      }
      if (currentMoteAccent && targetMoteAccent) {
        currentMoteAccent.lerp(targetMoteAccent, lerpAmt);
        moteUniforms.uAccentColor.value.copy(currentMoteAccent);
      }
      currentMoteOpacity += (targetMoteOpacity - currentMoteOpacity) * lerpAmt;
      moteUniforms.uOpacity.value = currentMoteOpacity;
      currentFireflyMix += (targetFireflyMix - currentFireflyMix) * lerpAmt;
      moteUniforms.uFireflyMix.value = currentFireflyMix;

      moteUpdateAccum += safeDt;
      if (moteUpdateAccum >= 0.0333) {
        moteUpdateAccum = 0.0;
        var attr = motePoints.geometry.attributes.position;
        var arr = attr.array;
        for (var i = 0; i < moteData.length; i++) {
          var md = moteData[i];
          var ph = tSec * md.speed + md.phase;
          arr[i * 3] = md.ox + Math.sin(ph) * md.driftR;
          arr[i * 3 + 1] = md.oy + Math.sin(ph * 1.35 + 1.1) * 0.26;
          arr[i * 3 + 2] = md.oz + Math.cos(ph * 0.85) * md.driftR;
        }
        attr.needsUpdate = true;
      }
    }

    if (emberWispUniforms) {
      emberWispUniforms.uTime.value = tSec;
      emberWispUniforms.uPlayerPos.value.set(playerX, playerY, playerZ);
      currentEmberOpacity += (targetEmberOpacity - currentEmberOpacity) * lerpAmt;
      emberWispUniforms.uOpacity.value = currentEmberOpacity;
    }

    // 5) Update procedural stereo Aegean soundscape proximity & nocturnal Scops owl calls
    var introActive = isInIntro(c);
    var audioInfo = inspectHostAudio(c, !introActive && userGestureSeen);
    if (audioInfo.ac) {
      var nodes = ensureSoundscapeNodes(audioInfo.ac);
      if (nodes && audioInfo.ac.state === 'running') {
        var acNow = audioInfo.ac.currentTime;
        var desiredMaster = (audioInfo.enabled && !introActive)
          ? (audioInfo.speaking ? 0.45 : 1.0)
          : (audioInfo.enabled && introActive ? 0.55 : 0.0);
        nodes.masterBus.gain.setTargetAtTime(desiredMaster, acNow, 0.18);

        var proxInfo = computeCliffAndCausewayProximity(c ? c.player : null);
        smoothedProximity += (proxInfo.prox - smoothedProximity) * Math.min(1.0, safeDt * 2.5);

        var leftProx = Math.max(0.18, smoothedProximity * (1.0 - proxInfo.sideBias * 0.45));
        var rightProx = Math.max(0.18, smoothedProximity * (1.0 + proxInfo.sideBias * 0.45));
        nodes.surfLeftProxGain.gain.setTargetAtTime(leftProx, acNow, 0.22);
        nodes.surfRightProxGain.gain.setTargetAtTime(rightProx, acNow, 0.22);

        if (currentLightingMode === 2 && audioInfo.enabled && !introActive) {
          var pageHidden = (typeof document !== 'undefined' && document.visibilityState === 'hidden');
          if (!pageHidden) {
            owlCooldown -= safeDt;
            if (owlCooldown <= 0) {
              owlCooldown = 18.0 + Math.random() * 10.0;
              if (!audioInfo.speaking) {
                playDistantScopsOwl(nodes);
              }
            }
          }
        }
      }
    }
  }

  if (typeof window !== 'undefined') {
    window.PhraxosAtmosphere = {
      init: init,
      update: update,
      onLightingChange: onLightingChange,
      onAudioToggle: onAudioToggle,
      triggerFootstep: triggerFootstep
    };
  }
})();
