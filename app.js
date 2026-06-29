// Application Initial States Data Models
let arrayState = [15, 42, 73, 29, 61];
let stackState = [40, 30, 20, 10];
let queueState = [10, 20, 30, 40];
let linkedListState = [5, 10, 15];

const treeState = {
  val: 50,
  left: { val: 30, left: { val: 20 }, right: { val: 40 } },
  right: { val: 70, left: { val: 60 }, right: { val: 80 } }
};

const graphVertices = ['A', 'B', 'C', 'D'];

const categories = {
  linear: [
    { id: 'array', label: 'Array' },
    { id: 'stack', label: 'Stack' },
    { id: 'queue', label: 'Queue' },
    { id: 'linkedlist', label: 'Linked List' }
  ],
  nonlinear: [
    { id: 'trees', label: 'Trees' },
    { id: 'graphs', label: 'Graphs' }
  ]
};

// ==========================================
// CATEGORY AND WORKSPACE CONTROLLERS
// ==========================================
function selectCategory(categoryType) {
  document.getElementById('category-screen').style.display = 'none';
  
  const label = document.getElementById('active-category-label');
  label.innerText = `${categoryType} Workspace`;

  const navContainer = document.getElementById('sidebar-nav');
  navContainer.innerHTML = '';
  
  categories[categoryType].forEach(opt => {
    navContainer.innerHTML += `
      <button onclick="switchTab('${opt.id}')" data-tab="${opt.id}" class="tab-btn w-full text-left px-4 py-2 rounded text-sm transition-all text-gray-400 hover:bg-gray-800 hover:text-white block">
        ${opt.label}
      </button>`;
  });

  switchTab(categories[categoryType][0].id);
}

function backToMenu() {
  document.getElementById('category-screen').style.display = 'flex';
  document.querySelectorAll('.dsa-section').forEach(sec => sec.classList.add('hidden'));
}

function switchTab(tabId) {
  document.querySelectorAll('.dsa-section').forEach(sec => sec.classList.add('hidden'));
  document.getElementById(`${tabId}-section`).classList.remove('hidden');

  document.querySelectorAll('.tab-btn').forEach(btn => {
    if (btn.getAttribute('data-tab') === tabId) {
      btn.className = "tab-btn w-full text-left px-4 py-2 rounded text-sm transition-all bg-indigo-600 text-white shadow block";
    } else {
      btn.className = "tab-btn w-full text-left px-4 py-2 rounded text-sm transition-all text-gray-400 hover:bg-gray-800 hover:text-white block";
    }
  });
}

// ==========================================
// ARRAY WORKSPACE CONTROLS
// ==========================================
function renderArray(searchIdx = null) {
  const container = document.getElementById('array-container');
  container.innerHTML = '';
  arrayState.forEach((item, i) => {
    const isHighlighted = searchIdx === i;
    container.innerHTML += `
      <div class="flex flex-col items-center">
        <span class="text-xs text-gray-500 mb-1">[${i}]</span>
        <div class="w-14 h-14 flex items-center justify-center font-bold rounded-lg border-2 ${isHighlighted ? 'bg-yellow-500 text-gray-900 border-yellow-300' : 'bg-gray-800 border-indigo-500'}">
          ${item}
        </div>
        <button onclick="arrayDelete(${i})" class="text-xs text-red-400 mt-1 hover:underline">Delete</button>
      </div>`;
  });
}

function arrayPush() {
  const input = document.getElementById('array-input');
  if (!input.value) return;
  arrayState.push(parseInt(input.value));
  input.value = '';
  renderArray();
}

function arrayDelete(index) {
  arrayState.splice(index, 1);
  renderArray();
}

function arraySearch() {
  const input = document.getElementById('array-input');
  if (!input.value) return;
  const idx = arrayState.indexOf(parseInt(input.value));
  if (idx !== -1) {
    renderArray(idx);
    setTimeout(() => renderArray(), 2000);
  } else {
    alert("Element not found.");
  }
}

// ==========================================
// STACK WORKSPACE CONTROLS (LIFO)
// ==========================================
function renderStack() {
  const container = document.getElementById('stack-container');
  if (stackState.length === 0) {
    container.innerHTML = '<p class="text-gray-600 text-center text-sm py-10">Empty Stack</p>';
    return;
  }
  container.innerHTML = '';
  stackState.forEach((item, i) => {
    const isTop = i === 0;
    container.innerHTML += `
      <div class="p-2 text-center rounded font-bold text-sm ${isTop ? 'bg-indigo-600 text-white border border-indigo-300' : 'bg-gray-800 text-gray-400'}">
        ${item} ${isTop ? '<span class="text-xs block text-indigo-200">(TOP)</span>' : ''}
      </div>`;
  });
}

function stackPush() {
  const input = document.getElementById('stack-input');
  if (!input.value) return;
  stackState.unshift(parseInt(input.value));
  input.value = '';
  renderStack();
}

function stackPop() {
  if (stackState.length === 0) return alert("Stack Underflow!");
  stackState.shift();
  renderStack();
}

