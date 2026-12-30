const ADMIN_EMAIL = "ryan@playte.com";
const SUPABASE_URL = "https://nzvmiwfdpjpkamyisvoc.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_84BLwfndOfmoVsgpy7Pr-Q_b5iBRqXS";
const LOCAL_KEY = "selection-box-local-v2";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const i18n = {
  ko: {
    appTitle: "select container planner",
    gamesTitle: "게임 목록",
    boxLabel: "박스",
    categoryLabel: "카테고리",
    playersLabel: "인원수",
    difficultyLabel: "난이도",
    selectedTitle: "select container",
    usedLabel: "사용",
    remainingLabel: "남음",
    fillLabel: "채움률",
    recommendTitle: "추천 게임",
    promoTitle: "홍보 버튼 관리",
    adminLoginTitle: "관리자 로그인",
    adminPanelTitle: "관리자 패널",
    manageBoxTitle: "박스 관리",
    manageGameTitle: "게임 관리",
    all: "전체",
    allPlayers: "전체 인원",
    allDifficulty: "전체 난이도",
    add: "담기",
    full: "초과됨",
    overflowMsg: "남은 공간이 부족해서 담을 수 없습니다.",
    noFitRecommend: "남은 공간에 들어가는 추천 게임이 없습니다.",
    noRecommend: "추천 게임이 없습니다.",
    diff_beginner: "초보자",
    diff_intermediate: "중급자",
    diff_advanced: "고급자",
    resetFilters: "필터 초기화",
    exportImage: "이미지 생성",
    resetSelection: "박스 초기화",
    dragHintDesktop: "데스크탑에서는 게임 카드를 드래그해서 박스에 담을 수 있어요.",
    dragHintTouch: "게임 카드의 '담기' 버튼으로 박스에 추가할 수 있어요.",
    cancel: "취소",
    login: "로그인",
    sort_abc: "ABC순",
    sort_thickness: "두께순",
  },
  en: {
    appTitle: "select container planner",
    gamesTitle: "Games",
    boxLabel: "Box",
    categoryLabel: "Category",
    playersLabel: "Players",
    difficultyLabel: "Difficulty",
    selectedTitle: "select container",
    usedLabel: "Used",
    remainingLabel: "Remaining",
    fillLabel: "Fill",
    recommendTitle: "Recommended Games",
    promoTitle: "Promo Button Admin",
    adminLoginTitle: "Admin Login",
    adminPanelTitle: "Admin Panel",
    manageBoxTitle: "Manage Boxes",
    manageGameTitle: "Manage Games",
    all: "All",
    allPlayers: "All players",
    allDifficulty: "All difficulties",
    add: "Add",
    full: "Overflow",
    overflowMsg: "Not enough remaining space to add this game.",
    noFitRecommend: "No recommended games fit in the remaining space.",
    noRecommend: "No recommended games.",
    diff_beginner: "Gateway",
    diff_intermediate: "Mid-weight",
    diff_advanced: "Heavy",
    resetFilters: "Reset filters",
    exportImage: "Export Image",
    resetSelection: "Clear Box",
    dragHintDesktop: "On desktop, drag game cards into the box.",
    dragHintTouch: "Use the Add button on each game card to place it in the box.",
    cancel: "Cancel",
    login: "Login",
    sort_abc: "A–Z",
    sort_thickness: "Thickness",
  },
  ja: {
    appTitle: "select container planner",
    gamesTitle: "ゲーム一覧",
    boxLabel: "ボックス",
    categoryLabel: "カテゴリ",
    playersLabel: "人数",
    difficultyLabel: "難易度",
    selectedTitle: "select container",
    usedLabel: "使用",
    remainingLabel: "残り",
    fillLabel: "充填率",
    recommendTitle: "おすすめゲーム",
    promoTitle: "プロモボタン管理",
    adminLoginTitle: "管理者ログイン",
    adminPanelTitle: "管理者パネル",
    manageBoxTitle: "ボックス管理",
    manageGameTitle: "ゲーム管理",
    all: "すべて",
    allPlayers: "すべての人数",
    allDifficulty: "すべての難易度",
    add: "追加",
    full: "超過",
    overflowMsg: "残り容量が足りないため追加できません。",
    noFitRecommend: "残り容量に収まるおすすめゲームがありません。",
    noRecommend: "おすすめゲームがありません。",
    diff_beginner: "入門",
    diff_intermediate: "中量級",
    diff_advanced: "重量級",
    resetFilters: "絞り込み解除",
    exportImage: "画像を書き出し",
    resetSelection: "ボックス初期化",
    dragHintDesktop: "デスクトップではゲームカードをドラッグしてボックスに入れられます。",
    dragHintTouch: "各ゲームカードの追加ボタンでボックスに入れられます。",
    cancel: "キャンセル",
    login: "ログイン",
    sort_abc: "あいうえお順",
    sort_thickness: "厚み順",
  },
};

const CONTAINER_REFERENCE_LENGTH_CM = 29;
const CONTAINER_HEIGHT_CM = 14;

const builtInContainers = [
  {
    id: "b1",
    name: { ko: "blue container", en: "blue container", ja: "blue container" },
    lengthCm: CONTAINER_REFERENCE_LENGTH_CM,
    imageUrl: "",
    databaseId: null,
    isActive: true,
  },
  {
    id: "b2",
    name: { ko: "red container", en: "red container", ja: "red container" },
    lengthCm: 19.4,
    imageUrl: "",
    databaseId: null,
    isActive: true,
  },
];

