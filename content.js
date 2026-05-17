window.DEFAULT_SITE_CONFIG = {
  "profile": {
    "name": "Your Name",
    "handle": "@yourname",
    "role": "Student | Builder",
    "email": "your-email@example.com",
    "department": "",
    "institution": "",
    "avatar": "",
    "quote": "",
    "links": [
      [
        "GitHub",
        "https://github.com/yourname"
      ],
      [
        "Telegram",
        "https://t.me/yourname"
      ]
    ]
  },
  "nav": [
    [
      "Home",
      "home"
    ],
    [
      "Research",
      "research"
    ],
    [
      "Projects",
      "projects"
    ]
  ],
  "pages": {
    "home": {
      "title": "About me",
      "lead": "",
      "blocks": [
        {
          "type": "text",
          "text": "I was born in Novouralsk, Russia, and later moved between different cities, schools, and eventually countries. These changes taught me to adapt quickly, but also made me search for something more stable than circumstances. Over time, I found that stability in systems: products I could build, models I could test, and data I could use to understand whether an idea worked in reality."
        },
        {
          "type": "text",
          "text": "My work focuses on turning uncertain environments into testable systems. I have developed projects across algorithmic trading, market data analysis, decentralized finance, blockchain security, and product analytics. These include tools for backtesting trading strategies, monitoring DEX and prediction markets, analyzing on-chain data, and building secure Telegram-based applications."
        },
        {
          "type": "text",
          "text": "Beyond financial and blockchain systems, I am also interested in digital products and educational technologies. I have built a full-stack resale marketplace, AI-powered tools for transforming learning materials into structured notes, and automation systems for Telegram content and advertising workflows."
        },
        {
          "type": "text",
          "text": "I mainly use experimental and quantitative methods: collecting data, testing hypotheses, validating assumptions, and analyzing performance over time. Across my projects, I am especially interested in how data can help separate intuition from evidence and make complex systems more understandable."
        },
        {
          "type": "text",
          "text": "Beyond financial and blockchain systems, I have also built educational and content tools. I created software that transforms materials such as YouTube videos, articles, audio files, presentations, and documents into structured study notes using AI. I also launched a Telegram channel about cryptocurrency and trading, reaching an audience of around 1,200 people, and developed automation tools for content generation, market summaries, and Telegram Ads operations."
        },
        {
          "type": "text",
          "text": "Additional information about my work can be found in the projects and research sections, which provide deeper insight into the systems I build and the questions I explore. For inquiries, collaborations, or to share thoughts, feel free to get in touch by sending me a note."
        }
      ]
    },
    "projects": {
      "title": "Projects",
      "lead": "Projects now use the same structured content model as the rest of the site.",
      "blocks": [
        {
          "type": "text",
          "text": "Use this page for ongoing work, product notes, case studies, demos, or repositories."
        }
      ]
    },
    "bio": {
      "title": "Profile",
      "lead": "A short biography, background, and current focus.",
      "blocks": [
        {
          "type": "text",
          "text": "This page is editable from the local admin just like Home and Projects."
        },
        {
          "type": "quote",
          "text": "Keep the public surface quiet. Put the complexity into the publishing workflow.",
          "caption": "Site principle"
        }
      ]
    }
  },
  "blog": {
    "title": "Blog",
    "intro": "A clean feed for updates, notes, screenshots, links, and video blocks.",
    "posts": []
  },
  "research": {
    "title": "Research",
    "intro": "This section is called \"Research\", but one day I will rename it as \"Publications\". If interested in any algorythm - please, feel free to contact me.",
    "bannerImage": "",
    "threads": [
      {
        "id": "thread-wqn78ssa",
        "slug": "adaptive-ess-mtf-bank",
        "type": "Market notes",
        "title": "Adaptive ESS MTF Bank",
        "authors": [
          "Your Name"
        ],
        "venue": "",
        "volume": "",
        "year": "2026",
        "pages": "",
        "doi": "",
        "summary": "Adaptive ESS MTF Bank was designed as an attempt to build a moving average whose adaptation depends on volatility. The idea was asymmetric: the line should adapt more slowly during constructive upside expansion and faster during downside. The implementation blended ESS(20), ESS(50), and ESS(200) in log-price space using a relative log-volatility softmax. The empirical result is negative as a standalone trading system. The main implementation problem is that the global regime state did not change in a structurally meaningful way. The adaptive line behaved, for practical purposes, almost one-for-one like a fixed ESS50-style trend line rather than a distinct regime-aware object.",
        "abstract": "This research evaluates the Adaptive ESS MTF Bank on BTCUSDT intraday data across 15m, 30m, 1h, and 4h timeframes. The study contains a python file, computes the adaptive smoother, tests multiple signal interpretations, compares each strategy against buy-and-hold, and diagnoses whether the adaptive mechanism produced the intended asymmetry. The answer is no. The model is volatility-adaptive. It increases fast-smoother exposure when relative log-volatility rises, but it does not explicitly distinguish upside from downside moves. In the sample tested, the relative-volatility state remained centered near neutral, and the resulting curve stayed very close to ESS50. No tested signal interpretation exceeded buy-and-hold on CAGR after costs. The indicator may still be useful as a visual trend/regime tool, but the present implementation does not validate the original asymmetric moving-average thesis.",
        "updatedAt": "2026-05-11T05:25:24.838Z",
        "tags": [],
        "cover": "",
        "pdfUrl": "",
        "dataUrl": "",
        "posterUrl": "",
        "article": [
          {
            "type": "text",
            "text": "Adaptive ESS MTF Bank"
          }
        ],
        "extraLinks": []
      },
      {
        "id": "thread-tohtiolf",
        "slug": "ned-davis-idea-1-adaptive-supplydemand-breadth-oscillator",
        "type": "Journal article",
        "title": "Ned Davis Idea #1 Adaptive Supply/Demand Breadth Oscillator",
        "authors": [
          "Your Name"
        ],
        "venue": "",
        "volume": "",
        "year": "2026",
        "pages": "",
        "doi": "",
        "summary": "",
        "abstract": "This research evaluates the Adaptive Supply/Demand Breadth Oscillator + Signals on BTCUSDT intraday data across 15m, 30m, 1h, and 4h timeframes. The study reconstructs the Pine Script logic, computes the breadth oscillator, validates DB and TB signals, measures forward returns after signal events, tests state-based and pulse-based strategy interpretations, compares each interpretation against buy-and-hold, and runs a compact parameter sensitivity grid.\nThe answer is mixed-positive. DB signals are intuitive dip-buy markers: they occur when supply-dominant volume pushes the oscillator below an oversold threshold while price remains above EMA200. TB signals are intuitive thrust markers: they occur when demand-dominant volume pushes the oscillator above a thrust threshold in long mode. Both ideas are conceptually clean, and the event-union hold systems show that the oscillator can sometimes improve tactical exposure versus passive BTC beta. The caveat is that the edge is not uniform across timeframes or costs, and it depends heavily on converting signals into multi-day holds rather than treating DB/TB as isolated one-bar entries.",
        "updatedAt": "2026-05-11T05:55:56.507Z",
        "tags": [
          "Ned Davis idea",
          "supply demand breadth",
          "market breadth",
          "BTCUSDT",
          "volume oscillator",
          "log-return threshold",
          "demand volume",
          "supply volume",
          "dip buy",
          "thrust buy",
          "EMA200 mode",
          "TradingView",
          "Pine Script",
          "quantitative research"
        ],
        "cover": "",
        "pdfUrl": "",
        "dataUrl": "",
        "posterUrl": "",
        "article": [
          {
            "type": "text",
            "text": "Ned Davis Idea #1 Adaptive Supply/Demand Breadth Oscillator"
          }
        ],
        "extraLinks": []
      },
      {
        "id": "thread-ip4si1p8",
        "slug": "ned-davis-idea-2-adaptive-volume-demand-supply-lines",
        "type": "Journal article",
        "title": "Ned Davis Idea #2 / Adaptive Volume Demand / Supply Lines",
        "authors": [
          "Your Name"
        ],
        "venue": "",
        "volume": "",
        "year": "2026",
        "pages": "",
        "doi": "",
        "summary": "",
        "abstract": "This research reconstructs the supplied Pine Script logic for Adaptive Volume Demand / Supply Lines, computes the indicator on BTCUSDT 15m, 30m, 1h, and 4h OHLCV data, tests multiple signal interpretations, compares them against buy-and-hold, studies the impact of transaction costs, and diagnoses the information content of bull and bear crosses. Signals are observed at bar close and executed at the next bar open. The first 600 bars are excluded as warmup. The central finding is that AVDS crosses frequently identify short-term changes in classified volume pressure, but that information does not translate into persistent, cost-robust trading performance in the tested sample.",
        "updatedAt": "2026-05-11T06:12:52.376Z",
        "tags": [],
        "cover": "",
        "pdfUrl": "",
        "dataUrl": "",
        "posterUrl": "",
        "article": [
          {
            "type": "text",
            "text": "Ned Davis Idea #2 / Adaptive Volume Demand / Supply Lines"
          }
        ],
        "extraLinks": []
      },
      {
        "id": "thread-zo9dzbrl",
        "slug": "adaptive-zone-signals",
        "type": "Journal article",
        "title": "Adaptive Zone Signals",
        "authors": [
          "Your Name"
        ],
        "venue": "",
        "volume": "",
        "year": "2026",
        "pages": "",
        "doi": "",
        "summary": "",
        "abstract": "This research evaluates the supplied Pine Script strategy on BTCUSDT intraday data across 15m, 30m, 1h, and 4h timeframes. The study reconstructs the Pine logic in Python, including the standard two-pole Ehlers Super Smoother, log true range volatility model, adaptive channel construction, EMA50/EMA200 bull-bear regime filter, fresh-break signal semantics, next-open market entry, and pure RR exits. A full grid of 704 cases was run: 4 timeframes x 2 strictFreshBreak modes x 2 commission assumptions x 44 setup combinations. The result is not a clean standalone alpha result after costs. The model has useful risk-control behavior, especially on 4h, but lower timeframes are highly sensitive to turnover and commission drag.",
        "updatedAt": "2026-05-11T06:35:56.081Z",
        "tags": [],
        "cover": "",
        "pdfUrl": "",
        "dataUrl": "",
        "posterUrl": "",
        "article": [
          {
            "type": "text",
            "text": "Adaptive Zone Signals"
          }
        ],
        "extraLinks": []
      },
      {
        "id": "thread-shsymfie",
        "slug": "asymmetric-ema",
        "type": "Research note",
        "title": "Asymmetric EMA",
        "authors": [
          "Your Name"
        ],
        "venue": "",
        "volume": "",
        "year": "2026",
        "pages": "",
        "doi": "",
        "summary": "",
        "abstract": "The study computes the asymmetric EMA exactly from close-to-close direction, tests long/flat signal interpretations, compares results against buy-and-hold and ordinary EMA baselines, applies both zero-cost and 12 bps-per-side execution assumptions, and runs an exploratory alpha grid. The default indicator does not outperform buy-and-hold and fails after costs. The best in-sample scan suggests that much smaller alpha values, especially on 4h, can produce stronger cost-adjusted behavior, but those results are parameter-optimized on the same sample and require out-of-sample validation before being treated as evidence of edge.",
        "updatedAt": "2026-05-11T07:04:17.670Z",
        "tags": [],
        "cover": "",
        "pdfUrl": "",
        "dataUrl": "",
        "posterUrl": "",
        "article": [
          {
            "type": "text",
            "text": "Asymmetric EMA"
          }
        ],
        "extraLinks": []
      },
      {
        "id": "thread-mbv7a7bu",
        "slug": "ess-multi-length-trend",
        "type": "Market note",
        "title": "ESS Multi-Length Trend",
        "authors": [
          "Your Name"
        ],
        "venue": "",
        "volume": "",
        "year": "2026",
        "pages": "",
        "doi": "",
        "summary": "",
        "abstract": "ESS Multi-Length Trend (Log-Normalized) is a visual trend-regime indicator rather than a complete trading strategy. It smooths hlc3 in log space with ESS(20), ESS(50), and ESS(200), then colors bars as Blue, Grey, or Red according to the percentage distance of close from ESS50, normalized by log ATR. The empirical result is not a clean standalone alpha result. The indicator is useful as a trend/exposure map, especially on 4h, but the default 20/50/200 + k=0.25 construction switches too often on 15m/30m and does not beat BTC buy-and-hold CAGR under realistic commission assumptions.The test covers indicator mechanics, data quality, benchmark performance, regime shares, regime duration, cross counts, forward returns by state, stacked fast/mid/slow alignment, and transparent strategy conversions.Signal is observed at bar close and executed at the next bar open, with both zero-cost and 0.1% per-side commission assumptions. The core conclusion is that the default indicator provides useful state information and drawdown reduction on slower timeframes, but simple Blue/Red regime trading is too active and too weak directionally to be treated as validated standalone alpha.",
        "updatedAt": "2026-05-11T07:29:44.754Z",
        "tags": [],
        "cover": "",
        "pdfUrl": "",
        "dataUrl": "",
        "posterUrl": "",
        "article": [
          {
            "type": "text",
            "text": "ESS Multi-Length Trend"
          }
        ],
        "extraLinks": []
      },
      {
        "id": "thread-a5uq3dpa",
        "slug": "adaptive-ess-ssl-hybrid",
        "type": "Market note",
        "title": "Adaptive ESS SSL Hybrid",
        "authors": [
          "Your Name"
        ],
        "venue": "",
        "volume": "",
        "year": "2026",
        "pages": "",
        "doi": "",
        "summary": "",
        "abstract": "Adaptive ESS SSL Hybrid — Dual Engine is a three-engine SSL baseline indicator. The VOL engine adapts the Ehlers Super Smoother blend from relative log-ATR. The DIR engine adapts the blend from candle-body pressure and directional efficiency. The HYBRID engine combines both drivers. The supplied Pine file is an indicator, not a complete strategy: it has no native TP/SL, position sizing rule, or portfolio-level exit policy. Therefore this research evaluates it as a next-open regime signal in three practical modes: long-short reversal, long-only exposure, and short-only exposure.\nThe empirical result is negative as a standalone cost-adjusted alpha result. Across the 1,728-case parameter grid, no 10 bps-per-side case exceeded buy-and-hold CAGR on any timeframe. The best cost-adjusted case was 4h DIR long-only with 38.55% CAGR versus 56.80% for buy-and-hold. It did reduce max drawdown from -77.04% to -52.10%. The best zero-cost case was also 4h DIR long-only with 54.37% CAGR, -48.10% max drawdown, and Sharpe 1.28.\nThe main conclusion is that the indicator has useful regime-filter behavior only on slower BTCUSDT data, especially when used long-only. Lower timeframes generate too many flips; commission drag overwhelms any directional information. Short-only and long-short reversal modes are structurally weak in this BTC sample because the short side fights the dominant positive drift while adding turnover.",
        "updatedAt": "2026-05-11T08:04:28.485Z",
        "tags": [],
        "cover": "",
        "pdfUrl": "",
        "dataUrl": "",
        "posterUrl": "",
        "article": [
          {
            "type": "text",
            "text": "Adaptive ESS SSL Hybrid"
          }
        ],
        "extraLinks": []
      },
      {
        "id": "thread-5oryt6c6",
        "slug": "mean-touch-bands",
        "type": "Journal article",
        "title": "Mean Touch Bands",
        "authors": [
          "Your Name"
        ],
        "venue": "",
        "volume": "",
        "year": "2026",
        "pages": "",
        "doi": "",
        "summary": "",
        "abstract": "The study implements log-space two-pole Ehlers Super Smoother mean calculation, fixed 2H mean-touch detection, ±Band horizontal levels, next-open execution after a confirmed 2H touch, a 600-bar 2H warmup, and a conservative same-bar double-hit rule. The primary event diagnostic asks which band is reached first after a touch. The trading interpretation tests long-from-touch and short-from-touch brackets: enter at the next open, use the upper band and lower band as target/stop, and exit at timeout if neither band is reached within extendBars.\nThe grid contains 576 strategy cases: 4 execution timeframes x 36 parameter combinations x 2 market directions x 2 cost assumptions. The 36 parameter combinations are mean length 34/50/89, band width 1%/2%/3%/5%, and extendBars 10/20/40. Event diagnostics are computed separately for the same 144 timeframe-parameter combinations. Costs are tested at zero cost and 0.1% per side. Funding, spread, slippage, borrow cost, latency, and exchange-specific execution constraints are not included.",
        "updatedAt": "2026-05-11T08:29:37.888Z",
        "tags": [],
        "cover": "",
        "pdfUrl": "",
        "dataUrl": "",
        "posterUrl": "",
        "article": [
          {
            "type": "text",
            "text": "Mean Touch Bands"
          }
        ],
        "extraLinks": []
      },
      {
        "id": "thread-llvvzlgp",
        "slug": "ned-davis-3-combined-thrust-long-strategy",
        "type": "Market note",
        "title": "Ned Davis #3 / Combined Thrust Long Strategy",
        "authors": [
          "Your Name"
        ],
        "venue": "",
        "volume": "",
        "year": "2026",
        "pages": "",
        "doi": "",
        "summary": "",
        "abstract": "It detects three consecutive thrust bars using either fixed-percent thresholds or volatility-adjusted sigma thresholds. Both an upward thrust and a downward panic thrust can be mapped to a long entry, with no pyramiding and a timed exit after a fixed number of bars.\nThe empirical result is mixed but materially stronger than a naive default-only interpretation. Across the full 4,320-case grid, the best zero-cost case was a 4h combined volatility-adjusted setup using sigmaLen=10, thresholds=0.8/0.6/0.8, holdBars=20, and cooldown=0. It reached 58.10% CAGR, -40.78% max drawdown, and Sharpe 1.50 versus 49.70% CAGR, -77.04% max drawdown, and Sharpe 0.97 for buy-and-hold.",
        "updatedAt": "2026-05-11T08:48:21.634Z",
        "tags": [],
        "cover": "",
        "pdfUrl": "",
        "dataUrl": "",
        "posterUrl": "",
        "article": [
          {
            "type": "text",
            "text": "Ned Davis #3 / Combined Thrust Long Strategy"
          }
        ],
        "extraLinks": []
      },
      {
        "id": "thread-uy2eyxo1",
        "slug": "turtle-ideas-donchian-channel",
        "type": "Market Note",
        "title": "Turtle Ideas + Donchian Channel",
        "authors": [
          "Your Name"
        ],
        "venue": "",
        "volume": "",
        "year": "2026",
        "pages": "",
        "doi": "",
        "summary": "",
        "abstract": "This research reconstructs the supplied strategy logic in Python and tests it on user-supplied BTCUSDT OHLCV files across four execution timeframes. Signals are evaluated after the bar close and modeled as executable at the next available open. The model uses full-equity exposure, no pyramiding, 0.1% commission per side, and a fixed 250-bar warmup across all tests. Open positions at the end of a file are force-closed at the final close for accounting purposes.\nThe grid includes three ESS fast/slow pairs, three Donchian entry/exit pairs, three volatility smoother/lookback pairs, three buffer/regime settings, Close and Wick trigger modes, long-only, short-only, and long/short modes, and inner-versus-outer entry-zone variants. The resulting 3,888 cases are compared against a buy-and-hold BTCUSDT benchmark measured over the same post-warmup interval for each timeframe.",
        "updatedAt": "2026-05-11T09:12:38.861Z",
        "tags": [],
        "cover": "",
        "pdfUrl": "",
        "dataUrl": "",
        "posterUrl": "",
        "article": [
          {
            "type": "text",
            "text": "Untitled publication"
          }
        ],
        "extraLinks": []
      },
      {
        "id": "thread-2jzbe45p",
        "slug": "ess-ssl-hybrid",
        "type": "Market Note",
        "title": "ESS SSL Hybrid",
        "authors": [
          "Your Name"
        ],
        "venue": "",
        "volume": "",
        "year": "2026",
        "pages": "",
        "doi": "",
        "summary": "",
        "abstract": "The script is an indicator rather than a strategy, so an explicit strategy interpretation was defined: long and short entries are generated by baseline SSL flips and, in the full signal stack, SSL2 continuation crossings; exits are generated by the faster exit SSL or by an opposite entry signal. Signals are evaluated at bar close and filled at the next available open.\nThe grid tests baseline length, continuation length, exit length, volatility reference length, filter state, signal stack, and trade mode. It uses full-equity exposure, no pyramiding, 0.1% commission per side, and a fixed 300-bar warmup. Buy-and-hold BTCUSDT is measured over the same post-warmup interval for each timeframe.",
        "updatedAt": "2026-05-11T09:38:03.341Z",
        "tags": [],
        "cover": "",
        "pdfUrl": "",
        "dataUrl": "",
        "posterUrl": "",
        "article": [
          {
            "type": "text",
            "text": "ESS SSL Hybrid"
          }
        ],
        "extraLinks": []
      },
      {
        "id": "thread-equzezzj",
        "slug": "divergence-ess",
        "type": "Journal article",
        "title": "Divergence ESS",
        "authors": [
          "Your Name"
        ],
        "venue": "",
        "volume": "",
        "year": "2026",
        "pages": "",
        "doi": "",
        "summary": "",
        "abstract": "This research evaluates Adaptive ESS Divergence on BTCUSDT 15m, 30m, 1h, and 4h OHLCV data from 2020 through early 2026, depending on available timeframe coverage. The study reconstructs the Pine Script logic, computes the adaptive smoother, tests the default Signal -> Retouch strategy, compares it against buy-and-hold, and adds diagnostic variants to separate the quality of the adaptive line from the quality of the exact entry rule. The default strategy does reduce exposure and, on 30m and 4h, can reduce drawdown versus buy-and-hold in zero-cost testing. However, it does not compensate for the opportunity cost of being out of BTC during major uptrends. Lower timeframes are also overwhelmed by turnover once realistic fee/slippage assumptions are introduced. The strategy is therefore best interpreted as a residual-pulse research prototype, not a validated alpha engine.",
        "updatedAt": "2026-05-11T09:59:07.656Z",
        "tags": [],
        "cover": "",
        "pdfUrl": "",
        "dataUrl": "",
        "posterUrl": "",
        "article": [
          {
            "type": "text",
            "text": "Divergence ESS"
          }
        ],
        "extraLinks": []
      },
      {
        "id": "thread-eosacsmg",
        "slug": "ab-entry-bc-exit",
        "type": "Market Note",
        "title": "A/B Entry, B/C Exit",
        "authors": [
          "Your Name"
        ],
        "venue": "",
        "volume": "",
        "year": "2026",
        "pages": "",
        "doi": "",
        "summary": "",
        "abstract": "This research reconstructs an ESS crossover strategy that enters on A/B crosses and exits on B/C crosses with honest next-open execution. With both long and short enabled, the default strategy does not beat buy-and-hold after a 0.10% roundtrip cost model. The strongest default case is 15m normal mode, which remains positive but trails passive BTC. The best research lead is 4h normal/hybrid long-only, which beats buy-and-hold in sample with fewer trades and lower drawdown.",
        "updatedAt": "2026-05-11T10:20:03.481Z",
        "tags": [],
        "cover": "",
        "pdfUrl": "",
        "dataUrl": "",
        "posterUrl": "",
        "article": [
          {
            "type": "text",
            "text": "A/B Entry, B/C Exit"
          }
        ],
        "extraLinks": []
      }
    ]
  },
  "projects": {
    "title": "Projects",
    "intro": "Projects now use the same structured content model as the rest of the site.",
    "bannerImage": "",
    "threads": [
      {
        "id": "project-current-work",
        "slug": "projects",
        "type": "Project",
        "title": "Projects",
        "authors": [
          "Your Name"
        ],
        "venue": "",
        "volume": "",
        "year": "2026",
        "pages": "",
        "doi": "",
        "summary": "Projects now use the same structured content model as the rest of the site.",
        "abstract": "Projects now use the same structured content model as the rest of the site.",
        "updatedAt": "2026-04-25T00:00:00.000Z",
        "tags": [],
        "cover": "",
        "pdfUrl": "",
        "dataUrl": "",
        "posterUrl": "",
        "article": [
          {
            "type": "text",
            "text": "Use this page for ongoing work, product notes, case studies, demos, or repositories."
          }
        ],
        "extraLinks": []
      }
    ]
  }
};
