<script setup lang="ts">
import { ref, onMounted, watch, onUnmounted, computed } from 'vue';
import * as d3 from 'd3';
import { 
  Maximize, 
  Minimize, 
  Terminal, 
  ExternalLink, 
  Copy, 
  Check, 
  Info,
  ChevronRight,
  ArrowRightLeft
} from 'lucide-vue-next';

const props = defineProps<{
  transaction: any;
}>();

const svgRef = ref<SVGSVGElement | null>(null);
const containerRef = ref<HTMLDivElement | null>(null);
const isFullscreen = ref(false);
const selectedNode = ref<Node | null>(null);
const copied = ref(false);

interface Node extends d3.SimulationNodeDatum {
  id: string;
  label: string;
  type: 'input' | 'output' | 'tx';
  value?: number;
  address?: string;
  fullData?: any;
}

interface Link extends d3.SimulationLinkDatum<Node> {
  source: string;
  target: string;
  value: number;
}

const toggleFullscreen = () => {
  isFullscreen.value = !isFullscreen.value;
  setTimeout(() => initGraph(), 350); // Re-init graph after resize
};

const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text);
  copied.value = true;
  setTimeout(() => copied.value = false, 2000);
};

const getCliCommand = computed(() => {
  if (!selectedNode.value) return '';
  if (selectedNode.value.type === 'tx') {
    return `bitcoin-cli getrawtransaction ${props.transaction.txid} true`;
  }
  if (selectedNode.value.type === 'output') {
    return `bitcoin-cli gettxout ${props.transaction.txid} ${selectedNode.value.id.split('-')[1]}`;
  }
  return `bitcoin-cli decodescript ${selectedNode.value.fullData?.scriptpubkey}`;
});

const initGraph = () => {
  if (!svgRef.value || !containerRef.value) return;

  const width = containerRef.value.clientWidth;
  const height = containerRef.value.clientHeight;

  // Clear previous graph
  d3.select(svgRef.value).selectAll('*').remove();

  const svg = d3.select(svgRef.value)
    .attr('width', width)
    .attr('height', height)
    .attr('viewBox', [0, 0, width, height])
    .style('max-width', '100%')
    .style('height', 'auto');

  const g = svg.append('g');

  // Zoom behavior
  const zoom = d3.zoom<SVGSVGElement, unknown>()
    .scaleExtent([0.1, 8])
    .on('zoom', (event) => {
      g.attr('transform', event.transform);
    });

  svg.call(zoom);

  // Prepare data
  const nodes: Node[] = [];
  const links: Link[] = [];

  // Central Tx Node
  nodes.push({ 
    id: 'tx', 
    label: 'TX', 
    type: 'tx', 
    fullData: props.transaction 
  });

  // Inputs
  props.transaction.vin.forEach((vin: any, i: number) => {
    const id = `in-${i}`;
    const address = vin.prevout?.scriptpubkey_address;
    nodes.push({ 
      id, 
      label: address?.substring(0, 8) + '...' || 'Coinbase', 
      type: 'input',
      value: vin.prevout?.value,
      address: address,
      fullData: vin
    });
    links.push({ source: id, target: 'tx', value: vin.prevout?.value || 0 });
  });

  // Outputs
  props.transaction.vout.forEach((vout: any, i: number) => {
    const id = `out-${i}`;
    const address = vout.scriptpubkey_address;
    nodes.push({ 
      id, 
      label: address?.substring(0, 8) + '...' || 'OP_RETURN', 
      type: 'output',
      value: vout.value,
      address: address,
      fullData: vout
    });
    links.push({ source: 'tx', target: id, value: vout.value });
  });

  const simulation = d3.forceSimulation<Node>(nodes)
    .force('link', d3.forceLink<Node, Link>(links).id(d => d.id).distance(80))
    .force('charge', d3.forceManyBody().strength(-500))
    .force('center', d3.forceCenter(width / 2, height / 2))
    .force('collision', d3.forceCollide().radius(30));

  // Links with arrows
  const defs = svg.append('defs');
  
  const createMarker = (id: string, color: string) => {
    defs.append('marker')
      .attr('id', id)
      .attr('viewBox', '-0 -5 10 10')
      .attr('refX', 18)
      .attr('refY', 0)
      .attr('orient', 'auto')
      .attr('markerWidth', 3)
      .attr('markerHeight', 3)
      .attr('xoverflow', 'visible')
      .append('svg:path')
      .attr('d', 'M 0,-5 L 10 ,0 L 0,5')
      .attr('fill', color)
      .style('stroke', 'none');
  };

  createMarker('arrowhead-red', '#ef4444');
  createMarker('arrowhead-green', '#22c55e');

  const link = g.append('g')
    .selectAll('line')
    .data(links)
    .join('line')
    .attr('stroke', d => d.target === 'tx' ? '#ef4444' : '#22c55e')
    .attr('stroke-opacity', 0.5)
    .attr('stroke-width', d => Math.log10(d.value + 1) * 1 + 0.5)
    .attr('marker-end', d => d.target === 'tx' ? 'url(#arrowhead-red)' : 'url(#arrowhead-green)');

  // Nodes
  const node = g.append('g')
    .selectAll('g')
    .data(nodes)
    .join('g')
    .attr('cursor', 'pointer')
    .on('click', (event, d) => {
      selectedNode.value = d;
      event.stopPropagation();
    })
    .call(d3.drag<SVGGElement, Node>()
      .on('start', dragstarted)
      .on('drag', dragged)
      .on('end', dragended) as any);

  // Node Circles (Neo-brutalist style)
  node.append('circle')
    .attr('r', d => d.type === 'tx' ? 15 : 12)
    .attr('fill', d => {
      if (d.type === 'input') return '#ef4444'; 
      if (d.type === 'output') return '#22c55e';
      return '#ea580c';
    })
    .attr('stroke', '#000')
    .attr('stroke-width', 2);

  // Background circle for shadow effect
  node.insert('circle', 'circle')
    .attr('cx', d => d.type === 'tx' ? 3 : 2)
    .attr('cy', d => d.type === 'tx' ? 3 : 2)
    .attr('r', d => d.type === 'tx' ? 15 : 12)
    .attr('fill', '#000');

  // Node Labels
  node.append('text')
    .text(d => d.label)
    .attr('text-anchor', 'middle')
    .attr('dy', 3)
    .attr('font-size', '6px')
    .attr('font-weight', '900')
    .attr('fill', '#fff')
    .attr('class', 'uppercase pointer-events-none');

  simulation.on('tick', () => {
    link
      .attr('x1', (d: any) => d.source.x)
      .attr('y1', (d: any) => d.source.y)
      .attr('x2', (d: any) => d.target.x)
      .attr('y2', (d: any) => d.target.y);

    node
      .attr('transform', (d: any) => `translate(${d.x},${d.y})`);
  });

  function dragstarted(event: any) {
    if (!event.active) simulation.alphaTarget(0.3).restart();
    event.subject.fx = event.subject.x;
    event.subject.fy = event.subject.y;
  }

  function dragged(event: any) {
    event.subject.fx = event.x;
    event.subject.fy = event.y;
  }

  function dragended(event: any) {
    if (!event.active) simulation.alphaTarget(0);
    event.subject.fx = null;
    event.subject.fy = null;
  }

  // Click outside to deselect
  svg.on('click', () => {
    selectedNode.value = null;
  });
};

