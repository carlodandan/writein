import React, { useState, useRef, useCallback } from 'react';
import {
  BookOpen,
  Users,
  MapPin,
  Globe,
  FileText,
  Bookmark,
  Book,
  Clock,
  ChevronDown,
  ChevronRight,
  Search,
  Maximize2,
  Minimize2,
  ShieldCheck,
  BookDown,
  Upload,
  Archive,
  HardDrive,
  Shield,
  CheckCircle2,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Heading1,
  Heading2,
  Heading3,
  Quote,
  List,
  ListOrdered,
  Minus,
  Undo,
  Redo,
  History,
  SlidersHorizontal,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  HeartHandshake,
  Move,
  Plus,
  X,
  FileType,
  Code,
  Sliders,
  Eye,
  Sparkles,
} from 'lucide-react';

type DemoNavTab = 'manuscript' | 'characters' | 'locations' | 'worldbuilding' | 'compile';
type NodeStatus = 'draft' | 'in-progress' | 'complete' | 'needs-revision';
type ExportFormat = 'docx' | 'markdown' | 'html' | 'txt';
type SceneSeparator = '* * *' | '---' | '~ ~ ~';

interface DemoNode {
  id: string;
  parentId: string | null;
  type: 'part' | 'chapter' | 'scene';
  title: string;
  status: NodeStatus;
  synopsis: string;
  content: string;
}

interface DemoCharacter {
  id: string;
  name: string;
  role: 'protagonist' | 'antagonist' | 'supporting';
  occupation: string;
  summary: string;
  traits: string[];
  x: number;
  y: number;
}

interface DemoRelationship {
  id: string;
  aId: string;
  bId: string;
  type: string;
  description: string;
}

const INITIAL_NODES: DemoNode[] = [
  {
    id: 'part-1',
    parentId: null,
    type: 'part',
    title: 'Part I: Whispers in the Fog',
    status: 'in-progress',
    synopsis: 'Introduction to St. Jude’s harbor and the disappearance of the customs ledger.',
    content: '',
  },
  {
    id: 'chap-1',
    parentId: 'part-1',
    type: 'chapter',
    title: 'Chapter 01: The Pier at Midnight',
    status: 'draft',
    synopsis: 'Detective Vance Marlowe stakes out Pier 44 alongside informant Katherine Bell.',
    content: '',
  },
  {
    id: 'scene-1',
    parentId: 'chap-1',
    type: 'scene',
    title: 'Scene 01: Tide at Midnight',
    status: 'draft',
    synopsis: 'Vance and Katherine spot the Maritime Syndicate barge clearing the shoals.',
    content: `The fog lay heavy over St. Jude's basin, curling against the rotting pilings of Pier 44 like cold grease.

Vance Marlowe pulled his trench coat tighter against the November chill, his collar turned high. Beneath his fingertips, the brass casing of his pocket watch was warm—the only thing in this salt-choked district that was.

"He won't come, Marlowe," Katherine murmured from the shadows of the warehouse overhang. Her cigarette burned a tiny amber pinprick in the dark. "Blackwood knows every watchman between here and the customs house. If you blow the whistle now, the harbor swallows the ledger whole."

Marlowe didn't answer. He adjusted the sight line through the rain-spotted glass. A signal lantern flickered twice across the channel. The barge had cleared the shoals.`,
  },
  {
    id: 'scene-2',
    parentId: 'chap-1',
    type: 'scene',
    title: 'Scene 02: The Cedar Crates',
    status: 'in-progress',
    synopsis: 'Inside Warehouse 9, Vance pries open a cedar crate marked with the black anchor.',
    content: `The warehouse was cavernous, smelling of burlap and roasted chicory. Stacks of crates reached toward the iron girders, stenciled with the black anchor of the Maritime Shipping Syndicate.

Marlowe stepped softly over the damp floorboards. In his hand, the small iron prybar was heavier than his service revolver, and far more dangerous to Blackwood's empire.

"Hold the lantern steady," he whispered.

"I am holding it steady," Katherine replied, though the amber ring of light trembled slightly against the cedar planks. "Hurry, Vance. The night patrol turns at two."`,
  },
];

const INITIAL_CHARACTERS: DemoCharacter[] = [
  {
    id: 'char-1',
    name: 'Vance Marlowe',
    role: 'protagonist',
    occupation: 'Private Investigator',
    summary:
      'Former harbor patrolman turned private detective. Carries a dented brass pocket watch from the 1937 dockworkers’ strike.',
    traits: ['Observant', 'Stubborn', 'Insomniac'],
    x: 200,
    y: 200,
  },
  {
    id: 'char-2',
    name: 'Katherine Bell',
    role: 'supporting',
    occupation: 'Harbor Informant',
    summary:
      'Sharp-tongued customs clerk who secretly feeds shipping manifests to Marlowe while evading Syndicate enforcers.',
    traits: ['Resourceful', 'Cautious', 'Loyal'],
    x: 410,
    y: 110,
  },
  {
    id: 'char-3',
    name: 'Lord Blackwood',
    role: 'antagonist',
    occupation: 'Syndicate Director',
    summary:
      'Architect of the Maritime Shipping Syndicate. Controls the customs registry and half the port constabulary.',
    traits: ['Calculating', 'Ruthless', 'Connected'],
    x: 600,
    y: 215,
  },
  {
    id: 'char-4',
    name: 'Clara Vance',
    role: 'supporting',
    occupation: 'Archivist',
    summary:
      'Keeper of the municipal maritime archives who refused to sign Blackwood’s falsified casualty manifest.',
    traits: ['Principled', 'Meticulous'],
    x: 405,
    y: 315,
  },
];

const INITIAL_RELATIONSHIPS: DemoRelationship[] = [
  {
    id: 'rel-1',
    aId: 'char-1',
    bId: 'char-2',
    type: 'Trusted Ally',
    description: 'Katherine supplies Vance with off-book customs manifests.',
  },
  {
    id: 'rel-2',
    aId: 'char-1',
    bId: 'char-3',
    type: 'Bitter Rival',
    description: 'Blackwood framed Marlowe during the 1937 harbor strike.',
  },
  {
    id: 'rel-3',
    aId: 'char-2',
    bId: 'char-3',
    type: 'Double Agent',
    description: 'Works inside Blackwood’s customs office while leaking records.',
  },
  {
    id: 'rel-4',
    aId: 'char-4',
    bId: 'char-3',
    type: 'Open Hostility',
    description: 'Clara refused to certify Blackwood’s falsified shipping ledger.',
  },
];

const DEMO_LOCATIONS = [
  {
    id: 'loc-1',
    name: 'Pier 44 & Harbor Basin',
    type: 'Waterfront District',
    atmosphere: 'Salt-choked fog, creaking timber, dim amber signal lanterns.',
    description:
      'Salt-crusted timber docks guarded by the Maritime Syndicate. Fog is heaviest between 01:00 and 04:00 high tide.',
    tags: ['Harbor', 'Smuggling', 'Act I'],
  },
  {
    id: 'loc-2',
    name: 'St. Jude’s Belfry & Archives',
    type: 'Municipal Landmark',
    atmosphere: 'Damp stone, parchment dust, distant foghorns.',
    description:
      'Old stone archive housing the 1937 harbor strike ledgers and unredacted ship manifests.',
    tags: ['Archives', 'Clue', 'Safe House'],
  },
];

const DEMO_WORLDBUILDING = [
  {
    id: 'wb-1',
    category: 'History',
    title: 'The Harbor Strike of 1937',
    content:
      'The forty-day harbor standoff that resulted in Lord Blackwood seizing municipal control over the customs registry and port watch.',
  },
  {
    id: 'wb-2',
    category: 'Factions',
    title: 'Maritime Shipping Syndicate',
    content:
      'An entrenched consortium of dock owners and compromised harbor magistrates operating unmarked night barges through St. Jude’s channel.',
  },
  {
    id: 'wb-3',
    category: 'Artifacts',
    title: 'The Customs Ledger',
    content:
      'A leather-bound manifest recording every contraband shipment since 1937, hidden inside a cedar crate marked with the black anchor.',
  },
];