const defaultState = {
  lang: "ko",
  dark: false,
  selectedBoxId: "b1",
  selectedCategory: "all",
  selectedPlayers: "all",
  selectedDifficulty: "all",
  sortBy: "abc",
  boxes: builtInContainers.map((box) => ({ ...box })),
  categories: [
    { id: "c1", name: { ko: "트릭테이킹", en: "Trick-taking", ja: "トリックテイキング" } },
    { id: "c2", name: { ko: "클라이밍", en: "Ladder Climbing", ja: "クライミング" } },
    { id: "c3", name: { ko: "푸시 유어 럭", en: "Push Your Luck", ja: "プッシュユアラック" } },
    { id: "c4", name: { ko: "주사위 굴림", en: "Dice Rolling", ja: "ダイスロール" } },
    { id: "c5", name: { ko: "추리", en: "Deduction", ja: "推理" } },
    { id: "c6", name: { ko: "경매/입찰", en: "Auction / Bidding", ja: "オークション／入札" } },
    { id: "c7", name: { ko: "영향력 다수결", en: "Area Majority / Influence", ja: "エリアマジョリティ／影響力" } },
    { id: "c8", name: { ko: "셋 컬렉션", en: "Set Collection", ja: "セットコレクション" } },
    { id: "c9", name: { ko: "패턴 인식/매칭", en: "Pattern Recognition / Matching", ja: "パターン認識／マッチング" } },
    { id: "c10", name: { ko: "타일 배치/그리드 이동", en: "Tile Placement / Grid Movement", ja: "タイル配置／グリッド移動" } },
    { id: "c11", name: { ko: "기타", en: "Other / Misc", ja: "その他" } },
  ],
  games: [
    {
      id: "g1",
      name: { ko: "은하 전략", en: "Galaxy Tactics", ja: "銀河タクティクス" },
      lengthCm: 4.2,
      categoryId: "c1",
      playersMin: 2,
      playersMax: 4,
      difficulty: 4,
      imageUrl: "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=300&q=60",
      boxImageUrl: "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=300&q=60",
    },
    {
      id: "g2",
      name: { ko: "파티 큐브", en: "Party Cube", ja: "パーティーキューブ" },
      lengthCm: 2.8,
      categoryId: "c2",
      playersMin: 3,
      playersMax: 8,
      difficulty: 2,
      imageUrl: "https://images.unsplash.com/photo-1603732551681-8f8f8e3b6f7f?auto=format&fit=crop&w=300&q=60",
      boxImageUrl: "https://images.unsplash.com/photo-1603732551681-8f8f8e3b6f7f?auto=format&fit=crop&w=300&q=60",
    },
    {
      id: "g3",
      name: { ko: "패밀리 트립", en: "Family Trip", ja: "ファミリートリップ" },
      lengthCm: 3.6,
      categoryId: "c3",
      playersMin: 2,
      playersMax: 5,
      difficulty: 3,
      imageUrl: "https://images.unsplash.com/photo-1529480780361-c8cb81eb5735?auto=format&fit=crop&w=300&q=60",
      boxImageUrl: "https://images.unsplash.com/photo-1529480780361-c8cb81eb5735?auto=format&fit=crop&w=300&q=60",
    },
  ],
  compat: [
    { from: "g1", to: "g3", score: 1.5 },
    { from: "g2", to: "g3", score: 1.2 },
    { from: "g3", to: "g1", score: 1.1 },
  ],
  promoLinks: [
    { name: "", url: "" },
    { name: "", url: "" },
    { name: "", url: "" },
  ],
  selectedGameIds: [],
};

let state = loadState();
let editingBoxId = null;
let editingGameId = null;
let draggingGameId = null;

const el = (id) => document.getElementById(id);

function loadState() {
  try {
    const local = JSON.parse(localStorage.getItem(LOCAL_KEY) || "{}");
    const loaded = { ...defaultState, ...local };
    // Preserve preferences from the original version and the language of a partially packed box.
    loaded.manualLanguage = ["ko","en","ja"].includes(local.lang) && local.manualLanguage !== false;
    loaded.games = (loaded.games || []).map((g) => ({
      ...g,
      playersMin: Number(g.playersMin ?? 1),
      playersMax: Number(g.playersMax ?? Math.max(2, g.playersMin ?? 2)),
      difficulty: Number(g.difficulty ?? 3),
      boxImageUrl: g.boxImageUrl || g.imageUrl,
    }));
    loaded.boxes = (loaded.boxes || []).map((b) => ({ ...b, imageUrl: b.imageUrl || "" }));
    loaded.selectedPlayers = loaded.selectedPlayers || "all";
    loaded.selectedDifficulty = loaded.selectedDifficulty || "all";
    loaded.sortBy = loaded.sortBy || "abc";
    loaded.promoLinks = (loaded.promoLinks || defaultState.promoLinks).slice(0, 3);
    return loaded;
  } catch {
    return structuredClone(defaultState);
  }
}

function persist() {
  localStorage.setItem(
    LOCAL_KEY,
    JSON.stringify({
      lang: state.lang,
      manualLanguage: !!state.manualLanguage,
      dark: state.dark,
      selectedBoxId: state.selectedBoxId,
      selectedCategory: state.selectedCategory,
      selectedPlayers: state.selectedPlayers,
      selectedDifficulty: state.selectedDifficulty,
      sortBy: state.sortBy,
      selectedGameIds: state.selectedGameIds,
    })
  );
}

async function fetchPromoLinks() {
  const { data, error } = await supabaseClient
    .from("promo_links")
    .select("*")
    .eq("is_active", true)
    .order("position", { ascending: true })
    .limit(3);

  if (error) {
    console.warn("Promo links fetch failed:", error.message);
    return;
  }

  const links = (data || []).map((row) => ({
    id: row.id,
    name: row.name || "",
    url: row.url || "",
    position: Number(row.position ?? 1),
  }));

  while (links.length < 3) links.push({ name: "", url: "" });

  state.promoLinks = links.slice(0, 3);
  persist();
}

