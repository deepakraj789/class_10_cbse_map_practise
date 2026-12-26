'use strict';

/*
 * Shared quiz engine for each chapter. Chapter data and map coordinates live
 * in js/data/; edit those files rather than this one.
 */
const CHAPTERS = {
  nationalism: {
    title: 'Nationalism in India',
    eyebrow: 'CLASS 10 · HISTORY',
    questionLabel: 'LOCATE THIS PLACE',
    places: window.NATIONALISM_PLACES
  },
  dams: {
    title: 'Dams',
    eyebrow: 'CLASS 10 · GEOGRAPHY · WATER RESOURCES',
    questionLabel: 'LOCATE THIS DAM',
    places: window.DAM_PLACES
  },
  minerals: {
    title: 'Minerals · Iron Ore Mines',
    eyebrow: 'CLASS 10 · GEOGRAPHY · MINERALS AND ENERGY RESOURCES',
    questionLabel: 'IDENTIFY THIS IRON ORE MINE',
    places: window.IRON_ORE_MINE_PLACES
  },
  'coal-mines': {
    title: 'Coal Mines',
    eyebrow: 'CLASS 10 · GEOGRAPHY · MINERALS AND ENERGY RESOURCES',
    questionLabel: 'IDENTIFY THIS COAL MINE',
    places: window.COAL_MINE_PLACES
  },
  'oil-fields': {
    title: 'Oil Fields',
    eyebrow: 'CLASS 10 · GEOGRAPHY · MINERALS AND ENERGY RESOURCES',
    questionLabel: 'IDENTIFY THIS OIL FIELD',
    places: window.OIL_FIELD_PLACES
  },
  thermal: {
    title: 'Power Plants · Thermal',
    eyebrow: 'CLASS 10 · GEOGRAPHY · POWER PLANTS',
    questionLabel: 'LOCATE THIS THERMAL POWER PLANT',
    places: window.THERMAL_POWER_PLANT_PLACES
  },
  nuclear: {
    title: 'Power Plants · Nuclear',
    eyebrow: 'CLASS 10 · GEOGRAPHY · POWER PLANTS',
    questionLabel: 'LOCATE THIS NUCLEAR POWER PLANT',
    places: window.NUCLEAR_POWER_PLANT_PLACES
  }
};

for (const [key, chapter] of Object.entries(CHAPTERS)) {
  if (!Array.isArray(chapter.places) || chapter.places.length === 0) {
    throw new Error(`${key} data file must define at least one map place.`);
  }
  for (const place of chapter.places) {
    if (!place.id || !place.name || !Number.isFinite(place.x) || !Number.isFinite(place.y)) {
      throw new Error(`Invalid map point in chapter: ${key}`);
    }
    if (place.x < 0 || place.x > 100 || place.y < 0 || place.y > 100) {
      throw new Error(`Map point coordinates must be percentages between 0 and 100: ${place.id}`);
    }
  }
}

const state = {
  order: [],
  index: 0,
  correctCount: 0,
  answered: false,
  complete: false,
  selectedId: null
};

const $ = (selector) => document.querySelector(selector);
const homeView = $('#homeView');
const chapterView = $('#chapterView');
const chapterEyebrow = $('#chapterEyebrow');
const chapterTitle = $('#chapterTitle');
const mapViewport = $('#mapViewport');
const mapWorld = $('#mapWorld');
const mapPoints = $('#mapPoints');
const questionLabel = $('#questionLabel');
const questionProgress = $('#questionProgress');
const questionTitle = $('#questionTitle');
const feedback = $('#feedback');
const confirmButton = $('#confirmButton');
const nextButton = $('#nextButton');
const correctAudio = $('#correctAudio');
const wrongAudio = $('#wrongAudio');
const backButton = $('#backButton');
const immersiveButton = $('#immersiveButton');
const immersiveButtonLabel = $('#immersiveButtonLabel');

let activeChapter = null;
let activePlaces = [];
let lastOpenedTile = null;

const view = { scale: 1, x: 0, y: 0 };
const pointers = new Map();
let gesture = null;
let pinch = null;

