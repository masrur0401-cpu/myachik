let balls = 0;
let power = 1;
let perSec = 0;
let particleEnabled = false;

// Стоимости улучшений
let upgradePowerCost = 50;
let megaClickCost = 200;
let autoBall1Cost = 100;
let autoBall2Cost = 500;
let particleCost = 150;

// Элементы DOM
const ballEl = document.getElementById('ball');
const ballsEl = document.getElementById('balls');
const perSecEl = document.getElementById('perSec');
const particlesEl = document.getElementById('particles');

const upgradePowerBtn = document.getElementById('upgradePower');
const megaClickBtn = document.getElementById('megaClick');
const autoBall1Btn = document.getElementById('autoBall1');
const autoBall2Btn = document.getElementById('autoBall2');
const particleBtn = document.getElementById('particleEffect');

const powerCostEl = document.getElementById('powerCost');
const megaCostEl = document.getElementById('megaCost');
const auto1CostEl = document.getElementById('auto1Cost');
const auto2CostEl = document.getElementById('auto2Cost');
const particleCostEl = document.getElementById('particleCost');

// Инициализация SDK
YaGames.init().then(ysdk => {
  console.log('Yandex SDK загружен');

  // Загрузка сохранения
  ysdk.storage.getItem('ballGameState').then(result => {
    if (result && result.value) {
      const state = JSON.parse(result.value);
      balls = state.balls;
      power = state.power;
      perSec = state.perSec;
      particleEnabled = state.particleEnabled;