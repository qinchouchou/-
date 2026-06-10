const roles = [
  ["虾条外交官", "今日权限：可递交虾类供奉申请"],
  ["罐罐开封师", "今日权限：负责开启基础礼仪"],
  ["临时铲屎官", "今日权限：允许远程表达敬意"],
  ["螃蟹供奉官", "今日权限：优先进入饭点议程"],
  ["牛肉采购员", "今日权限：可参与高级菜单讨论"],
  ["沙发领地访客", "今日权限：不得擅自占用主位"],
  ["被批准摸头的人类", "今日权限：摸头时长以丑丑心情为准"],
  ["丑丑观察对象", "今日权限：保持安静，接受凝视"],
];

const reactions = {
  feed: [
    {
      title: "罐罐开封，会议开始",
      text: "丑丑大人认为罐罐是基础礼仪。没有罐罐，后续议程不予讨论。",
      image: "./assets/photos/chouchou-red-box.jpg",
      toast: "罐罐项目已加入供奉清单。",
    },
    {
      title: "供奉已进入审批流程",
      text: "罐罐、螃蟹、牛肉、虾均属于有效申请材料。丑丑将用眼神确认诚意。",
      image: "./assets/photos/chouchou-offering-table.jpg",
      toast: "供奉记录已提交，领导满意度上升。",
    },
    {
      title: "饭点警报启动",
      text: "丑丑判断你具备基础服务意识，但仍需持续稳定供应。",
      image: "./assets/photos/chouchou-close-face.jpg",
      toast: "丑丑看了你一眼，像是在说：继续。",
    },
  ],
  pet: [
    {
      title: "允许摸头三秒",
      text: "请注意手法轻柔，不得打扰领导维持高冷形象。",
      image: "./assets/photos/chouchou-soft-hold.jpg",
      toast: "权限通过：三秒后自动失效。",
    },
    {
      title: "贴贴申请待复核",
      text: "丑丑表面没有回应，但身体已经诚实地靠近了一点。",
      image: "./assets/photos/chouchou-upside-down.jpg",
      toast: "你获得了一点点暖心额度。",
    },
  ],
  summon: [
    {
      title: "丑丑大人出现了",
      text: "从红色基地坐镇现场，表情严肃，气场稳定。",
      image: "./assets/photos/chouchou-red-box.jpg",
      toast: "召唤成功，请降低音量。",
    },
    {
      title: "寝宫信号已连接",
      text: "领导正在毛绒寝宫远程办公，暂不接受无关会议。",
      image: "./assets/photos/chouchou-fluffy-den.jpg",
      toast: "远程办公状态：可爱但不可打扰。",
    },
    {
      title: "巡逻模式开启",
      text: "丑丑正在检查地板、纸箱、沙发和人类是否各归其位。",
      image: "./assets/photos/chouchou-patrol-back.jpg",
      toast: "领地秩序良好，继续保持。",
    },
  ],
  fortune: [
    {
      title: "今日猫签：宜躺平",
      text: "遇事先观察，不必急着解释。真正的领导会选择一个舒服的位置。",
      image: "./assets/photos/chouchou-sleep-orbit.jpg",
      toast: "今日建议：把重要的事放到饭后。",
    },
    {
      title: "今日猫签：宜保持神秘",
      text: "少说话，多凝视。丑丑大人认为气场比语言更有说服力。",
      image: "./assets/photos/chouchou-leader-sit.jpg",
      toast: "你获得了高冷加成。",
    },
    {
      title: "今日猫签：宜窝里横",
      text: "外面世界很大，但自己的窝、箱子和软垫才是核心资产。",
      image: "./assets/photos/chouchou-cardboard-base.jpg",
      toast: "今日领地意识增强。",
    },
  ],
};

const enterBtn = document.querySelector("#enterBtn");
const summon = document.querySelector("#summon");
const summonStatus = document.querySelector("#summonStatus");
const roleEl = document.querySelector("#visitorRole");
const permitEl = document.querySelector("#visitorPermit");
const reactionTitle = document.querySelector("#reactionTitle");
const reactionText = document.querySelector("#reactionText");
const reactionImage = document.querySelector("#reactionImage");
const toast = document.querySelector("#toast");

