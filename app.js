// 2027 義大利蜜月三大行程互動比較應用程式

(function () {
  const DATA = window.ITALY_DATA;
  const TOURS = DATA.tours;

  const fmtNT = (n) => "NT$" + Number(n).toLocaleString("zh-TW");
  const getTour = (id) => TOURS.find((t) => t.id === id);

  /* --------------------------------------------------------------------------
     0. 行動版導覽列切換
  -------------------------------------------------------------------------- */
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.querySelector(".main-nav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => mainNav.classList.toggle("open"));
    mainNav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => mainNav.classList.remove("open"))
    );
  }

  /* --------------------------------------------------------------------------
     1. 英雄區：2027 年 4 月下旬檔期雷達
  -------------------------------------------------------------------------- */
  function renderTimingAlert() {
    const grid = document.getElementById("timingGrid");
    grid.innerHTML = TOURS.map((t) => {
      const chipCls =
        t.aprilFit === "perfect"
          ? "status-perfect"
          : t.aprilFit === "adjust"
          ? "status-adjust"
          : "status-unavailable";
      const icon =
        t.aprilFit === "perfect" ? "✅ " : t.aprilFit === "adjust" ? "⚠️ " : "🚫 ";
      return `
        <div class="timing-pill">
          <div class="timing-pill-top">
            <span class="timing-tour-name">
              <i class="tour-dot" style="background:${t.color}"></i>
              ${t.shortName}
            </span>
            <span class="status-chip ${chipCls}">${icon}${t.aprilFitLabel}</span>
          </div>
          <p class="timing-pill-note">${t.aprilFitNote}</p>
        </div>
      `;
    }).join("");
  }

  /* --------------------------------------------------------------------------
     2. 總覽卡片 & 視覺化數據長條板
  -------------------------------------------------------------------------- */
  function renderTourCards() {
    const grid = document.getElementById("tourCardsGrid");
    grid.innerHTML = TOURS.map((t) => {
      const priceLabel = "2027/4月下旬牌價";
      return `
        <article class="tour-card" style="--accent:${t.color}">
          <div class="tc-header">
            <span class="tc-agency">${t.agency}</span>
            <span class="tc-days">${t.days} 天 ${t.nightsLocal} 晚</span>
          </div>
          <h3 class="tc-name">${t.name}</h3>
          <p class="tc-tagline">${t.tagline}</p>

          <div class="tc-price-box">
            <span class="tc-price-label">${priceLabel}</span>
            <div class="tc-price-row">
              <span class="tc-price-val">${fmtNT(t.lateAprilPrice)}</span>
              <span class="tc-price-day">${fmtNT(t.pricePerDay)}/天</span>
            </div>
          </div>

          <div class="tc-stats">
            <div class="tc-stat">
              <span class="tc-stat-k">五星晚數</span>
              <span class="tc-stat-v">${t.fiveStarNights} 晚五星</span>
            </div>
            <div class="tc-stat">
              <span class="tc-stat-k">連泊城市</span>
              <span class="tc-stat-v">${t.consecutiveStaysCount} 城連泊</span>
            </div>
            <div class="tc-stat">
              <span class="tc-stat-k">米其林摘星</span>
              <span class="tc-stat-v">${t.michelinStars.join("+")}★</span>
            </div>
            <div class="tc-stat">
              <span class="tc-stat-k">自理／中式</span>
              <span class="tc-stat-v">${t.selfMeals}自理 / ${t.chineseMeals}中</span>
            </div>
          </div>

          <ul class="tc-highlights">
            <li>${t.pros[0]}</li>
            <li>${t.pros[1]}</li>
            <li class="is-con">留意：${t.cons[0]}</li>
          </ul>

          <div class="tc-footer">
            <a class="tc-link" href="${t.url}" target="_blank" rel="noopener">官網行程 ↗</a>
            <button class="tc-jump-btn" data-map-tour="${t.id}">路線地圖</button>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-map-tour]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setMapPrimary(btn.dataset.mapTour);
        document.getElementById("route-map").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function renderMetricsBoard() {
    const metrics = [
      {
        title: "🏨 五星級住宿總晚數（越多越奢華）",
        max: 5,
        items: TOURS.map((t) => ({
          name: t.shortName,
          val: t.fiveStarNights,
          label: `${t.fiveStarNights} 晚`,
          color: t.color
        }))
      },
      {
        title: "💰 4月下旬牌價（越低越省預算）",
        max: 260000,
        items: TOURS.map((t) => ({
          name: t.shortName,
          val: t.lateAprilPrice,
          label: fmtNT(t.lateAprilPrice),
          color: t.color
        }))
      },
      {
        title: "🍽️ 自理＋中式餐合計（越少越無腦）",
        max: 8,
        items: TOURS.map((t) => ({
          name: t.shortName,
          val: t.selfMeals + t.chineseMeals,
          label: `${t.selfMeals}自理＋${t.chineseMeals}中式`,
          color: t.color
        }))
      },
      {
        title: "🛏️ 連泊城市數＆卡布里是否住島",
        max: 4,
        items: TOURS.map((t) => ({
          name: t.shortName,
          val: t.consecutiveStaysCount,
          label: `${t.consecutiveStaysCount}城連泊｜${t.capriOvernight ? "卡布里住島" : "不住島"}`,
          color: t.color
        }))
      }
    ];

    const grid = document.getElementById("metricsGrid");
    grid.innerHTML = metrics
      .map(
        (m) => `
      <div class="metric-card">
        <h4 class="metric-title">${m.title}</h4>
        ${m.items
          .map(
            (it) => `
          <div class="metric-row">
            <div class="metric-row-top">
              <span>${it.name}</span>
              <strong>${it.label}</strong>
            </div>
            <div class="metric-track">
              <div class="metric-fill" style="width:${Math.max(12, Math.round((it.val / m.max) * 100))}%;background:${it.color}"></div>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
     2.5 義大利經典景點插畫圖鑑 & 燈箱放大
  -------------------------------------------------------------------------- */
  let activeSpotFilter = "all";

  function openSpotModal(spot) {
    const modal = document.getElementById("spotModal");
    const body = document.getElementById("spotModalBody");
    body.innerHTML = `
      <img class="spot-modal-img" src="${spot.image}" alt="${spot.name} 插畫" />
      <div class="spot-modal-content">
        <div>
          <span class="spot-latin">${spot.italianName} · ${spot.regionLabel}${spot.unesco ? " · UNESCO 世界遺產" : ""}</span>
          <h3 class="spot-title" id="spotModalTitle" style="font-size:23px">${spot.name}</h3>
          <p class="spot-tagline" style="margin-top:4px">${spot.tagline}</p>
        </div>
        <p class="spot-summary" style="font-size:14.2px">${spot.summary}</p>
        <div class="spot-highlights">
          ${spot.highlights.map((h) => `<span class="spot-hl-pill">✦ ${h}</span>`).join("")}
        </div>
        <div class="spot-tip"><strong>🗓️ 四月下旬旅遊小提醒：</strong>${spot.aprilTip}</div>
        <div class="spot-coverage">
          ${spot.tourCoverage.map((c) => `<div class="spot-cov-row cov-${c.style}">${c.label}</div>`).join("")}
        </div>
      </div>
    `;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeSpotModal() {
    const modal = document.getElementById("spotModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function renderSpotsGuide() {
    const grid = document.getElementById("spotsGrid");
    if (!grid || !DATA.spots) return;

    const list = DATA.spots.filter((s) => {
      if (activeSpotFilter === "all") return true;
      if (activeSpotFilter === "exclusive") return s.exclusive;
      return s.region === activeSpotFilter;
    });

    grid.innerHTML = list
      .map(
        (s) => `
      <article class="spot-card ${s.exclusive ? "is-exclusive" : ""}" data-spot-id="${s.id}">
        <div class="spot-media" role="button" tabindex="0" aria-label="放大檢視 ${s.name}">
          <img src="${s.image}" alt="${s.name} 義式水彩插畫" loading="lazy" />
          <div class="spot-media-overlay"></div>
          <span class="spot-badge-tl ${s.exclusive ? "is-exclusive" : ""}">${s.regionLabel}</span>
          ${s.unesco ? '<span class="spot-badge-tr">UNESCO 世界遺產</span>' : ""}
          <span class="spot-zoom-hint">🔍 點擊放大</span>
        </div>
        <div class="spot-body">
          <div>
            <span class="spot-latin">${s.italianName}</span>
            <h3 class="spot-title">${s.name}</h3>
          </div>
          <p class="spot-tagline">${s.tagline}</p>
          <p class="spot-summary">${s.summary}</p>
          <div class="spot-highlights">
            ${s.highlights.map((h) => `<span class="spot-hl-pill">${h}</span>`).join("")}
          </div>
          <div class="spot-tip"><strong>🗓️ 4月下旬提醒：</strong>${s.aprilTip}</div>
          <div class="spot-coverage">
            ${s.tourCoverage.map((c) => `<div class="spot-cov-row cov-${c.style}">${c.label}</div>`).join("")}
          </div>
        </div>
      </article>
    `
      )
      .join("");
  }

  function initSpotsGuide() {
    const tabs = document.getElementById("spotsFilterTabs");
    const grid = document.getElementById("spotsGrid");
    if (!tabs || !grid) return;

    tabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-pill");
      if (!btn) return;
      tabs.querySelectorAll(".tab-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeSpotFilter = btn.dataset.spotFilter;
      renderSpotsGuide();
    });

    const handleCardOpen = (el) => {
      const card = el.closest(".spot-card");
      if (!card) return;
      const spot = DATA.spots.find((s) => s.id === card.dataset.spotId);
      if (spot) openSpotModal(spot);
    };

    grid.addEventListener("click", (e) => {
      const media = e.target.closest(".spot-media");
      if (media) handleCardOpen(media);
    });
    grid.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const media = e.target.closest(".spot-media");
        if (media) {
          e.preventDefault();
          handleCardOpen(media);
        }
      }
    });

    document.getElementById("spotModalClose").addEventListener("click", closeSpotModal);
    document.getElementById("spotModalBackdrop").addEventListener("click", closeSpotModal);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeSpotModal();
    });

    renderSpotsGuide();
  }

  /* --------------------------------------------------------------------------
     2.5 卡布里藍洞進洞條件 ＆ 三團勝率專題分析
  -------------------------------------------------------------------------- */
  function renderBlueGrotto() {
    const mount = document.getElementById("blue-grotto");
    const bg = DATA.blueGrottoAnalysis;
    if (!mount || !bg) return;

    const monthsHtml = bg.months
      .map((item, idx) => {
        const isTarget = item.tier === "target";
        return `
          <button type="button" class="bg-month-col is-${item.tier} ${isTarget ? "is-selected" : ""}" data-month-idx="${idx}" aria-label="${item.m} 約 ${item.rate}%">
            ${isTarget ? '<span class="bg-target-pin">你們</span>' : ""}
            <span class="bg-month-pct">${item.rate}%</span>
            <div class="bg-month-track">
              <div class="bg-month-bar" style="height:${item.rate}%"></div>
            </div>
            <span class="bg-month-lbl">${item.m}</span>
          </button>
        `;
      })
      .join("");

    const slotsHtml = bg.timeSlots
      .map(
        (sl) => `
        <div class="bg-slot is-${sl.tone}">
          <div class="bg-slot-head">
            <span class="bg-slot-time">${sl.window}</span>
            <span class="bg-slot-badge">${sl.badge}</span>
          </div>
          <p class="bg-slot-desc">${sl.desc}</p>
        </div>
      `
      )
      .join("");

    const factorsHtml = bg.keyFactors
      .map((f) => `<span class="bg-factor-pill">${f}</span>`)
      .join("");

    const toursHtml = bg.tourOdds
      .map((o) => {
        const t = getTour(o.tourId);
        return `
          <article class="bg-tour-card is-${o.verdictTone}" style="--accent:${t.color}">
            <div class="bg-tc-top">
              <div>
                <span class="tc-agency" style="color:${t.color}">${t.agency}</span>
                <h4>${t.shortName}</h4>
              </div>
              <span class="bg-verdict-pill is-${o.verdictTone}">${o.verdict}</span>
            </div>

            <div class="bg-tc-score">
              <span class="bg-stars" aria-label="勝率評等">${o.stars}</span>
              <span class="bg-attempts-pill">${o.attempts}</span>
            </div>

            <div class="bg-tc-facts">
              <div class="bg-fact-row">
                <span class="bg-fact-k">島上住宿</span>
                <span class="bg-fact-v">${o.stay}</span>
              </div>
              <div class="bg-fact-row">
                <span class="bg-fact-k">早場優勢</span>
                <span class="bg-fact-v">${o.morningEdge}</span>
              </div>
            </div>

            <ul class="bg-tc-windows">
              ${o.windows.map((w) => `<li>${w}</li>`).join("")}
            </ul>

            <p class="bg-tc-note">${o.note}</p>
          </article>
        `;
      })
      .join("");

    const defaultMonth = bg.months.find((m) => m.tier === "target") || bg.months[3];

    mount.innerHTML = `
      <div class="bg-header">
        <div class="bg-header-copy">
          <span class="bg-kicker">SPECIAL FOCUS · GROTTA AZZURRA</span>
          <h3 class="bg-title">卡布里藍洞進洞攻略 ＆ 三團勝率深度比較</h3>
          <p class="bg-subtitle">藍洞洞口僅高約 1 公尺，能不能進去取決於<strong>季節風浪 × 黃金時段 × 住島補考次數</strong>。4 月下旬屬春轉夏過渡期，是否安排「住島 1 晚」直接拉開勝率差距。</p>
        </div>
        <div class="bg-header-thumb">
          <img src="assets/spots/capri-bluegrotto.jpg" alt="卡布里島夢幻藍洞插畫" loading="lazy" />
          <span>Grotta Azzurra</span>
        </div>
      </div>

      <div class="bg-conditions-grid">
        <div class="bg-subcard">
          <div class="bg-subcard-head">
            <h4>🗓️ 哪個月份最容易進？（全年開放機率趨勢）</h4>
            <span class="bg-subcard-hint">點擊或滑過月份查看</span>
          </div>
          <div class="bg-months-chart" id="bgMonthsChart">${monthsHtml}</div>
          <div class="bg-month-callout" id="bgMonthCallout">
            <strong>${defaultMonth.m}（約 ${defaultMonth.rate}% 經驗趨勢）：</strong>${defaultMonth.note}
          </div>
          <p class="bg-chart-footnote">※ 比例為綜合歷年地中海海象與領隊實務經驗之相對趨勢參考，每日實際開放依卡布里當地船夫工會現場公告為準。</p>
        </div>

        <div class="bg-subcard">
          <div class="bg-subcard-head">
            <h4>🕒 一天中的黃金時段 ＆ 封洞真正關鍵</h4>
          </div>
          <div class="bg-slots-list">${slotsHtml}</div>
          <div class="bg-factors-row">${factorsHtml}</div>
        </div>
      </div>

      <div class="bg-tours-block">
        <div class="bg-tours-head">
          <h4>⚔️ 2027 年 4 月下旬：三團進藍洞勝率正面對決</h4>
          <span class="bg-tours-summary">結論：<strong>菁選幸福 ＆ 雋品艷夏並列第一</strong>（皆住島 1 晚、擁 2 次機會＋早場優勢）</span>
        </div>
        <div class="bg-tours-grid">${toursHtml}</div>
      </div>

      <div class="bg-advisor-tip">
        <span class="bg-tip-icon">💡</span>
        <div>
          <strong>下訂前必問業務這一句：</strong>${bg.advisorTip}
        </div>
      </div>
    `;

    const chart = document.getElementById("bgMonthsChart");
    const callout = document.getElementById("bgMonthCallout");
    const selectMonth = (idx) => {
      const m = bg.months[idx];
      if (!m) return;
      chart.querySelectorAll(".bg-month-col").forEach((b) => {
        b.classList.toggle("is-selected", Number(b.dataset.monthIdx) === idx);
      });
      callout.innerHTML = `<strong>${m.m}（約 ${m.rate}% 經驗趨勢）：</strong>${m.note}`;
    };

    chart.addEventListener("click", (e) => {
      const col = e.target.closest(".bg-month-col");
      if (col) selectMonth(Number(col.dataset.monthIdx));
    });
    chart.addEventListener("mouseover", (e) => {
      const col = e.target.closest(".bg-month-col");
      if (col) selectMonth(Number(col.dataset.monthIdx));
    });
  }

  /* --------------------------------------------------------------------------
     3. 核心規格全方位比較矩陣
  -------------------------------------------------------------------------- */
  const MATRIX_SECTIONS = [
    {
      cat: "price",
      title: "🗓️ 檔期與團費比較",
      rows: [
        {
          label: "2027 年 4 月下旬適配度",
          diff: true,
          render: (t) => {
            const cls =
              t.aprilFit === "perfect"
                ? "cell-yes"
                : t.aprilFit === "adjust"
                ? "cell-star"
                : "cell-warn";
            return `<span class="${cls}">${t.aprilFitLabel}</span><br/><small>${t.aprilFitNote}</small>`;
          }
        },
        {
          label: "天數 / 當地住宿晚數",
          diff: true,
          render: (t) => `<strong>${t.days} 天</strong>（機上 2 晚＋當地 ${t.nightsLocal} 晚）`
        },
        {
          label: "2027 年 4 月下旬牌價",
          diff: true,
          render: (t) =>
            `<strong>${fmtNT(t.lateAprilPrice)}</strong><br/><small>每日均價約 ${fmtNT(t.pricePerDay)}</small>`
        },
        {
          label: "春夏牌價區間（3–6月）",
          diff: false,
          render: (t) => t.priceRangeLabel
        },
        {
          label: "早鳥與蜜月優惠疊加",
          diff: true,
          render: (t) =>
            `每人最高折約 <strong>${fmtNT(t.maxDiscountPerPerson)}</strong><br/><small>${t.discountNote}</small>`
        }
      ]
    },
    {
      cat: "transport",
      title: "✈️ 航班、火車與行李動線",
      rows: [
        {
          label: "國際直飛航空與進出點",
          diff: true,
          render: (t) => `<strong>${t.airline}</strong><br/><small>${t.flightSummary}</small>`
        },
        {
          label: "義大利國內線班機",
          diff: false,
          render: (t) => `<strong>${t.domesticFlights} 段國內班機</strong><br/><small>${t.domesticFlightDesc}</small>`
        },
        {
          label: "高速火車 / 區間火車",
          diff: true,
          render: (t) => `<strong>${t.trains} 段</strong><br/><small>${t.trainDesc}</small>`
        },
        {
          label: "托運行李與搬運貼心度",
          diff: true,
          render: (t) => t.baggage
        }
      ]
    },
    {
      cat: "hotel",
      title: "🏨 住宿星等與連泊分布",
      rows: [
        {
          label: "五星飯店總晚數",
          diff: true,
          render: (t) =>
            t.fiveStarNights >= 5
              ? `<span class="cell-star">★ ${t.fiveStarNights} 晚五星</span><br/><small>${t.fiveStarDetail}</small>`
              : `<strong>${t.fiveStarNights} 晚五星</strong><br/><small>${t.fiveStarDetail}</small>`
        },
        {
          label: "連泊城市一覽",
          diff: true,
          render: (t) =>
            `<strong>${t.consecutiveStaysCount} 城連泊</strong>：<br/>` +
            t.consecutiveStays.map((s) => `• ${s}`).join("<br/>")
        },
        {
          label: "威尼斯住宿位置與停留",
          diff: true,
          render: (t) => t.veniceIslandStay
        },
        {
          label: "羅馬住宿等級與位置",
          diff: true,
          render: (t) => t.romeHotelLoc
        },
        {
          label: "卡布里島是否住島",
          diff: true,
          render: (t) =>
            t.capriOvernight
              ? `<span class="cell-yes">✓ 入住卡布里島 1 晚</span><br/><small>${t.capriNote}</small>`
              : `<span class="cell-no">✕ 不住卡布里島</span><br/><small>${t.capriNote}</small>`
        }
      ]
    },
    {
      cat: "dining",
      title: "🍷 米其林星級與餐食節奏",
      rows: [
        {
          label: "米其林星級配置",
          diff: true,
          render: (t) => `<span class="cell-star">${t.michelinSummary}</span>`
        },
        {
          label: "特色餐飲最大亮點",
          diff: true,
          render: (t) => t.specialDining
        },
        {
          label: "自理餐次數（越少越無腦）",
          diff: true,
          render: (t) =>
            t.selfMeals <= 2
              ? `<span class="cell-yes">僅 ${t.selfMeals} 餐自理</span>（共 ${t.totalMainMeals} 正餐）`
              : `<strong>${t.selfMeals} 餐自理</strong>（共 ${t.totalMainMeals} 正餐）`
        },
        {
          label: "中式七菜一湯次數",
          diff: true,
          render: (t) => `${t.chineseMeals} 餐中式`
        },
        {
          label: "酒水與飲水政策",
          diff: true,
          render: (t) => t.drinksPolicy
        }
      ]
    },
    {
      cat: "attractions",
      title: "📍 義大利 18 大必訪景點與贈品對照",
      rows: DATA.attractionRows.map((ar) => ({
        label: `${ar.name} <small style="color:#8A7C70;font-weight:400">(${ar.region})</small>`,
        diff: Boolean(ar.diffImportant),
        render: (t) => {
          const val = t.attractions[ar.key];
          if (!val) return `<span class="cell-no">✕ 未安排</span>`;
          if (
            String(val).includes("獨家") ||
            String(val).includes("保證入住") ||
            String(val).includes("贈送")
          ) {
            return `<span class="cell-star">★ ${val}</span>`;
          }
          return `<span class="cell-yes">✓</span> ${val}`;
        }
      }))
    },
    {
      cat: "inclusions",
      title: "🛡️ 費用包含、訂金與旅遊保險",
      rows: [
        {
          label: "訂金、小費與保險明細",
          diff: false,
          render: (t) => `訂金 ${t.deposit}<br/><small>${t.inclusions}</small>`
        }
      ]
    }
  ];

  let activeMatrixCat = "all";
  let onlyDiff = false;

  function renderMatrix() {
    const head = document.getElementById("compareTableHead");
    head.innerHTML =
      `<th>比較項目</th>` +
      TOURS.map(
        (t) => `
      <th style="--accent:${t.color}; border-top: 4px solid ${t.color}">
        <div class="th-tour-head">
          <span class="th-tour-badge">${t.agency}</span>
          <span class="th-tour-title">${t.shortName}</span>
          <span class="th-tour-sub">${t.days}天 · ${fmtNT(t.lateAprilPrice)}</span>
        </div>
      </th>
    `
      ).join("");

    const body = document.getElementById("compareTableBody");
    const colSpan = TOURS.length + 1;
    const htmlRows = [];

    MATRIX_SECTIONS.forEach((sec) => {
      if (activeMatrixCat !== "all" && sec.cat !== activeMatrixCat) return;
      const filteredRows = sec.rows.filter((r) => !onlyDiff || r.diff);
      if (filteredRows.length === 0) return;

      htmlRows.push(
        `<tr class="cat-divider"><td colspan="${colSpan}">${sec.title}</td></tr>`
      );
      filteredRows.forEach((r) => {
        htmlRows.push(`
          <tr class="${r.diff ? "is-diff" : ""}">
            <td>${r.label}</td>
            ${TOURS.map((t) => `<td>${r.render(t)}</td>`).join("")}
          </tr>
        `);
      });
    });

    body.innerHTML = htmlRows.join("");
  }

  function initMatrix() {
    document.getElementById("matrixTabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-pill");
      if (!btn) return;
      document.querySelectorAll("#matrixTabs .tab-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeMatrixCat = btn.dataset.cat;
      renderMatrix();
    });

    document.getElementById("onlyDiffToggle").addEventListener("change", (e) => {
      onlyDiff = e.target.checked;
      renderMatrix();
    });

    renderMatrix();
  }

  /* --------------------------------------------------------------------------
     5. 義大利互動路線地圖（自繪義式風格 SVG 地圖：編號節點＋方向箭頭＋動畫播放）
  -------------------------------------------------------------------------- */
  let mapPrimaryId = "primo14";
  let mapOverlayId = "";
  let mapActiveStep = null; // null = 全路線，0..n-1 = 鎖定／播放中的站點
  let mapHoverStep = null;
  let mapPlayTimer = null;

  function stopMapPlayback() {
    if (mapPlayTimer) {
      clearInterval(mapPlayTimer);
      mapPlayTimer = null;
    }
    const playBtn = document.getElementById("mapPlayBtn");
    if (playBtn) playBtn.textContent = "▶ 播放動線";
  }

  function setMapPrimary(id) {
    stopMapPlayback();
    mapPrimaryId = id;
    mapActiveStep = null;
    mapHoverStep = null;
    if (mapOverlayId === id) {
      mapOverlayId = "";
      document.getElementById("mapCompareSelect").value = "";
    }
    document.querySelectorAll(".map-tour-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.id === id);
    });
    renderRouteMap();
  }

  function getSegmentGeometry(fromCity, toCity, p1, p2, mode, isOverlay) {
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const dist = Math.hypot(dx, dy);
    const mx = (p1.x + p2.x) / 2;
    const my = (p1.y + p2.y) / 2;

    let curveFactor = isOverlay ? -0.15 : 0.12;
    if (mode === "domestic") {
      // 兩條國內航線皆優雅弧向亞得里亞海開闊水域，避開中義密集標記
      curveFactor = dy < 0 ? (isOverlay ? 0.42 : 0.34) : (isOverlay ? -0.44 : -0.34);
    } else if (fromCity === "alberobello" && toCity === "amalfi") {
      curveFactor = 0.28; // 繞過馬特拉上方
    } else if (fromCity === "rome" && toCity === "naples") {
      curveFactor = -0.15;
    } else if (fromCity === "capri" && toCity === "rome") {
      curveFactor = -0.18;
    } else if (fromCity === "tuscany" && toCity === "cinqueterre") {
      curveFactor = -0.2;
    } else if (fromCity === "cinqueterre" && toCity === "florence") {
      curveFactor = -0.22;
    } else if (fromCity === "florence" && toCity === "pisa") {
      curveFactor = 0.24;
    } else if (fromCity === "pisa" && toCity === "tuscany") {
      curveFactor = 0.18;
    } else if (fromCity === "milan" && toCity === "venice") {
      curveFactor = isOverlay ? 0.16 : -0.14;
    } else if (fromCity === "venice" && toCity === "milan") {
      curveFactor = isOverlay ? -0.16 : 0.14;
    } else if (fromCity === "venice" && toCity === "florence") {
      curveFactor = isOverlay ? -0.18 : 0.13;
    } else if (fromCity === "florence" && toCity === "venice") {
      curveFactor = isOverlay ? 0.18 : -0.13;
    }

    const cx = mx - dy * curveFactor;
    const cy = my + dx * curveFactor;
    // 二次貝茲曲線在 t=0.5 之中點與切線方向
    const midX = 0.25 * p1.x + 0.5 * cx + 0.25 * p2.x;
    const midY = 0.25 * p1.y + 0.5 * cy + 0.25 * p2.y;
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    const d = `M ${p1.x} ${p1.y} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${p2.x} ${p2.y}`;
    return { d, midX, midY, angle, dist };
  }

  function buildPathSegment(a, b, p1, p2, segIdx, color, isOverlay) {
    const mode = b.legMode || "bus";
    const { d, midX, midY, angle } = getSegmentGeometry(a.city, b.city, p1, p2, mode, isOverlay);

    let dash = "";
    let width = isOverlay ? 2.2 : 3.2;
    if (mode === "domestic") {
      dash = 'stroke-dasharray="5 6"';
      width = isOverlay ? 2.2 : 3;
    } else if (mode === "train") {
      dash = 'stroke-dasharray="8 4"';
    }

    if (isOverlay) {
      return `
        <g class="map-seg-overlay" opacity="0.48">
          <path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" ${dash} stroke-linecap="round"/>
          <path d="M -4.2,-3.3 L 3.4,0 L -4.2,3.3 L -2.0,0 Z"
            transform="translate(${midX.toFixed(1)} ${midY.toFixed(1)}) rotate(${angle.toFixed(1)})"
            fill="${color}" stroke="#FAF6F0" stroke-width="1.2" stroke-linejoin="round" paint-order="stroke"/>
        </g>
      `;
    }

    let markerSvg = "";
    if (mode === "domestic") {
      const flightText = b.city === "milan"
        ? `🛫 ${segIdx + 1}→${segIdx + 2} 飛米蘭`
        : `🛫 ${segIdx + 1}→${segIdx + 2} 飛南義`;
      const pillX = b.city === "milan" ? midX + 24 : midX + 46;
      const pillY = midY - 22;
      markerSvg = `
        <g transform="translate(${midX.toFixed(1)} ${midY.toFixed(1)}) rotate(${angle.toFixed(1)})">
          <circle r="11.5" fill="#FFFFFF" stroke="${color}" stroke-width="1.8"/>
          <path d="M 7,0 L 1.2,-1.5 L -1.8,-6.2 L -3.7,-6.2 L -2,-1.4 L -5.2,-1 L -6.5,-2.8 L -7.6,-2.8 L -6.7,0 L -7.6,2.8 L -6.5,2.8 L -5.2,1 L -2,1.4 L -3.7,6.2 L -1.8,6.2 L 1.2,1.5 Z" fill="${color}"/>
        </g>
        <g class="map-flight-badge">
          <rect x="${(pillX - 48).toFixed(1)}" y="${(pillY - 10).toFixed(1)}" width="96" height="20" rx="10"
            fill="#FFFFFF" stroke="${color}" stroke-width="1.4" opacity="0.96"/>
          <text x="${pillX.toFixed(1)}" y="${(pillY + 3.8).toFixed(1)}" text-anchor="middle"
            font-size="10.2" font-weight="700" fill="${color}">${flightText}</text>
        </g>
      `;
    } else {
      markerSvg = `
        <path d="M -5.8,-4.5 L 4.8,0 L -5.8,4.5 L -2.8,0 Z"
          transform="translate(${midX.toFixed(1)} ${midY.toFixed(1)}) rotate(${angle.toFixed(1)})"
          fill="${color}" stroke="#FAF6F0" stroke-width="1.8" stroke-linejoin="round" paint-order="stroke"/>
      `;
    }

    return `
      <g class="map-seg" data-seg-idx="${segIdx}">
        <path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" ${dash} stroke-linecap="round" opacity="0.92"/>
        <path class="map-seg-flow" d="${d}" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="6 18" stroke-linecap="round"/>
        ${markerSvg}
      </g>
    `;
  }

  function applyMapHighlight() {
    const primary = getTour(mapPrimaryId);
    const route = primary.route;
    const isHoverMode = mapHoverStep !== null;
    const focusIdx = isHoverMode ? mapHoverStep : mapActiveStep;

    const mapWrap = document.getElementById("svgMapWrap");
    const stepper = document.querySelector("#mapDetailPanel .route-stepper");
    const statusEl = document.getElementById("mapStepStatus");
    const resetBtn = document.getElementById("mapResetBtn");

    if (resetBtn) {
      resetBtn.hidden = mapActiveStep === null && !mapPlayTimer;
    }

    if (focusIdx === null) {
      mapWrap.querySelectorAll(".map-seg").forEach((el) => {
        el.classList.remove("is-past", "is-current-leg", "is-future");
      });
      mapWrap.querySelectorAll(".map-node-active").forEach((el) => {
        el.classList.remove("is-active", "is-future");
      });
      if (stepper) {
        stepper.querySelectorAll(".route-step").forEach((li) => {
          li.classList.remove("is-active", "is-past", "is-future");
        });
      }
      if (statusEl) {
        statusEl.textContent = `共 ${route.length} 站｜按「播放動線」或點擊任一站點追蹤順序`;
      }
      return;
    }

    // 更新路段樣式
    mapWrap.querySelectorAll(".map-seg").forEach((el) => {
      const segIdx = Number(el.dataset.segIdx);
      el.classList.remove("is-past", "is-current-leg", "is-future");
      if (isHoverMode) {
        if (segIdx === focusIdx - 1 || segIdx === focusIdx) {
          el.classList.add("is-current-leg");
        } else {
          el.classList.add("is-future");
        }
      } else {
        if (segIdx === focusIdx - 1) {
          el.classList.add("is-current-leg");
        } else if (segIdx < focusIdx - 1) {
          el.classList.add("is-past");
        } else {
          el.classList.add("is-future");
        }
      }
    });

    // 更新節點樣式
    mapWrap.querySelectorAll(".map-node-active").forEach((el) => {
      const steps = (el.dataset.steps || "").split(",").filter(Boolean).map(Number);
      el.classList.remove("is-active", "is-future");
      if (steps.includes(focusIdx)) {
        el.classList.add("is-active");
      } else if (isHoverMode) {
        const connected = steps.includes(focusIdx - 1) || steps.includes(focusIdx + 1);
        if (!connected) el.classList.add("is-future");
      } else {
        const visited = steps.some((s) => s <= focusIdx);
        if (!visited) el.classList.add("is-future");
      }
    });

    // 更新右側清單並平滑捲動（僅捲動清單容器本身，不影響整頁位置）
    if (stepper) {
      let activeLi = null;
      stepper.querySelectorAll(".route-step").forEach((li) => {
        const idx = Number(li.dataset.stepIdx);
        li.classList.remove("is-active", "is-past", "is-future");
        if (idx === focusIdx) {
          li.classList.add("is-active");
          activeLi = li;
        } else if (!isHoverMode) {
          li.classList.add(idx < focusIdx ? "is-past" : "is-future");
        }
      });
      if (activeLi && !isHoverMode) {
        const liTop = activeLi.offsetTop;
        const liBottom = liTop + activeLi.offsetHeight;
        if (liTop < stepper.scrollTop || liBottom > stepper.scrollTop + stepper.clientHeight) {
          stepper.scrollTo({
            top: Math.max(0, liTop - stepper.clientHeight / 2 + activeLi.offsetHeight / 2),
            behavior: "smooth"
          });
        }
      }
    }

    if (statusEl) {
      const step = route[focusIdx];
      const modeTxt =
        step.legMode === "domestic"
          ? "（🛫 國內班機抵達）"
          : step.legMode === "train"
          ? "（🚄 高鐵／火車抵達）"
          : focusIdx === 0
          ? "（✈ 國際航班起點）"
          : focusIdx === route.length - 1
          ? "（✈ 返程終點）"
          : "";
      const stayTxt = step.nights > 0 ? `・${step.stars === 5 ? "★5星 " : ""}住 ${step.nights} 晚` : "";
      statusEl.textContent = `第 ${focusIdx + 1}/${route.length} 站：${step.label}${modeTxt}${stayTxt}`;
    }
  }

  function renderRouteMap() {
    const primary = getTour(mapPrimaryId);
    const overlay = mapOverlayId ? getTour(mapOverlayId) : null;
    const coords = DATA.mapCoords;

    // 同步地圖面板主題色與宏觀動線條
    const canvasPanel = document.querySelector(".map-canvas-panel");
    if (canvasPanel) canvasPanel.style.setProperty("--accent", primary.color);
    const lgNum = document.querySelector(".map-legend .lg-num");
    if (lgNum) lgNum.style.background = primary.color;
    const flowBanner = document.getElementById("mapFlowBanner");
    if (flowBanner) {
      flowBanner.innerHTML = `<span class="map-flow-label">路線順向</span>${primary.routeFlowSummary}`;
    }

    const renderTourPaths = (tour, isOverlay) => {
      const segs = [];
      for (let i = 0; i < tour.route.length - 1; i++) {
        const a = tour.route[i];
        const b = tour.route[i + 1];
        const p1 = coords[a.city];
        const p2 = coords[b.city];
        if (!p1 || !p2 || a.city === b.city) continue;
        segs.push(buildPathSegment(a, b, p1, p2, i, tour.color, isOverlay));
      }
      return segs.join("");
    };

    const cityNights = {};
    const cityStars = {};
    const cityStepIndices = {};
    primary.route.forEach((step, idx) => {
      cityNights[step.city] = (cityNights[step.city] || 0) + (step.nights || 0);
      if (step.stars === 5) cityStars[step.city] = 5;
      if (!cityStepIndices[step.city]) cityStepIndices[step.city] = [];
      cityStepIndices[step.city].push(idx);
    });

    const overlayCities = new Set(overlay ? overlay.route.map((s) => s.city) : []);
    const primaryCities = new Set(primary.route.map((s) => s.city));

    // 精算標籤擺位，確保編號節點＋進出標示零重疊、零裁切
    const labelPlacement = {
      milan:       { dx: -16, dy: 4,   anchor: "end" },
      venice:      { dx: 17,  dy: 4,   anchor: "start" },
      cinqueterre: { dx: -15, dy: 4,   anchor: "end" },
      pisa:        { dx: -15, dy: 4,   anchor: "end" },
      florence:    { dx: 17,  dy: 3,   anchor: "start" },
      tuscany:     { dx: 17,  dy: 4,   anchor: "start" },
      civita:      { dx: 16,  dy: 4,   anchor: "start" },
      rome:        { dx: -18, dy: 4,   anchor: "end" },
      naples:      { dx: -16, dy: 8,   anchor: "end" },
      capri:       { dx: -15, dy: 5,   anchor: "end" },
      amalfi:      { dx: -2,  dy: 24,  anchor: "middle" },
      matera:      { dx: 12,  dy: 24,  anchor: "start" },
      alberobello: { dx: -6,  dy: -16, anchor: "middle" }
    };

    const nodesSvg = Object.entries(coords)
      .map(([key, c]) => {
        const inPrimary = primaryCities.has(key);
        const inOverlay = overlayCities.has(key);
        const lp = labelPlacement[key] || { dx: 14, dy: 4, anchor: "start" };

        if (!inPrimary && !inOverlay) {
          return `
            <g class="map-node-dim" data-city="${key}">
              <circle cx="${c.x}" cy="${c.y}" r="3.5" fill="#C9BEB1" opacity="0.55"/>
              <text x="${c.x + lp.dx}" y="${c.y + lp.dy}" text-anchor="${lp.anchor}" font-size="10.2" fill="#A6998C" font-weight="400">${c.name}</text>
            </g>
          `;
        }

        if (!inPrimary && inOverlay) {
          return `
            <g class="map-node-overlay" data-city="${key}">
              <circle cx="${c.x}" cy="${c.y}" r="5.5" fill="${overlay.color}" stroke="#FFFFFF" stroke-width="1.6" opacity="0.82"/>
              <text x="${c.x + lp.dx}" y="${c.y + lp.dy}" text-anchor="${lp.anchor}" font-size="11" fill="${overlay.color}" font-weight="600" paint-order="stroke" stroke="#FAF6F0" stroke-width="3">${c.name}</text>
            </g>
          `;
        }

        const steps = cityStepIndices[key] || [];
        const isHub = steps.length >= 2;
        const nights = cityNights[key] || 0;
        const is5 = cityStars[key] === 5;
        const fill = primary.color;
        const hubExtra = isHub ? (lp.anchor === "end" ? -10 : lp.anchor === "start" ? 10 : 0) : 0;
        const lx = c.x + lp.dx + hubExtra;
        const ly = c.y + lp.dy;

        if (isHub) {
          const hubTxt = `${steps[0] + 1}·${steps[steps.length - 1] + 1}`;
          return `
            <g class="map-node-active is-hub" data-city="${key}" data-steps="${steps.join(",")}">
              <rect class="map-node-pulse" x="${c.x - 23}" y="${c.y - 14}" width="46" height="28" rx="14" fill="none" stroke="${fill}" stroke-width="2.6"/>
              ${is5 ? `<rect x="${c.x - 24}" y="${c.y - 15}" width="48" height="30" rx="15" fill="none" stroke="#D4A13B" stroke-width="2.4"/>` : ""}
              <rect x="${c.x - 20}" y="${c.y - 11}" width="40" height="22" rx="11" fill="${fill}" stroke="#FFFFFF" stroke-width="2"/>
              <text x="${c.x}" y="${c.y + 3.6}" text-anchor="middle" font-size="10.2" fill="#FFFFFF" font-weight="800">${hubTxt}</text>
              <text x="${lx}" y="${ly}" text-anchor="${lp.anchor}" font-size="12" fill="#231C17" font-weight="800" paint-order="stroke" stroke="#FAF6F0" stroke-width="3.4">${c.name}</text>
              <text x="${lx}" y="${ly + 16}" text-anchor="${lp.anchor}" font-size="10" fill="${fill}" font-weight="700" paint-order="stroke" stroke="#FAF6F0" stroke-width="2.8">✈ 進出點</text>
            </g>
          `;
        }

        const r = nights >= 2 ? 11 : nights === 1 ? 9.8 : 8.8;
        const numTxt = `${steps[0] + 1}`;
        return `
          <g class="map-node-active" data-city="${key}" data-steps="${steps.join(",")}">
            <circle class="map-node-pulse" cx="${c.x}" cy="${c.y}" r="${r + 2}" fill="none" stroke="${fill}" stroke-width="2.5"/>
            ${is5 ? `<circle cx="${c.x}" cy="${c.y}" r="${r + 4.2}" fill="none" stroke="#D4A13B" stroke-width="2.4"/>` : nights >= 2 ? `<circle cx="${c.x}" cy="${c.y}" r="${r + 3.2}" fill="none" stroke="${fill}" stroke-opacity="0.34" stroke-width="2"/>` : ""}
            <circle cx="${c.x}" cy="${c.y}" r="${r}" fill="${fill}" stroke="#FFFFFF" stroke-width="2"/>
            <text x="${c.x}" y="${c.y + 3.6}" text-anchor="middle" font-size="10" fill="#FFFFFF" font-weight="800">${numTxt}</text>
            <text x="${lx}" y="${ly}" text-anchor="${lp.anchor}" font-size="11.6" fill="#231C17" font-weight="700" paint-order="stroke" stroke="#FAF6F0" stroke-width="3.2">${c.name}</text>
          </g>
        `;
      })
      .join("");

    const svgHtml = `
      <svg viewBox="0 0 600 620" role="img" aria-label="義大利蜜月路線互動地圖">
        <defs>
          <linearGradient id="landGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#F8F0E3"/>
            <stop offset="100%" stop-color="#EFE2CE"/>
          </linearGradient>
        </defs>

        <!-- 海域與地理裝飾 -->
        <text x="128" y="504" font-family="Cormorant Garamond, serif" font-style="italic" font-size="15" fill="#7D9EB0" letter-spacing="2">MARE TIRRENO</text>
        <text x="454" y="246" font-family="Cormorant Garamond, serif" font-style="italic" font-size="13.5" fill="#7D9EB0" letter-spacing="2" transform="rotate(38 454 246)">MARE ADRIATICO</text>
        <text x="206" y="54" font-family="Cormorant Garamond, serif" font-style="italic" font-size="14" fill="#8C8073" letter-spacing="3">ALPI · NORD ITALIA</text>

        <!-- 義大利本島輪廓 -->
        <path d="M 92,158 L 112,118 L 165,98 L 222,74 L 278,62 L 336,78 L 352,114 L 320,148 L 298,176 L 308,218 L 348,266 L 392,324 L 444,370 L 502,402 L 534,442 L 520,466 L 484,448 L 466,474 L 456,516 L 434,562 L 404,578 L 394,548 L 414,504 L 412,474 L 372,448 L 330,422 L 284,386 L 236,342 L 202,286 L 176,226 L 142,208 L 106,214 Z"
          fill="url(#landGrad)" stroke="#CBB79E" stroke-width="2" stroke-linejoin="round"/>

        <!-- 西西里島與薩丁尼亞島（背景輪廓） -->
        <path d="M 294,574 L 386,562 L 374,606 L 322,598 Z" fill="#F2E7D6" stroke="#D3C2AC" stroke-width="1.5"/>
        <path d="M 118,376 L 154,366 L 160,454 L 122,462 Z" fill="#F2E7D6" stroke="#D3C2AC" stroke-width="1.5"/>

        <!-- 路線層 -->
        ${overlay ? renderTourPaths(overlay, true) : ""}
        ${renderTourPaths(primary, false)}

        <!-- 城市節點層 -->
        ${nodesSvg}
      </svg>
    `;

    const mapWrap = document.getElementById("svgMapWrap");
    mapWrap.innerHTML = svgHtml;

    const tooltip = document.getElementById("mapTooltip");
    mapWrap.querySelectorAll("[data-city]").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        const key = el.dataset.city;
        const c = coords[key];
        const steps = cityStepIndices[key] || [];
        const nights = cityNights[key] || 0;
        const starTxt = cityStars[key] === 5 ? " · ★★★★★ 五星住宿" : "";
        const orderTxt =
          steps.length >= 2
            ? `第 ${steps[0] + 1} 站（起點）＆ 第 ${steps[steps.length - 1] + 1} 站（終點）`
            : steps.length === 1
            ? `第 ${steps[0] + 1} 站`
            : "";
        const stayTxt =
          nights > 0
            ? `${orderTxt}｜入住 ${nights} 晚${starTxt}`
            : steps.length > 0
            ? `${orderTxt}｜路線造訪／轉乘`
            : `【${primary.shortName}】未安排此站`;
        tooltip.innerHTML = `<strong>${c.name}</strong>（${c.sub}）— ${stayTxt}`;
        tooltip.hidden = false;

        if (steps.length > 0 && !mapPlayTimer) {
          mapHoverStep = steps[0];
          applyMapHighlight();
        }
      });

      el.addEventListener("mouseleave", () => {
        tooltip.hidden = true;
        if (mapHoverStep !== null) {
          mapHoverStep = null;
          applyMapHighlight();
        }
      });

      el.addEventListener("click", () => {
        const key = el.dataset.city;
        const steps = cityStepIndices[key] || [];
        if (steps.length === 0) return;
        stopMapPlayback();
        mapHoverStep = null;
        if (steps.length >= 2) {
          // 進出樞紐：依序切換 起點 → 終點 → 恢復全覽
          if (mapActiveStep === steps[0]) mapActiveStep = steps[steps.length - 1];
          else if (mapActiveStep === steps[steps.length - 1]) mapActiveStep = null;
          else mapActiveStep = steps[0];
        } else {
          mapActiveStep = mapActiveStep === steps[0] ? null : steps[0];
        }
        applyMapHighlight();
      });
    });

    const detail = document.getElementById("mapDetailPanel");
    detail.innerHTML = `
      <div>
        <span class="tc-agency" style="color:${primary.color}">${primary.agency} · 路線動線解析</span>
        <h3 class="panel-title" style="margin-top:4px;margin-bottom:8px">${primary.name}</h3>
        <div class="route-summary-chips">
          <span class="route-chip">✈️ ${primary.airline}</span>
          <span class="route-chip">🛫 國內機 ${primary.domesticFlights} 段</span>
          <span class="route-chip">🚄 火車 ${primary.trains} 段</span>
          <span class="route-chip">🏨 五星 ${primary.fiveStarNights} 晚</span>
        </div>
      </div>
      ${
        overlay
          ? `<div style="background:${overlay.colorSoft};border:1px solid ${overlay.colorBorder};border-radius:10px;padding:9px 12px;font-size:12.5px;color:var(--ink-body)">
              <strong>疊加對照中：</strong><span style="color:${overlay.color};font-weight:700">${overlay.shortName}</span>（半透明細線＋小箭頭）— ${overlay.airline}｜五星 ${overlay.fiveStarNights} 晚
            </div>`
          : ""
      }
      <ol class="route-stepper" style="--accent:${primary.color}">
        ${primary.route
          .map((s, idx) => {
            const modeTag =
              s.legMode === "domestic"
                ? "🛫 搭國內班機 → "
                : s.legMode === "train"
                ? "🚄 搭高鐵／火車 → "
                : "";
            const hubTag =
              idx === 0
                ? '<span class="route-hub-tag">起點</span>'
                : idx === primary.route.length - 1
                ? '<span class="route-hub-tag">終點</span>'
                : "";
            const stayBadge =
              s.nights > 0
                ? `<span class="route-stay-pill ${s.stars === 5 ? "is-5star" : ""}">${s.stars === 5 ? "★5星 " : ""}住 ${s.nights} 晚</span>`
                : `<span class="route-stay-pill">造訪／轉乘</span>`;
            return `
            <li class="route-step" data-step-idx="${idx}" data-city="${s.city}">
              <div class="route-step-left">
                <span class="route-idx">${idx + 1}</span>
                <span>${modeTag}<strong>${s.label}</strong>${hubTag}</span>
              </div>
              ${stayBadge}
            </li>
          `;
          })
          .join("")}
      </ol>
    `;

    // 右側清單與左側 SVG 地圖雙向聯動
    detail.querySelectorAll(".route-step").forEach((li) => {
      li.addEventListener("mouseenter", () => {
        if (mapPlayTimer) return;
        mapHoverStep = Number(li.dataset.stepIdx);
        applyMapHighlight();
      });
      li.addEventListener("mouseleave", () => {
        if (mapHoverStep !== null) {
          mapHoverStep = null;
          applyMapHighlight();
        }
      });
      li.addEventListener("click", () => {
        const idx = Number(li.dataset.stepIdx);
        stopMapPlayback();
        mapHoverStep = null;
        mapActiveStep = mapActiveStep === idx ? null : idx;
        applyMapHighlight();
      });
    });

    applyMapHighlight();
  }

  function initRouteMap() {
    const sel = document.getElementById("mapPrimarySelector");
    sel.innerHTML = TOURS.map(
      (t) => `
      <button class="map-tour-btn ${t.id === mapPrimaryId ? "active" : ""}" data-id="${t.id}" style="--accent:${t.color}">
        <i class="tour-dot" style="background:${t.color}"></i>
        ${t.shortName}
      </button>
    `
    ).join("");

    sel.addEventListener("click", (e) => {
      const btn = e.target.closest(".map-tour-btn");
      if (!btn) return;
      setMapPrimary(btn.dataset.id);
    });

    const overlaySel = document.getElementById("mapCompareSelect");
    TOURS.forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t.id;
      opt.textContent = t.shortName;
      overlaySel.appendChild(opt);
    });
    overlaySel.addEventListener("change", (e) => {
      stopMapPlayback();
      mapOverlayId = e.target.value === mapPrimaryId ? "" : e.target.value;
      if (e.target.value === mapPrimaryId) e.target.value = "";
      renderRouteMap();
    });

    // 播放與逐步控制列
    const playBtn = document.getElementById("mapPlayBtn");
    const prevBtn = document.getElementById("mapPrevBtn");
    const nextBtn = document.getElementById("mapNextBtn");
    const resetBtn = document.getElementById("mapResetBtn");

    playBtn.addEventListener("click", () => {
      const route = getTour(mapPrimaryId).route;
      if (mapPlayTimer) {
        stopMapPlayback();
        return;
      }
      mapHoverStep = null;
      if (mapActiveStep === null || mapActiveStep >= route.length - 1) {
        mapActiveStep = 0;
      } else {
        mapActiveStep += 1;
      }
      playBtn.textContent = "⏸ 暫停播放";
      applyMapHighlight();

      mapPlayTimer = setInterval(() => {
        const len = getTour(mapPrimaryId).route.length;
        if (mapActiveStep === null || mapActiveStep >= len - 1) {
          stopMapPlayback();
          applyMapHighlight();
          return;
        }
        mapActiveStep += 1;
        applyMapHighlight();
      }, 1150);
    });

    prevBtn.addEventListener("click", () => {
      const len = getTour(mapPrimaryId).route.length;
      stopMapPlayback();
      mapHoverStep = null;
      mapActiveStep = mapActiveStep === null ? len - 1 : Math.max(0, mapActiveStep - 1);
      applyMapHighlight();
    });

    nextBtn.addEventListener("click", () => {
      const len = getTour(mapPrimaryId).route.length;
      stopMapPlayback();
      mapHoverStep = null;
      mapActiveStep = mapActiveStep === null ? 0 : Math.min(len - 1, mapActiveStep + 1);
      applyMapHighlight();
    });

    resetBtn.addEventListener("click", () => {
      stopMapPlayback();
      mapHoverStep = null;
      mapActiveStep = null;
      applyMapHighlight();
    });

    renderRouteMap();
  }

  /* --------------------------------------------------------------------------
     6. 逐日行程並排對照器
  -------------------------------------------------------------------------- */
  let selectedDailyIds = TOURS.map((t) => t.id);
  let activeDailyRegion = "all";

  function dayMatchesRegion(d, region) {
    if (!d) return false;
    if (region === "all") return true;
    if (region === "michelin") {
      const txt = `${d.meals.l} ${d.meals.d} ${(d.tags || []).join(" ")}`;
      return txt.includes("米其林") || txt.includes("紅蝦");
    }
    if (region === "south") {
      return d.region === "south";
    }
    if (region === "rome") {
      return d.region === "rome" || d.route.includes("羅馬");
    }
    if (region === "florence") {
      return (
        d.region === "florence" ||
        d.region === "tuscany" ||
        d.route.includes("五漁村")
      );
    }
    if (region === "venice") {
      return d.region === "venice" || d.route.includes("威尼斯");
    }
    if (region === "milan") {
      return d.region === "milan" || d.route.includes("米蘭");
    }
    return true;
  }

  function styleMealText(str) {
    if (!str) return "—";
    if (str.includes("米其林") || str.includes("紅蝦")) {
      return `<span class="meal-star">★ ${str}</span>`;
    }
    if (str.includes("自理")) {
      return `<span class="meal-self">${str}</span>`;
    }
    return str;
  }

  function renderDailyCompare() {
    const activeTours = TOURS.filter((t) => selectedDailyIds.includes(t.id));
    const maxDay = Math.max(...activeTours.map((t) => t.days), 14);
    const wrap = document.getElementById("dailyGridWrap");

    if (activeTours.length === 0) {
      wrap.innerHTML = `<div class="panel" style="text-align:center">請至少勾選 1 個行程以檢視逐日對照。</div>`;
      return;
    }

    const rowsHtml = [];
    for (let dayNum = 1; dayNum <= maxDay; dayNum++) {
      const dayItems = activeTours.map((t) => ({
        tour: t,
        d: t.daily.find((x) => x.day === dayNum) || null
      }));

      if (activeDailyRegion !== "all") {
        const anyMatch = dayItems.some((it) => dayMatchesRegion(it.d, activeDailyRegion));
        if (!anyMatch) continue;
      }

      const cells = dayItems
        .map(({ tour, d }) => {
          if (!d) {
            return `<div class="day-cell is-empty">（${tour.shortName} 為 ${tour.days} 天行程，已於前一日返抵台灣）</div>`;
          }
          const matched =
            activeDailyRegion !== "all" && dayMatchesRegion(d, activeDailyRegion);
          const tagsHtml = (d.tags || [])
            .map((tg) => {
              let cls = "dc-tag";
              if (tg.includes("米其林") || tg.includes("五星") || tg.includes("紅蝦")) cls += " tag-gold";
              else if (tg.includes("卡布里") || tg.includes("藍洞") || tg.includes("阿瑪菲")) cls += " tag-wine";
              else if (tg.includes("獨家") || tg.includes("五漁村") || tg.includes("莊園")) cls += " tag-green";
              return `<span class="${cls}">${tg}</span>`;
            })
            .join("");

          return `
            <div class="day-cell ${matched ? "is-highlight" : ""}" style="--accent:${tour.color}">
              <div class="dc-tour-tag">
                <span>● ${tour.shortName}</span>
                ${matched ? '<span style="color:#B68A40">✦ 符合</span>' : ""}
              </div>
              <div class="dc-route">${d.route}</div>
              <div class="dc-tags">${tagsHtml}</div>
              <ul class="dc-highlights">
                ${d.highlights.map((h) => `<li>${h}</li>`).join("")}
              </ul>
              <div class="dc-meals">
                <div class="dc-meal-line"><span class="dc-meal-k">午：</span><span>${styleMealText(d.meals.l)}</span></div>
                <div class="dc-meal-line"><span class="dc-meal-k">晚：</span><span>${styleMealText(d.meals.d)}</span></div>
              </div>
              <div class="dc-hotel"><strong>宿：</strong>${d.hotel}</div>
            </div>
          `;
        })
        .join("");

      rowsHtml.push(`
        <div class="day-row">
          <div class="day-row-head">
            <span class="day-badge">DAY ${String(dayNum).padStart(2, "0")}</span>
            <span class="muted-note">第 ${dayNum} 天並排比較（共 ${activeTours.length} 團）</span>
          </div>
          <div class="day-cols" style="--cols:${activeTours.length}">
            ${cells}
          </div>
        </div>
      `);
    }

    wrap.innerHTML =
      rowsHtml.length > 0
        ? rowsHtml.join("")
        : `<div class="panel" style="text-align:center">目前勾選的行程在此主題分類下無對應天數。</div>`;
  }

  function initDailyCompare() {
    const checks = document.getElementById("dailyTourChecks");
    checks.innerHTML = TOURS.map(
      (t) => `
      <label class="tour-check-pill" style="--accent:${t.color}">
        <input type="checkbox" value="${t.id}" checked />
        <span>${t.shortName}</span>
      </label>
    `
    ).join("");

    const syncCheckboxes = () => {
      checks.querySelectorAll("input").forEach((inp) => {
        inp.checked = selectedDailyIds.includes(inp.value);
      });
    };

    checks.addEventListener("change", () => {
      selectedDailyIds = Array.from(checks.querySelectorAll("input:checked")).map((i) => i.value);
      document.querySelectorAll(".quick-pair-btns .mini-btn").forEach((b) => b.classList.remove("active"));
      renderDailyCompare();
    });

    document.querySelectorAll(".quick-pair-btns .mini-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".quick-pair-btns .mini-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const pair = btn.dataset.pair;
        selectedDailyIds = pair === "all" ? TOURS.map((t) => t.id) : pair.split(",");
        syncCheckboxes();
        renderDailyCompare();
      });
    });

    document.getElementById("regionFilterBar").addEventListener("click", (e) => {
      const btn = e.target.closest(".region-pill");
      if (!btn) return;
      document.querySelectorAll(".region-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeDailyRegion = btn.dataset.region;
      renderDailyCompare();
    });

    renderDailyCompare();
  }

  /* --------------------------------------------------------------------------
     7. 2027 年 3–6 月出發梯次與牌價一覽
  -------------------------------------------------------------------------- */
  let depMonthFilter = "lateApril";
  let depTourFilter = "all";

  function renderDepartures() {
    const allDeps = [];
    TOURS.forEach((t) => {
      t.departures.forEach((d) => {
        allDeps.push({ ...d, tour: t });
      });
    });

    allDeps.sort((a, b) => a.date.localeCompare(b.date) || a.price - b.price);

    const filtered = allDeps.filter((item) => {
      if (depTourFilter !== "all" && item.tour.id !== depTourFilter) return false;
      if (depMonthFilter === "all") return true;
      if (depMonthFilter === "lateApril") {
        return item.date >= "2027-04-15" && item.date <= "2027-04-30";
      }
      return item.month === depMonthFilter;
    });

    const tbody = document.getElementById("depTableBody");
    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:24px;color:var(--ink-muted)">此篩選區間無對應出團梯次。</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered
      .map((it) => {
        const stCls =
          it.status === "已成團"
            ? "st-confirmed"
            : it.status === "即將成團"
            ? "st-forming"
            : it.status === "熱銷中"
            ? "st-hot"
            : "st-open";
        const isTarget = it.lateApril;
        return `
        <tr class="${isTarget ? "is-late-april" : ""}">
          <td>
            <span class="dep-date-val">${it.date}</span> <small>(${it.weekday})</small>
            ${isTarget ? '<br/><span class="status-chip status-perfect" style="font-size:10.5px">4月下旬焦點</span>' : ""}
          </td>
          <td>
            <a class="dep-agency-pill" style="--accent:${it.tour.color}" href="${it.tour.url}" target="_blank" rel="noopener">
              <i class="tour-dot" style="background:${it.tour.color}"></i>
              ${it.tour.shortName} ↗
            </a>
          </td>
          <td>${it.tour.days}天 · ${it.tour.airline.includes("華航") ? "華航直飛羅馬" : "長榮直飛米蘭"}</td>
          <td class="dep-price">${fmtNT(it.price)}</td>
          <td><span class="st-pill ${stCls}">${it.status}</span></td>
          <td><small>${it.note || "標準行程配置"}</small></td>
        </tr>
      `;
      })
      .join("");
  }

  function initDepartures() {
    document.getElementById("depMonthTabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-pill");
      if (!btn) return;
      document.querySelectorAll("#depMonthTabs .tab-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      depMonthFilter = btn.dataset.month;
      renderDepartures();
    });

    const tf = document.getElementById("depTourFilter");
    tf.innerHTML =
      `<button class="mini-btn active" data-t="all">全部 3 團</button>` +
      TOURS.map((t) => `<button class="mini-btn" data-t="${t.id}">${t.shortName}</button>`).join("");

    tf.addEventListener("click", (e) => {
      const btn = e.target.closest(".mini-btn");
      if (!btn) return;
      tf.querySelectorAll(".mini-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      depTourFilter = btn.dataset.t;
      renderDepartures();
    });

    renderDepartures();
  }

  /* --------------------------------------------------------------------------
     8. 社群平台真實評價整理
  -------------------------------------------------------------------------- */
  let reviewAgency = "all";
  let reviewSentiment = "all";

  function renderReviews() {
    const grid = document.getElementById("reviewsGrid");
    const list = DATA.reviews.filter((r) => reviewAgency === "all" || r.agencyId === reviewAgency);
    grid.classList.toggle("single-col", list.length === 1);

    grid.innerHTML = list
      .map((r) => {
        const prosHtml =
          reviewSentiment !== "cons"
            ? `
          <div>
            <h4 class="rc-block-title pros">👍 社群網友大推亮點</h4>
            ${r.pros
              .map(
                (p) => `
              <div class="rc-item is-pro">
                <div class="rc-item-title">${p.title}</div>
                <div class="rc-platforms">${p.platforms.map((pl) => `<span class="plat-tag">${pl}</span>`).join("")}</div>
                <p class="rc-item-detail">${p.detail}</p>
              </div>
            `
              )
              .join("")}
          </div>
        `
            : "";

        const consHtml =
          reviewSentiment !== "pros"
            ? `
          <div>
            <h4 class="rc-block-title cons">⚠️ 網友反推與踩雷提醒</h4>
            ${r.cons
              .map(
                (c) => `
              <div class="rc-item is-con">
                <div class="rc-item-title">${c.title}</div>
                <div class="rc-platforms">${c.platforms.map((pl) => `<span class="plat-tag">${pl}</span>`).join("")}</div>
                <p class="rc-item-detail">${c.detail}</p>
              </div>
            `
              )
              .join("")}
          </div>
        `
            : "";

        return `
        <article class="review-card" style="--accent:${r.color}">
          <div class="rc-head">
            <span class="tc-agency">${r.agencyEn}</span>
            <h3>${r.agencyName}</h3>
            <p class="rc-pos">${r.positioning}</p>
            <p class="rc-summary">${r.summary}</p>
          </div>
          ${prosHtml}
          ${consHtml}
        </article>
      `;
      })
      .join("");
  }

  function initReviews() {
    document.getElementById("reviewAgencyTabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-pill");
      if (!btn) return;
      document.querySelectorAll("#reviewAgencyTabs .tab-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      reviewAgency = btn.dataset.agency;
      renderReviews();
    });

    document.getElementById("reviewSentimentTabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".mini-btn");
      if (!btn) return;
      document.querySelectorAll("#reviewSentimentTabs .mini-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      reviewSentiment = btn.dataset.sent;
      renderReviews();
    });

    renderReviews();
  }

  /* --------------------------------------------------------------------------
     9. 問業務必問 6 題互動清單（支援 localStorage 記憶）
  -------------------------------------------------------------------------- */
  const STORAGE_KEY = "italy_honeymoon_2027_checklist_v2";

  function initChecklist() {
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch (_) {
      saved = {};
    }

    const container = document.getElementById("checklistItems");
    const prog = document.getElementById("checklistProgress");

    const updateProgress = () => {
      const doneCount = DATA.advisorQuestions.filter((q) => saved[q.num]).length;
      prog.textContent = `${doneCount} / ${DATA.advisorQuestions.length} 已確認`;
    };

    container.innerHTML = DATA.advisorQuestions
      .map((item) => {
        const isDone = Boolean(saved[item.num]);
        return `
        <label class="chk-card ${isDone ? "is-done" : ""}" data-num="${item.num}">
          <input type="checkbox" ${isDone ? "checked" : ""} />
          <div>
            <div class="chk-q"><span class="chk-num">Q${item.num}</span>${item.q}</div>
            <p class="chk-why">${item.why}</p>
          </div>
        </label>
      `;
      })
      .join("");

    container.addEventListener("change", (e) => {
      const card = e.target.closest(".chk-card");
      if (!card) return;
      const num = card.dataset.num;
      saved[num] = e.target.checked;
      card.classList.toggle("is-done", e.target.checked);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
      } catch (_) {}
      updateProgress();
    });

    updateProgress();
  }

  /* --------------------------------------------------------------------------
     初始化全部模組
  -------------------------------------------------------------------------- */
  renderTimingAlert();
  renderTourCards();
  renderMetricsBoard();
  initSpotsGuide();
  renderBlueGrotto();
  initMatrix();
  initRouteMap();
  initDailyCompare();
  initDepartures();
  initReviews();
  initChecklist();
})();
