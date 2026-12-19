window.ACADEMY_LESSONS_PART2 = [
  {
    "id": "28-credo-dialyzer",
    "num": 28,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Kódminőség: Credo, Dialyzer és mix format",
      "en": "Code Quality Gates: mix format, Credo & Dialyzer",
      "zh": "代码质量门禁：mix format、Credo 与 Dialyzer"
    },
    "summary": {
      "hu": "Állíts be zéró-toleranciás CI és ágens-ellenőrző alias parancsot a `mix.exs`-ben.",
      "en": "Configure a single zero-tolerance `mix check` alias in `mix.exs` for CI and coding agents.",
      "zh": "在 `mix.exs` 中配置一站式零容忍 `mix check` 门禁别名。"
    },
    "agenticNote": {
      "hu": "Ha a `mix.exs`-ben egységes `mix check` alias futtatja a format + compile + test kaput, az ágens egy paranccsal önellenőrzi magát.",
      "en": "A single `mix check` alias lets coding agents verify formatting, warnings, and tests in one command.",
      "zh": "统一的 `mix check` 别名让编码智能体一条命令完成格式、告警与测试全检。"
    },
    "code": "defp aliases do\n  [\n    check: [\n      \"format --check-formatted\",\n      \"compile --warnings-as-errors\",\n      \"test\"\n    ]\n  ]\nend",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "gate_1",
            "v": "format --check-formatted"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A beépített formázó kizárja a stílusvitákat és tiszta diffeket ad az ágens PR-ekben.",
          "en": "The built-in formatter eliminates style drift and keeps agent diffs clean.",
          "zh": "内置格式化器消除风格分歧，保持智能体 PR 差异整洁。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "gate_2_3",
            "v": "warnings-as-errors + test"
          }
        ],
        "out": [
          "Compiling 12 files (.ex)",
          "54 tests, 0 failures"
        ],
        "explain": {
          "hu": "Egyetlen piros lépés megállítja az alias láncot és visszaadja a hibát az ágensnek.",
          "en": "Any failing gate halts the pipeline immediately with actionable diagnostics.",
          "zh": "任一门禁失败即刻中止并返回可操作的诊断信息。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik beépített Mix feladat ellenőrzi módosítás nélkül, hogy helyesen formázott-e minden `.ex` fájl?",
        "en": "Which built-in Mix command checks formatting without modifying files?",
        "zh": "哪个内置 Mix 命令仅检查代码格式而不修改文件？"
      },
      "opts": [
        {
          "hu": "mix format --check-formatted",
          "en": "mix format --check-formatted",
          "zh": "mix format --check-formatted"
        },
        {
          "hu": "mix lint --dry",
          "en": "mix lint --dry",
          "zh": "mix lint --dry"
        },
        {
          "hu": "mix style",
          "en": "mix style",
          "zh": "mix style"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `--check-formatted` nem-nulla kilépési kódot ad CI-ben, ha formázatlan fájlt talál.",
        "en": "`--check-formatted` exits non-zero in CI if any file needs formatting.",
        "zh": "`--check-formatted` 发现未格式化文件时返回非零退出码。"
      }
    }
  },
  {
    "id": "29-mix-releases-runtime",
    "num": 29,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Mix Releases és config/runtime.exs produkciós deploy",
      "en": "Mix Releases & Runtime Config (`config/runtime.exs`)",
      "zh": "Mix Release 发布包与运行时配置"
    },
    "summary": {
      "hu": "Csomagolj önálló, Erlang-ot tartalmazó bináris release-t és olvass titkokat futásidőben `runtime.exs`-ből.",
      "en": "Build self-contained OTP releases and load secrets safely at boot via `config/runtime.exs`.",
      "zh": "打包自包含 OTP Release，并通过 `config/runtime.exs` 在启动时安全加载密钥。"
    },
    "agenticNote": {
      "hu": "Soha ne égesd be az `OPENAI_API_KEY`-t a `config/prod.exs` fájlba (az fordítási időben fut!) — mindig a `config/runtime.exs`-t használd!",
      "en": "Never read `OPENAI_API_KEY` in `config/prod.exs` (compile-time!) — always use `config/runtime.exs`!",
      "zh": "切勿在编译期执行的 `config/prod.exs` 读取密钥，一律写在 `config/runtime.exs`！"
    },
    "code": "# config/runtime.exs (evaluated at boot time)\nimport Config\n\nif config_env() == :prod do\n  api_key = System.fetch_env!(\"LLM_API_KEY\")\n  config :academy, llm_api_key: api_key\nend",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "fail_fast",
            "v": "System.fetch_env!/1"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `System.fetch_env!/1` azonnal világos hibával megáll induláskor, ha hiányzik a környezeti változó.",
          "en": "`System.fetch_env!/1` fails fast at boot with a clear error if a required secret is missing.",
          "zh": "`System.fetch_env!/1` 在缺少必要环境变量时启动即快速失败并明确报错。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "boot_config",
            "v": "runtime-injected"
          }
        ],
        "out": [
          "Release booted with runtime secrets"
        ],
        "explain": {
          "hu": "Ugyanaz a Docker image biztonságosan futhat staging és prod környezetben eltérő kulcsokkal.",
          "en": "One immutable container image runs safely across staging and production with separate secrets.",
          "zh": "同一不可变镜像可凭借不同启动密钥安全运行于预发与生产环境。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik konfigurációs fájl fut le indításkor (runtime) egy `mix release` csomagban?",
        "en": "Which config file executes at boot time inside a `mix release`?",
        "zh": "`mix release` 中哪个配置文件在服务启动（运行时）执行？"
      },
      "opts": [
        {
          "hu": "config/runtime.exs",
          "en": "config/runtime.exs",
          "zh": "config/runtime.exs"
        },
        {
          "hu": "config/prod.exs",
          "en": "config/prod.exs",
          "zh": "config/prod.exs"
        },
        {
          "hu": "mix.lock",
          "en": "mix.lock",
          "zh": "mix.lock"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `config/prod.exs` fordítási időben értékelődik ki; a `config/runtime.exs` minden induláskor frissen olvas.",
        "en": "`prod.exs` runs at compile time; `runtime.exs` runs fresh on every boot.",
        "zh": "`prod.exs` 仅在编译期求值；`runtime.exs` 每次启动都会重新读取环境。"
      }
    }
  },
  {
    "id": "30-genstage-broadway",
    "num": 30,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Backpressure adatfolyamok: GenStage és Broadway",
      "en": "Backpressured Ingestion with GenStage & Broadway",
      "zh": "背压流处理：GenStage 与 Broadway"
    },
    "summary": {
      "hu": "Dolgozz fel tömeges szenzor- és webhook-üzeneteket igényvezérelt backpressure-rel és automatikus kötegeléssel.",
      "en": "Ingest high-volume telemetry and webhooks with demand-driven backpressure and automatic batching.",
      "zh": "用需求驱动背压与自动批处理高效消费海量遥测与 Webhook 事件。"
    },
    "agenticNote": {
      "hu": "A Broadway kötegelő (batcher) 50 dokumentumot összegyűjtve egyetlen embedding API hívásban vektorizál, 10x gyorsabban és olcsóbban!",
      "en": "Broadway batchers group 50 documents into a single embedding API request, cutting latency and cost dramatically.",
      "zh": "Broadway 批处理器将 50 条文档聚合为单次嵌入请求，大幅降低延迟与成本。"
    },
    "code": "defmodule TelemetryPipeline do\n  use Broadway\n  @impl true\n  def handle_message(_, msg, _), do: Broadway.Message.put_batcher(msg, :embed)\n  @impl true\n  def handle_batch(:embed, messages, _info, _ctx) do\n    # Single batched vector call for all messages\n    messages\n  end\nend",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "batcher",
            "v": ":embed"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Broadway automatikusan kezeli a párhuzamosságot, az újrapróbálkozást és a nyugtázást (ack).",
          "en": "Broadway manages concurrency, fault isolation, and message acknowledgements out of the box.",
          "zh": "Broadway 开箱即用提供并发控制、故障隔离与消息确认。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "batch_size",
            "v": "50 items / API call"
          }
        ],
        "out": [
          "Embedded 50 chunks in 1 batch"
        ],
        "explain": {
          "hu": "A kötegelt feldolgozás védi az adatbázist és az LLM végpontokat a túlterheléstől.",
          "en": "Batching shields both Postgres and LLM endpoints from request storms.",
          "zh": "批处理有效保护数据库与大模型接口免遭请求风暴冲击。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit garantál a `GenStage` / `Broadway` igényvezérelt (demand-driven) modellje?",
        "en": "What does the demand-driven model in `GenStage` and `Broadway` guarantee?",
        "zh": "`GenStage` / `Broadway` 的需求驱动模型保证什么？"
      },
      "opts": [
        {
          "hu": "Backpressure: a termelő sosem árasztja el a fogyasztót több adattal, mint amennyit kér",
          "en": "Backpressure: producers never overwhelm consumers beyond requested demand",
          "zh": "严格背压：生产者绝不向消费者灌入超出其处理能力的数据"
        },
        {
          "hu": "Nulla késleltetést",
          "en": "Zero latency",
          "zh": "零延迟"
        },
        {
          "hu": "Automatikus SQL migrációt",
          "en": "Auto SQL migrations",
          "zh": "自动 SQL 迁移"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A backpressure megakadályozza a memória-elfogyást forgalmi csúcsok idején.",
        "en": "Backpressure prevents mailbox OOM crashes during sudden traffic spikes.",
        "zh": "背压机制彻底防止流量洪峰撑爆进程邮箱内存。"
      }
    }
  },
  {
    "id": "31-security-phx-auth",
    "num": 31,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Hitelesítés, CSRF és Constant-Time titokellenőrzés",
      "en": "Authentication, Scopes & Constant-Time Secret Checks",
      "zh": "身份认证、权限作用域与恒定时间密钥比对"
    },
    "summary": {
      "hu": "Védd API-jaidat `Plug.Crypto.secure_compare/2` és `mix phx.gen.auth` segítségével.",
      "en": "Protect endpoints with `Plug.Crypto.secure_compare/2` and scoped session authorization.",
      "zh": "使用 `Plug.Crypto.secure_compare/2` 防时序攻击，落实作用域鉴权。"
    },
    "agenticNote": {
      "hu": "MCP webhook és Bearer token ellenőrzésnél mindig `Plug.Crypto.secure_compare/2`-t használj `==` helyett a timing attack elkerülésére!",
      "en": "Always verify MCP tokens and webhook HMAC signatures with `Plug.Crypto.secure_compare/2` to block timing attacks.",
      "zh": "校验 MCP 令牌与 Webhook 签名务必使用 `Plug.Crypto.secure_compare/2` 防范时序攻击。"
    },
    "code": "def valid_token?(given, expected) when is_binary(given) and is_binary(expected) do\n  Plug.Crypto.secure_compare(given, expected)\nend\ndef valid_token?(_, _), do: false",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "guard",
            "v": "both binaries"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A guard kizárja a `nil` bemenetet — hiányzó fejléc esetén tisztán `false`-t ad.",
          "en": "The guard cleanly rejects `nil` headers without raising an exception.",
          "zh": "守卫优雅拦截缺失的 `nil` 请求头，避免异常崩溃。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "compare",
            "v": "constant-time XOR"
          }
        ],
        "out": [
          "true"
        ],
        "explain": {
          "hu": "A konstans idejű összehasonlítás minden bájtot megvizsgál, így nem szivárogtat ki időzítési információt.",
          "en": "Constant-time comparison inspects every byte so attackers cannot infer prefix matches.",
          "zh": "恒定时间比对扫描全部字节，不泄露任何前缀匹配时长信息。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért használjunk `Plug.Crypto.secure_compare/2`-t a sima `==` helyett API kulcs ellenőrzésénél?",
        "en": "Why use `Plug.Crypto.secure_compare/2` instead of `==` for API key comparison?",
        "zh": "校验 API 密钥时为何要用 `Plug.Crypto.secure_compare/2` 替代 `==`？"
      },
      "opts": [
        {
          "hu": "Konstans idejű, megelőzi az időzítéses (timing) támadásokat",
          "en": "Runs in constant time to prevent timing side-channel attacks",
          "zh": "恒定时间执行，防范时序侧信道攻击"
        },
        {
          "hu": "Gyorsabb nagy sztringeken",
          "en": "Faster on large strings",
          "zh": "大字符串更快"
        },
        {
          "hu": "Automatikusan hasheli a jelszót",
          "en": "Auto-hashes passwords",
          "zh": "自动哈希密码"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `==` az első eltérő bájtnál kilép, ami támadók számára mérhető időeltérést okozhat.",
        "en": "`==` short-circuits on the first mismatched byte, leaking timing signals.",
        "zh": "`==` 在首个不同字节处提前返回，会泄露时序信息。"
      }
    }
  },
  {
    "id": "32-sigils-json-native",
    "num": 32,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Elixir 1.18 Natív JSON modul és Sigilek (~r, ~U, ~H)",
      "en": "Elixir 1.18 Built-In `JSON` Module & Sigils",
      "zh": "Elixir 1.18 原生 `JSON` 模块与 Sigil 字面量"
    },
    "summary": {
      "hu": "Használd az Elixir 1.18 beépített `JSON.encode!/1` és `JSON.decode/1` függvényeit külső csomag nélkül!",
      "en": "Parse and emit JSON natively using Elixir 1.18's built-in `JSON` module with zero extra dependency.",
      "zh": "使用 Elixir 1.18 标准库原生 `JSON` 模块零依赖编解码 JSON。"
    },
    "agenticNote": {
      "hu": "A natív `JSON` modul szabványossá és villámgyorssá teszi a JSON-RPC MCP üzenetek kezelését minden Elixir projektben.",
      "en": "Built-in `JSON` makes zero-dependency JSON-RPC MCP servers clean and fast out of the box.",
      "zh": "内置 `JSON` 模块让零依赖 JSON-RPC MCP 服务器开箱即用且极速高效。"
    },
    "code": "payload = %{station: \"Lake\", temp_c: nil, ts: ~U[2026-01-15 08:00:00Z]}\nencoded = JSON.encode!(payload)\n{:ok, decoded} = JSON.decode(encoded)\nIO.puts(encoded)",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "sigil",
            "v": "~U[UTC DateTime]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `~U[...]` sigil fordítási időben validált UTC `DateTime`-ot hoz létre.",
          "en": "`~U[...]` creates a compile-time validated UTC `DateTime` literal.",
          "zh": "`~U[...]` 在编译期即校验并构造 UTC `DateTime`。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "elixir_1_18",
            "v": "stdlib JSON.encode!/1"
          }
        ],
        "out": [
          "{\"station\":\"Lake\",\"temp_c\":null,\"ts\":\"2026-01-15T08:00:00Z\"}"
        ],
        "explain": {
          "hu": "Az Elixir `nil` pontosan JSON `null`-ra fordul, a `0` pedig `0`-ra!",
          "en": "Elixir `nil` maps cleanly to JSON `null`, keeping `0` completely distinct.",
          "zh": "Elixir `nil` 精确映射为 JSON `null`，与 `0` 泾渭分明。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik Elixir verzió vezette be a beépített `JSON` modult a standard könyvtárba?",
        "en": "Which Elixir version introduced the built-in `JSON` module into the standard library?",
        "zh": "哪个 Elixir 版本在标准库中原生引入了 `JSON` 模块？"
      },
      "opts": [
        {
          "hu": "Elixir 1.18",
          "en": "Elixir 1.18",
          "zh": "Elixir 1.18"
        },
        {
          "hu": "Elixir 1.4",
          "en": "Elixir 1.4",
          "zh": "Elixir 1.4"
        },
        {
          "hu": "Elixir 1.9",
          "en": "Elixir 1.9",
          "zh": "Elixir 1.9"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az Elixir 1.18 az Erlang/OTP 27 `:json` moduljára építve natív `JSON` API-t kínál.",
        "en": "Elixir 1.18 adds stdlib `JSON` powered by Erlang/OTP 27's fast `:json` engine.",
        "zh": "Elixir 1.18 基于 OTP 27 `:json` 引擎原生提供标准库 `JSON` 模块。"
      }
    }
  },
  {
    "id": "33-macros-dsl",
    "num": 33,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Makrók, AST (quote/unquote) és felelős metaprogramozás",
      "en": "Macros, AST (`quote`/`unquote`) & Disciplined DSLs",
      "zh": "宏、抽象语法树与克制的 DSL 设计"
    },
    "summary": {
      "hu": "Értsd meg, hogyan építi fel a Phoenix Router és az Ecto DSL-jeit `quote`/`unquote` makrókkal — és mikor NE írj makrót.",
      "en": "See how Phoenix Router and Ecto build ergonomic DSLs with `quote`/`unquote` — and when plain functions win.",
      "zh": "理解 Phoenix Router 与 Ecto 如何用 `quote`/`unquote` 构建 DSL，以及何时应坚持普通函数。"
    },
    "agenticNote": {
      "hu": "Használj egyszerű függvényeket az üzleti logikához és csak vékony deklaratív `tool/2` makrót az MCP eszköz-regisztrációhoz.",
      "en": "Keep business logic in plain functions and reserve thin macros for declarative MCP tool registration.",
      "zh": "业务逻辑保持纯函数，仅在声明式 MCP 工具注册等薄层使用宏。"
    },
    "code": "defmodule ToolDSL do\n  defmacro deftool(name, do: body) do\n    quote do\n      def execute(unquote(name), args), do: unquote(body).(args)\n    end\n  end\nend",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "quote",
            "v": "Elixir AST tuple"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `quote` blokk kódot Elixir adatstruktúrává (AST) alakít fordítási időben.",
          "en": "`quote` turns code into inspectable Elixir AST tuples at compile time.",
          "zh": "`quote` 在编译期将代码转换为可检查的 Elixir AST 元组。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "unquote",
            "v": "injects caller value"
          }
        ],
        "out": [
          "Macro expanded at compile time"
        ],
        "explain": {
          "hu": "Az `unquote` beilleszti a hívótól kapott nevet és blokkot a generált függvénybe nulla futásidejű költséggel.",
          "en": "`unquote` splices caller expressions into the generated function with zero runtime overhead.",
          "zh": "`unquote` 将调用方参数拼接到生成函数中，零运行时开销。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi az Elixir közösség aranyszabálya a makrók írására?",
        "en": "What is the Elixir community's golden rule for writing macros?",
        "zh": "Elixir 社区编写宏的黄金法则是什么？"
      },
      "opts": [
        {
          "hu": "Ne írj makrót, ha sima függvénnyel is tisztán megoldható",
          "en": "Don't write a macro when a plain function solves the problem cleanly",
          "zh": "凡是普通函数能清晰解决的问题，就不要写宏"
        },
        {
          "hu": "Minden függvény legyen makró",
          "en": "Make every function a macro",
          "zh": "每个函数都写成宏"
        },
        {
          "hu": "Makrók futásidőben fordulnak",
          "en": "Macros compile at runtime",
          "zh": "宏在运行时编译"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A makrók fordítási időben futnak és növelik a komplexitást — tartsd őket vékony DSL rétegben.",
        "en": "Keep macros thin and delegate actual logic to ordinary, easily tested functions.",
        "zh": "宏应极度克制，实际逻辑一律委托给易于测试的普通函数。"
      }
    }
  },
  {
    "id": "34-nx-tensors",
    "num": 34,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Nx: Numerikus tenzorok és vektor-hasonlóság Elixirben",
      "en": "Nx: Numerical Tensors & Cosine Similarity in Elixir",
      "zh": "Nx：Elixir 原生张量计算与余弦相似度"
    },
    "summary": {
      "hu": "Számíts koszinusz-hasonlóságot helyben CPU/GPU-n az `Nx` (Numerical Elixir) könyvtárral Python nélkül.",
      "en": "Compute vectorized cosine similarity natively on CPU/GPU using `Nx` without leaving the BEAM.",
      "zh": "无需切回 Python，在 BEAM 内用 `Nx` 原生执行 CPU/GPU 向量余弦相似度计算。"
    },
    "agenticNote": {
      "hu": "Az `Nx` + `EXLA` lehetővé teszi, hogy az Elixir alkalmazásod helyben, mikroszekundumok alatt rangsorolja a RAG embeddingeket.",
      "en": "`Nx` with `EXLA` lets your Phoenix app rank RAG embeddings locally in microseconds.",
      "zh": "`Nx` 配合 `EXLA` 让 Phoenix 应用在本地微秒级完成 RAG 向量重排。"
    },
    "code": "def cosine_sim(a, b) do\n  dot = Nx.dot(a, b)\n  denom = Nx.multiply(Nx.LinAlg.norm(a), Nx.LinAlg.norm(b))\n  Nx.divide(dot, Nx.max(denom, 1.0e-8)) |> Nx.to_number()\nend",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "op",
            "v": "Nx.dot(a, b)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `Nx.dot/2` vektorizált belső szorzatot számít; EXLA backenddel XLA/GPU-ra fordul.",
          "en": "`Nx.dot/2` computes vectorized inner products and JIT-compiles via EXLA when enabled.",
          "zh": "`Nx.dot/2` 执行向量内积，启用 EXLA 后端即可即时编译到 CPU/GPU。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "zero_guard",
            "v": "Nx.max(denom, 1.0e-8)"
          }
        ],
        "out": [
          "0.942"
        ],
        "explain": {
          "hu": "A `1.0e-8` alsó korlát véd a nullával való osztás ellen üres vektor esetén.",
          "en": "Clamping the denominator at `1.0e-8` prevents NaN division-by-zero bugs.",
          "zh": "对分母施加 `1.0e-8` 下限，防止零向量除零产生 NaN。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi az `Nx` szerepe a modern Elixir ökoszisztémában?",
        "en": "What role does `Nx` play in the modern Elixir ecosystem?",
        "zh": "`Nx` 在现代 Elixir 生态中扮演什么角色？"
      },
      "opts": [
        {
          "hu": "Többdimenziós tenzorok és CPU/GPU gyorsított ML/numerikus számítások",
          "en": "Multi-dimensional tensors and CPU/GPU-accelerated numerical/ML computing",
          "zh": "多维张量与 CPU/GPU 加速的数值与机器学习计算"
        },
        {
          "hu": "HTML sablonmotor",
          "en": "HTML template engine",
          "zh": "HTML 模板引擎"
        },
        {
          "hu": "CSS fordító",
          "en": "CSS compiler",
          "zh": "CSS 编译器"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az `Nx` alapozza meg az `Axon`, `Bumblebee` és `Scholar` Elixir AI csomagokat.",
        "en": "`Nx` is the foundation beneath `Bumblebee`, `Axon`, and `Scholar`.",
        "zh": "`Nx` 是 `Bumblebee`、`Axon` 和 `Scholar` 等 Elixir AI 生态的基石。"
      }
    }
  },
  {
    "id": "35-ports-nifs-rustler",
    "num": 35,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Külső kód: Ports vs NIF-ek (Rustler) biztonsága",
      "en": "External Code: OS Ports vs Rustler NIFs",
      "zh": "外部互操作：安全 OS Port 与 Rustler NIF"
    },
    "summary": {
      "hu": "Tudd, mikor használj folyamat-izolált `Port`-ot és mikor szupergyors, memória-biztos Rust NIF-et (`Rustler`).",
      "en": "Know when to isolate untrusted CLIs via `Port` vs calling memory-safe Rust via `Rustler` NIFs.",
      "zh": "区分何时用进程隔离的 `Port` 调用外部 CLI，何时用内存安全的 `Rustler` NIF。"
    },
    "agenticNote": {
      "hu": "Egy C NIF összeomlása leállíthatja az egész BEAM VM-et! Ezért sandboxolt ágens-parancsokhoz mindig `Port`-ot (vagy MuonTrap-ot) használj!",
      "en": "A segfaulting C NIF crashes the entire BEAM VM! Always run untrusted agent shell tools via isolated `Port`s.",
      "zh": "C NIF 段错误会带崩整个 BEAM 虚拟机！运行不可信智能体命令一律使用隔离 `Port`。"
    },
    "code": "port = Port.open({:spawn_executable, System.find_executable(\"rg\")},\n  [:binary, :exit_status, args: [\"--files\", \"lib/\"]]\n)\nreceive do\n  {^port, {:data, out}} -> IO.puts(out)\n  {^port, {:exit_status, code}} -> IO.puts(\"Exit: #{code}\")\nend",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "isolation",
            "v": "OS process via :spawn_executable"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `:spawn_executable` megkerüli a shellt (`/bin/sh`), így lehetetlenné teszi a shell command injectiont!",
          "en": "`:spawn_executable` bypasses `/bin/sh` completely, eliminating shell command injection!",
          "zh": "`:spawn_executable` 绕过系统 Shell，从根源杜绝命令注入漏洞！"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "message",
            "v": "streaming binary chunks"
          }
        ],
        "out": [
          "lib/weather.ex",
          "Exit: 0"
        ],
        "explain": {
          "hu": "A külső program kimenete normál BEAM üzenetként érkezik a folyamat postaládájába.",
          "en": "Output streams cleanly into the BEAM mailbox as ordinary messages.",
          "zh": "外部进程输出以标准 BEAM 消息流式送达邮箱。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért biztonságosabb a `Port.open({:spawn_executable, path}, args: [...])` mint a `System.shell/1`?",
        "en": "Why is `Port.open({:spawn_executable, path}, args: [...])` safer than `System.shell/1`?",
        "zh": "为什么 `Port.open({:spawn_executable, path}, args: [...])` 比 `System.shell/1` 更安全？"
      },
      "opts": [
        {
          "hu": "Nem indít shellt, így az argumentumok nem injektálhatnak `; rm -rf` parancsokat",
          "en": "It does not invoke a shell, preventing `; rm -rf` command injection",
          "zh": "不启动 Shell，参数列表彻底免疫 `; rm -rf` 命令注入"
        },
        {
          "hu": "Root jogot ad",
          "en": "Grants root privileges",
          "zh": "赋予 root 权限"
        },
        {
          "hu": "Többszálú",
          "en": "Multi-threaded",
          "zh": "多线程"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ágensek által meghívott CLI eszközöknél KÖTELEZŐ a `:spawn_executable` és a fix argumentum-lista!",
        "en": "Always pass explicit argument lists to `:spawn_executable` for agent CLI tools.",
        "zh": "智能体调用 CLI 工具必须使用 `:spawn_executable` 与显式参数数组。"
      }
    }
  },
  {
    "id": "36-live-dashboard-debug",
    "num": 36,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Éles hibakeresés: Observer, LiveDashboard és :sys",
      "en": "Production Debugging: LiveDashboard & `:sys.get_state`",
      "zh": "线上无侵入诊断：LiveDashboard 与 `:sys`"
    },
    "summary": {
      "hu": "Vizsgáld meg futó GenServerek postaládáját, memóriáját és élő állapotát leállás nélkül.",
      "en": "Inspect live GenServer mailboxes, memory, and process state in production with zero downtime.",
      "zh": "零停机实时查看运行中 GenServer 的邮箱长度、内存与内部状态。"
    },
    "agenticNote": {
      "hu": "Ha egy ágens beragad, a BEAM `:sys.get_state(pid)` és `Process.info(pid, :message_queue_len)` azonnal feltárja az okát!",
      "en": "When an agent stalls, `Process.info(pid, :message_queue_len)` reveals mailbox backlogs immediately.",
      "zh": "智能体卡顿时，用 `Process.info(pid, :message_queue_len)` 一秒定位邮箱积压。"
    },
    "code": "pid = Process.whereis(StationCache)\n{:message_queue_len, qlen} = Process.info(pid, :message_queue_len)\nstate = :sys.get_state(pid, 1_000)\nIO.inspect(%{queue_len: qlen, keys: Map.keys(state)})",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "queue_len",
            "v": "0 (healthy)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `message_queue_len` az első mutató, amit éles BEAM üzemeltetésben ellenőrzünk.",
          "en": "`message_queue_len` is the #1 health signal for busy BEAM processes.",
          "zh": "`message_queue_len` 是线上 BEAM 进程健康诊断的首要指标。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "live_state",
            "v": "inspected safely with 1s timeout"
          }
        ],
        "out": [
          "%{queue_len: 0, keys: [\"Hill\", \"Park\"]}"
        ],
        "explain": {
          "hu": "A `:sys.get_state/2` 1 másodperces időkorláttal biztonságosan lekéri a GenServer belső állapotát.",
          "en": "`:sys.get_state/2` inspects live GenServer state safely with a bounded timeout.",
          "zh": "`:sys.get_state/2` 带超时安全查看在线 GenServer 状态。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit jelez, ha egy GenServer `message_queue_len` értéke folyamatosan növekszik (pl. 50 000)?",
        "en": "What does a steadily growing `message_queue_len` (e.g., 50,000) on a GenServer indicate?",
        "zh": "某个 GenServer 的 `message_queue_len` 持续暴涨至 50,000 说明什么？"
      },
      "opts": [
        {
          "hu": "Gyorsabban kap aszinkron üzeneteket (cast/info), mint ahogy feldolgozza (backpressure hiány)",
          "en": "Incoming async messages outpace processing speed (missing backpressure)",
          "zh": "异步消息涌入速度超过处理能力（缺少背压控制）"
        },
        {
          "hu": "Túl gyors a CPU",
          "en": "CPU is too fast",
          "zh": "CPU 太快"
        },
        {
          "hu": "Minden rendben van",
          "en": "Everything is healthy",
          "zh": "完全正常"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A megoldás: `call` backpressure, ETS vagy `Task.Supervisor` alá kiszervezett lassú munka.",
        "en": "Fix it by offloading slow I/O to Tasks, switching to `call` backpressure, or using ETS.",
        "zh": "可通过 Task 卸载耗时 IO、改用 `call` 背压或引入 ETS 化解瓶颈。"
      }
    }
  },
  {
    "id": "37-bumblebee-local-ml",
    "num": 37,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Bumblebee + Nx.Serving: Helyi modellek az OTP fában",
      "en": "Bumblebee + Nx.Serving: Local ML Models in OTP",
      "zh": "Bumblebee + Nx.Serving：OTP 监督树内的本地推理"
    },
    "summary": {
      "hu": "Futtass helyi embedding és klasszifikációs modelleket automatikus kötegeléssel `Nx.Serving` alatt.",
      "en": "Serve local HuggingFace embedding and classification models inside OTP with automatic dynamic batching.",
      "zh": "在 OTP 监督树内用 `Nx.Serving` 运行本地嵌入与分类模型，自动动态组批。"
    },
    "agenticNote": {
      "hu": "Az `Nx.Serving` egyetlen `Supervisor` gyermekként futtatja a lokális embedding modellt, miközben 100 LiveView párhuzamosan hívja!",
      "en": "`Nx.Serving` runs a local embedding model as an OTP child and auto-batches concurrent LiveView calls!",
      "zh": "`Nx.Serving` 作为标准 OTP 子进程托管本地嵌入模型，自动聚合并发请求！"
    },
    "code": "{:ok, model} = Bumblebee.load_model({:hf, \"BAAI/bge-small-en-v1.5\"})\n{:ok, tok} = Bumblebee.load_tokenizer({:hf, \"BAAI/bge-small-en-v1.5\"})\nserving = Bumblebee.Text.text_embedding(model, tok, compile: [batch_size: 16, sequence_length: 256])\n\n# In Supervisor: {Nx.Serving, serving: serving, name: LocalEmbedder}\n%{embedding: vec} = Nx.Serving.batched_run(LocalEmbedder, \"Warmest station in cold snap\")",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "batch_size",
            "v": "16 auto-batched"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `Nx.Serving` automatikusan összegyűjti az egyidejű kéréseket egyetlen gyors GPU/CPU kötegbe.",
          "en": "`Nx.Serving` automatically groups simultaneous requests into efficient compiled batches.",
          "zh": "`Nx.Serving` 自动将并发请求动态打包为高效编译批次。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "output",
            "v": "384-dim float32 tensor"
          }
        ],
        "out": [
          "#Nx.Tensor<f32[384]>"
        ],
        "explain": {
          "hu": "100% lokális, adatvédelmi szempontból zárt embedding Python microservice nélkül!",
          "en": "100% local, privacy-preserving embeddings with zero Python sidecar required!",
          "zh": "100% 本地隐私闭环嵌入计算，无需额外维护 Python 推理侧车！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a fő erőssége az `Nx.Serving.batched_run/2`-nak több LiveView felhasználó esetén?",
        "en": "What is the key strength of `Nx.Serving.batched_run/2` under concurrent LiveView load?",
        "zh": "多用户并发下 `Nx.Serving.batched_run/2` 的最大优势是什么？"
      },
      "opts": [
        {
          "hu": "Automatikusan kötegeli a párhuzamos kéréseket OTP felügyelet alatt",
          "en": "Automatically batches concurrent requests under OTP supervision",
          "zh": "在 OTP 监管下自动动态合并并发推理请求"
        },
        {
          "hu": "Külső felhőbe küldi az adatot",
          "en": "Sends data to external cloud",
          "zh": "上传到外部云端"
        },
        {
          "hu": "HTML-t generál",
          "en": "Generates HTML",
          "zh": "生成 HTML"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Nincs külön Python szerver — az OTP Supervisor felügyeli az AI modellt is!",
        "en": "No separate Python inference service — OTP supervises your local ML models directly.",
        "zh": "无需独立 Python 推理服务，OTP 直接监管本地模型！"
      }
    }
  },
  {
    "id": "38-structured-llm-ecto",
    "num": 38,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Strukturált LLM kimenetek validálása Ecto-val",
      "en": "Validating Structured LLM Outputs with Ecto",
      "zh": "用 Ecto 严格校验大模型结构化输出"
    },
    "summary": {
      "hu": "Kényszeríts szigorú sémát minden LLM JSON válaszra `Ecto.Changeset` segítségével és formázd vissza a hibát retry-hoz.",
      "en": "Enforce strict contracts on every LLM JSON reply with `Ecto.Changeset` and format validation errors for auto-retry.",
      "zh": "用 `Ecto.Changeset` 校验大模型 JSON 输出，并将错误精准格式化反馈重试。"
    },
    "agenticNote": {
      "hu": "Ha az LLM hibás mezőt ad vissza, a `Changeset.traverse_errors/2` tiszta hiba-listát ad vissza a következő self-healing körnek!",
      "en": "When an LLM hallucinates a field, `traverse_errors/2` feeds exact correction guidance back into the retry loop.",
      "zh": "大模型输出畸形字段时，`traverse_errors/2` 生成精确纠错反馈供下一轮自动修复。"
    },
    "code": "def parse_decision(raw_json) do\n  with {:ok, map} <- JSON.decode(raw_json),\n       %{valid?: true} = cs <- Decision.changeset(map) do\n    {:ok, Ecto.Changeset.apply_changes(cs)}\n  else\n    %{valid?: false} = cs -> {:error, Ecto.Changeset.traverse_errors(cs, fn {m, _} -> m end)}\n    err -> err\n  end\nend",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "changeset",
            "v": "valid?: true check"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `with` sorban ellenőrzi a JSON szintaxist, majd az Ecto típus- és tartomány-validációt.",
          "en": "`with` validates JSON syntax first, then enforces Ecto domain rules.",
          "zh": "`with` 依次校验 JSON 语法与 Ecto 业务域规则。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "feedback",
            "v": "structured field errors"
          }
        ],
        "out": [
          "{:error, %{temp_c: [\"must be less than or equal to 65\"]}}"
        ],
        "explain": {
          "hu": "A strukturált hibaüzenetet visszaküldve az LLM azonnal ki tudja javítani a kimenetét.",
          "en": "Sending structured field errors back lets the LLM repair its output reliably.",
          "zh": "把字段级错误反馈给大模型，即可大幅提升重试修正成功率。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit csinál az `Ecto.Changeset.apply_changes/1` egy érvényes embedded changeseten?",
        "en": "What does `Ecto.Changeset.apply_changes/1` do on a valid embedded changeset?",
        "zh": "`Ecto.Changeset.apply_changes/1` 在有效嵌入式 Changeset 上做什么？"
      },
      "opts": [
        {
          "hu": "Tiszta, típusos Elixir struct-ot állít elő adatbázis-írás nélkül",
          "en": "Produces a clean typed Elixir struct without hitting a database",
          "zh": "不访问数据库直接生成强类型 Elixir Struct"
        },
        {
          "hu": "INSERT-et futtat",
          "en": "Runs SQL INSERT",
          "zh": "执行 SQL INSERT"
        },
        {
          "hu": "JSON-né alakít",
          "en": "Encodes JSON",
          "zh": "编码为 JSON"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Tökéletes bridge a megbízhatatlan LLM JSON és a típusos belső Elixir kód között.",
        "en": "The cleanest bridge between untrusted LLM JSON and typed Elixir domain structs.",
        "zh": "连接不可信大模型 JSON 与强类型 Elixir 领域模型的理想桥梁。"
      }
    }
  },
  {
    "id": "39-sse-token-streaming",
    "num": 39,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Valós idejű LLM Token Streaming LiveView-ba",
      "en": "Streaming LLM Tokens Live into Phoenix LiveView",
      "zh": "实时将大模型 Token 流式推送至 LiveView"
    },
    "summary": {
      "hu": "Továbbíts `Req` SSE darabokat `send(lv_pid, {:token, chunk})` üzenetekkel azonnali gépelési élményhez.",
      "en": "Pipe `Req` SSE token chunks straight into LiveView with `send/2` for instant streaming UX.",
      "zh": "通过 `Req` 流式回调与 `send/2` 把 Token 毫秒级推送至 LiveView 界面。"
    },
    "agenticNote": {
      "hu": "Az Elixir üzenetküldő modelljében nincs szükség bonyolult RxJS vagy külső WebSocket szerverre — a BEAM maga a streaming motor!",
      "en": "On the BEAM, you need zero external WebSocket server or RxJS — message passing streams tokens natively.",
      "zh": "在 BEAM 上无需额外 WebSocket 网关或复杂前端状态库，原生消息即流式引擎。"
    },
    "code": "Req.post!(url, json: body, into: fn {:data, chunk}, {req, resp} ->\n  send(liveview_pid, {:llm_chunk, chunk})\n  {:cont, {req, resp}}\nend)",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "req_into",
            "v": "incremental HTTP stream"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `into:` függvény minden hálózati csomagra azonnal lefut, nem várja meg a teljes válasz végét.",
          "en": "The `into:` callback fires on every incoming network chunk without waiting for completion.",
          "zh": "`into:` 回调在每个网络分片到达时立即触发，无需等待完整响应。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "push",
            "v": "send(liveview_pid, {:llm_chunk, ...})"
          }
        ],
        "out": [
          "Token streamed: \"Warmest\"",
          "Token streamed: \" is Park (-2°C)\""
        ],
        "explain": {
          "hu": "Ha a felhasználó rákattint a Stop gombra, a LiveView leállítja a taskot — azonnali megszakítás!",
          "en": "If the user clicks Cancel, halting the task immediately closes the upstream HTTP stream.",
          "zh": "用户点击停止时终止任务，立即关闭上游 HTTP 连接节省 Token。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit kell visszaadnia a `Req` `into:` callbacknek, hogy folytatódjon a streaming?",
        "en": "What tuple must a `Req` `into:` callback return to continue streaming?",
        "zh": "`Req` 的 `into:` 回调必须返回什么元组以继续流式接收？"
      },
      "opts": [
        {
          "hu": "{:cont, {req, resp}}",
          "en": "{:cont, {req, resp}}",
          "zh": "{:cont, {req, resp}}"
        },
        {
          "hu": ":next",
          "en": ":next",
          "zh": ":next"
        },
        {
          "hu": "{:more, chunk}",
          "en": "{:more, chunk}",
          "zh": "{:more, chunk}"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "`{:cont, {req, resp}}` folytatja, `{:halt, {req, resp}}` pedig azonnal megszakítja az adatfolyamot.",
        "en": "`{:cont, ...}` keeps streaming while `{:halt, ...}` stops the stream immediately.",
        "zh": "`{:cont, ...}` 继续流式读取，`{:halt, ...}` 立即中断流。"
      }
    }
  },
  {
    "id": "40-ecto-pgvector-repo",
    "num": 40,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Ecto + Pgvector integráció Elixirben",
      "en": "Ecto + Pgvector Native Integration",
      "zh": "Ecto 与 Pgvector 原生向量查询集成"
    },
    "summary": {
      "hu": "Használd a `Pgvector.Ecto.Query` makrókat koszinusz-kereséshez közvetlenül az Ecto Repo-n.",
      "en": "Run cosine distance queries natively inside Ecto using `Pgvector.Ecto.Query`.",
      "zh": "在 Ecto 查询中直接使用 `Pgvector.Ecto.Query` 执行余弦距离近邻检索。"
    },
    "agenticNote": {
      "hu": "A `tenant_id` szűrés és a vektoros rendezés egyetlen típusos Ecto lekérdezésben egyesül.",
      "en": "Tenant filtering and vector similarity combine in one composable, type-safe Ecto query.",
      "zh": "租户过滤与向量相似度在同一条可组合 Ecto 查询中安全合一。"
    },
    "code": "import Ecto.Query\nimport Pgvector.Ecto.Query\n\nfrom(c in Chunk,\n  where: c.tenant_id == ^tenant_id,\n  order_by: cosine_distance(c.embedding, ^query_vec),\n  limit: 5\n) |> Repo.all()",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "tenant_guard",
            "v": "where: tenant_id == ^tenant_id"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `^tenant_id` pin operátor paraméterezett PostgreSQL bind változót generál (0 SQL injection).",
          "en": "`^tenant_id` compiles to a parameterized bind variable with zero SQL injection risk.",
          "zh": "`^tenant_id` 编译为参数化绑定变量，彻底免疫 SQL 注入。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "vector_op",
            "v": "cosine_distance (<=>)"
          }
        ],
        "out": [
          "[%Chunk{id: 12}, %Chunk{id: 4}]"
        ],
        "explain": {
          "hu": "A `cosine_distance/2` pontosan a pgvector `<=>` HNSW-indexelt operátorára fordul!",
          "en": "`cosine_distance/2` emits pgvector's HNSW-indexed `<=>` operator natively.",
          "zh": "`cosine_distance/2` 原生生成可命中 HNSW 索引的 `<=>` 运算符。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik SQL operátorra fordul a `Pgvector.Ecto.Query.cosine_distance/2`?",
        "en": "Which PostgreSQL operator does `cosine_distance/2` compile to?",
        "zh": "`cosine_distance/2` 编译后对应哪个 PostgreSQL 运算符？"
      },
      "opts": [
        {
          "hu": "<=>",
          "en": "<=>",
          "zh": "<=>"
        },
        {
          "hu": "LIKE",
          "en": "LIKE",
          "zh": "LIKE"
        },
        {
          "hu": "==",
          "en": "==",
          "zh": "=="
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `<=>` a pgvector koszinusz-távolság operátora, amely kihasználja a `vector_cosine_ops` HNSW indexet.",
        "en": "`<=>` is pgvector's cosine distance operator backed by `vector_cosine_ops` HNSW indexes.",
        "zh": "`<=>` 是 pgvector 余弦距离运算符，可直接命中 HNSW 索引。"
      }
    }
  },
  {
    "id": "41-circuit-breaker-fuse",
    "num": 41,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Áramkör-megszakító (Circuit Breaker) és Graceful Shutdown",
      "en": "Circuit Breakers & Graceful OTP Shutdown",
      "zh": "熔断器保护与 OTP 优雅停机"
    },
    "summary": {
      "hu": "Védj külső LLM végpontokat túlterhelés ellen és fejezd be tisztán a futó kéréseket deploy során.",
      "en": "Shield unstable upstream LLM APIs with circuit breakers and drain active jobs cleanly on SIGTERM.",
      "zh": "为不稳定上游大模型接口加装熔断器，并在 SIGTERM 停机时优雅排空在途任务。"
    },
    "agenticNote": {
      "hu": "Ha a fő LLM provider sorozatban 5 hibát dob, az OTP áramkör-megszakító automatikusan átirányít a helyi LM Studio / fallback modellre!",
      "en": "After 5 upstream failures, the circuit breaker trips and fails over cleanly to your local fallback model.",
      "zh": "主模型连续失败 5 次后熔断器自动跳闸，无缝切换至本地兜底模型。"
    },
    "code": "def terminate(_reason, state) do\n  # Flush pending agent checkpoints cleanly before VM halts\n  CheckpointStore.flush(state.run_id, state.steps)\n  :ok\nend",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "trap_exit",
            "v": "Process.flag(:trap_exit, true)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `trap_exit` bekapcsolásával a Supervisor leállításkor meghívja a `terminate/2` callbacket a megadott shutdown ablakon belül.",
          "en": "With `:trap_exit` enabled, Supervisors invoke `terminate/2` before shutting down the worker.",
          "zh": "开启 `:trap_exit` 后，监督树关闭前会调用 `terminate/2` 完成清理。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "checkpoint",
            "v": "flushed to Postgres"
          }
        ],
        "out": [
          "Saved run_id checkpoints cleanly"
        ],
        "explain": {
          "hu": "A futó ágens állapota mentésre kerül, így deploy után pontosan onnan folytatódik.",
          "en": "In-flight agent state flushes cleanly so deploys resume with zero lost work.",
          "zh": "在途智能体检查点安全落盘，发布重启后无损续跑。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi szükséges egy GenServerben, hogy a Supervisor leállításkor meghívja a `terminate/2`-t?",
        "en": "What must a GenServer enable so its Supervisor invokes `terminate/2` during normal shutdown?",
        "zh": "GenServer 必须开启哪项设置才能在监督树停机时触发 `terminate/2`？"
      },
      "opts": [
        {
          "hu": "Process.flag(:trap_exit, true) az `init/1`-ben",
          "en": "`Process.flag(:trap_exit, true)` inside `init/1`",
          "zh": "在 `init/1` 中设置 `Process.flag(:trap_exit, true)`"
        },
        {
          "hu": "Global lock",
          "en": "A global lock",
          "zh": "全局锁"
        },
        {
          "hu": "Sleep 10s",
          "en": "Sleep 10s",
          "zh": "休眠 10 秒"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Enélkül a GenServer azonnal kilép shutdown szignálra `terminate/2` futtatása nélkül.",
        "en": "Without trapping exits, a process terminates immediately on shutdown without running `terminate/2`.",
        "zh": "不捕获退出信号时进程会直接终止，不会执行 `terminate/2`。"
      }
    }
  },
  {
    "id": "42-ets-rate-limiter",
    "num": 42,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Token-Bucket Rate Limiter Plug OTP-vel",
      "en": "Token-Bucket Rate Limiter Plug with ETS",
      "zh": "基于 ETS 的令牌桶限流 Plug"
    },
    "summary": {
      "hu": "Készíts elosztott vagy csomópont-szintű API sebességkorlátozót `429 Too Many Requests` válasszal.",
      "en": "Build a sub-millisecond API rate limiter returning `429 Too Many Requests` with `Retry-After`.",
      "zh": "编写亚毫秒级限流 Plug，超限时规范返回 `429` 与 `Retry-After`。"
    },
    "agenticNote": {
      "hu": "Minden publikus AI ágens végpont elé kötelező a rate limiter, hogy egy elszabadult kliens ne égesse el a teljes API egyenleget.",
      "en": "Every public agent endpoint requires rate limiting to prevent runaway client loops from draining API credits.",
      "zh": "所有对外智能体接口必须配置限流，防止失控客户端耗尽模型额度。"
    },
    "code": "def call(conn, opts) do\n  key = {conn.assigns.tenant_id, div(System.system_time(:second), 60)}\n  hits = :ets.update_counter(:api_limits, key, {2, 1}, {key, 0})\n  if hits > opts[:max_per_min] do\n    conn |> put_resp_header(\"retry-after\", \"60\") |> send_resp(429, \"Rate limit\") |> halt()\n  else\n    conn\n  end\nend",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "window",
            "v": "1-minute bucket key"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `{tenant_id, minute_bucket}` kulcs külön számlálja a kéréseket bérlőnként és percenként.",
          "en": "The `{tenant_id, minute_bucket}` key tracks per-tenant per-minute usage atomically.",
          "zh": "`{tenant_id, minute_bucket}` 复合键按租户与分钟窗口原子计数。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "halt",
            "v": "429 Too Many Requests"
          }
        ],
        "out": [
          "429 Rate limit (halted)"
        ],
        "explain": {
          "hu": "A `Plug.Conn.halt/1` azonnal megállítja a csővezetéket, a controller már le sem fut!",
          "en": "`halt/1` stops the Plug pipeline immediately so downstream LLM calls never fire.",
          "zh": "`halt/1` 立即终止管道，下游大模型调用彻底拦截。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kötelező a `halt()` hívása egy `429` hibát visszaadó Plug végén?",
        "en": "Why must you call `halt()` after sending a `429` response in a Plug?",
        "zh": "在 Plug 返回 `429` 响应后为何必须调用 `halt()`？"
      },
      "opts": [
        {
          "hu": "Hogy a további Plugok és a Controller akció ne fussanak le",
          "en": "So downstream Plugs and the Controller action do not execute",
          "zh": "阻止后续 Plug 和控制器继续执行"
        },
        {
          "hu": "Hogy bezárja az adatbázist",
          "en": "To close the database",
          "zh": "关闭数据库"
        },
        {
          "hu": "Hogy törölje az ETS-t",
          "en": "To clear ETS",
          "zh": "清空 ETS"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "`halt()` nélkül a Phoenix továbbadná a már elküldött `conn`-t a következő Plugnak, ami hibát dobna.",
        "en": "Without `halt()`, Phoenix keeps running downstream plugs on an already-sent connection.",
        "zh": "不调用 `halt()` 会继续向下游传递已发送响应的连接导致异常。"
      }
    }
  },
  {
    "id": "43-binary-pattern-matching",
    "num": 43,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Bináris mintaillesztés: TCP/IoT protokollok dekódolása",
      "en": "Binary Pattern Matching: Decoding IoT & Wire Protocols",
      "zh": "二进制模式匹配：零拷贝解析 IoT 与网络协议"
    },
    "summary": {
      "hu": "Parszolj nyers bájtsorozatokat és JSON-RPC kereteket egyetlen deklaratív Elixir bináris mintával.",
      "en": "Decode raw sensor frames and framed wire protocols in a single declarative binary pattern.",
      "zh": "用单行声明式二进制模式零拷贝解码传感器原始帧与协议头。"
    },
    "agenticNote": {
      "hu": "Az Elixir bináris mintaillesztése (<<header, len::16, body::binary-size(len)>>) ideális nagy sebességű MCP stdio/TCP keretezéshez.",
      "en": "Elixir binary pattern matching decodes framed MCP stdio/TCP packets cleanly with zero buffer copies.",
      "zh": "Elixir 二进制模式匹配以零拷贝高效解码带长度头的 MCP 协议帧。"
    },
    "code": "def decode_frame(<<0xAA, station_id::8, 0::1, temp::signed-15>>), do: {:ok, station_id, temp}\ndef decode_frame(<<0xAA, station_id::8, 1::1, _::15>>), do: {:ok, station_id, nil}\ndef decode_frame(_), do: {:error, :bad_frame}\n\nIO.inspect(decode_frame(<<0xAA, 1::8, 0::1, -7::signed-15>>))",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "flag_bit",
            "v": "0 = online, 15-bit signed temp"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Egyetlen bit (`0::1`) jelzi az online státuszt, a maradék 15 bit előjeles egész hőmérséklet — bit-szintű pontosság!",
          "en": "A single status bit (`0::1`) separates online signed readings from offline sensors right in the bitstring!",
          "zh": "单个状态位 `0::1` 与 15 位有符号温度位段在比特级精准区分在线与离线！"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "offline_bit",
            "v": "1::1 -> nil"
          }
        ],
        "out": [
          "{:ok, 1, -7}"
        ],
        "explain": {
          "hu": "Ha az offline bit 1, az eredmény azonnal `nil`, sosem `0`.",
          "en": "When the offline bit is 1, decoding yields `nil` directly — never `0`.",
          "zh": "离线标志为 1 时直接解码为 `nil`，绝不伪造 0。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen pontosságú bontást tesz lehetővé az Elixir `<<...>>` bináris mintaillesztése?",
        "en": "What granularity does Elixir's `<<...>>` binary pattern matching support?",
        "zh": "Elixir 的 `<<...>>` 二进制模式匹配支持到什么粒度？"
      },
      "opts": [
        {
          "hu": "Egyedi bit-szintű (pl. `1::1`, `signed-15`) és bájt-szintű bontást",
          "en": "Arbitrary bit-level (e.g., `1::1`, `signed-15`) and byte-level fields",
          "zh": "任意比特位级（如 `1::1`、`signed-15`）与字节级字段"
        },
        {
          "hu": "Csak UTF-8 szöveget",
          "en": "UTF-8 strings only",
          "zh": "仅限 UTF-8 字符串"
        },
        {
          "hu": "Csak 64 bites egészeket",
          "en": "64-bit ints only",
          "zh": "仅限 64 位整数"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az Erlang/Elixir eredetileg telekommunikációs protokollokra készült — a bitstring-matching verhetetlen.",
        "en": "Born in telecoms, Erlang/Elixir bitstring pattern matching is unmatched for wire protocols.",
        "zh": "脱胎于电信领域的位串匹配让协议解析既简洁又零错误。"
      }
    }
  },
  {
    "id": "44-property-testing-streamdata",
    "num": 44,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Property-Based tesztelés StreamData segítségével",
      "en": "Property-Based Testing with StreamData",
      "zh": "使用 StreamData 执行基于属性的测试"
    },
    "summary": {
      "hu": "Bizonyítsd invariánsokkal (nem csak 3 kézi példával!), hogy a Weather és MCP logikád minden bemenetre hibátlan.",
      "en": "Prove invariants across hundreds of generated edge cases (including `0`, negative numbers, and `nil`) with `StreamData`.",
      "zh": "用 `StreamData` 生成数百组边界样本（含 `0`、负数与 `nil`），证明核心不变量永不破产。"
    },
    "agenticNote": {
      "hu": "A property testing megfogja azokat a szélsőséges edge-case-eket, amiket az AI ágens kézi tesztjei hajlamosak kihagyni!",
      "en": "Property testing catches subtle edge cases (like all-negative ties with `nil`) that hand-written agent tests miss.",
      "zh": "属性测试能抓出人工与智能体示例测试常漏掉的极端组合（如全负数并列混杂 `nil`）。"
    },
    "code": "property \"warmest reading is never nil when at least one sensor is online\" do\n  check all temps <- list_of(one_of([integer(-50..50), constant(nil)]), min_length: 1) do\n    stations = Enum.with_index(temps, fn t, i -> {\"S#{i}\", t} end)\n    res = Weather.warmest(stations)\n    if Enum.any?(temps, &(!is_nil(&1))), do: assert(res != nil), else: assert(res == nil)\n  end\nend",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "generator",
            "v": "integers(-50..50) + nil"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `StreamData` százféle véletlen kombinációt generál, beleértve a 0°C-ot, fagyokat és csupa `nil` listákat.",
          "en": "`StreamData` generates 100+ random combinations including 0°C, deep freezes, and all-`nil` outages.",
          "zh": "`StreamData` 自动生成上百组包含 0°C、严寒与全 `nil` 断网的随机组合。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "shrinking",
            "v": "auto-minimizes counterexample"
          }
        ],
        "out": [
          "1 property, 0 failures (100 runs)"
        ],
        "explain": {
          "hu": "Ha hibát talál, a `StreamData` automatikusan a legkisebb reprodukálható ellenpéldára zsugorítja (shrink)!",
          "en": "On failure, `StreamData` automatically shrinks the failing input to the minimal counterexample!",
          "zh": "一旦失败，`StreamData` 自动将反例收缩为最小可复现输入！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit csinál a 'shrinking' funkció a `StreamData` property tesztben hiba esetén?",
        "en": "What does shrinking do when a `StreamData` property test fails?",
        "zh": "`StreamData` 属性测试失败时，“收缩（shrinking）”做什么？"
      },
      "opts": [
        {
          "hu": "Megkeresi a legkisebb, legegyszerűbb bemenetet, ami még reprodukálja a hibát",
          "en": "Finds the smallest, simplest input that still reproduces the bug",
          "zh": "自动寻找仍能复现缺陷的最小最简输入反例"
        },
        {
          "hu": "Törli a tesztet",
          "en": "Deletes the test",
          "zh": "删除测试"
        },
        {
          "hu": "Tömöríti a logot",
          "en": "Compresses logs",
          "zh": "压缩日志"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A minimális ellenpélda (pl. `[nil, -1]`) azonnal megmutatja az ágensnek a gyökérokot.",
        "en": "A minimal counterexample like `[nil, -1]` points developers and agents straight to the root cause.",
        "zh": "最小反例（如 `[nil, -1]`）直接把根因呈现在开发者与智能体眼前。"
      }
    }
  },
  {
    "id": "45-weather-capstone",
    "num": 45,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather Report Capstone: nil vs 0°C Elixirben",
      "en": "Weather Report Capstone: `nil` vs `0°C` in Idiomatic Elixir",
      "zh": "气象站综合实战：Elixir 优雅区分 `nil` 与 `0°C`"
    },
    "summary": {
      "hu": "Építsd meg a teljes Weather Desk riportot csővezetékkel (`|>`), holtverseny-kezeléssel, 0°C védelemmel és teljes áramszünet ággal.",
      "en": "Build the complete Weather Desk reporter with pipes (`|>`), tie preservation, `0°C` safety, and total-outage handling.",
      "zh": "用管道符 `|>`、并列保留、`0°C` 保护与全站离线分支构建完整气象站报告模块。"
    },
    "agenticNote": {
      "hu": "Ez a tiszta függvény hajtja az Elixir MCP `weather_report` eszközt és a LiveView szimulátort — mellékhatásmentes és 100%-ban property-tesztelt!",
      "en": "This pure module powers both the Elixir MCP `weather_report` tool and LiveView dashboard — zero side effects and 100% property-tested.",
      "zh": "该纯函数模块同时驱动 Elixir MCP 工具与 LiveView 面板，零副作用且通过完整属性测试！"
    },
    "code": "defmodule Weather do\n  def warmest_report(readings) do\n    readings\n    |> Enum.reject(fn {_station, temp_c} -> is_nil(temp_c) end)\n    |> case do\n      [] -> {:ok, :no_active_sensors}\n      active ->\n        max_t = active |> Enum.map(&elem(&1, 1)) |> Enum.max()\n        winners = for {name, ^max_t} <- active, do: {name, max_t}\n        {:ok, {:warmest, max_t, winners}}\n    end\n  end\nend\n\nIO.inspect(Weather.warmest_report([{\"Hill\", -7}, {\"Park\", -2}, {\"Lake\", nil}]))",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "reject_nil",
            "v": "drops Lake (nil), keeps 0°C!"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `Enum.reject(&is_nil/1)` kizárólag a `nil` (offline) méréseket szűri ki — a `0°C` aktív mérés marad!",
          "en": "`Enum.reject` drops only `nil` offline sensors — a genuine `0°C` stays intact!",
          "zh": "`Enum.reject` 仅过滤离线 `nil`，真实的 `0°C` 读数完整保留！"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "outage_branch",
            "v": "[] -> {:ok, :no_active_sensors}"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ha minden szenzor offline, az üres lista minta (`[]`) tisztán `{:ok, :no_active_sensors}` választ ad összeomlás nélkül.",
          "en": "When every sensor is offline, matching `[]` returns `{:ok, :no_active_sensors}` cleanly.",
          "zh": "全站离线时空列表 `[]` 优雅返回 `{:ok, :no_active_sensors}`，绝不抛异常。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "pin_tie_match",
            "v": "{name, ^max_t}"
          }
        ],
        "out": [
          "{:ok, {:warmest, -2, [{\"Park\", -2}]}}"
        ],
        "explain": {
          "hu": "A `for {name, ^max_t} <- active` pin-mintás comprehension minden holtversenyes győztest pontosan megőriz!",
          "en": "The pinned comprehension `for {name, ^max_t} <- active` preserves every tied winner cleanly!",
          "zh": "使用固定符 `^max_t` 的推导式精准保留所有并列最高温站点！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ad vissza a `Weather.warmest_report([{\"Hill\", 0}, {\"Park\", -4}, {\"Lake\", nil}])` hívás?",
        "en": "What does `Weather.warmest_report([{\"Hill\", 0}, {\"Park\", -4}, {\"Lake\", nil}])` return?",
        "zh": "调用 `Weather.warmest_report([{\"Hill\", 0}, {\"Park\", -4}, {\"Lake\", nil}])` 返回什么？"
      },
      "opts": [
        {
          "hu": "{:ok, {:warmest, 0, [{\"Hill\", 0}]}}",
          "en": "{:ok, {:warmest, 0, [{\"Hill\", 0}]}}",
          "zh": "{:ok, {:warmest, 0, [{\"Hill\", 0}]}}"
        },
        {
          "hu": "{:ok, :no_active_sensors}",
          "en": "{:ok, :no_active_sensors}",
          "zh": "{:ok, :no_active_sensors}"
        },
        {
          "hu": "{:ok, {:warmest, 0, [{\"Lake\", 0}]}}",
          "en": "{:ok, {:warmest, 0, [{\"Lake\", 0}]}}",
          "zh": "{:ok, {:warmest, 0, [{\"Lake\", 0}]}}"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `Lake` (`nil`) kiszűrődik, a `Hill` (`0°C`) megmarad és legyőzi a `Park` (`-4°C`) állomást.",
        "en": "`Lake` (`nil`) is excluded while `Hill` (`0°C`) legitimately beats `Park` (`-4°C`).",
        "zh": "`Lake`（`nil`）被排除，`Hill`（`0°C`）正确战胜 `Park`（`-4°C`）。"
      }
    }
  },
  {
    "id": "46-react-genserver-loop",
    "num": 46,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "ReAct Ágens ciklus: Farokrekurzív GenServer állapotgép",
      "en": "ReAct Agent Loop as a Tail-Recursive OTP State Machine",
      "zh": "ReAct 智能体闭环：尾递归 OTP 状态机"
    },
    "summary": {
      "hu": "Implementálj korlátozott lépésszámú Thought → Action → Observation ReAct ágenst tiszta mintaillesztéssel.",
      "en": "Implement a step-budgeted Thought → Action → Observation ReAct loop using pure pattern matching.",
      "zh": "用纯模式匹配与步数预算上限实现 Thought → Action → Observation ReAct 循环。"
    },
    "agenticNote": {
      "hu": "A `max_steps` korlát és a mintaillesztett állapotátmenetek megakadályozzák a végtelen LLM token-ciklusokat.",
      "en": "Explicit `max_steps` budgets and pattern-matched transitions make infinite LLM token loops impossible.",
      "zh": "显式 `max_steps` 预算与模式匹配状态迁移彻底杜绝大模型死循环烧钱。"
    },
    "code": "defmodule ReActAgent do\n  def run(prompt, opts), do: loop([%{role: :user, content: prompt}], Keyword.get(opts, :max_steps, 5))\n\n  defp loop(_hist, 0), do: {:error, :max_steps_exceeded}\n  defp loop(hist, steps_left) do\n    case LLM.next_action(hist) do\n      {:final, answer} -> {:ok, answer}\n      {:tool, name, args} ->\n        obs = ToolRegistry.call(name, args)\n        loop(hist ++ [%{role: :tool, name: name, obs: obs}], steps_left - 1)\n    end\n  end\nend",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "guard",
            "v": "steps_left == 0 -> halt"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A legelső klóz kemény lépéskorlátot szab — az ágens sosem futhat végtelen ciklusba.",
          "en": "The base clause enforces a hard step cap so the agent never loops forever.",
          "zh": "基准子句强制限制最大步数，绝不陷入无限循环。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "tco",
            "v": "tail-recursive observation loop"
          }
        ],
        "out": [
          "Tool weather_report => Park (-2°C)",
          "{:ok, \"Park is warmest at -2°C.\"}"
        ],
        "explain": {
          "hu": "Az eszköz megfigyelése (`obs`) bekerül a történetbe és farokrekurzívan indul a következő ReAct kör.",
          "en": "Tool observations append to history and tail-recurse cleanly to the next reasoning step.",
          "zh": "工具观察结果追加到历史上下文，尾递归进入下一轮推理。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik ebben a `ReActAgent`-ben, ha az LLM 5 kör után sem ad `{:final, answer}` választ?",
        "en": "What happens in this `ReActAgent` if the LLM never emits `{:final, answer}` within 5 steps?",
        "zh": "若大模型 5 轮内仍未给出 `{:final, answer}`，`ReActAgent` 会如何处理？"
      },
      "opts": [
        {
          "hu": "Megáll és `{:error, :max_steps_exceeded}` értékkel tér vissza",
          "en": "Halts cleanly and returns `{:error, :max_steps_exceeded}`",
          "zh": "干净中止并返回 `{:error, :max_steps_exceeded}`"
        },
        {
          "hu": "Végtelen ciklusba kerül",
          "en": "Loops forever",
          "zh": "陷入死循环"
        },
        {
          "hu": "Összeomlik",
          "en": "Crashes the VM",
          "zh": "虚拟机崩溃"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `defp loop(_hist, 0)` klóz determinisztikus biztonsági szelep minden éles ágensben.",
        "en": "A hard step-budget base clause is a non-negotiable guardrail in production agents.",
        "zh": "硬性步数上限基准子句是生产智能体的必备保险丝。"
      }
    }
  },
  {
    "id": "47-mcp-stdio-server",
    "num": 47,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Elixir MCP Szerver: JSON-RPC 2.0 Stdio + Ecto séma",
      "en": "Elixir MCP Server: JSON-RPC 2.0 Stdio + Native JSON",
      "zh": "Elixir MCP 服务器：原生 JSON-RPC 2.0 与 Ecto 校验"
    },
    "summary": {
      "hu": "Építs zéró-függőségű MCP szervert Elixir 1.18 natív `JSON` modullal és mintaillesztett metódus-dispatch-csel.",
      "en": "Build a clean MCP JSON-RPC 2.0 server using Elixir 1.18's native `JSON` module and pattern-matched dispatch.",
      "zh": "使用 Elixir 1.18 原生 `JSON` 模块和模式匹配分发构建标准 MCP 服务器。"
    },
    "agenticNote": {
      "hu": "A mintaillesztés közvetlenül a JSON-RPC `method` és `params` alakjára illeszkedik — tiszta, ellenőrizhető MCP protokoll-kezelés!",
      "en": "Pattern matching dispatches JSON-RPC `tools/list` and `tools/call` frames directly with zero boilerplate.",
      "zh": "模式匹配直接按 JSON-RPC 报文形态分发 `tools/list` 与 `tools/call`，代码极度清晰。"
    },
    "code": "def handle_rpc(%{\"id\" => id, \"method\" => \"tools/list\"}) do\n  %{jsonrpc: \"2.0\", id: id, result: %{tools: [%{name: \"weather_report\"}]}}\nend\n\ndef handle_rpc(%{\"id\" => id, \"method\" => \"tools/call\", \"params\" => %{\"name\" => \"weather_report\", \"arguments\" => args}}) do\n  res = Weather.warmest_report(args[\"readings\"] || [])\n  %{jsonrpc: \"2.0\", id: id, result: %{content: [%{type: \"text\", text: inspect(res)}]}}\nend",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "rpc",
            "v": "tools/list discovery"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az első klóz a kliens felfedezési kérésére (`tools/list`) válaszol az elérhető eszközök katalógusával.",
          "en": "The first clause answers MCP discovery (`tools/list`) with declared tool schemas.",
          "zh": "首子句响应 MCP 发现请求，声明可用工具清单。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "rpc",
            "v": "tools/call -> weather_report"
          }
        ],
        "out": [
          "{\"jsonrpc\":\"2.0\",\"id\":2,\"result\":{\"content\":[...]}}"
        ],
        "explain": {
          "hu": "A `tools/call` klóz lefuttatja a `Weather.warmest_report/1`-et és szabványos MCP `content` tömbben adja vissza.",
          "en": "`tools/call` executes the handler and wraps the result in a standard MCP `content` array.",
          "zh": "`tools/call` 执行处理函数并封装为标准 MCP `content` 响应。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik két alapvető JSON-RPC metódust kell támogatnia egy MCP tool szervernek?",
        "en": "Which two core JSON-RPC methods must an MCP tool server implement?",
        "zh": "MCP 工具服务器必须实现哪两个核心 JSON-RPC 方法？"
      },
      "opts": [
        {
          "hu": "`tools/list` és `tools/call`",
          "en": "`tools/list` and `tools/call`",
          "zh": "`tools/list` 与 `tools/call`"
        },
        {
          "hu": "`GET` és `POST`",
          "en": "`GET` and `POST`",
          "zh": "`GET` 与 `POST`"
        },
        {
          "hu": "`ping` és `exit`",
          "en": "`ping` and `exit`",
          "zh": "`ping` 与 `exit`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `tools/list` felfedi a sémákat, a `tools/call` pedig meghívja a kiválasztott eszközt.",
        "en": "`tools/list` advertises tool schemas and `tools/call` invokes a chosen tool.",
        "zh": "`tools/list` 公布工具模式，`tools/call` 触发工具执行。"
      }
    }
  },
  {
    "id": "48-multi-agent-otp-swarm",
    "num": 48,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Multi-Agent OTP Felügyelet: DynamicSupervisor Swarm",
      "en": "Multi-Agent OTP Supervision: DynamicSupervisor Swarm",
      "zh": "多智能体 OTP 监管集群：DynamicSupervisor 协作网"
    },
    "summary": {
      "hu": "Orkesztrálj Planner, Coder és Verifier ágenseket külön OTP folyamatokban `DynamicSupervisor` és `PubSub` üzenetekkel.",
      "en": "Orchestrate Planner, Coder, and Verifier agents as supervised BEAM processes communicating over `PubSub`.",
      "zh": "将规划、编码与验证智能体作为独立受监管 BEAM 进程，经由 `PubSub` 协同通信。"
    },
    "agenticNote": {
      "hu": "Az OTP pontosan az a rendszer, amire a multi-agent AI architektúrák vágynak: hibahatárok, automatikus újraindítás és nulla zárolás!",
      "en": "OTP is the native home of multi-agent AI: crisp fault boundaries, automatic restarts, and lock-free messaging!",
      "zh": "OTP 天生契合多智能体 AI：自带故障边界、自动重启与无锁异步通信！"
    },
    "code": "defmodule AgentSwarm do\n  def dispatch(task_id, roles) do\n    Enum.map(roles, fn role ->\n      spec = {RoleWorker, task_id: task_id, role: role}\n      DynamicSupervisor.start_child(AgentPool, spec)\n    end)\n  end\nend\n\nAgentSwarm.dispatch(\"audit-42\", [:planner, :coder, :verifier])",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "workers",
            "v": "3 isolated BEAM actors"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Mindhárom szerep (`:planner`, `:coder`, `:verifier`) külön memóriaterületen és külön hiba-határon belül fut.",
          "en": "Each role (`:planner`, `:coder`, `:verifier`) runs in its own isolated heap and fault boundary.",
          "zh": "三个角色各自独立堆内存与故障隔离边界。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "restarts",
            "v": "transient (:one_for_one)"
          }
        ],
        "out": [
          "[{:ok, #PID<0.210.0>}, {:ok, #PID<0.211.0>}, {:ok, #PID<0.212.0>}]"
        ],
        "explain": {
          "hu": "`restart: :transient` beállítással csak váratlan hiba esetén indulnak újra; sikeres befejezéskor tisztán kilépnek.",
          "en": "With `restart: :transient`, workers restart only on abnormal crash and exit cleanly when done.",
          "zh": "配置 `restart: :transient`，异常崩溃自动重启，正常完成即优雅退出。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért a `restart: :transient` az ideális gyermek-specifikáció befejeződő ágens-munkásokhoz?",
        "en": "Why is `restart: :transient` ideal for finite-task agent workers?",
        "zh": "为什么有限任务型智能体进程最适合 `restart: :transient`？"
      },
      "opts": [
        {
          "hu": "Csak abnormális hiba esetén indítja újra; `:normal` kilépésnél nem indítja el újra végtelenszer",
          "en": "Restarts only on abnormal crashes, not after normal completion",
          "zh": "仅在异常崩溃时重启，正常完成后不会反复重启"
        },
        {
          "hu": "Soha nem indítja újra",
          "en": "Never restarts",
          "zh": "永不重启"
        },
        {
          "hu": "Minden másodpercben újraindítja",
          "en": "Restarts every second",
          "zh": "每秒重启"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `:permanent` stratégia a sikeresen befejeződött munkást is újraindítaná — a `:transient` a helyes választás!",
        "en": "`:permanent` would restart finished jobs endlessly; `:transient` restarts crashes only.",
        "zh": "`:permanent` 会反复重启已完成任务，`:transient` 才是正确选择。"
      }
    }
  },
  {
    "id": "49-compiler-in-the-loop",
    "num": 49,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Compiler/Test-in-the-Loop önjavító Elixir ágens",
      "en": "Compiler/Test-in-the-Loop Self-Healing Elixir Agent",
      "zh": "编译与测试闭环（mix test）自修复智能体"
    },
    "summary": {
      "hu": "Kösd be a `mix compile --warnings-as-errors && mix test` parancsot determinisztikus ellenőrzőként az önjavító kódoló ágensbe.",
      "en": "Wire `mix compile --warnings-as-errors && mix test` as the deterministic verifier gate in a self-healing loop.",
      "zh": "将 `mix compile --warnings-as-errors && mix test` 接入自修复智能体的确定性验证门禁。"
    },
    "agenticNote": {
      "hu": "Az Elixir 1.18 fordító + ExUnit pontos fájl/sorszám diagnosztikája 1–2 kör alatt kijavíttatja az LLM-mel a hibás foltokat!",
      "en": "Elixir 1.18 compiler warnings plus ExUnit diffs guide LLMs to self-heal broken patches in 1–2 turns.",
      "zh": "Elixir 1.18 精确编译告警与 ExUnit 差异通常在 1–2 轮内引导大模型完成自修复。"
    },
    "code": "def verify_patch(repo_dir) do\n  case System.cmd(\"mix\", [\"test\", \"--warnings-as-errors\"], cd: repo_dir, stderr_to_stdout: true) do\n    {out, 0} -> {:ok, out}\n    {err, code} -> {:retry, %{exit_code: code, diagnostics: String.slice(err, 0, 2000)}}\n  end\nend",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "cmd",
            "v": "mix test --warnings-as-errors"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `System.cmd/3` közvetlenül, shell nélkül futtatja a Mix-et, és összegyűjti a stdout+stderr kimenetet.",
          "en": "`System.cmd/3` runs Mix directly without a shell and captures merged stdout/stderr.",
          "zh": "`System.cmd/3` 绕过 Shell 直接执行 Mix 并合并捕获完整诊断日志。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "feedback",
            "v": "truncated diagnostics -> agent"
          }
        ],
        "out": [
          "{:ok, \"54 tests, 0 failures\"}"
        ],
        "explain": {
          "hu": "Ha a kilépési kód != 0, a tömörített diagnosztika visszakerül az ágens kontextusába javításra.",
          "en": "On non-zero exit, bounded diagnostics feed straight back to the coding agent.",
          "zh": "非零退出时将截断后的精准报错回传智能体触发自动修复。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért vágjuk meg `String.slice(err, 0, 2000)`-rel a fordító hibaüzenetét a self-healing körben?",
        "en": "Why slice compiler/test error output to ~2000 chars before feeding it back to the agent?",
        "zh": "在自修复循环中为何要将错误日志截断在约 2000 字符？"
      },
      "opts": [
        {
          "hu": "Megóvja a kontextusablakot és az első, gyökérokot jelző hibákra fókuszálja az ágenst",
          "en": "Protects context budget and focuses the agent on the leading root-cause errors",
          "zh": "保护上下文预算并让智能体聚焦最前方的根因报错"
        },
        {
          "hu": "Mert az Elixir nem kezel hosszabb sztringet",
          "en": "Elixir strings max at 2000 chars",
          "zh": "Elixir 字符串上限 2000"
        },
        {
          "hu": "Hogy elrejtse a hibát",
          "en": "To hide errors",
          "zh": "隐藏错误"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A legelső fordítási hiba okozza az összes további kaszkád-hibát — a fókuszált visszajelzés gyorsabban konvergál.",
        "en": "Fixing the first root-cause error eliminates cascading noise and converges faster.",
        "zh": "修复首个根因错误即可消除后续连锁噪声，收敛更快。"
      }
    }
  },
  {
    "id": "50-pro-local-vector-rag",
    "num": 50,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Helyi Vector RAG: Bumblebee + Pgvector + LiveView",
      "en": "[PRO] Local Vector RAG: Bumblebee + Pgvector + LiveView",
      "zh": "[PRO] 本地向量 RAG：Bumblebee + Pgvector + LiveView"
    },
    "summary": {
      "hu": "Építs 100%-ban házon belüli Elixir RAG motort: `Nx.Serving` beágyazás + `Pgvector` keresés + LiveView streamelés.",
      "en": "Build a 100% in-house Elixir RAG pipeline: `Nx.Serving` embeddings + `Pgvector` retrieval + LiveView streaming.",
      "zh": "构建全栈自托管 Elixir RAG 引擎：`Nx.Serving` 嵌入 + `Pgvector` 检索 + LiveView 流式呈现。"
    },
    "agenticNote": {
      "hu": "Egyetlen BEAM release kezeli a webfelületet, a lokális embedding modellt és a PostgreSQL vektor-keresést — nulla Python, nulla külső SaaS!",
      "en": "One single BEAM release serves LiveView, local embeddings, and Postgres vector retrieval — zero Python sidecars!",
      "zh": "单一 BEAM Release 统管前端、本地嵌入模型与 Postgres 向量检索，彻底告别 Python 侧车！"
    },
    "code": "def retrieve_context(tenant_id, question) do\n  %{embedding: tensor} = Nx.Serving.batched_run(LocalEmbedder, question)\n  vec = Pgvector.new(Nx.to_flat_list(tensor))\n\n  from(c in Chunk,\n    where: c.tenant_id == ^tenant_id,\n    order_by: cosine_distance(c.embedding, ^vec),\n    limit: 5\n  ) |> Repo.all()\nend",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "embedder",
            "v": "local Nx.Serving (0 external API)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A kérdés helyben, az OTP fában futó Bumblebee modellel vektorizálódik.",
          "en": "The user's question embeds locally inside your supervised Bumblebee `Nx.Serving`.",
          "zh": "用户提问直接在 OTP 监督的本地 Bumblebee 模型内完成向量化。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "retrieval",
            "v": "tenant-scoped Top-5 HNSW"
          }
        ],
        "out": [
          "[%Chunk{id: 14, title: \"OTP Supervision\"}]"
        ],
        "explain": {
          "hu": "A `tenant_id` szűréssel együtt futó pgvector keresés szivárgásmentes kontextust ad az ágensnek.",
          "en": "Tenant-scoped pgvector search returns grounded, isolated citations in milliseconds.",
          "zh": "带租户隔离的 pgvector 毫秒级返回可溯源知识片段。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen infrastruktúra-egyszerűsítést ad a `Bumblebee + Nx.Serving + Pgvector` Elixir stack?",
        "en": "What architectural simplification does `Bumblebee + Nx.Serving + Pgvector` deliver?",
        "zh": "`Bumblebee + Nx.Serving + Pgvector` 带来怎样的架构极简化？"
      },
      "opts": [
        {
          "hu": "UI, helyi embedding és relációs/vektoros tár egyetlen OTP + Postgres rendszerben, Python nélkül",
          "en": "UI, local embeddings, and relational+vector storage in one OTP + Postgres stack with zero Python sidecars",
          "zh": "界面、本地嵌入与关系/向量存储合一于单一 OTP + Postgres 栈，无需 Python 服务"
        },
        {
          "hu": "Nincs szükség adatbázisra",
          "en": "No database needed",
          "zh": "不需要数据库"
        },
        {
          "hu": "Böngészőben fut a Postgres",
          "en": "Runs Postgres in browser",
          "zh": "在浏览器跑 Postgres"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Kevesebb mozgó alkatrész = kisebb késleltetés, egyszerűbb deploy és teljes adatvédelem.",
        "en": "Fewer moving parts mean lower latency, simpler ops, and total data sovereignty.",
        "zh": "更少组件意味着更低延迟、极简运维与 100% 数据主权。"
      }
    }
  },
  {
    "id": "51-pro-sandboxed-beam",
    "num": 51,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Sandboxed Ágens Végrehajtás: Izolált Port + Quota",
      "en": "[PRO] Sandboxed Agent Execution: Isolated Port + Resource Caps",
      "zh": "[PRO] 沙箱化智能体执行：隔离进程 + 内存/时间配额"
    },
    "summary": {
      "hu": "Futtass nem megbízható kódellenőrzést `max_heap_size` BEAM folyamat-korláttal és OS-izolált timeouttal.",
      "en": "Run untrusted evaluation steps under hard BEAM `max_heap_size` limits and OS-level timeout cages.",
      "zh": "用硬性 BEAM `max_heap_size` 内存配额与操作系统超时笼安全运行不可信任务。"
    },
    "agenticNote": {
      "hu": "A BEAM `Process.flag(:max_heap_size, ...)` megöli a túlfutó folyamatot még mielőtt a szerver memóriáját veszélyeztetné!",
      "en": "BEAM's `max_heap_size` process flag kills runaway computations instantly before they ever impact neighboring tenants.",
      "zh": "BEAM 的 `max_heap_size` 标志会在失控任务影响其他租户前立即将其精准终止！"
    },
    "code": "def run_sandboxed(fun, timeout_ms \\\\ 1_500) do\n  task = Task.Supervisor.async_nolink(SandboxTasks, fn ->\n    Process.flag(:max_heap_size, %{size: 500_000, kill: true})\n    fun.()\n  end)\n  case Task.yield(task, timeout_ms) || Task.shutdown(task, :brutal_kill) do\n    {:ok, res} -> {:ok, res}\n    nil -> {:error, :timeout}\n    {:exit, reason} -> {:error, {:sandbox_killed, reason}}\n  end\nend",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "heap_cap",
            "v": "500k words (~4MB), kill: true"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `max_heap_size` egyedi folyamat-szintű memóriakorlátot szab — a BEAM egyik legkevésbé ismert szuperereje!",
          "en": "`max_heap_size` enforces a per-process RAM ceiling — one of the BEAM's greatest safety superpowers!",
          "zh": "`max_heap_size` 施加单进程硬内存天花板，是 BEAM 最强安全特性之一！"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "timeout_kill",
            "v": ":brutal_kill after 1.5s"
          }
        ],
        "out": [
          "{:ok, :safe_result}"
        ],
        "explain": {
          "hu": "A `Task.yield || Task.shutdown(:brutal_kill)` garantálja a kemény időkorlátot zombi folyamatok nélkül.",
          "en": "`Task.yield || Task.shutdown(:brutal_kill)` guarantees hard wall-clock termination with zero leaks.",
          "zh": "`Task.yield || Task.shutdown(:brutal_kill)` 保障硬超时强杀，零僵尸进程。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit csinál a `Process.flag(:max_heap_size, %{size: 500_000, kill: true})`?",
        "en": "What does `Process.flag(:max_heap_size, %{size: 500_000, kill: true})` enforce?",
        "zh": "`Process.flag(:max_heap_size, %{size: 500_000, kill: true})` 强制什么？"
      },
      "opts": [
        {
          "hu": "Ha a folyamat heapje túllépi a korlátot, a BEAM azonnal megöli csak azt az egy folyamatot",
          "en": "Kills only that single process immediately if its heap exceeds the cap",
          "zh": "该进程堆内存超限时 BEAM 立即仅终止该进程"
        },
        {
          "hu": "Leállítja az egész VM-et",
          "en": "Halts the whole VM",
          "zh": "关闭整个虚拟机"
        },
        {
          "hu": "Növeli a RAM-ot",
          "en": "Allocates more RAM",
          "zh": "增加内存"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Tökéletes per-process védőketrec többbérlős AI platformokhoz.",
        "en": "Ideal per-process memory containment for multi-tenant AI platforms.",
        "zh": "多租户 AI 平台理想的进程级内存防护笼。"
      }
    }
  },
  {
    "id": "52-pro-cluster-horde",
    "num": 52,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Elosztott Singleton Ágensek: Horde & PartitionSupervisor",
      "en": "[PRO] Distributed Agent Clusters: PartitionSupervisor & Horde",
      "zh": "[PRO] 分布式集群扩展：PartitionSupervisor 与 Horde"
    },
    "summary": {
      "hu": "Skálázd vízszintesen az ágens-folyamatokat `PartitionSupervisor`-ral minden CPU magra és több szerverre.",
      "en": "Scale hot registries and agent pools linearly across CPU cores with `PartitionSupervisor`.",
      "zh": "用 `PartitionSupervisor` 将热点注册表与智能体池线性扩展至全部 CPU 核心与多节点。"
    },
    "agenticNote": {
      "hu": "Egyetlen `DynamicSupervisor` több tízezer másodpercenkénti spawnnál szűk keresztmetszet lehet — a `PartitionSupervisor` magonként osztja szét!",
      "en": "Wrapping `DynamicSupervisor` in `PartitionSupervisor` removes single-supervisor contention at massive scale.",
      "zh": "用 `PartitionSupervisor` 包装 `DynamicSupervisor` 可彻底消除超高并发下的单点争用。"
    },
    "code": "children = [\n  {PartitionSupervisor, child_spec: DynamicSupervisor, name: Academy.AgentPools}\n]\n\n# Route each tenant consistently to its shard:\nDynamicSupervisor.start_child(\n  {:via, PartitionSupervisor, {Academy.AgentPools, tenant_id}},\n  {AgentWorker, tenant_id: tenant_id}\n)",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "partitions",
            "v": "System.schedulers_online()"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Alapértelmezésben annyi partíció indul, ahány CPU mag van — nulla kézi sharding logika!",
          "en": "Spawns one partition per CPU scheduler automatically with zero manual sharding code.",
          "zh": "默认按 CPU 调度器核数自动分片，零手写分片逻辑。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "routing",
            "v": "consistent hash on tenant_id"
          }
        ],
        "out": [
          "{:ok, #PID<0.402.0>}"
        ],
        "explain": {
          "hu": "A `{:via, PartitionSupervisor, {pool, key}}` determinisztikusan osztja el a terhelést a magok között.",
          "en": "`{:via, PartitionSupervisor, {pool, key}}` spreads load evenly across every core.",
          "zh": "`{:via, PartitionSupervisor, ...}` 将租户负载均匀哈希分散到全部核心。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen szűk keresztmetszetet old fel a `PartitionSupervisor`?",
        "en": "What bottleneck does `PartitionSupervisor` eliminate?",
        "zh": "`PartitionSupervisor` 消除了什么性能瓶颈？"
      },
      "opts": [
        {
          "hu": "Egyetlen supervisor vagy GenServer postaláda-versengését sokmagos gépeken",
          "en": "Single-supervisor or single-GenServer mailbox contention on multi-core servers",
          "zh": "多核服务器上单个监督者或 GenServer 的邮箱争用瓶颈"
        },
        {
          "hu": "HTML méretét",
          "en": "HTML payload size",
          "zh": "HTML 体积"
        },
        {
          "hu": "Lemezsebességet",
          "en": "Disk speed",
          "zh": "磁盘速度"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az Elixir 1.14+ beépített `PartitionSupervisor`-a 1 sorral skálázza a forró folyamatokat.",
        "en": "Built-in `PartitionSupervisor` scales hot processes horizontally in one line.",
        "zh": "内置 `PartitionSupervisor` 一行代码即可横向扩展热点进程。"
      }
    }
  },
  {
    "id": "53-pro-hot-code-telemetry",
    "num": 53,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Ipari Telemetria: OpenTelemetry & Distributed Tracing",
      "en": "[PRO] Industrial Observability: OpenTelemetry & BEAM Tracing",
      "zh": "[PRO] 工业级可观测性：OpenTelemetry 与全链路追踪"
    },
    "summary": {
      "hu": "Kövesd végig a LiveView kattintástól az Oban jobon át az LLM hívásig és Postgres lekérdezésig a teljes trace-t.",
      "en": "Propagate OpenTelemetry trace context seamlessly from LiveView → Oban → LLM → PostgreSQL.",
      "zh": "将 OpenTelemetry 追踪上下文从 LiveView 经 Oban 贯通至大模型与 PostgreSQL。"
    },
    "agenticNote": {
      "hu": "Az Oban job `meta` mezőjébe mentett W3C `traceparent` összeköti az aszinkron háttér-ágenseket az eredeti felhasználói kéréssel.",
      "en": "Storing W3C `traceparent` inside Oban job metadata stitches async agents back to the user's trace.",
      "zh": "在 Oban 任务元数据中透传 W3C `traceparent`，将异步智能体无缝串联回原始用户请求链路。"
    },
    "code": "require OpenTelemetry.Tracer, as: Tracer\n\nTracer.with_span \"agent.audit_repo\", %{attributes: %{\"repo\" => repo}} do\n  Tracer.set_attribute(\"agent.steps\", 3)\n  RepoAuditor.run(repo)\nend",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "span",
            "v": "agent.audit_repo"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Tracer.with_span` automatikusan rögzíti a kezdetet, véget, hibákat és a szülő-gyermek trace kapcsolatot.",
          "en": "`Tracer.with_span` captures duration, exceptions, and parent-child span hierarchy automatically.",
          "zh": "`Tracer.with_span` 自动记录起止时间、异常与父子 Span 关系。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "attrs",
            "v": "repo + agent.steps=3"
          }
        ],
        "out": [
          "Span exported -> OTLP collector (142ms)"
        ],
        "explain": {
          "hu": "Minden ágens-lépés költsége és késleltetése megjelenik Grafanában/Jaegerben.",
          "en": "Every agent step's latency and token cost surfaces directly in Grafana or Jaeger.",
          "zh": "每步智能体耗时与成本直观呈现于 Grafana 或 Jaeger。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan köthető össze egy aszinkron Oban háttér-ágens trace-e az eredeti HTTP/LiveView kéréssel?",
        "en": "How do you link an async Oban agent job's trace back to the originating HTTP/LiveView request?",
        "zh": "如何将异步 Oban 智能体任务与原始 HTTP/LiveView 请求的追踪链路关联？"
      },
      "opts": [
        {
          "hu": "A W3C `traceparent` kontextus elmentésével a job argumentumaiba/meta mezőjébe",
          "en": "Injecting the W3C `traceparent` context into job metadata and extracting it in `perform/1`",
          "zh": "将 W3C `traceparent` 写入任务元数据并在 `perform/1` 中恢复"
        },
        {
          "hu": "Globális változóval",
          "en": "With a global variable",
          "zh": "使用全局变量"
        },
        {
          "hu": "Nem lehetséges",
          "en": "Not possible",
          "zh": "无法实现"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A W3C Trace Context szabvány átível szinkron és aszinkron munkasorokon is.",
        "en": "W3C Trace Context propagation bridges synchronous requests and async Oban queues cleanly.",
        "zh": "W3C Trace Context 标准传播轻松打通同步请求与异步任务队列。"
      }
    }
  },
  {
    "id": "54-pro-autonomous-repo-auditor",
    "num": 54,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Capstone: Autonóm Elixir/Phoenix Repo Auditor",
      "en": "[PRO] Capstone: Autonomous Elixir/Phoenix Repo Auditor",
      "zh": "[PRO] 终极实战：自主 Elixir/Phoenix 仓库审计智能体"
    },
    "summary": {
      "hu": "Kombináld a `Code.string_to_quoted/1` AST elemzőt, `Task.async_stream`-et és a `mix compile --warnings-as-errors && mix test` kaput.",
      "en": "Combine Elixir's native `Code.string_to_quoted/1` AST walker, `Task.async_stream`, and `mix test` verification into an autonomous auditor.",
      "zh": "融合原生 `Code.string_to_quoted/1` AST 扫描、`Task.async_stream` 并发与 `mix test` 门禁，构建自主代码审计智能体。"
    },
    "agenticNote": {
      "hu": "Mivel az Elixir AST tiszta adatszerkezet, az Autonóm Repo Auditor regex helyett 100%-os pontossággal kiszúrja a veszélyes `String.to_atom/1` vagy `System.shell/1` hívásokat!",
      "en": "Using Elixir's own AST parser instead of brittle regex, the Repo Auditor catches unsafe `String.to_atom/1` and `System.shell/1` calls with 100% precision!",
      "zh": "直接解析 Elixir 原生 AST 而非脆弱正则，精准揪出 `String.to_atom/1` 与 `System.shell/1` 高危调用！"
    },
    "code": "defmodule RepoAuditor do\n  @banned [{String, :to_atom}, {System, :shell}]\n\n  def audit_file(path) do\n    {:ok, ast} = path |> File.read!() |> Code.string_to_quoted()\n    {_, hits} = Macro.prewalk(ast, [], fn\n      {{:., _, [{:__aliases__, _, [mod]}, fun]}, meta, _} = node, acc ->\n        if {Module.concat([mod]), fun} in @banned, do: {node, [{path, meta[:line], fun} | acc]}, else: {node, acc}\n      node, acc -> {node, acc}\n    end)\n    Enum.reverse(hits)\n  end\nend",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "parser",
            "v": "Code.string_to_quoted/1"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A beépített Elixir fordító-parszer pontos AST fát ad sorszám-metaadatokkal (`meta[:line]`).",
          "en": "Elixir's built-in parser returns exact AST nodes annotated with `meta[:line]`.",
          "zh": "内置解析器输出携带精确 `meta[:line]` 行号的完整 AST。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "walker",
            "v": "Macro.prewalk/3"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Macro.prewalk/3` végigjárja a teljes fát és összegyűjti a tiltott biztonsági mintákat (pl. `String.to_atom`, `System.shell`).",
          "en": "`Macro.prewalk/3` walks every AST node collecting banned security patterns with zero false positives from comments.",
          "zh": "`Macro.prewalk/3` 遍历整棵语法树精准捕获高危调用，绝不受注释误报干扰。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "findings",
            "v": "[{\"lib/auth.ex\", 19, :to_atom}]"
          }
        ],
        "out": [
          "Audited 48 files via Task.async_stream",
          "CRITICAL lib/auth.ex:19 -> Replace String.to_atom with Registry"
        ],
        "explain": {
          "hu": "A Repo Auditor elkészíti a javítást, majd `mix compile --warnings-as-errors && mix test` paranccsal hitelesíti a PR-t!",
          "en": "The auditor proposes the fix and verifies it via `mix compile --warnings-as-errors && mix test`!",
          "zh": "审计智能体生成修复补丁，并通过 `mix compile --warnings-as-errors && mix test` 闭环验证！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért pontosabb a `Code.string_to_quoted/1` + `Macro.prewalk/3` mint a regex alapú kód-audit?",
        "en": "Why is `Code.string_to_quoted/1` + `Macro.prewalk/3` superior to regex-based code auditing?",
        "zh": "为什么 `Code.string_to_quoted/1` 搭配 `Macro.prewalk/3` 优于正则审计代码？"
      },
      "opts": [
        {
          "hu": "Valódi szintaxisfán (AST) keres pontos sorszámmal, nem tévesztik meg kommentek és sztringek",
          "en": "Inspects the real AST with exact line numbers, ignoring comments and string literals",
          "zh": "基于真实语法树与精确行号分析，不被注释和字符串误导"
        },
        {
          "hu": "Mert lefuttatja a kódot",
          "en": "Because it executes the code",
          "zh": "因为它会执行代码"
        },
        {
          "hu": "Mert törli a fájlokat",
          "en": "Because it deletes files",
          "zh": "因为它会删除文件"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A statikus AST elemzés biztonságos (nem hajtja végre a vizsgált kódot) és 100%-ban pontos.",
        "en": "Static AST analysis never executes untrusted code and eliminates regex false positives.",
        "zh": "静态 AST 审计不执行不可信代码且彻底消除正则误报。"
      }
    }
  }
];
window.ACADEMY_LESSONS = [...window.ACADEMY_LESSONS_PART1, ...window.ACADEMY_LESSONS_PART2];
