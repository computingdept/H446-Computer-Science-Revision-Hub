// Navigation between main sections (single page)
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('.section');

function activateSection(id){
  navItems.forEach(b => b.classList.toggle('active', b.dataset.section === id));
  sections.forEach(s => s.classList.toggle('active', s.id === id));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

navItems.forEach(btn => {
  btn.addEventListener('click', () => activateSection(btn.dataset.section));
});

// Collapsible groups
document.querySelectorAll('.nav-group-btn').forEach(gbtn => {
  gbtn.addEventListener('click', () => {
    const groupId = gbtn.dataset.group;
    const panel = document.getElementById(groupId);
    const expanded = gbtn.getAttribute('aria-expanded') === 'true';
    gbtn.setAttribute('aria-expanded', String(!expanded));
    panel.classList.toggle('collapsed', expanded);
    const chev = gbtn.querySelector('.chev');
    if(chev) chev.textContent = expanded ? '▸' : '▾';
  });
});

// Tabs within a section
document.querySelectorAll('.tabs').forEach(tabBar => {
  const tabs = tabBar.querySelectorAll('.tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const parentSection = tabBar.parentElement;
      parentSection.querySelectorAll('.tabpane').forEach(p => {
        p.classList.toggle('active', p.id === target);
      });
    });
  });
});

// Show/hide toggles
document.querySelectorAll('[data-toggle]').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.toggle;
    const target = document.getElementById(targetId);
    const isHidden = target.classList.contains('hidden');
    target.classList.toggle('hidden', !isHidden);
    btn.textContent = isHidden ? 'Hide answers' : 'Show answers';
  });
});

// Default section
activateSection('intro');

