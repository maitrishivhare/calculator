// ── Theme Switcher ──────────────────────────────────────────────
function setTheme(cls, btn) {
  document.body.className = cls;
  document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// ── Calculator State ────────────────────────────────────────────
const state = {
  current: '0',
  previous: null,
  operator: null,
  justEvaled: false
};

const disp = document.getElementById('display');
const expr = document.getElementById('expression');

// ── Render Display ──────────────────────────────────────────────
function render(val, err = false) {
  let s = val;
  if (!err && String(val).includes('.')) {
    const f = parseFloat(val);
    if (String(f).length > 12) s = f.toPrecision(9);
  }
  disp.textContent = s;
  disp.className = err ? 'error' : '';
}

// ── Flash Animation ─────────────────────────────────────────────
function flash() {
  disp.classList.add('flash');
  setTimeout(() => disp.classList.remove('flash'), 200);
}

// ── Input Number ────────────────────────────────────────────────
function inputNum(d) {
  if (state.justEvaled) {
    state.current = d;
    expr.textContent = '';
    state.justEvaled = false;
  } else if (state.current === '0' && d !== '.') {
    state.current = d;
  } else if (state.current.length < 12) {
    state.current += d;
  }
  render(state.current);
}

// ── Input Decimal ───────────────────────────────────────────────
function inputDec() {
  if (state.justEvaled) {
    state.current = '0.';
    state.justEvaled = false;
  }
  if (!state.current.includes('.')) state.current += '.';
  render(state.current);
}

// ── Input Operator ──────────────────────────────────────────────
function inputOp(op) {
  if (state.operator && !state.justEvaled) calc(false);
  state.previous = state.current;
  state.operator = op;
  state.justEvaled = true;
  expr.textContent = `${state.previous} ${op}`;
}

// ── Calculate Result ────────────────────────────────────────────
function calc(final = true) {
  if (!state.operator || state.previous === null) return;

  const a = parseFloat(state.previous);
  const b = parseFloat(state.current);
  let r;

  if (final) {
    expr.textContent = `${state.previous} ${state.operator} ${state.current} =`;
  }

  switch (state.operator) {
    case '+': r = a + b; break;
    case '−': r = a - b; break;
    case '×': r = a * b; break;
    case '÷':
      if (b === 0) {
        render('ERROR', true);
        state.previous = null;
        state.operator = null;
        state.justEvaled = false;
        return;
      }
      r = a / b;
      break;
  }

  state.current = String(r);
  state.previous = null;
  state.operator = null;
  state.justEvaled = true;
  render(state.current);
  if (final) flash();
}

// ── Clear All ───────────────────────────────────────────────────
function clearAll() {
  Object.assign(state, {
    current: '0',
    previous: null,
    operator: null,
    justEvaled: false
  });
  render('0');
  expr.textContent = '';
}

// ── Toggle Sign ─────────────────────────────────────────────────
function sign() {
  if (state.current === '0') return;
  state.current = state.current.startsWith('-')
    ? state.current.slice(1)
    : '-' + state.current;
  render(state.current);
}

// ── Percentage ──────────────────────────────────────────────────
function pct() {
  state.current = String(
    state.previous
      ? parseFloat(state.previous) * parseFloat(state.current) / 100
      : parseFloat(state.current) / 100
  );
  render(state.current);
}

// ── Button Click Events (Event Delegation) ──────────────────────
document.querySelector('.btn-grid').addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn) return;

  const { action, value } = btn.dataset;

  const actions = {
    number:   () => inputNum(value),
    decimal:  inputDec,
    operator: () => inputOp(value),
    equals:   calc,
    clear:    clearAll,
    sign:     sign,
    percent:  pct
  };

  actions[action]?.();
});

// ── Keyboard Support ────────────────────────────────────────────
const keyMap = {
  '0': '0', '1': '1', '2': '2', '3': '3', '4': '4',
  '5': '5', '6': '6', '7': '7', '8': '8', '9': '9',
  '.': '.',
  '+': '+',
  '-': '−',
  '*': '×',
  '/': '÷',
  'Enter': '=',
  '=': '=',
  'Escape': 'clear',
  'Backspace': 'back',
  '%': '%'
};

document.addEventListener('keydown', e => {
  const k = keyMap[e.key];
  if (!k) return;
  e.preventDefault();

  if ('0123456789'.includes(k))        inputNum(k);
  else if (k === '.')                  inputDec();
  else if (['+','−','×','÷'].includes(k)) inputOp(k);
  else if (k === '=')                  calc();
  else if (k === 'clear')              clearAll();
  else if (k === 'back') {
    state.current = state.current.length > 1
      ? state.current.slice(0, -1)
      : '0';
    render(state.current);
  }
  else if (k === '%') pct();
});