function getRoleStyle(role: DemoCharacter['role']) {
  switch (role) {
    case 'protagonist':
      return {
        nodeBg: '#EAF0F6',
        border: '#233D59',
        nodeText: '#1A2F45',
        badgeClass: 'bg-[var(--amber-soft)] text-[var(--amber-accent)] border-[var(--amber-soft-border)]',
      };
    case 'antagonist':
      return {
        nodeBg: '#FEF2F2',
        border: '#DC2626',
        nodeText: '#991B1B',
        badgeClass: 'bg-red-500/15 text-red-700 dark:text-red-400 border-red-500/30',
      };
    case 'supporting':
    default:
      return {
        nodeBg: '#F0F9FF',
        border: '#3B82F6',
        nodeText: '#1E40AF',
        badgeClass: 'bg-blue-500/15 text-blue-700 dark:text-blue-400 border-blue-500/30',
      };
  }
}

export const InteractiveDeskDemo: React.FC = () => {
  const [activeNav, setActiveNav] = useState<DemoNavTab>('manuscript');
  const [charSubTab, setCharSubTab] = useState<'relationships' | 'roster'>('relationships');
  const [isDistractionFree, setIsDistractionFree] = useState(false);
  const [isTreeVisible, setIsTreeVisible] = useState(true);
  const [isInspectorOpen, setIsInspectorOpen] = useState(true);

  // Manuscript state
  const [nodes, setNodes] = useState<DemoNode[]>(INITIAL_NODES);
  const [selectedNodeId, setSelectedNodeId] = useState<string>('scene-1');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'part-1': true,
    'chap-1': true,
  });
  const [sessionWordsAdded, setSessionWordsAdded] = useState(0);
  const initialSceneWordCountRef = useRef<Record<string, number>>({
    'scene-1': INITIAL_NODES[2].content.trim().split(/\s+/).filter(Boolean).length,
    'scene-2': INITIAL_NODES[3].content.trim().split(/\s+/).filter(Boolean).length,
  });

  // Character Relationship Map state (true interactive pan, zoom, drag!)
  const [characters, setCharacters] = useState<DemoCharacter[]>(INITIAL_CHARACTERS);
  const [relationships, setRelationships] = useState<DemoRelationship[]>(INITIAL_RELATIONSHIPS);
  const [selectedChar, setSelectedChar] = useState<DemoCharacter | null>(null);
  const [hoveredRelId, setHoveredRelId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [draggingNodeId, setDraggingNodeId] = useState<string | null>(null);
  const [showAddRelForm, setShowAddRelForm] = useState(false);
  const [newRelA, setNewRelA] = useState('char-1');
  const [newRelB, setNewRelB] = useState('char-4');
  const [newRelType, setNewRelType] = useState('Confidant');

  const svgContainerRef = useRef<HTMLDivElement>(null);
  const panStartRef = useRef({ x: 0, y: 0 });
  const dragStartRef = useRef<{ x: number; y: number; nodeX: number; nodeY: number } | null>(null);
  const hasMovedRef = useRef(false);

  // Compiler state
  const [compileFormat, setCompileFormat] = useState<ExportFormat>('docx');
  const [includeTitlePage, setIncludeTitlePage] = useState(true);
  const [includeToc, setIncludeToc] = useState(true);
  const [sceneSeparator, setSceneSeparator] = useState<SceneSeparator>('* * *');
  const [compileSubTab, setCompileSubTab] = useState<'preview' | 'configure'>('preview');

  const activeNode = nodes.find((n) => n.id === selectedNodeId) || nodes[2];
  const sceneNodes = nodes.filter((n) => n.type === 'scene');

  const countWords = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;
  const activeWordCount = countWords(activeNode.content);
  const activeCharCount = activeNode.content.length;
  const activeCharNoSpaces = activeNode.content.replace(/\s+/g, '').length;
  const readTime = Math.max(1, Math.ceil(activeWordCount / 225));
  const totalProjectWords =
    sceneNodes.reduce((sum, n) => sum + countWords(n.content), 0) + 1420;

  const handleContentChange = (nextText: string) => {
    setNodes((prev) =>
      prev.map((n) => (n.id === activeNode.id ? { ...n, content: nextText } : n))
    );
    const baseline = initialSceneWordCountRef.current[activeNode.id] ?? 0;
    const diff = countWords(nextText) - baseline;
    setSessionWordsAdded(Math.max(0, diff));
  };

  const handleStatusChange = (status: NodeStatus) => {
    setNodes((prev) =>
      prev.map((n) => (n.id === activeNode.id ? { ...n, status } : n))
    );
  };

  const handleSynopsisChange = (synopsis: string) => {
    setNodes((prev) =>
      prev.map((n) => (n.id === activeNode.id ? { ...n, synopsis } : n))
    );
  };

  const handleAddScene = () => {
    const nextNum = sceneNodes.length + 1;
    const newId = `scene-${Date.now()}`;
    const newScene: DemoNode = {
      id: newId,
      parentId: 'chap-1',
      type: 'scene',
      title: `Scene 0${nextNum}: Untitled Scene`,
      status: 'draft',
      synopsis: 'New scene added in the live simulator.',
      content: 'Rain tapped steadily against the frosted glass of the harbor office...',
    };
    initialSceneWordCountRef.current[newId] = countWords(newScene.content);
    setNodes((prev) => [...prev, newScene]);
    setExpandedIds((prev) => ({ ...prev, 'part-1': true, 'chap-1': true }));
    setSelectedNodeId(newId);
  };

  // SVG Relationship Map Pointer Handlers
  const handleBgPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    setIsPanning(true);
    panStartRef.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleNodePointerDown = (e: React.PointerEvent, char: DemoCharacter) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    setDraggingNodeId(char.id);
    hasMovedRef.current = false;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      nodeX: char.x,
      nodeY: char.y,
    };
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (draggingNodeId && dragStartRef.current) {
        const dx = (e.clientX - dragStartRef.current.x) / zoom;
        const dy = (e.clientY - dragStartRef.current.y) / zoom;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
          hasMovedRef.current = true;
        }
        const nextX = Math.round(dragStartRef.current.nodeX + dx);
        const nextY = Math.round(dragStartRef.current.nodeY + dy);
        setCharacters((prev) =>
          prev.map((c) => (c.id === draggingNodeId ? { ...c, x: nextX, y: nextY } : c))
        );
      } else if (isPanning) {
        setPan({
          x: Math.round(e.clientX - panStartRef.current.x),
          y: Math.round(e.clientY - panStartRef.current.y),
        });
      }
    },
    [draggingNodeId, isPanning, zoom]
  );

  const handlePointerUp = () => {
    setDraggingNodeId(null);
    setIsPanning(false);
    dragStartRef.current = null;
  };

  const handleResetGraph = () => {
    setCharacters(INITIAL_CHARACTERS);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleAddRelationship = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRelType.trim() || newRelA === newRelB) return;
    setRelationships((prev) => [
      ...prev,
      {
        id: `rel-${Date.now()}`,
        aId: newRelA,
        bId: newRelB,
        type: newRelType.trim(),
        description: 'Added in interactive simulator.',
      },
    ]);
    setShowAddRelForm(false);
    setNewRelType('');
  };

  const handleDeleteRelationship = (relId: string) => {
    setRelationships((prev) => prev.filter((r) => r.id !== relId));
  };

  const renderTreeIcon = (type: DemoNode['type']) => {
    switch (type) {
      case 'part':
        return <Bookmark className="w-3.5 h-3.5 text-[var(--amber-accent)] shrink-0" />;
      case 'chapter':
        return <Book className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />;
      case 'scene':
      default:
        return <FileText className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" />;
    }
  };

  const renderMarkdownPreview = () => {
    const lines: string[] = [];
    if (includeTitlePage) {
      lines.push('# ECHOES OF THE CHANNEL', '*A Noir Mystery by Evelyn Sterling*', '---', '');
    }
    if (includeToc) {
      lines.push('## Table of Contents', '- Part I: Whispers in the Fog', '  - Chapter 01: The Pier at Midnight', '');
    }
    lines.push('## Chapter 01: The Pier at Midnight', '');
    sceneNodes.forEach((scene, idx) => {
      lines.push(scene.content.trim());
      if (idx < sceneNodes.length - 1) {
        lines.push('', sceneSeparator, '');
      }
    });
    return lines.join('\n');
  };

  const sidebarNavItems: { id: DemoNavTab; label: string; icon: React.ElementType }[] = [
    { id: 'manuscript', label: 'Manuscript', icon: BookOpen },
    { id: 'characters', label: 'Characters', icon: Users },
    { id: 'locations', label: 'Locations', icon: MapPin },
    { id: 'worldbuilding', label: 'Worldbuilding', icon: Globe },
  ];

  return (
    <section id="demo" className="py-20 md:py-28 bg-[var(--paper-desk)] border-y border-[var(--paper-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Heading */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[var(--paper-surface)] border border-[var(--paper-border)] text-xs font-semibold text-[var(--amber-accent)] shadow-2xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Simulator</span>
          </div>
          <h2 className="font-serif-novel text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink-primary)]">
            Experience the Author's Desk
          </h2>
          <p className="text-sm sm:text-base text-[var(--ink-secondary)]">
            Mirrors the real WriteIn desktop layout. Edit manuscript prose, drag character nodes on the infinite SVG relationship web, inspect metadata, and preview live compilation.
          </p>
        </div>

        {/* Quick Feature Jump Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {[
            { id: 'manuscript' as const, label: 'Manuscript & Editor', icon: BookOpen },
            { id: 'characters' as const, label: 'Character Relationship Web', icon: HeartHandshake },
            { id: 'locations' as const, label: 'Locations', icon: MapPin },
            { id: 'worldbuilding' as const, label: 'Worldbuilding Lore', icon: Globe },
            { id: 'compile' as const, label: 'Compile & Export', icon: BookDown },
          ].map((pill) => {
            const Icon = pill.icon;
            const isSelected = activeNav === pill.id;
            return (
              <button
                key={pill.id}
                onClick={() => {
                  setActiveNav(pill.id);
                  if (pill.id === 'characters') setCharSubTab('relationships');
                  setIsDistractionFree(false);
                }}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[var(--amber-accent)] text-white shadow-xs'
                    : 'bg-[var(--paper-surface)] hover:bg-[var(--paper-desk-hover)] text-[var(--ink-secondary)] border border-[var(--paper-border)]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{pill.label}</span>
              </button>
            );
          })}
        </div>

        {/* Authentic WriteIn Desktop App Shell */}
        <div className="rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-surface)] shadow-2xl overflow-hidden flex flex-col">
          {/* 1. Authentic HeaderBar */}
          {!isDistractionFree && (
            <div className="h-12 border-b border-[var(--paper-border)] bg-[var(--paper-surface)] flex items-center justify-between px-3 sm:px-4 select-none shrink-0">
              {/* Left: Brand & Project Switcher */}
              <div className="flex items-center space-x-2.5 min-w-0">
                <div className="flex items-center space-x-2 font-semibold tracking-tight shrink-0">
                  <img
                    src="/writeicon.png"
                    alt="WriteIn"
                    className="w-5 h-5 object-contain rounded-xs"
                  />
                  <span className="font-serif-novel text-base tracking-normal text-[var(--ink-primary)]">
                    WriteIn
                  </span>
                </div>
                <span className="text-[var(--paper-border)] hidden sm:inline">|</span>
                <div className="hidden sm:flex items-center space-x-1.5 px-2 py-1 rounded-md text-xs font-medium text-[var(--ink-primary)] bg-[var(--paper-desk)]/60 border border-[var(--paper-border-subtle)] truncate">
                  <span className="truncate max-w-[170px]">Echoes of the Channel</span>
                  <ChevronDown className="w-3 h-3 text-[var(--ink-muted)] shrink-0" />
                </div>
              </div>

              {/* Center: Search Trigger */}
              <div className="hidden lg:flex items-center px-3 py-1 rounded-lg bg-[var(--paper-desk)] text-xs text-[var(--ink-muted)] border border-[var(--paper-border-subtle)] w-56 justify-between">
                <div className="flex items-center space-x-2">
                  <Search className="w-3.5 h-3.5" />
                  <span>Search project...</span>
                </div>
                <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-[var(--paper-surface)] border border-[var(--paper-border)] rounded text-[var(--ink-secondary)]">
                  Ctrl K
                </kbd>
              </div>

              {/* Right: HeaderBar Actions */}
              <div className="flex items-center space-x-1 text-[var(--ink-secondary)]">
                <button
                  onClick={() => setActiveNav('compile')}
                  className={`flex items-center space-x-1.5 px-2 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    activeNav === 'compile'
                      ? 'bg-[var(--paper-desk)] text-[var(--ink-primary)]'
                      : 'hover:bg-[var(--paper-desk)] hover:text-[var(--ink-primary)]'
                  }`}
                  title="Compile & Export Manuscript"
                >
                  <BookDown className="w-3.5 h-3.5 text-[var(--amber-accent)]" />
                  <span className="hidden sm:inline">Compile</span>
                </button>
                <span
                  className="hidden md:flex items-center space-x-1 px-2 py-1 rounded-md text-xs text-[var(--ink-muted)]"
                  title="Import Manuscript Draft"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Import</span>
                </span>
                <span
                  className="hidden md:flex items-center space-x-1 px-2 py-1 rounded-md text-xs text-[var(--ink-muted)]"
                  title="Project Backups"
                >
                  <Archive className="w-3.5 h-3.5" />
                  <span>Backup</span>
                </span>

                <span className="text-[var(--paper-border)] mx-0.5">|</span>

                <button
                  onClick={() => setIsDistractionFree(true)}
                  className="p-1.5 rounded-md hover:bg-[var(--paper-desk)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
                  title="Distraction-Free Mode"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>

                <div className="ml-1 pl-2 border-l border-[var(--paper-border)] flex items-center space-x-1 text-xs text-[var(--ink-muted)]">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-[11px] font-medium hidden sm:inline">Offline</span>
                </div>
              </div>
            </div>
          )}

          {/* 2. Main 3-Pane App Body */}
          <div className="h-[560px] flex overflow-hidden bg-[var(--paper-bg)]">
            {/* Left Sidebar (matching src/components/layout/Sidebar.tsx) */}
            {!isDistractionFree && (
              <aside className="hidden md:flex w-48 border-r border-[var(--paper-border)] bg-[var(--paper-desk)] flex-col justify-between select-none shrink-0">
                <div className="p-2.5 space-y-1">
                  <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-muted)] truncate">
                    Echoes of the Channel
                  </div>
                  <nav className="space-y-0.5">
                    {sidebarNavItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeNav === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => setActiveNav(item.id)}
                          className={`w-full flex items-center space-x-2.5 px-2.5 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[var(--paper-surface)] text-[var(--amber-accent)] shadow-xs border border-[var(--paper-border-subtle)]'
                              : 'text-[var(--ink-secondary)] hover:bg-[var(--paper-desk-hover)] hover:text-[var(--ink-primary)]'
                          }`}
                        >
                          <Icon
                            className={`w-3.5 h-3.5 ${
                              isActive ? 'text-[var(--amber-accent)]' : 'text-[var(--ink-muted)]'
                            }`}
                          />
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </nav>
                </div>

                <div className="p-2.5 border-t border-[var(--paper-border)] space-y-1">
                  <button
                    onClick={() => setActiveNav('compile')}
                    className={`w-full flex items-center space-x-2.5 px-2.5 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      activeNav === 'compile'
                        ? 'bg-[var(--paper-surface)] text-[var(--amber-accent)] shadow-xs border border-[var(--paper-border-subtle)]'
                        : 'text-[var(--ink-secondary)] hover:bg-[var(--paper-desk-hover)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    <BookDown className="w-3.5 h-3.5 text-[var(--amber-accent)]" />
                    <span>Compile Book</span>
                  </button>
                </div>
              </aside>
            )}

            {/* Center Workspace */}
            <div className="flex-1 flex min-w-0 overflow-hidden">
              {/* === VIEW: MANUSCRIPT WORKSPACE === */}
              {activeNav === 'manuscript' && (
                <>
                  {/* Collapsible Manuscript Tree (matching ManuscriptTree.tsx) */}
                  {!isDistractionFree &&
                    (isTreeVisible ? (
                      <div className="hidden sm:flex h-full shrink-0">
                        <div className="w-56 h-full border-r border-[var(--paper-border)] bg-[var(--paper-desk)] flex flex-col select-none">
                          <div className="p-2.5 border-b border-[var(--paper-border)] space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                                Manuscript Tree
                              </span>
                              <span className="text-[10px] font-mono text-[var(--ink-muted)]">
                                {nodes.length} items
                              </span>
                            </div>
                            <div className="grid grid-cols-3 gap-1 text-[10px]">
                              <div className="px-1.5 py-1 rounded bg-[var(--paper-surface)] border border-[var(--paper-border)] text-[var(--ink-muted)] flex items-center justify-center space-x-1">
                                <Bookmark className="w-2.5 h-2.5 text-[var(--amber-accent)]" />
                                <span>Part</span>
                              </div>
                              <div className="px-1.5 py-1 rounded bg-[var(--paper-surface)] border border-[var(--paper-border)] text-[var(--ink-muted)] flex items-center justify-center space-x-1">
                                <Book className="w-2.5 h-2.5 text-blue-500" />
                                <span>Chap</span>
                              </div>
                              <button
                                onClick={handleAddScene}
                                className="px-1.5 py-1 rounded bg-[var(--paper-surface)] hover:bg-[var(--paper-desk-hover)] border border-[var(--paper-border)] text-[var(--ink-primary)] flex items-center justify-center space-x-0.5 cursor-pointer font-semibold transition-colors"
                                title="Add a new Scene to Chapter 01"
                              >
                                <Plus className="w-2.5 h-2.5 text-[var(--amber-accent)]" />
                                <span>Scene</span>
                              </button>
                            </div>
                          </div>

                          <div className="flex-1 overflow-y-auto p-2 space-y-0.5 text-xs">
                            {/* Part */}
                            <div
                              onClick={() =>
                                setExpandedIds((p) => ({ ...p, 'part-1': !p['part-1'] }))
                              }
                              className="flex items-center space-x-1.5 py-1.5 px-1.5 rounded-md cursor-pointer text-[var(--ink-secondary)] hover:bg-[var(--paper-desk-hover)]"
                            >
                              {expandedIds['part-1'] ? (
                                <ChevronDown className="w-3 h-3 text-[var(--ink-muted)] shrink-0" />
                              ) : (
                                <ChevronRight className="w-3 h-3 text-[var(--ink-muted)] shrink-0" />
                              )}
                              {renderTreeIcon('part')}
                              <span className="truncate font-medium">Part I: Whispers in the Fog</span>
                            </div>

                            {/* Chapter */}
                            {expandedIds['part-1'] && (
                              <div className="pl-3 space-y-0.5">
                                <div
                                  onClick={() =>
                                    setExpandedIds((p) => ({ ...p, 'chap-1': !p['chap-1'] }))
                                  }
                                  className="flex items-center space-x-1.5 py-1.5 px-1.5 rounded-md cursor-pointer text-[var(--ink-secondary)] hover:bg-[var(--paper-desk-hover)]"
                                >
                                  {expandedIds['chap-1'] ? (
                                    <ChevronDown className="w-3 h-3 text-[var(--ink-muted)] shrink-0" />
                                  ) : (
                                    <ChevronRight className="w-3 h-3 text-[var(--ink-muted)] shrink-0" />
                                  )}
                                  {renderTreeIcon('chapter')}
                                  <span className="truncate font-medium">Chapter 01: The Pier</span>
                                </div>

                                {/* Scenes */}
                                {expandedIds['chap-1'] && (
                                  <div className="pl-4 space-y-0.5">
                                    {sceneNodes.map((scene) => {
                                      const isSelected = selectedNodeId === scene.id;
                                      return (
                                        <button
                                          key={scene.id}
                                          onClick={() => setSelectedNodeId(scene.id)}
                                          className={`w-full flex items-center justify-between py-1.5 px-2 rounded-md text-left transition-colors cursor-pointer ${
                                            isSelected
                                              ? 'bg-[var(--paper-surface)] text-[var(--ink-primary)] font-medium border border-[var(--paper-border-subtle)] shadow-2xs'
                                              : 'text-[var(--ink-secondary)] hover:bg-[var(--paper-desk-hover)]'
                                          }`}
                                        >
                                          <div className="flex items-center space-x-1.5 min-w-0">
                                            {renderTreeIcon('scene')}
                                            <span className="truncate">{scene.title}</span>
                                          </div>
                                          <span className="text-[10px] font-mono text-[var(--ink-muted)] ml-1 shrink-0">
                                            {countWords(scene.content)}
                                          </span>
                                        </button>
                                      );
                                    })}
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setIsTreeVisible(false)}
                          className="w-4 h-full hover:bg-[var(--paper-desk-hover)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors border-r border-[var(--paper-border)] cursor-pointer"
                          title="Collapse Manuscript Tree"
                        >
                          <PanelLeftClose className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <div className="hidden sm:flex h-full border-r border-[var(--paper-border)] bg-[var(--paper-desk)] flex-col items-center py-3 select-none shrink-0 w-9">
                        <button
                          type="button"
                          onClick={() => setIsTreeVisible(true)}
                          className="p-1.5 rounded-md hover:bg-[var(--paper-desk-hover)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
                          title="Open Manuscript Tree"
                        >
                          <PanelLeftOpen className="w-4 h-4" />
                        </button>
                      </div>
                    ))}

                  {/* Editor Pane (matching Editor.tsx + EditorToolbar.tsx + EditorStatus.tsx) */}
                  <div className="flex-1 flex flex-col min-w-0 h-full bg-[var(--paper-bg)] overflow-hidden">
                    {/* Authentic EditorToolbar */}
                    {!isDistractionFree && (
                      <div className="h-10 border-b border-[var(--paper-border)] bg-[var(--paper-surface)] flex items-center px-3 gap-0.5 select-none overflow-x-auto shrink-0 text-[var(--ink-secondary)]">
                        {[Heading1, Heading2, Heading3].map((Icon, idx) => (
                          <span key={idx} className="p-1.5 rounded hover:bg-[var(--paper-desk-hover)]">
                            <Icon className="w-3.5 h-3.5" />
                          </span>
                        ))}
                        <div className="w-px h-4 bg-[var(--paper-border)] mx-1" />
                        {[Bold, Italic, Underline, Strikethrough].map((Icon, idx) => (
                          <span key={idx} className="p-1.5 rounded hover:bg-[var(--paper-desk-hover)]">
                            <Icon className="w-3.5 h-3.5" />
                          </span>
                        ))}
                        <div className="w-px h-4 bg-[var(--paper-border)] mx-1" />
                        {[Quote, List, ListOrdered, Minus].map((Icon, idx) => (
                          <span key={idx} className="p-1.5 rounded hover:bg-[var(--paper-desk-hover)]">
                            <Icon className="w-3.5 h-3.5" />
                          </span>
                        ))}
                        <div className="w-px h-4 bg-[var(--paper-border)] mx-1" />
                        {[Undo, Redo].map((Icon, idx) => (
                          <span key={idx} className="p-1.5 rounded hover:bg-[var(--paper-desk-hover)]">
                            <Icon className="w-3.5 h-3.5" />
                          </span>
                        ))}
                        <div className="flex-1" />
                        <span className="p-1.5 rounded hover:bg-[var(--paper-desk-hover)]" title="Find & Replace">
                          <Search className="w-3.5 h-3.5" />
                        </span>
                        <span className="p-1.5 rounded hover:bg-[var(--paper-desk-hover)]" title="Version History">
                          <History className="w-3.5 h-3.5" />
                        </span>
                        <span className="p-1.5 rounded hover:bg-[var(--paper-desk-hover)]" title="Editor Preferences">
                          <SlidersHorizontal className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    )}

                    {/* Writing Surface (Elevated paper card on --paper-bg) */}
                    <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 sm:py-6">
                      <div className="mx-auto w-full max-w-2xl bg-[var(--paper-surface)] border border-[var(--paper-border)] shadow-xs rounded-xl p-6 sm:p-9 min-h-full flex flex-col">
                        {/* Node Type & Title Header */}
                        <div className="mb-5 pb-3 border-b border-[var(--paper-border-subtle)] flex items-start justify-between gap-2">
                          <div>
                            <span className="text-[10px] uppercase tracking-widest font-mono text-[var(--ink-muted)] block mb-0.5">
                              {activeNode.type}
                            </span>
                            <h3 className="font-serif-novel text-xl sm:text-2xl font-bold text-[var(--ink-primary)]">
                              {activeNode.title}
                            </h3>
                          </div>
                          {isDistractionFree && (
                            <button
                              onClick={() => setIsDistractionFree(false)}
                              className="flex items-center space-x-1 px-2.5 py-1 rounded-md text-xs font-medium bg-[var(--paper-desk)] text-[var(--amber-accent)] border border-[var(--paper-border)] cursor-pointer"
                            >
                              <Minimize2 className="w-3 h-3" />
                              <span>Exit Focus</span>
                            </button>
                          )}
                        </div>

                        {/* Live Editable Prose */}
                        <textarea
                          value={activeNode.content}
                          onChange={(e) => handleContentChange(e.target.value)}
                          aria-label="Manuscript scene prose editor"
                          className="w-full flex-1 min-h-[280px] font-serif-novel text-[15px] leading-relaxed text-[var(--ink-primary)] bg-transparent resize-none border-none focus:outline-hidden selection:bg-[var(--amber-soft)]"
                          placeholder="Begin typing your manuscript scene here..."
                        />
                      </div>
                    </div>

                    {/* Authentic EditorStatus Bar */}
                    <div className="h-7 border-t border-[var(--paper-border)] bg-[var(--paper-surface)] flex items-center justify-between px-4 text-[11px] text-[var(--ink-muted)] font-mono select-none shrink-0">
                      <div className="flex items-center space-x-1 text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Saved locally (demo)</span>
                      </div>
                      <div className="flex items-center space-x-2.5">
                        <span>
                          <strong className="text-[var(--ink-secondary)]">
                            {activeWordCount.toLocaleString()}
                          </strong>{' '}
                          words
                          {sessionWordsAdded > 0 && (
                            <span className="text-[10px] text-emerald-600 font-semibold ml-1">
                              (+{sessionWordsAdded} session)
                            </span>
                          )}
                        </span>
                        <span className="hidden sm:inline text-[var(--paper-border)]">•</span>
                        <span className="hidden sm:inline">
                          <strong className="text-[var(--ink-secondary)]">
                            {activeCharCount.toLocaleString()}
                          </strong>{' '}
                          chars ({activeCharNoSpaces.toLocaleString()} no spaces)
                        </span>
                        <span className="hidden sm:inline text-[var(--paper-border)]">•</span>
                        <span className="hidden sm:flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>~{readTime} min read</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Collapsible Right Inspector (matching Inspector.tsx) */}
                  {!isDistractionFree &&
                    (isInspectorOpen ? (
                      <aside className="hidden xl:flex w-64 border-l border-[var(--paper-border)] bg-[var(--paper-desk)] flex-col select-none shrink-0">
                        <div className="h-10 border-b border-[var(--paper-border)] px-3.5 flex items-center justify-between text-xs font-semibold text-[var(--ink-secondary)]">
                          <div className="flex items-center space-x-1.5">
                            <Bookmark className="w-3.5 h-3.5 text-[var(--amber-accent)]" />
                            <span>Inspector</span>
                          </div>
                          <button
                            onClick={() => setIsInspectorOpen(false)}
                            className="p-1 rounded hover:bg-[var(--paper-desk-hover)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
                            title="Collapse Inspector"
                          >
                            <PanelRightClose className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-3.5 space-y-4 text-xs">
                          {/* Active Node Card */}
                          <div className="bg-[var(--paper-surface)] p-3 rounded-lg border border-[var(--paper-border-subtle)] space-y-2.5">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-1.5 font-semibold text-[var(--ink-primary)]">
                                <BookOpen className="w-3.5 h-3.5 text-[var(--amber-accent)]" />
                                <span className="capitalize">{activeNode.type} Info</span>
                              </div>
                              <select
                                value={activeNode.status}
                                onChange={(e) =>
                                  handleStatusChange(e.target.value as NodeStatus)
                                }
                                aria-label="Scene status"
                                className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[var(--paper-desk)] text-[var(--ink-secondary)] border border-[var(--paper-border-subtle)] cursor-pointer capitalize"
                              >
                                <option value="draft">Draft</option>
                                <option value="in-progress">In Progress</option>
                                <option value="complete">Complete</option>
                                <option value="needs-revision">Needs Revision</option>
                              </select>
                            </div>
                            <div>
                              <div className="font-serif-novel text-sm font-semibold text-[var(--ink-primary)] truncate">
                                {activeNode.title}
                              </div>
                              <div className="text-[11px] font-mono text-[var(--ink-muted)] mt-0.5">
                                {activeWordCount.toLocaleString()} words
                              </div>
                            </div>
                          </div>

                          {/* Synopsis Card */}
                          <div className="space-y-1.5">
                            <label className="text-[10px] uppercase tracking-wider font-semibold text-[var(--ink-muted)]">
                              Scene Synopsis
                            </label>
                            <textarea
                              value={activeNode.synopsis}
                              onChange={(e) => handleSynopsisChange(e.target.value)}
                              rows={4}
                              className="w-full p-2.5 rounded-lg bg-[var(--paper-surface)] border border-[var(--paper-border-subtle)] text-xs text-[var(--ink-secondary)] leading-relaxed resize-none focus:outline-hidden focus:border-[var(--amber-accent)]"
                            />
                          </div>

                          {/* Project Goal Progress */}
                          <div className="bg-[var(--paper-surface)] p-3 rounded-lg border border-[var(--paper-border-subtle)] space-y-2">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-semibold text-[var(--ink-primary)]">
                                Manuscript Target
                              </span>
                              <span className="font-mono text-[var(--amber-accent)] font-semibold">
                                {Math.min(100, Math.round((totalProjectWords / 80000) * 100))}%
                              </span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-[var(--paper-desk)] overflow-hidden">
                              <div
                                className="h-full bg-[var(--amber-accent)] rounded-full transition-all"
                                style={{
                                  width: `${Math.min(100, Math.max(4, (totalProjectWords / 80000) * 100))}%`,
                                }}
                              />
                            </div>
                            <div className="text-[10px] font-mono text-[var(--ink-muted)]">
                              {totalProjectWords.toLocaleString()} / 80,000 words
                            </div>
                          </div>
                        </div>
                      </aside>
                    ) : (
                      <div className="hidden xl:flex border-l border-[var(--paper-border)] bg-[var(--paper-desk)] flex-col items-center py-3 select-none shrink-0 w-9">
                        <button
                          onClick={() => setIsInspectorOpen(true)}
                          className="p-1.5 rounded-md hover:bg-[var(--paper-desk-hover)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
                          title="Open Inspector Panel"
                        >
                          <PanelRightOpen className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                </>
              )}

              {/* === VIEW: CHARACTER WORKSPACE (ROSTER + REAL INTERACTIVE SVG RELATIONSHIP MAP) === */}
              {activeNav === 'characters' && (
                <div className="flex-1 flex flex-col h-full overflow-hidden">
                  {/* Character Workspace Header with Roster / Relationship Map Tabs */}
                  <div className="h-11 border-b border-[var(--paper-border)] bg-[var(--paper-surface)] px-4 flex items-center justify-between shrink-0">
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => setCharSubTab('relationships')}
                        className={`flex items-center space-x-1.5 py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
                          charSubTab === 'relationships'
                            ? 'border-[var(--amber-accent)] text-[var(--amber-accent)]'
                            : 'border-transparent text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        <HeartHandshake className="w-3.5 h-3.5" />
                        <span>Relationship Map</span>
                      </button>
                      <button
                        onClick={() => setCharSubTab('roster')}
                        className={`flex items-center space-x-1.5 py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
                          charSubTab === 'roster'
                            ? 'border-[var(--amber-accent)] text-[var(--amber-accent)]'
                            : 'border-transparent text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        <Users className="w-3.5 h-3.5" />
                        <span>Character Roster ({characters.length})</span>
                      </button>
                    </div>
                    <span className="text-[11px] font-mono text-[var(--ink-muted)] hidden sm:inline">
                      {relationships.length} active links
                    </span>
                  </div>

                  {charSubTab === 'relationships' ? (
                    <div className="flex-1 relative overflow-hidden bg-[var(--paper-bg)] select-none">
                      {/* Authentic Floating Map Control Toolbar */}
                      <div className="absolute top-3 left-3 z-10 flex items-center space-x-1 bg-[var(--paper-surface)]/95 backdrop-blur-md border border-[var(--paper-border)] p-1.5 rounded-xl shadow-md">
                        <button
                          onClick={() => setShowAddRelForm((v) => !v)}
                          className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg bg-[var(--amber-accent)] text-white text-xs font-semibold hover:brightness-105 transition-all shadow-xs mr-1 cursor-pointer"
                        >
                          <HeartHandshake className="w-3.5 h-3.5" />
                          <span>+ Link Characters</span>
                        </button>

                        <div className="h-4 w-px bg-[var(--paper-border)]" />

                        <button
                          onClick={() => setZoom((z) => Math.min(2, Number((z + 0.15).toFixed(2))))}
                          title="Zoom In"
                          className="p-1.5 rounded-lg text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--paper-desk)] cursor-pointer"
                        >
                          <ZoomIn className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setZoom(1)}
                          title="Reset Zoom to 100%"
                          className="px-1.5 text-[11px] font-mono font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
                        >
                          {Math.round(zoom * 100)}%
                        </button>
                        <button
                          onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.15).toFixed(2))))}
                          title="Zoom Out"
                          className="p-1.5 rounded-lg text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--paper-desk)] cursor-pointer"
                        >
                          <ZoomOut className="w-3.5 h-3.5" />
                        </button>

                        <div className="h-4 w-px bg-[var(--paper-border)]" />

                        <button
                          onClick={handleResetGraph}
                          title="Reset Layout & Center View"
                          className="p-1.5 rounded-lg text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--paper-desk)] cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Quick Add Relationship Popover */}
                      {showAddRelForm && (
                        <form
                          onSubmit={handleAddRelationship}
                          className="absolute top-16 left-3 z-20 w-72 p-3.5 rounded-xl bg-[var(--paper-surface)] border border-[var(--paper-border)] shadow-xl space-y-2.5 text-xs"
                        >
                          <div className="flex items-center justify-between font-semibold text-[var(--ink-primary)]">
                            <span>Create Relationship Link</span>
                            <button
                              type="button"
                              onClick={() => setShowAddRelForm(false)}
                              className="text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <select
                              value={newRelA}
                              onChange={(e) => setNewRelA(e.target.value)}
                              className="px-2 py-1.5 rounded-lg bg-[var(--paper-desk)] border border-[var(--paper-border)] text-[var(--ink-primary)] text-[11px]"
                            >
                              {characters.map((c) => (
                                <option key={c.id} value={c.id}>
                                  {c.name}
                                </option>
                              ))}
                            </select>
                            <select
                              value={newRelB}
                              onChange={(e) => setNewRelB(e.target.value)}
                              className="px-2 py-1.5 rounded-lg bg-[var(--paper-desk)] border border-[var(--paper-border)] text-[var(--ink-primary)] text-[11px]"
                            >
                              {characters.map((c) => (
                                <option key={c.id} value={c.id}>
                                  {c.name}
                                </option>
                              ))}
                            </select>
                          </div>
                          <input
                            type="text"
                            value={newRelType}
                            onChange={(e) => setNewRelType(e.target.value)}
                            placeholder="Relation label (e.g. Rival, Mentor)"
                            className="w-full px-2.5 py-1.5 rounded-lg bg-[var(--paper-desk)] border border-[var(--paper-border)] text-[var(--ink-primary)] text-xs"
                          />
                          <button
                            type="submit"
                            className="w-full py-1.5 rounded-lg bg-[var(--amber-accent)] text-white font-semibold hover:brightness-105 cursor-pointer"
                          >
                            Add Link
                          </button>
                        </form>
                      )}

                      {/* Selected Character Quick Dossier Card */}
                      {selectedChar && (
                        <div className="absolute top-3 right-3 z-20 w-64 p-4 rounded-xl bg-[var(--paper-surface)]/95 backdrop-blur-md border border-[var(--paper-border)] shadow-lg space-y-2.5 text-left">
                          <div className="flex items-start justify-between">
                            <div>
                              <span
                                className={`inline-block text-[9px] uppercase font-mono font-bold px-2 py-0.5 rounded-full border capitalize ${
                                  getRoleStyle(selectedChar.role).badgeClass
                                }`}
                              >
                                {selectedChar.role}
                              </span>
                              <h4 className="font-serif-novel text-base font-bold text-[var(--ink-primary)] mt-1">
                                {selectedChar.name}
                              </h4>
                              <p className="text-[11px] text-[var(--ink-muted)]">
                                {selectedChar.occupation}
                              </p>
                            </div>
                            <button
                              onClick={() => setSelectedChar(null)}
                              className="p-1 text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                            {selectedChar.summary}
                          </p>
                          <div className="flex flex-wrap gap-1 pt-1">
                            {selectedChar.traits.map((t) => (
                              <span
                                key={t}
                                className="px-1.5 py-0.5 rounded bg-[var(--paper-desk)] border border-[var(--paper-border-subtle)] text-[10px] text-[var(--ink-secondary)]"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Authentic Bottom-Left Legend & Instructions */}
                      <div className="absolute bottom-3 left-3 z-10 bg-[var(--paper-surface)]/95 backdrop-blur-md border border-[var(--paper-border)] px-3 py-1.5 rounded-xl text-[11px] text-[var(--ink-muted)] shadow-xs flex flex-wrap items-center gap-3">
                        <span className="flex items-center space-x-1.5">
                          <Move className="w-3 h-3 text-[var(--amber-accent)]" />
                          <span>Drag nodes or pan canvas • Click node for dossier • Right-click link to remove</span>
                        </span>
                        <div className="hidden sm:flex items-center space-x-2 border-l border-[var(--paper-border)] pl-3">
                          <span className="flex items-center space-x-1">
                            <span className="w-2 h-2 rounded-full bg-amber-500" />
                            <span>Protagonist</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <span className="w-2 h-2 rounded-full bg-red-500" />
                            <span>Antagonist</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <span className="w-2 h-2 rounded-full bg-blue-500" />
                            <span>Supporting</span>
                          </span>
                        </div>
                      </div>

                      {/* Unlimited SVG Canvas Viewport (exact match to CharacterRelationshipMap.tsx) */}
                      <div
                        ref={svgContainerRef}
                        onPointerDown={handleBgPointerDown}
                        onPointerMove={handlePointerMove}
                        onPointerUp={handlePointerUp}
                        onPointerCancel={handlePointerUp}
                        className={`w-full h-full relative overflow-hidden touch-none ${
                          isPanning ? 'cursor-grabbing' : 'cursor-grab'
                        }`}
                      >
                        <svg className="w-full h-full block" style={{ overflow: 'visible' }}>
                          <defs>
                            <pattern
                              id="demo-dot-grid"
                              width={32}
                              height={32}
                              patternUnits="userSpaceOnUse"
                              patternTransform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}
                            >
                              <circle cx={16} cy={16} r={1.2} fill="var(--paper-border)" opacity="0.7" />
                            </pattern>
                          </defs>

                          <rect width="100%" height="100%" fill="url(#demo-dot-grid)" />

                          <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
                            {/* Relationship Edges + Midpoint Pill Labels */}
                            <g>
                              {relationships.map((rel) => {
                                const nodeA = characters.find((c) => c.id === rel.aId);
                                const nodeB = characters.find((c) => c.id === rel.bId);
                                if (!nodeA || !nodeB) return null;
                                const isHovered = hoveredRelId === rel.id;
                                const midX = (nodeA.x + nodeB.x) / 2;
                                const midY = (nodeA.y + nodeB.y) / 2;
                                const isRival =
                                  rel.type.toLowerCase().includes('rival') ||
                                  rel.type.toLowerCase().includes('hostil');

                                return (
                                  <g
                                    key={rel.id}
                                    onMouseEnter={() => setHoveredRelId(rel.id)}
                                    onMouseLeave={() => setHoveredRelId(null)}
                                    onContextMenu={(e) => {
                                      e.preventDefault();
                                      e.stopPropagation();
                                      handleDeleteRelationship(rel.id);
                                    }}
                                    className="cursor-pointer"
                                  >
                                    <line
                                      x1={nodeA.x}
                                      y1={nodeA.y}
                                      x2={nodeB.x}
                                      y2={nodeB.y}
                                      stroke={
                                        isHovered
                                          ? 'var(--amber-accent)'
                                          : isRival
                                          ? '#DC2626'
                                          : 'var(--paper-border)'
                                      }
                                      strokeWidth={isHovered ? 2.5 : 1.75}
                                      strokeDasharray={isRival ? '4 3' : 'none'}
                                    />
                                    <g transform={`translate(${midX}, ${midY})`}>
                                      <title>Right-click to delete link</title>
                                      <rect
                                        x={-rel.type.length * 3.5 - 12}
                                        y={-12}
                                        width={rel.type.length * 7 + 24}
                                        height={24}
                                        rx={12}
                                        fill="var(--paper-surface)"
                                        stroke={isHovered ? 'var(--amber-accent)' : 'var(--paper-border)'}
                                        strokeWidth={1}
                                      />
                                      <text
                                        x={0}
                                        y={4}
                                        textAnchor="middle"
                                        fill={isHovered ? 'var(--amber-accent)' : 'var(--ink-secondary)'}
                                        fontSize="11"
                                        fontFamily="system-ui, sans-serif"
                                        fontWeight="600"
                                      >
                                        {rel.type}
                                      </text>
                                    </g>
                                  </g>
                                );
                              })}
                            </g>

                            {/* Circular Character Nodes */}
                            <g>
                              {characters.map((char) => {
                                const style = getRoleStyle(char.role);
                                const initials = char.name
                                  .split(' ')
                                  .filter(Boolean)
                                  .slice(0, 2)
                                  .map((n) => n[0])
                                  .join('')
                                  .toUpperCase();
                                const isDragging = draggingNodeId === char.id;

                                return (
                                  <g
                                    key={char.id}
                                    transform={`translate(${char.x}, ${char.y})`}
                                    onPointerDown={(e) => handleNodePointerDown(e, char)}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      if (!hasMovedRef.current) {
                                        setSelectedChar(char);
                                      }
                                    }}
                                    className="cursor-pointer select-none"
                                  >
                                    {isDragging && (
                                      <circle
                                        r={36}
                                        fill="none"
                                        stroke="var(--amber-accent)"
                                        strokeWidth={1.5}
                                        strokeDasharray="3 3"
                                      />
                                    )}
                                    <circle
                                      r={28}
                                      fill={style.nodeBg}
                                      stroke={style.border}
                                      strokeWidth={2.5}
                                    />
                                    <text
                                      x={0}
                                      y={5}
                                      textAnchor="middle"
                                      fill={style.nodeText}
                                      fontSize="13"
                                      fontWeight="700"
                                      fontFamily="serif"
                                    >
                                      {initials}
                                    </text>
                                    <g transform="translate(0, 42)">
                                      <rect
                                        x={-char.name.length * 3.8 - 8}
                                        y={-10}
                                        width={char.name.length * 7.6 + 16}
                                        height={20}
                                        rx={6}
                                        fill="var(--paper-surface)"
                                        stroke="var(--paper-border)"
                                        strokeWidth={1}
                                      />
                                      <text
                                        x={0}
                                        y={4}
                                        textAnchor="middle"
                                        fill="var(--ink-primary)"
                                        fontSize="11"
                                        fontWeight="600"
                                        fontFamily="system-ui, sans-serif"
                                      >
                                        {char.name}
                                      </text>
                                    </g>
                                  </g>
                                );
                              })}
                            </g>
                          </g>
                        </svg>
                      </div>
                    </div>
                  ) : (
                    /* Character Roster Grid */
                    <div className="flex-1 overflow-y-auto p-6 bg-[var(--paper-bg)]">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
                        {characters.map((char) => {
                          const style = getRoleStyle(char.role);
                          return (
                            <div
                              key={char.id}
                              className="p-4 rounded-xl border border-[var(--paper-border)] bg-[var(--paper-surface)] space-y-2.5 shadow-2xs"
                            >
                              <div className="flex items-center justify-between">
                                <h4 className="font-serif-novel text-base font-bold text-[var(--ink-primary)]">
                                  {char.name}
                                </h4>
                                <span
                                  className={`text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-full border capitalize ${style.badgeClass}`}
                                >
                                  {char.role}
                                </span>
                              </div>
                              <p className="text-[11px] font-medium text-[var(--ink-muted)]">
                                {char.occupation}
                              </p>
                              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                                {char.summary}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* === VIEW: LOCATIONS === */}
              {activeNav === 'locations' && (
                <div className="flex-1 overflow-y-auto p-6 sm:p-8 bg-[var(--paper-bg)] space-y-6">
                  <div className="border-b border-[var(--paper-border)] pb-4">
                    <h3 className="font-serif-novel text-2xl font-bold text-[var(--ink-primary)]">
                      Locations & Settings
                    </h3>
                    <p className="text-xs text-[var(--ink-muted)]">
                      Catalog physical settings, sensory atmosphere, and cross-linked scenes.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {DEMO_LOCATIONS.map((loc) => (
                      <div
                        key={loc.id}
                        className="p-5 rounded-xl border border-[var(--paper-border)] bg-[var(--paper-surface)] space-y-3 shadow-2xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-[var(--paper-desk)] border border-[var(--paper-border)] font-bold text-blue-600 dark:text-blue-400">
                            {loc.type}
                          </span>
                          <MapPin className="w-4 h-4 text-[var(--amber-accent)]" />
                        </div>
                        <h4 className="font-serif-novel font-bold text-lg text-[var(--ink-primary)]">
                          {loc.name}
                        </h4>
                        <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                          {loc.description}
                        </p>
                        <p className="text-[11px] italic text-[var(--ink-muted)] border-t border-[var(--paper-border-subtle)] pt-2">
                          Atmosphere: {loc.atmosphere}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* === VIEW: WORLDBUILDING === */}
              {activeNav === 'worldbuilding' && (
                <div className="flex-1 overflow-y-auto p-6 sm:p-8 bg-[var(--paper-bg)] space-y-6">
                  <div className="border-b border-[var(--paper-border)] pb-4">
                    <h3 className="font-serif-novel text-2xl font-bold text-[var(--ink-primary)]">
                      Worldbuilding Encyclopedia
                    </h3>
                    <p className="text-xs text-[var(--ink-muted)]">
                      Structured lore across History, Factions, Artifacts, Magic, Culture, and Politics.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {DEMO_WORLDBUILDING.map((entry) => (
                      <div
                        key={entry.id}
                        className="p-5 rounded-xl border border-[var(--paper-border)] bg-[var(--paper-surface)] space-y-2.5 shadow-2xs"
                      >
                        <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-[var(--paper-desk)] border border-[var(--paper-border)] font-bold text-emerald-600 dark:text-emerald-400">
                          {entry.category}
                        </span>
                        <h4 className="font-serif-novel font-bold text-base text-[var(--ink-primary)]">
                          {entry.title}
                        </h4>
                        <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                          {entry.content}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* === VIEW: COMPILE & EXPORT (matching CompileModal.tsx) === */}
              {activeNav === 'compile' && (
                <div className="flex-1 flex flex-col h-full bg-[var(--paper-bg)] overflow-hidden">
                  <div className="h-11 border-b border-[var(--paper-border)] bg-[var(--paper-surface)] px-4 flex items-center justify-between shrink-0">
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => setCompileSubTab('preview')}
                        className={`flex items-center space-x-1.5 py-2.5 text-xs font-semibold border-b-2 cursor-pointer ${
                          compileSubTab === 'preview'
                            ? 'border-[var(--amber-accent)] text-[var(--amber-accent)]'
                            : 'border-transparent text-[var(--ink-secondary)]'
                        }`}
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Live Preview</span>
                      </button>
                      <button
                        onClick={() => setCompileSubTab('configure')}
                        className={`flex items-center space-x-1.5 py-2.5 text-xs font-semibold border-b-2 cursor-pointer ${
                          compileSubTab === 'configure'
                            ? 'border-[var(--amber-accent)] text-[var(--amber-accent)]'
                            : 'border-transparent text-[var(--ink-secondary)]'
                        }`}
                      >
                        <Sliders className="w-3.5 h-3.5" />
                        <span>Configure Format</span>
                      </button>
                    </div>

                    <div className="flex items-center space-x-1.5">
                      {(
                        [
                          { id: 'docx', label: 'Word .docx', icon: FileType },
                          { id: 'markdown', label: '.md', icon: Code },
                          { id: 'html', label: '.html', icon: Globe },
                          { id: 'txt', label: '.txt', icon: FileText },
                        ] as const
                      ).map((fmt) => {
                        const Icon = fmt.icon;
                        return (
                          <button
                            key={fmt.id}
                            onClick={() => setCompileFormat(fmt.id)}
                            className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer transition-colors ${
                              compileFormat === fmt.id
                                ? 'bg-[var(--amber-accent)] text-white'
                                : 'bg-[var(--paper-desk)] text-[var(--ink-secondary)] border border-[var(--paper-border)]'
                            }`}
                          >
                            <Icon className="w-3 h-3" />
                            <span>{fmt.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto p-6">
                    {compileSubTab === 'configure' ? (
                      <div className="max-w-xl mx-auto p-6 rounded-xl border border-[var(--paper-border)] bg-[var(--paper-surface)] space-y-5 text-xs">
                        <div className="space-y-2">
                          <h4 className="font-serif-novel text-base font-bold text-[var(--ink-primary)]">
                            Front Matter & Structure
                          </h4>
                          <label className="flex items-center space-x-2.5 cursor-pointer text-[var(--ink-secondary)]">
                            <input
                              type="checkbox"
                              checked={includeTitlePage}
                              onChange={(e) => setIncludeTitlePage(e.target.checked)}
                              className="accent-[var(--amber-accent)]"
                            />
                            <span>Include Standard Title Page</span>
                          </label>
                          <label className="flex items-center space-x-2.5 cursor-pointer text-[var(--ink-secondary)]">
                            <input
                              type="checkbox"
                              checked={includeToc}
                              onChange={(e) => setIncludeToc(e.target.checked)}
                              className="accent-[var(--amber-accent)]"
                            />
                            <span>Include Table of Contents</span>
                          </label>
                        </div>

                        <div className="space-y-2 pt-3 border-t border-[var(--paper-border-subtle)]">
                          <label className="font-semibold text-[var(--ink-primary)] block">
                            Scene Separator
                          </label>
                          <div className="flex items-center space-x-2">
                            {(['* * *', '---', '~ ~ ~'] as const).map((sep) => (
                              <button
                                key={sep}
                                onClick={() => setSceneSeparator(sep)}
                                className={`px-3 py-1.5 rounded-lg font-mono text-xs border cursor-pointer ${
                                  sceneSeparator === sep
                                    ? 'bg-[var(--amber-soft)] border-[var(--amber-accent)] text-[var(--amber-accent)] font-bold'
                                    : 'bg-[var(--paper-desk)] border-[var(--paper-border)] text-[var(--ink-secondary)]'
                                }`}
                              >
                                {sep}
                              </button>
                            ))}
                          </div>
                        </div>

                        <button
                          onClick={() => setCompileSubTab('preview')}
                          className="px-4 py-2 rounded-lg bg-[var(--amber-accent)] text-white font-semibold cursor-pointer"
                        >
                          View Updated Preview
                        </button>
                      </div>
                    ) : compileFormat === 'markdown' || compileFormat === 'txt' ? (
                      <pre className="max-w-2xl mx-auto p-6 rounded-xl border border-[var(--paper-border)] bg-[var(--paper-surface)] font-mono text-xs text-[var(--ink-primary)] whitespace-pre-wrap leading-relaxed shadow-xs">
                        {renderMarkdownPreview()}
                      </pre>
                    ) : (
                      <div className="max-w-xl mx-auto p-8 rounded-xl border border-[var(--paper-border)] bg-[var(--paper-surface)] font-serif-novel text-xs text-[var(--ink-primary)] space-y-4 shadow-xs">
                        {includeTitlePage && (
                          <div className="text-center space-y-1 border-b border-[var(--paper-border-subtle)] pb-4">
                            <h2 className="text-lg font-bold uppercase tracking-wider">
                              ECHOES OF THE CHANNEL
                            </h2>
                            <p className="text-xs italic text-[var(--ink-muted)]">
                              A Noir Mystery by Evelyn Sterling
                            </p>
                            <p className="text-[10px] font-mono text-[var(--ink-muted)]">
                              {totalProjectWords.toLocaleString()} Words •{' '}
                              {compileFormat === 'docx'
                                ? 'Standard MS Word (.docx) Manuscript'
                                : 'Clean HTML Book Export'}
                            </p>
                          </div>
                        )}

                        {includeToc && (
                          <div className="p-3 rounded-lg bg-[var(--paper-desk)]/60 border border-[var(--paper-border-subtle)] text-[11px] space-y-1">
                            <div className="font-bold uppercase tracking-wider text-[10px] text-[var(--ink-muted)]">
                              Table of Contents
                            </div>
                            <div>Part I: Whispers in the Fog</div>
                            <div className="pl-3 text-[var(--ink-secondary)]">
                              Chapter 01: The Pier at Midnight
                            </div>
                          </div>
                        )}

                        <div className="text-center font-bold text-sm pt-2">
                          Chapter 01: The Pier at Midnight
                        </div>

                        {sceneNodes.map((scene, idx) => (
                          <React.Fragment key={scene.id}>
                            {scene.content
                              .trim()
                              .split(/\n\n+/)
                              .map((para, pIdx) => (
                                <p
                                  key={pIdx}
                                  className="indent-8 leading-loose text-justify text-[13px]"
                                >
                                  {para}
                                </p>
                              ))}
                            {idx < sceneNodes.length - 1 && (
                              <div className="text-center text-xs tracking-widest text-[var(--ink-muted)] py-1">
                                {sceneSeparator}
                              </div>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 3. Authentic Bottom StatusBar (matching src/components/layout/StatusBar.tsx) */}
          <div className="h-7 border-t border-[var(--paper-border)] bg-[var(--paper-surface)] flex items-center justify-between px-3 text-[11px] text-[var(--ink-muted)] select-none shrink-0">
            <div className="flex items-center space-x-2.5">
              <div className="flex items-center space-x-1 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-3 h-3" />
                <span className="font-medium">Saved</span>
              </div>
              <span className="text-[var(--paper-border)]">•</span>
              <div className="flex items-center space-x-1">
                <HardDrive className="w-3 h-3" />
                <span>Local SQLite Database</span>
              </div>
            </div>

            <div className="flex items-center space-x-2.5 font-mono">
              <div>
                <span className="text-[var(--ink-secondary)] font-medium">
                  {totalProjectWords.toLocaleString()}
                </span>{' '}
                words
              </div>
              <span className="hidden sm:inline text-[var(--paper-border)]">|</span>
              <div className="hidden sm:flex items-center space-x-1 text-emerald-700 dark:text-emerald-400">
                <Shield className="w-3 h-3" />
                <span className="text-[10px]">100% Offline & Private</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
