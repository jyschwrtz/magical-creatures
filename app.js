const STORAGE_KEY = "magical-creature-collection-v1";

const defaultCreature = {
  shape: "round",
  color: "#9c7af2",
  colorName: "Lavender",
  pattern: "none",
  wings: "butterfly",
  eyes: "bright",
  eyeCount: "two",
  ears: "pointy",
  magic: "sparkle",
  horns: "double",
  accessory: "none",
  clothes: "none",
  legs: "two",
  arms: "two",
  tail: "star",
  tailCount: "one",
  hair: "tuft",
  hairLength: "short",
  hairColor: "#594279",
  hairColorName: "Plum",
  mouth: "smile",
};

const creature = { ...defaultCreature };

const shapePaths = {
  round: "M180 105 C245 105 273 151 267 216 C261 278 222 302 180 302 C138 302 99 278 93 216 C87 151 115 105 180 105 Z",
  tall: "M180 75 C229 75 250 121 247 214 C244 288 220 315 180 315 C140 315 116 288 113 214 C110 121 131 75 180 75 Z",
  puff: "M180 103 C197 103 209 113 215 127 C239 116 260 132 259 155 C281 167 280 195 264 209 C276 235 260 258 238 259 C230 287 203 295 182 282 C163 302 135 293 129 272 C103 275 88 254 98 232 C77 214 82 187 101 174 C94 149 111 129 135 133 C144 111 161 101 180 103 Z",
};

const torsoPaths = {
  round: "M150 209 C140 222 127 230 120 249 C110 276 117 301 139 313 C161 326 199 326 221 313 C243 301 250 276 240 249 C233 230 220 222 210 209 C193 218 167 218 150 209 Z",
  tall: "M158 208 C150 221 143 234 141 251 C136 278 138 302 143 319 C166 327 194 327 217 319 C222 302 224 278 219 251 C217 234 210 221 202 208 C188 217 172 217 158 208 Z",
  puff: "M150 209 C135 216 129 228 121 239 C106 242 103 261 113 270 C104 285 112 302 128 304 C132 320 151 326 166 319 C177 330 198 328 205 318 C223 324 240 314 239 300 C255 291 252 273 242 265 C251 248 240 231 225 231 C219 217 202 214 190 222 C178 213 163 212 150 209 Z",
};

const clothesTransforms = {
  round: "translate(0 0)",
  tall: "translate(180 0) scale(.68 1) translate(-180 0)",
  puff: "translate(180 0) scale(1.08 1) translate(-180 0)",
};

const wingPaths = {
  butterfly: {
    left: "M119 196 C71 142 47 164 62 205 C71 229 99 233 123 217 C96 251 114 275 137 253 C153 237 147 214 135 202 Z",
    right: "M241 196 C289 142 313 164 298 205 C289 229 261 233 237 217 C264 251 246 275 223 253 C207 237 213 214 225 202 Z",
  },
  dragon: {
    left: "M128 190 L55 144 L75 209 L52 227 L118 230 L137 211 Z",
    right: "M232 190 L305 144 L285 209 L308 227 L242 230 L223 211 Z",
  },
};

const bodyPath = document.querySelector("#body-shape");
const torsoPath = document.querySelector("#torso-shape");
const legsGroup = document.querySelector("#legs-art");
const armsGroup = document.querySelector("#arms-art");
const wingGroup = document.querySelector("#wings-art");
const eyesArt = document.querySelector("#eyes-art");
const patternGroup = document.querySelector("#pattern-art");
const accessoryGroup = document.querySelector("#accessory-art");
const clothesGroup = document.querySelector("#clothes-art");
const clothesFitGroup = document.querySelector("#clothes-fit");
const earsGroup = document.querySelector("#ears-art");
const magicGroup = document.querySelector("#magic-art");
const hornsGroup = document.querySelector("#horns-art");
const tailGroup = document.querySelector("#tail-art");
const hairGroup = document.querySelector("#hair-art");
const mouthGroup = document.querySelector("#mouth-art");
const brightEyes = document.querySelector("#bright-eyes");
const sleepyEyes = document.querySelector("#sleepy-eyes");
const closedEyes = document.querySelector("#closed-eyes");
const nameInput = document.querySelector("#creature-name");
const previewName = document.querySelector("#preview-name");
const creatureTitle = document.querySelector("#creature-title");
const creatureDescription = document.querySelector("#creature-description");
const collectionElement = document.querySelector("#creature-collection");
const collectionCount = document.querySelector("#collection-count");
const message = document.querySelector("#creator-message");
const randomizeButton = document.querySelector("#randomize-creature");

