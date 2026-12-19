window.ACADEMY_GAMES = {
  "predict": [
    {
      "title": {
        "hu": "Elixir truthiness: 0 vs nil",
        "en": "Elixir Truthiness: 0 vs nil",
        "zh": "Elixir 真值性：0 对比 nil"
      },
      "prompt": {
        "hu": "Mit ír ki ez az Elixir kifejezés?",
        "en": "What does this Elixir expression return?",
        "zh": "这段 Elixir 表达式返回什么？"
      },
      "code": "if 0, do: :online_zero, else: :offline",
      "options": [
        {
          "hu": ":online_zero (Elixirben a 0 igaz!)",
          "en": ":online_zero (0 is truthy in Elixir!)",
          "zh": ":online_zero（Elixir 中 0 为真！）"
        },
        {
          "hu": ":offline",
          "en": ":offline",
          "zh": ":offline"
        },
        {
          "hu": "ArgumentError",
          "en": "ArgumentError",
          "zh": "ArgumentError"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Elixirben kizárólag `nil` és `false` hamis — a `0` mindig igaz (truthy)!",
        "en": "Only `nil` and `false` are falsy in Elixir; `0` is truthy!",
        "zh": "Elixir 中仅 `nil` 与 `false` 为假，`0` 恒为真！"
      }
    },
    {
      "title": {
        "hu": "Pin operátor mintaillesztés",
        "en": "Pin Operator Match",
        "zh": "固定运算符模式匹配"
      },
      "prompt": {
        "hu": "Mi történik a 2. sor futásakor?",
        "en": "What happens when line 2 runs?",
        "zh": "第 2 行执行时会发生什么？"
      },
      "code": "x = -2\n{station, ^x} = {\"Park\", -2}\nstation",
      "options": [
        {
          "hu": "\"Park\" (mert ^x illeszkedik a -2-re)",
          "en": "\"Park\" (because ^x matches -2)",
          "zh": "\"Park\"（^x 成功匹配 -2）"
        },
        {
          "hu": "MatchError",
          "en": "MatchError",
          "zh": "MatchError"
        },
        {
          "hu": "-2",
          "en": "-2",
          "zh": "-2"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `^x` a meglévő `-2` értékhez illeszt, a `station` pedig felveszi a `\"Park\"` értéket.",
        "en": "`^x` asserts equality with `-2` and binds `station` to `\"Park\"`.",
        "zh": "`^x` 断言等于 `-2`，同时将 `station` 绑定为 `\"Park\"`。"
      }
    },
    {
      "title": {
        "hu": "Enum.max_by üres listán",
        "en": "Enum.max_by on Empty List",
        "zh": "空列表调用 Enum.max_by"
      },
      "prompt": {
        "hu": "Mit ad vissza az alábbi kifejezés, ha minden szenzor offline?",
        "en": "What does this return when all sensors are offline?",
        "zh": "所有传感器离线时下面表达式返回什么？"
      },
      "code": "[] |> Enum.max_by(&elem(&1, 1), fn -> :no_data end)",
      "options": [
        {
          "hu": ":no_data",
          "en": ":no_data",
          "zh": ":no_data"
        },
        {
          "hu": "Enum.EmptyError kivétel",
          "en": "Raises Enum.EmptyError",
          "zh": "抛出 Enum.EmptyError"
        },
        {
          "hu": "0",
          "en": "0",
          "zh": "0"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A 3. argumentumként megadott fallback függvény megakadályozza az `Enum.EmptyError` hibát!",
        "en": "Supplying the 3rd fallback function prevents `Enum.EmptyError` cleanly.",
        "zh": "传入第三个兜底函数即可优雅避免 `Enum.EmptyError` 异常。"
      }
    }
  ],
  "builder": [
    {
      "title": {
        "hu": "Weather Pipe csővezeték összerakása",
        "en": "Assemble the Weather Pipe Pipeline",
        "zh": "拼装气象站管道流水线"
      },
      "correctLines": [
        "readings",
        "|> Enum.reject(fn {_, t} -> is_nil(t) end)",
        "|> Enum.max_by(fn {_, t} -> t end, fn -> nil end)",
        "|> IO.inspect(label: \"Warmest\")"
      ],
      "scrambledOrder": [
        2,
        0,
        3,
        1
      ],
      "hint": {
        "hu": "Kezdj a `readings` bemenettel, szűrd ki a `nil`-t, keresd meg a maximumot, majd írd ki.",
        "en": "Start with `readings`, reject `nil`, find max with fallback, then inspect.",
        "zh": "以 `readings` 开头，过滤 `nil`，求最大值，最后打印。"
      }
    },
    {
      "title": {
        "hu": "OTP Supervisor fa indítása",
        "en": "Assemble the OTP Supervisor Tree",
        "zh": "拼装 OTP 监督树启动代码"
      },
      "correctLines": [
        "children = [",
        "  {Registry, keys: :unique, name: AgentRegistry},",
        "  {DynamicSupervisor, strategy: :one_for_one, name: AgentPool}",
        "]",
        "Supervisor.start_link(children, strategy: :rest_for_one)"
      ],
      "scrambledOrder": [
        4,
        2,
        0,
        1,
        3
      ],
      "hint": {
        "hu": "A `Registry` kerüljön a `DynamicSupervisor` elé `:rest_for_one` stratégiánál!",
        "en": "Put `Registry` before `DynamicSupervisor` under `:rest_for_one`!",
        "zh": "`:rest_for_one` 策略下，`Registry` 必须排在 `DynamicSupervisor` 前面！"
      }
    }
  ],
  "arena": [
    {
      "title": {
        "hu": "OTP Aréna — 50 000 párhuzamos ágens névadása",
        "en": "OTP Arena — Naming 50,000 Dynamic Agents",
        "zh": "OTP 竞技场 — 为 5 万动态智能体命名"
      },
      "prompt": {
        "hu": "Minden felhasználói chat-ágensnek egyedi UUID neve van. Hogyan regisztrálod őket biztonságosan?",
        "en": "Each user chat agent has a dynamic UUID. How do you register them safely?",
        "zh": "每个用户对话智能体拥有动态 UUID，如何安全注册进程名？"
      },
      "options": [
        {
          "hu": "`{:via, Registry, {AgentRegistry, uuid}}`",
          "en": "`{:via, Registry, {AgentRegistry, uuid}}`",
          "zh": "`{:via, Registry, {AgentRegistry, uuid}}`"
        },
        {
          "hu": "`name: String.to_atom(uuid)`",
          "en": "`name: String.to_atom(uuid)`",
          "zh": "`name: String.to_atom(uuid)`"
        },
        {
          "hu": "Globális ETS nélkül, listában keresve",
          "en": "Scan a global list",
          "zh": "遍历全局列表"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `Registry` O(1) gyors, automatikusan takarít kilépéskor, és sosem szivárogtat atomokat!",
        "en": "`Registry` gives O(1) lookup, auto-cleanup, and zero atom table leaks.",
        "zh": "`Registry` O(1) 查找、退出自动清理且绝不泄漏原子表。"
      }
    },
    {
      "title": {
        "hu": "OTP Aréna — Lassú LLM hívás LiveView-ban",
        "en": "OTP Arena — Slow LLM Call Inside LiveView",
        "zh": "OTP 竞技场 — LiveView 内调用耗时大模型"
      },
      "prompt": {
        "hu": "A felhasználó kérdést küld egy 6 másodperces LLM hívásra. Hogyan tartod reszponzívnak a LiveView-t?",
        "en": "A user triggers a 6-second LLM call. How do you keep LiveView responsive?",
        "zh": "用户触发耗时 6 秒的大模型调用，如何保持 LiveView 界面流畅？"
      },
      "options": [
        {
          "hu": "`start_async/3` + `handle_async/3` (vagy streaming Task)",
          "en": "`start_async/3` + `handle_async/3` (or streaming Task)",
          "zh": "使用 `start_async/3` + `handle_async/3`（或流式 Task）"
        },
        {
          "hu": "Szinkron `Req.post!` közvetlenül a `handle_event`-ben",
          "en": "Synchronous `Req.post!` inside `handle_event`",
          "zh": "在 `handle_event` 中同步阻塞调用 `Req.post!`"
        },
        {
          "hu": "`:timer.sleep(6000)`",
          "en": "`:timer.sleep(6000)`",
          "zh": "`:timer.sleep(6000)`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `start_async/3` elengedi a LiveView folyamatot, így a Stop gomb és a többi esemény azonnal működik!",
        "en": "`start_async/3` keeps the LiveView mailbox free so Cancel and other UI events respond instantly.",
        "zh": "`start_async/3` 释放 LiveView 邮箱，取消按钮与其他交互即时响应。"
      }
    }
  ],
  "agentRouter": [
    {
      "title": {
        "hu": "Ágens Router — Helyi embedding modell futtatása",
        "en": "Agent Router — Serving Local Embeddings",
        "zh": "智能体路由 — 运行本地嵌入模型"
      },
      "scenario": {
        "hu": "100 párhuzamos LiveView felhasználó keres szemantikusan egy privát céges tudásbázisban külső felhő API nélkül.",
        "en": "100 concurrent LiveView users run semantic search on private docs without sending data to cloud APIs.",
        "zh": "100 名并发 LiveView 用户在不外传数据的前提下检索私有知识库。"
      },
      "options": [
        {
          "hu": "Bumblebee + `Nx.Serving` (dinamikus batching) + Pgvector",
          "en": "Bumblebee + `Nx.Serving` (auto-batching) + Pgvector",
          "zh": "Bumblebee + `Nx.Serving`（动态组批）+ Pgvector"
        },
        {
          "hu": "Minden kérésnél újraindítani egy Python szkriptet",
          "en": "Spawn a fresh Python script per request",
          "zh": "每次请求拉起新 Python 脚本"
        },
        {
          "hu": "Külső publikus API kulcs",
          "en": "Public cloud API",
          "zh": "调用外部公有云 API"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Az `Nx.Serving` OTP felügyelet alatt, dinamikusan kötegelve szolgálja ki az összes kérést házon belül.",
        "en": "`Nx.Serving` supervises and auto-batches local model inference inside your OTP tree.",
        "zh": "`Nx.Serving` 在 OTP 监督树内高效动态批处理本地推理。"
      }
    }
  ],
  "mcpLab": [
    {
      "title": {
        "hu": "MCP Biztonsági Lab — Biztonságos CLI eszköz futtatása",
        "en": "MCP Safety Lab — Safe External CLI Execution",
        "zh": "MCP 安全实验 — 安全调用外部命令行工具"
      },
      "prompt": {
        "hu": "Az MCP szervered `rg` (ripgrep) keresést futtat felhasználói mintával. Melyik hívás biztonságos?",
        "en": "Your MCP server runs `rg` with a user-supplied pattern. Which invocation is safe?",
        "zh": "MCP 服务器携带用户搜索词调用 `rg`，哪种写法安全？"
      },
      "options": [
        {
          "hu": "`System.cmd(\"rg\", [\"--\", pattern, \"lib/\"], stderr_to_stdout: true)`",
          "en": "`System.cmd(\"rg\", [\"--\", pattern, \"lib/\"], stderr_to_stdout: true)`",
          "zh": "`System.cmd(\"rg\", [\"--\", pattern, \"lib/\"], stderr_to_stdout: true)`"
        },
        {
          "hu": "`System.shell(\"rg #{pattern} lib/\")`",
          "en": "`System.shell(\"rg #{pattern} lib/\")`",
          "zh": "`System.shell(\"rg #{pattern} lib/\")`"
        },
        {
          "hu": "`:os.cmd(~c\"rg \" ++ pattern)`",
          "en": "`:os.cmd(~c\"rg \" ++ pattern)`",
          "zh": "`:os.cmd(~c\"rg \" ++ pattern)`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `System.cmd/3` nem indít shellt, a `\"--\"` pedig megakadályozza, hogy a `pattern` zászlóként (pl. `--pre`) értelmeződjön!",
        "en": "`System.cmd/3` skips the shell AND `\"--\"` stops flag injection like `--pre`!",
        "zh": "`System.cmd/3` 绕过 Shell，同时 `\"--\"` 阻止参数标志注入！"
      }
    }
  ]
};
