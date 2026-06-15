import React, { useState, useEffect, useRef } from 'react';
import { 
  FileText, 
  Printer, 
  Copy, 
  Download, 
  RefreshCw, 
  Volume2, 
  VolumeX, 
  AlertTriangle, 
  CheckSquare, 
  Square, 
  Clock, 
  ShieldAlert, 
  History, 
  HelpCircle, 
  FileSpreadsheet,
  Stamp,
  ChevronRight,
  Terminal,
  Info
} from 'lucide-react';
import { 
  generateBureaucraticReframing, 
  BureaucraticDocument, 
  DEPARTMENTS, 
  DOCUMENT_TYPES 
} from './data/bureaucracyTemplates';

function App() {
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);
  const [document, setDocument] = useState<BureaucraticDocument | null>(null);
  const [history, setHistory] = useState<BureaucraticDocument[]>([]);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [selectedStamp, setSelectedStamp] = useState<string | null>(null);
  const [appliedStamps, setAppliedStamps] = useState<{ text: string; x: number; y: number; rotation: number }[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [customDepartment, setCustomDepartment] = useState<string>('AUTO');
  const [customDocType, setCustomDocType] = useState<string>('AUTO');

  const formRef = useRef<HTMLDivElement>(null);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('bureaucratic_history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to load history", e);
      }
    }

    // Add initial terminal logs
    addTerminalLog("SYSTEM INITIALIZED. VERSION 4.81-BETA.");
    addTerminalLog("CONNECTING TO CENTRAL ARCHIVE...");
    addTerminalLog("STATUS: NOMINAL. READY FOR CITIZEN INPUT.");
  }, []);

  // Auto-scroll terminal logs
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalLogs]);

  const addTerminalLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setTerminalLogs(prev => [...prev, `[${timestamp}] ${message}`]);
  };

  const playSound = (type: 'click' | 'type' | 'stamp' | 'success' | 'hum') => {
    if (!soundEnabled) return;
    
    // Simple Web Audio API synthesizer for retro sounds
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      if (type === 'click') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.05);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.05);
      } else if (type === 'type') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(150 + Math.random() * 100, ctx.currentTime);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.03);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.03);
      } else if (type === 'stamp') {
        // Heavy thud sound
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(80, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(10, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.2);
      } else if (type === 'success') {
        // Double beep
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        osc.frequency.setValueAtTime(800, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
      }
    } catch (e) {
      console.error("Audio playback failed", e);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    if (Math.random() > 0.7) {
      playSound('type');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setIsProcessing(true);
    setProcessingStep(0);
    setAppliedStamps([]);
    playSound('click');

    addTerminalLog(`SUBMISSION DETECTED: "${input.substring(0, 30)}..."`);
    addTerminalLog("INITIATING EMOTIONAL NOISE FILTERING...");

    // Simulate bureaucratic processing steps
    const steps = [
      "Stripping subjective adjectives...",
      "Quantifying emotional distress metrics...",
      "Applying passive voice transformation...",
      "Consulting central compliance database...",
      "Generating sterile administrative output..."
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        addTerminalLog(steps[currentStep]);
        setProcessingStep(currentStep + 1);
        currentStep++;
      } else {
        clearInterval(interval);
        
        // Generate the document
        const doc = generateBureaucraticReframing(input);
        
        // Apply custom overrides if selected
        if (customDepartment !== 'AUTO') {
          doc.departmentName = customDepartment;
        }
        if (customDocType !== 'AUTO') {
          doc.documentType = customDocType;
        }

        setDocument(doc);
        setIsProcessing(false);
        playSound('success');
        addTerminalLog(`PROCESSING COMPLETE. FORM ${doc.formNumber} GENERATED.`);

        // Save to history
        const updatedHistory = [doc, ...history.slice(0, 19)];
        setHistory(updatedHistory);
        localStorage.setItem('bureaucratic_history', JSON.stringify(updatedHistory));
      }
    }, 800);
  };

  const handlePrint = () => {
    playSound('click');
    window.print();
  };

  const handleCopy = () => {
    if (!document) return;
    playSound('click');
    
    const textRepresentation = `
======================================================================
${document.departmentName.toUpperCase()}
OFFICIAL ADMINISTRATIVE DOCUMENT
======================================================================
FORM NO: ${document.formNumber}
REF CODE: ${document.referenceCode}
DATE: ${document.filingDate}
CLASSIFICATION: ${document.classificationLevel}
DOCUMENT TYPE: ${document.documentType}
----------------------------------------------------------------------
[STATUS: ${document.status}]

INCIDENT SUMMARY:
${document.incidentSummary}

OFFICER REMARKS:
${document.officerRemarks}

RECOMMENDED ACTIONS:
${document.recommendedActions.map((action, i) => `${i + 1}. ${action}`).join('\n')}

SIGN-OFF:
${document.signOff.officerName} - ${document.signOff.officerTitle}
Signature Code: ${document.signOff.signatureCode}
======================================================================
    `;

    navigator.clipboard.writeText(textRepresentation.trim());
    addTerminalLog("DOCUMENT COPIED TO CLIPBOARD.");
    alert("Document copied to clipboard as plain text.");
  };

  const handleDownload = () => {
    if (!document) return;
    playSound('click');

    const textRepresentation = `
======================================================================
${document.departmentName.toUpperCase()}
OFFICIAL ADMINISTRATIVE DOCUMENT
======================================================================
FORM NO: ${document.formNumber}
REF CODE: ${document.referenceCode}
DATE: ${document.filingDate}
CLASSIFICATION: ${document.classificationLevel}
DOCUMENT TYPE: ${document.documentType}
----------------------------------------------------------------------
[STATUS: ${document.status}]

INCIDENT SUMMARY:
${document.incidentSummary}

OFFICER REMARKS:
${document.officerRemarks}

RECOMMENDED ACTIONS:
${document.recommendedActions.map((action, i) => `${i + 1}. ${action}`).join('\n')}

SIGN-OFF:
${document.signOff.officerName} - ${document.signOff.officerTitle}
Signature Code: ${document.signOff.signatureCode}
======================================================================
    `;

    const blob = new Blob([textRepresentation], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = window.document.createElement('a');
    a.href = url;
    a.download = `${document.formNumber}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    addTerminalLog("DOCUMENT DOWNLOADED.");
  };

  const handleFormClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!selectedStamp || !formRef.current) return;

    const rect = formRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotation = Math.random() * 20 - 10; // Random rotation between -10 and 10 degrees

    setAppliedStamps(prev => [...prev, { text: selectedStamp, x, y, rotation }]);
    playSound('stamp');
    addTerminalLog(`STAMP APPLIED: [${selectedStamp}]`);
    setSelectedStamp(null); // Reset stamp selection after applying
  };

  const clearHistory = () => {
    if (confirm("Are you sure you want to purge all archived records?")) {
      setHistory([]);
      localStorage.removeItem('bureaucratic_history');
      addTerminalLog("ALL ARCHIVED RECORDS PURGED.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative paper-texture">
      {/* CRT & Fluorescent Light Effects */}
      <div className="flicker-overlay" />
      <div className="scanlines" />
      <div className="crt-vignette" />

      {/* Header / Top Bar */}
      <header className="no-print border-b-2 border-[#2f2f2f] bg-[#efede7] px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4 z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#6b7d6b] text-[#efede7] rounded">
            <ShieldAlert className="w-8 h-8 animate-pulse" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-wider text-[#161616] leading-none">
              Bureaucratic Horror Reframer
            </h1>
            <p className="text-xs mono text-[#6b7d6b] mt-1">
              SYSTEM ID: SECURE-NODE-77B // DEPT OF PERSONAL CONTINUITY
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`p-2 border border-[#2f2f2f] rounded transition-colors flex items-center gap-2 text-xs mono ${
              soundEnabled ? 'bg-[#6b7d6b] text-[#efede7]' : 'bg-[#efede7] text-[#161616] hover:bg-[#d8d8d2]'
            }`}
            title={soundEnabled ? "Mute Audio" : "Enable Audio"}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            <span>{soundEnabled ? "AUDIO ON" : "AUDIO OFF"}</span>
          </button>

          <button
            onClick={() => setShowHelp(!showHelp)}
            className="p-2 border border-[#2f2f2f] bg-[#efede7] hover:bg-[#d8d8d2] rounded transition-colors flex items-center gap-2 text-xs mono"
          >
            <HelpCircle className="w-4 h-4" />
            <span>PROTOCOL</span>
          </button>

          <button
            onClick={() => setShowHistory(!showHistory)}
            className="p-2 border border-[#2f2f2f] bg-[#efede7] hover:bg-[#d8d8d2] rounded transition-colors flex items-center gap-2 text-xs mono"
          >
            <History className="w-4 h-4" />
            <span>ARCHIVE ({history.length})</span>
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 max-w-7xl mx-auto w-full z-10">
        
        {/* Left Column: Submission Terminal & Controls (5 cols) */}
        <div className="no-print lg:col-span-5 flex flex-col gap-6">
          
          {/* Protocol Help Panel */}
          {showHelp && (
            <div className="border-2 border-[#8c3b3b] bg-[#efede7] p-4 rounded shadow-sm relative">
              <div className="absolute top-2 right-2">
                <button 
                  onClick={() => setShowHelp(false)}
                  className="text-xs mono border border-[#8c3b3b] px-1.5 py-0.5 hover:bg-[#8c3b3b] hover:text-[#efede7] transition-colors"
                >
                  X
                </button>
              </div>
              <h3 className="text-[#8c3b3b] font-bold mb-2 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                ADMINISTRATIVE PROTOCOL 99-B
              </h3>
              <p className="text-sm text-[#161616] mb-2">
                This terminal is designed to process raw, unquantified human experiences into standardized, sterile administrative documentation.
              </p>
              <ul className="text-xs list-disc pl-4 space-y-1 text-[#555]">
                <li>Input any emotional event (grief, love, betrayal, triumph).</li>
                <li>The system will strip all subjective emotional noise.</li>
                <li>The output will be formatted as an official government record.</li>
                <li>Use the stamp tool to apply official determinations.</li>
              </ul>
            </div>
          )}

          {/* Submission Form */}
          <div className="border-2 border-[#2f2f2f] bg-[#efede7] p-6 rounded shadow-md flex flex-col gap-4">
            <div className="border-b border-[#2f2f2f] pb-3 flex justify-between items-center">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <Terminal className="w-5 h-5 text-[#6b7d6b]" />
                Submission Terminal
              </h2>
              <span className="text-xs mono bg-[#6b7d6b] text-[#efede7] px-2 py-0.5 rounded">
                STATUS: ACTIVE
              </span>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs mono uppercase tracking-wider text-[#6b7d6b] mb-1.5 font-bold">
                  Incident Description (Raw Human Input)
                </label>
                <textarea
                  value={input}
                  onChange={handleInputChange}
                  placeholder="Describe the emotional event here (e.g., 'My best friend stopped talking to me after ten years' or 'I fell in love with someone who doesn't know I exist')..."
                  className="w-full h-40 p-3 border border-[#2f2f2f] bg-[#efede7] text-[#161616] rounded focus:outline-none focus:ring-1 focus:ring-[#6b7d6b] resize-none placeholder:text-[#888] text-sm leading-relaxed"
                  required
                />
                <div className="flex justify-between mt-1 text-[11px] mono text-[#6b7d6b]">
                  <span>Avoid emotional adjectives where possible.</span>
                  <span>{input.length} characters</span>
                </div>
              </div>

              {/* Advanced Bureaucratic Overrides */}
              <div className="border border-[#2f2f2f] p-3 rounded bg-[#d8d8d2]/50 flex flex-col gap-2">
                <span className="text-xs mono font-bold text-[#161616] flex items-center gap-1">
                  <Info className="w-3 h-3" />
                  PROCESSING OVERRIDES (OPTIONAL)
                </span>
                
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] mono text-[#6b7d6b] uppercase">Target Department</label>
                    <select
                      value={customDepartment}
                      onChange={(e) => setCustomDepartment(e.target.value)}
                      className="w-full p-1 text-xs border border-[#2f2f2f] bg-[#efede7] rounded focus:outline-none"
                    >
                      <option value="AUTO">Auto-Detect</option>
                      {DEPARTMENTS.map(dept => (
                        <option key={dept} value={dept}>{dept}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] mono text-[#6b7d6b] uppercase">Document Format</label>
                    <select
                      value={customDocType}
                      onChange={(e) => setCustomDocType(e.target.value)}
                      className="w-full p-1 text-xs border border-[#2f2f2f] bg-[#efede7] rounded focus:outline-none"
                    >
                      <option value="AUTO">Auto-Detect</option>
                      {DOCUMENT_TYPES.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing || !input.trim()}
                className={`w-full py-3 px-4 border-2 border-[#2f2f2f] rounded font-bold tracking-wider transition-all flex items-center justify-center gap-2 ${
                  isProcessing || !input.trim()
                    ? 'bg-[#d8d8d2] text-[#888] cursor-not-allowed'
                    : 'bg-[#6b7d6b] text-[#efede7] hover:bg-[#556355] active:translate-y-0.5'
                }`}
              >
                {isProcessing ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    <span>PROCESSING SUBMISSION...</span>
                  </>
                ) : (
                  <>
                    <FileText className="w-5 h-5" />
                    <span>SUBMIT FOR PROCESSING</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Live Terminal Logs */}
          <div className="border-2 border-[#2f2f2f] bg-[#161616] text-[#6b7d6b] p-4 rounded shadow-md flex-1 flex flex-col min-h-[200px] max-h-[300px]">
            <div className="border-b border-[#2f2f2f] pb-2 mb-2 flex justify-between items-center">
              <span className="text-xs mono text-[#efede7] font-bold">SYSTEM LOGS</span>
              <span className="w-2 h-2 rounded-full bg-[#6b7d6b] animate-ping" />
            </div>
            <div className="flex-1 overflow-y-auto space-y-1 text-xs mono scrollbar-thin">
              {terminalLogs.map((log, index) => (
                <div key={index} className="leading-relaxed">
                  {log}
                </div>
              ))}
              <div ref={terminalEndRef} />
            </div>
          </div>

        </div>

        {/* Right Column: Document Viewer (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          
          {/* Document Actions Bar */}
          {document && (
            <div className="no-print flex flex-wrap justify-between items-center gap-3 bg-[#efede7] p-3 border-2 border-[#2f2f2f] rounded shadow-sm">
              <div className="flex items-center gap-2">
                <span className="text-xs mono font-bold text-[#6b7d6b]">STAMP TOOL:</span>
                <div className="flex gap-1">
                  {['APPROVED', 'DENIED', 'REDACTED', 'CONFIDENTIAL', 'VOID'].map(stamp => (
                    <button
                      key={stamp}
                      onClick={() => {
                        setSelectedStamp(stamp);
                        playSound('click');
                      }}
                      className={`px-2 py-1 text-[10px] mono border rounded transition-all ${
                        selectedStamp === stamp
                          ? 'bg-[#8c3b3b] text-[#efede7] border-[#8c3b3b] scale-105'
                          : 'bg-[#efede7] text-[#161616] border-[#2f2f2f] hover:bg-[#d8d8d2]'
                      }`}
                    >
                      {stamp}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="p-2 border border-[#2f2f2f] bg-[#efede7] hover:bg-[#d8d8d2] rounded transition-colors"
                  title="Copy Plain Text"
                >
                  <Copy className="w-4 h-4" />
                </button>
                <button
                  onClick={handleDownload}
                  className="p-2 border border-[#2f2f2f] bg-[#efede7] hover:bg-[#d8d8d2] rounded transition-colors"
                  title="Download Text File"
                >
                  <Download className="w-4 h-4" />
                </button>
                <button
                  onClick={handlePrint}
                  className="p-2 border border-[#2f2f2f] bg-[#efede7] hover:bg-[#d8d8d2] rounded transition-colors"
                  title="Print Document"
                >
                  <Printer className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* The Document Paper */}
          <div className="relative flex-1">
            {selectedStamp && (
              <div className="no-print absolute top-2 left-1/2 -translate-x-1/2 bg-[#8c3b3b] text-[#efede7] px-4 py-1.5 rounded-full text-xs mono animate-bounce z-20 shadow-md flex items-center gap-2">
                <Stamp className="w-4 h-4" />
                <span>Click anywhere on the form to apply [{selectedStamp}] stamp</span>
              </div>
            )}

            {isProcessing ? (
              <div className="border-2 border-dashed border-[#2f2f2f] bg-[#efede7]/50 h-[650px] rounded flex flex-col items-center justify-center gap-4 p-8 text-center">
                <RefreshCw className="w-12 h-12 text-[#6b7d6b] animate-spin" />
                <h3 className="text-xl font-bold">PROCESSING SUBMISSION</h3>
                <p className="text-sm max-w-md text-[#555]">
                  Please stand by. The Department is currently stripping emotional indicators and formatting your experience into standardized administrative language.
                </p>
                <div className="w-64 bg-[#d8d8d2] h-2 rounded-full overflow-hidden border border-[#2f2f2f]">
                  <div 
                    className="bg-[#6b7d6b] h-full transition-all duration-500" 
                    style={{ width: `${(processingStep / 5) * 100}%` }}
                  />
                </div>
                <span className="text-xs mono text-[#6b7d6b]">Step {processingStep} of 5</span>
              </div>
            ) : document ? (
              <div 
                ref={formRef}
                onClick={handleFormClick}
                className={`paper-form border-2 border-[#2f2f2f] bg-[#efede7] p-8 rounded shadow-lg relative overflow-hidden transition-all duration-300 ${
                  selectedStamp ? 'cursor-crosshair hover:brightness-95' : ''
                }`}
                style={{ minHeight: '750px' }}
              >
                {/* Subtle background watermark */}
                <div className="absolute inset-0 opacity-[0.02] pointer-events-none flex items-center justify-center select-none">
                  <ShieldAlert className="w-[400px] h-[400px]" />
                </div>

                {/* Applied Stamps Layer */}
                {appliedStamps.map((stamp, index) => (
                  <div
                    key={index}
                    className="absolute pointer-events-none select-none border-4 border-[#8c3b3b] text-[#8c3b3b] font-bold px-4 py-2 text-xl tracking-widest uppercase rounded-md opacity-80 mix-blend-multiply"
                    style={{
                      left: `${stamp.x}px`,
                      top: `${stamp.y}px`,
                      transform: `translate(-50%, -50%) rotate(${stamp.rotation}deg)`,
                      fontFamily: "'IBM Plex Sans Condensed', sans-serif",
                      boxShadow: 'inset 0 0 4px rgba(140, 59, 59, 0.4)'
                    }}
                  >
                    {stamp.text}
                  </div>
                ))}

                {/* Form Header */}
                <div className="border-b-4 border-[#2f2f2f] pb-4 mb-6">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <span className="text-xs mono bg-[#2f2f2f] text-[#efede7] px-2 py-0.5 font-bold">
                        {document.classificationLevel}
                      </span>
                      <h2 className="text-2xl font-bold mt-2 tracking-tight leading-none">
                        {document.departmentName}
                      </h2>
                      <p className="text-xs mono text-[#6b7d6b] mt-1">
                        CENTRAL REGISTRY DIVISION // ADMINISTRATIVE COMPLIANCE
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-xs mono font-bold border border-[#2f2f2f] px-2 py-1 bg-[#d8d8d2]">
                        {document.formNumber}
                      </div>
                      <div className="text-[10px] mono text-[#6b7d6b] mt-1">
                        REF: {document.referenceCode}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Metadata Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-b-2 border-[#2f2f2f] pb-4 mb-6 text-xs mono">
                  <div>
                    <span className="block text-[10px] text-[#6b7d6b] uppercase">Filing Date</span>
                    <span className="font-bold">{document.filingDate}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-[#6b7d6b] uppercase">Document Type</span>
                    <span className="font-bold">{document.documentType}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-[#6b7d6b] uppercase">Subject ID</span>
                    <span className="font-bold">{document.subjectName}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-[#6b7d6b] uppercase">Current Status</span>
                    <span className={`font-bold px-1.5 py-0.5 rounded text-[10px] ${
                      document.status === 'APPROVED' ? 'bg-[#6b7d6b]/20 text-[#6b7d6b]' :
                      document.status === 'DENIED' ? 'bg-[#8c3b3b]/20 text-[#8c3b3b]' :
                      'bg-[#2f2f2f]/10 text-[#2f2f2f]'
                    }`}>
                      {document.status}
                    </span>
                  </div>
                </div>

                {/* Checkboxes Section */}
                <div className="mb-6">
                  <h3 className="text-xs mono font-bold uppercase tracking-wider text-[#6b7d6b] mb-3 border-b border-[#2f2f2f] pb-1">
                    Section I: Preliminary Compliance Checklists
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {document.checkboxes.map((cb, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs">
                        {cb.checked ? (
                          <CheckSquare className="w-4 h-4 text-[#6b7d6b] shrink-0 mt-0.5" />
                        ) : (
                          <Square className="w-4 h-4 text-[#2f2f2f] shrink-0 mt-0.5" />
                        )}
                        <span className={cb.checked ? 'text-[#161616]' : 'text-[#888] line-through'}>
                          {cb.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Incident Summary */}
                <div className="mb-6">
                  <h3 className="text-xs mono font-bold uppercase tracking-wider text-[#6b7d6b] mb-2 border-b border-[#2f2f2f] pb-1">
                    Section II: Incident Telemetry & Translation
                  </h3>
                  <div className="p-4 bg-[#d8d8d2]/30 border border-[#2f2f2f] rounded text-sm leading-relaxed italic">
                    {document.incidentSummary}
                  </div>
                </div>

                {/* Officer Remarks */}
                <div className="mb-6">
                  <h3 className="text-xs mono font-bold uppercase tracking-wider text-[#6b7d6b] mb-2 border-b border-[#2f2f2f] pb-1">
                    Section III: Officer Assessment & Remarks
                  </h3>
                  <p className="text-sm leading-relaxed text-[#161616]">
                    {document.officerRemarks}
                  </p>
                </div>

                {/* Recommended Actions */}
                <div className="mb-6">
                  <h3 className="text-xs mono font-bold uppercase tracking-wider text-[#6b7d6b] mb-2 border-b border-[#2f2f2f] pb-1">
                    Section IV: Mandatory Corrective Actions
                  </h3>
                  <ul className="space-y-2">
                    {document.recommendedActions.map((action, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs">
                        <span className="mono font-bold text-[#6b7d6b]">{i + 1}.0</span>
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Processing Timeline */}
                <div className="mb-8">
                  <h3 className="text-xs mono font-bold uppercase tracking-wider text-[#6b7d6b] mb-3 border-b border-[#2f2f2f] pb-1">
                    Section V: Processing Timeline
                  </h3>
                  <div className="space-y-2">
                    {document.processingTimeline.map((step, i) => (
                      <div key={i} className="flex justify-between items-center text-[11px] mono border-b border-dashed border-[#2f2f2f]/30 pb-1">
                        <div className="flex items-center gap-2">
                          <Clock className="w-3.5 h-3.5 text-[#6b7d6b]" />
                          <span>{step.step}</span>
                        </div>
                        <div className="flex gap-4">
                          <span>{step.date}</span>
                          <span className="font-bold text-[#6b7d6b]">{step.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sign-off Section */}
                <div className="border-t-2 border-[#2f2f2f] pt-4 flex justify-between items-end">
                  <div className="text-xs mono">
                    <span className="block text-[10px] text-[#6b7d6b] uppercase">Authorized Signature</span>
                    <span className="font-bold block mt-1 italic font-serif text-base">
                      {document.signOff.officerName}
                    </span>
                    <span className="text-[10px] text-[#6b7d6b]">{document.signOff.officerTitle}</span>
                  </div>
                  <div className="text-right text-xs mono">
                    <span className="block text-[10px] text-[#6b7d6b] uppercase">Verification Code</span>
                    <span className="font-bold">{document.signOff.signatureCode}</span>
                  </div>
                </div>

                {/* Footer Notice */}
                <div className="mt-8 text-center text-[9px] mono text-[#6b7d6b] border-t border-[#2f2f2f]/20 pt-2">
                  WARNING: Unauthorized emotional expression or deviation from prescribed corrective actions may result in immediate cognitive realignment.
                </div>
              </div>
            ) : (
              <div className="border-2 border-dashed border-[#2f2f2f] bg-[#efede7]/50 h-[650px] rounded flex flex-col items-center justify-center gap-4 p-8 text-center">
                <FileText className="w-16 h-16 text-[#6b7d6b] opacity-40" />
                <h3 className="text-xl font-bold">AWAITING SUBMISSION</h3>
                <p className="text-sm max-w-md text-[#555]">
                  Please enter an emotional experience in the Submission Terminal on the left and click "Submit for Processing" to generate an official administrative document.
                </p>
              </div>
            )}
          </div>

        </div>

      </main>

      {/* Archive Sidebar / Drawer */}
      {showHistory && (
        <div className="no-print fixed inset-y-0 right-0 w-80 bg-[#efede7] border-l-2 border-[#2f2f2f] shadow-2xl z-50 flex flex-col">
          <div className="p-4 border-b-2 border-[#2f2f2f] bg-[#d8d8d2] flex justify-between items-center">
            <h3 className="font-bold flex items-center gap-2">
              <History className="w-5 h-5" />
              ARCHIVED RECORDS
            </h3>
            <button 
              onClick={() => setShowHistory(false)}
              className="text-xs mono border border-[#2f2f2f] px-2 py-1 hover:bg-[#2f2f2f] hover:text-[#efede7] transition-colors"
            >
              CLOSE
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {history.length === 0 ? (
              <p className="text-xs mono text-[#6b7d6b] text-center py-8">
                No records currently archived.
              </p>
            ) : (
              history.map((doc, index) => (
                <div 
                  key={index}
                  onClick={() => {
                    setDocument(doc);
                    setShowHistory(false);
                    playSound('click');
                    addTerminalLog(`LOADED ARCHIVED FORM: ${doc.formNumber}`);
                  }}
                  className="p-3 border border-[#2f2f2f] rounded hover:bg-[#d8d8d2] cursor-pointer transition-colors flex flex-col gap-1"
                >
                  <div className="flex justify-between text-[10px] mono text-[#6b7d6b]">
                    <span>{doc.formNumber}</span>
                    <span>{doc.filingDate}</span>
                  </div>
                  <h4 className="font-bold text-xs truncate">{doc.departmentName}</h4>
                  <p className="text-[11px] text-[#555] line-clamp-2 italic">
                    {doc.incidentSummary}
                  </p>
                </div>
              ))
            )}
          </div>

          {history.length > 0 && (
            <div className="p-4 border-t border-[#2f2f2f] bg-[#d8d8d2]/50">
              <button
                onClick={clearHistory}
                className="w-full py-2 border border-[#8c3b3b] text-[#8c3b3b] hover:bg-[#8c3b3b] hover:text-[#efede7] transition-colors text-xs mono font-bold rounded"
              >
                PURGE ALL ARCHIVES
              </button>
            </div>
          )}
        </div>
      )}

      {/* Footer */}
      <footer className="no-print border-t border-[#2f2f2f]/30 py-4 px-6 text-center text-xs mono text-[#6b7d6b] mt-auto z-10">
        <p>© 1984-2025 Department of Personal Continuity. All rights reserved. All emotional outputs are property of the State.</p>
      </footer>
    </div>
  );
}

export default App;