function updatePreview() {
  bodyPath.setAttribute("d", shapePaths[creature.shape]);
  torsoPath.setAttribute("d", torsoPaths[creature.shape]);
  clothesFitGroup.setAttribute("transform", clothesTransforms[creature.shape]);
  setVariantClass(bodyPath, "body", creature.shape);
  setVariantClass(legsGroup, "legs", creature.legs);
  setVariantClass(armsGroup, "arms", creature.arms);
  setVariantClass(eyesArt, "eye-count", creature.eyeCount);
  setVariantClass(tailGroup, "tails", creature.tailCount);
  setVariantClass(patternGroup, "pattern", creature.pattern);
  setVariantClass(accessoryGroup, "accessory", creature.accessory);
  setVariantClass(clothesGroup, "clothes", creature.clothes);
  document.documentElement.style.setProperty("--creature-color", creature.color);
  document.documentElement.style.setProperty("--hair-color", creature.hairColor);
  setVariantClass(wingGroup, "wings", creature.wings);
  setVariantClass(earsGroup, "ears", creature.ears);
  setVariantClass(magicGroup, "magic", creature.magic);
  setVariantClass(hornsGroup, "horns", creature.horns);
  setVariantClass(tailGroup, "tail", creature.tail);
  setVariantClass(hairGroup, "hair", creature.hair);
  setVariantClass(hairGroup, "hair-length", creature.hairLength);
  setVariantClass(mouthGroup, "mouth", creature.mouth);

  if (creature.wings !== "none") {
    document.querySelector(".wing-left").setAttribute("d", wingPaths[creature.wings].left);
    document.querySelector(".wing-right").setAttribute("d", wingPaths[creature.wings].right);
  }

  brightEyes.style.display = creature.eyes === "bright" ? "inline" : "none";
  sleepyEyes.style.display = creature.eyes === "sleepy" ? "inline" : "none";
  closedEyes.style.display = creature.eyes === "closed" ? "inline" : "none";

  const name = nameInput.value.trim() || "Your new friend";
  const hornDescription = {
    none: "no horns",
    single: "one horn",
    double: "two horns",
  }[creature.horns];
  const mouthDescription = {
    smile: "a smile",
    fangs: "fangs",
    tongue: "a tongue-out mouth",
  }[creature.mouth];
  const legDescription = creature.legs === "four" ? "four legs" : "two legs";
  const armDescription = creature.arms === "four" ? "four arms" : "two arms";
  const eyeCountDescription = `${creature.eyeCount === "four" ? "four" : "two"} ${creature.eyes} eyes`;
  const tailCountDescription = creature.tail === "none" ? "no tail" : `${creature.tailCount === "two" ? "two" : "one"} ${creature.tail} tail${creature.tailCount === "two" ? "s" : ""}`;
  previewName.textContent = name;
  creatureTitle.textContent = name;
  const hairDescription = creature.hair === "none" ? "no hair" : `${creature.hairLength} ${creature.hair} ${creature.hairColorName.toLowerCase()} hair`;
  const patternDescription = {
    none: "no pattern",
    spots: "spots",
    stars: "star markings",
  }[creature.pattern];
  const accessoryDescription = {
    none: "no accessory",
    crown: "wearing a crown",
    glasses: "wearing glasses",
  }[creature.accessory];
  const clothesDescription = {
    none: "no clothes",
    shirt: "wearing a T-shirt",
    robe: "wearing a wizard robe",
    tutu: "wearing a tutu",
    banana: "wearing a banana suit",
  }[creature.clothes];
  creatureDescription.textContent = `${creature.shape} ${creature.colorName.toLowerCase()} creature with ${legDescription}, ${armDescription}, ${creature.wings === "none" ? "no wings" : `${creature.wings} wings`}, ${eyeCountDescription}, ${creature.ears} ears, ${creature.magic} magic, ${hornDescription}, ${tailCountDescription}, ${hairDescription}, ${patternDescription}, ${accessoryDescription}, ${clothesDescription}, and ${mouthDescription}.`;
}

