export interface DiagramNode {
  id: string;
  x: number;
  y: number;
  width: number;
  isCore: boolean;
  depth: number;
  label: string;
  clickable: boolean;
  targetSection?: string;
  targetLayer?: string;
  targetStage?: number;
}

export interface DiagramEdge {
  id: string;
  d: string;
}

export interface DiagramPacket {
  edgeId: string;
  duration: string;
  begin: string;
  radius: number;
  variant: "default" | "alt";
}

export const DIAGRAM_NODES: DiagramNode[] = [
  { id: "client", x: 184, y: 26, width: 112, isCore: false, depth: 0.5, label: "client", clickable: false },
  {
    id: "api",
    x: 180,
    y: 132,
    width: 120,
    isCore: true,
    depth: 0.9,
    label: "api",
    clickable: true,
    targetSection: "engineering",
    targetLayer: "backend",
  },
  {
    id: "auth",
    x: 58,
    y: 222,
    width: 112,
    isCore: false,
    depth: 0.7,
    label: "auth",
    clickable: true,
    targetSection: "engineering",
    targetLayer: "backend",
  },
  {
    id: "database",
    x: 184,
    y: 232,
    width: 112,
    isCore: true,
    depth: 0.7,
    label: "database",
    clickable: true,
    targetSection: "engineering",
    targetLayer: "data",
  },
  {
    id: "webhook-queue",
    x: 304,
    y: 222,
    width: 112,
    isCore: false,
    depth: 0.7,
    label: "webhook queue",
    clickable: true,
    targetSection: "engineering",
    targetLayer: "arch",
  },
  {
    id: "payment-provider",
    x: 304,
    y: 346,
    width: 112,
    isCore: false,
    depth: 0.55,
    label: "payment provider",
    clickable: true,
    targetSection: "work",
    targetStage: 0,
  },
  {
    id: "vps-nginx",
    x: 38,
    y: 364,
    width: 112,
    isCore: false,
    depth: 0.55,
    label: "vps · nginx",
    clickable: true,
    targetSection: "engineering",
    targetLayer: "infra",
  },
  {
    id: "monitoring",
    x: 168,
    y: 452,
    width: 120,
    isCore: false,
    depth: 0.4,
    label: "monitoring",
    clickable: true,
    targetSection: "engineering",
    targetLayer: "infra",
  },
];

export const DIAGRAM_EDGES: DiagramEdge[] = [
  { id: "edge-ca", d: "M240,64 L240,132" },
  { id: "edge-aa", d: "M240,168 C200,190 150,205 122,222" },
  { id: "edge-ad", d: "M240,168 L240,232" },
  { id: "edge-aq", d: "M240,168 C280,190 330,205 358,222" },
  { id: "edge-qw", d: "M358,258 C358,290 358,320 358,346" },
  { id: "edge-wd", d: "M340,364 C300,340 270,318 252,300" },
  { id: "edge-dv", d: "M228,300 C200,330 160,352 132,364" },
  { id: "edge-vm", d: "M122,400 C150,425 190,442 224,452" },
  { id: "edge-am", d: "M110,258 C130,320 170,410 226,452" },
];

export const DIAGRAM_PACKETS: DiagramPacket[] = [
  { edgeId: "edge-ca", duration: "4.5s", begin: "0s", radius: 3, variant: "default" },
  { edgeId: "edge-ad", duration: "5.5s", begin: "0.6s", radius: 2.6, variant: "alt" },
  { edgeId: "edge-aq", duration: "6s", begin: "1.4s", radius: 2.6, variant: "default" },
  { edgeId: "edge-qw", duration: "5s", begin: "2.1s", radius: 2.4, variant: "alt" },
  { edgeId: "edge-wd", duration: "6.5s", begin: "0.3s", radius: 2.4, variant: "default" },
  { edgeId: "edge-dv", duration: "5.8s", begin: "1.8s", radius: 2.4, variant: "alt" },
  { edgeId: "edge-am", duration: "7s", begin: "1s", radius: 2.2, variant: "default" },
];
