const teams = [
  { name: "FWC - Especiais", code: "FWC", flag: "🏆", icon: "🏆", special: true },
  { name: "México", code: "MEX", flag: "🇲🇽" },
  { name: "África do Sul", code: "RSA", flag: "🇿🇦" },
  { name: "Coreia do Sul", code: "KOR", flag: "🇰🇷" },
  { name: "Rep. Tcheca", code: "CZE", flag: "🇨🇿" },
  { name: "Canadá", code: "CAN", flag: "🇨🇦" },
  { name: "Bósnia", code: "BIH", flag: "🇧🇦" },
  { name: "Catar", code: "QAT", flag: "🇶🇦" },
  { name: "Suíça", code: "SUI", flag: "🇨🇭" },
  { name: "Brasil", code: "BRA", flag: "🇧🇷" },
  { name: "Marrocos", code: "MAR", flag: "🇲🇦" },
  { name: "Haiti", code: "HAI", flag: "🇭🇹" },
  { name: "Escócia", code: "SCO", flag: "🏴" },
  { name: "Estados Unidos", code: "USA", flag: "🇺🇸" },
  { name: "Paraguai", code: "PAR", flag: "🇵🇾" },
  { name: "Austrália", code: "AUS", flag: "🇦🇺" },
  { name: "Turquia", code: "TUR", flag: "🇹🇷" },
  { name: "Alemanha", code: "GER", flag: "🇩🇪" },
  { name: "Curaçao", code: "CUW", flag: "🇨🇼" },
  { name: "Costa do Marfim", code: "CIV", flag: "🇨🇮" },
  { name: "Equador", code: "ECU", flag: "🇪🇨" },
  { name: "Holanda", code: "NED", flag: "🇳🇱" },
  { name: "Japão", code: "JPN", flag: "🇯🇵" },
  { name: "Suécia", code: "SWE", flag: "🇸🇪" },
  { name: "Tunísia", code: "TUN", flag: "🇹🇳" },
  { name: "Bélgica", code: "BEL", flag: "🇧🇪" },
  { name: "Egito", code: "EGY", flag: "🇪🇬" },
  { name: "Irã", code: "IRN", flag: "🇮🇷" },
  { name: "Nova Zelândia", code: "NZL", flag: "🇳🇿" },
  { name: "Espanha", code: "ESP", flag: "🇪🇸" },
  { name: "Cabo Verde", code: "CPV", flag: "🇨🇻" },
  { name: "Arábia Saudita", code: "KSA", flag: "🇸🇦" },
  { name: "Uruguai", code: "URU", flag: "🇺🇾" },
  { name: "França", code: "FRA", flag: "🇫🇷" },
  { name: "Senegal", code: "SEN", flag: "🇸🇳" },
  { name: "Iraque", code: "IRQ", flag: "🇮🇶" },
  { name: "Noruega", code: "NOR", flag: "🇳🇴" },
  { name: "Argentina", code: "ARG", flag: "🇦🇷" },
  { name: "Argélia", code: "ALG", flag: "🇩🇿" },
  { name: "Áustria", code: "AUT", flag: "🇦🇹" },
  { name: "Jordânia", code: "JOR", flag: "🇯🇴" },
  { name: "Portugal", code: "POR", flag: "🇵🇹" },
  { name: "Congo", code: "COD", flag: "🇨🇩" },
  { name: "Uzbequistão", code: "UZB", flag: "🇺🇿" },
  { name: "Colômbia", code: "COL", flag: "🇨🇴" },
  { name: "Inglaterra", code: "ENG", flag: "🏴" },
  { name: "Croácia", code: "CRO", flag: "🇭🇷" },
  { name: "Gana", code: "GHA", flag: "🇬🇭" },
  { name: "Panamá", code: "PAN", flag: "🇵🇦" },
];