function shuffled(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function currentPlace() {
  return activePlaces.find((place) => place.id === state.order[state.index]);
}

function renderPoints() {
  mapPoints.replaceChildren();

  activePlaces.forEach((place, index) => {
    const point = document.createElement('button');
    point.type = 'button';
    point.className = 'map-point';
    point.dataset.placeId = place.id;
    point.style.setProperty('--x', `${place.x}%`);
    point.style.setProperty('--y', `${place.y}%`);
    point.setAttribute('aria-label', `Select map point ${index + 1}`);
    point.title = `Map point ${index + 1}`;
    point.addEventListener('click', (event) => {
      // Pointer selections are handled on pointerup so the same gesture can pan.
      // detail === 0 is a keyboard-generated click.
      if (event.detail === 0) choosePoint(place);
    });
    mapPoints.appendChild(point);
  });
}

function renderQuestion() {
  const total = activePlaces.length;
  if (state.complete) {
    questionLabel.textContent = 'ROUND COMPLETE';
    questionProgress.innerHTML = `${String(total).padStart(2, '0')} <i>/</i> ${String(total).padStart(2, '0')}`;
    questionTitle.textContent = 'Well done';
    feedback.textContent = `${state.correctCount} of ${total} correct.`;
    feedback.className = 'feedback good';
    confirmButton.hidden = true;
    nextButton.hidden = false;
    nextButton.textContent = 'Practice again ↻';
    return;
  }

  const place = currentPlace();
  questionLabel.textContent = activeChapter.questionLabel;
  questionProgress.innerHTML = `${String(state.index + 1).padStart(2, '0')} <i>/</i> ${String(total).padStart(2, '0')}`;
  questionTitle.textContent = place.name;
  feedback.textContent = 'Select a point, then confirm your answer.';
  feedback.className = 'feedback';
  confirmButton.hidden = true;
  nextButton.hidden = true;
  nextButton.textContent = 'Next →';
}

function showSelectedMarker(placeId) {
  if (state.selectedId) {
    const previous = mapPoints.querySelector(`[data-place-id="${state.selectedId}"]`);
    if (previous) {
      previous.classList.remove('selected');
      previous.querySelector('.selection-image')?.remove();
    }
  }

  state.selectedId = placeId;
  const point = mapPoints.querySelector(`[data-place-id="${placeId}"]`);
  if (!point) return;

  point.classList.add('selected');
  const marker = document.createElement('img');
  marker.className = 'selection-image';
  marker.src = 'assets/images/select_item.png';
  marker.alt = '';
  marker.setAttribute('aria-hidden', 'true');
  marker.draggable = false;
  point.appendChild(marker);
}

function choosePoint(selectedPlace) {
  // A selection is provisional until the student confirms it.
  // Once confirmed, the answer is locked and cannot be changed.
  if (state.answered || state.complete) return;

  showSelectedMarker(selectedPlace.id);
  feedback.textContent = 'Point selected. Confirm your answer.';
  feedback.className = 'feedback';
  confirmButton.hidden = false;
  nextButton.hidden = true;
}

function playFeedbackSound(isCorrect) {
  const audio = isCorrect ? correctAudio : wrongAudio;
  if (!audio) return;

  // play() is triggered directly by the Confirm button gesture.
  try {
    audio.pause();
    audio.currentTime = 0;
    const playback = audio.play();
    if (playback && typeof playback.catch === 'function') {
      playback.catch((error) => {
        console.warn(`Could not play ${isCorrect ? 'correct.mp3' : 'wrong.mp3'}.`, error);
      });
    }
  } catch (error) {
    console.warn('Feedback audio could not be played.', error);
  }
}

function confirmAnswer() {
  if (state.answered || state.complete || !state.selectedId) return;

  // One confirmed attempt per question. No second guess is accepted.
  state.answered = true;
  const answer = currentPlace();
  const isCorrect = state.selectedId === answer.id;

  mapPoints.querySelectorAll('.map-point').forEach((point) => {
    point.disabled = true;
    const place = activePlaces.find((item) => item.id === point.dataset.placeId);
    if (place) {
      point.setAttribute('aria-label', `${place.name}${place.id === state.selectedId ? ', your answer' : ''}`);
    }
  });

  confirmButton.hidden = true;
  nextButton.hidden = false;
  playFeedbackSound(isCorrect);

  if (isCorrect) {
    state.correctCount += 1;
    feedback.textContent = `Correct · ${answer.location}`;
    feedback.className = 'feedback good';
  } else {
    feedback.textContent = `Incorrect · Correct answer: ${answer.name} (${answer.location})`;
    feedback.className = 'feedback wrong';
  }
}

function nextQuestion() {
  if (state.complete) {
    startRound();
    return;
  }

  state.index += 1;
  state.answered = false;
  state.selectedId = null;

  if (state.index >= state.order.length) {
    state.complete = true;
    renderQuestion();
    return;
  }

  renderQuestion();
  renderPoints();
}

function startRound() {
  state.order = shuffled(activePlaces.map((place) => place.id));
  state.index = 0;
  state.correctCount = 0;
  state.answered = false;
  state.complete = false;
  state.selectedId = null;
  resetView();
  renderQuestion();
  renderPoints();
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function constrainView() {
  const rect = mapViewport.getBoundingClientRect();
  const maxX = rect.width * (view.scale - 1) / 2;
  const maxY = rect.height * (view.scale - 1) / 2;
  view.x = clamp(view.x, -maxX, maxX);
  view.y = clamp(view.y, -maxY, maxY);
}

function paintView() {
  constrainView();
  mapWorld.style.transform = `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.scale})`;
}

function zoomAt(clientX, clientY, factor) {
  const rect = mapViewport.getBoundingClientRect();
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;
  const px = clientX - rect.left - centerX;
  const py = clientY - rect.top - centerY;
  const oldScale = view.scale;
  const newScale = clamp(oldScale * factor, 1, 9);
  const ratio = newScale / oldScale;

  view.x = px * (1 - ratio) + view.x * ratio;
  view.y = py * (1 - ratio) + view.y * ratio;
  view.scale = newScale;
  paintView();
}

function resetView() {
  view.scale = 1;
  view.x = 0;
  view.y = 0;
  paintView();
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function midpoint(a, b) {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

mapViewport.addEventListener('pointerdown', (event) => {
  if (event.pointerType === 'mouse' && event.button !== 0) return;
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  mapViewport.setPointerCapture(event.pointerId);

  if (pointers.size === 1) {
    gesture = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startViewX: view.x,
      startViewY: view.y,
      moved: false
    };
    pinch = null;
  } else if (pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    const mid = midpoint(a, b);
    const rect = mapViewport.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    pinch = {
      startDistance: Math.max(1, distance(a, b)),
      startScale: view.scale,
      anchorX: (mid.x - rect.left - centerX - view.x) / view.scale,
      anchorY: (mid.y - rect.top - centerY - view.y) / view.scale
    };
    gesture = null;
  }
  event.preventDefault();
});

mapViewport.addEventListener('pointermove', (event) => {
  if (!pointers.has(event.pointerId)) return;
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

  if (pointers.size >= 2 && pinch) {
    const [a, b] = [...pointers.values()];
    const mid = midpoint(a, b);
    const rect = mapViewport.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    view.scale = clamp(pinch.startScale * distance(a, b) / pinch.startDistance, 1, 9);
    view.x = mid.x - rect.left - centerX - pinch.anchorX * view.scale;
    view.y = mid.y - rect.top - centerY - pinch.anchorY * view.scale;
    paintView();
    event.preventDefault();
    return;
  }

  if (gesture && gesture.pointerId === event.pointerId) {
    const dx = event.clientX - gesture.startX;
    const dy = event.clientY - gesture.startY;
    if (Math.hypot(dx, dy) > 4) {
      gesture.moved = true;
      mapViewport.classList.add('is-dragging');
    }
    if (gesture.moved) {
      view.x = gesture.startViewX + dx;
      view.y = gesture.startViewY + dy;
      paintView();
      event.preventDefault();
    }
  }
});

function findNearestPoint(clientX, clientY) {
  let nearest = null;
  let nearestDistance = Infinity;

  mapPoints.querySelectorAll('.map-point:not(:disabled)').forEach((point) => {
    const rect = point.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const pointDistance = Math.hypot(clientX - centerX, clientY - centerY);
    if (pointDistance < nearestDistance) {
      nearestDistance = pointDistance;
      nearest = activePlaces.find((place) => place.id === point.dataset.placeId);
    }
  });

  // The screen-space limit keeps empty map taps from selecting a point.
  return nearestDistance <= 28 ? nearest : null;
}

function finishPointer(event) {
  if (!pointers.has(event.pointerId)) return;
  const endingGesture = gesture;
  const wasLastPointer = pointers.size === 1;
  pointers.delete(event.pointerId);
  mapViewport.classList.remove('is-dragging');

  if (wasLastPointer && endingGesture && endingGesture.pointerId === event.pointerId) {
    if (!endingGesture.moved) {
      const place = findNearestPoint(event.clientX, event.clientY);
      if (place) choosePoint(place);
    }
    gesture = null;
    pinch = null;
  } else if (pointers.size === 1) {
    const [remainingId, position] = [...pointers.entries()][0];
    gesture = {
      pointerId: remainingId,
      startX: position.x,
      startY: position.y,
      startViewX: view.x,
      startViewY: view.y,
      moved: true
    };
    pinch = null;
  }
}

mapViewport.addEventListener('pointerup', finishPointer);
mapViewport.addEventListener('pointercancel', finishPointer);
mapViewport.addEventListener('lostpointercapture', finishPointer);
mapViewport.addEventListener('wheel', (event) => {
  event.preventDefault();
  zoomAt(event.clientX, event.clientY, Math.exp(-event.deltaY * 0.0012));
}, { passive: false });
mapViewport.addEventListener('dblclick', (event) => {
  event.preventDefault();
  zoomAt(event.clientX, event.clientY, 1.5);
});
window.addEventListener('resize', paintView);

function updateImmersiveButton() {
  const active = chapterView.classList.contains('immersive');
  immersiveButton.setAttribute('aria-pressed', String(active));
  immersiveButtonLabel.textContent = active ? 'Exit immersive' : 'Immersive';
}

function enterChapter(chapterKey, tile) {
  const chapter = CHAPTERS[chapterKey];
  if (!chapter) return;

  activeChapter = chapter;
  activePlaces = chapter.places;
  lastOpenedTile = tile;
  chapterTitle.textContent = chapter.title;
  chapterEyebrow.textContent = chapter.eyebrow;
  chapterView.setAttribute('aria-label', `${chapter.title} map practice`);
  homeView.hidden = true;
  chapterView.hidden = false;
  startRound();
  requestAnimationFrame(() => {
    paintView();
    window.dispatchEvent(new Event('resize'));
  });
}

function exitImmersive() {
  chapterView.classList.remove('immersive');
  updateImmersiveButton();
  if (document.fullscreenElement === chapterView && document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
  requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
}

function toggleImmersive() {
  if (chapterView.classList.contains('immersive')) {
    exitImmersive();
    return;
  }

  chapterView.classList.add('immersive');
  updateImmersiveButton();
  requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));

  if (typeof chapterView.requestFullscreen === 'function') {
    try {
      const fullscreenRequest = chapterView.requestFullscreen({ navigationUI: 'hide' });
      if (fullscreenRequest && typeof fullscreenRequest.catch === 'function') {
        fullscreenRequest.catch(() => {
          // Keep the in-page immersive layout if browser fullscreen is unavailable.
        });
      }
    } catch (_) {
      // Keep the in-page immersive layout as a graceful fallback.
    }
  }
}

function returnToChapters() {
  exitImmersive();
  chapterView.hidden = true;
  homeView.hidden = false;
  requestAnimationFrame(() => lastOpenedTile?.focus());
}

document.querySelectorAll('.chapter-tile[data-chapter]').forEach((tile) => {
  tile.addEventListener('click', () => enterChapter(tile.dataset.chapter, tile));
});
backButton.addEventListener('click', returnToChapters);
immersiveButton.addEventListener('click', toggleImmersive);

document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement && chapterView.classList.contains('immersive')) {
    chapterView.classList.remove('immersive');
    updateImmersiveButton();
    requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
  }
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && chapterView.classList.contains('immersive') && !document.fullscreenElement) {
    exitImmersive();
    return;
  }
  if (event.key === 'Escape' || event.key === '0') resetView();
});

confirmButton.addEventListener('click', confirmAnswer);
nextButton.addEventListener('click', nextQuestion);
updateImmersiveButton();
