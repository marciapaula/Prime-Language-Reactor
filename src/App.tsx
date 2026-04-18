import { useState } from 'react';
import { BookOpen, Code2, PlaySquare, Settings, TerminalSquare, AlertCircle } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('passo1');

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      {/* Header */}
      <header className="bg-blue-900 text-white p-6 shadow-md shadow-blue-900/20 z-10">
        <div className="max-w-6xl mx-auto flex items-center gap-3">
          <PlaySquare className="w-8 h-8 text-blue-300" />
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Prime Subtitles Extension</h1>
            <p className="text-blue-200 text-sm opacity-90">Tutorial & Boilerplate: Clone do Language Reactor para Prime Video</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Sidebar */}
        <aside className="md:col-span-1 space-y-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-4 ml-2">Roteiro do Projeto</h2>
          
          <nav className="space-y-1">
            <button 
              onClick={() => setActiveTab('boasvindas')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${activeTab === 'boasvindas' ? 'bg-blue-100 text-blue-800 shadow-sm' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <BookOpen className="w-5 h-5" />
              Visão Geral
            </button>
            <button 
              onClick={() => setActiveTab('passo1')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${activeTab === 'passo1' ? 'bg-blue-100 text-blue-800 shadow-sm' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <Settings className="w-5 h-5" />
              Passo 1: Manifest V3
            </button>
            <button 
              onClick={() => setActiveTab('passo2')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${activeTab === 'passo2' ? 'bg-blue-100 text-blue-800 shadow-sm' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <Code2 className="w-5 h-5" />
              Passo 2: Injeção de UI
            </button>
            <button 
              onClick={() => setActiveTab('passo3')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${activeTab === 'passo3' ? 'bg-blue-100 text-blue-800 shadow-sm' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <TerminalSquare className="w-5 h-5" />
              Passo 3: Lógica & API
            </button>
            <button 
              onClick={() => setActiveTab('passo4')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${activeTab === 'passo4' ? 'bg-blue-100 text-blue-800 shadow-sm' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <PlaySquare className="w-5 h-5" />
              Passo 4: Sincronização
            </button>
          </nav>
        </aside>

        {/* Content Area */}
        <section className="md:col-span-3 bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          {activeTab === 'boasvindas' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
              <h2 className="text-3xl font-bold text-gray-800 tracking-tight">Bem-vindo(a) ao Projeto!</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                Olá! Serei seu mentor neste projeto universitário. Vamos construir juntos uma extensão para o Google Chrome (Manifest V3) focada no aprendizado de idiomas no <strong>Amazon Prime Video</strong>.
              </p>
              
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-5 rounded-r-lg flex gap-4">
                <AlertCircle className="w-6 h-6 text-yellow-600 shrink-0 mt-0.5" />
                <div className="text-yellow-800">
                  <h3 className="font-semibold mb-1">Estratégia Prime Video</h3>
                  <p className="text-sm">O player da Amazon é complexo e renderiza legendas de maneiras variadas (WebVTT via fetch ou imagens sobrepostas). Nosso primeiro grande desafio será analisar requisições de rede para interceptar as legendas. Mas começaremos pela base!</p>
                </div>
              </div>
              
              <p className="text-gray-600 leading-relaxed">
                Como você solicitou, vamos seguir passo a passo para garantir um aprendizado sólido e um código modular. Navegue até o <strong>Passo 1</strong> no menu lateral para começarmos. Sempre que terminar um passo, me avise no chat para prosseguirmos.
              </p>
            </div>
          )}

          {activeTab === 'passo1' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
              <div className="border-b border-gray-100 pb-4">
                <h2 className="text-3xl font-bold text-gray-800 tracking-tight mb-2">Passo 1: Estrutura Básica e Manifest V3</h2>
                <p className="text-gray-500">Vamos criar o "coração" da nossa extensão.</p>
              </div>
              
              <p className="text-gray-600 leading-relaxed">
                Toda extensão do Chrome começa pelo <code>manifest.json</code>. Este arquivo dita as permissões, scripts e configurações da nossa ferramenta.
                Para o Prime Video, precisamos de permissões de injeção de script (<code>scripting</code> e <code>activeTab</code>) e acesso à URL da Amazon.
              </p>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800">1. Crie um arquivo <code>manifest.json</code>:</h3>
                <div className="bg-gray-900 rounded-xl overflow-hidden shadow-inner">
                  <div className="flex bg-gray-800 px-4 py-2 text-xs font-mono text-gray-400 border-b border-gray-700">
                    manifest.json
                  </div>
                  <pre className="p-4 text-sm font-mono text-gray-300 overflow-x-auto">
{`{
  "manifest_version": 3,
  "name": "Prime Language Guide",
  "version": "1.0.0",
  "description": "Aprenda idiomas com legendas duplas no Amazon Prime Video.",
  "permissions": [
    "storage",
    "scripting",
    "webRequest"
  ],
  "host_permissions": [
    "*://*.primevideo.com/*",
    "*://*.amazon.com/*",
    "*://*.amazon.com.br/*"
  ],
  "content_scripts": [
    {
      "matches": ["*://*.primevideo.com/*", "*://*.amazon.com/*", "*://*.amazon.com.br/*"],
      "js": ["content/content.js"],
      "css": ["content/styles.css"],
      "run_at": "document_end"
    }
  ],
  "background": {
    "service_worker": "background/background.js"
  },
  "action": {
    "default_popup": "popup/popup.html"
  }
}`}
                  </pre>
                </div>
              </div>

              <div className="space-y-4 mt-8">
                <h3 className="text-lg font-semibold text-gray-800">2. Estrutura de Pastas Sugerida:</h3>
                <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 font-mono text-sm text-gray-700 leading-relaxed">
                  <ul>
                    <li>📁 prime-language-extension/</li>
                    <li className="ml-4">📄 manifest.json</li>
                    <li className="ml-4">📁 background/
                      <ul><li className="ml-8 text-blue-600">📄 background.js <i>(Lida com webRequests e APIs)</i></li></ul>
                    </li>
                    <li className="ml-4">📁 content/
                      <ul>
                        <li className="ml-8 text-blue-600">📄 content.js <i>(Injeta a UI no DOM do Prime Video)</i></li>
                        <li className="ml-8 text-blue-600">📄 styles.css <i>(CSS para os popups e sidebar)</i></li>
                      </ul>
                    </li>
                    <li className="ml-4">📁 popup/
                      <ul><li className="ml-8 text-blue-600">📄 popup.html / popup.js <i>(Menu da extensão)</i></li></ul>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-100 p-5 rounded-xl mt-6">
                <h4 className="font-semibold text-blue-800 mb-2">Por que essa estrutura?</h4>
                <p className="text-sm text-blue-900 leading-relaxed mb-3">
                  <strong>Content Script:</strong> Vai manipular o DOM do Prime Video. É aqui que vamos construir nossa barra lateral e capturar eventos de teclado.
                </p>
                <p className="text-sm text-blue-900 leading-relaxed">
                  <strong>Background Service Worker:</strong> Vamos usá-lo para interceptar os arquivos WebVTT (legendas) que o Prime Video baixa via requisições de rede, contornando a dificuldade de extraí-las diretamente no canvas do `<video>`.
                </p>
              </div>

            </div>
          )}
          {activeTab === 'passo2' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
              <div className="border-b border-gray-100 pb-4">
                <h2 className="text-3xl font-bold text-gray-800 tracking-tight mb-2">Passo 2: Injeção de UI Não-Destrutiva</h2>
                <p className="text-gray-500">Como inserir nossa Sidebar e Legendas sem quebrar a Amazon.</p>
              </div>

              <p className="text-gray-600 leading-relaxed">
                A Amazon (e o Prime Video) tem uma estrutura de DOM altamente dinâmica e estilos CSS globais pesados.
                A regra de ouro para Extensões no Chrome em sites complexos é: <strong>Isole seu código</strong>.
              </p>

              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-5 rounded-r-lg mb-6 flex gap-4">
                <AlertCircle className="w-6 h-6 text-yellow-600 shrink-0 mt-0.5" />
                <div className="text-yellow-800">
                  <h3 className="font-semibold mb-1">O Desafio do CSS Leaking</h3>
                  <p className="text-sm">
                    Se adicionarmos uma `<div class="sidebar">` no body e estilizarmos com `.sidebar { background: white; }`,
                    corremos o risco de o CSS da Amazon afetar nossa sidebar, ou o nosso CSS vazar e quebrar os botões deles.
                    Para um MVP rápido, usaremos namespaces estritos (ex: `.pr-lr-sidebar`), mas idealmente, o recomendado é criar
                    um <strong>Shadow DOM</strong> encapsulado. Por ora, vamos injetar um Container Global com um z-index muito alto.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800">1. O Arquivo <code>content/content.js</code>:</h3>
                <p className="text-gray-600 text-sm">Este script rodará no contexto do Prime Video. Ele espera a página carregar e cria os nossos containeres básicos.</p>
                <div className="bg-gray-900 rounded-xl overflow-hidden shadow-inner">
                  <div className="flex bg-gray-800 px-4 py-2 text-xs font-mono text-gray-400 border-b border-gray-700">
                    content/content.js
                  </div>
                  <pre className="p-4 text-sm font-mono text-gray-300 overflow-x-auto">
{`console.log("🎬 Prime Language Ext: Content Script Carregado!");

// Função para iniciar a UI
function initExtensionUI() {
  // Evita injeções múltiplas
  if (document.getElementById('pr-lr-root-container')) return;

  // Cria o container principal da extensão
  const rootContainer = document.createElement('div');
  rootContainer.id = 'pr-lr-root-container';
  
  // Cria a Sidebar de Transcrições
  const sidebar = document.createElement('div');
  sidebar.id = 'pr-lr-sidebar';
  sidebar.innerHTML = \`
    <div class="pr-lr-header">
      <h3>Transcrições</h3>
      <button id="pr-lr-close-btn">&times;</button>
    </div>
    <div class="pr-lr-transcript-list" id="pr-lr-transcript-list">
      <!-- As falas aparecerão aqui -->
      <div class="pr-lr-mock-item">Esperando legendas...</div>
    </div>
  \`;

  // Cria a sobreposição (Overlay) da Legenda Dupla no vídeo
  const subtitleOverlay = document.createElement('div');
  subtitleOverlay.id = 'pr-lr-subtitle-overlay';
  subtitleOverlay.innerHTML = \`<div class="pr-lr-sub-text">O player será monitorado...</div>\`;

  // Adiciona tudo ao Document Body
  rootContainer.appendChild(sidebar);
  rootContainer.appendChild(subtitleOverlay);
  document.body.appendChild(rootContainer);

  // Exemplo de interatividade básica
  document.getElementById('pr-lr-close-btn').addEventListener('click', () => {
    sidebar.style.display = 'none';
  });
}

// Vamos tentar agendar a injeção para quando a página estiver "quieta"
// O Prime Video usa SPAs pesadas (Single Page Applications)
window.addEventListener('load', () => {
  setTimeout(initExtensionUI, 3000); // delay ingénuo para carregar o player
});`}
                  </pre>
                </div>
              </div>

              <div className="space-y-4 mt-8">
                <h3 className="text-lg font-semibold text-gray-800">2. O Arquivo <code>content/styles.css</code>:</h3>
                <p className="text-gray-600 text-sm">Garantimos que nossos IDs sejam bem específicos e usem um z-index gigantesco (o player da Amazon tem z-indexes altos também).</p>
                <div className="bg-gray-900 rounded-xl overflow-hidden shadow-inner">
                  <div className="flex bg-gray-800 px-4 py-2 text-xs font-mono text-gray-400 border-b border-gray-700">
                    content/styles.css
                  </div>
                  <pre className="p-4 text-sm font-mono text-gray-300 overflow-x-auto">
{`/* Prefixos "pr-lr-" evitam conflitos de nomeação */
#pr-lr-root-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none; /* Deixa os cliques passarem pro player de vídeo base */
  z-index: 999999;
}

/* Sidebar à direita */
#pr-lr-sidebar {
  position: fixed;
  top: 0;
  right: 0;
  width: 350px;
  height: 100vh;
  background: #1a1a1b; /* Dark Mode como o Prime Video */
  color: white;
  border-left: 1px solid #333;
  pointer-events: auto; /* Reativa cliques SÓ na sidebar */
  display: flex;
  flex-direction: column;
  font-family: sans-serif;
}

.pr-lr-header {
  padding: 16px;
  background: #2a2a2b;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* O Overlay da legenda deve sobrepor o vídeo na parte inferior central */
#pr-lr-subtitle-overlay {
  position: fixed;
  bottom: 80px; 
  left: 50%;
  transform: translateX(-50%);
  text-align: center;
  pointer-events: auto; /* Para habilitar o clique na palavra pro popup */
}

.pr-lr-sub-text {
  background: rgba(0,0,0,0.8);
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 24px;
  color: #fff;
  text-shadow: 1px 1px 2px #000;
  display: inline-block;
}`}
                  </pre>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'passo3' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
              <div className="border-b border-gray-100 pb-4">
                <h2 className="text-3xl font-bold text-gray-800 tracking-tight mb-2">Passo 3: Interceptação e Lógica</h2>
                <p className="text-gray-500">O Segredo: Capturando legendas direto da rede (Monkey Patching).</p>
              </div>

              <p className="text-gray-600 leading-relaxed">
                Ler as legendas diretamente da tela do Prime Video é terrível, pois eles costumam renderizá-las em um <code>&lt;canvas&gt;</code> para evitar cópias. A forma mais inteligente que o <em>Language Reactor</em> usa é <strong>capturar o arquivo de legenda no momento em que ele é baixado</strong>.
              </p>

              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-5 rounded-r-lg mb-6 flex gap-4">
                <AlertCircle className="w-6 h-6 text-yellow-600 shrink-0 mt-0.5" />
                <div className="text-yellow-800">
                  <h3 className="font-semibold mb-1">Limitação do Manifest V3</h3>
                  <p className="text-sm pb-2">
                    No Manifest V2 podíamos ler corpos de requisição pela API de background. No V3, isso foi bloqueado por segurança. A solução avançada é injetar um script no contexto principal da página (<code>MAIN</code>) para sobrescrever (Monkey Patch) o <code>XMLHttpRequest</code> ou <code>fetch</code> e "roubar" o texto da legenda antes de chegar ao player.
                  </p>
                  <p className="text-sm font-semibold">
                    ⚠️ Atenção: Para isso funcionar, atualize seu manifest.json adicionando:
                  </p>
                  <pre className="mt-2 p-2 bg-yellow-100 rounded text-xs">
{`"web_accessible_resources": [{
  "resources": ["content/interceptor.js"],
  "matches": ["*://*.primevideo.com/*"]
}]`}
                  </pre>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800">1. O Interceptador (<code>content/interceptor.js</code>):</h3>
                <p className="text-gray-600 text-sm">Este arquivo deve ser injetado na página. Ele copia o conteúdo do XHR de legendas (.vtt ou .dfxp).</p>
                <div className="bg-gray-900 rounded-xl overflow-hidden shadow-inner">
                  <div className="flex bg-gray-800 px-4 py-2 text-xs font-mono text-gray-400 border-b border-gray-700">
                    content/interceptor.js
                  </div>
                  <pre className="p-4 text-sm font-mono text-gray-300 overflow-x-auto">
{`// Salva a referência original do XMLHttpRequest
const OriginalXHR = window.XMLHttpRequest;

// Sobrescreve o XHR
window.XMLHttpRequest = function() {
  const xhr = new OriginalXHR();
  const originalOpen = xhr.open;
  
  xhr.open = function(method, url) {
    this._url = url;
    return originalOpen.apply(this, arguments);
  };
  
  xhr.addEventListener('load', function() {
    // Prime Video usa frequentemente arquivos TTML (.dfxp) ou WebVTT (.vtt)
    if (this._url && (this._url.includes('.vtt') || this._url.includes('.dfxp'))) {
      console.log('🎬 [Interceptor] Legenda capturada!', this._url);
      
      // Envia a legenda para o nosso content script isolado
      window.postMessage({
        type: 'PRIME_SUBTITLE_INTERCEPTED',
        payload: this.responseText
      }, '*');
    }
  });
  
  return xhr;
};`}
                  </pre>
                </div>
              </div>

              <div className="space-y-4 mt-8">
                <h3 className="text-lg font-semibold text-gray-800">2. Interligando (Atualize o <code>content/content.js</code>):</h3>
                <div className="bg-gray-900 rounded-xl overflow-hidden shadow-inner">
                  <div className="flex bg-gray-800 px-4 py-2 text-xs font-mono text-gray-400 border-b border-gray-700">
                    content/content.js
                  </div>
                  <pre className="p-4 text-sm font-mono text-gray-300 overflow-x-auto">
{`// No FIM do arquivo content.js que criamos no Passo 2, adicione:

// 1. Injetar o Interceptador no contexto MAIN da página
const script = document.createElement('script');
script.src = chrome.runtime.getURL('content/interceptor.js');
script.onload = function() { this.remove(); };
(document.head || document.documentElement).appendChild(script);

// 2. Escutar mensagens vindas do interceptador
window.addEventListener('message', function(event) {
  if (event.source !== window) return;

  if (event.data.type === 'PRIME_SUBTITLE_INTERCEPTED') {
    const rawSubtitleData = event.data.payload;
    console.log("🎬 Recebemos a legenda do Prime Video!");
    
    // Teste visual para provar que interceptamos!
    const list = document.getElementById('pr-lr-transcript-list');
    if (list) {
      list.innerHTML = \`<div style="padding:10px; color:#4ade80;">
        ✅ Sistema Interceptou o Arquivo!<br/>
        Tamanho: \${rawSubtitleData.length} bytes
      </div>\`;
    }
    
    // Próxima etapa: Criar um parser e sincronizar com o video.currentTime!
  }
});`}
                  </pre>
                </div>
              </div>

            </div>
          )}

          {activeTab === 'passo4' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
              <div className="border-b border-gray-100 pb-4">
                <h2 className="text-3xl font-bold text-gray-800 tracking-tight mb-2">Passo 4: Sincronização e Dicionário Interativo</h2>
                <p className="text-gray-500">Unindo a legenda interceptada ao tempo do filme e criando palavras clicáveis.</p>
              </div>

              <p className="text-gray-600 leading-relaxed">
                Agora que temos o arquivo bruto da legenda, precisamos conectá-lo ao ciclo de vida do Player de Vídeo e aplicar a principal funcionalidade educacional do Language Reactor: <strong>tornar cada palavra da legenda interativa</strong>.
              </p>

              <div className="bg-blue-50 border-l-4 border-blue-400 p-5 rounded-r-lg mb-6">
                <h3 className="font-semibold text-blue-900 mb-2">Engenharia do Dicionário (Tokenization)</h3>
                <p className="text-sm text-blue-800">
                  Não podemos colocar a frase inteira de uma vez. Para o dicionário aparecer ao passar o mouse, separamos a frase em `<span class="pr-lr-word">Palavra</span>`. 
                  Ao clicar/passar o mouse, nós pausamos o vídeo (<code>video.pause()</code>) e fazemos uma requisição para a nossa API de Tradução.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800">1. Parse e Sincronização no <code>content.js</code>:</h3>
                <p className="text-gray-600 text-sm">O código abaixo escuta o evento <code>timeupdate</code> do vídeo e atualiza o overlay.</p>
                <div className="bg-gray-900 rounded-xl overflow-hidden shadow-inner">
                  <div className="flex bg-gray-800 px-4 py-2 text-xs font-mono text-gray-400 border-b border-gray-700">
                    content/content.js (Pedaços da Lógica)
                  </div>
                  <pre className="p-4 text-sm font-mono text-gray-300 overflow-x-auto">
{`// Array que guardará a legenda processada
let parsedSubtitles = []; 

// Função fictícia para transformar VTT bruto em Array de Objetos. 
// Em produção, você pode usar uma lib como 'vtt.js' ou regex.
function mockParseVTT(rawText) {
  // Retorna formato: [{ start: 10.5, end: 15.0, text: "Hello world" }]
  console.log("Parsing legenda..."); 
}

// 1. Procurar o Player de Vídeo Principal da Amazon
function hookVideoPlayer() {
  const videoElements = document.querySelectorAll('video');
  // O Prime Video costuma ter o filme principal no vídeo de maior resolução ou o único visível
  const mainVideo = Array.from(videoElements).find(v => v.offsetWidth > 200);

  if (!mainVideo) {
    setTimeout(hookVideoPlayer, 2000); // Tenta de novo se não renderizou
    return;
  }

  console.log("🎬 Player da Amazon Encontrado!");

  // 2. Escutar o relógio do vídeo
  mainVideo.addEventListener('timeupdate', () => {
    const currentTime = mainVideo.currentTime;
    
    // Procura qual legenda deveria estar na tela agora
    const currentSub = parsedSubtitles.find(s => currentTime >= s.start && currentTime <= s.end);
    
    if (currentSub) {
      renderInteractiveSubtitle(currentSub.text, mainVideo);
    } else {
      document.getElementById('pr-lr-subtitle-overlay').innerHTML = ''; // Limpa tela
    }
  });
}

// 3. Renderiza a tela dividindo em palavras clicáveis
function renderInteractiveSubtitle(text, videoObj) {
  const overlay = document.getElementById('pr-lr-subtitle-overlay');
  
  // "Tokeniza" o texto iterando palavra por palavra
  const words = text.split(' ').map(w => 
    \`<span class="pr-lr-word" style="cursor: pointer; margin: 0 4px;" data-word="\${w}">\${w}</span>\`
  ).join('');

  overlay.innerHTML = \`<div class="pr-lr-sub-text">\${words}</div>\`;

  // 4. Adiciona event listeners nas palavras
  const spans = overlay.querySelectorAll('.pr-lr-word');
  spans.forEach(span => {
    span.addEventListener('click', (e) => {
      // Regra de ouro educacional: Auto-Pause ao clicar numa palavra
      videoObj.pause(); 
      
      const word = e.target.getAttribute('data-word');
      showTranslationPopup(word, e.clientX, e.clientY);
    });
  });
}

// 5. Mockup da API de Tradução
function showTranslationPopup(word, x, y) {
  // Aqui você faria um fetch() para o Google Translate API ou uma API Free como MyMemory.
  alert(\`Tradução de: "\${word}"\\n(Neste ponto abriria um tooltip bonito na coordenada \${x},\${y})\`);
}`}
                  </pre>
                </div>
              </div>

              <div className="bg-yellow-50 border flex gap-4 p-5 rounded-xl border-yellow-200 mt-6">
                <Code2 className="w-6 h-6 text-yellow-600 shrink-0" />
                <div>
                  <h4 className="font-semibold text-yellow-800 mb-1">Como integrar isso à nossa extensão?</h4>
                  <p className="text-sm text-yellow-900 leading-relaxed">
                    Você vai adicionar a função <code>hookVideoPlayer()</code> no seu `content.js` original do Passo 2. E quando o interceptador do Passo 3 avisar <code>PRIME_SUBTITLE_INTERCEPTED</code>, é o momento que você deve chamar <code>mockParseVTT()</code> e preencher a lista <code>parsedSubtitles</code>.
                  </p>
                </div>
              </div>

            </div>
          )}
        </section>
      </main>
    </div>
  );
}