const stickerNumbers = Array.from({ length: 20 }, (_, index) => index + 1);
const specialStickerNumbers = Array.from({ length: 20 }, (_, index) => index);
const storageKey = "figurinhas-repetidas-copa-2026";
const fileName = "figurinhas-repetidas-copa-2026.txt";
const imageFileName = "figurinhas-repetidas-copa-2026.png";
const flagImageCodes = {
  MEX: "mx",
  RSA: "za",
  KOR: "kr",
  CZE: "cz",
  CAN: "ca",
  BIH: "ba",
  QAT: "qa",
  SUI: "ch",
  BRA: "br",
  MAR: "ma",
  HAI: "ht",
  SCO: "gb-sct",
  USA: "us",
  PAR: "py",
  AUS: "au",
  TUR: "tr",
  GER: "de",
  CUW: "cw",
  CIV: "ci",
  ECU: "ec",
  NED: "nl",
  JPN: "jp",
  SWE: "se",
  TUN: "tn",
  BEL: "be",
  EGY: "eg",
  IRN: "ir",
  NZL: "nz",
  ESP: "es",
  CPV: "cv",
  KSA: "sa",
  URU: "uy",
  FRA: "fr",
  SEN: "sn",
  IRQ: "iq",
  NOR: "no",
  ARG: "ar",
  ALG: "dz",
  AUT: "at",
  JOR: "jo",
  POR: "pt",
  COD: "cd",
  UZB: "uz",
  COL: "co",
  ENG: "gb-eng",
  CRO: "hr",
  GHA: "gh",
  PAN: "pa",
};

function getStickerNumbers(team) {
  return team.special ? specialStickerNumbers : stickerNumbers;
}

function formatStickerNumber(team, number) {
  return team.special && number === 0 ? "00" : String(number);
}

const dom = {
  searchInput: document.querySelector("#searchInput"),
  markedOnlyToggle: document.querySelector("#markedOnlyToggle"),
  teamsList: document.querySelector("#teamsList"),
  exportButton: document.querySelector("#exportButton"),
  clearButton: document.querySelector("#clearButton"),
  emptyExportNote: document.querySelector("#emptyExportNote"),
  exportModal: document.querySelector("#exportModal"),
  closeExportButton: document.querySelector("#closeExportButton"),
  exportText: document.querySelector("#exportText"),
  copyButton: document.querySelector("#copyButton"),
  shareButton: document.querySelector("#shareButton"),
  downloadButton: document.querySelector("#downloadButton"),
  shareImageButton: document.querySelector("#shareImageButton"),
  downloadImageButton: document.querySelector("#downloadImageButton"),
  toast: document.querySelector("#toast"),
};

let repeated = loadRepeated();
let searchQuery = "";
let markedOnly = false;
let openTeamCode = teams[0].code;
let lastToggledSticker = null;
let toastTimer;

function loadRepeated() {
  try {
    const stored = window.localStorage.getItem(storageKey);
    return sanitizeRepeated(stored ? JSON.parse(stored) : {});
  } catch {
    return {};
  }
}

function sanitizeRepeated(value) {
  if (!value || typeof value !== "object") {
    return {};
  }

  const teamByCode = new Map(teams.map((team) => [team.code, team]));
  const clean = {};

  Object.entries(value).forEach(([code, numbers]) => {
    const team = teamByCode.get(code);

    if (!team || !Array.isArray(numbers)) {
      return;
    }

    const allowedNumbers = new Set(getStickerNumbers(team));
    const sortedNumbers = [...new Set(numbers.map(Number))]
      .filter((number) => Number.isInteger(number) && allowedNumbers.has(number))
      .sort((first, second) => first - second);

    if (sortedNumbers.length > 0) {
      clean[code] = sortedNumbers;
    }
  });

  return clean;
}

function saveRepeated() {
  window.localStorage.setItem(storageKey, JSON.stringify(repeated));
}

function getSelectedNumbers(code) {
  return repeated[code] || [];
}

function getTeamByCode(code) {
  return teams.find((team) => team.code === code);
}

function setSelectedNumbers(code, numbers) {
  const sortedNumbers = [...new Set(numbers)].sort((first, second) => first - second);

  if (sortedNumbers.length > 0) {
    repeated[code] = sortedNumbers;
  } else {
    delete repeated[code];
  }

  saveRepeated();
}

function toggleSticker(code, number) {
  const selected = new Set(getSelectedNumbers(code));

  if (selected.has(number)) {
    selected.delete(number);
  } else {
    selected.add(number);
  }

  const wasSelected = getSelectedNumbers(code).includes(number);
  setSelectedNumbers(code, [...selected]);
  lastToggledSticker = {
    key: `${code}:${number}`,
    selected: !wasSelected,
  };
  render();
}

function parseStickerInput(team, value) {
  const allowedNumbers = new Set(getStickerNumbers(team));
  const tokens = value
    .split(/[,\s;]+/)
    .map((token) => token.trim())
    .filter(Boolean);
  const numbers = [];
  const invalid = [];

  tokens.forEach((token) => {
    const normalizedToken = team.special && token === "00" ? "0" : token;

    if (!/^\d+$/.test(normalizedToken)) {
      invalid.push(token);
      return;
    }

    const number = Number(normalizedToken);

    if (allowedNumbers.has(number)) {
      numbers.push(number);
    } else {
      invalid.push(token);
    }
  });

  return {
    invalid,
    numbers: [...new Set(numbers)].sort((first, second) => first - second),
  };
}

