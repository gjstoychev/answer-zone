export const quizInfo = {
  title: "LLM Concepts Quiz",
  subtitle: "Practice Questions",
};

export const llmQuestionsSetOne = [
  {
    id: 1,
    term: "Activation probe",
    question: "Which small classifier watches a model's internal activations during a task to flag unsafe behaviour fast?",
    answers: [
      { definition: "A. Red teaming", details: "Deliberately attacking a model or system, by people or automated attackers, to find unsafe behaviour before users do." },
      { definition: "B. Activation probe", details: "A small classifier that reads a model's internal activations while it works, to flag unsafe behaviour quickly." },
      { definition: "C. Top-1 agreement", details: "How often a quantized model picks the same next token as full precision; a cheap quality proxy." },
      { definition: "D. Needle-in-a-haystack test", details: "Hide one fact in a long prompt and ask for it; checks retrieval, not reasoning." },
    ],
    correct: "B. Activation probe"
  },
  {
    id: 2,
    term: "Attribution header",
    question: "Which line at the top of Claude Code's system prompt changes on every request and so breaks local prefix caching?",
    answers: [
      { definition: "A. Attribution header", details: "A line Claude Code puts at the top of its system prompt; its per-request hash breaks local prefix caching." },
      { definition: "B. Prompt cache checkpoints", details: "Saved snapshots of a conversation's state, so a shared prefix is not read again." },
      { definition: "C. strata_prefix", details: "A request field that pins where a shared document ends, so follow-up questions skip re-reading it." },
      { definition: "D. Responses API", details: "OpenAI's newer request format (`/v1/responses`); the only one Codex speaks." },
    ],
    correct: "A. Attribution header"
  },
  {
    id: 3,
    term: "Basalt",
    question: "Which inference engine for RTX 50 cards runs models from its own packs, often with NVFP4 weights?",
    answers: [
      { definition: "A. Splash", details: "A serving engine widely used for Qwen4, especially on Apple Silicon Macs." },
      { definition: "B. Strata", details: "An inference engine for Qwen's hybrid MoE models, with expert offload and strong prompt caching." },
      { definition: "C. Ollama", details: "An easy local model server built on llama.cpp; picks a default context window from the VRAM size." },
      { definition: "D. Basalt", details: "An inference engine for RTX 50 cards that runs models from its own packs, often with NVFP4 weights." },
    ],
    correct: "D. Basalt"
  },
  {
    id: 4,
    term: "Coding harness",
    question: "What is the agent program around a model called: its system prompt, tools, the loop that runs them, compaction and defaults?",
    answers: [
      { definition: "A. Helper agent", details: "An agent the main agent hands a sub-task to; it works on its own and reports back." },
      { definition: "B. Computer use", details: "A model operating a real desktop: it reads screenshots, then clicks, types and drags to finish a task." },
      { definition: "C. Coding harness", details: "The agent program around a model: system prompt, tools, the loop that runs them, compaction and defaults." },
      { definition: "D. Hermes Agent", details: "Nous Research's open-source agent framework, built to run unattended with tools, skills and helper agents." },
    ],
    correct: "C. Coding harness"
  },
  {
    id: 5,
    term: "Computer use",
    question: "A model reads screenshots, then clicks, types and drags on a real desktop to finish a task. What is this called?",
    answers: [
      { definition: "A. execute_code", details: "A Hermes tool that lets the model write a Python script calling other tools in one step." },
      { definition: "B. Coding harness", details: "The agent program around a model: system prompt, tools, the loop that runs them, compaction and defaults." },
      { definition: "C. Computer use", details: "A model operating a real desktop: it reads screenshots, then clicks, types and drags to finish a task." },
      { definition: "D. Helper agent", details: "An agent the main agent hands a sub-task to; it works on its own and reports back." },
    ],
    correct: "C. Computer use"
  },
  {
    id: 6,
    term: "Context compaction",
    question: "A long conversation is summarized and the work continues from the summary, which a local engine must read fresh and uncached. What is this called?",
    answers: [
      { definition: "A. Conversation cache", details: "Strata's RAM store for paused conversations, so they resume without re-reading; when full, the oldest is evicted." },
      { definition: "B. Session files", details: "A conversation's full state saved to disk and restored later, even after a restart." },
      { definition: "C. Prompt cache checkpoints", details: "Saved snapshots of a conversation's state, so a shared prefix is not read again." },
      { definition: "D. Context compaction", details: "Summarizing a long conversation and continuing from the summary; locally the summary is a fresh, uncached read." },
    ],
    correct: "D. Context compaction"
  },
  {
    id: 7,
    term: "Conversation cache",
    question: "Which Strata store keeps paused conversations in RAM so they resume without re-reading, evicting the oldest when full?",
    answers: [
      { definition: "A. Conversation cache", details: "Strata's RAM store for paused conversations, so they resume without re-reading; when full, the oldest is evicted." },
      { definition: "B. Session files", details: "A conversation's full state saved to disk and restored later, even after a restart." },
      { definition: "C. KV streaming", details: "Keeping part of the KV cache in RAM and streaming it to the GPU on demand (Strata `--kv-resident`)." },
      { definition: "D. Prompt cache checkpoints", details: "Saved snapshots of a conversation's state, so a shared prefix is not read again." },
    ],
    correct: "A. Conversation cache"
  },
  {
    id: 8,
    term: "Decode",
    question: "Which phase writes the answer one token at a time, is limited by memory bandwidth and is measured in output t/s?",
    answers: [
      { definition: "A. TTFT", details: "Time to first token: the wait before output starts; at long context it is mostly prefill." },
      { definition: "B. Decode", details: "Writing the answer token by token; limited by memory bandwidth, measured in output t/s." },
      { definition: "C. Prefill", details: "Reading the whole prompt before the first output token; compute bound, dominates at long context." },
      { definition: "D. Speculative decoding", details: "A cheap draft proposes several tokens and the model checks them in one pass; faster decode, same output." },
    ],
    correct: "B. Decode"
  },
  {
    id: 9,
    term: "Dense model",
    question: "What kind of model uses every parameter for every token, reading its whole weight file each time?",
    answers: [
      { definition: "A. Shared expert", details: "An MoE expert that runs on every token, next to the few the router picks." },
      { definition: "B. Hybrid model", details: "A model mixing layer types, here mostly Gated DeltaNet with a few full-attention layers; cheap long context, no rewinding." },
      { definition: "C. Dense model", details: "A model that uses every parameter for every token; it reads its whole weight file per token." },
      { definition: "D. MoE", details: "Mixture of Experts: many small expert networks per layer, a router picks a few per token; big model, few active parameters." },
    ],
    correct: "C. Dense model"
  },
  {
    id: 10,
    term: "DFlash",
    question: "Which speculative-decoding method has its small draft model propose a whole block of tokens at once?",
    answers: [
      { definition: "A. Drafter", details: "The small helper model in speculative decoding that guesses the next tokens for the big model to check." },
      { definition: "B. DFlash", details: "A speculative-decoding method whose small draft model proposes a whole block of tokens at once; DFlash2 is its successor." },
      { definition: "C. MTP", details: "Multi-token prediction: an extra model head that drafts the next few tokens for speculative decoding." },
      { definition: "D. Qwen Sparse Attention", details: "QSA: an indexer picks the ~2,048 most relevant past tokens; attention reads only those." },
    ],
    correct: "B. DFlash"
  },
  {
    id: 11,
    term: "Drafter",
    question: "In speculative decoding, what is the small helper model that guesses the next tokens for the big model to check?",
    answers: [
      { definition: "A. Drafter", details: "The small helper model in speculative decoding that guesses the next tokens for the big model to check." },
      { definition: "B. Helper agent", details: "An agent the main agent hands a sub-task to; it works on its own and reports back." },
      { definition: "C. DFlash", details: "A speculative-decoding method whose small draft model proposes a whole block of tokens at once; DFlash2 is its successor." },
      { definition: "D. Shared expert", details: "An MoE expert that runs on every token, next to the few the router picks." },
    ],
    correct: "A. Drafter"
  },
  {
    id: 12,
    term: "execute_code",
    question: "Which Hermes tool lets the model write one Python script that calls other tools in a single step?",
    answers: [
      { definition: "A. On-demand tool loading", details: "Sending only some tool descriptions up front and loading the rest when needed; saves tokens, small models may miss hidden tools." },
      { definition: "B. Computer use", details: "A model operating a real desktop: it reads screenshots, then clicks, types and drags to finish a task." },
      { definition: "C. Interleaved reasoning", details: "Keeping the model's earlier thinking in the conversation between tool calls instead of stripping it." },
      { definition: "D. execute_code", details: "A Hermes tool that lets the model write a Python script calling other tools in one step." },
    ],
    correct: "D. execute_code"
  },
  {
    id: 13,
    term: "Expert cache",
    question: "With MoE offloading, what are the experts kept on the GPU (the rest in RAM) called, whose hit rate largely sets decode speed?",
    answers: [
      { definition: "A. Expert cache", details: "The MoE experts kept on the GPU, the rest in RAM; its hit rate largely sets decode speed." },
      { definition: "B. Shared expert", details: "An MoE expert that runs on every token, next to the few the router picks." },
      { definition: "C. Conversation cache", details: "Strata's RAM store for paused conversations, so they resume without re-reading; when full, the oldest is evicted." },
      { definition: "D. KV streaming", details: "Keeping part of the KV cache in RAM and streaming it to the GPU on demand (Strata `--kv-resident`)." },
    ],
    correct: "A. Expert cache"
  },
  {
    id: 14,
    term: "Gated DeltaNet",
    question: "Which recurrent layer type keeps a fixed-size state instead of a KV cache, so its cost does not grow with context?",
    answers: [
      { definition: "A. Hybrid model", details: "A model mixing layer types, here mostly Gated DeltaNet with a few full-attention layers; cheap long context, no rewinding." },
      { definition: "B. Gated DeltaNet", details: "A recurrent layer type with a fixed-size state instead of a KV cache, so its cost does not grow with context." },
      { definition: "C. Qwen Sparse Attention", details: "QSA: an indexer picks the ~2,048 most relevant past tokens; attention reads only those." },
      { definition: "D. RoPE", details: "Rotary position embedding: encodes token positions as rotations of queries and keys." },
    ],
    correct: "B. Gated DeltaNet"
  },
  {
    id: 15,
    term: "GPU kernel",
    question: "What is a small program that runs one operation, such as a matrix multiply, on the graphics card?",
    answers: [
      { definition: "A. execute_code", details: "A Hermes tool that lets the model write a Python script calling other tools in one step." },
      { definition: "B. mmap", details: "Memory-mapping a file: the OS loads pages from disk only when they are read." },
      { definition: "C. Kernel fusion", details: "Merging many small GPU jobs into fewer larger ones to cut launch overhead." },
      { definition: "D. GPU kernel", details: "A small program that runs one operation, such as a matrix multiply, on the graphics card." },
    ],
    correct: "D. GPU kernel"
  },
  {
    id: 16,
    term: "GPU wired limit",
    question: "What is macOS's cap on how much unified memory the GPU may lock, set below the total RAM?",
    answers: [
      { definition: "A. mmap", details: "Memory-mapping a file: the OS loads pages from disk only when they are read." },
      { definition: "B. Parallel slots", details: "Requests a server handles at once; llama.cpp splits the configured context between them." },
      { definition: "C. GPU wired limit", details: "macOS's cap on how much unified memory the GPU may lock; below the total RAM." },
      { definition: "D. Expert cache", details: "The MoE experts kept on the GPU, the rest in RAM; its hit rate largely sets decode speed." },
    ],
    correct: "C. GPU wired limit"
  },
  {
    id: 17,
    term: "Head-of-line blocking",
    question: "A server lets one long request hold up every other request until prompts are read in chunks. What is this problem called?",
    answers: [
      { definition: "A. Prefill", details: "Reading the whole prompt before the first output token; compute bound, dominates at long context." },
      { definition: "B. Head-of-line blocking", details: "One long request holding up all others; fixed by reading prompts in chunks (vLLM chunked prefill)." },
      { definition: "C. TTFT", details: "Time to first token: the wait before output starts; at long context it is mostly prefill." },
      { definition: "D. Parallel slots", details: "Requests a server handles at once; llama.cpp splits the configured context between them." },
    ],
    correct: "B. Head-of-line blocking"
  },
  {
    id: 18,
    term: "Helper agent",
    question: "What is an agent called that the main agent hands a sub-task to, which works on its own and reports back?",
    answers: [
      { definition: "A. Coding harness", details: "The agent program around a model: system prompt, tools, the loop that runs them, compaction and defaults." },
      { definition: "B. Drafter", details: "The small helper model in speculative decoding that guesses the next tokens for the big model to check." },
      { definition: "C. Hermes Agent", details: "Nous Research's open-source agent framework, built to run unattended with tools, skills and helper agents." },
      { definition: "D. Helper agent", details: "An agent the main agent hands a sub-task to; it works on its own and reports back." },
    ],
    correct: "D. Helper agent"
  },
  {
    id: 19,
    term: "Hermes Agent",
    question: "Which open-source agent framework from Nous Research is built to run unattended with tools, skills and helper agents?",
    answers: [
      { definition: "A. Terminal-Bench", details: "A benchmark of agent tasks solved in a terminal." },
      { definition: "B. Helper agent", details: "An agent the main agent hands a sub-task to; it works on its own and reports back." },
      { definition: "C. Hermes Agent", details: "Nous Research's open-source agent framework, built to run unattended with tools, skills and helper agents." },
      { definition: "D. Coding harness", details: "The agent program around a model: system prompt, tools, the loop that runs them, compaction and defaults." },
    ],
    correct: "C. Hermes Agent"
  },
  {
    id: 20,
    term: "Hybrid model",
    question: "What is a model called that mixes layer types, mostly Gated DeltaNet with a few full-attention layers, for cheap long context but no rewinding?",
    answers: [
      { definition: "A. Hybrid model", details: "A model mixing layer types, here mostly Gated DeltaNet with a few full-attention layers; cheap long context, no rewinding." },
      { definition: "B. Gated DeltaNet", details: "A recurrent layer type with a fixed-size state instead of a KV cache, so its cost does not grow with context." },
      { definition: "C. MoE", details: "Mixture of Experts: many small expert networks per layer, a router picks a few per token; big model, few active parameters." },
      { definition: "D. Dense model", details: "A model that uses every parameter for every token; it reads its whole weight file per token." },
    ],
    correct: "A. Hybrid model"
  },
  {
    id: 21,
    term: "I-quants",
    question: "Which llama.cpp quant types use an importance matrix to keep accuracy at few bits?",
    answers: [
      { definition: "A. I-quants", details: "llama.cpp quant types named IQ (IQ2_XXS, IQ3_XXS, IQ4_NL) that use an importance matrix to keep accuracy at few bits." },
      { definition: "B. Top-1 agreement", details: "How often a quantized model picks the same next token as full precision; a cheap quality proxy." },
      { definition: "C. NVFP4", details: "NVIDIA 4-bit floating point: a weight format with a scale per 16 values that Blackwell tensor cores run directly." },
      { definition: "D. Unsloth Dynamic quants", details: "UD-…: GGUF files that keep sensitive tensors at higher precision than the base type." },
    ],
    correct: "A. I-quants"
  },
  {
    id: 22,
    term: "Interleaved reasoning",
    question: "What is it called when the model's earlier thinking stays in the conversation between tool calls instead of being stripped?",
    answers: [
      { definition: "A. Thinking budget", details: "A cap on reasoning tokens before the answer; 0 turns thinking off." },
      { definition: "B. Reasoning effort", details: "A request setting for how much the model thinks before answering (e.g. low, high, xhigh, off)." },
      { definition: "C. Context compaction", details: "Summarizing a long conversation and continuing from the summary; locally the summary is a fresh, uncached read." },
      { definition: "D. Interleaved reasoning", details: "Keeping the model's earlier thinking in the conversation between tool calls instead of stripping it." },
    ],
    correct: "D. Interleaved reasoning"
  },
  {
    id: 23,
    term: "Kernel fusion",
    question: "Which optimization merges many small GPU jobs into fewer larger ones to cut launch overhead?",
    answers: [
      { definition: "A. Speculative decoding", details: "A cheap draft proposes several tokens and the model checks them in one pass; faster decode, same output." },
      { definition: "B. Kernel fusion", details: "Merging many small GPU jobs into fewer larger ones to cut launch overhead." },
      { definition: "C. GPU kernel", details: "A small program that runs one operation, such as a matrix multiply, on the graphics card." },
      { definition: "D. Tensor parallelism", details: "Splitting every layer's weights across several GPUs, which then exchange partial results for each token." },
    ],
    correct: "B. Kernel fusion"
  },
  {
    id: 24,
    term: "KV cache",
    question: "Which store holds the keys and values of past tokens, with a size set by attention layers, KV heads, head dim and bytes?",
    answers: [
      { definition: "A. Conversation cache", details: "Strata's RAM store for paused conversations, so they resume without re-reading; when full, the oldest is evicted." },
      { definition: "B. Expert cache", details: "The MoE experts kept on the GPU, the rest in RAM; its hit rate largely sets decode speed." },
      { definition: "C. KV cache", details: "The stored keys and values of past tokens; size = attention layers × KV heads × head dim × 2 × bytes." },
      { definition: "D. Prompt cache checkpoints", details: "Saved snapshots of a conversation's state, so a shared prefix is not read again." },
    ],
    correct: "C. KV cache"
  },
  {
    id: 25,
    term: "KV streaming",
    question: "Which technique keeps part of the attention key/value store in system RAM and moves it to the GPU only when needed?",
    answers: [
      { definition: "A. Conversation cache", details: "Strata's RAM store for paused conversations, so they resume without re-reading; when full, the oldest is evicted." },
      { definition: "B. KV streaming", details: "Keeping part of the KV cache in RAM and streaming it to the GPU on demand (Strata `--kv-resident`)." },
      { definition: "C. mmap", details: "Memory-mapping a file: the OS loads pages from disk only when they are read." },
      { definition: "D. Expert cache", details: "The MoE experts kept on the GPU, the rest in RAM; its hit rate largely sets decode speed." },
    ],
    correct: "B. KV streaming"
  },
  {
    id: 26,
    term: "mmap",
    question: "Which way of opening a file makes the OS load its pages from disk only when they are read?",
    answers: [
      { definition: "A. Expert cache", details: "The MoE experts kept on the GPU, the rest in RAM; its hit rate largely sets decode speed." },
      { definition: "B. Session files", details: "A conversation's full state saved to disk and restored later, even after a restart." },
      { definition: "C. KV streaming", details: "Keeping part of the KV cache in RAM and streaming it to the GPU on demand (Strata `--kv-resident`)." },
      { definition: "D. mmap", details: "Memory-mapping a file: the OS loads pages from disk only when they are read." },
    ],
    correct: "D. mmap"
  },
  {
    id: 27,
    term: "MoE",
    question: "Which architecture has many small expert networks per layer and a router that picks a few per token, giving a big model with few active parameters?",
    answers: [
      { definition: "A. MoE", details: "Mixture of Experts: many small expert networks per layer, a router picks a few per token; big model, few active parameters." },
      { definition: "B. Hybrid model", details: "A model mixing layer types, here mostly Gated DeltaNet with a few full-attention layers; cheap long context, no rewinding." },
      { definition: "C. Dense model", details: "A model that uses every parameter for every token; it reads its whole weight file per token." },
      { definition: "D. Tensor parallelism", details: "Splitting every layer's weights across several GPUs, which then exchange partial results for each token." },
    ],
    correct: "A. MoE"
  },
  {
    id: 28,
    term: "MTP",
    question: "What is an extra model head that drafts the next few tokens for speculative decoding called?",
    answers: [
      { definition: "A. Drafter", details: "The small helper model in speculative decoding that guesses the next tokens for the big model to check." },
      { definition: "B. Shared expert", details: "An MoE expert that runs on every token, next to the few the router picks." },
      { definition: "C. MTP", details: "Multi-token prediction: an extra model head that drafts the next few tokens for speculative decoding." },
      { definition: "D. DFlash", details: "A speculative-decoding method whose small draft model proposes a whole block of tokens at once; DFlash2 is its successor." },
    ],
    correct: "C. MTP"
  },
  {
    id: 29,
    term: "Muse Glimmer",
    question: "Which open-weight model family from Meta has a dense 30B version 1.5 under Apache 2.0 with text, image and video input?",
    answers: [
      { definition: "A. Basalt", details: "An inference engine for RTX 50 cards that runs models from its own packs, often with NVFP4 weights." },
      { definition: "B. Splash", details: "A serving engine widely used for Qwen4, especially on Apple Silicon Macs." },
      { definition: "C. Muse Glimmer", details: "Meta's open-weight model family; Glimmer 1.5 30B is dense, Apache 2.0, with text, image and video input." },
      { definition: "D. Hermes Agent", details: "Nous Research's open-source agent framework, built to run unattended with tools, skills and helper agents." },
    ],
    correct: "C. Muse Glimmer"
  },
  {
    id: 30,
    term: "N-gram table",
    question: "In Qwen4, which large lookup table of token-sequence embeddings is read per token and usually kept in system RAM, not VRAM?",
    answers: [
      { definition: "A. Expert cache", details: "The MoE experts kept on the GPU, the rest in RAM; its hit rate largely sets decode speed." },
      { definition: "B. Shared expert", details: "An MoE expert that runs on every token, next to the few the router picks." },
      { definition: "C. KV cache", details: "The stored keys and values of past tokens; size = attention layers × KV heads × head dim × 2 × bytes." },
      { definition: "D. N-gram table", details: "Qwen4's large lookup table of token-sequence embeddings; read per token, usually kept in system RAM, not VRAM." },
    ],
    correct: "D. N-gram table"
  },
  {
    id: 31,
    term: "Native context length",
    question: "What is the context a model was trained on, beyond which position stretching is needed?",
    answers: [
      { definition: "A. Thinking budget", details: "A cap on reasoning tokens before the answer; 0 turns thinking off." },
      { definition: "B. Native context length", details: "The context a model was trained on; going beyond it needs position stretching (YaRN)." },
      { definition: "C. Parallel slots", details: "Requests a server handles at once; llama.cpp splits the configured context between them." },
      { definition: "D. YaRN", details: "Stretches RoPE positions by a factor to go past the native context; costs some quality, fixed per session." },
    ],
    correct: "B. Native context length"
  },
  {
    id: 32,
    term: "Needle-in-a-haystack test",
    question: "Which test hides one fact in a long prompt and asks for it, checking retrieval rather than reasoning?",
    answers: [
      { definition: "A. Needle-in-a-haystack test", details: "Hide one fact in a long prompt and ask for it; checks retrieval, not reasoning." },
      { definition: "B. Red teaming", details: "Deliberately attacking a model or system, by people or automated attackers, to find unsafe behaviour before users do." },
      { definition: "C. Top-1 agreement", details: "How often a quantized model picks the same next token as full precision; a cheap quality proxy." },
      { definition: "D. Terminal-Bench", details: "A benchmark of agent tasks solved in a terminal." },
    ],
    correct: "A. Needle-in-a-haystack test"
  },
  {
    id: 33,
    term: "NVFP4",
    question: "Which NVIDIA 4-bit floating-point weight format uses a scale per 16 values and runs directly on Blackwell tensor cores?",
    answers: [
      { definition: "A. I-quants", details: "llama.cpp quant types named IQ (IQ2_XXS, IQ3_XXS, IQ4_NL) that use an importance matrix to keep accuracy at few bits." },
      { definition: "B. Basalt", details: "An inference engine for RTX 50 cards that runs models from its own packs, often with NVFP4 weights." },
      { definition: "C. Unsloth Dynamic quants", details: "UD-…: GGUF files that keep sensitive tensors at higher precision than the base type." },
      { definition: "D. NVFP4", details: "NVIDIA 4-bit floating point: a weight format with a scale per 16 values that Blackwell tensor cores run directly." },
    ],
    correct: "D. NVFP4"
  },
  {
    id: 34,
    term: "Ollama",
    question: "Which easy local model server is built on llama.cpp and picks a default context window from the VRAM size?",
    answers: [
      { definition: "A. Strata", details: "An inference engine for Qwen's hybrid MoE models, with expert offload and strong prompt caching." },
      { definition: "B. Ollama", details: "An easy local model server built on llama.cpp; picks a default context window from the VRAM size." },
      { definition: "C. Splash", details: "A serving engine widely used for Qwen4, especially on Apple Silicon Macs." },
      { definition: "D. Basalt", details: "An inference engine for RTX 50 cards that runs models from its own packs, often with NVFP4 weights." },
    ],
    correct: "B. Ollama"
  },
  {
    id: 35,
    term: "On-demand tool loading",
    question: "Sending only some tool descriptions up front and the rest when needed saves tokens, but small models may miss hidden tools. What is this called?",
    answers: [
      { definition: "A. execute_code", details: "A Hermes tool that lets the model write a Python script calling other tools in one step." },
      { definition: "B. Context compaction", details: "Summarizing a long conversation and continuing from the summary; locally the summary is a fresh, uncached read." },
      { definition: "C. On-demand tool loading", details: "Sending only some tool descriptions up front and loading the rest when needed; saves tokens, small models may miss hidden tools." },
      { definition: "D. Interleaved reasoning", details: "Keeping the model's earlier thinking in the conversation between tool calls instead of stripping it." },
    ],
    correct: "C. On-demand tool loading"
  },
  {
    id: 36,
    term: "P2P",
    question: "What is it called when two GPUs copy memory directly to each other instead of through the host's RAM?",
    answers: [
      { definition: "A. P2P", details: "Peer-to-peer: two GPUs copying memory directly to each other instead of through the host's RAM." },
      { definition: "B. KV streaming", details: "Keeping part of the KV cache in RAM and streaming it to the GPU on demand (Strata `--kv-resident`)." },
      { definition: "C. Tensor parallelism", details: "Splitting every layer's weights across several GPUs, which then exchange partial results for each token." },
      { definition: "D. mmap", details: "Memory-mapping a file: the OS loads pages from disk only when they are read." },
    ],
    correct: "A. P2P"
  },
  {
    id: 37,
    term: "Parallel slots",
    question: "In llama.cpp, what are the requests a server handles at once called, which split the configured context between them?",
    answers: [
      { definition: "A. Parallel slots", details: "Requests a server handles at once; llama.cpp splits the configured context between them." },
      { definition: "B. Tensor parallelism", details: "Splitting every layer's weights across several GPUs, which then exchange partial results for each token." },
      { definition: "C. Native context length", details: "The context a model was trained on; going beyond it needs position stretching (YaRN)." },
      { definition: "D. Head-of-line blocking", details: "One long request holding up all others; fixed by reading prompts in chunks (vLLM chunked prefill)." },
    ],
    correct: "A. Parallel slots"
  },
  {
    id: 38,
    term: "PolyStrata",
    question: "Which fork of Strata adds an installer and more models, while running Strata's engine for Flash-Next?",
    answers: [
      { definition: "A. Strata", details: "An inference engine for Qwen's hybrid MoE models, with expert offload and strong prompt caching." },
      { definition: "B. PolyStrata", details: "A fork of Strata with an installer and more models; for Flash-Next it runs Strata's engine." },
      { definition: "C. Ollama", details: "An easy local model server built on llama.cpp; picks a default context window from the VRAM size." },
      { definition: "D. Splash", details: "A serving engine widely used for Qwen4, especially on Apple Silicon Macs." },
    ],
    correct: "B. PolyStrata"
  },
  {
    id: 39,
    term: "Prefill",
    question: "Which compute-bound phase reads the whole prompt before the first output token and dominates at long context?",
    answers: [
      { definition: "A. Decode", details: "Writing the answer token by token; limited by memory bandwidth, measured in output t/s." },
      { definition: "B. TTFT", details: "Time to first token: the wait before output starts; at long context it is mostly prefill." },
      { definition: "C. Prefill", details: "Reading the whole prompt before the first output token; compute bound, dominates at long context." },
      { definition: "D. Context compaction", details: "Summarizing a long conversation and continuing from the summary; locally the summary is a fresh, uncached read." },
    ],
    correct: "C. Prefill"
  },
  {
    id: 40,
    term: "Presence penalty",
    question: "Which sampling setting lowers the odds of tokens already used, to break repetition loops?",
    answers: [
      { definition: "A. Reasoning effort", details: "A request setting for how much the model thinks before answering (e.g. low, high, xhigh, off)." },
      { definition: "B. Top-k and top-p", details: "Sampling limits: pick only from the k most likely tokens, or from the smallest set whose probabilities add up to p." },
      { definition: "C. Temperature", details: "A sampling setting for randomness; too low can make a reasoning model loop." },
      { definition: "D. Presence penalty", details: "A sampling setting that lowers the odds of tokens already used, to break repetition loops." },
    ],
    correct: "D. Presence penalty"
  },
  {
    id: 41,
    term: "Prompt cache checkpoints",
    question: "What are saved snapshots of a conversation's state called, kept so a shared prefix is not read again?",
    answers: [
      { definition: "A. Prompt cache checkpoints", details: "Saved snapshots of a conversation's state, so a shared prefix is not read again." },
      { definition: "B. Context compaction", details: "Summarizing a long conversation and continuing from the summary; locally the summary is a fresh, uncached read." },
      { definition: "C. KV streaming", details: "Keeping part of the KV cache in RAM and streaming it to the GPU on demand (Strata `--kv-resident`)." },
      { definition: "D. Attribution header", details: "A line Claude Code puts at the top of its system prompt; its per-request hash breaks local prefix caching." },
    ],
    correct: "A. Prompt cache checkpoints"
  },
  {
    id: 42,
    term: "Qwen Sparse Attention",
    question: "Which attention scheme uses an indexer to pick the ~2,048 most relevant past tokens and reads only those?",
    answers: [
      { definition: "A. Gated DeltaNet", details: "A recurrent layer type with a fixed-size state instead of a KV cache, so its cost does not grow with context." },
      { definition: "B. RoPE", details: "Rotary position embedding: encodes token positions as rotations of queries and keys." },
      { definition: "C. N-gram table", details: "Qwen4's large lookup table of token-sequence embeddings; read per token, usually kept in system RAM, not VRAM." },
      { definition: "D. Qwen Sparse Attention", details: "QSA: an indexer picks the ~2,048 most relevant past tokens; attention reads only those." },
    ],
    correct: "D. Qwen Sparse Attention"
  },
  {
    id: 43,
    term: "Reasoning effort",
    question: "Which request setting chooses how much the model thinks before answering, with levels such as low, high, xhigh or off?",
    answers: [
      { definition: "A. Temperature", details: "A sampling setting for randomness; too low can make a reasoning model loop." },
      { definition: "B. Reasoning effort", details: "A request setting for how much the model thinks before answering (e.g. low, high, xhigh, off)." },
      { definition: "C. Presence penalty", details: "A sampling setting that lowers the odds of tokens already used, to break repetition loops." },
      { definition: "D. Thinking budget", details: "A cap on reasoning tokens before the answer; 0 turns thinking off." },
    ],
    correct: "B. Reasoning effort"
  },
  {
    id: 44,
    term: "Red teaming",
    question: "What is deliberately attacking a model or system, by people or automated attackers, to find unsafe behaviour before users do?",
    answers: [
      { definition: "A. Terminal-Bench", details: "A benchmark of agent tasks solved in a terminal." },
      { definition: "B. Needle-in-a-haystack test", details: "Hide one fact in a long prompt and ask for it; checks retrieval, not reasoning." },
      { definition: "C. Red teaming", details: "Deliberately attacking a model or system, by people or automated attackers, to find unsafe behaviour before users do." },
      { definition: "D. Activation probe", details: "A small classifier that reads a model's internal activations while it works, to flag unsafe behaviour quickly." },
    ],
    correct: "C. Red teaming"
  },
  {
    id: 45,
    term: "Responses API",
    question: "Which newer OpenAI request format is the only one Codex speaks?",
    answers: [
      { definition: "A. strata_prefix", details: "A request field that pins where a shared document ends, so follow-up questions skip re-reading it." },
      { definition: "B. Attribution header", details: "A line Claude Code puts at the top of its system prompt; its per-request hash breaks local prefix caching." },
      { definition: "C. execute_code", details: "A Hermes tool that lets the model write a Python script calling other tools in one step." },
      { definition: "D. Responses API", details: "OpenAI's newer request format (`/v1/responses`); the only one Codex speaks." },
    ],
    correct: "D. Responses API"
  },
  {
    id: 46,
    term: "RoPE",
    question: "Which method encodes token positions as rotations of queries and keys?",
    answers: [
      { definition: "A. RoPE", details: "Rotary position embedding: encodes token positions as rotations of queries and keys." },
      { definition: "B. Qwen Sparse Attention", details: "QSA: an indexer picks the ~2,048 most relevant past tokens; attention reads only those." },
      { definition: "C. Native context length", details: "The context a model was trained on; going beyond it needs position stretching (YaRN)." },
      { definition: "D. YaRN", details: "Stretches RoPE positions by a factor to go past the native context; costs some quality, fixed per session." },
    ],
    correct: "A. RoPE"
  },
  {
    id: 47,
    term: "Session files",
    question: "What is it called when a conversation's full state is saved to disk and restored later, even after a restart?",
    answers: [
      { definition: "A. Conversation cache", details: "Strata's RAM store for paused conversations, so they resume without re-reading; when full, the oldest is evicted." },
      { definition: "B. Session files", details: "A conversation's full state saved to disk and restored later, even after a restart." },
      { definition: "C. Context compaction", details: "Summarizing a long conversation and continuing from the summary; locally the summary is a fresh, uncached read." },
      { definition: "D. Prompt cache checkpoints", details: "Saved snapshots of a conversation's state, so a shared prefix is not read again." },
    ],
    correct: "B. Session files"
  },
  {
    id: 48,
    term: "Shared expert",
    question: "In a Mixture of Experts model, which expert runs on every token next to the few the router picks?",
    answers: [
      { definition: "A. Drafter", details: "The small helper model in speculative decoding that guesses the next tokens for the big model to check." },
      { definition: "B. Expert cache", details: "The MoE experts kept on the GPU, the rest in RAM; its hit rate largely sets decode speed." },
      { definition: "C. Shared expert", details: "An MoE expert that runs on every token, next to the few the router picks." },
      { definition: "D. Dense model", details: "A model that uses every parameter for every token; it reads its whole weight file per token." },
    ],
    correct: "C. Shared expert"
  },
  {
    id: 49,
    term: "Speculative decoding",
    question: "A cheap draft proposes several tokens and the model checks them in one pass, giving faster output with the same result. What is this called?",
    answers: [
      { definition: "A. Speculative decoding", details: "A cheap draft proposes several tokens and the model checks them in one pass; faster decode, same output." },
      { definition: "B. MTP", details: "Multi-token prediction: an extra model head that drafts the next few tokens for speculative decoding." },
      { definition: "C. Tensor parallelism", details: "Splitting every layer's weights across several GPUs, which then exchange partial results for each token." },
      { definition: "D. Kernel fusion", details: "Merging many small GPU jobs into fewer larger ones to cut launch overhead." },
    ],
    correct: "A. Speculative decoding"
  },
  {
    id: 50,
    term: "Splash",
    question: "Which serving engine is widely used for Qwen4, especially on Apple Silicon Macs?",
    answers: [
      { definition: "A. Ollama", details: "An easy local model server built on llama.cpp; picks a default context window from the VRAM size." },
      { definition: "B. Basalt", details: "An inference engine for RTX 50 cards that runs models from its own packs, often with NVFP4 weights." },
      { definition: "C. Splash", details: "A serving engine widely used for Qwen4, especially on Apple Silicon Macs." },
      { definition: "D. Strata", details: "An inference engine for Qwen's hybrid MoE models, with expert offload and strong prompt caching." },
    ],
    correct: "C. Splash"
  },
  {
    id: 51,
    term: "Strata",
    question: "Which inference engine targets Qwen's hybrid MoE models, with expert offload and strong prompt caching?",
    answers: [
      { definition: "A. Splash", details: "A serving engine widely used for Qwen4, especially on Apple Silicon Macs." },
      { definition: "B. Basalt", details: "An inference engine for RTX 50 cards that runs models from its own packs, often with NVFP4 weights." },
      { definition: "C. Ollama", details: "An easy local model server built on llama.cpp; picks a default context window from the VRAM size." },
      { definition: "D. Strata", details: "An inference engine for Qwen's hybrid MoE models, with expert offload and strong prompt caching." },
    ],
    correct: "D. Strata"
  },
  {
    id: 52,
    term: "strata_prefix",
    question: "Which request field pins where a shared document ends, so follow-up questions skip re-reading it?",
    answers: [
      { definition: "A. Attribution header", details: "A line Claude Code puts at the top of its system prompt; its per-request hash breaks local prefix caching." },
      { definition: "B. strata_prefix", details: "A request field that pins where a shared document ends, so follow-up questions skip re-reading it." },
      { definition: "C. Prompt cache checkpoints", details: "Saved snapshots of a conversation's state, so a shared prefix is not read again." },
      { definition: "D. Session files", details: "A conversation's full state saved to disk and restored later, even after a restart." },
    ],
    correct: "B. strata_prefix"
  },
  {
    id: 53,
    term: "Temperature",
    question: "Which sampling setting controls randomness, and can make a reasoning model loop when set too low?",
    answers: [
      { definition: "A. Top-k and top-p", details: "Sampling limits: pick only from the k most likely tokens, or from the smallest set whose probabilities add up to p." },
      { definition: "B. Thinking budget", details: "A cap on reasoning tokens before the answer; 0 turns thinking off." },
      { definition: "C. Presence penalty", details: "A sampling setting that lowers the odds of tokens already used, to break repetition loops." },
      { definition: "D. Temperature", details: "A sampling setting for randomness; too low can make a reasoning model loop." },
    ],
    correct: "D. Temperature"
  },
  {
    id: 54,
    term: "Tensor parallelism",
    question: "What is splitting every layer's weights across several GPUs, which then exchange partial results for each token, called?",
    answers: [
      { definition: "A. Tensor parallelism", details: "Splitting every layer's weights across several GPUs, which then exchange partial results for each token." },
      { definition: "B. P2P", details: "Peer-to-peer: two GPUs copying memory directly to each other instead of through the host's RAM." },
      { definition: "C. Parallel slots", details: "Requests a server handles at once; llama.cpp splits the configured context between them." },
      { definition: "D. Kernel fusion", details: "Merging many small GPU jobs into fewer larger ones to cut launch overhead." },
    ],
    correct: "A. Tensor parallelism"
  },
  {
    id: 55,
    term: "Terminal-Bench",
    question: "Which benchmark consists of agent tasks solved in a terminal?",
    answers: [
      { definition: "A. Needle-in-a-haystack test", details: "Hide one fact in a long prompt and ask for it; checks retrieval, not reasoning." },
      { definition: "B. Top-1 agreement", details: "How often a quantized model picks the same next token as full precision; a cheap quality proxy." },
      { definition: "C. Terminal-Bench", details: "A benchmark of agent tasks solved in a terminal." },
      { definition: "D. Red teaming", details: "Deliberately attacking a model or system, by people or automated attackers, to find unsafe behaviour before users do." },
    ],
    correct: "C. Terminal-Bench"
  },
  {
    id: 56,
    term: "Thinking budget",
    question: "Which setting caps the reasoning tokens before the answer, where 0 turns thinking off?",
    answers: [
      { definition: "A. Presence penalty", details: "A sampling setting that lowers the odds of tokens already used, to break repetition loops." },
      { definition: "B. Thinking budget", details: "A cap on reasoning tokens before the answer; 0 turns thinking off." },
      { definition: "C. Reasoning effort", details: "A request setting for how much the model thinks before answering (e.g. low, high, xhigh, off)." },
      { definition: "D. Temperature", details: "A sampling setting for randomness; too low can make a reasoning model loop." },
    ],
    correct: "B. Thinking budget"
  },
  {
    id: 57,
    term: "Top-1 agreement",
    question: "Which cheap quality proxy measures how often a quantized model picks the same next token as full precision?",
    answers: [
      { definition: "A. Terminal-Bench", details: "A benchmark of agent tasks solved in a terminal." },
      { definition: "B. Top-k and top-p", details: "Sampling limits: pick only from the k most likely tokens, or from the smallest set whose probabilities add up to p." },
      { definition: "C. Needle-in-a-haystack test", details: "Hide one fact in a long prompt and ask for it; checks retrieval, not reasoning." },
      { definition: "D. Top-1 agreement", details: "How often a quantized model picks the same next token as full precision; a cheap quality proxy." },
    ],
    correct: "D. Top-1 agreement"
  },
  {
    id: 58,
    term: "Top-k and top-p",
    question: "Which pair of sampling limits keeps only a fixed number of the most likely tokens, or the smallest set whose probabilities reach a threshold?",
    answers: [
      { definition: "A. Presence penalty", details: "A sampling setting that lowers the odds of tokens already used, to break repetition loops." },
      { definition: "B. Top-1 agreement", details: "How often a quantized model picks the same next token as full precision; a cheap quality proxy." },
      { definition: "C. Top-k and top-p", details: "Sampling limits: pick only from the k most likely tokens, or from the smallest set whose probabilities add up to p." },
      { definition: "D. Temperature", details: "A sampling setting for randomness; too low can make a reasoning model loop." },
    ],
    correct: "C. Top-k and top-p"
  },
  {
    id: 59,
    term: "TTFT",
    question: "Which metric is the wait before output starts, at long context mostly spent reading the prompt?",
    answers: [
      { definition: "A. Head-of-line blocking", details: "One long request holding up all others; fixed by reading prompts in chunks (vLLM chunked prefill)." },
      { definition: "B. TTFT", details: "Time to first token: the wait before output starts; at long context it is mostly prefill." },
      { definition: "C. Prefill", details: "Reading the whole prompt before the first output token; compute bound, dominates at long context." },
      { definition: "D. Decode", details: "Writing the answer token by token; limited by memory bandwidth, measured in output t/s." },
    ],
    correct: "B. TTFT"
  },
  {
    id: 60,
    term: "Unsloth Dynamic quants",
    question: "Which GGUF files keep sensitive tensors at higher precision than the base type?",
    answers: [
      { definition: "A. Unsloth Dynamic quants", details: "UD-…: GGUF files that keep sensitive tensors at higher precision than the base type." },
      { definition: "B. I-quants", details: "llama.cpp quant types named IQ (IQ2_XXS, IQ3_XXS, IQ4_NL) that use an importance matrix to keep accuracy at few bits." },
      { definition: "C. NVFP4", details: "NVIDIA 4-bit floating point: a weight format with a scale per 16 values that Blackwell tensor cores run directly." },
      { definition: "D. Top-1 agreement", details: "How often a quantized model picks the same next token as full precision; a cheap quality proxy." },
    ],
    correct: "A. Unsloth Dynamic quants"
  },
  {
    id: 61,
    term: "YaRN",
    question: "Which method stretches RoPE positions by a factor to go past the native context, costing some quality and fixed per session?",
    answers: [
      { definition: "A. Native context length", details: "The context a model was trained on; going beyond it needs position stretching (YaRN)." },
      { definition: "B. YaRN", details: "Stretches RoPE positions by a factor to go past the native context; costs some quality, fixed per session." },
      { definition: "C. RoPE", details: "Rotary position embedding: encodes token positions as rotations of queries and keys." },
      { definition: "D. Qwen Sparse Attention", details: "QSA: an indexer picks the ~2,048 most relevant past tokens; attention reads only those." },
    ],
    correct: "B. YaRN"
  },
];