function setVariantClass(element, prefix, value) {
  [...element.classList].filter((className) => className.startsWith(`${prefix}-`)).forEach((className) => {
    element.classList.remove(className);
  });
  element.classList.add(`${prefix}-${value}`);
}

function updateChoices(choice, value) {
  document.querySelectorAll(`[data-choice="${choice}"]`).forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.value === value));
  });
}

function applyChoice(button) {
  const { choice, value } = button.dataset;

  if (choice === "color") {
    creature.color = value;
    creature.colorName = button.dataset.colorName;
  } else if (choice === "hairColor") {
    creature.hairColor = value;
    creature.hairColorName = button.dataset.colorName;
  } else {
    creature[choice] = value;
  }

  updateChoices(choice, value);
}

function loadCollection() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];

    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) throw new Error("Saved creature collection is not a list.");

    return parsed.filter((item) =>
      item &&
      typeof item.id === "string" &&
      typeof item.name === "string" &&
      Object.hasOwn(shapePaths, item.shape) &&
      typeof item.color === "string" &&
      typeof item.colorName === "string" &&
      (item.pattern === undefined || ["none", "spots", "stars"].includes(item.pattern)) &&
      ["none", "butterfly", "dragon"].includes(item.wings) &&
      ["bright", "sleepy", "closed"].includes(item.eyes) &&
      (item.ears === undefined || ["pointy", "round", "floppy"].includes(item.ears)) &&
      (item.magic === undefined || ["sparkle", "fire", "water"].includes(item.magic)) &&
      (item.horns === undefined || ["none", "single", "double"].includes(item.horns)) &&
      (item.accessory === undefined || ["none", "crown", "glasses"].includes(item.accessory)) &&
      (item.clothes === undefined || ["none", "shirt", "robe", "tutu", "banana"].includes(item.clothes)) &&
      (item.legs === undefined || ["two", "four"].includes(item.legs)) &&
      (item.arms === undefined || ["two", "four"].includes(item.arms)) &&
      (item.eyeCount === undefined || ["two", "four"].includes(item.eyeCount)) &&
      (item.tail === undefined || ["none", "star", "fluffy"].includes(item.tail)) &&
      (item.tailCount === undefined || ["one", "two"].includes(item.tailCount)) &&
      (item.hair === undefined || ["none", "tuft", "curls", "mohawk", "short", "long"].includes(item.hair)) &&
      (item.hairLength === undefined || ["short", "long"].includes(item.hairLength)) &&
      (item.hairColor === undefined || /^#[0-9a-f]{6}$/i.test(item.hairColor)) &&
      (item.hairColorName === undefined || typeof item.hairColorName === "string") &&
      (item.mouth === undefined || ["smile", "fangs", "tongue"].includes(item.mouth))
    ).map((item) => ({ ...defaultCreature, ...item }));
  } catch (error) {
    message.textContent = "I couldn't read the saved creatures in this browser.";
    console.error("Could not load saved creatures:", error);
    return [];
  }
}

let collection = loadCollection();

function saveCollection() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(collection));
    return true;
  } catch (error) {
    message.textContent = "This browser couldn't save your creature. Check its storage settings and try again.";
    console.error("Could not save creature collection:", error);
    return false;
  }
}