// ==========================================
// QUEUE WORKSPACE CONTROLS (FIFO)
// ==========================================
function renderQueue() {
  const container = document.getElementById('queue-container');
  if (queueState.length === 0) {
    container.innerHTML = '<p class="text-gray-600 mx-auto">Empty Queue</p>';
    return;
  }
  container.innerHTML = '';
  queueState.forEach((item, i) => {
    const isHead = i === 0;
    const isTail = i === queueState.length - 1;
    let bgStyle = "bg-gray-800 border-gray-700";
    let label = "MID";
    if (isHead) { bgStyle = "bg-indigo-600 border-indigo-300"; label = "HEAD"; }
    else if (isTail) { bgStyle = "bg-teal-600 border-teal-400"; label = "TAIL"; }

    container.innerHTML += `
      <div class="flex items-center">
        <div class="w-16 h-14 flex flex-col items-center justify-center font-bold rounded-md border ${bgStyle}">
          <span>${item}</span>
          <span class="text-xs font-normal opacity-70">${label}</span>
        </div>
        ${i < queueState.length - 1 ? '<span class="text-gray-600 font-bold px-1">←</span>' : ''}
      </div>`;
  });
}

function queueEnqueue() {
  const input = document.getElementById('queue-input');
  if (!input.value) return;
  queueState.push(parseInt(input.value));
  input.value = '';
  renderQueue();
}

function queueDequeue() {
  if (queueState.length === 0) return alert("Queue Underflow!");
  queueState.shift();
  renderQueue();
}

// ==========================================
// LINKED LIST WORKSPACE CONTROLS
// ==========================================
function renderLinkedList() {
  const container = document.getElementById('linkedlist-container');
  container.innerHTML = '<div class="bg-yellow-600 px-2 py-1 rounded font-bold text-xs mr-2 flex items-center">HEAD</div>';
  linkedListState.forEach((item) => {
    container.innerHTML += `
      <div class="flex items-center">
        <div class="flex border border-indigo-500 rounded bg-gray-800 overflow-hidden shadow-md">
          <div class="px-3 py-2 bg-gray-700 font-bold border-r border-indigo-500">${item}</div>
          <div class="px-2 py-2 text-xs text-indigo-300 bg-gray-800 font-mono flex items-center">next</div>
        </div>
        <span class="text-indigo-400 font-bold px-2">➔</span>
      </div>`;
  });
  container.innerHTML += '<div class="bg-gray-800 border border-gray-700 px-3 py-2 text-xs rounded font-mono text-gray-500 flex items-center">NULL</div>';
}

function listInsertHead() {
  const input = document.getElementById('linkedlist-input');
  if (!input.value) return;
  linkedListState.unshift(parseInt(input.value));
  input.value = '';
  renderLinkedList();
}

function listInsertTail() {
  const input = document.getElementById('linkedlist-input');
  if (!input.value) return;
  linkedListState.push(parseInt(input.value));
  input.value = '';
  renderLinkedList();
}

function listRemoveHead() {
  if (linkedListState.length === 0) return;
  linkedListState.shift();
  renderLinkedList();
}

// ==========================================
// TREE WORKSPACE CONTROLS (Recursive Tree Map)
// ==========================================
function buildTreeHTML(node) {
  if (!node) return '';
  return `
    <div class="flex flex-col items-center mx-2 mt-2">
      <div class="w-10 h-10 rounded-full bg-indigo-600 border border-indigo-300 flex items-center justify-center font-bold text-sm shadow-md">
        ${node.val}
      </div>
      <div class="flex justify-center mt-4 border-t border-gray-700 pt-2 relative">
        ${node.left ? `<div class="text-center"><span class="text-xs text-gray-600 block -mt-3">/</span>${buildTreeHTML(node.left)}</div>` : ''}
        ${node.right ? `<div class="text-center"><span class="text-xs text-gray-600 block -mt-3">\\</span>${buildTreeHTML(node.right)}</div>` : ''}
      </div>
    </div>`;
}

function renderTree() {
  document.getElementById('tree-container').innerHTML = buildTreeHTML(treeState);
}

// ==========================================
// GRAPH TRAVERSAL WORKSPACE CONTROLS
// ==========================================
function renderGraph(visited = []) {
  const container = document.getElementById('graph-nodes-container');
  container.innerHTML = '';
  graphVertices.forEach(v => {
    const isVisited = visited.includes(v);
    container.innerHTML += `
      <div class="w-12 h-12 rounded-full border-2 flex items-center justify-center font-bold transition-all ${isVisited ? 'bg-green-600 border-green-300' : 'bg-gray-800 border-gray-600'}">
        ${v}
      </div>`;
  });
}

function runGraphTraversal(type) {
  const order = type === 'BFS' ? ['A', 'B', 'C', 'D'] : ['A', 'C', 'D', 'B'];
  const currentVisited = [];
  const logElement = document.getElementById('graph-log');
  
  logElement.innerText = "Running Traversal...";
  renderGraph([]);

  order.forEach((node, index) => {
    setTimeout(() => {
      currentVisited.push(node);
      renderGraph(currentVisited);
      logElement.innerText = `Visited Order Log: ${currentVisited.join(' ➔ ')}`;
    }, (index + 1) * 600);
  });
}

// ==========================================
// APPLICATION INITIAL ENGINE BASELINE RUN
// ==========================================
window.onload = function() {
  renderArray();
  renderStack();
  renderQueue();
  renderLinkedList();
  renderTree();
  renderGraph();
};