async function savePromoLinksShared(links) {
  const { error: deactivateError } = await supabaseClient
    .from("promo_links")
    .update({ is_active: false })
    .eq("is_active", true);
  if (deactivateError) throw deactivateError;

  const payload = links
    .map((item, index) => ({
      name: String(item.name || "").trim(),
      url: String(item.url || "").trim(),
      position: index + 1,
      is_active: Boolean(String(item.url || "").trim()),
    }))
    .filter((row) => row.url);

  if (!payload.length) return;

  const { error: insertError } = await supabaseClient.from("promo_links").insert(payload);
  if (insertError) throw insertError;
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (!file) return resolve("");
    const reader = new FileReader();
    reader.onload = async () => {
      const raw = String(reader.result || "");
      if (!file.type?.startsWith("image/")) return resolve(raw);

      try {
        const img = new Image();
        img.onload = () => {
          const maxSide = 1200;
          const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx?.drawImage(img, 0, 0, w, h);
          const compressed = canvas.toDataURL("image/webp", 0.8);
          resolve(compressed || raw);
        };
        img.onerror = () => resolve(raw);
        img.src = raw;
      } catch {
        resolve(raw);
      }
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function text(key) {
  return i18n[state.lang]?.[key] ?? i18n.ko[key] ?? key;
}

function nameOf(item) {
  return item?.name?.[state.lang] || item?.name?.ko || "-";
}

function difficultyTier(value) {
  const n = Number(value || 0);
  if (n <= 1) return "beginner";
  if (n === 2) return "intermediate";
  return "advanced";
}

function difficultyLabel(value) {
  return text(`diff_${difficultyTier(value)}`);
}

function raiseIfError(error, fallback) {
  if (!error) return;
  const msg = error.message ? `${fallback}\n${error.message}` : fallback;
  alert(msg);
  throw error;
}

function isUuid(value) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(String(value || ""));
}

function builtInContainerIdFor(box) {
  if (box.id === "b1" || box.id === "b2") return box.id;
  const names = Object.values(box.name || {})
    .map((value) => String(value || "").trim().toLowerCase())
    .filter(Boolean);
  if (names.includes("blue container")) return "b1";
  if (names.includes("red container")) return "b2";
  return null;
}

async function fetchSharedData() {
  const [catRes, boxRes, gameRes] = await Promise.all([
    supabaseClient.from("categories").select("*").eq("is_active", true).order("sort_order", { ascending: true }),
    supabaseClient.from("boxes").select("*").order("created_at", { ascending: true }),
    supabaseClient.from("games").select("*").order("created_at", { ascending: true }),
  ]);
  raiseIfError(catRes.error, "카테고리 로딩 실패");
  raiseIfError(boxRes.error, "박스 로딩 실패");
  raiseIfError(gameRes.error, "게임 로딩 실패");

  const { data: categories } = catRes;
  const { data: boxes } = boxRes;
  const { data: games } = gameRes;

  if (categories?.length) {
    const mapped = categories.map((c) => ({
      id: c.id,
      name: { ko: c.name_ko, en: c.name_en, ja: c.name_ja },
    }));
    const deduped = [];
    const seen = new Set();
    for (const c of mapped) {
      const key = `${(c.name?.en || "").trim().toLowerCase()}|${(c.name?.ko || "").trim()}|${(c.name?.ja || "").trim()}`;
      if (seen.has(key)) continue;
      seen.add(key);
      deduped.push(c);
    }
    const hasMisc = deduped.some((c) => {
      const ko = c.name?.ko || "";
      const en = c.name?.en || "";
      const ja = c.name?.ja || "";
      return ko.includes("기타") || /other|misc/i.test(en) || ja.includes("その他");
    });
    if (!hasMisc) {
      deduped.push({ id: "c11-misc", name: { ko: "기타", en: "Other / Misc", ja: "その他" } });
    }
    state.categories = deduped;
  }

  const sharedBoxes = (boxes || []).map((b) => ({
      id: b.id,
      databaseId: b.id,
      name: { ko: b.name_ko, en: b.name_en, ja: b.name_ja },
      lengthCm: Number(b.length_cm),
      imageUrl: b.image_url || "",
      isActive: b.is_active !== false,
    }));
  const sharedBuiltIns = new Map();
  const customBoxes = [];
  for (const box of sharedBoxes) {
    const builtInId = builtInContainerIdFor(box);
    if (builtInId) {
      if (!sharedBuiltIns.has(builtInId)) sharedBuiltIns.set(builtInId, box);
    } else {
      customBoxes.push(box);
    }
  }
  state.boxes = builtInContainers
    .map((box) => ({
      ...box,
      databaseId: sharedBuiltIns.get(box.id)?.databaseId || null,
      imageUrl: sharedBuiltIns.get(box.id)?.imageUrl || box.imageUrl,
      isActive: sharedBuiltIns.has(box.id) ? sharedBuiltIns.get(box.id).isActive : true,
    }))
    .concat(customBoxes);

  if (games?.length) {
    state.games = games.map((g) => ({
      id: g.id,
      name: { ko: g.name_ko, en: g.name_en, ja: g.name_ja },
      lengthCm: Number(g.length_cm),
      categoryId: g.category_id,
      playersMin: Number(g.players_min),
      playersMax: Number(g.players_max),
      difficulty: Number(g.difficulty),
      imageUrl: g.image_url,
      boxImageUrl: g.box_image_url || g.image_url,
      isActive: g.is_active !== false,
      visibleKo: g.visible_ko !== false,
      visibleEn: g.visible_en !== false,
      visibleJa: g.visible_ja !== false,
      visibleBlue: g.visible_blue !== false,
      visibleRed: g.visible_red !== false,
    }));
  }

  if (!activeBoxes().find((b) => b.id === state.selectedBoxId)) {
    state.selectedBoxId = activeBoxes()[0]?.id || "";
  }
  state.selectedGameIds = state.selectedGameIds.filter((id) => {
    const game = state.games.find((g) => g.id === id);
    return game && isGameVisible(game);
  });

  await fetchPromoLinks();
  persist();
}

function selectedBox() {
  return activeBoxes().find((b) => b.id === state.selectedBoxId) || activeBoxes()[0] || null;
}

function activeBoxes() {
  return state.boxes.filter((box) => box.isActive !== false);
}

function isGameVisibleInLanguage(game, lang = state.lang) {
  if (!game || game.isActive === false) return false;
  const visibilityField = { ko: "visibleKo", en: "visibleEn", ja: "visibleJa" }[lang] || "visibleKo";
  return game[visibilityField] !== false;
}

function isGameVisibleInContainer(game, boxId = state.selectedBoxId) {
  if (!game || game.isActive === false) return false;
  const visibilityField = { b1: "visibleBlue", b2: "visibleRed" }[boxId];
  return visibilityField ? game[visibilityField] !== false : true;
}

function isGameVisible(game, lang = state.lang, boxId = state.selectedBoxId) {
  return isGameVisibleInLanguage(game, lang) && isGameVisibleInContainer(game, boxId);
}

function selectedGames() {
  return state.selectedGameIds
    .map((id) => state.games.find((g) => g.id === id))
    .filter((game) => isGameVisible(game));
}

function calcUsed() {
  return selectedGames().reduce((sum, g) => sum + Number(g.lengthCm), 0);
}

function remainingSpace() {
  const box = selectedBox();
  if (!box) return 0;
  return box.lengthCm - calcUsed();
}

function canFitGame(game) {
  return Number(game.lengthCm) <= remainingSpace() + 0.0001;
}

function renderStaticText() {
  [
    "appTitle", "gamesTitle", "boxLabel", "categoryLabel", "selectedTitle",
    "playersLabel", "difficultyLabel", "usedLabel", "remainingLabel", "fillLabel",
    "recommendTitle", "adminLoginTitle", "adminPanelTitle", "manageBoxTitle",
    "manageGameTitle", "promoTitle",
  ].forEach((k) => (el(k).textContent = text(k)));

  el("cancelBtn").textContent = text("cancel");
  el("loginBtn").textContent = text("login");
  el("resetFiltersBtn").textContent = text("resetFilters");
  el("exportImageBtn").textContent = text("exportImage");
  el("resetSelectionBtn").textContent = text("resetSelection");

  const desktopDragEnabled = window.matchMedia("(pointer: fine) and (min-width: 1025px)").matches;
  const dragHintEl = el("dragHint");
  if (dragHintEl) dragHintEl.textContent = text(desktopDragEnabled ? "dragHintDesktop" : "dragHintTouch");

  const diffOpts = el("gameDifficulty")?.options;
  if (diffOpts?.length >= 3) {
    diffOpts[0].textContent = text("diff_beginner");
    diffOpts[1].textContent = text("diff_intermediate");
    diffOpts[2].textContent = text("diff_advanced");
  }

  const sortSel = el("sortSelect");
  if (sortSel?.options?.length >= 2) {
    sortSel.options[0].textContent = text("sort_abc");
    sortSel.options[1].textContent = text("sort_thickness");
  }
}
function normalizeUrl(raw) {
  const value = String(raw || "").trim();
  if (!value) return "";
  if (/^https?:\/\//i.test(value)) return value;
  return `https://${value}`;
}

function displayPromoName(name, url, index) {
  const n = String(name || "").trim();
  if (n) return n;
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    return host || `Link ${index + 1}`;
  } catch {
    return `Link ${index + 1}`;
  }
}

function renderPromoLinks() {
  const links = Array.from({ length: 3 }, (_, index) => {
    const item = state.promoLinks?.[index] || {};
    const url = normalizeUrl(item?.url);
    return {
      name: displayPromoName(item?.name, url, index),
      url,
      enabled: Boolean(url),
    };
  });

  el("promoLinks").innerHTML = links
    .map((item) =>
      item.enabled
        ? `<a class="promo-link-btn" href="${item.url}" target="_blank" rel="noopener noreferrer">${item.name}</a>`
        : `<a class="promo-link-btn" href="#" aria-disabled="true" style="opacity:.5;pointer-events:none;">${item.name}</a>`
    )
    .join("");

  const raw = state.promoLinks || [];
  if (el("promoName1")) el("promoName1").value = raw[0]?.name || "";
  if (el("promoUrl1")) el("promoUrl1").value = raw[0]?.url || "";
  if (el("promoName2")) el("promoName2").value = raw[1]?.name || "";
  if (el("promoUrl2")) el("promoUrl2").value = raw[1]?.url || "";
  if (el("promoName3")) el("promoName3").value = raw[2]?.name || "";
  if (el("promoUrl3")) el("promoUrl3").value = raw[2]?.url || "";
}

function renderSelectors() {
  const boxSel = el("boxSelect");
  const visibleBoxes = activeBoxes();
  const box = selectedBox();
  boxSel.innerHTML = visibleBoxes.length
    ? visibleBoxes.map((b) => `<option value="${b.id}">${nameOf(b)} (${b.lengthCm}cm)</option>`).join("")
    : `<option value="">표시할 컨테이너 없음</option>`;
  boxSel.disabled = !box;
  boxSel.value = box?.id || "";

  const catSel = el("categorySelect");
  catSel.innerHTML = [`<option value="all">${text("all")}</option>`]
    .concat(state.categories.map((c) => `<option value="${c.id}">${nameOf(c)}</option>`))
    .join("");
  catSel.value = state.selectedCategory;

  const playersSel = el("playersSelect");
  playersSel.innerHTML = [`<option value="all">${text("allPlayers")}</option>`]
    .concat([
      `<option value="1">1</option>`,
      `<option value="2">2</option>`,
      `<option value="3">3</option>`,
      `<option value="4">4</option>`,
      `<option value="5">5</option>`,
      `<option value="6plus">6+</option>`,
    ])
    .join("");
  playersSel.value = state.selectedPlayers;

  const diffSel = el("difficultySelect");
  diffSel.innerHTML = [`<option value="all">${text("allDifficulty")}</option>`]
    .concat([
      `<option value="beginner">${text("diff_beginner")}</option>`,
      `<option value="intermediate">${text("diff_intermediate")}</option>`,
      `<option value="advanced">${text("diff_advanced")}</option>`,
    ])
    .join("");
  diffSel.value = state.selectedDifficulty;

  el("gameCategory").innerHTML = state.categories.map((c) => `<option value="${c.id}">${nameOf(c)}</option>`).join("");
}

function labelAddButtons(list) {
  list.querySelectorAll(".add-btn").forEach(button => {
    const game = state.games.find(g => String(g.id) === button.dataset.id);
    if (game) button.setAttribute("aria-label", text("add") + " · " + nameOf(game));
  });
}

function renderGames() {
  const q = el("searchInput").value?.trim().toLowerCase() || "";

  const list = state.games
    .filter((g) => isGameVisible(g))
    .filter((g) => {
      const categoryOk = state.selectedCategory === "all" || g.categoryId === state.selectedCategory;
      const playersOk =
        state.selectedPlayers === "all" ||
        (state.selectedPlayers === "6plus"
          ? Number(g.playersMax) >= 6
          : Number(g.playersMin) <= Number(state.selectedPlayers) && Number(state.selectedPlayers) <= Number(g.playersMax));
      const difficultyOk = state.selectedDifficulty === "all" || state.selectedDifficulty === difficultyTier(g.difficulty);
      const nameOk = Object.values(g.name).some((n) => n.toLowerCase().includes(q));
      const fitOk = canFitGame(g);
      return categoryOk && playersOk && difficultyOk && nameOk && fitOk;
    });

  list.sort((a, b) => {
    if ((state.sortBy || "abc") === "thickness") {
      const diff = Number(a.lengthCm) - Number(b.lengthCm);
      if (diff !== 0) return diff;
      return nameOf(a).localeCompare(nameOf(b), undefined, { sensitivity: "base" });
    }
    return nameOf(a).localeCompare(nameOf(b), undefined, { sensitivity: "base" });
  });

  el("gamesList").innerHTML = list
    .map(
      (g) => `<article class="card" data-game-id="${g.id}" draggable="true">
        <img src="${g.imageUrl}" alt="${nameOf(g)}" loading="lazy" decoding="async" />
        <div class="meta">
          <div>${nameOf(g)}</div>
          <small>${g.lengthCm}cm · ${nameOf(state.categories.find((c) => c.id === g.categoryId))} · ${g.playersMin}~${g.playersMax}p · ${difficultyLabel(g.difficulty)}</small>
        </div>
        <button class="btn add-btn" data-id="${g.id}">${text("add")}</button>
      </article>`
    )
    .join("");
  labelAddButtons(el("gamesList"));
}

function renderBox() {
  const box = selectedBox();
  const boxVisual = el("boxVisual");
  if (!box) {
    boxVisual.style.display = "none";
    el("usedValue").textContent = "0.0cm / 0cm";
    el("remainingValue").textContent = "0.0cm";
    el("fillValue").textContent = "0%";
    el("progressBar").style.width = "0%";
    el("selectedList").innerHTML = "";
    return;
  }
  boxVisual.style.display = "";
  const used = calcUsed();
  const remain = box.lengthCm - used;
  const fill = Math.max(0, Math.min(100, (used / box.lengthCm) * 100));
  const displayWidthPercent = Math.max(
    1,
    Math.min(100, (box.lengthCm / CONTAINER_REFERENCE_LENGTH_CM) * 100)
  );
  boxVisual.style.width = `${displayWidthPercent}%`;
  boxVisual.style.aspectRatio = `${box.lengthCm} / ${CONTAINER_HEIGHT_CM}`;
  boxVisual.style.marginLeft = "auto";
  boxVisual.style.marginRight = "auto";
  const isRedContainer = box.id === "b2";
  boxVisual.classList.toggle("red-container", isRedContainer);
  boxVisual.style.borderColor = isRedContainer ? "rgba(127, 29, 29, 0.68)" : "";
  boxVisual.style.background = isRedContainer
    ? "linear-gradient(145deg, rgba(239, 68, 68, 0.38), rgba(153, 27, 27, 0.52))"
    : "";

  const boxPlaceholder = el("boxPlaceholder");
  boxPlaceholder.style.boxSizing = "border-box";
  boxPlaceholder.style.padding = "12px";
  boxPlaceholder.style.textAlign = "center";
  boxPlaceholder.style.background = isRedContainer
    ? "linear-gradient(135deg, #df6868, #b93245)"
    : "";

  const hasImage = Boolean(box.imageUrl);
  const hasSelectedGames = selectedGames().length > 0;
  el("boxImage").style.display = hasImage ? "block" : "none";
  boxPlaceholder.style.display = hasImage || hasSelectedGames ? "none" : "flex";
  if (hasImage) el("boxImage").src = box.imageUrl;
  el("usedValue").textContent = `${used.toFixed(1)}cm / ${box.lengthCm}cm`;
  el("remainingValue").textContent = `${remain.toFixed(1)}cm`;
  el("fillValue").textContent = `${fill.toFixed(0)}%`;
  el("progressBar").style.width = `${fill}%`;
  el("progressBar").style.background = remain < 0 ? "#ef4444" : "linear-gradient(90deg,#5a67d8,#6aa6ff)";

  el("selectedList").innerHTML = selectedGames()
    .map((g, i) => `<span class="chip">${nameOf(g)} (${g.lengthCm}cm) <button data-remove-idx="${i}">×</button></span>`)
    .join("");

  const filledHtml = selectedGames()
    .map((g) => {
      const widthPct = (Number(g.lengthCm) / box.lengthCm) * 100;
      return `<figure class="plug-item" title="${nameOf(g)} (${g.lengthCm}cm)" style="width:${widthPct}%; flex:0 0 ${widthPct}%; background-image:url('${g.boxImageUrl || g.imageUrl}')"></figure>`;
    })
    .join("");
  const emptyPct = Math.max(0, (remain / box.lengthCm) * 100);
  const emptyBackground = isRedContainer ? "background:rgba(185, 50, 69, 0.58);" : "";
  const emptyHtml = emptyPct > 0.01 ? `<div class="empty-slot" style="width:${emptyPct}%; flex:0 0 ${emptyPct}%; ${emptyBackground}"></div>` : "";
  el("dropZone").innerHTML = `${filledHtml}${emptyHtml}`;
}

function recommendGames() {
  const box = selectedBox();
  const picked = selectedGames();
  const pickedIds = new Set(picked.map((g) => g.id));
  const remain = box.lengthCm - calcUsed();
  const pickedCats = new Set(picked.map((g) => g.categoryId).filter(Boolean));
  const pickedDifficultyTiers = new Set(picked.map((g) => difficultyTier(g.difficulty)));
  const pickedPlayerCenters = picked.map((g) => Math.round((Number(g.playersMin) + Number(g.playersMax)) / 2));

  // ✅ 모바일(<=768px): 3개 / 그 외: 5개
  const recommendLimit = window.matchMedia("(max-width: 768px)").matches ? 3 : 5;

  return state.games
    .filter((g) => isGameVisible(g))
    .filter((g) => !pickedIds.has(g.id))
    .filter((g) => remain >= Number(g.lengthCm))
    .map((g) => {
      const remainAfter = remain - Number(g.lengthCm);
      const fitGap = Math.max(0, remainAfter);

      const hasPicked = picked.length > 0;
      const difficultyScore = !hasPicked ? 0 : pickedDifficultyTiers.has(difficultyTier(g.difficulty)) ? 50 : 25;
      const mechanismScore = !hasPicked ? 0 : pickedCats.has(g.categoryId) ? 50 : 0;

      const candidateCenter = Math.round((Number(g.playersMin) + Number(g.playersMax)) / 2);
      const playerDiff = !hasPicked ? Infinity : Math.min(...pickedPlayerCenters.map((v) => Math.abs(v - candidateCenter)));
      const playerScore = !hasPicked ? 0 : playerDiff === 0 ? 50 : playerDiff === 1 ? 25 : 0;

      const totalScore = difficultyScore + mechanismScore + playerScore;
      return { game: g, totalScore, fitGap, difficultyScore, mechanismScore, playerScore };
    })
    .sort((a, b) => b.totalScore - a.totalScore || a.fitGap - b.fitGap)
    .slice(0, recommendLimit);
}

function renderRecommend() {
  const box = selectedBox();
  if (!box || selectedGames().length === 0) {
    el("recommendList").innerHTML = `<p class="recommend-empty">${text("noRecommend")}</p>`;
    return;
  }
  const items = recommendGames();
  if (!items.length) {
    el("recommendList").innerHTML = `<p class="recommend-empty">${text("noRecommend")}</p>`;
    return;
  }
  el("recommendList").innerHTML = items
    .map(({ game }) => `<article class="card" data-game-id="${game.id}" draggable="true">
      <img src="${game.imageUrl}" alt="${nameOf(game)}" loading="lazy" decoding="async" />
      <div class="meta"><div>${nameOf(game)}</div></div>
      <button class="btn add-btn" data-id="${game.id}">${text("add")}</button>
    </article>`)
    .join("");
}

function renderAdminLists() {
  el("boxAdminList").innerHTML = state.boxes.map((b) => `
    <article class="card admin-box-card ${b.isActive === false ? "is-inactive" : ""}">
      <div>${nameOf(b)} (${b.lengthCm}cm)</div>
      <label class="visibility-option box-visibility-option"><input type="checkbox" data-box-visibility data-id="${b.id}" ${b.isActive !== false ? "checked" : ""} /> 표시</label>
      <button class="btn ghost" data-edit-box="${b.id}">수정</button>
      <button class="btn ghost" data-del-box="${b.id}">삭제</button>
    </article>
  `).join("");

  el("gameAdminList").innerHTML = state.games.map((g) => `
    <article class="card admin-game-card ${g.isActive === false ? "is-inactive" : ""}">
      <div class="admin-game-main">
        <div class="admin-game-title">${nameOf(g)} (${g.lengthCm}cm · ${g.playersMin}~${g.playersMax}p · ${difficultyLabel(g.difficulty)})</div>
        <div class="game-visibility-controls" aria-label="게임 공개 설정">
          <label class="visibility-option inactive-option"><input type="checkbox" data-game-visibility="inactive" data-id="${g.id}" ${g.isActive === false ? "checked" : ""} /> 비활성</label>
          <label class="visibility-option"><input type="checkbox" data-game-visibility="ko" data-id="${g.id}" ${g.visibleKo !== false ? "checked" : ""} /> 한글</label>
          <label class="visibility-option"><input type="checkbox" data-game-visibility="en" data-id="${g.id}" ${g.visibleEn !== false ? "checked" : ""} /> 미국</label>
          <label class="visibility-option"><input type="checkbox" data-game-visibility="ja" data-id="${g.id}" ${g.visibleJa !== false ? "checked" : ""} /> 일본</label>
          <span class="visibility-divider" aria-hidden="true"></span>
          <label class="visibility-option blue-option"><input type="checkbox" data-game-visibility="blue" data-id="${g.id}" ${g.visibleBlue !== false ? "checked" : ""} /> Blue</label>
          <label class="visibility-option red-option"><input type="checkbox" data-game-visibility="red" data-id="${g.id}" ${g.visibleRed !== false ? "checked" : ""} /> Red</label>
        </div>
      </div>
      <button class="btn ghost" data-edit-game="${g.id}">수정</button>
      <button class="btn ghost" data-del-game="${g.id}">삭제</button>
    </article>
  `).join("");
}

function animateToBox(imgSrc, fromEl) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const fly = document.createElement("img");
  fly.src = imgSrc;
  fly.className = "fly";
  document.body.appendChild(fly);

  const from = fromEl.getBoundingClientRect();
  const to = el("dropZone").getBoundingClientRect();
  const boxVisual = el("boxVisual");

  fly.style.left = `${from.left}px`;
  fly.style.top = `${from.top}px`;
  fly.style.width = `${from.width || 52}px`;
  fly.style.height = `${from.height || 52}px`;
  fly.style.opacity = "0.95";
  fly.style.filter = "saturate(1.05)";
  requestAnimationFrame(() => {
    const dx = to.left - from.left + 8;
    const dy = to.top - from.top + 8;
    fly.style.transform = `translate(${dx}px, ${dy}px) scale(0.9)`;
    fly.style.opacity = "0.12";
    fly.style.filter = "saturate(0.9) blur(0.3px)";
  });
  setTimeout(() => boxVisual.classList.add("box-hit"), 235);
  setTimeout(() => boxVisual.classList.remove("box-hit"), 470);
  setTimeout(() => fly.remove(), 360);
}