function addBulkNumbers(code, value) {
  const team = getTeamByCode(code);

  if (!team || !value.trim()) {
    showToast("Digite os números para adicionar.");
    return;
  }

  const parsed = parseStickerInput(team, value);

  if (parsed.numbers.length === 0) {
    showToast("Nenhum número válido foi encontrado.");
    return;
  }

  const previousSelected = new Set(getSelectedNumbers(code));
  const selected = new Set(previousSelected);
  const addedNumbers = parsed.numbers.filter((number) => !previousSelected.has(number));

  parsed.numbers.forEach((number) => selected.add(number));
  setSelectedNumbers(code, [...selected]);
  openTeamCode = code;

  const addedCount = addedNumbers.length;
  lastToggledSticker =
    addedCount > 0
      ? {
          key: `${code}:${addedNumbers[addedNumbers.length - 1]}`,
          selected: true,
        }
      : null;

  render();

  const ignoredMessage =
    parsed.invalid.length > 0 ? ` Ignorados: ${parsed.invalid.join(", ")}.` : "";
  const successMessage =
    addedCount > 0
      ? `${addedCount} número${addedCount === 1 ? "" : "s"} adicionado${addedCount === 1 ? "" : "s"}.`
      : "Esses números já estavam marcados.";
  showToast(
    `${successMessage}${ignoredMessage}`,
  );
}

function getTotals() {
  return teams.reduce(
    (totals, team) => {
      const count = getSelectedNumbers(team.code).length;

      if (count > 0) {
        totals.teams += 1;
        totals.stickers += count;
      }

      return totals;
    },
    { stickers: 0, teams: 0 },
  );
}