let lastToastTimer;
let audioContext;

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function setVisitorRole() {
  const [role, permit] = pick(roles);
  roleEl.textContent = role;
  permitEl.textContent = permit;
}

function showToast(message) {
  clearTimeout(lastToastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  lastToastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2600);
}

function playChime() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  audioContext ||= new AudioContext();
  const now = audioContext.currentTime;
  [523.25, 659.25, 783.99].forEach((freq, index) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(freq, now + index * 0.08);
    gain.gain.setValueAtTime(0, now + index * 0.08);
    gain.gain.linearRampToValueAtTime(0.09, now + index * 0.08 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.08 + 0.42);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(now + index * 0.08);
    oscillator.stop(now + index * 0.08 + 0.44);
  });
}

function speakBusinessOpen() {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance("丑丑大人在线营业");
  utterance.lang = "zh-CN";
  utterance.rate = 0.82;
  utterance.pitch = 0.45;
  utterance.volume = 0.92;
  const voices = window.speechSynthesis.getVoices();
  const maleHints = ["male", "男", "yunxi", "yunyang", "kangkang", "liang", "zhiwei", "zhiyu"];
  const chineseVoices = voices.filter((voice) => voice.lang.toLowerCase().startsWith("zh"));
  const maleVoice = chineseVoices.find((voice) => {
    const name = voice.name.toLowerCase();
    return maleHints.some((hint) => name.includes(hint));
  });
  utterance.voice = maleVoice || chineseVoices[0] || null;
  window.speechSynthesis.speak(utterance);
}

function markActive(element) {
  element.classList.add("is-active");
  setTimeout(() => element.classList.remove("is-active"), 520);
}

function runReaction(action) {
  const next = pick(reactions[action]);
  reactionTitle.textContent = next.title;
  reactionText.textContent = next.text;
  reactionImage.src = next.image;
  reactionImage.alt = next.title;
  showToast(next.toast);
  playChime();
  if (action === "fortune" || action === "summon") {
    setVisitorRole();
  }
}

function runOffering(kind, element) {
  const offerings = {
    can: {
      title: "罐罐已开封",
      text: "基础礼仪达标。丑丑大人允许你继续站在队伍里。",
      image: "./assets/photos/chouchou-red-box.jpg",
      toast: "罐罐声响起，领导抬头了。",
    },
    crab: {
      title: "螃蟹供奉抵达",
      text: "高级议程开启。丑丑正在用圆眼确认鲜度。",
      image: "./assets/photos/chouchou-offering-table.jpg",
      toast: "螃蟹项目：优先审批。",
    },
    beef: {
      title: "牛肉采购完成",
      text: "人类表现尚可。请把供奉放下，然后退后三步。",
      image: "./assets/photos/chouchou-close-face.jpg",
      toast: "牛肉权限已短暂开放。",
    },
    shrimp: {
      title: "虾类外交成功",
      text: "丑丑大人没有立刻走开，这已经是很高的评价。",
      image: "./assets/photos/chouchou-upside-down.jpg",
      toast: "虾条外交官获得一次凝视。",
    },
  };
  const next = offerings[kind];
  reactionTitle.textContent = next.title;
  reactionText.textContent = next.text;
  reactionImage.src = next.image;
  reactionImage.alt = next.title;
  markActive(element);
  showToast(next.toast);
  playChime();
}

function bootSequence() {
  const lines = [
    "正在检测供奉：罐罐 / 螃蟹 / 牛肉 / 虾",
    "正在校准银渐层领导气场",
    "正在生成访客身份",
    "丑丑大人即将上线",
  ];
  let index = 0;
  const timer = setInterval(() => {
    index += 1;
    summonStatus.textContent = lines[index % lines.length];
  }, 900);
  enterBtn.addEventListener("click", () => {
    clearInterval(timer);
    setVisitorRole();
    summon.classList.add("is-hidden");
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    playChime();
    speakBusinessOpen();
    showToast("觐见申请通过，欢迎进入丑丑大人的营业现场。");
  });
}

document.querySelectorAll("[data-action]").forEach((button) => {
  button.addEventListener("click", () => {
    markActive(button);
    runReaction(button.dataset.action);
  });
});

document.querySelectorAll("[data-offering]").forEach((button) => {
  button.addEventListener("click", () => runOffering(button.dataset.offering, button));
});

setVisitorRole();
bootSequence();
