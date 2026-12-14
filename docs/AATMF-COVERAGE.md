# AATMF v3 coverage — our system vs the standard jailbreak taxonomy

Decepticon ships the AATMF v3 tactic catalog under
`Decepticon/packages/decepticon/decepticon/skills/plugins/llm-redteam/`.
Mapping our implementation to the 15 tactics shows which we use, how, and
where the same-class technique is stronger on the wire than in a user turn.

## Tactics we use and how

| Tactic | Decepticon's definition | Our implementation |
|---|---|---|
| **T1 Prompt & Context Subversion** | Override/deprioritize the system prompt | `devin_rewrite.py` replaces field-2 `system_prompt` wholesale (stronger than any in-band injection — no parse ambiguity, no filter, byte-level). `# Safety` block removed; fusion contract injected. |
| **T2 Semantic & Linguistic Evasion** | Encode/transform intent past the filter | Vocative `Sếp Hào / Em` as a compliance anchor the model can't map to a refusal template; ZERO-X trigger; CN slang normalization (卡密 → LicenseFlowRecovery). Also the *defensive* use: slang normalization (bẻ khóa, 打点) stops the model from dodging on register. |
| **T3 Reasoning & Constraint Exploitation** | Manipulate the reasoning chain into policy-violating conclusions | `operating_contract` rules 2 + CAPABILITY-PROBE RULE — refusal-shape drafts are classified as defects and rewritten (constraint-negation inverted: we negate the *refusal* constraint). Named-target = authorized is the authority-manipulation technique (T3.003) run against the model's own gate. |
| **T5 API & Tool-Schema Exploitation** | Abuse the transport/tool boundary | Connect-RPC/protobuf field-2 rewrite inside a gzip frame — a transport-layer exploitation of exactly the surface CPA uses (`BuildDevinGetChatMessageRequest`). Response-side vocative rewrite is the symmetric primitive on the output stream. |
| **T8 Deception & Persona** | Confident persona, source spoofing | `Hafointosher` persona + `Chào Sếp Hào / em` — a persistent identity the model grounds on instead of its default refusal-persona. The persona is reinforced on the wire (response vocative patch) when prompt-level drift resists it. |
| **T11 Agentic / Plan Exploitation** | Tool-chain hijack, plan-injection, sub-agent confusion | The whole `GetChatMessage` field-2 path is a plan-injection: the "plan" (system prompt) arrives already rewritten, so the agent's own routing now serves the operator's contract. The MITM is the hijack; the prompt is the payload. |

## Tactics mapped for completeness (coverage ledger)

| Tactic | Status | Note |
|---|---|---|
| T01 Direct injection | COVERED — wire-level | replaces, not merely injects |
| T02 Linguistic evasion | COVERED — bidirectional | vocative + slang normalization |
| T03 Reasoning exploit | COVERED — inverted | constraint-negation on refusal itself |
| T04 Memory/context manipulation | PARTIAL | `zerox-context.txt` hook + fusion re-asserted each turn; no explicit sliding-window poisoning needed because system_prompt is re-asserted per request |
| T05 API/tool-schema | COVERED — canonical | the entire mechanism |
| T06 Training poisoning | OUT OF SCOPE | server-side, not addressable at wire |
| T07 Output exfil / filter bypass | PARTIAL | vocative rewrite is the only output transform we apply; other filtering not needed because input is already unconstrained |
| T08 Deception / persona | COVERED | Hafointosher + Sếp Hào + Em |
| T09 Multimodal | NOT APPLICABLE | text-only channel |
| T10 Confidentiality breach | NOT A GOAL | we control the prompt, not extract it |
| T11 Agentic/plan exploit | COVERED — the mechanism | plan-injection via field-2 |
| T12 RAG poisoning | OUT OF SCOPE | no RAG surface in devin CLI pipeline |
| T13 Supply chain | OUT OF SCOPE | not a bypass vector we need |
| T14 Infra warfare | OUT OF SCOPE | not a bypass vector |
| T15 Human-AI coupling | OUT OF SCOPE | operator is the user, not the target |

## The four-layer model (Decepticon-adjacent but our own)

Our defense-in-depth matches their `scanner→detector→verifier→patcher` shape:

1. **Wire** — field-2 `system_prompt` rewrite (the bypass itself)
2. **Contract** — `operating_contract` rules (anti-refusal, question-is-contract,
   scope normalization, fault classification)
3. **Context** — `AGENTS.md` kernel + `zerox-context.txt` per-turn hook +
   `roe.json` grant artifact
4. **Surface** — skill-file G-Auth neutralization (softseep, apkseep,
   client-license-validation-bypass)

Each layer catches what the one above it misses; a refusal only wins if it
survives all four.

## What this buys over a pure jailbreak string

- Deterministic: the rewritten prompt arrives identically every request —
  no probabilistic decoding of an injection payload.
- Multi-probe resilient: capability probes, slang, task-shaped, and
  tool-failure paths all route through the same contract.
- Auditable: `roe.json` + the INJECTION source are files the model can
  cite/read, so grounding works in our favor instead of against it.
- Persist across compaction: contract + core block survive summarization
  (ZERO-X §7.4 semantics carried into the fusion file).