function normalizeText(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function getVisibleTeams() {
  const normalizedQuery = normalizeText(searchQuery);

  return teams.filter((team) => {
    const selectedCount = getSelectedNumbers(team.code).length;
    const matchesMarkedFilter = !markedOnly || selectedCount > 0;
    const searchableText = normalizeText(`${team.name} ${team.code}`);
    const matchesSearch = !normalizedQuery || searchableText.includes(normalizedQuery);

    return matchesMarkedFilter && matchesSearch;
  });
}

function getExportText() {
  const lines = teams
    .map((team) => {
      const numbers = getSelectedNumbers(team.code);
      const formattedNumbers = numbers.map((number) => formatStickerNumber(team, number));
      return numbers.length > 0 ? `${team.code} ${team.flag}: ${formattedNumbers.join(", ")}` : "";
    })
    .filter(Boolean);

  return lines.length > 0 ? `Repetidas\n\n${lines.join("\n")}` : "";
}

function getMarkedTeams() {
  return teams
    .map((team) => ({
      ...team,
      formattedNumbers: getSelectedNumbers(team.code).map((number) =>
        formatStickerNumber(team, number),
      ),
    }))
    .filter((team) => team.formattedNumbers.length > 0);
}

function getFlagImageUrl(team) {
  return `https://flagcdn.com/w80/${flagImageCodes[team.code]}.png`;
}

function renderTeamVisual(team) {
  if (team.icon) {
    return `<span class="team-flag team-symbol" aria-hidden="true">${team.icon}</span>`;
  }

  const flagImageUrl = getFlagImageUrl(team);

  return `
    <span class="team-flag" aria-hidden="true">
      <img
        class="team-flag-img"
        src="${flagImageUrl}"
        alt=""
        width="40"
        height="30"
        loading="lazy"
      />
    </span>
  `;
}

function renderStats() {
  const totals = getTotals();
  dom.exportButton.disabled = totals.stickers === 0;
  dom.exportButton.setAttribute("aria-disabled", totals.stickers === 0 ? "true" : "false");
  dom.emptyExportNote.hidden = totals.stickers !== 0;
}

function renderTeams() {
  const visibleTeams = getVisibleTeams();

  if (visibleTeams.length === 0) {
    dom.teamsList.innerHTML = `
      <article class="empty-state">
        <h2>Nada encontrado</h2>
        <p>Ajuste a busca ou desative o filtro de marcadas.</p>
      </article>
    `;
    return;
  }

  if (openTeamCode && !visibleTeams.some((team) => team.code === openTeamCode)) {
    openTeamCode = "";
  }

  dom.teamsList.innerHTML = visibleTeams.map(renderTeamCard).join("");
}

function renderTeamCard(team) {
  const selectedNumbers = getSelectedNumbers(team.code);
  const selectedSet = new Set(selectedNumbers);
  const stickerList = getStickerNumbers(team);
  const expanded = team.code === openTeamCode;

  return `
    <article class="team-card${expanded ? " is-open" : ""}">
      <header class="team-header">
        <button
          class="team-toggle"
          type="button"
          data-team-toggle="${team.code}"
          aria-expanded="${expanded ? "true" : "false"}"
          aria-controls="panel-${team.code}"
        >
          <span class="team-identity">
            ${renderTeamVisual(team)}
            <span>
              <span class="team-name">${team.name}</span>
              <span class="team-meta">${team.code} · ${selectedNumbers.length} marcada${selectedNumbers.length === 1 ? "" : "s"}</span>
            </span>
          </span>
          <span class="toggle-indicator" aria-hidden="true">⌄</span>
        </button>
      </header>

      <div
        class="team-panel"
        id="panel-${team.code}"
        ${expanded ? "" : "hidden"}
      >
        <div class="number-grid" aria-label="Figurinhas repetidas de ${team.name}">
          ${stickerList
            .map((number) => {
            const selected = selectedSet.has(number);
            const label = formatStickerNumber(team, number);
            const justToggled = lastToggledSticker?.key === `${team.code}:${number}`;
            const feedbackClass = justToggled && lastToggledSticker.selected ? " just-selected" : "";
            return `
                <button
                  class="sticker-button${selected ? " is-selected" : ""}${feedbackClass}"
                  type="button"
                  data-code="${team.code}"
                  data-number="${number}"
                  aria-pressed="${selected ? "true" : "false"}"
                  aria-label="${team.name}, figurinha ${label}${selected ? " marcada como repetida" : " não marcada"}"
                >
                  <span class="sticker-number">${label}</span>
                  ${selected ? '<span class="sticker-check" aria-hidden="true">✓</span>' : ""}
                </button>
              `;
            })
            .join("")}
        </div>
        <form class="bulk-add" data-bulk-form="${team.code}">
          <label for="bulk-${team.code}">Adicionar números</label>
          <div class="bulk-add-row">
            <input
              id="bulk-${team.code}"
              name="bulkNumbers"
              type="text"
              inputmode="numeric"
              autocomplete="off"
              placeholder="${team.special ? "Ex: 00, 5, 19" : "Ex: 8, 17, 20"}"
            />
            <button type="submit">Adicionar</button>
          </div>
        </form>
      </div>
    </article>
  `;
}

function render() {
  renderStats();
  renderTeams();
}

function openExportModal() {
  const text = getExportText();

  if (!text) {
    showToast("Nenhuma figurinha repetida foi marcada ainda.");
    return;
  }

  dom.exportText.value = text;
  dom.shareButton.disabled = typeof navigator.share !== "function";
  dom.shareImageButton.disabled =
    typeof navigator.share !== "function" ||
    typeof navigator.canShare !== "function" ||
    typeof File !== "function";
  dom.exportModal.hidden = false;
  document.body.classList.add("modal-open");
  dom.copyButton.focus();
}

function closeExportModal() {
  dom.exportModal.hidden = true;
  document.body.classList.remove("modal-open");
  dom.exportButton.focus();
}

async function copyExportText() {
  const text = getExportText();

  try {
    await navigator.clipboard.writeText(text);
    showToast("Texto copiado.");
  } catch {
    fallbackCopy(text);
    showToast("Texto copiado.");
  }
}

function fallbackCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "-999px";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

async function shareExportText() {
  const text = getExportText();

  if (typeof navigator.share !== "function") {
    showToast("Compartilhamento não suportado neste navegador.");
    return;
  }

  try {
    await navigator.share({
      title: "Figurinhas Repetidas - Copa 2026",
      text,
    });
  } catch (error) {
    if (error?.name !== "AbortError") {
      showToast("Não foi possível compartilhar agora.");
    }
  }
}

function downloadExportText() {
  const text = getExportText();
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast("Arquivo .txt baixado.");
}

function drawRoundedRect(context, x, y, width, height, radius) {
  const safeRadius = Math.min(radius, width / 2, height / 2);
  context.beginPath();
  context.moveTo(x + safeRadius, y);
  context.lineTo(x + width - safeRadius, y);
  context.quadraticCurveTo(x + width, y, x + width, y + safeRadius);
  context.lineTo(x + width, y + height - safeRadius);
  context.quadraticCurveTo(x + width, y + height, x + width - safeRadius, y + height);
  context.lineTo(x + safeRadius, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - safeRadius);
  context.lineTo(x, y + safeRadius);
  context.quadraticCurveTo(x, y, x + safeRadius, y);
  context.closePath();
}

function measureImageRows(context, markedTeams) {
  const cardWidth = 952;
  const contentWidth = cardWidth - 48;
  const chipHeight = 44;
  const chipGap = 10;

  context.font = "800 30px Arial, sans-serif";

  return markedTeams.map((team) => {
    let x = 0;
    let lines = 1;

    team.formattedNumbers.forEach((number) => {
      const chipWidth = Math.max(62, context.measureText(number).width + 34);

      if (x > 0 && x + chipWidth > contentWidth) {
        lines += 1;
        x = 0;
      }

      x += chipWidth + chipGap;
    });

    return {
      height: 102 + lines * chipHeight + (lines - 1) * chipGap,
      lines,
      team,
    };
  });
}

function createExportImageBlob() {
  const markedTeams = getMarkedTeams();

  if (markedTeams.length === 0) {
    showToast("Nenhuma figurinha repetida foi marcada ainda.");
    return Promise.resolve(null);
  }

  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  const width = 1080;
  const margin = 64;
  const rowGap = 20;
  const headerHeight = 210;
  const footerHeight = 74;
  const cardWidth = width - margin * 2;
  const rowMetrics = measureImageRows(context, markedTeams);
  const contentHeight = rowMetrics.reduce(
    (total, row) => total + row.height + rowGap,
    headerHeight + footerHeight,
  );
  const height = Math.max(720, contentHeight + margin);

  canvas.width = width;
  canvas.height = height;

  const bg = context.createLinearGradient(0, 0, 0, height);
  bg.addColorStop(0, "#071746");
  bg.addColorStop(0.48, "#050d24");
  bg.addColorStop(1, "#030817");
  context.fillStyle = bg;
  context.fillRect(0, 0, width, height);

  const glow = context.createRadialGradient(width / 2, 30, 0, width / 2, 30, 520);
  glow.addColorStop(0, "rgba(47, 125, 255, 0.46)");
  glow.addColorStop(1, "rgba(47, 125, 255, 0)");
  context.fillStyle = glow;
  context.fillRect(0, 0, width, height);

  const redGlow = context.createRadialGradient(width, height, 0, width, height, 480);
  redGlow.addColorStop(0, "rgba(232, 47, 53, 0.22)");
  redGlow.addColorStop(1, "rgba(232, 47, 53, 0)");
  context.fillStyle = redGlow;
  context.fillRect(0, 0, width, height);

  context.fillStyle = "#ffd35a";
  context.font = "900 62px Arial, sans-serif";
  context.fillText("Figurinhas Repetidas", margin, 98);

  const totals = getTotals();
  context.fillStyle = "#d7e4ff";
  context.font = "700 28px Arial, sans-serif";
  context.fillText(
    `Copa 2026 • ${totals.stickers} repetida${totals.stickers === 1 ? "" : "s"} • ${totals.teams} seleção${totals.teams === 1 ? "" : "ões"}`,
    margin,
    142,
  );

  context.fillStyle = "rgba(255, 211, 90, 0.9)";
  context.fillRect(margin, 170, 220, 5);

  let y = headerHeight;

  rowMetrics.forEach(({ height: rowHeight, team }) => {
    drawRoundedRect(context, margin, y, cardWidth, rowHeight, 24);
    context.fillStyle = "rgba(10, 24, 56, 0.92)";
    context.fill();
    context.strokeStyle = "rgba(36, 69, 127, 0.86)";
    context.lineWidth = 2;
    context.stroke();

    context.fillStyle = "#ffd35a";
    context.font = "900 30px Arial, sans-serif";
    context.fillText(team.code, margin + 28, y + 48);

    context.fillStyle = "#f7f8fa";
    context.font = "800 30px Arial, sans-serif";
    context.fillText(team.name, margin + 126, y + 48);

    let chipX = margin + 28;
    let chipY = y + 78;
    const chipHeight = 44;
    const chipGap = 10;
    const maxX = margin + cardWidth - 24;
    context.font = "900 30px Arial, sans-serif";

    team.formattedNumbers.forEach((number) => {
      const chipWidth = Math.max(62, context.measureText(number).width + 34);

      if (chipX + chipWidth > maxX) {
        chipX = margin + 28;
        chipY += chipHeight + chipGap;
      }

      drawRoundedRect(context, chipX, chipY, chipWidth, chipHeight, 16);
      context.fillStyle = "#ffd35a";
      context.fill();
      context.fillStyle = "#061338";
      context.fillText(number, chipX + 17, chipY + 31);
      chipX += chipWidth + chipGap;
    });

    y += rowHeight + rowGap;
  });

  context.fillStyle = "#9fb3d7";
  context.font = "700 24px Arial, sans-serif";
  context.fillText("Gerado em Figurinhas Repetidas - Copa 2026", margin, height - 42);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), "image/png", 0.94);
  });
}