onMounted(() => {
  initGraph();
});

watch(() => props.transaction, () => {
  selectedNode.value = null;
  initGraph();
}, { deep: true });

const handleResize = () => {
  initGraph();
};

window.addEventListener('resize', handleResize);
onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
});
</script>

<template>
  <div 
    ref="containerRef" 
    :class="[
      'bg-white relative overflow-hidden transition-all duration-300',
      isFullscreen ? 'fixed inset-0 z-[100]' : 'w-full min-h-[600px] border-4 border-black neo-shadow-lg'
    ]"
  >
    <!-- Graph Header / Controls -->
    <div class="absolute top-0 left-0 right-0 p-4 border-b-4 border-black bg-white flex items-center justify-between z-20">
      <div class="flex items-center gap-4">
        <div class="flex items-center gap-2 px-3 py-1 bg-black text-white text-[10px] font-black uppercase">
          <ArrowRightLeft class="w-4 h-4" />
          Live Transaction Map
        </div>
        <div class="hidden sm:flex gap-4">
          <div class="flex items-center gap-2">
            <div class="w-2 h-2 bg-red-500 border border-black rounded-full"></div>
            <span class="text-[9px] font-bold uppercase">Inputs</span>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-2 h-2 bg-orange-600 border border-black rounded-full"></div>
            <span class="text-[9px] font-bold uppercase">Transaction</span>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-2 h-2 bg-green-500 border border-black rounded-full"></div>
            <span class="text-[9px] font-bold uppercase">Outputs</span>
          </div>
        </div>
      </div>
      
      <button 
        @click="toggleFullscreen"
        class="p-2 border-2 border-black hover:bg-zinc-100 active:translate-x-0.5 active:translate-y-0.5 transition-all"
      >
        <Minimize v-if="isFullscreen" class="w-5 h-5" />
        <Maximize v-else class="w-5 h-5" />
      </button>
    </div>

    <!-- Node Detail Sidebar -->
    <Transition name="slide">
      <div v-if="selectedNode" class="absolute top-[68px] right-0 bottom-0 w-80 bg-white border-l-4 border-black z-30 flex flex-col">
        <div class="p-4 border-b-4 border-black bg-zinc-50 flex items-center justify-between">
          <h3 class="font-black uppercase tracking-tighter">Node Details</h3>
          <button @click="selectedNode = null" class="text-xs font-bold uppercase hover:underline">Close</button>
        </div>
        
        <div class="flex-grow overflow-y-auto p-4 space-y-6">
          <div class="space-y-1">
            <span class="text-[10px] font-black uppercase text-zinc-400">Type</span>
            <div class="flex items-center gap-2">
              <div :class="['w-3 h-3 border border-black rounded-full', 
                selectedNode.type === 'input' ? 'bg-red-500' : 
                selectedNode.type === 'output' ? 'bg-green-500' : 'bg-orange-600'
              ]"></div>
              <span class="font-black uppercase text-sm">{{ selectedNode.type }}</span>
            </div>
          </div>

          <div v-if="selectedNode.value !== undefined" class="space-y-1">
            <span class="text-[10px] font-black uppercase text-zinc-400">Amount</span>
            <div class="text-2xl font-black tabular-nums">
              {{ (selectedNode.value / 100000000).toFixed(8) }} <span class="text-xs text-zinc-400">BTC</span>
            </div>
            <div class="text-xs font-bold text-zinc-500">{{ selectedNode.value }} sats</div>
          </div>

          <div v-if="selectedNode.address" class="space-y-2">
            <span class="text-[10px] font-black uppercase text-zinc-400">Address</span>
            <div class="p-3 bg-zinc-100 border-2 border-black break-all font-mono text-xs font-bold relative group">
              {{ selectedNode.address }}
              <button 
                @click="copyToClipboard(selectedNode.address)"
                class="absolute right-2 top-2 p-1 bg-white border border-black hidden group-hover:block"
              >
                <Check v-if="copied" class="w-3 h-3 text-green-600" />
                <Copy v-else class="w-3 h-3" />
              </button>
            </div>
            <a 
              :href="`https://mempool.space/address/${selectedNode.address}`" 
              target="_blank"
              class="flex items-center gap-1 text-[10px] font-black uppercase text-orange-600 hover:underline"
            >
              View on Mempool.space <ExternalLink class="w-3 h-3" />
            </a>
          </div>

          <!-- Bitcoin CLI Commands -->
          <div class="space-y-2">
            <div class="flex items-center gap-2 text-[10px] font-black uppercase text-zinc-400">
              <Terminal class="w-3 h-3" />
              Bitcoin CLI Command
            </div>
            <div class="p-3 bg-zinc-900 text-green-400 border-2 border-black font-mono text-[10px] relative group">
              {{ getCliCommand }}
              <button 
                @click="copyToClipboard(getCliCommand)"
                class="absolute right-2 top-2 p-1 bg-zinc-800 border border-zinc-700 hidden group-hover:block"
              >
                <Copy class="w-3 h-3 text-zinc-400" />
              </button>
            </div>
          </div>

          <!-- Raw Data Snippet -->
          <div class="space-y-2">
            <span class="text-[10px] font-black uppercase text-zinc-400">Raw Node Data</span>
            <div class="bg-zinc-50 border-2 border-black p-3 overflow-x-auto">
              <pre class="text-[10px] font-mono leading-tight">{{ JSON.stringify(selectedNode.fullData, null, 2) }}</pre>
            </div>
          </div>
        </div>
      </div>
    </Transition>

    <div class="absolute bottom-4 left-4 z-10 text-[10px] font-bold text-zinc-400 pointer-events-none">
      DRAG TO REARRANGE • SCROLL TO ZOOM • CLICK NODE FOR CLI COMMANDS
    </div>

    <svg ref="svgRef" class="cursor-grab active:cursor-grabbing w-full h-full"></svg>
  </div>
</template>

<style scoped>
svg {
  background-image: 
    radial-gradient(#e5e7eb 2px, transparent 2px),
    linear-gradient(to right, #f4f4f5 1px, transparent 1px),
    linear-gradient(to bottom, #f4f4f5 1px, transparent 1px);
  background-size: 40px 40px, 40px 40px, 40px 40px;
  background-position: center center;
}

.neo-shadow-lg {
  box-shadow: 12px 12px 0px 0px rgba(0,0,0,1);
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}

circle {
  transition: transform 0.2s ease, filter 0.2s ease;
}

g:hover circle:first-child {
  filter: brightness(1.1);
  transform: scale(1.05);
}
</style>