function addGame(id, sourceEl) {
  const game = state.games.find((g) => g.id === id);
  if (!game) return;
  if (!canFitGame(game)) {
    alert(text("overflowMsg"));
    return;
  }
  state.selectedGameIds.push(id);
  if (sourceEl) animateToBox(game.imageUrl, sourceEl);
  persist();
  render();
}

function render() {
  document.documentElement.lang = state.lang;
  const theme = el("themeToggle");
  theme.setAttribute("aria-pressed", String(!!state.dark));
  theme.setAttribute("aria-label", {ko:"다크 모드", en:"Dark mode", ja:"ダークモード"}[state.lang]);
  theme.textContent = state.dark ? "☀" : "☾";
  document.documentElement.classList.toggle("dark", state.dark);
  el("languageSelect").value = state.lang;
  if (el("sortSelect")) el("sortSelect").value = state.sortBy || "abc";
  renderStaticText();
  renderSelectors();
  renderGames();
  renderBox();
  renderRecommend();
  renderPromoLinks();
  renderAdminLists();
  const removeLabel = {ko:"빼기",en:"Remove",ja:"取り出す"}[state.lang];
  labelAddButtons(el("recommendList"));
  document.querySelectorAll("[data-remove-idx]").forEach(button => {
    const game = selectedGames()[Number(button.dataset.removeIdx)];
    if (game) button.setAttribute("aria-label", removeLabel + " · " + nameOf(game));
  });
}