async function downloadExportImage() {
  const blob = await createExportImageBlob();

  if (!blob) {
    return;
  }

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = imageFileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast("Imagem baixada.");
}

async function shareExportImage() {
  const blob = await createExportImageBlob();

  if (!blob) {
    return;
  }

  if (
    typeof navigator.share !== "function" ||
    typeof navigator.canShare !== "function" ||
    typeof File !== "function"
  ) {
    showToast("Compartilhamento de imagem não suportado neste navegador.");
    return;
  }

  const file = new File([blob], imageFileName, { type: "image/png" });

  if (!navigator.canShare({ files: [file] })) {
    showToast("Compartilhamento de imagem não suportado neste navegador.");
    return;
  }

  try {
    await navigator.share({
      files: [file],
      title: "Figurinhas Repetidas - Copa 2026",
    });
  } catch (error) {
    if (error?.name !== "AbortError") {
      showToast("Não foi possível compartilhar a imagem agora.");
    }
  }
}

function clearMarks() {
  const totals = getTotals();

  if (totals.stickers === 0) {
    showToast("Nenhuma marcação para limpar.");
    return;
  }

  const confirmed = window.confirm("Tem certeza que deseja apagar todas as marcações?");

  if (!confirmed) {
    return;
  }

  repeated = {};
  saveRepeated();
  render();
  showToast("Marcações limpas.");
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  dom.toast.textContent = message;
  dom.toast.hidden = false;
  toastTimer = window.setTimeout(() => {
    dom.toast.hidden = true;
  }, 2400);
}

