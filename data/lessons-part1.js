window.ACADEMY_LESSONS_PART1 = [
  {
    "id": "01-immutability-match",
    "num": 1,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Változatlanság és mintaillesztés (= operátor)",
      "en": "Immutability & Pattern Matching (The = Operator)",
      "zh": "不可变性与模式匹配（= 运算符）"
    },
    "summary": {
      "hu": "Értsd meg, miért nem értékadás, hanem mintaillesztés az `=` operátor Elixirben.",
      "en": "Discover why `=` is the match operator in Elixir rather than imperative assignment.",
      "zh": "理解为什么 Elixir 中的 `=` 是模式匹配运算符而非传统赋值。"
    },
    "agenticNote": {
      "hu": "Az immutabilitás kizárja a megosztott memória-sérülést, amikor több száz BEAM ágens-folyamat dolgozik párhuzamosan.",
      "en": "Immutability guarantees zero shared-memory corruption when hundreds of BEAM agent processes run concurrently.",
      "zh": "不可变性确保数百个并发 BEAM 智能体进程绝不产生共享内存竞争。"
    },
    "code": "{:ok, station, temp_c} = {:ok, \"Hill\", -7}\nIO.puts(\"#{station}: #{temp_c}°C\")\n# Pin operator ^ asserts equality without rebinding:\n^temp_c = -7",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "station",
            "v": "\"Hill\""
          },
          {
            "k": "temp_c",
            "v": "-7"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A bal oldali tuple minta szétbontja a jobb oldali értéket és beköti a változókat.",
          "en": "The left tuple pattern destructures the right-hand tuple and binds variables.",
          "zh": "左侧元组模式解构右侧数据并绑定变量。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "stdout",
            "v": "Hill: -7°C"
          }
        ],
        "out": [
          "Hill: -7°C"
        ],
        "explain": {
          "hu": "A `#{...}` sztring-interpoláció tisztán formázza a kimenetet.",
          "en": "`#{...}` string interpolation formats the bound values cleanly.",
          "zh": "`#{...}` 字符串插值清晰输出绑定结果。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "pin_check",
            "v": "^temp_c == -7 (match!)"
          }
        ],
        "out": [
          "Hill: -7°C",
          "-7"
        ],
        "explain": {
          "hu": "A pin operátor (`^temp_c`) megakadályozza az újrakötést és értékegyezést ellenőriz.",
          "en": "The pin operator (`^temp_c`) prevents rebinding and asserts the existing value matches.",
          "zh": "固定运算符 `^temp_c` 禁止重新绑定，强制校验现有值相等。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit csinál a pin operátor (`^x = 5`) Elixirben?",
        "en": "What does the pin operator (`^x = 5`) do in Elixir?",
        "zh": "Elixir 中的固定运算符 `^x = 5` 起什么作用？"
      },
      "opts": [
        {
          "hu": "A meglévő `x` értékhez illeszt újrakötés nélkül",
          "en": "Matches against `x`'s existing value instead of rebinding it",
          "zh": "与 `x` 的当前值匹配而不重新绑定"
        },
        {
          "hu": "Hatványoz",
          "en": "Computes exponentiation",
          "zh": "计算幂运算"
        },
        {
          "hu": "Mutálhatóvá teszi x-et",
          "en": "Makes x mutable",
          "zh": "使 x 变为可变"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ha `x` nem 5, a `^x = 5` azonnal `MatchError` kivételt dob.",
        "en": "If `x` is not 5, `^x = 5` immediately raises `MatchError`.",
        "zh": "若 `x` 不等于 5，`^x = 5` 会立刻抛出 `MatchError`。"
      }
    }
  },
  {
    "id": "02-atoms-tuples-results",
    "num": 2,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Atomok és {:ok, value} / {:error, reason} tuple-ök",
      "en": "Atoms & Tagged {:ok, val} / {:error, reason} Tuples",
      "zh": "原子（Atom）与 {:ok, val} / {:error, reason} 结果元组"
    },
    "summary": {
      "hu": "Modellezz explicit siker/hiba kimeneteket idiomatikus Elixir címkézett tuple-ökkel kivételek helyett.",
      "en": "Model explicit success and failure outcomes with tagged tuples instead of silent exceptions.",
      "zh": "用惯用的标签元组显式表达成功与失败，替代隐式异常。"
    },
    "agenticNote": {
      "hu": "Minden MCP eszköz és LLM hívás `{:ok, data}` vagy `{:error, reason}` tuple-t ad vissza, így az ágens ciklus minden hibaágat kezel.",
      "en": "Every MCP tool and LLM call returns `{:ok, data}` or `{:error, reason}` so agent loops handle errors explicitly.",
      "zh": "每个 MCP 工具与大模型调用都返回 `{:ok, data}` 或 `{:error, reason}`，让智能体显式处理所有错误分支。"
    },
    "code": "defmodule Sensor do\n  def parse(nil), do: {:error, :offline}\n  def parse(t) when is_integer(t), do: {:ok, t}\nend\n\nSensor.parse(0)   # => {:ok, 0}\nSensor.parse(nil) # => {:error, :offline}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "clause_1",
            "v": "parse(nil) -> {:error, :offline}"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az első függvényág elkapja a `nil`-t (offline szenzor) — sosem keveri össze a `0`-val!",
          "en": "The first clause catches `nil` (offline sensor) cleanly without ever confusing it with `0`.",
          "zh": "第一个函数子句精准捕获离线 `nil`，绝不与 `0` 混淆。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "result_0",
            "v": "{:ok, 0}"
          },
          {
            "k": "result_nil",
            "v": "{:error, :offline}"
          }
        ],
        "out": [
          "{:ok, 0}",
          "{:error, :offline}"
        ],
        "explain": {
          "hu": "A `0` egész szám illeszkedik a második ágra (`is_integer(0)` igaz), így `{:ok, 0}` lesz!",
          "en": "`0` satisfies `is_integer(0)` and returns `{:ok, 0}` cleanly.",
          "zh": "`0` 满足 `is_integer(0)` 守卫，正确返回 `{:ok, 0}`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi az Elixirben a `nil` és a `0` közötti igazságérték-különbség?",
        "en": "What is the truthiness difference between `nil` and `0` in Elixir?",
        "zh": "Elixir 中 `nil` 和 `0` 的真值性有何区别？"
      },
      "opts": [
        {
          "hu": "Csak a `nil` és a `false` hamis; a `0` igaz (truthy)!",
          "en": "Only `nil` and `false` are falsy; `0` is truthy!",
          "zh": "只有 `nil` 和 `false` 为假，`0` 为真！"
        },
        {
          "hu": "Mindkettő hamis",
          "en": "Both are falsy",
          "zh": "两者都为假"
        },
        {
          "hu": "A `0` hiba",
          "en": "`0` raises an error",
          "zh": "`0` 会报错"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Elixirben kizárólag `false` és `nil` hamis — a `0`, az `\"\"` és az `[]` is igaz (truthy).",
        "en": "In Elixir only `false` and `nil` are falsy; `0`, `\"\"`, and `[]` are all truthy.",
        "zh": "Elixir 中仅 `false` 和 `nil` 为假，其余值包括 `0` 皆为真。"
      }
    }
  },
  {
    "id": "03-pipe-operator",
    "num": 3,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "A csővezeték operátor (|>) és adattranszformáció",
      "en": "The Pipe Operator (|>) & Data Pipelines",
      "zh": "管道运算符（|>）与清晰数据流"
    },
    "summary": {
      "hu": "Láncolj tiszta függvényeket felülről lefelé olvasható `|>` adatfolyammá.",
      "en": "Chain pure transformations top-to-bottom using Elixir's signature `|>` pipe operator.",
      "zh": "使用 Elixir 标志性的 `|>` 管道符自上而下串联纯函数转换。"
    },
    "agenticNote": {
      "hu": "A `|>` csővezetékek ideálisak LLM prompt-előkészítéshez és tool-kimenet tisztításhoz mellékhatások nélkül.",
      "en": "`|>` pipelines make prompt sanitization and tool-output parsing transparent and side-effect free.",
      "zh": "`|>` 管道让提示词清洗与工具输出解析一目了然且无副作用。"
    },
    "code": "readings = [{\"Hill\", -7}, {\"Park\", -2}, {\"Lake\", nil}]\n\nreadings\n|> Enum.reject(fn {_name, t} -> is_nil(t) end)\n|> Enum.max_by(fn {_name, t} -> t end, fn -> nil end)\n|> IO.inspect(label: \"Warmest\")",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "after_reject",
            "v": "[{\"Hill\", -7}, {\"Park\", -2}]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `|>` az előző kifejezés eredményét mindig a következő függvény ELSŐ argumentumaként adja át.",
          "en": "`|>` injects the previous expression's result as the FIRST argument to the next function.",
          "zh": "`|>` 将上一步结果自动作为下一步函数的第一个参数传入。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "warmest",
            "v": "{\"Park\", -2}"
          }
        ],
        "out": [
          "Warmest: {\"Park\", -2}"
        ],
        "explain": {
          "hu": "Az `Enum.max_by/3` üres lista esetén a 3. argumentum fallback függvényével (`nil`) tér vissza hiba nélkül!",
          "en": "`Enum.max_by/3` accepts an empty-fallback function returning `nil` so total outages never crash.",
          "zh": "`Enum.max_by/3` 传入空集合兜底函数返回 `nil`，全站离线也不崩溃。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hányadik argumentumként adja át a `|>` operátor az előző lépés eredményét?",
        "en": "Which argument position does `|>` pass the previous value into?",
        "zh": "`|>` 管道符将上一步结果传入目标函数的第几个参数？"
      },
      "opts": [
        {
          "hu": "Mindig az első (1.) argumentumként",
          "en": "Always the 1st argument",
          "zh": "始终作为第 1 个参数"
        },
        {
          "hu": "Az utolsó argumentumként",
          "en": "The last argument",
          "zh": "最后一个参数"
        },
        {
          "hu": "Kulcsszavas opcióként",
          "en": "As a keyword option",
          "zh": "作为关键字选项"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ezért veszi át az Elixir `Enum`, `Map` és `String` modulok minden függvénye első paraméterként az adatstruktúrát.",
        "en": "That is why `Enum`, `Map`, and `String` functions always take the subject data as parameter 1.",
        "zh": "因此 Elixir 标准库所有模块函数都将主数据放在第一位。"
      }
    }
  },
  {
    "id": "04-lists-maps-structs",
    "num": 4,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Listák, Map-ek és típusos Struct-ok",
      "en": "Lists, Maps & Compile-Time Checked Structs",
      "zh": "列表、映射与编译期校验的 Struct"
    },
    "summary": {
      "hu": "Definiálj kötelező mezőket (`@enforce_keys`) tartalmazó structokat és frissítsd őket immutábilisan.",
      "en": "Define structs with `@enforce_keys` and update fields safely with `%{s | field: val}`.",
      "zh": "用 `@enforce_keys` 定义强结构 Struct，并用不可变更新语法防止拼写错误。"
    },
    "agenticNote": {
      "hu": "A `%{station | temp_c: -2}` frissítési szintaxis fordítási időben elkapja az elgépelt kulcsokat — védelem az LLM elírások ellen.",
      "en": "Struct update syntax `%{station | temp_c: -2}` catches misspelled keys at compile time.",
      "zh": "Struct 更新语法在编译期即捕获字段拼写错误，防止大模型幻觉字段。"
    },
    "code": "defmodule Station do\n  @enforce_keys [:name]\n  defstruct [:name, temp_c: nil]\nend\n\nlake = %Station{name: \"Lake\"}\nupdated = %{lake | temp_c: 0}\nIO.inspect(updated)",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "enforce_keys",
            "v": "[:name]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `@enforce_keys [:name]` megakadályozza, hogy név nélküli `%Station{}` létrejöhessen.",
          "en": "`@enforce_keys [:name]` prevents constructing a `%Station{}` without a name.",
          "zh": "`@enforce_keys [:name]` 禁止创建缺少名称的 `%Station{}`。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "lake.temp_c",
            "v": "nil"
          },
          {
            "k": "updated.temp_c",
            "v": "0"
          }
        ],
        "out": [
          "%Station{name: \"Lake\", temp_c: 0}"
        ],
        "explain": {
          "hu": "Az eredeti `lake` változatlan marad (`nil`), miközben `updated` egy új struct `temp_c: 0` értékkel.",
          "en": "Original `lake` remains immutable (`nil`), while `updated` holds `temp_c: 0`.",
          "zh": "原 `lake` 保持不可变（`nil`），新结构体 `updated` 的 `temp_c` 为 `0`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik, ha `%{lake | temprature: 5}` (elgépelt kulcs) kódot futtatsz?",
        "en": "What happens when you write `%{lake | temprature: 5}` with a misspelled key?",
        "zh": "如果更新 Struct 时拼错字段名 `%{lake | temprature: 5}` 会怎样？"
      },
      "opts": [
        {
          "hu": "KeyError kivételt dob (a `|` szintaxis csak létező kulcsot frissít)",
          "en": "Raises KeyError (`|` only updates existing keys)",
          "zh": "抛出 KeyError（`|` 仅允许更新已存在字段）"
        },
        {
          "hu": "Új mezőt ad hozzá",
          "en": "Adds a new field silently",
          "zh": "静默新增一个字段"
        },
        {
          "hu": "Figyelmen kívül hagyja",
          "en": "Ignores it",
          "zh": "忽略该操作"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `%{struct | key: val}` szigorú garanciát ad arra, hogy sosem csúszik be elgépelt mező.",
        "en": "Strict update syntax prevents typo-induced silent bugs.",
        "zh": "严格更新语法彻底拦截字段拼写缺陷。"
      }
    }
  },
  {
    "id": "05-pattern-clauses-guards",
    "num": 5,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Többágú függvények és guard kifejezések",
      "en": "Multi-Clause Functions & Guard Expressions",
      "zh": "多子句函数与 Guard 守卫表达式"
    },
    "summary": {
      "hu": "Helyettesíts mély `if/else` blokkokat deklaratív függvényfejekkel és `when` guardokkal.",
      "en": "Replace nested `if/else` pyramids with declarative multi-clause function heads and `when` guards.",
      "zh": "用声明式多子句函数头和 `when` 守卫取代深层 `if/else` 嵌套。"
    },
    "agenticNote": {
      "hu": "Ágens-routerekben a multi-clause pattern matching tisztán választja szét a tool-hívásokat típus és jogosultság szerint.",
      "en": "Agent routers use multi-clause heads to dispatch tool calls cleanly by shape and permissions.",
      "zh": "智能体路由器通过多子句模式匹配按载荷形态与权限分派工具。"
    },
    "code": "defmodule Alert do\n  def classify(nil), do: :offline\n  def classify(t) when is_number(t) and t < 0, do: :freeze\n  def classify(0), do: :zero_point\n  def classify(t) when is_number(t), do: :above_zero\nend\n\nIO.inspect([Alert.classify(nil), Alert.classify(-7), Alert.classify(0)])",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "nil",
            "v": ":offline"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az Elixir fentről lefelé illeszti a klózokat: először a legspecifikusabb (`nil`) kerüljön felülre!",
          "en": "Elixir matches clauses top-to-bottom: always put specific cases like `nil` first.",
          "zh": "Elixir 自上而下匹配子句，最具体的模式（如 `nil`）放在最前。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "result",
            "v": "[:offline, :freeze, :zero_point]"
          }
        ],
        "out": [
          "[:offline, :freeze, :zero_point]"
        ],
        "explain": {
          "hu": "Minden klóz egyetlen tiszta szabályt fejez ki — könnyen olvasható és tesztelhető.",
          "en": "Each clause states one crisp domain rule with zero nested branching.",
          "zh": "每个子句只表达一条清晰业务规则，零嵌套分支。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen sorrendben értékeli ki az Elixir egy függvény több klózát?",
        "en": "In what order does Elixir evaluate multiple clauses of the same function?",
        "zh": "Elixir 按什么顺序匹配同一函数的多个子句？"
      },
      "opts": [
        {
          "hu": "Fentről lefelé, az első illeszkedő klóz fut le",
          "en": "Top to bottom — the first matching clause runs",
          "zh": "自上而下，执行首个命中的子句"
        },
        {
          "hu": "Véletlenszerűen",
          "en": "Randomly",
          "zh": "随机选择"
        },
        {
          "hu": "Lentről felfelé",
          "en": "Bottom to top",
          "zh": "自下而上"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A fentről lefelé illesztés miatt a legáltalánosabb (catch-all) klóz mindig legalulra kerül.",
        "en": "Always place the most specific patterns first and catch-all clauses last.",
        "zh": "因此最具体的模式写在前，兜底子句写在最后。"
      }
    }
  },
  {
    "id": "06-with-railway",
    "num": 6,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Railway hibakezelés `with` kifejezéssel",
      "en": "Railway Error Handling with `with`",
      "zh": "使用 `with` 实现铁路式错误处理"
    },
    "summary": {
      "hu": "Láncolj több hibázható lépést `with ... else` segítségével mély `case` lépcsők nélkül.",
      "en": "Chain fallible steps cleanly using `with ... else` instead of nested `case` pyramids.",
      "zh": "用 `with ... else` 优雅串联多步可失败操作，告别 `case` 金字塔。"
    },
    "agenticNote": {
      "hu": "A `with` ideális többlépéses ágens-munkafolyamatokhoz: auth → séma validáció → tool futtatás → audit.",
      "en": "`with` shines in multi-step agent pipelines: auth → schema check → tool call → audit.",
      "zh": "`with` 非常适合多步智能体流水线：鉴权 → 校验 → 工具执行 → 审计。"
    },
    "code": "def run_tool(req) do\n  with {:ok, user} <- Auth.verify(req),\n       {:ok, args} <- Schema.validate(req.body),\n       {:ok, data} <- Weather.query(args) do\n    {:ok, %{actor: user.id, data: data}}\n  else\n    {:error, reason} -> {:error, {:tool_failed, reason}}\n  end\nend",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "step_1",
            "v": "Auth.verify -> {:ok, user}"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `<-` operátor minden sorban mintailleszt; ha illeszkedik, tovább lép a következő sorra.",
          "en": "`<-` matches each step; on success execution glides to the next line.",
          "zh": "`<-` 逐行匹配结果，成功则继续流向下一行。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "short_circuit",
            "v": "else {:error, reason}"
          }
        ],
        "out": [
          "{:error, {:tool_failed, :invalid_schema}}"
        ],
        "explain": {
          "hu": "Amint bármelyik lépés `{:error, reason}` értéket ad, a `with` azonnal az `else` ágra ugrik.",
          "en": "The first non-matching step short-circuits directly into the `else` block.",
          "zh": "任一步不匹配即立刻短路跳转至 `else` 块统一处理。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik a `with` blokkban, ha a 2. lépés nem illeszkedik a `{:ok, args}` mintára?",
        "en": "What happens in a `with` expression if step 2 fails to match `{:ok, args}`?",
        "zh": "若 `with` 第 2 步未匹配 `{:ok, args}`，会发生什么？"
      },
      "opts": [
        {
          "hu": "A 3. lépés nem fut le; rögtön az `else` ág kezeli a nem illeszkedő értéket",
          "en": "Step 3 is skipped and the unmatched value jumps straight to `else`",
          "zh": "跳过第 3 步，直接把未匹配值交给 `else` 处理"
        },
        {
          "hu": "Mindig lefut a 3. lépés is",
          "en": "Step 3 still runs",
          "zh": "仍会执行第 3 步"
        },
        {
          "hu": "Újraindítja a BEAM VM-et",
          "en": "Restarts the BEAM",
          "zh": "重启 BEAM 虚拟机"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez a Railway-Oriented Programming alapelve Elixirben: a boldog út egyenes, a hibák egy helyre futnak.",
        "en": "Railway-Oriented Programming keeps the happy path flat and centralizes error handling.",
        "zh": "铁路式编程让主流程保持扁平，错误集中收口。"
      }
    }
  },
  {
    "id": "07-enum-stream-lazy",
    "num": 7,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Enum vs Stream: Mohó és lusta adatfolyamok",
      "en": "Enum vs Stream: Eager vs Lazy Pipelines",
      "zh": "Enum 与 Stream：及早求值与惰性数据流"
    },
    "summary": {
      "hu": "Dolgozz fel gigabájtos naplófájlokat állandó memóriával a `Stream` modul segítségével.",
      "en": "Process multi-gigabyte log files in constant memory using lazy `Stream` pipelines.",
      "zh": "使用惰性 `Stream` 以恒定内存处理数 GB 日志文件。"
    },
    "agenticNote": {
      "hu": "Streaming LLM tokenek (SSE) és nagy repo-fájlok feldolgozásánál a `Stream.resource/3` megakadályozza az OOM összeomlást.",
      "en": "Use `Stream` for LLM SSE token streams and large repo scans to keep memory O(1).",
      "zh": "处理大模型 SSE 流与大型代码库扫描时，用 `Stream` 维持 O(1) 内存占用。"
    },
    "code": "1..1_000_000\n|> Stream.filter(&(rem(&1, 2) == 0))\n|> Stream.map(&(&1 * 3))\n|> Enum.take(4)\n|> IO.inspect()",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "allocated",
            "v": "0 intermediate lists"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Stream.filter` és `Stream.map` nem hoz létre egymillió elemű köztes listát — csak a receptet építi fel.",
          "en": "`Stream.filter` and `Stream.map` allocate zero intermediate lists; they compose a lazy recipe.",
          "zh": "`Stream` 不分配任何百万级中间列表，只组合惰性计算配方。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "evaluated",
            "v": "only 8 items pulled!"
          }
        ],
        "out": [
          "[6, 12, 18, 24]"
        ],
        "explain": {
          "hu": "Az `Enum.take(4)` pontosan addig húz elemeket a Stream-ből, amíg 4 találat össze nem gyűlik!",
          "en": "`Enum.take(4)` pulls only enough elements to emit 4 items and stops immediately.",
          "zh": "`Enum.take(4)` 仅拉取凑满 4 个结果所需的元素后立即停止。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mikor érdemes `Stream`-et választani `Enum` helyett?",
        "en": "When should you prefer `Stream` over `Enum`?",
        "zh": "何时应该选择 `Stream` 而非 `Enum`？"
      },
      "opts": [
        {
          "hu": "Nagy vagy végtelen adatfolyamoknál, illetve ha korán megállsz (`Enum.take`)",
          "en": "For huge/infinite datasets or pipelines that short-circuit early",
          "zh": "处理超大/无限数据流或只需取前 N 项时"
        },
        {
          "hu": "Mindig, még 3 elemű listánál is",
          "en": "Always, even on 3-element lists",
          "zh": "任何时候包括 3 元素列表"
        },
        {
          "hu": "A Stream gyorsabb minden kis listán",
          "en": "Stream is faster on tiny lists",
          "zh": "Stream 在小列表上总是更快"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Kis gyűjteményeken az `Enum` egyszerűbb és gyorsabb; nagy/streaming forrásokon a `Stream` menti meg a RAM-ot.",
        "en": "`Enum` has lower overhead on small lists; `Stream` wins on large files and live streams.",
        "zh": "小集合 `Enum` 开销更低；大文件与实时流 `Stream` 极大节省内存。"
      }
    }
  },
  {
    "id": "08-recursion-tco",
    "num": 8,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Rekurzió és farokrekurzió (Tail-Call Optimization)",
      "en": "Recursion & Tail-Call Optimization (TCO)",
      "zh": "递归与尾调用优化（TCO）"
    },
    "summary": {
      "hu": "Írj verem-túlcsordulás nélküli, végtelen ideig futó ciklusokat a BEAM TCO segítségével.",
      "en": "Write stack-safe loops that run forever on the BEAM via tail-call optimization.",
      "zh": "依托 BEAM 尾调用优化编写永不栈溢出的持久化循环。"
    },
    "agenticNote": {
      "hu": "Minden Elixir ReAct ágens-ciklus és GenServer üzenet-loop a BEAM farokrekurzióján fut állandó veremmérettel.",
      "en": "Every long-running Elixir ReAct loop and BEAM process loop relies on tail-call optimization for constant stack usage.",
      "zh": "所有长驻 Elixir ReAct 循环与 BEAM 进程循环都依靠尾递归实现恒定栈空间。"
    },
    "code": "defmodule Counter do\n  def sum(list), do: do_sum(list, 0)\n  defp do_sum([], acc), do: acc\n  defp do_sum([h | t], acc), do: do_sum(t, acc + h)\nend\n\nIO.puts(Counter.sum([10, 20, 30]))",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "call_pos",
            "v": "tail position (0 stack growth)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Mivel `do_sum(t, acc + h)` a legutolsó művelet, a BEAM újrahasznosítja az aktuális veremkeretet.",
          "en": "Because `do_sum(t, acc + h)` is the final operation, the BEAM reuses the current stack frame.",
          "zh": "由于 `do_sum` 处于最后一步调用位置，BEAM 直接复用当前栈帧。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "acc",
            "v": "60"
          }
        ],
        "out": [
          "60"
        ],
        "explain": {
          "hu": "Az akkumulátoros minta O(1) veremmemóriával összegez akár 10 millió elemet is.",
          "en": "The accumulator pattern sums millions of elements in O(1) stack space.",
          "zh": "累加器模式以 O(1) 栈内存安全处理千万级元素。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért farokrekurzív a `do_sum([h | t], acc), do: do_sum(t, acc + h)`?",
        "en": "Why is `do_sum([h | t], acc), do: do_sum(t, acc + h)` tail-recursive?",
        "zh": "为什么 `do_sum(t, acc + h)` 属于尾递归？"
      },
      "opts": [
        {
          "hu": "A rekurzív hívás az utolsó művelet, nincs utána további számítás",
          "en": "The recursive call is the very last operation with no pending work",
          "zh": "递归调用是最后一步，返回后无需再做运算"
        },
        {
          "hu": "Mert két argumentuma van",
          "en": "Because it has two arguments",
          "zh": "因为它有两个参数"
        },
        {
          "hu": "Mert `defp` privát függvény",
          "en": "Because it uses `defp`",
          "zh": "因为它是私有函数"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ezzel szemben a `h + sum(t)` nem farokrekurzív, mert az összeadás a visszatérés után történik.",
        "en": "By contrast, `h + sum(t)` must wait for the recursive call to return before adding `h`.",
        "zh": "相比之下 `h + sum(t)` 必须等递归返回后才能相加，不是尾递归。"
      }
    }
  },
  {
    "id": "09-protocols-behaviours",
    "num": 9,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Protokollok és Behaviour-ök: Tiszta polimorfizmus",
      "en": "Protocols & Behaviours: Explicit Polymorphism",
      "zh": "Protocol 与 Behaviour：显式多态契约"
    },
    "summary": {
      "hu": "Definiálj `@callback` szerződéseket LLM providerekhez és eszközökhöz `Behaviour` segítségével.",
      "en": "Define `@callback` contracts for swappable LLM providers and agent tools using Behaviours.",
      "zh": "用 `@callback` Behaviour 契约实现可热插拔的大模型与智能体工具接口。"
    },
    "agenticNote": {
      "hu": "A Behaviour + Mox tesztelés lehetővé teszi, hogy az LLM hívásokat determinisztikusan mockold CI-ben költség nélkül!",
      "en": "Behaviours paired with Mox let you test agent loops deterministically in CI with zero live LLM spend.",
      "zh": "Behaviour 搭配 Mox 让智能体测试在 CI 中零模型费用确定性运行。"
    },
    "code": "defmodule AgentTool do\n  @callback name() :: String.t()\n  @callback run(map()) :: {:ok, map()} | {:error, atom()}\nend\n\ndefmodule WeatherTool do\n  @behaviour AgentTool\n  @impl true\n  def name, do: \"weather_report\"\n  @impl true\n  def run(%{temp: nil}), do: {:error, :offline}\n  def run(%{temp: t}), do: {:ok, %{temp_c: t}}\nend",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "contract",
            "v": "@callback run(map())"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `@callback` szigorú szerződést ír elő minden implementáló eszköz-modul számára.",
          "en": "`@callback` declares a strict interface contract for every tool module.",
          "zh": "`@callback` 为所有工具模块声明严格接口契约。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "compiler_check",
            "v": "@impl true verified"
          }
        ],
        "out": [
          "WeatherTool compiled cleanly"
        ],
        "explain": {
          "hu": "Az `@impl true` + `mix compile --warnings-as-errors` fordítási időben jelez, ha elgépelted a callback nevét!",
          "en": "`@impl true` with `--warnings-as-errors` catches mismatched callback signatures at compile time.",
          "zh": "`@impl true` 结合 `--warnings-as-errors` 在编译期即拦截签名错误。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miben segít az `@impl true` annotáció Elixirben?",
        "en": "What does `@impl true` verify in Elixir?",
        "zh": "Elixir 中 `@impl true` 注解的作用是什么？"
      },
      "opts": [
        {
          "hu": "A fordító ellenőrzi, hogy a függvény valóban egy deklarált `@callback`-et valósít-e meg",
          "en": "The compiler verifies the function implements an actual declared `@callback`",
          "zh": "编译器核验该函数确实实现了声明的 `@callback`"
        },
        {
          "hu": "Gyorsítja a futást 2x",
          "en": "Doubles runtime speed",
          "zh": "运行速度翻倍"
        },
        {
          "hu": "Automatikusan HTTP endpointot generál",
          "en": "Auto-generates an HTTP route",
          "zh": "自动生成 HTTP 路由"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Elgépelt callback név esetén a fordító rögtön figyelmeztetést/hibát ad.",
        "en": "Any typo in a callback name or arity triggers an immediate compiler warning.",
        "zh": "一旦回调名称或参数个数写错，编译器会立刻发出告警。"
      }
    }
  },
  {
    "id": "10-elixir-1-18-types",
    "num": 10,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Elixir 1.18 Set-Theoretic típusellenőrzés és ExUnit",
      "en": "Elixir 1.18 Set-Theoretic Type Checking & ExUnit",
      "zh": "Elixir 1.18 集合论类型检查与 ExUnit"
    },
    "summary": {
      "hu": "Használd ki az Elixir 1.18 fokozatos típusrendszerét a `nil` hibák fordítási idejű elkapására.",
      "en": "Leverage Elixir 1.18's gradual set-theoretic type system to catch bad map/struct field types at compile time.",
      "zh": "利用 Elixir 1.18 渐进式集合论类型系统，在编译期捕获字段与空值类型错误。"
    },
    "agenticNote": {
      "hu": "A `mix compile --warnings-as-errors && mix test` páros villámgyors, determinisztikus fordítói kapu az AI kódoló ágensekhez.",
      "en": "`mix compile --warnings-as-errors && mix test` gives coding agents instant compile-time + unit feedback.",
      "zh": "`mix compile --warnings-as-errors && mix test` 为编码智能体提供秒级编译与单测双闭环。"
    },
    "code": "defmodule WeatherTest do\n  use ExUnit.Case, async: true\n\n  test \"zero degrees is distinct from offline nil\" do\n    assert Sensor.parse(0) == {:ok, 0}\n    assert Sensor.parse(nil) == {:error, :offline}\n  end\nend",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "exunit",
            "v": "async: true (multi-core)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `async: true` párhuzamosan futtatja a tesztmodulokat minden CPU magon.",
          "en": "`async: true` runs test modules concurrently across all CPU cores.",
          "zh": "`async: true` 自动在多核 CPU 上并行执行测试套件。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "assertions",
            "v": "2 passed"
          }
        ],
        "out": [
          "1 test, 0 failures (0.01s)"
        ],
        "explain": {
          "hu": "Az ExUnit részletes színes diffet ad hiba esetén, amit az önjavító ágens azonnal fel tud dolgozni.",
          "en": "ExUnit emits crisp structured diffs that self-healing agents parse effortlessly.",
          "zh": "ExUnit 失败时输出清晰差异对比，自修复智能体可直接据此打补丁。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ér el a `mix compile --warnings-as-errors` zászló?",
        "en": "What does `mix compile --warnings-as-errors` enforce?",
        "zh": "`mix compile --warnings-as-errors` 标志强制什么行为？"
      },
      "opts": [
        {
          "hu": "Minden fordítói és típus-figyelmeztetés sikertelen buildet okoz",
          "en": "Treats every compiler & type warning as a hard build failure",
          "zh": "将所有编译与类型告警视为构建失败"
        },
        {
          "hu": "Elrejti a figyelmeztetéseket",
          "en": "Suppresses all warnings",
          "zh": "隐藏所有告警"
        },
        {
          "hu": "Kihagyja a teszteket",
          "en": "Skips tests",
          "zh": "跳过测试"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ágens-alapú fejlesztésnél megakadályozza, hogy figyelmen kívül hagyott típus- vagy hiányzó-függvény figyelmeztetések jussanak be.",
        "en": "Essential in agentic workflows so no type mismatch or undefined-function warning slips through.",
        "zh": "在智能体开发中可杜绝类型不匹配或未定义函数告警蒙混过关。"
      }
    }
  },
  {
    "id": "11-beam-processes",
    "num": 11,
    "track": "otp_concurrency",
    "tier": "free",
    "title": {
      "hu": "BEAM folyamatok, spawn és üzenetküldés",
      "en": "BEAM Processes, spawn & Message Passing",
      "zh": "BEAM 轻量级进程与异步消息传递"
    },
    "summary": {
      "hu": "Indíts pehelysúlyú (~2 KB) izolált BEAM folyamatokat megosztott memória nélkül.",
      "en": "Spawn lightweight (~2 KB) isolated BEAM processes communicating purely via message passing.",
      "zh": "启动仅占 ~2 KB 的隔离 BEAM 进程，通过纯消息传递安全通信。"
    },
    "agenticNote": {
      "hu": "Minden felhasználói chat-munkamenet vagy futó AI ágens saját BEAM folyamat lehet — akár 100 000 párhuzamos ágens egyetlen szerveren!",
      "en": "Every live AI agent session can be its own isolated BEAM process — scaling to 100k+ concurrent agents on one box!",
      "zh": "每个 AI 会话都能拥有独立 BEAM 进程，单机轻松承载十万级并发智能体！"
    },
    "code": "parent = self()\npid = spawn(fn ->\n  receive do\n    {:ping, from} -> send(from, {:pong, \"Hill: -7°C\"})\n  after\n    1_000 -> :timeout\n  end\nend)\nsend(pid, {:ping, parent})\nreceive do {:pong, msg} -> IO.puts(msg) end",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "process_ram",
            "v": "~2.6 KB heap"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A BEAM folyamatok nem OS szálak — saját szemétgyűjtőjük és postaládájuk van.",
          "en": "BEAM processes are not OS threads — each has its own tiny heap, GC, and mailbox.",
          "zh": "BEAM 进程不是操作系统线程，各自拥有微型堆、独立 GC 与邮箱。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "mailbox",
            "v": "{:ping, parent}"
          }
        ],
        "out": [
          "Hill: -7°C"
        ],
        "explain": {
          "hu": "Az üzenetek másolással (share-nothing) érkeznek, így egy folyamat összeomlása sosem rántja magával a többit.",
          "en": "Share-nothing message passing guarantees one process crash never corrupts another.",
          "zh": "无共享消息传递确保单个进程崩溃绝不污染其他进程。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Körülbelül mennyi memóriát foglal egy frissen indított BEAM folyamat?",
        "en": "Roughly how much memory does a newly spawned BEAM process take?",
        "zh": "一个新建的 BEAM 进程大约占用多少内存？"
      },
      "opts": [
        {
          "hu": "~2–3 KB",
          "en": "~2–3 KB",
          "zh": "约 2–3 KB"
        },
        {
          "hu": "~8 MB",
          "en": "~8 MB",
          "zh": "约 8 MB"
        },
        {
          "hu": "~128 MB",
          "en": "~128 MB",
          "zh": "约 128 MB"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ezért tud az Elixir/OTP millió párhuzamos WebSocket kapcsolatot és ágenst kiszolgálni egyetlen csomóponton.",
        "en": "This ultra-low footprint powers millions of concurrent WebSockets and agents per node.",
        "zh": "极低内存开销让单节点可支撑百万级并发连接与智能体。"
      }
    }
  },
  {
    "id": "12-genserver-state",
    "num": 12,
    "track": "otp_concurrency",
    "tier": "free",
    "title": {
      "hu": "GenServer: Állapottartó szerverek (call, cast, info)",
      "en": "GenServer: Stateful Actors (call, cast & handle_info)",
      "zh": "GenServer：有状态 Actor 服务器"
    },
    "summary": {
      "hu": "Építs tiszta kliens/szerver állapotgépet `GenServer` segítségével szinkron (`call`) és aszinkron (`cast`) üzenetekkel.",
      "en": "Build clean stateful actors with `GenServer` supporting synchronous `call` and async `cast` APIs.",
      "zh": "用 `GenServer` 构建兼顾同步 `call` 与异步 `cast` 的有状态 Actor 服务。"
    },
    "agenticNote": {
      "hu": "Egy `GenServer` tökéletes memória- és token-büdzsé számláló minden aktív ágens-munkamenet számára.",
      "en": "A `GenServer` naturally encapsulates memory history and token budgets for each active agent session.",
      "zh": "`GenServer` 天然封装每个活跃智能体会话的记忆上下文与 Token 预算。"
    },
    "code": "defmodule StationCache do\n  use GenServer\n  def start_link(_), do: GenServer.start_link(__MODULE__, %{}, name: __MODULE__)\n  def put(name, temp), do: GenServer.cast(__MODULE__, {:put, name, temp})\n  def get(name), do: GenServer.call(__MODULE__, {:get, name})\n\n  @impl true\n  def init(state), do: {:ok, state}\n  @impl true\n  def handle_cast({:put, k, v}, s), do: {:noreply, Map.put(s, k, v)}\n  @impl true\n  def handle_call({:get, k}, _from, s), do: {:reply, Map.get(s, k), s}\nend",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "cast",
            "v": "async fire-and-forget"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `GenServer.cast` azonnal visszatér `:ok`-val anélkül, hogy megvárná a választ.",
          "en": "`GenServer.cast` returns `:ok` immediately without blocking the caller.",
          "zh": "`GenServer.cast` 异步投递并立即返回 `:ok`，不阻塞调用方。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "call",
            "v": "sync (5s default timeout)"
          }
        ],
        "out": [
          "-7"
        ],
        "explain": {
          "hu": "A `GenServer.call` szinkron várja a `handle_call` válaszát (backpressure védelem).",
          "en": "`GenServer.call` blocks for a reply and provides natural backpressure.",
          "zh": "`GenServer.call` 同步等待响应，自带天然背压保护。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a fő különbség a `GenServer.call` és a `GenServer.cast` között?",
        "en": "What is the key difference between `GenServer.call` and `GenServer.cast`?",
        "zh": "`GenServer.call` 与 `GenServer.cast` 的核心区别是什么？"
      },
      "opts": [
        {
          "hu": "A `call` szinkron és választ vár; a `cast` aszinkron és nem vár választ",
          "en": "`call` is synchronous and waits for a reply; `cast` is async fire-and-forget",
          "zh": "`call` 同步等待回复；`cast` 异步即发即忘"
        },
        {
          "hu": "A `cast` gyorsabb adatbázisra",
          "en": "`cast` writes to SQL",
          "zh": "`cast` 用于写数据库"
        },
        {
          "hu": "Nincs különbség",
          "en": "No difference",
          "zh": "没有区别"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ha a hívónak visszaigazolásra vagy backpressure-re van szüksége, válaszd a `call`-t!",
        "en": "Reach for `call` whenever you need confirmation or backpressure.",
        "zh": "需要确认结果或防止邮箱积压（背压）时应优先使用 `call`。"
      }
    }
  },
  {
    "id": "13-supervisors-let-it-crash",
    "num": 13,
    "track": "otp_concurrency",
    "tier": "free",
    "title": {
      "hu": "Supervisor fák és a 'Let It Crash' filozófia",
      "en": "Supervisors & the 'Let It Crash' Philosophy",
      "zh": "监督树（Supervisor）与“任其崩溃”自愈哲学"
    },
    "summary": {
      "hu": "Rendezz `GenServer` folyamatokat önjavító `Supervisor` fákba `:one_for_one` és `:rest_for_one` stratégiával.",
      "en": "Organize worker processes under self-healing `Supervisor` trees with `:one_for_one` and `:rest_for_one` strategies.",
      "zh": "用 `:one_for_one` 与 `:rest_for_one` 策略将工作进程纳入自愈监督树。"
    },
    "agenticNote": {
      "hu": "Ha egy LLM tool-worker váratlan hálózati vagy JSON hibával összeomlik, a `Supervisor` ezredmásodperc alatt tiszta állapotban újraindítja!",
      "en": "If an LLM tool worker crashes on malformed JSON or a dropped socket, its `Supervisor` restarts it cleanly in milliseconds.",
      "zh": "若大模型工具进程因畸形响应或断网崩溃，Supervisor 毫秒级重置恢复干净状态。"
    },
    "code": "children = [\n  {Registry, keys: :unique, name: AgentRegistry},\n  {DynamicSupervisor, strategy: :one_for_one, name: AgentPool},\n  StationCache\n]\n\nSupervisor.start_link(children, strategy: :rest_for_one, name: Academy.Supervisor)",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "dynamic_sup",
            "v": "AgentPool (:one_for_one)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `DynamicSupervisor` futásidőben indít el és felügyel tetszőleges számú ágens-folyamatot.",
          "en": "`DynamicSupervisor` spawns and supervises arbitrary numbers of runtime agent sessions.",
          "zh": "`DynamicSupervisor` 按需动态拉起并监管任意数量的智能体会话进程。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "strategy",
            "v": ":rest_for_one"
          }
        ],
        "out": [
          "{:ok, #PID<0.142.0>}"
        ],
        "explain": {
          "hu": "A `:rest_for_one` biztosítja, hogy ha az `AgentRegistry` újraindul, a rá épülő `AgentPool` is tiszta lappal induljon.",
          "en": "`:rest_for_one` restarts downstream children if an upstream dependency like `AgentRegistry` restarts.",
          "zh": "`:rest_for_one` 确保上游注册表重启时，依赖它的下游进程池同步洁净重启。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik felügyeleti stratégia indítja újra CSAK a leállt gyermekfolyamatot?",
        "en": "Which supervision strategy restarts ONLY the single crashed child process?",
        "zh": "哪种监督策略仅重启崩溃的单个子进程？"
      },
      "opts": [
        {
          "hu": ":one_for_one",
          "en": ":one_for_one",
          "zh": ":one_for_one"
        },
        {
          "hu": ":one_for_all",
          "en": ":one_for_all",
          "zh": ":one_for_all"
        },
        {
          "hu": ":kill_all",
          "en": ":kill_all",
          "zh": ":kill_all"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `:one_for_one` elszigeteli a hibát, így egyetlen ágens összeomlása nem érinti a többi 10 000 aktív felhasználót.",
        "en": "`:one_for_one` isolates faults so one crashed agent never affects 10,000 healthy peers.",
        "zh": "`:one_for_one` 完美隔离故障，单智能体崩溃毫不波及万名在线用户。"
      }
    }
  },
  {
    "id": "14-task-async-stream",
    "num": 14,
    "track": "otp_concurrency",
    "tier": "free",
    "title": {
      "hu": "Párhuzamos fan-out: Task.async_stream korlátozott konkurenciával",
      "en": "Bounded Parallel Fan-Out with Task.async_stream",
      "zh": "受控并发扇出：Task.async_stream"
    },
    "summary": {
      "hu": "Kérdezz le párhuzamosan 20 szenzort vagy LLM toolt `max_concurrency` és `on_timeout: :kill_task` védelemmel.",
      "en": "Fan out across 20 sensors or LLM tools concurrently with bounded `max_concurrency` and timeout guards.",
      "zh": "用 `max_concurrency` 与 `on_timeout: :kill_task` 并发调度多路传感器或工具调用。"
    },
    "agenticNote": {
      "hu": "Többágenses kutatásnál a `Task.Supervisor.async_stream_nolink` megakadályozza, hogy egyetlen lassú webes eszköz feltartsa a többieket.",
      "en": "`Task.Supervisor.async_stream_nolink` stops one slow external API from crashing or stalling the whole agent swarm.",
      "zh": "`Task.Supervisor.async_stream_nolink` 确保单路慢 API 不会拖垮或连带杀死整个智能体群。"
    },
    "code": "stations = [\"Hill\", \"Park\", \"Lake\"]\n\nTask.Supervisor.async_stream_nolink(\n  AgentTasks, stations, &WeatherAPI.fetch/1,\n  max_concurrency: 4, timeout: 2_000, on_timeout: :kill_task\n)\n|> Enum.map(fn\n  {:ok, reading} -> reading\n  {:exit, _reason} -> nil\nend)",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "nolink",
            "v": "caller isolated from crashes"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `async_stream_nolink` elválasztja a hívó folyamatot a taskoktól: ha egy task elhasal, `{:exit, reason}`-t kapunk összeomlás helyett.",
          "en": "`async_stream_nolink` isolates the caller so crashed tasks yield `{:exit, reason}` cleanly.",
          "zh": "`async_stream_nolink` 将调用者与任务隔离，异常仅化作 `{:exit, reason}`。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "budget",
            "v": "max_concurrency: 4, timeout: 2s"
          }
        ],
        "out": [
          "-7",
          "-2",
          "nil"
        ],
        "explain": {
          "hu": "Időtúllépésnél a BEAM lelövi a beragadt taskot, és az offline állomás őszintén `nil` lesz!",
          "en": "Timed-out calls are killed cleanly and mapped truthfully to `nil` (offline)!",
          "zh": "超时任务被干净终止，离线站点如实映射为 `nil`！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `Task.Supervisor.async_stream_nolink`-et használni külső API hívásokhoz?",
        "en": "Why prefer `Task.Supervisor.async_stream_nolink` for external API calls?",
        "zh": "调用外部 API 时为何首选 `Task.Supervisor.async_stream_nolink`？"
      },
      "opts": [
        {
          "hu": "Ha egy külső hívás elhasal vagy timeoutol, nem öli meg a hívó folyamatot",
          "en": "A crashing or timed-out external call won't crash the caller process",
          "zh": "外部调用崩溃或超时不会连带杀死调用方进程"
        },
        {
          "hu": "Végtelen szálat indít",
          "en": "Spawns infinite threads",
          "zh": "启动无限线程"
        },
        {
          "hu": "Kikapcsolja a timeoutot",
          "en": "Disables timeouts",
          "zh": "禁用超时"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Korlátozott konkurencia + timeout + crash-izoláció egyetlen elegáns csővezetékben.",
        "en": "Bounded concurrency, strict timeouts, and crash isolation in one idiomatic pipeline.",
        "zh": "在一条惯用管道内同时拿下并发限流、超时控制与崩溃隔离。"
      }
    }
  },
  {
    "id": "15-registry-via-tuples",
    "num": 15,
    "track": "otp_concurrency",
    "tier": "free",
    "title": {
      "hu": "Registry és {:via, Registry, ...} dinamikus címzés",
      "en": "Process Registry & {:via, Registry, ...} Naming",
      "zh": "进程注册表 Registry 与动态寻址"
    },
    "summary": {
      "hu": "Címezz millió dinamikus ágens-folyamatot sztring/UUID kulccsal atom-szivárgás nélkül.",
      "en": "Address millions of dynamic agent processes by string/UUID keys without ever leaking atoms.",
      "zh": "用字符串或 UUID 动态定位百万智能体进程，杜绝原子表溢出泄漏。"
    },
    "agenticNote": {
      "hu": "Soha ne csinálj `String.to_atom(session_id)`-t felhasználói ID-ból! A `Registry` O(1) ETS táblával névvel látja el minden ágens-folyamatot.",
      "en": "Never call `String.to_atom/1` on untrusted session IDs — `Registry` gives O(1) process lookup safely.",
      "zh": "切勿对不可信会话 ID 调用 `String.to_atom/1`，用 `Registry` 实现安全的 O(1) 进程寻址。"
    },
    "code": "def via(session_id), do: {:via, Registry, {AgentRegistry, session_id}}\n\ndef start_session(session_id) do\n  DynamicSupervisor.start_child(AgentPool, {AgentWorker, name: via(session_id)})\nend\n\n# Call any live agent directly by UUID:\nGenServer.call(via(\"sess-99\"), :status)",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "via_tuple",
            "v": "{:via, Registry, {AgentRegistry, id}}"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `{:via, ...}` tuple szabványos OTP interfész: a `GenServer` automatikusan regisztrálja és feloldja a PID-et.",
          "en": "The `{:via, ...}` tuple plugs natively into `GenServer` for automatic registration and lookup.",
          "zh": "`{:via, ...}` 是标准 OTP 协议，`GenServer` 自动完成注册与 PID 解析。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "lookup",
            "v": "O(1) concurrent ETS"
          }
        ],
        "out": [
          "{:ok, :idle}"
        ],
        "explain": {
          "hu": "Ha a folyamat leáll, a `Registry` automatikusan eltávolítja a bejegyzést — nulla szellem-rekord!",
          "en": "When a process exits, `Registry` automatically cleans up its entry — zero stale PIDs.",
          "zh": "进程退出时 `Registry` 自动注销条目，绝无僵尸句柄。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért veszélyes `String.to_atom(user_input)`-tal nevet adni dinamikus folyamatoknak?",
        "en": "Why is naming dynamic processes with `String.to_atom(user_input)` dangerous?",
        "zh": "为什么用 `String.to_atom(user_input)` 给动态进程命名很危险？"
      },
      "opts": [
        {
          "hu": "Az atomokat nem gyűjti szemétgyűjtő; elérik az 1M limitet és leáll a VM",
          "en": "Atoms are not garbage-collected and can exhaust the VM atom table limit",
          "zh": "原子不会被垃圾回收，耗尽上限会导致虚拟机崩溃"
        },
        {
          "hu": "Túl lassú",
          "en": "Too slow",
          "zh": "太慢"
        },
        {
          "hu": "Nem támogatja az ASCII-t",
          "en": "No ASCII support",
          "zh": "不支持 ASCII"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig használj `Registry`-t dinamikus azonosítókhoz (felhasználók, chatek, szobák).",
        "en": "Always use `Registry` for dynamic string/UUID process names.",
        "zh": "动态字符串/UUID 进程命名一律使用 `Registry`。"
      }
    }
  },
  {
    "id": "16-ets-concurrent-cache",
    "num": 16,
    "track": "otp_concurrency",
    "tier": "free",
    "title": {
      "hu": "ETS: Mikroszekundumos párhuzamos memóriatábla",
      "en": "ETS: Microsecond Concurrent In-Memory Tables",
      "zh": "ETS：微秒级并发内存键值表"
    },
    "summary": {
      "hu": "Gyorsítótárazz szenzorállapotot és rate-limit számlálókat `read_concurrency: true` ETS táblával Redis nélkül.",
      "en": "Cache live sensor state and rate-limit counters in lock-free ETS with zero external Redis hop.",
      "zh": "利用 `read_concurrency: true` ETS 实现零 Redis 跳转的微秒级缓存与限流计数器。"
    },
    "agenticNote": {
      "hu": "Az `:ets.update_counter/4` atomi token-rate-limitinget ad minden MCP klienshez mikroszekundumok alatt.",
      "en": "`:ets.update_counter/4` delivers atomic per-tenant LLM token rate limiting in microseconds.",
      "zh": "`:ets.update_counter/4` 以微秒级原子操作实现多租户大模型限流。"
    },
    "code": "table = :ets.new(:rate_limits, [:named_table, :public, read_concurrency: true, write_concurrency: true])\ncount = :ets.update_counter(:rate_limits, \"tenant_42\", {2, 1}, {\"tenant_42\", 0})\nIO.puts(\"Requests this minute: #{count}\")",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "ets_opts",
            "v": "read/write_concurrency: true"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `named_table` bárhonnan olvasható párhuzamosan anélkül, hogy egyetlen GenServer szűk keresztmetszetet képezne.",
          "en": "Concurrent ETS reads bypass single-process bottlenecks completely.",
          "zh": "高并发 ETS 读写绕过单进程瓶颈，充分释放多核性能。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "atomic_inc",
            "v": "count = 1"
          }
        ],
        "out": [
          "Requests this minute: 1"
        ],
        "explain": {
          "hu": "Az `update_counter/4` alapértékkel atomi módon inicializál és növel versenyhelyzet nélkül.",
          "en": "`update_counter/4` initializes and increments atomically with zero race condition.",
          "zh": "`update_counter/4` 原子完成默认初始化与递增，彻底无竞态。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért előnyös az ETS egy szimpla `GenServer` Map-pel szemben nagy olvasási terhelésnél?",
        "en": "Why does ETS outperform a single `GenServer` holding a Map under heavy read traffic?",
        "zh": "高并发读场景下 ETS 为何胜过单个持有 Map 的 GenServer？"
      },
      "opts": [
        {
          "hu": "Több folyamat párhuzamosan, postaláda-sorbanállás nélkül olvashatja",
          "en": "Multiple processes read concurrently without queuing on one mailbox",
          "zh": "多进程可并发直读，无需在单个邮箱排队"
        },
        {
          "hu": "Lemezre ír automatikusan",
          "en": "Auto-persists to disk",
          "zh": "自动落盘"
        },
        {
          "hu": "SQL-t futtat",
          "en": "Runs SQL",
          "zh": "支持 SQL"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A GenServer sorba állítja a kéréseket; az ETS valódi többmagos párhuzamos olvasást nyújt.",
        "en": "A GenServer serializes requests one by one; ETS serves concurrent reads across all cores.",
        "zh": "GenServer 串行处理请求，而 ETS 支持真正的多核并发读取。"
      }
    }
  },
  {
    "id": "17-distributed-beam",
    "num": 17,
    "track": "otp_concurrency",
    "tier": "free",
    "title": {
      "hu": "Elosztott BEAM klaszter és Phoenix.PubSub",
      "en": "Distributed BEAM Clustering & Phoenix.PubSub",
      "zh": "分布式 BEAM 集群与 Phoenix.PubSub"
    },
    "summary": {
      "hu": "Küldj valós idejű eseményeket több szervercsomópont között natív Erlang elosztással és `Phoenix.PubSub`-bal.",
      "en": "Broadcast real-time agent updates across multi-node BEAM clusters with native `Phoenix.PubSub`.",
      "zh": "通过原生分布式 BEAM 与 `Phoenix.PubSub` 跨节点实时广播智能体事件。"
    },
    "agenticNote": {
      "hu": "Ha egy ágens a 2. csomóponton befejez egy elemzést, a `Phoenix.PubSub.broadcast` azonnal frissíti a felhasználó LiveView képernyőjét az 1. csomóponton!",
      "en": "When an agent finishes work on Node 2, `Phoenix.PubSub.broadcast` updates the user's LiveView on Node 1 instantly.",
      "zh": "节点 2 上的智能体完成推理后，`Phoenix.PubSub` 瞬间推送刷新节点 1 的 LiveView 界面。"
    },
    "code": "Phoenix.PubSub.subscribe(Academy.PubSub, \"weather:live\")\n\nPhoenix.PubSub.broadcast(\n  Academy.PubSub,\n  \"weather:live\",\n  {:reading_updated, %{station: \"Hill\", temp_c: -7}}\n)",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "topic",
            "v": "\"weather:live\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "Bármely BEAM folyamat vagy LiveView feliratkozhat témakörökre egyetlen sorral.",
          "en": "Any BEAM process or LiveView subscribes to a topic in one line.",
          "zh": "任意 BEAM 进程或 LiveView 一行代码即可订阅主题。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "delivery",
            "v": "cluster-wide PG2 mesh"
          }
        ],
        "out": [
          "{:reading_updated, %{station: \"Hill\", temp_c: -7}}"
        ],
        "explain": {
          "hu": "Külső Kafka vagy Redis nélkül szétterjed az üzenet a teljes BEAM fürtben.",
          "en": "Messages fan out across every connected BEAM node with zero external broker required.",
          "zh": "无需额外 Kafka 或 Redis，消息自动同步至整个 BEAM 集群。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi szükséges ahhoz, hogy a `Phoenix.PubSub` alapértelmezett PG adaptere több csomóponton működjön?",
        "en": "What does `Phoenix.PubSub`'s default PG adapter need to work across multiple nodes?",
        "zh": "`Phoenix.PubSub` 默认 PG 适配器跨多节点工作需要什么？"
      },
      "opts": [
        {
          "hu": "Összekapcsolt elosztott BEAM csomópontok (pl. DNSCluster / libcluster)",
          "en": "Connected distributed BEAM nodes (e.g., via DNSCluster or libcluster)",
          "zh": "已互联的分布式 BEAM 节点（如 DNSCluster / libcluster）"
        },
        {
          "hu": "Kötelező Kafka klaszter",
          "en": "A mandatory Kafka cluster",
          "zh": "必须部署 Kafka"
        },
        {
          "hu": "HTTP polling",
          "en": "HTTP polling",
          "zh": "HTTP 轮询"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A beépített Erlang `:pg` folyamatcsoportok natív klaszter-szinkronizációt adnak.",
        "en": "Built-in Erlang `:pg` process groups provide native cluster-wide pub/sub.",
        "zh": "内置 Erlang `:pg` 进程组原生提供集群级发布订阅。"
      }
    }
  },
  {
    "id": "18-telemetry-metrics",
    "num": 18,
    "track": "otp_concurrency",
    "tier": "free",
    "title": {
      "hu": "Telemetry események és élő megfigyelhetőség",
      "en": "Telemetry Events & Live Observability",
      "zh": "Telemetry 遥测事件与实时可观测性"
    },
    "summary": {
      "hu": "Mérj token-késleltetést és tool-futásidőt szabványos `:telemetry.span/3` segítségével.",
      "en": "Instrument LLM latencies and tool runs using standard `:telemetry.span/3` hooks.",
      "zh": "用标准 `:telemetry.span/3` 埋点监控大模型延迟与工具耗时。"
    },
    "agenticNote": {
      "hu": "Az Elixir teljes ökoszisztémája (Phoenix, Ecto, Oban, Req) `:telemetry`-t bocsát ki — egyetlen egységes megfigyelő csatorna az ágenseknek!",
      "en": "Phoenix, Ecto, Oban, and Req all emit `:telemetry` events — unifying agent observability across your entire stack.",
      "zh": "Phoenix、Ecto、Oban 与 Req 全栈统一发射 `:telemetry` 事件，打造全链路智能体可观测性。"
    },
    "code": ":telemetry.span([:academy, :agent, :tool], %{tool: \"weather\"}, fn ->\n  result = {:ok, %{warmest: \"Park\", temp_c: -2}}\n  {result, %{status: :ok}}\nend)",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "events",
            "v": "[:start, :stop, :exception]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `:telemetry.span/3` automatikusan kibocsátja a `start`, `stop` (mért `duration`-nel) és `exception` eseményeket.",
          "en": "`:telemetry.span/3` emits `:start`, `:stop` (with monotonic `duration`), and `:exception` automatically.",
          "zh": "`:telemetry.span/3` 自动发射开始、结束（含单调时钟耗时）和异常三类事件。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "return",
            "v": "{:ok, %{warmest: \"Park\", temp_c: -2}}"
          }
        ],
        "out": [
          "[telemetry] [:academy, :agent, :tool, :stop] duration=420µs"
        ],
        "explain": {
          "hu": "Az eredmény változatlanul tér vissza a hívóhoz, miközben a metrika Prometheus/LiveDashboard felé áramlik.",
          "en": "The original result returns untouched while metrics flow to LiveDashboard or Prometheus.",
          "zh": "原结果无侵入返回，同时指标自动汇入 LiveDashboard 或 Prometheus。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik 3 eseményt bocsátja ki automatikusan a `:telemetry.span/3`?",
        "en": "Which 3 events does `:telemetry.span/3` emit automatically?",
        "zh": "`:telemetry.span/3` 会自动发射哪三类事件？"
      },
      "opts": [
        {
          "hu": "`:start`, `:stop` és `:exception`",
          "en": "`:start`, `:stop`, and `:exception`",
          "zh": "`:start`、`:stop` 与 `:exception`"
        },
        {
          "hu": "`:open`, `:close`",
          "en": "`:open`, `:close`",
          "zh": "`:open`、`:close`"
        },
        {
          "hu": "`:ok`, `:nil`",
          "en": "`:ok`, `:nil`",
          "zh": "`:ok`、`:nil`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `:stop` esemény automatikusan tartalmazza a pontos monoton futásidőt is.",
        "en": "The `:stop` event automatically measures monotonic execution duration.",
        "zh": "`:stop` 事件自动携带精确单调时钟耗时。"
      }
    }
  },
  {
    "id": "19-phoenix-router-plug",
    "num": 19,
    "track": "phoenix_liveview",
    "tier": "free",
    "title": {
      "hu": "Phoenix Router, Plug csővezetékek és JSON API",
      "en": "Phoenix Router, Plug Pipelines & JSON APIs",
      "zh": "Phoenix 路由、Plug 管道与 JSON API"
    },
    "summary": {
      "hu": "Komponálj tiszta HTTP middleware csővezetékeket `Plug`-okkal és biztonságos `scope` útvonalakkal.",
      "en": "Compose HTTP request pipelines with `Plug` and scoped Phoenix routes.",
      "zh": "用 `Plug` 与 `scope` 组合清晰可测试的 HTTP 请求处理管道。"
    },
    "agenticNote": {
      "hu": "A `Plug` csővezetékek egységes API-kulcs hitelesítést és rate-limitinget adnak minden MCP HTTP/SSE végpont elé.",
      "en": "`Plug` pipelines wrap every MCP HTTP/SSE endpoint with auth and ETS rate-limiting cleanly.",
      "zh": "`Plug` 管道为所有 MCP HTTP/SSE 端点统一提供鉴权与 ETS 限流。"
    },
    "code": "pipeline :agent_api do\n  plug :accepts, [\"json\"]\n  plug AcademyWeb.Plugs.RequireAgentToken\nend\n\nscope \"/api/v1\", AcademyWeb do\n  pipe_through :agent_api\n  post \"/tools/weather\", ToolController, :weather\nend",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "pipeline",
            "v": ":agent_api"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Plug` egy egyszerű függvény: `%Plug.Conn{} -> %Plug.Conn{}`, így tökéletesen tesztelhető.",
          "en": "Every `Plug` transforms `%Plug.Conn{} -> %Plug.Conn{}`, keeping middleware composable and testable.",
          "zh": "每个 `Plug` 都是纯连接变换 `%Plug.Conn{} -> %Plug.Conn{}`，易于组合测试。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "route",
            "v": "POST /api/v1/tools/weather"
          }
        ],
        "out": [
          "200 OK {\"warmest\":\"Park\",\"temp_c\":-2}"
        ],
        "explain": {
          "hu": "A kérés csak érvényes tokennel jut el a `ToolController.weather/2` akcióig.",
          "en": "Only requests passing `RequireAgentToken` reach `ToolController.weather/2`.",
          "zh": "仅通过令牌校验的请求才会进入控制器逻辑。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik adatstruktúra halad végig minden Phoenix `Plug` csővezetéken?",
        "en": "Which struct flows through every Phoenix `Plug` pipeline?",
        "zh": "贯穿每个 Phoenix `Plug` 管道的核心结构体是什么？"
      },
      "opts": [
        {
          "hu": "%Plug.Conn{}",
          "en": "%Plug.Conn{}",
          "zh": "%Plug.Conn{}"
        },
        {
          "hu": "%HTTP.Socket{}",
          "en": "%HTTP.Socket{}",
          "zh": "%HTTP.Socket{}"
        },
        {
          "hu": "%Req.Bag{}",
          "en": "%Req.Bag{}",
          "zh": "%Req.Bag{}"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `%Plug.Conn{}` tárolja a kérést, fejléceket, `assigns` mezőket és a választ is immutábilisan.",
        "en": "`%Plug.Conn{}` carries request headers, assigns, and response data immutably.",
        "zh": "`%Plug.Conn{}` 不可变地承载请求头、assigns 上下文与响应。"
      }
    }
  },
  {
    "id": "20-liveview-lifecycle",
    "num": 20,
    "track": "phoenix_liveview",
    "tier": "free",
    "title": {
      "hu": "Phoenix LiveView: Valós idejű UI JavaScript nélkül",
      "en": "Phoenix LiveView: Real-Time Server UI Without SPA Bloat",
      "zh": "Phoenix LiveView：零 SPA 复杂度的实时交互界面"
    },
    "summary": {
      "hu": "Építs WebSocket-alapú reaktív felületet `mount/3`, `handle_event/3` és HEEx sablonokkal.",
      "en": "Build reactive WebSocket UIs with `mount/3`, `handle_event/3`, and minimal-diff HEEx templates.",
      "zh": "使用 `mount/3`、`handle_event/3` 与极小差异补丁 HEEx 模板打造实时界面。"
    },
    "agenticNote": {
      "hu": "A LiveView ideális AI chat és ágens-dashboard felülethez: a szerver streameli a tokeneket és tool-lépéseket minimális diff-fel!",
      "en": "LiveView is tailor-made for AI agent consoles: stream tokens and tool traces over one stateful WebSocket with tiny diffs.",
      "zh": "LiveView 天生适合 AI 智能体控制台：单条 WebSocket 极简差异实时流式推送思考与工具轨迹。"
    },
    "code": "defmodule WeatherLive do\n  use Phoenix.LiveView\n\n  def mount(_params, _session, socket) do\n    if connected?(socket), do: Phoenix.PubSub.subscribe(Academy.PubSub, \"weather:live\")\n    {:ok, assign(socket, warmest: \"Park (-2°C)\", sensors: 2)}\n  end\n\n  def handle_info({:reading_updated, r}, socket) do\n    {:noreply, assign(socket, warmest: \"#{r.station} (#{r.temp_c}°C)\")}\n  end\nend",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "connected?",
            "v": "true on WebSocket phase"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `mount/3` kétszer fut: először statikus SSR HTML-hez, majd WebSocket csatlakozáskor — ezért csak `if connected?(socket)` ágban iratkozunk fel!",
          "en": "`mount/3` runs once for initial SSR HTML and again on WebSocket connect — guard subscriptions with `connected?(socket)`!",
          "zh": "`mount/3` 先做首屏 SSR 再建 WebSocket，务必用 `connected?(socket)` 避免重复订阅！"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "diff_sent",
            "v": "only changed string bytes"
          }
        ],
        "out": [
          "WS diff: %{0 => \"Hill (-7°C)\"}"
        ],
        "explain": {
          "hu": "A LiveView csak a megváltozott dinamikus sztringet küldi át a hálózaton, nem a teljes oldalt!",
          "en": "LiveView sends only the changed dynamic string over the wire — never the static HTML.",
          "zh": "LiveView 仅推送发生变化的动态字符串，静态 HTML 零重复传输。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kell `if connected?(socket)` feltétel mögé tenni a `PubSub.subscribe` hívást `mount/3`-ban?",
        "en": "Why guard `PubSub.subscribe` with `if connected?(socket)` inside `mount/3`?",
        "zh": "为何要在 `mount/3` 中用 `if connected?(socket)` 包裹 `PubSub.subscribe`？"
      },
      "opts": [
        {
          "hu": "Mert a kezdeti statikus HTTP SSR render azonnal kilép, csak a WebSocket folyamat marad élőben",
          "en": "Because the initial static HTTP render exits immediately; only the connected WebSocket process stays alive",
          "zh": "首屏静态 HTTP 进程会立即退出，只有 WebSocket 阶段才长驻监听"
        },
        {
          "hu": "Különben nem jelenik meg a HTML",
          "en": "Otherwise HTML won't render",
          "zh": "否则无法渲染 HTML"
        },
        {
          "hu": "Mert a PubSub csak kliensen fut",
          "en": "PubSub runs in the browser",
          "zh": "PubSub 运行在浏览器"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Így elkerülöd a felesleges dupla feliratkozást és erőforrás-pazarlást.",
        "en": "This avoids redundant work during the ephemeral static HTTP render pass.",
        "zh": "避免在瞬态 HTTP 渲染阶段做无用订阅。"
      }
    }
  },
  {
    "id": "21-liveview-streams-async",
    "num": 21,
    "track": "phoenix_liveview",
    "tier": "free",
    "title": {
      "hu": "LiveView Streams és start_async LLM streaminghez",
      "en": "LiveView Streams & start_async for Non-Blocking AI UI",
      "zh": "LiveView Streams 与 start_async 非阻塞流式界面"
    },
    "summary": {
      "hu": "Kezelj hosszú LLM hívásokat `assign_async` / `start_async`-kal, hogy a felhasználói felület sosem fagyjon le.",
      "en": "Run slow LLM tool calls via `start_async` and append messages with O(1)-memory LiveView `stream/3`.",
      "zh": "用 `start_async` 异步运行耗时推理，并用零内存堆积的 `stream/3` 渲染聊天记录。"
    },
    "agenticNote": {
      "hu": "A LiveView `stream/3` nem tartja meg szerver-memóriában a több ezer chat-üzenetet, mégis valós időben szúrja be az új ágens-lépéseket!",
      "en": "LiveView `stream/3` appends thousands of agent steps to the DOM without retaining the full list in server RAM!",
      "zh": "LiveView `stream/3` 将海量智能体步骤直接追加到 DOM，服务器端无需常驻整个列表！"
    },
    "code": "def handle_event(\"ask_agent\", %{\"prompt\" => q}, socket) do\n  socket =\n    socket\n    |> stream_insert(:messages, %{id: \"u-1\", role: :user, text: q})\n    |> start_async(:llm_call, fn -> AgentCore.run(q) end)\n  {:noreply, socket}\nend\n\ndef handle_async(:llm_call, {:ok, reply}, socket) do\n  {:noreply, stream_insert(socket, :messages, reply)}\nend",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "async_task",
            "v": ":llm_call spawned"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `start_async/3` külön taskban futtatja az ágenst, így a LiveView azonnal válaszol új kattintásokra.",
          "en": "`start_async/3` executes the LLM call off the LiveView process so UI stays 100% responsive.",
          "zh": "`start_async/3` 在独立任务中跑推理，UI 进程完全不卡顿。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "server_ram",
            "v": "O(1) via stream_insert"
          }
        ],
        "out": [
          "Streamed reply into #messages DOM"
        ],
        "explain": {
          "hu": "Amint az ágens végez, a `handle_async/3` élőben betolja az eredményt a DOM stream-be.",
          "en": "When finished, `handle_async/3` streams the reply straight to the browser DOM.",
          "zh": "推理完成后 `handle_async/3` 实时将回复推送至浏览器 DOM。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a fő előnye a LiveView `stream/3` használatának nagy chat-listáknál?",
        "en": "What is the main advantage of LiveView `stream/3` for long chat histories?",
        "zh": "长对话列表使用 LiveView `stream/3` 的核心优势是什么？"
      },
      "opts": [
        {
          "hu": "A szerver nem tartja a teljes listát RAM-ban, csak a DOM diff-et küldi",
          "en": "The server avoids holding the entire list in RAM while still pushing live DOM inserts",
          "zh": "服务器无需在内存中保存整条历史列表，仍可实时追加 DOM"
        },
        {
          "hu": "Automatikusan elmenti SQLite-ba",
          "en": "Saves to SQLite",
          "zh": "自动存入 SQLite"
        },
        {
          "hu": "Kikapcsolja a WebSocket-et",
          "en": "Disables WebSocket",
          "zh": "关闭 WebSocket"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "100 000 egyidejű chat-munkamenetnél a `stream/3` nagyságrendekkel csökkenti a memóriahasználatot.",
        "en": "At 100k concurrent chats, `stream/3` slashes server RAM usage by orders of magnitude.",
        "zh": "十万级并发对话下，`stream/3` 可将服务器内存消耗降低数个数量级。"
      }
    }
  },
  {
    "id": "22-ecto-schemas-changesets",
    "num": 22,
    "track": "phoenix_liveview",
    "tier": "free",
    "title": {
      "hu": "Ecto Sémák és Changesetek (Validáció ORM-mágia nélkül)",
      "en": "Ecto Schemas & Changesets (Explicit Validation)",
      "zh": "Ecto Schema 与 Changeset 显式数据校验"
    },
    "summary": {
      "hu": "Validálj külső JSON-t és LLM tool-paramétereket beágyazott Ecto Changesetekkel adatbázis-tábla nélkül is!",
      "en": "Validate untrusted JSON and LLM tool arguments using schemaless or embedded Ecto Changesets.",
      "zh": "用无表或嵌入式 Ecto Changeset 严格校验外部 JSON 与大模型工具参数。"
    },
    "agenticNote": {
      "hu": "Az Ecto `embedded_schema` az Elixir legjobb választása MCP JSON-RPC bemeneti paraméterek validálásához!",
      "en": "Ecto `embedded_schema` is Elixir's cleanest engine for strict MCP JSON-RPC input validation.",
      "zh": "Ecto `embedded_schema` 是 Elixir 校验 MCP JSON-RPC 入参的最佳利器。"
    },
    "code": "defmodule WeatherInput do\n  use Ecto.Schema\n  import Ecto.Changeset\n\n  @primary_key false\n  embedded_schema do\n    field :station, :string\n    field :temp_c, :integer\n  end\n\n  def changeset(params) do\n    %__MODULE__{}\n    |> cast(params, [:station, :temp_c])\n    |> validate_required([:station])\n    |> validate_number(:temp_c, greater_than_or_equal_to: -90, less_than_or_equal_to: 65)\n  end\nend",
    "steps": [
      {
        "line": 12,
        "state": [
          {
            "k": "cast",
            "v": "whitelist [:station, :temp_c]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `cast/3` szigorú fehérlistaként szűri az engedélyezett mezőket és konvertálja a típusokat.",
          "en": "`cast/3` acts as a strict allowlist and coerces incoming JSON types safely.",
          "zh": "`cast/3` 作为严格白名单过滤字段并安全转换类型。"
        }
      },
      {
        "line": 13,
        "state": [
          {
            "k": "temp_c",
            "v": "optional (nil = offline OK!)"
          }
        ],
        "out": [
          "%Ecto.Changeset{valid?: true, changes: %{station: \"Lake\"}}"
        ],
        "explain": {
          "hu": "Csak a `:station` kötelező, így a `temp_c: nil` (offline szenzor) érvényes marad, de a `999°C` elbukik!",
          "en": "Only `:station` is required, so `temp_c: nil` stays valid while bogus `999°C` is rejected!",
          "zh": "仅 `:station` 必填，离线 `temp_c: nil` 合法通过，异常 `999°C` 被立即拦截！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért biztonságosabb a `cast(params, [:station, :temp_c])` mint a nyers map átadás?",
        "en": "Why is `cast(params, [:station, :temp_c])` safer than accepting a raw map?",
        "zh": "为何 `cast(params, [:station, :temp_c])` 比直接接收原始 Map 更安全？"
      },
      "opts": [
        {
          "hu": "Fehérlistázza az engedélyezett mezőket és ellenőrzi a típusokat (mass-assignment védelem)",
          "en": "Allowlists permitted fields and validates types (prevents mass-assignment)",
          "zh": "白名单限定字段并做类型校验（防止批量赋值越权）"
        },
        {
          "hu": "Titkosítja az adatokat",
          "en": "Encrypts values",
          "zh": "加密数据"
        },
        {
          "hu": "Törli a nil értékeket",
          "en": "Deletes all nil values",
          "zh": "删除所有空值"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az Ecto Changeset tiszta, újrahasznosítható validációs csővezetéket ad mind adatbázishoz, mind MCP eszközökhöz.",
        "en": "Ecto Changesets give clean, reusable validation pipelines for both Postgres and MCP tools.",
        "zh": "Ecto Changeset 为数据库与 MCP 工具提供统一可复用的校验管道。"
      }
    }
  },
  {
    "id": "23-ecto-queries-multi",
    "num": 23,
    "track": "phoenix_liveview",
    "tier": "free",
    "title": {
      "hu": "Komponálható Ecto lekérdezések és Ecto.Multi",
      "en": "Composable Ecto Queries & Transactional Ecto.Multi",
      "zh": "可组合 Ecto 查询与事务编排 Ecto.Multi"
    },
    "summary": {
      "hu": "Építs típusos, SQL-injekció mentes lekérdezéseket és atomi több-lépéses tranzakciókat `Ecto.Multi`-val.",
      "en": "Compose SQL-injection-proof queries and multi-step ACID transactions with `Ecto.Multi`.",
      "zh": "组合防注入查询，并用 `Ecto.Multi` 编排多步 ACID 事务。"
    },
    "agenticNote": {
      "hu": "Az `Ecto.Multi` névvel ellátott tranzakciós lépéseket ad: ha a 3. lépés elbukik, pontosan látja az ágens, melyik lépésnél történt rollback.",
      "en": "`Ecto.Multi` returns `{:error, failed_step, changeset, changes_so_far}`, giving agents exact failure diagnostics.",
      "zh": "`Ecto.Multi` 返回精确失败步骤名与上下文，让智能体一眼定位回滚原因。"
    },
    "code": "Ecto.Multi.new()\n|> Ecto.Multi.insert(:reading, Reading.changeset(attrs))\n|> Ecto.Multi.insert(:audit, fn %{reading: r} -> Audit.for_reading(r) end)\n|> Repo.transaction()",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "step_1",
            "v": ":reading insert"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `Ecto.Multi` egy tiszta adatstruktúra — még semmit nem írt az adatbázisba, amíg a `Repo.transaction()` le nem fut!",
          "en": "`Ecto.Multi` is a pure data struct — nothing hits Postgres until `Repo.transaction()` executes it.",
          "zh": "`Ecto.Multi` 是纯数据结构，直到 `Repo.transaction()` 才统一落库执行。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "tx_result",
            "v": "{:ok, %{reading: ..., audit: ...}}"
          }
        ],
        "out": [
          "{:ok, %{reading: %Reading{id: 1}, audit: %Audit{id: 9}}}"
        ],
        "explain": {
          "hu": "Mindkét beszúrás egyetlen ACID tranzakcióban fut le.",
          "en": "Both inserts commit atomically inside one PostgreSQL transaction.",
          "zh": "两次写入在同一 PostgreSQL 事务内原子提交。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen előnye van az `Ecto.Multi`-nak egy sima `Repo.transaction(fn -> ... end)` blokkal szemben?",
        "en": "What advantage does `Ecto.Multi` offer over an anonymous `Repo.transaction(fn -> ... end)`?",
        "zh": "`Ecto.Multi` 相比匿名 `Repo.transaction` 块有何优势？"
      },
      "opts": [
        {
          "hu": "Komponálható adatstruktúra és pontosan megnevezi a sikertelen lépést",
          "en": "Composable data structure that reports the exact failing step name",
          "zh": "可组合纯数据结构，失败时精确报告出错步骤名称"
        },
        {
          "hu": "Kikapcsolja a tranzakciót",
          "en": "Skips transactions",
          "zh": "跳过事务"
        },
        {
          "hu": "Nincs szükség Repo-ra",
          "en": "Needs no Repo",
          "zh": "无需 Repo"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az `Ecto.Multi` egységtesztben is vizsgálható (`Ecto.Multi.to_list/1`) még adatbázis-hívás előtt.",
        "en": "You can inspect and merge `Ecto.Multi` operations as plain data before running them.",
        "zh": "执行前就能像普通数据一样检查与合并 `Ecto.Multi` 步骤。"
      }
    }
  },
  {
    "id": "24-phoenix-presence",
    "num": 24,
    "track": "phoenix_liveview",
    "tier": "free",
    "title": {
      "hu": "Phoenix Presence: CRDT alapú élő jelenlét",
      "en": "Phoenix Presence: Conflict-Free Live Tracking",
      "zh": "Phoenix Presence：基于 CRDT 的分布式在线追踪"
    },
    "summary": {
      "hu": "Kövesd valós időben, mely felhasználók és AI ágensek aktívak a klaszterben központi adatbázis nélkül.",
      "en": "Track active users and running AI agents across every node with zero central database.",
      "zh": "无需中心数据库，跨集群实时追踪在线用户与活跃智能体状态。"
    },
    "agenticNote": {
      "hu": "A Phoenix Presence CRDT-vel automatikusan jelzi a dashboardon, hogy hány Worker ágens dolgozik épp a klaszterben.",
      "en": "Phoenix Presence uses CRDTs to display live worker-agent counts across your cluster automatically.",
      "zh": "Phoenix Presence 借助 CRDT 自动在控制台展示集群各节点活跃工作智能体数量。"
    },
    "code": "Presence.track(self(), \"agents:swarm\", worker_id, %{\n  role: :auditor,\n  started_at: System.system_time(:second)\n})\n\nactive = Presence.list(\"agents:swarm\") |> map_size()",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "crdt",
            "v": "self-healing on process exit"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Presence a folyamat PID-jéhez köti a jelenlétet: ha a worker leáll vagy megszakad a csomópont, azonnal eltűnik a listából!",
          "en": "Presence monitors the tracked PID — if the process crashes or a node splits, it cleans up automatically.",
          "zh": "Presence 监听进程 PID，一旦崩溃或节点失联自动清理下线。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "active_agents",
            "v": "12 online"
          }
        ],
        "out": [
          "12"
        ],
        "explain": {
          "hu": "Konfliktusmentes CRDT replikációval minden szerver azonos élő képet lát.",
          "en": "Conflict-free CRDT replication keeps every node synchronized with zero single point of failure.",
          "zh": "无冲突 CRDT 复制确保各节点视图一致且无单点故障。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik a `Phoenix.Presence` bejegyzéssel, ha a regisztrált worker folyamat váratlanul összeomlik?",
        "en": "What happens to a `Phoenix.Presence` entry if the tracked worker process crashes?",
        "zh": "若被追踪的工作进程意外崩溃，`Phoenix.Presence` 条目会怎样？"
      },
      "opts": [
        {
          "hu": "Automatikusan eltávolításra kerül és `presence_diff` esemény megy ki",
          "en": "Automatically removed and broadcast via `presence_diff`",
          "zh": "自动移除并广播 `presence_diff` 离开事件"
        },
        {
          "hu": "Örökre ott marad",
          "en": "Stays forever",
          "zh": "永久残留"
        },
        {
          "hu": "Újraindítja a szervert",
          "en": "Reboots the server",
          "zh": "重启服务器"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A BEAM folyamat-monitorozás miatt sosem maradnak „szellem” online állapotok.",
        "en": "BEAM process monitors eliminate stale ghost presence records completely.",
        "zh": "借助 BEAM 进程监控，彻底杜绝幽灵在线状态。"
      }
    }
  },
  {
    "id": "25-oban-durable-jobs",
    "num": 25,
    "track": "phoenix_liveview",
    "tier": "free",
    "title": {
      "hu": "Oban: Tartós háttérfeladatok PostgreSQL-en",
      "en": "Oban: Durable Background Agent Jobs on Postgres",
      "zh": "Oban：基于 PostgreSQL 的持久化后台任务"
    },
    "summary": {
      "hu": "Ütemezz megbízható, újrapróbálható AI ágens-feladatokat `Oban.Worker`-rel Redis nélkül.",
      "en": "Schedule durable, retryable AI workflows using `Oban.Worker` backed directly by PostgreSQL.",
      "zh": "用基于 PostgreSQL 的 `Oban.Worker` 调度可靠、可重试的 AI 后台工作流。"
    },
    "agenticNote": {
      "hu": "Az Oban egyedi kulcsokkal (`unique: [period: 60]`) megakadályozza, hogy két felhasználó egyszerre indítsa el ugyanazt a drága ágens-elemzést.",
      "en": "Oban's `unique` option prevents duplicate expensive LLM jobs from running concurrently.",
      "zh": "Oban 的 `unique` 去重选项可防止同一昂贵大模型任务被重复触发。"
    },
    "code": "defmodule AuditWorker do\n  use Oban.Worker, queue: :agents, max_attempts: 3, unique: [period: 60]\n\n  @impl Oban.Worker\n  def perform(%Oban.Job{args: %{\"repo\" => repo}}) do\n    case RepoAuditor.run(repo) do\n      {:ok, _report} -> :ok\n      {:error, reason} -> {:error, reason}\n    end\n  end\nend",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "queue",
            "v": ":agents"
          },
          {
            "k": "max_attempts",
            "v": "3"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ha a szerver újraindul futás közben, a PostgreSQL-ben tárolt Oban job nem vész el és exponenciális backoff-fal újraindul.",
          "en": "Jobs live in Postgres, surviving server restarts with automatic exponential backoff retries.",
          "zh": "任务持久化在 Postgres 中，服务重启不丢失并自动指数退避重试。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "idempotent",
            "v": "unique: 60s window"
          }
        ],
        "out": [
          ":ok"
        ],
        "explain": {
          "hu": "Tiszta `{:ok, _}` → `:ok` vagy `{:error, reason}` visszatérés vezérli az Oban újrapróbálkozását.",
          "en": "Returning `:ok` or `{:error, reason}` controls Oban's retry engine deterministically.",
          "zh": "返回 `:ok` 或 `{:error, reason}` 确定性驱动 Oban 状态机。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik adatbázisra épül az `Oban` alapértelmezett háttérfeladat-tárolója?",
        "en": "Which database backs `Oban`'s durable job queues natively?",
        "zh": "`Oban` 默认依托哪个数据库实现持久化任务队列？"
      },
      "opts": [
        {
          "hu": "PostgreSQL (tranzakciós garanciával)",
          "en": "PostgreSQL (with ACID transactional guarantees)",
          "zh": "PostgreSQL（提供 ACID 事务保障）"
        },
        {
          "hu": "Memcached",
          "en": "Memcached",
          "zh": "Memcached"
        },
        {
          "hu": "Csak RAM",
          "en": "In-memory only",
          "zh": "纯内存"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Így egyetlen `Ecto.Multi` tranzakcióban mentheted az üzleti adatot és teheted sorba az ágens-jobot!",
        "en": "You can insert business rows and enqueue the Oban job atomically inside the same `Ecto.Multi`!",
        "zh": "业务数据写入与 Oban 入队可在同一 `Ecto.Multi` 事务内原子完成！"
      }
    }
  },
  {
    "id": "26-req-http-client",
    "num": 26,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Req: Modern, újrapróbálkozó HTTP kliens API-khoz",
      "en": "Req: Modern Batteries-Included HTTP Client",
      "zh": "Req：现代内置重试的 HTTP 客户端"
    },
    "summary": {
      "hu": "Hívj LLM és külső REST API-kat automatikus JSON kódolással és intelligens `retry: :transient`-tel.",
      "en": "Call LLM and external REST APIs with automatic JSON handling and `retry: :transient`.",
      "zh": "用自带 JSON 编解码与瞬态重试的 `Req` 高效调用大模型与外部 API。"
    },
    "agenticNote": {
      "hu": "A `Req` beépített streaming (`into: fn {:data, chunk}, ...`) támogatása tökéletes az OpenAI/Anthropic/Gemini SSE válaszokhoz.",
      "en": "`Req`'s streaming `into:` callback handles OpenAI, Anthropic, and Gemini SSE streams effortlessly.",
      "zh": "`Req` 原生 `into:` 流式回调轻松承接 OpenAI/Anthropic/Gemini SSE 增量输出。"
    },
    "code": "Req.new(base_url: \"https://api.openai.com/v1\", auth: {:bearer, api_key})\n|> Req.post(url: \"/chat/completions\", json: %{model: \"gpt-4o-mini\", messages: msgs}, retry: :transient)",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "client",
            "v": "Req + Finch HTTP/2 pool"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Req` a `Finch` HTTP/2 kapcsolat-poolra épül, így újrahasznosítja a TLS kapcsolatokat.",
          "en": "`Req` builds on `Finch`'s HTTP/2 pool to reuse TLS connections efficiently.",
          "zh": "`Req` 底层基于 `Finch` HTTP/2 连接池，高效复用 TLS 连接。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "retry",
            "v": ":transient (429/5xx backoff)"
          }
        ],
        "out": [
          "{:ok, %Req.Response{status: 200}}"
        ],
        "explain": {
          "hu": "A `retry: :transient` automatikusan tiszteletben tartja a `429 Retry-After` fejlécet rate limitnél.",
          "en": "`retry: :transient` automatically honors HTTP `429 Retry-After` headers during rate limits.",
          "zh": "`retry: :transient` 遇到限流自动遵循 `429 Retry-After` 退避重试。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit csinál a `retry: :transient` opció a `Req` kliensben?",
        "en": "What does `retry: :transient` do in `Req`?",
        "zh": "`Req` 中的 `retry: :transient` 选项起什么作用？"
      },
      "opts": [
        {
          "hu": "Automatikusan újrapróbálja az átmeneti (429, 5xx, hálózati) hibákat backoff-fal",
          "en": "Automatically retries transient 429/5xx and network errors with backoff",
          "zh": "对 429、5xx 与网络瞬态错误自动指数退避重试"
        },
        {
          "hu": "Újrapróbálja a 400 Bad Request hibát is",
          "en": "Retries 400 Bad Request",
          "zh": "也会重试 400 请求错误"
        },
        {
          "hu": "Kikapcsolja a TLS-t",
          "en": "Disables TLS",
          "zh": "关闭 TLS"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az intelligens retry elengedhetetlen a külső LLM API-k hibatűrő hívásához.",
        "en": "Smart transient retries keep agent LLM pipelines resilient under rate limits.",
        "zh": "智能瞬态重试让大模型调用流水线在限流波动下稳健运行。"
      }
    }
  },
  {
    "id": "27-mox-testing",
    "num": 27,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Determinisztikus tesztelés Mox-szal (párhuzamosan)",
      "en": "Concurrent Deterministic Mocking with Mox",
      "zh": "使用 Mox 实现高并发确定性 Mock 测试"
    },
    "summary": {
      "hu": "Teszteld külső LLM és szenzor-integrációidat párhuzamos (`async: true`) ExUnit tesztekkel.",
      "en": "Test external LLM and sensor integrations concurrently under `async: true` with Mox.",
      "zh": "借助基于 Behaviour 的 Mox，在 `async: true` 并发下完成确定性集成测试。"
    },
    "agenticNote": {
      "hu": "A Mox folyamat-szinten izolálja a mock elvárásokat, így a tesztcsomag 0.2 mp alatt fut le élő API-kulcs nélkül.",
      "en": "Mox isolates expectations per test process so your whole agent suite runs in 0.2s without live keys.",
      "zh": "Mox 按测试进程隔离预期，全套智能体单测 0.2 秒离线跑完。"
    },
    "code": "Mox.defmock(MockLLM, for: Academy.LLMBehaviour)\n\ntest \"handles tool call cleanly\" do\n  expect(MockLLM, :complete, fn _prompt -> {:ok, %{tool: \"weather\"}} end)\n  assert {:ok, _} = AgentLoop.step(\"Warmest station?\", llm: MockLLM)\nend",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "contract_checked",
            "v": "Academy.LLMBehaviour"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Mox kizárólag valódi `Behaviour`-re enged mockot definiálni — így a mock sosem térhet el a valós API-tól!",
          "en": "Mox only mocks explicit Behaviours, preventing mock drift from real production contracts.",
          "zh": "Mox 强制绑定真实 Behaviour，彻底防止 Mock 与生产接口漂移。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "expectation",
            "v": "1 verified call"
          }
        ],
        "out": [
          "1 test, 0 failures"
        ],
        "explain": {
          "hu": "Az `expect/3` ellenőrzi, hogy a függvény pontosan egyszer meghívódott a teszt során.",
          "en": "`expect/3` verifies the exact invocation count inside the isolated test process.",
          "zh": "`expect/3` 在隔离进程内严格校验调用次数与参数。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi szükséges ahhoz, hogy `Mox.defmock`-ot használhass egy modulhoz?",
        "en": "What must exist before you can create a `Mox.defmock`?",
        "zh": "使用 `Mox.defmock` 前必须具备什么前提？"
      },
      "opts": [
        {
          "hu": "Egy `@callback`-eket definiáló Behaviour modul",
          "en": "A Behaviour module defining `@callback` contracts",
          "zh": "定义了 `@callback` 契约的 Behaviour 模块"
        },
        {
          "hu": "Élő internetkapcsolat",
          "en": "Live internet connection",
          "zh": "实时互联网连接"
        },
        {
          "hu": "Globális változó",
          "en": "A global mutable variable",
          "zh": "全局可变变量"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez a szerződés-alapú tesztelés (José Valim mintája) garantálja a tiszta architektúrát.",
        "en": "Contract-based mocking enforces clean boundaries across your Elixir architecture.",
        "zh": "基于契约的 Mock 倒逼整个 Elixir 架构保持清晰边界。"
      }
    }
  }
];