function bind() {
  let searchTimer = null;
  const desktopDragEnabled = window.matchMedia("(pointer: fine) and (min-width: 1025px)").matches;
  const resetGamePaging = () => {};

  el("languageSelect").addEventListener("change", (e) => {
    const nextLang = e.target.value;
    state.selectedGameIds = state.selectedGameIds.filter((id) => {
      const game = state.games.find((g) => g.id === id);
      return game && isGameVisible(game, nextLang, state.selectedBoxId);
    });
    state.lang = nextLang;
    state.manualLanguage = true;
    persist();
    render();
  });

  el("themeToggle").addEventListener("click", () => {
    state.dark = !state.dark;
    persist();
    render();
  });

  el("sortSelect")?.addEventListener("change", (e) => {
    state.sortBy = e.target.value || "abc";
    persist();
    renderGames();
  });

  el("boxSelect").addEventListener("change", (e) => {
    state.selectedBoxId = e.target.value;
    state.selectedGameIds = [];
    persist();
    render();
  });

  el("categorySelect").addEventListener("change", (e) => {
    state.selectedCategory = e.target.value;
    resetGamePaging();
    persist();
    renderGames();
  });

  el("playersSelect").addEventListener("change", (e) => {
    state.selectedPlayers = e.target.value;
    resetGamePaging();
    persist();
    renderGames();
  });

  el("difficultySelect").addEventListener("change", (e) => {
    state.selectedDifficulty = e.target.value;
    resetGamePaging();
    persist();
    renderGames();
  });

  el("searchInput").addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      resetGamePaging();
      renderGames();
    }, 120);
  });

  el("resetFiltersBtn").addEventListener("click", () => {
    el("searchInput").value = "";
    state.selectedCategory = "all";
    state.selectedPlayers = "all";
    state.selectedDifficulty = "all";
    persist();
    render();
  });

  el("resetSelectionBtn").addEventListener("click", () => {
    state.selectedGameIds = [];
    persist();
    render();
  });

  el("exportImageBtn").addEventListener("click", async () => {
    const target = el("exportBoxArea");
    if (!target || !window.html2canvas) {
      alert("이미지 캡처 기능을 불러오지 못했습니다.");
      return;
    }
    const btn = el("exportImageBtn");
    const prev = btn.textContent;
    btn.disabled = true;
    btn.textContent = state.lang === "ko" ? "생성중..." : "Exporting...";
    try {
      const dpr = window.devicePixelRatio || 1;
      const exportScale = Math.min(4, Math.max(2.5, dpr * 2));
      const canvas = await window.html2canvas(target, {
        backgroundColor: null,
        scale: exportScale,
        useCORS: true,
        onclone: (doc) => {
          const cloneTarget = doc.getElementById("exportBoxArea");
          cloneTarget?.classList.add("export-static");
        },
      });
      const link = document.createElement("a");
      link.download = `selection-box-${new Date().toISOString().slice(0, 10)}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } finally {
      btn.disabled = false;
      btn.textContent = prev;
    }
  });

  if (desktopDragEnabled) {
    document.body.addEventListener("dragstart", (e) => {
      const card = e.target.closest(".card[data-game-id]");
      if (!card) return;
      draggingGameId = card.dataset.gameId;
      e.dataTransfer?.setData("text/plain", draggingGameId || "");
      if (e.dataTransfer) e.dataTransfer.effectAllowed = "copy";
      el("boxVisual")?.classList.add("box-hit");
    });

    document.body.addEventListener("dragend", () => {
      draggingGameId = null;
      el("boxVisual")?.classList.remove("box-hit");
    });

    const onDragOver = (e) => {
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = "copy";
    };
    const onDropToBox = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const droppedId = e.dataTransfer?.getData("text/plain") || draggingGameId;
      if (!droppedId) return;
      addGame(droppedId);
      draggingGameId = null;
      el("boxVisual")?.classList.remove("box-hit");
    };

    [el("exportBoxArea")].forEach((target) => {
      target?.addEventListener("dragover", onDragOver);
      target?.addEventListener("drop", onDropToBox);
    });
  }

  document.body.addEventListener("change", async (e) => {
    const boxToggle = e.target.closest("input[data-box-visibility]");
    if (boxToggle) {
      const box = state.boxes.find((item) => item.id === boxToggle.dataset.id);
      if (!box) return;

      const nextActive = boxToggle.checked;
      boxToggle.disabled = true;
      let result;
      if (box.databaseId) {
        result = await supabaseClient
          .from("boxes")
          .update({ is_active: nextActive })
          .eq("id", box.databaseId)
          .select("id");
      } else {
        result = await supabaseClient
          .from("boxes")
          .insert({
            name_ko: box.name.ko,
            name_en: box.name.en,
            name_ja: box.name.ja,
            length_cm: Number(box.lengthCm),
            image_url: box.imageUrl || null,
            is_active: nextActive,
          })
          .select("id")
          .limit(1);
      }

      if (result.error || !result.data?.length) {
        boxToggle.checked = !nextActive;
        boxToggle.disabled = false;
        const isPermissionError =
          result.error?.code === "42501" ||
          /row-level security|permission denied/i.test(result.error?.message || "");
        alert(
          isPermissionError
            ? `컨테이너 표시 설정 저장 실패\nSupabase SQL Editor에서 supabase-box-management-rls.sql 파일을 먼저 실행해주세요.\n\n${result.error.message}`
            : `컨테이너 표시 설정 저장 실패\n${result.error?.message || "Supabase에서 변경된 행을 확인할 수 없습니다. boxes 테이블의 SELECT/UPDATE 정책을 확인해주세요."}`
        );
        return;
      }

      if (!box.databaseId) box.databaseId = result.data?.[0]?.id || null;
      box.isActive = nextActive;
      if (!nextActive && state.selectedBoxId === box.id) {
        state.selectedBoxId = activeBoxes()[0]?.id || "";
        state.selectedGameIds = [];
      }
      persist();
      render();
      return;
    }

    const toggle = e.target.closest("input[data-game-visibility]");
    if (!toggle) return;

    const game = state.games.find((g) => g.id === toggle.dataset.id);
    if (!game) return;

    const setting = toggle.dataset.gameVisibility;
    const config = {
      inactive: { column: "is_active", property: "isActive", value: !toggle.checked },
      ko: { column: "visible_ko", property: "visibleKo", value: toggle.checked },
      en: { column: "visible_en", property: "visibleEn", value: toggle.checked },
      ja: { column: "visible_ja", property: "visibleJa", value: toggle.checked },
      blue: { column: "visible_blue", property: "visibleBlue", value: toggle.checked },
      red: { column: "visible_red", property: "visibleRed", value: toggle.checked },
    }[setting];
    if (!config) return;

    toggle.disabled = true;
    const { error } = await supabaseClient
      .from("games")
      .update({ [config.column]: config.value })
      .eq("id", game.id);

    if (error) {
      toggle.checked = !toggle.checked;
      toggle.disabled = false;
      const needsVisibilityColumns = /visible_(ko|en|ja|blue|red)/i.test(error.message || "");
      alert(
        needsVisibilityColumns
          ? "Supabase games 테이블에 공개 설정 컬럼이 필요합니다. 제공된 SQL 파일을 먼저 실행해주세요."
          : `표시 설정 저장 실패\n${error.message || error}`
      );
      return;
    }

    game[config.property] = config.value;
    state.selectedGameIds = state.selectedGameIds.filter((id) => {
      const selected = state.games.find((g) => g.id === id);
      return selected && isGameVisible(selected);
    });
    persist();
    render();
  });

  document.body.addEventListener("click", async (e) => {
    const addBtn = e.target.closest(".add-btn");
    if (addBtn) {
      const card = addBtn.closest(".card");
      const img = card?.querySelector("img");
      addGame(addBtn.dataset.id, img || addBtn);
      return;
    }

    const rm = e.target.closest("[data-remove-idx]");
    if (rm) {
      const idx = Number(rm.dataset.removeIdx);
      state.selectedGameIds.splice(idx, 1);
      persist();
      render();
      return;
    }

    const delBox = e.target.closest("[data-del-box]");
    if (delBox) {
      const box = state.boxes.find((item) => item.id === delBox.dataset.delBox);
      const databaseId = box?.databaseId || delBox.dataset.delBox;
      const { error } = await supabaseClient.from("boxes").delete().eq("id", databaseId);
      raiseIfError(error, "박스 삭제 실패");
      await fetchSharedData();
      state.selectedBoxId = activeBoxes()[0]?.id || "";
      persist();
      render();
      return;
    }

    const delGame = e.target.closest("[data-del-game]");
    if (delGame) {
      const { error } = await supabaseClient.from("games").delete().eq("id", delGame.dataset.delGame);
      raiseIfError(error, "게임 삭제 실패");
      await fetchSharedData();
      persist();
      render();
      return;
    }

    const editBox = e.target.closest("[data-edit-box]");
    if (editBox) {
      const box = state.boxes.find((b) => b.id === editBox.dataset.editBox);
      if (!box) return;
      editingBoxId = box.databaseId || box.id;
      el("boxNameKo").value = box.name.ko || "";
      el("boxNameEn").value = box.name.en || "";
      el("boxNameJa").value = box.name.ja || "";
      el("boxLength").value = box.lengthCm;
      el("boxImageUrl").value = box.imageUrl || "";
      return;
    }

    const editGame = e.target.closest("[data-edit-game]");
    if (editGame) {
      const game = state.games.find((g) => g.id === editGame.dataset.editGame);
      if (!game) return;
      editingGameId = game.id;
      el("gameNameKo").value = game.name.ko || "";
      el("gameNameEn").value = game.name.en || "";
      el("gameNameJa").value = game.name.ja || "";
      el("gameLength").value = game.lengthCm;
      el("gameImageUrl").value = game.imageUrl || "";
      el("gameBoxImageUrl").value = game.boxImageUrl || "";
      el("gamePlayersMin").value = game.playersMin || 1;
      el("gamePlayersMax").value = game.playersMax || 1;
      const tier = difficultyTier(game.difficulty);
      el("gameDifficulty").value = tier === "beginner" ? "1" : tier === "intermediate" ? "2" : "3";
      if (game.categoryId) el("gameCategory").value = game.categoryId;
    }
  });

  const dialog = el("adminDialog");
  el("adminBtn").addEventListener("click", () => dialog.showModal());

  el("cancelBtn")?.addEventListener("click", (e) => {
    e.preventDefault();
    dialog.close("cancel");
  });

  el("adminLoginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const password = el("adminPassword").value;
    const { error } = await supabaseClient.auth.signInWithPassword({ email: ADMIN_EMAIL, password });
    if (!error) {
      el("adminPanel").hidden = false;
      el("adminLoginForm").hidden = true;
    } else {
      alert(`로그인 실패: ${error.message || "어드민 비밀번호를 확인해주세요."}`);
    }
  });

  el("logoutBtn").addEventListener("click", async () => {
    await supabaseClient.auth.signOut();
    el("adminPanel").hidden = true;
    el("adminLoginForm").hidden = false;
    el("adminPassword").value = "";
  });

  el("boxForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const file = el("boxImageFile").files?.[0];
    const fileImage = await fileToDataUrl(file);
    const urlImage = el("boxImageUrl").value.trim();
    const imageUrl = fileImage || urlImage;
    const editingBox = state.boxes.find(
      (box) => box.databaseId === editingBoxId || box.id === editingBoxId
    );

    const payload = {
      name_ko: el("boxNameKo").value,
      name_en: el("boxNameEn").value,
      name_ja: el("boxNameJa").value,
      length_cm: Number(el("boxLength").value),
      image_url: imageUrl || null,
      is_active: editingBox ? editingBox.isActive !== false : true,
    };
    const { error } = editingBoxId
      ? await supabaseClient.from("boxes").update(payload).eq("id", editingBoxId)
      : await supabaseClient.from("boxes").insert(payload);
    raiseIfError(error, editingBoxId ? "박스 수정 실패" : "박스 추가 실패");
    await fetchSharedData();
    persist();
    editingBoxId = null;
    e.target.reset();
    render();
  });

  el("gameForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const file = el("gameImageFile").files?.[0];
    const fileImage = await fileToDataUrl(file);
    const urlImage = el("gameImageUrl").value.trim();
    const listImageUrl = fileImage || urlImage;
    if (!listImageUrl) {
      alert("게임 이미지 파일 업로드 또는 URL 입력이 필요합니다.");
      return;
    }

    const boxFile = el("gameBoxImageFile").files?.[0];
    const boxFileImage = await fileToDataUrl(boxFile);
    const boxUrlImage = el("gameBoxImageUrl").value.trim();
    const boxImageUrl = boxFileImage || boxUrlImage || listImageUrl;

    const rawCategoryId = el("gameCategory").value;
    const categoryId = isUuid(rawCategoryId) ? rawCategoryId : null;
    if (!categoryId) {
      console.warn("Category UUID missing. Saving game without category_id.");
    }

    const existingGame = editingGameId ? state.games.find((g) => g.id === editingGameId) : null;
    const payload = {
      name_ko: el("gameNameKo").value,
      name_en: el("gameNameEn").value,
      name_ja: el("gameNameJa").value,
      length_cm: Number(el("gameLength").value),
      category_id: categoryId,
      players_min: Number(el("gamePlayersMin").value),
      players_max: Number(el("gamePlayersMax").value),
      difficulty: Number(el("gameDifficulty").value),
      image_url: listImageUrl,
      box_image_url: boxImageUrl,
      is_active: existingGame?.isActive !== false,
      visible_ko: existingGame?.visibleKo !== false,
      visible_en: existingGame?.visibleEn !== false,
      visible_ja: existingGame?.visibleJa !== false,
      visible_blue: existingGame?.visibleBlue !== false,
      visible_red: existingGame?.visibleRed !== false,
    };
    const { error } = editingGameId
      ? await supabaseClient.from("games").update(payload).eq("id", editingGameId)
      : await supabaseClient.from("games").insert(payload);

    if (error?.message?.includes("box_image_url")) {
      alert("Supabase games 테이블에 box_image_url 컬럼을 추가해주세요. SQL: alter table public.games add column if not exists box_image_url text;");
    }
    if (/visible_(ko|en|ja|blue|red)/i.test(error?.message || "")) {
      alert("Supabase games 테이블에 공개 설정 컬럼이 필요합니다. 제공된 SQL 파일을 먼저 실행해주세요.");
    }
    raiseIfError(error, editingGameId ? "게임 수정 실패" : "게임 추가 실패");
    await fetchSharedData();
    persist();
    editingGameId = null;
    e.target.reset();
    render();
  });

  el("promoForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const links = [
      { name: el("promoName1").value.trim(), url: normalizeUrl(el("promoUrl1").value) },
      { name: el("promoName2").value.trim(), url: normalizeUrl(el("promoUrl2").value) },
      { name: el("promoName3").value.trim(), url: normalizeUrl(el("promoUrl3").value) },
    ];

    try {
      await savePromoLinksShared(links);
      await fetchPromoLinks();
      render();
      alert("홍보 버튼이 저장되었습니다. (모든 사용자에게 반영)");
    } catch (error) {
      alert(`홍보 버튼 저장 실패\n${error.message || error}`);
    }
  });
}

async function startingLanguage() {
  if (state.manualLanguage || state.selectedGameIds.length) return state.lang;
  if (location.protocol === "https:" || location.protocol === "http:") {
    try {
      const res = await fetch("/api/language", {cache:"no-store", credentials:"omit", referrerPolicy:"no-referrer", signal:AbortSignal.timeout(1800)});
      const language = res.ok && (await res.json()).language;
      if (["ko","en","ja"].includes(language)) return language;
    } catch { /* Local or offline use falls back to the browser. */ }
  }
  return (navigator.languages || [navigator.language]).map(tag => tag.toLowerCase().split("-")[0])
    .find(lang => ["ko","en","ja"].includes(lang)) || "en";
}

async function init() {
  state.lang = await startingLanguage();
  bind();
  try {
    await fetchSharedData();
  } catch (error) {
    console.warn("Shared data fetch failed, using local/default data.", error);
  }
  render();
  document.documentElement.classList.remove("app-loading");
}

init();