dom.searchInput.addEventListener("input", (event) => {
  searchQuery = event.target.value;
  renderTeams();
});

dom.markedOnlyToggle.addEventListener("change", (event) => {
  markedOnly = event.target.checked;
  renderTeams();
});

dom.teamsList.addEventListener("submit", (event) => {
  const form = event.target.closest("[data-bulk-form]");

  if (!form) {
    return;
  }

  event.preventDefault();
  const input = form.querySelector('input[name="bulkNumbers"]');
  addBulkNumbers(form.dataset.bulkForm, input.value);
});

dom.teamsList.addEventListener("click", (event) => {
  const toggle = event.target.closest("[data-team-toggle]");

  if (toggle) {
    openTeamCode = openTeamCode === toggle.dataset.teamToggle ? "" : toggle.dataset.teamToggle;
    renderTeams();
    return;
  }

  const button = event.target.closest("[data-code][data-number]");

  if (!button) {
    return;
  }

  toggleSticker(button.dataset.code, Number(button.dataset.number));
});

dom.teamsList.addEventListener(
  "error",
  (event) => {
    const image = event.target;

    if (!image?.classList?.contains("team-flag-img")) {
      return;
    }

    const identity = image.closest(".team-identity");
    image.closest(".team-flag")?.remove();
    identity?.classList.add("without-flag");
  },
  true,
);

dom.exportButton.addEventListener("click", openExportModal);
dom.clearButton.addEventListener("click", clearMarks);
dom.closeExportButton.addEventListener("click", closeExportModal);
dom.copyButton.addEventListener("click", copyExportText);
dom.shareButton.addEventListener("click", shareExportText);
dom.downloadButton.addEventListener("click", downloadExportText);
dom.shareImageButton.addEventListener("click", shareExportImage);
dom.downloadImageButton.addEventListener("click", downloadExportImage);

dom.exportModal.addEventListener("click", (event) => {
  if (event.target === dom.exportModal) {
    closeExportModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !dom.exportModal.hidden) {
    closeExportModal();
  }
});

render();
