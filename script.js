const decodeItems = [
  {
    number: "5",
    kicker: "五个坚持",
    title: "坚持和加强党的全面领导",
    lines: [
      "坚持和加强党的全面领导",
      "坚持中国特色社会主义道路",
      "坚持以人民为中心的发展思想",
      "坚持深化改革开放",
      "坚持发扬斗争精神",
    ],
  },
  {
    number: "2",
    kicker: "两个都要",
    title: "既要绿水青山，又要金山银山",
    lines: ["把生态价值与发展价值放在同一张蓝图中。"],
  },
  {
    number: "0",
    kicker: "零容忍",
    title: "对违法犯罪零容忍",
    lines: ["守住公平正义底线，让秩序成为安全感的来源。"],
  },
  {
    number: "1",
    kicker: "一个原则",
    title: "坚持一个中国原则",
    lines: ["原则清晰，立场坚定。"],
  },
  {
    number: "3",
    kicker: "三个代表",
    title: "代表中国先进生产力、先进文化、最广大人民根本利益",
    lines: [
      "代表中国先进生产力的发展要求",
      "代表中国先进文化的前进方向",
      "代表中国最广大人民的根本利益",
    ],
  },
  {
    number: "1",
    kicker: "一个共识",
    title: "九二共识",
    lines: ["以共识凝聚方向，以方向连接未来。"],
  },
  {
    number: "4",
    kicker: "四个意识",
    title: "核心意识、政治意识、大局意识、看齐意识",
    lines: ["核心意识", "政治意识", "大局意识", "看齐意识"],
  },
];

const tiles = [...document.querySelectorAll(".digit-tile")];
const decodeNumber = document.querySelector("#decode-number");
const decodeKicker = document.querySelector("#decode-kicker");
const decodeTitle = document.querySelector("#decode-title");
const decodeList = document.querySelector("#decode-list");
const pulseButton = document.querySelector("#pulse-button");

function renderDecode(index) {
  const item = decodeItems[index];
  decodeNumber.textContent = item.number;
  decodeKicker.textContent = item.kicker;
  decodeTitle.textContent = item.title;
  decodeList.replaceChildren(
    ...item.lines.map((line) => {
      const li = document.createElement("li");
      li.textContent = line;
      return li;
    }),
  );

  tiles.forEach((tile, tileIndex) => {
    tile.classList.toggle("active", tileIndex === index);
  });
}

tiles.forEach((tile) => {
  tile.addEventListener("click", () => {
    renderDecode(Number(tile.dataset.index));
    burstFromElement(tile, 14);
  });
});

function burstFromElement(element, count = 22) {
  const rect = element.getBoundingClientRect();
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;

  for (let i = 0; i < count; i += 1) {
    const spark = document.createElement("span");
    const angle = (Math.PI * 2 * i) / count;
    const distance = 48 + Math.random() * 72;

    spark.className = "spark";
    spark.style.left = `${originX}px`;
    spark.style.top = `${originY}px`;
    spark.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
    spark.style.setProperty("--y", `${Math.sin(angle) * distance}px`);
    document.body.appendChild(spark);
    spark.addEventListener("animationend", () => spark.remove());
  }
}

pulseButton.addEventListener("click", () => {
  burstFromElement(pulseButton, 34);
  tiles.forEach((tile, index) => {
    setTimeout(() => {
      renderDecode(index);
      burstFromElement(tile, 8);
    }, index * 150);
  });
});

renderDecode(0);

const canvas = document.querySelector("#starfield");
const context = canvas.getContext("2d");
let width = 0;
let height = 0;
let stars = [];
let rafId = 0;

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.floor(width * ratio);
  canvas.height = Math.floor(height * ratio);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);

  const starCount = Math.min(160, Math.max(78, Math.floor((width * height) / 9000)));
  stars = Array.from({ length: starCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: 0.8 + Math.random() * 2.2,
    speed: 0.15 + Math.random() * 0.5,
    glow: 0.2 + Math.random() * 0.8,
  }));
}

function drawDigitConstellation(time) {
  const text = "5201314";
  const fontSize = Math.min(width / 5.8, height / 4.8, 150);
  context.save();
  context.globalAlpha = 0.1 + Math.sin(time / 900) * 0.03;
  context.font = `950 ${fontSize}px Arial, sans-serif`;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.strokeStyle = "#ffd36d";
  context.lineWidth = 2;
  context.strokeText(text, width / 2, height / 2 + fontSize * 0.25);
  context.restore();
}

function tick(time = 0) {
  context.clearRect(0, 0, width, height);

  const gradient = context.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, "rgba(255, 211, 109, 0.12)");
  gradient.addColorStop(1, "rgba(255, 247, 231, 0.02)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, width, height);

  stars.forEach((star, index) => {
    star.y += star.speed;
    star.x += Math.sin(time / 900 + index) * 0.08;

    if (star.y > height + 8) {
      star.y = -8;
      star.x = Math.random() * width;
    }

    context.beginPath();
    context.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    context.fillStyle = `rgba(255, 231, 160, ${0.26 + star.glow * 0.42})`;
    context.fill();
  });

  for (let i = 0; i < stars.length; i += 1) {
    for (let j = i + 1; j < stars.length; j += 1) {
      const first = stars[i];
      const second = stars[j];
      const distance = Math.hypot(first.x - second.x, first.y - second.y);

      if (distance < 96) {
        context.beginPath();
        context.moveTo(first.x, first.y);
        context.lineTo(second.x, second.y);
        context.strokeStyle = `rgba(255, 211, 109, ${0.12 * (1 - distance / 96)})`;
        context.lineWidth = 1;
        context.stroke();
      }
    }
  }

  drawDigitConstellation(time);
  rafId = requestAnimationFrame(tick);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
tick();

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    cancelAnimationFrame(rafId);
  } else {
    tick();
  }
});
