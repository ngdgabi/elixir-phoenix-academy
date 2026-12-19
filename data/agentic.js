window.ACADEMY_BLUEPRINTS = [
  {
    "id": "bp-1-otp-agent-supervisor",
    "tag": "OTP SUPERVISOR",
    "tier": "free",
    "title": {
      "hu": "Önjavító OTP Multi-Agent Felügyeleti Fa",
      "en": "Self-Healing OTP Multi-Agent Supervision Tree",
      "zh": "自愈 OTP 多智能体监督树"
    },
    "summary": {
      "hu": "Registry + DynamicSupervisor + Task.Supervisor alapú hibatűrő ágens-futási környezet.",
      "en": "Fault-tolerant agent runtime combining Registry, DynamicSupervisor, and Task.Supervisor.",
      "zh": "融合 Registry、DynamicSupervisor 与 Task.Supervisor 的高可用智能体运行时。"
    },
    "manifest": "# mix.exs\ndefp deps do\n  [\n    {:req, \"~> 0.5\"},\n    {:ecto_sql, \"~> 3.12\"},\n    {:postgrex, \"~> 0.19\"},\n    {:oban, \"~> 2.19\"},\n    {:mox, \"~> 1.2\", only: :test}\n  ]\nend",
    "code": "# lib/agent_supervisor.ex\ndefmodule Academy.AgentSupervisor do\n  use Supervisor\n\n  def start_link(opts), do: Supervisor.start_link(__MODULE__, opts, name: __MODULE__)\n\n  @impl true\n  def init(_opts) do\n    children = [\n      {Registry, keys: :unique, name: Academy.AgentRegistry},\n      {Task.Supervisor, name: Academy.ToolTasks},\n      {DynamicSupervisor, strategy: :one_for_one, name: Academy.AgentPool}\n    ]\n    Supervisor.init(children, strategy: :rest_for_one)\n  end\nend",
    "agentsMd": "# AGENTS.md — Elixir & Phoenix Rules\n- Never use `String.to_atom/1` on dynamic IDs; always use `Registry`.\n- Distinguish `nil` (offline) from `0` explicitly with `is_nil/1`.\n- Verify every edit with: `mix compile --warnings-as-errors && mix test`.",
    "flow": {
      "hu": [
        "1. Registry indul el elsőként (O(1) UUID címzés)",
        "2. Task.Supervisor biztosítja a crash-izolált tool futtatást",
        "3. DynamicSupervisor elindítja a felhasználói ágenseket",
        "4. Bármely hiba `:one_for_one` izoláltan újraindul"
      ],
      "en": [
        "1. Registry boots first for O(1) UUID process lookup",
        "2. Task.Supervisor isolates external tool/LLM calls",
        "3. DynamicSupervisor spawns per-session agent actors",
        "4. Any crash restarts cleanly under `:one_for_one`"
      ],
      "zh": [
        "1. 优先启动 Registry 提供 O(1) UUID 进程寻址",
        "2. Task.Supervisor 隔离外部工具与大模型调用",
        "3. DynamicSupervisor 动态拉起会话级智能体 Actor",
        "4. 任意单点崩溃在 `:one_for_one` 下毫秒自愈"
      ]
    }
  },
  {
    "id": "bp-2-mcp-native-json",
    "tag": "MCP SERVER",
    "tier": "free",
    "title": {
      "hu": "Zero-Dependency Elixir 1.18 MCP Szerver",
      "en": "Zero-Dependency Elixir 1.18 MCP Stdio Server",
      "zh": "零依赖 Elixir 1.18 原生 MCP 服务器"
    },
    "summary": {
      "hu": "Elixir 1.18 natív `JSON` + mintaillesztéses JSON-RPC 2.0 MCP szerver Ecto validációval.",
      "en": "Native Elixir 1.18 `JSON` MCP server with pattern-matched JSON-RPC 2.0 dispatch.",
      "zh": "基于 Elixir 1.18 原生 `JSON` 模块与模式匹配分发的标准 MCP 服务器。"
    },
    "manifest": "# mix.exs\ndef project do\n  [\n    app: :mcp_weather,\n    version: \"1.0.0\",\n    elixir: \"~> 1.18\",\n    aliases: [check: [\"format --check-formatted\", \"compile --warnings-as-errors\", \"test\"]]\n  ]\nend",
    "code": "# lib/agent_supervisor.ex (mcp_stdio.ex)\ndefmodule McpStdio do\n  def loop do\n    case IO.read(:stdio, :line) do\n      :eof -> :ok\n      line ->\n        with {:ok, req} <- JSON.decode(line),\n             resp <- handle(req) do\n          IO.puts(JSON.encode!(resp))\n        end\n        loop()\n    end\n  end\n\n  defp handle(%{\"id\" => id, \"method\" => \"tools/list\"}),\n    do: %{jsonrpc: \"2.0\", id: id, result: %{tools: [%{name: \"weather_report\"}]}}\nend",
    "agentsMd": "# AGENTS.md — MCP Server Contract\n- Use Elixir 1.18 built-in `JSON` for wire encoding.\n- Validate every tool argument via `Ecto.Changeset` before execution.\n- Never write debug logs to stdout (stdout is reserved for JSON-RPC frames); log to stderr.",
    "flow": {
      "hu": [
        "1. Farokrekurzív `IO.read(:stdio, :line)` ciklus",
        "2. Natív `JSON.decode/1` parszolás",
        "3. Mintaillesztett `tools/list` / `tools/call` végrehajtás",
        "4. `JSON.encode!/1` válasz stdout-on, hibanaplók stderr-en"
      ],
      "en": [
        "1. Tail-recursive `IO.read(:stdio, :line)` loop",
        "2. Native `JSON.decode/1` frame parsing",
        "3. Pattern-matched `tools/list` & `tools/call` dispatch",
        "4. Emit `JSON.encode!/1` reply on stdout (logs on stderr)"
      ],
      "zh": [
        "1. 尾递归读取 stdio JSON-RPC 行帧",
        "2. 原生 `JSON.decode/1` 零依赖解析",
        "3. 模式匹配分发 `tools/list` 与 `tools/call`",
        "4. stdout 输出规范响应，日志严格走 stderr"
      ]
    }
  },
  {
    "id": "bp-3-liveview-streaming-console",
    "tag": "LIVEVIEW AI UI",
    "tier": "free",
    "title": {
      "hu": "Valós idejű LiveView Ágens Konzol (Streams + Async)",
      "en": "Real-Time LiveView Agent Console (Streams + Async)",
      "zh": "实时 LiveView 智能体控制台（Streams + Async）"
    },
    "summary": {
      "hu": "O(1) memóriás üzenet-stream, nem blokkoló `start_async` és élő token streaming nulla React kóddal.",
      "en": "O(1)-RAM message streams, non-blocking `start_async`, and live token streaming with zero SPA boilerplate.",
      "zh": "O(1) 内存消息流、非阻塞 `start_async` 与零前端框架实时 Token 流。"
    },
    "manifest": "# mix.exs\ndefp deps do\n  [\n    {:phoenix, \"~> 1.7.18\"},\n    {:phoenix_live_view, \"~> 1.0\"},\n    {:req, \"~> 0.5\"}\n  ]\nend",
    "code": "# lib/agent_supervisor.ex (console_live.ex)\ndefmodule ConsoleLive do\n  use Phoenix.LiveView\n  def mount(_, _, s), do: {:ok, s |> assign(streaming: false) |> stream(:msgs, [])}\n  def handle_event(\"send\", %{\"q\" => q}, s) do\n    lv = self()\n    {:noreply,\n     s |> assign(streaming: true)\n       |> stream_insert(:msgs, %{id: \"u-#{System.unique_integer()}\", text: q})\n       |> start_async(:agent, fn -> AgentRunner.stream(q, lv) end)}\n  end\n  def handle_info({:llm_chunk, c}, s), do: {:noreply, push_event(s, \"chunk\", %{text: c})}\n  def handle_async(:agent, _res, s), do: {:noreply, assign(s, streaming: false)}\nend",
    "agentsMd": "# AGENTS.md — LiveView Guidelines\n- Always use `stream/3` for unbounded chat/log lists.\n- Never call blocking HTTP/LLM I/O inside `mount/3` or `handle_event/3`; use `start_async/3`.\n- Guard PubSub subscriptions with `if connected?(socket)`.",
    "flow": {
      "hu": [
        "1. Felhasználó üzenetet küld WebSocketen",
        "2. `stream_insert` O(1) RAM-mal frissíti a DOM-ot",
        "3. `start_async` elindítja a streaming LLM taskot",
        "4. Minden token élőben érkezik `handle_info`-n keresztül"
      ],
      "en": [
        "1. User submits prompt over LiveView WebSocket",
        "2. `stream_insert` updates DOM in O(1) server RAM",
        "3. `start_async` runs streaming LLM off-process",
        "4. Tokens stream live via `handle_info` with instant cancel"
      ],
      "zh": [
        "1. 用户通过 LiveView WebSocket 提交提问",
        "2. `stream_insert` 以 O(1) 内存刷新 DOM",
        "3. `start_async` 异步启动流式大模型任务",
        "4. Token 经 `handle_info` 毫秒级实时推送且支持随时中断"
      ]
    }
  },
  {
    "id": "bp-4-pro-local-bumblebee-rag",
    "tag": "PRO · LOCAL RAG",
    "tier": "pro",
    "title": {
      "hu": "[PRO] 100% Helyi Bumblebee + Pgvector RAG Motor",
      "en": "[PRO] 100% Local Bumblebee + Pgvector RAG Engine",
      "zh": "[PRO] 全栈本地 Bumblebee + Pgvector RAG 引擎"
    },
    "summary": {
      "hu": "OTP felügyelt `Nx.Serving` dinamikus batchinggel, EXLA gyorsítással és bérlő-izolált `Pgvector` kereséssel.",
      "en": "OTP-supervised `Nx.Serving` with dynamic batching, EXLA acceleration, and tenant-scoped `Pgvector`.",
      "zh": "OTP 监督下的 `Nx.Serving` 动态组批、EXLA 加速与多租户 `Pgvector` 检索。"
    },
    "manifest": "# mix.exs\ndefp deps do\n  [\n    {:nx, \"~> 0.9\"},\n    {:exla, \"~> 0.9\"},\n    {:bumblebee, \"~> 0.6\"},\n    {:pgvector, \"~> 0.3\"}\n  ]\nend",
    "code": "# lib/agent_supervisor.ex (local_rag.ex)\ndefmodule LocalRAG do\n  import Ecto.Query\n  import Pgvector.Ecto.Query\n  def search(tenant_id, query, k \\\\ 5) do\n    %{embedding: t} = Nx.Serving.batched_run(Academy.Embedder, query)\n    vec = Pgvector.new(Nx.to_flat_list(t))\n    from(c in Chunk, where: c.tenant_id == ^tenant_id, order_by: cosine_distance(c.embedding, ^vec), limit: ^k)\n    |> Repo.all()\n  end\nend",
    "agentsMd": "# AGENTS.md — Local RAG\n- Always include `where: c.tenant_id == ^tenant_id` on every vector query.\n- Pre-compile `Nx.Serving` with fixed `batch_size` and `sequence_length` at boot.\n- Run `mix compile --warnings-as-errors && mix test` before deploy.",
    "flow": {
      "hu": [
        "1. `Nx.Serving` elindul a Supervisor fában (EXLA)",
        "2. Párhuzamos kérdések dinamikus kötegbe állnak",
        "3. `Pgvector` HNSW index visszaadja a bérlői Top-K-t",
        "4. Hitelesített idézetek mennek a válasz-generátorba"
      ],
      "en": [
        "1. `Nx.Serving` boots inside the OTP Supervisor tree",
        "2. Concurrent queries auto-batch on CPU/GPU",
        "3. `Pgvector` HNSW fetches tenant-isolated Top-K",
        "4. Grounded citations feed straight into the agent reply"
      ],
      "zh": [
        "1. `Nx.Serving` 随 OTP 监督树启动并预编译",
        "2. 并发查询自动动态组批计算向量",
        "3. `Pgvector` HNSW 返回租户隔离 Top-K",
        "4. 携带精确引文送入回答生成器"
      ]
    }
  },
  {
    "id": "bp-5-pro-ast-repo-auditor",
    "tag": "PRO · REPO AUDITOR",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Autonóm AST Repo Auditor & Self-Healing Verifier",
      "en": "[PRO] Autonomous AST Repo Auditor & Self-Healing Loop",
      "zh": "[PRO] 自主 Elixir AST 仓库审计与自修复闭环"
    },
    "summary": {
      "hu": "Párhuzamos `Code.string_to_quoted` AST biztonsági audit + sandboxolt `max_heap_size` + `mix test` PR kapu.",
      "en": "Parallel AST security auditor with `max_heap_size` sandboxing and `mix test` PR verification.",
      "zh": "并发 AST 安全扫描、`max_heap_size` 内存沙箱与 `mix test` 闭环 PR 门禁。"
    },
    "manifest": "# mix.exs — Verification Gate\ndefp aliases do\n  [check: [\"format --check-formatted\", \"compile --warnings-as-errors\", \"test\"]]\nend",
    "code": "# lib/agent_supervisor.ex (repo_auditor.ex)\ndefmodule AutonomousAuditor do\n  def scan_repo(root) do\n    Path.wildcard(Path.join(root, \"lib/**/*.ex\"))\n    |> Task.Supervisor.async_stream_nolink(Academy.ToolTasks, &RepoAuditor.audit_file/1, max_concurrency: 8, timeout: 5_000)\n    |> Enum.flat_map(fn {:ok, hits} -> hits; _ -> [] end)\n  end\nend",
    "agentsMd": "# AGENTS.md — Autonomous Repo Auditor\n- Flag `String.to_atom/1`, `System.shell/1`, and missing `connected?(socket)` via AST walk.\n- Isolate untrusted runs with `Process.flag(:max_heap_size, ...)`.\n- Block merge until `mix compile --warnings-as-errors && mix test` exits 0.",
    "flow": {
      "hu": [
        "1. `Path.wildcard` begyűjti az összes `.ex` fájlt",
        "2. `Task.Supervisor.async_stream_nolink` 8 magon AST-auditál",
        "3. Találatokból önjavító patch készül `Registry`/`System.cmd`-re",
        "4. `mix compile --warnings-as-errors && mix test` hitelesíti a PR-t"
      ],
      "en": [
        "1. Collect all `.ex` files across the repository",
        "2. Parallel AST scan across 8 cores via `async_stream_nolink`",
        "3. Self-healing agent patches unsafe patterns cleanly",
        "4. Gate PR on `mix compile --warnings-as-errors && mix test`"
      ],
      "zh": [
        "1. 收集仓库全部 `.ex` 源文件",
        "2. 经 `async_stream_nolink` 8 核并发执行 AST 扫描",
        "3. 自修复智能体将高危写法重构为安全范式",
        "4. 以 `mix compile --warnings-as-errors && mix test` 门禁放行 PR"
      ]
    }
  }
];