// --- 10 Questions (local quiz) ---
const QUIZ_BANK = {
  "s111": [
    {
      "q": "What does the Program Counter (PC) store?",
      "a": "The address of the next instruction to fetch."
    },
    {
      "q": "Give one role of the Control Unit (CU).",
      "a": "Decodes instructions and sends control signals to coordinate the CPU."
    },
    {
      "q": "Why are registers used inside the CPU?",
      "a": "They are very small and fast, so they hold data/addresses currently being used to speed up processing."
    },
    {
      "q": "What does the MAR store?",
      "a": "The address in memory that is being accessed."
    },
    {
      "q": "What does the MDR store?",
      "a": "The data/instruction being transferred to/from memory."
    },
    {
      "q": "What happens in the Fetch stage?",
      "a": "The next instruction is fetched from memory using the address in the PC."
    },
    {
      "q": "What happens in the Decode stage?",
      "a": "The control unit decodes the instruction and prepares control signals."
    },
    {
      "q": "What happens in the Execute stage?",
      "a": "The instruction is carried out (e.g., ALU operation, memory read/write, branch)."
    },
    {
      "q": "What does the accumulator typically hold?",
      "a": "The results of calculations/ALU operations."
    },
    {
      "q": "Give one reason cache improves performance.",
      "a": "Stores frequently used data/instructions close to the CPU so access is faster than RAM."
    }
  ],
  "s112": [
    {
      "q": "State one difference between RISC and CISC.",
      "a": "RISC uses fewer/simple instructions (often 1 cycle each); CISC uses more complex instructions (may take multiple cycles)."
    },
    {
      "q": "Why are GPUs good for graphics/parallel tasks?",
      "a": "They have many cores designed for parallel processing of similar operations."
    },
    {
      "q": "What does ‘multicore’ mean?",
      "a": "A CPU with multiple processing cores that can run tasks in parallel."
    },
    {
      "q": "What is pipelining (simple definition)?",
      "a": "Overlapping fetch/decode/execute of multiple instructions to increase throughput."
    },
    {
      "q": "One drawback of pipelining?",
      "a": "Branch hazards/flushes can reduce efficiency; pipeline stalls on dependencies."
    },
    {
      "q": "Define throughput.",
      "a": "How many instructions/tasks are completed per unit time."
    },
    {
      "q": "Define latency (in CPU context).",
      "a": "Time taken for one instruction/task to complete."
    },
    {
      "q": "One reason multicore improves performance.",
      "a": "Allows parallel execution of tasks/threads."
    },
    {
      "q": "Why might a program not speed up much on multicore?",
      "a": "If it is single-threaded or has serial bottlenecks."
    },
    {
      "q": "Give one reason caches exist in multiple levels (L1/L2/L3).",
      "a": "To balance speed, size, and cost: small fast L1, larger slower L2/L3."
    }
  ],
  "s113": [
    {
      "q": "What is the difference between an input device and a sensor?",
      "a": "A sensor measures physical quantities automatically; input devices are often user-controlled."
    },
    {
      "q": "State one advantage of SSD over HDD.",
      "a": "Faster access and no moving parts (more reliable/quiet) (any one)."
    },
    {
      "q": "Give one example of an actuator.",
      "a": "Motor, relay, buzzer, LED, speaker (any one)."
    },
    {
      "q": "What is a peripheral device?",
      "a": "External hardware connected to a computer for input/output/storage."
    },
    {
      "q": "Give one example of secondary storage.",
      "a": "HDD, SSD, optical disc, USB flash (any one)."
    },
    {
      "q": "Why are SSDs faster than HDDs?",
      "a": "No moving parts; uses flash memory with faster access times."
    },
    {
      "q": "What is an embedded system?",
      "a": "A computer system built into a larger device to perform a specific function."
    },
    {
      "q": "Give one sensor and what it measures.",
      "a": "E.g., LDR measures light; thermistor measures temperature (any one)."
    },
    {
      "q": "Give one output device.",
      "a": "Monitor, printer, speaker (any one)."
    },
    {
      "q": "Primary vs secondary memory (one difference).",
      "a": "Primary (RAM) is fast/volatile; secondary is slower/non-volatile for long-term storage."
    }
  ],
  "s121": [
    {
      "q": "What is an interrupt?",
      "a": "A signal/event that makes the CPU pause and run an interrupt service routine (ISR)."
    },
    {
      "q": "State one job of an operating system.",
      "a": "Memory management / process scheduling / file management / device management / security / UI (any one)."
    },
    {
      "q": "What is virtual memory?",
      "a": "Using secondary storage as an extension of RAM by swapping pages/segments in and out."
    },
    {
      "q": "What is multitasking?",
      "a": "Running multiple processes apparently at the same time via scheduling/time-slicing."
    },
    {
      "q": "What is round-robin scheduling?",
      "a": "Each process gets a fixed time slice in turn."
    },
    {
      "q": "What is a process?",
      "a": "A program in execution with its current state/resources."
    },
    {
      "q": "What is a thread?",
      "a": "A smaller unit of execution within a process."
    },
    {
      "q": "What is paging (one sentence)?",
      "a": "Virtual memory method that moves fixed-size pages between RAM and disk."
    },
    {
      "q": "What is a page table used for?",
      "a": "Maps virtual page numbers to physical frame numbers."
    },
    {
      "q": "One disadvantage of virtual memory?",
      "a": "Disk access is slow; too much paging causes thrashing."
    }
  ],
  "s122": [
    {
      "q": "What does a linker do?",
      "a": "Combines object code with libraries into an executable and resolves references."
    },
    {
      "q": "State one benefit of compilation.",
      "a": "Produces machine code so programs usually run faster (or: errors caught before running) (any one)."
    },
    {
      "q": "Compiler vs interpreter?",
      "a": "Compiler translates whole program; interpreter translates and runs line-by-line."
    },
    {
      "q": "What does an assembler translate?",
      "a": "Assembly language into machine code."
    },
    {
      "q": "What is object code?",
      "a": "Machine code output from compilation before linking into an executable."
    },
    {
      "q": "What is a runtime error?",
      "a": "An error that occurs while the program is running."
    },
    {
      "q": "What is a syntax error?",
      "a": "A grammar/structure error detected during translation."
    },
    {
      "q": "One advantage of an interpreter for development.",
      "a": "Immediate feedback line-by-line; easier debugging (any one)."
    },
    {
      "q": "One disadvantage of an interpreter.",
      "a": "Slower execution because translation happens at runtime."
    },
    {
      "q": "What is a library?",
      "a": "A collection of pre-written code routines that programs can reuse."
    }
  ],
  "s123": [
    {
      "q": "Name one stage of the SDLC.",
      "a": "Analysis / Design / Implementation / Testing / Maintenance (any one)."
    },
    {
      "q": "What is unit testing?",
      "a": "Testing individual modules/components in isolation."
    },
    {
      "q": "Give one advantage of version control.",
      "a": "History/rollback, collaboration, branching/merging, accountability (any one)."
    },
    {
      "q": "What is black-box testing?",
      "a": "Testing using inputs/outputs without knowing internal code."
    },
    {
      "q": "What is white-box testing?",
      "a": "Testing with knowledge of internal code paths/logic."
    },
    {
      "q": "What is integration testing?",
      "a": "Testing combined modules together to check interfaces work."
    },
    {
      "q": "What is acceptance testing?",
      "a": "Testing with/for the client to confirm requirements are met."
    },
    {
      "q": "Give one reason documentation matters.",
      "a": "Helps maintenance, handover, user support (any one)."
    },
    {
      "q": "What is a test plan?",
      "a": "A document listing test cases, expected results, and outcomes."
    },
    {
      "q": "What is a commit in version control?",
      "a": "A saved snapshot of changes with a message in a repository."
    }
  ],
  "s124": [
    {
      "q": "What is a key idea of OOP?",
      "a": "Programs built from objects/classes that encapsulate data and methods."
    },
    {
      "q": "State one reason functional programming can reduce bugs.",
      "a": "Immutability reduces side effects; functions are easier to test (any one)."
    },
    {
      "q": "What is a declarative language?",
      "a": "You specify what outcome you want, not the step-by-step method (e.g., SQL)."
    },
    {
      "q": "What is encapsulation?",
      "a": "Bundling data and methods together and restricting direct access to internal state."
    },
    {
      "q": "What is inheritance?",
      "a": "A class reuses/extends another class’s attributes and methods."
    },
    {
      "q": "What is polymorphism?",
      "a": "Same interface/method name can behave differently for different classes/objects."
    },
    {
      "q": "What is recursion?",
      "a": "A function calls itself to solve a problem by breaking it into smaller parts."
    },
    {
      "q": "Give one recursion risk.",
      "a": "May cause stack overflow or be inefficient if too deep."
    },
    {
      "q": "What is a side effect (FP context)?",
      "a": "A function changes state outside its scope (e.g., modifies global variable, I/O)."
    },
    {
      "q": "What is immutability?",
      "a": "Data cannot be changed after creation; new values are created instead."
    }
  ],
  "s131": [
    {
      "q": "Lossy vs lossless compression (one difference).",
      "a": "Lossy removes data permanently; lossless preserves all data so the original can be reconstructed."
    },
    {
      "q": "Symmetric vs asymmetric encryption (one difference).",
      "a": "Symmetric uses one shared key; asymmetric uses a public/private key pair."
    },
    {
      "q": "What is hashing used for?",
      "a": "Integrity checking and password verification (one-way), not for decryption."
    },
    {
      "q": "When is RLE effective?",
      "a": "When there are long runs of repeated symbols/pixels."
    },
    {
      "q": "One disadvantage of RLE?",
      "a": "Can increase size when data alternates frequently (few repeats)."
    },
    {
      "q": "Key distribution problem (symmetric)?",
      "a": "Securely sharing the secret key with the recipient."
    },
    {
      "q": "What is a digital signature (high level)?",
      "a": "Verifies authenticity/integrity using hashing and asymmetric cryptography."
    },
    {
      "q": "Why is hashing not encryption?",
      "a": "Hashing is one-way; it cannot be decrypted back to original."
    },
    {
      "q": "Give one use of lossy compression.",
      "a": "Photos/audio/video streaming (any one)."
    },
    {
      "q": "Give one use of lossless compression.",
      "a": "Text files, programs, or images needing exact recovery."
    }
  ],
  "s132": [
    {
      "q": "What is a primary key?",
      "a": "A field (or combination) that uniquely identifies each record."
    },
    {
      "q": "What is a foreign key used for?",
      "a": "Linking tables by referencing a primary key."
    },
    {
      "q": "What does ORDER BY do in SQL?",
      "a": "Sorts the results by the specified field(s)."
    },
    {
      "q": "What is a record?",
      "a": "A row in a table representing one item/entity."
    },
    {
      "q": "What is a field?",
      "a": "A column in a table representing one attribute."
    },
    {
      "q": "What is normalisation (goal)?",
      "a": "Reduce duplication and improve integrity by structuring data into related tables."
    },
    {
      "q": "What does SELECT * do?",
      "a": "Returns all fields/columns from the table."
    },
    {
      "q": "What does WHERE do?",
      "a": "Filters records based on a condition."
    },
    {
      "q": "What does COUNT() return?",
      "a": "The number of records matching the query/condition."
    },
    {
      "q": "Why use validation in databases?",
      "a": "To prevent invalid/unreasonable data being stored."
    }
  ],
  "s133": [
    {
      "q": "Why is packet switching reliable?",
      "a": "Packets can take alternative routes if a link/router fails."
    },
    {
      "q": "What is a checksum/CRC for?",
      "a": "Detecting errors/corruption during transmission."
    },
    {
      "q": "What is in a packet header?",
      "a": "Addressing/control info e.g., source/destination, packet number, TTL (any one)."
    },
    {
      "q": "What is packet switching?",
      "a": "Splitting data into packets that are routed independently and reassembled."
    },
    {
      "q": "What is circuit switching?",
      "a": "A dedicated route/bandwidth is reserved for the whole communication session."
    },
    {
      "q": "Why do packets have sequence numbers?",
      "a": "So the receiver can reorder packets correctly."
    },
    {
      "q": "What does TTL do?",
      "a": "Limits how long a packet can live to prevent endless looping."
    },
    {
      "q": "What is a protocol?",
      "a": "A set of rules for communication (format, timing, error handling)."
    },
    {
      "q": "Give one example of a protocol.",
      "a": "TCP/IP, HTTP, HTTPS, DNS (any one)."
    },
    {
      "q": "Why might packets arrive out of order?",
      "a": "They can take different routes with different delays."
    }
  ],
  "s134": [
    {
      "q": "HTTP vs HTTPS (one difference).",
      "a": "HTTPS uses TLS encryption; HTTP sends data in plain text."
    },
    {
      "q": "What is a cookie used for?",
      "a": "Storing small data like session IDs/preferences to maintain state."
    },
    {
      "q": "What does a web crawler do?",
      "a": "Collects pages by following links to build a search index."
    },
    {
      "q": "What is client–server?",
      "a": "Clients request services/resources; servers respond/provide them."
    },
    {
      "q": "What does DNS do?",
      "a": "Translates domain names into IP addresses."
    },
    {
      "q": "What is a URL?",
      "a": "Address that locates a resource on the web."
    },
    {
      "q": "Give one use of JavaScript on a webpage.",
      "a": "Interactivity/validation/dynamic content (any one)."
    },
    {
      "q": "What is TLS used for in HTTPS?",
      "a": "Encrypts data in transit and helps provide integrity/authentication."
    },
    {
      "q": "Name one HTTP request method.",
      "a": "GET or POST."
    },
    {
      "q": "Why do search engines index pages?",
      "a": "So they can retrieve and rank relevant results quickly."
    }
  ],
  "s141": [
    {
      "q": "Why is hex useful?",
      "a": "Shorter and easier to read than binary; maps to 4-bit groups."
    },
    {
      "q": "What does shift-left by 1 do to an unsigned integer?",
      "a": "Multiplies by 2 (unless overflow)."
    },
    {
      "q": "State one limitation of floating point.",
      "a": "Rounding/precision errors; not all real numbers represented exactly."
    },
    {
      "q": "What is two’s complement used for?",
      "a": "Representing negative integers in binary."
    },
    {
      "q": "Range for 8-bit two’s complement?",
      "a": "-128 to +127."
    },
    {
      "q": "Two’s complement method (steps)?",
      "a": "Invert bits then add 1."
    },
    {
      "q": "What is overflow?",
      "a": "When a value exceeds the representable range for the given number of bits."
    },
    {
      "q": "What is a mask used for?",
      "a": "To isolate/set/clear specific bits using bitwise AND/OR."
    },
    {
      "q": "Hex digit corresponds to how many bits?",
      "a": "4 bits."
    },
    {
      "q": "What is normalisation in floating point?",
      "a": "Adjusting mantissa/exponent so representation is in standard form."
    }
  ],
  "s142": [
    {
      "q": "Stack vs queue (one difference).",
      "a": "Stack is LIFO; queue is FIFO."
    },
    {
      "q": "Give one use of a stack.",
      "a": "Undo feature / function call stack / recursion (any one)."
    },
    {
      "q": "Give one use of a queue.",
      "a": "Print queue / buffering / requests waiting (any one)."
    },
    {
      "q": "What does push do (stack)?",
      "a": "Adds an item to the top of the stack."
    },
    {
      "q": "What does pop do (stack)?",
      "a": "Removes (and returns) the top item of the stack."
    },
    {
      "q": "What does enqueue do (queue)?",
      "a": "Adds an item to the rear of the queue."
    },
    {
      "q": "What does dequeue do (queue)?",
      "a": "Removes (and returns) the front item of the queue."
    },
    {
      "q": "What is a tree node?",
      "a": "An element containing data and links/references to child nodes."
    },
    {
      "q": "What is a graph edge?",
      "a": "A connection between two nodes/vertices."
    },
    {
      "q": "One reason to use a graph.",
      "a": "Model networks/routes/relationships with multiple connections."
    }
  ],
  "s143": [
    {
      "q": "How many rows in a truth table with 3 inputs?",
      "a": "8 (because 2^3)."
    },
    {
      "q": "Use De Morgan: ¬(A OR B) becomes…",
      "a": "¬A AND ¬B."
    },
    {
      "q": "Simplify: A OR (A AND B).",
      "a": "A (absorption)."
    },
    {
      "q": "What is XOR true for?",
      "a": "When inputs are different."
    },
    {
      "q": "What is a Karnaugh map used for?",
      "a": "Simplifying Boolean expressions by grouping 1s."
    },
    {
      "q": "What is a combinational circuit?",
      "a": "Output depends only on current inputs (no memory)."
    },
    {
      "q": "What is a sequential circuit?",
      "a": "Output depends on inputs and previous state (has memory)."
    },
    {
      "q": "What does a NOT gate do?",
      "a": "Outputs the inverse of the input."
    },
    {
      "q": "Identity law for OR?",
      "a": "A OR 0 = A."
    },
    {
      "q": "Identity law for AND?",
      "a": "A AND 1 = A."
    }
  ],
  "s151": [
    {
      "q": "Which law covers unauthorised access (hacking)?",
      "a": "Computer Misuse Act 1990."
    },
    {
      "q": "What does the Copyright, Designs and Patents Act protect?",
      "a": "Creative works such as software, images, music and written content."
    },
    {
      "q": "Give one duty under data protection when storing personal data.",
      "a": "Store securely / purpose limitation / retention / accuracy / rights (any one)."
    },
    {
      "q": "What is personal data?",
      "a": "Information relating to an identifiable living person."
    },
    {
      "q": "Give one example of special category data.",
      "a": "Health, biometrics, religion, etc. (any one)."
    },
    {
      "q": "Under CMA, is guessing a password to access data an offence?",
      "a": "Yes, if it is unauthorised access."
    },
    {
      "q": "What is plagiarism?",
      "a": "Presenting someone else’s work/code as your own without permission/attribution."
    },
    {
      "q": "What is piracy?",
      "a": "Illegal copying/distribution/use of copyrighted software/media."
    },
    {
      "q": "What is a software licence?",
      "a": "Legal agreement specifying how software can be used, copied, and shared."
    },
    {
      "q": "Why have acceptable use policies?",
      "a": "Set rules, protect security/privacy, and ensure lawful/ethical use (any one)."
    }
  ],
  "s152": [
    {
      "q": "Give one ethical risk of automated decision making.",
      "a": "Bias/discrimination, lack of transparency, errors at scale, accountability issues (any one)."
    },
    {
      "q": "Why can data centres impact the environment?",
      "a": "High electricity use and cooling → carbon footprint; e-waste."
    },
    {
      "q": "Give one accessibility feature for visually impaired users.",
      "a": "Screen reader support, alt text, high contrast, scalable fonts (any one)."
    },
    {
      "q": "What is surveillance (in this topic)?",
      "a": "Monitoring people’s activities using technology."
    },
    {
      "q": "Give one benefit of monitoring.",
      "a": "Security/safeguarding/productivity evidence (any one)."
    },
    {
      "q": "Give one drawback of monitoring.",
      "a": "Privacy invasion, stress, distrust, misuse of data (any one)."
    },
    {
      "q": "What is digital divide?",
      "a": "Unequal access to technology/internet and the opportunities it provides."
    },
    {
      "q": "What is e-waste?",
      "a": "Discarded electronic devices/components that need safe recycling/disposal."
    },
    {
      "q": "One way to reduce environmental impact of tech?",
      "a": "Reuse/recycle devices, energy-efficient hardware, renewables for data centres (any one)."
    },
    {
      "q": "One mitigation for AI bias?",
      "a": "Audit models, diverse data, human oversight, transparency/appeals (any one)."
    }
  ]
};