function renderCollection() {
  collectionElement.replaceChildren();
  collectionCount.textContent = `${collection.length} ${collection.length === 1 ? "creature" : "creatures"}`;

  if (collection.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-collection";
    empty.textContent = "Your collection is waiting for its first magical friend!";
    collectionElement.append(empty);
    return;
  }

  collection.forEach((savedCreature) => {
    const card = document.createElement("article");
    card.className = "creature-card";

    const avatar = document.createElement("span");
    avatar.className = "mini-creature";
    avatar.style.backgroundColor = savedCreature.color;
    avatar.setAttribute("aria-hidden", "true");

    const details = document.createElement("div");
    details.className = "creature-card-info";

    const name = document.createElement("span");
    name.className = "creature-card-name";
    name.textContent = savedCreature.name;

    const summary = document.createElement("span");
    summary.className = "creature-card-details";
    const hairSummary = savedCreature.hair === "none" ? "No hair" : `${savedCreature.hairColorName} hair`;
    summary.textContent = `${capitalize(savedCreature.shape)} · ${savedCreature.colorName} · ${capitalize(savedCreature.magic)} magic · ${hairSummary}`;
    details.append(name, summary);

    const deleteButton = document.createElement("button");
    deleteButton.className = "collection-action collection-delete";
    deleteButton.type = "button";
    deleteButton.textContent = "Remove";
    deleteButton.setAttribute("aria-label", `Remove ${savedCreature.name}`);
    deleteButton.addEventListener("click", () => removeCreature(savedCreature.id));

    const openButton = document.createElement("button");
    openButton.className = "creature-card-open";
    openButton.type = "button";
    openButton.setAttribute("aria-label", `Open ${savedCreature.name}`);
    openButton.addEventListener("click", () => loadCreature(savedCreature));
    openButton.append(avatar, details);

    card.append(openButton, deleteButton);
    collectionElement.append(card);
  });
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function loadCreature(savedCreature) {
  Object.assign(creature, savedCreature);
  nameInput.value = savedCreature.name;
  updateChoices("shape", creature.shape);
  updateChoices("color", creature.color);
  updateChoices("pattern", creature.pattern);
  updateChoices("wings", creature.wings);
  updateChoices("eyes", creature.eyes);
  updateChoices("ears", creature.ears);
  updateChoices("magic", creature.magic);
  updateChoices("horns", creature.horns);
  updateChoices("accessory", creature.accessory);
  updateChoices("clothes", creature.clothes);
  updateChoices("legs", creature.legs);
  updateChoices("arms", creature.arms);
  updateChoices("eyeCount", creature.eyeCount);
  updateChoices("tail", creature.tail);
  updateChoices("tailCount", creature.tailCount);
  updateChoices("hair", creature.hair);
  updateChoices("hairLength", creature.hairLength);
  updateChoices("hairColor", creature.hairColor);
  updateChoices("mouth", creature.mouth);
  updatePreview();
  message.textContent = `${savedCreature.name} is ready for more magic!`;
}

function removeCreature(id) {
  const previousCollection = collection;
  collection = collection.filter((item) => item.id !== id);
  if (!saveCollection()) {
    collection = previousCollection;
    return;
  }
  message.textContent = "Creature removed from your collection.";
  renderCollection();
}

document.querySelectorAll("[data-choice]").forEach((button) => {
  button.addEventListener("click", () => {
    applyChoice(button);
    updatePreview();
    message.textContent = "";
  });
});

randomizeButton.addEventListener("click", () => {
  const choices = new Map();
  document.querySelectorAll("[data-choice]").forEach((button) => {
    const choiceButtons = choices.get(button.dataset.choice) || [];
    choiceButtons.push(button);
    choices.set(button.dataset.choice, choiceButtons);
  });

  choices.forEach((choiceButtons) => {
    const randomButton = choiceButtons[Math.floor(Math.random() * choiceButtons.length)];
    applyChoice(randomButton);
  });

  updatePreview();
  message.textContent = "Your creature got a magical makeover!";
});

nameInput.addEventListener("input", () => {
  updatePreview();
  message.textContent = "";
});

document.querySelector("#save-creature").addEventListener("click", () => {
  const name = nameInput.value.trim();
  if (!name) {
    message.textContent = "Give your creature a name first!";
    nameInput.focus();
    return;
  }

  collection.unshift({
    ...creature,
    id: crypto.randomUUID(),
    name,
  });

  if (!saveCollection()) {
    collection.shift();
    return;
  }

  renderCollection();
  nameInput.value = "";
  updatePreview();
  message.textContent = `${name} has been saved to your collection!`;
});

updatePreview();
renderCollection();
