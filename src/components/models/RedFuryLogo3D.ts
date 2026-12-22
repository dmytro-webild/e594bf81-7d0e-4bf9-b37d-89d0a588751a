import * as THREE from "three";

export function createRedFuryLogo3D(): THREE.Group {
  const group = new THREE.Group();

  // Materials
  const darkObsidian = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#121216"),
    metalness: 0.9,
    roughness: 0.2,
  });

  const crimsonMetallic = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#dc143c"),
    emissive: new THREE.Color("#ff1744"),
    emissiveIntensity: 0.4,
    metalness: 0.8,
    roughness: 0.15,
  });

  const chromeBorder = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#e0e0e0"),
    metalness: 0.95,
    roughness: 0.1,
  });

  const glowingCore = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#ff1e43"),
    emissive: new THREE.Color("#ff1e43"),
    emissiveIntensity: 1.5,
    roughness: 0.1,
  });

  // 1. Base Shield / Crest
  const shieldShape = new THREE.Shape();
  shieldShape.moveTo(0, 2.2);
  shieldShape.lineTo(1.8, 1.4);
  shieldShape.lineTo(1.5, -0.6);
  shieldShape.lineTo(0, -2.2);
  shieldShape.lineTo(-1.5, -0.6);
  shieldShape.lineTo(-1.8, 1.4);
  shieldShape.closePath();

  const extrudeSettingsShield = {
    depth: 0.4,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.1,
    bevelThickness: 0.1,
  };

  const shieldGeo = new THREE.ExtrudeGeometry(shieldShape, extrudeSettingsShield);
  shieldGeo.center();
  const shieldMesh = new THREE.Mesh(shieldGeo, darkObsidian);
  group.add(shieldMesh);

  // 2. Chrome Rim / Bevel Ring
  const rimShape = new THREE.Shape();
  rimShape.moveTo(0, 2.35);
  rimShape.lineTo(1.95, 1.5);
  rimShape.lineTo(1.65, -0.7);
  rimShape.lineTo(0, -2.35);
  rimShape.lineTo(-1.65, -0.7);
  rimShape.lineTo(-1.95, 1.5);
  rimShape.closePath();

  const rimHole = new THREE.Path();
  rimHole.moveTo(0, 2.1);
  rimHole.lineTo(1.7, 1.3);
  rimHole.lineTo(1.4, -0.5);
  rimHole.lineTo(0, -2.05);
  rimHole.lineTo(-1.4, -0.5);
  rimHole.lineTo(-1.7, 1.3);
  rimHole.closePath();

  rimShape.holes.push(rimHole);

  const rimGeo = new THREE.ExtrudeGeometry(rimShape, {
    depth: 0.45,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.05,
    bevelThickness: 0.05,
  });
  rimGeo.center();
  const rimMesh = new THREE.Mesh(rimGeo, chromeBorder);
  rimMesh.position.z = 0.02;
  group.add(rimMesh);

  // 3. Crimson "RF" Flame / Wing Emblem on Front
  // Left Wing / Flame
  const leftWingShape = new THREE.Shape();
  leftWingShape.moveTo(-0.2, 1.2);
  leftWingShape.lineTo(-1.2, 0.6);
  leftWingShape.lineTo(-0.8, -0.2);
  leftWingShape.lineTo(-1.1, -1.0);
  leftWingShape.lineTo(-0.2, -1.4);
  leftWingShape.lineTo(-0.2, -0.6);
  leftWingShape.lineTo(-0.6, -0.2);
  leftWingShape.lineTo(-0.3, 0.4);
  leftWingShape.closePath();

  const wingExtrude = {
    depth: 0.25,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.04,
    bevelThickness: 0.04,
  };

  const leftWingGeo = new THREE.ExtrudeGeometry(leftWingShape, wingExtrude);
  const leftWingMesh = new THREE.Mesh(leftWingGeo, crimsonMetallic);
  leftWingMesh.position.z = 0.22;
  group.add(leftWingMesh);

  // Right Wing / Flame (Mirrored & stylized for RF)
  const rightWingShape = new THREE.Shape();
  rightWingShape.moveTo(0.2, 1.2);
  rightWingShape.lineTo(1.2, 0.6);
  rightWingShape.lineTo(0.8, -0.2);
  rightWingShape.lineTo(1.1, -1.0);
  rightWingShape.lineTo(0.2, -1.4);
  rightWingShape.lineTo(0.2, -0.6);
  rightWingShape.lineTo(0.6, -0.2);
  rightWingShape.lineTo(0.3, 0.4);
  rightWingShape.closePath();

  const rightWingGeo = new THREE.ExtrudeGeometry(rightWingShape, wingExtrude);
  const rightWingMesh = new THREE.Mesh(rightWingGeo, crimsonMetallic);
  rightWingMesh.position.z = 0.22;
  group.add(rightWingMesh);

  // 4. Central Glowing Core Gem
  const gemGeo = new THREE.OctahedronGeometry(0.35, 1);
  const gemMesh = new THREE.Mesh(gemGeo, glowingCore);
  gemMesh.position.set(0, 0, 0.35);
  gemMesh.scale.set(1, 1.4, 0.6);
  group.add(gemMesh);

  // 5. Angular Crimson Slash / Banner
  const bannerShape = new THREE.Shape();
  bannerShape.moveTo(-1.4, -1.5);
  bannerShape.lineTo(1.4, -1.5);
  bannerShape.lineTo(1.1, -1.9);
  bannerShape.lineTo(-1.1, -1.9);
  bannerShape.closePath();

  const bannerGeo = new THREE.ExtrudeGeometry(bannerShape, {
    depth: 0.15,
    bevelEnabled: true,
    bevelSize: 0.02,
    bevelThickness: 0.02,
  });
  const bannerMesh = new THREE.Mesh(bannerGeo, crimsonMetallic);
  bannerMesh.position.z = 0.25;
  group.add(bannerMesh);

  group.scale.setScalar(1.2);
  return group;
}