const SCORE_KEY = "h446_ai_testme_scores_v1";

function loadScores(){
  try{ return JSON.parse(localStorage.getItem(SCORE_KEY) || "{}"); }
  catch(e){ return {}; }
}
function saveScores(scores){
  localStorage.setItem(SCORE_KEY, JSON.stringify(scores));
}
function getSectionScore(scores, sectionId){
  return scores[sectionId] || {correct:0, attempts:0};
}
function setSectionScore(scores, sectionId, correct, attempts){
  scores[sectionId] = {correct, attempts};
  saveScores(scores);
}
function normaliseAnswer(s){
  return (s||"").toString().trim().toLowerCase().replace(/\s+/g," ");
}
function pickQuestion(sectionId){
  const bank = QUIZ_BANK[sectionId] || [];
  if(bank.length === 0) return null;
  return bank[Math.floor(Math.random() * bank.length)];
}
function updateScoreUI(sectionId){
  const scores = loadScores();
  const s = getSectionScore(scores, sectionId);
  document.querySelectorAll(`[data-score="${sectionId}"]`).forEach(el => {
    el.textContent = `Score: ${s.correct} / ${s.attempts}`;
  });
  const count = (QUIZ_BANK[sectionId] || []).length;
  document.querySelectorAll(`[data-count="${sectionId}"]`).forEach(el => {
    el.textContent = `Questions: ${count}`;
  });
}
function softMark(userAnswer, markAnswer){
  const user = normaliseAnswer(userAnswer);
  const mark = normaliseAnswer(markAnswer);
  if(!user) return {ok:false, reason:"Type an answer first."};

  const fragments = mark.split(/;|,|\(|\)|\/| or /i)
    .map(s => normaliseAnswer(s).replace(/^(any one)\.?/,"").trim())
    .filter(Boolean);

  const ok = user === mark || fragments.some(f => user.includes(f));
  return {ok, reason: ok ? "Likely correct ✅ (still check wording for marks)." : "Not quite ❌ — reveal and compare mark points."};
}
function initQuiz(el){
  const sectionId = el.dataset.quiz;
  const qEl = el.querySelector('[data-q]');
  const input = el.querySelector('[data-a]');
  const feedback = el.querySelector('[data-feedback]');
  const answerBox = el.querySelector('[data-answer]');
  const btnCheck = el.querySelector('[data-check]');
  const btnReveal = el.querySelector('[data-reveal]');
  const btnNext = el.querySelector('[data-next]');

  let current = pickQuestion(sectionId);

  function render(){
    updateScoreUI(sectionId);
    if(!current){
      qEl.textContent = "No questions set for this section yet.";
      input.disabled = true;
      btnCheck.disabled = true;
      btnReveal.disabled = true;
      btnNext.disabled = true;
      return;
    }
    qEl.textContent = current.q;
    input.value = "";
    feedback.textContent = "";
    answerBox.classList.add('hidden');
    answerBox.textContent = current.a;
  }

  btnNext.addEventListener('click', () => {
    current = pickQuestion(sectionId);
    render();
    input.focus();
  });

  btnReveal.addEventListener('click', () => {
    answerBox.classList.remove('hidden');
    feedback.textContent = "Compare your answer to the mark-point answer above.";
  });

  btnCheck.addEventListener('click', () => {
    const result = softMark(input.value, current.a);
    feedback.textContent = result.reason;

    if(result.reason === "Type an answer first.") return;

    const scores = loadScores();
    const s = getSectionScore(scores, sectionId);
    const attempts = s.attempts + 1;
    const correct = s.correct + (result.ok ? 1 : 0);
    setSectionScore(scores, sectionId, correct, attempts);
    updateScoreUI(sectionId);
  });

  input.addEventListener('keydown', (e) => {
    if(e.key === 'Enter'){ btnCheck.click(); }
  });

  render();
}

document.querySelectorAll('[data-reset]').forEach(btn => {
  btn.addEventListener('click', () => {
    const sectionId = btn.getAttribute('data-reset');
    const scores = loadScores();
    setSectionScore(scores, sectionId, 0, 0);
    updateScoreUI(sectionId);
  });
});

document.querySelectorAll('.quiz[data-quiz]').forEach(initQuiz);
Object.keys(QUIZ_BANK).forEach(updateScoreUI);

