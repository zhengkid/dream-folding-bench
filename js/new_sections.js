/* Three figures in the look of the project page's charts, with the new entries: Gemini 4 Neon with the Antigravity harness.
   Drawn from window.FIG (data/figdata.js, written by build.py). Plain SVG, no library. Every style is an attribute of its
   element, so a figure that is written out as a file stands alone. */
(function () {
  "use strict";
  const F = window.FIG;
  const NS = "http://www.w3.org/2000/svg";
  const FONT = "Roboto, 'Helvetica Neue', Arial, sans-serif";
  const INK = "#000000", INK2 = "#1F2328", MUTED = "#6B7385", RULE = "#D9DDE4", SOFT = "#E9ECF0", SURFACE = "#FFFFFF";
  const COLOUR = F.colours, NEW = COLOUR["Antigravity"];
  const W = 860, M = 24;                                          // the width of a figure on the page, and its margin

  function n2(v) { return Number(v.toFixed(2)); }
  function svg(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs || {}) { const v = attrs[k]; e.setAttribute(k, typeof v === "number" ? n2(v) : v); }
    if (parent) parent.appendChild(e);
    return e;
  }
  /* o: size, weight, fill, anchor, halo (a surface-coloured ring behind the letters) */
  function text(parent, x, y, s, o) {
    o = o || {};
    const a = { x: x, y: y, "font-family": FONT, "font-size": o.size || 12.5, fill: o.fill || MUTED };
    if (o.weight) a["font-weight"] = o.weight;
    if (o.anchor) a["text-anchor"] = o.anchor;
    if (o.halo) { a.stroke = SURFACE; a["stroke-width"] = 4; a["stroke-linejoin"] = "round"; a["paint-order"] = "stroke"; }
    const t = svg("text", a, parent);
    if (s !== null && s !== undefined) t.textContent = s;
    return t;
  }
  function span(parent, s, o) {
    const t = svg("tspan", {}, parent);
    if (o && o.weight) t.setAttribute("font-weight", o.weight);
    if (o && o.fill) t.setAttribute("fill", o.fill);
    if (o && o.size) t.setAttribute("font-size", o.size);
    t.textContent = s;
    return t;
  }
  function width(s, str, o) { const t = text(s, 0, -100, str, o); const w = t.getComputedTextLength(); s.removeChild(t); return w; }
  /* a number as the page prints it */
  function fx(v, d) { return Number(v).toFixed(d); }
  function signed(v) { return (v < 0 ? "−" : "+") + Math.abs(v).toFixed(1); }

  function figure(host, id, label) {
    while (host.firstChild) host.removeChild(host.firstChild);
    const s = svg("svg", { xmlns: NS, id: id + "-svg", role: "img", "aria-label": label }, host);
    s.style.display = "block";
    const bg = svg("rect", { x: 0, y: 0, width: W, height: 10, fill: SURFACE }, s);
    return { s: s, done: function (H) { H = Math.ceil(H); bg.setAttribute("height", H); s.setAttribute("viewBox", "0 0 " + W + " " + H); s.setAttribute("width", W); s.setAttribute("height", H); } };
  }

  /* the heading, one line under it, and the key: returns the y below them */
  function header(s, title, subtitle, items) {
    text(s, M, M + 14, title, { size: 16, weight: 700, fill: INK });
    text(s, M, M + 35, subtitle, { size: 12.5, fill: MUTED });
    let x = M, y = M + 62;
    items.forEach(function (it) {
      const w = width(s, it.label, { size: 12.5 }), mark = it.kind === "dash" || it.kind === "arrow" ? 24 : 12, need = mark + 7 + w;
      if (x > M && x + need > W - M) { x = M; y += 22; }
      const c = it.colour;
      if (it.kind === "box") svg("rect", { x: x, y: y - 10.5, width: 12, height: 12, rx: 2, fill: c }, s);
      else if (it.kind === "dash") svg("line", { x1: x, x2: x + mark, y1: y - 4.5, y2: y - 4.5, stroke: c, "stroke-width": it.thin ? 1.5 : 2, "stroke-dasharray": "5 4" }, s);
      else if (it.kind === "ring") svg("circle", { cx: x + 6, cy: y - 4.5, r: 4.75, fill: SURFACE, stroke: c, "stroke-width": 2.5 }, s);
      else if (it.kind === "dot") svg("circle", { cx: x + 6, cy: y - 4.5, r: 6, fill: c }, s);
      else if (it.kind === "diamond") diamond(s, x + 6, y - 4.5, 6, c);
      else if (it.kind === "tick") [2.5, 6, 9.5].forEach(function (d, i) { svg("line", { x1: x + d, x2: x + d, y1: y - 9.5, y2: y + 0.5, stroke: i < 2 ? COLOUR["Gemini CLI"] : NEW, "stroke-width": 1.6 }, s); });
      text(s, x + mark + 7, y, it.label, { size: 12.5, fill: INK2 });
      x += need + 22;
    });
    return y + 10;
  }
  function diamond(s, x, y, r, fill) { return svg("path", { d: "M" + n2(x) + "," + n2(y - r) + "L" + n2(x + r) + "," + n2(y) + "L" + n2(x) + "," + n2(y + r) + "L" + n2(x - r) + "," + n2(y) + "Z", fill: fill }, s); }
  /* a bar from x0 to x1 with a rounded data end, as on the page */
  function bar(s, x0, x1, y, h, fill) {
    const q = 4, w = Math.max(x1 - x0, q);
    return svg("path", { d: "M" + n2(x0) + "," + n2(y - h / 2) + "h" + n2(w - q) + "a" + q + "," + q + " 0 0 1 " + q + "," + q + "v" + n2(h - 2 * q) + "a" + q + "," + q + " 0 0 1 " + (-q) + "," + q + "h" + n2(-(w - q)) + "z", fill: fill }, s);
  }
  /* an arrowhead whose tip is at (x, y), pointing left or right */
  function head(s, x, y, dir, fill, len, half) {
    len = len || 9; half = half || 4.8;
    const b = dir === "left" ? x + len : x - len;
    return svg("path", { d: "M" + n2(x) + "," + n2(y) + "L" + n2(b) + "," + n2(y - half) + "L" + n2(b) + "," + n2(y + half) + "Z", fill: fill }, s);
  }
  function axisX(s, x, ticks, y1, y2, labelY, zero) {
    ticks.forEach(function (v) {
      svg("line", { x1: x(v), x2: x(v), y1: y1, y2: y2, stroke: v === zero ? RULE : INK, "stroke-opacity": v === zero ? 1 : 0.1, "stroke-width": 1 }, s);
      text(s, x(v), labelY, String(v), { anchor: "middle" });
    });
  }

  /* ------------------------------------------------------------------------------------------------ CASP16: the leaderboard */
  function casp16(host) {
    const C = F.casp16, rows = C.rows, j0 = C.jumps[0];
    const byKey = {}; rows.forEach(function (r) { byKey[r.key] = r; });
    const fig = figure(host, "fig-casp16", "Mean GDT_TS on CASP16, open-book: 12 published agents and Gemini 4 Neon with the Antigravity harness"), s = fig.s;
    const y0 = header(s, "Same model, better harness: Gemini 4 Neon moves up " + fx(j0.diff, 1) + " points",
      "CASP16 · open-book · 3 hours · mean GDT_TS over " + C.units + " evaluation units, ± standard deviation across three runs", [
        { kind: "box", colour: COLOUR["Claude Code"], label: "Claude models (Claude Code)" },
        { kind: "box", colour: COLOUR["Gemini CLI"], label: "Gemini models (Gemini CLI)" },
        { kind: "box", colour: COLOUR["Codex CLI"], label: "GPT model (Codex CLI)" },
        { kind: "box", colour: NEW, label: "Gemini 4 Neon + Antigravity (new)" }]);
    let widest = 0;
    rows.forEach(function (r) { widest = Math.max(widest, width(s, r.label + r.foot, { weight: r.new ? 700 : 400, fill: INK })); });
    const left = M + Math.ceil(widest) + 12, right = M + 30, top = y0 + 34, rowH = 30, bh = 16;
    const bottom = top + rows.length * rowH, H = bottom + 46 + M - 6;
    const x = function (v) { return left + (W - left - right) * v / 100; };
    axisX(s, x, [0, 20, 40, 60, 80, 100], top - 6, bottom + 4, bottom + 20, 0);
    svg("line", { x1: x(C.af3), x2: x(C.af3), y1: top - 8, y2: bottom + 4, stroke: INK, "stroke-width": 1.5, "stroke-dasharray": "5 4" }, s);
    text(s, x(C.af3), top - 14, "AlphaFold 3 · " + fx(C.af3, 1), { anchor: "middle", fill: INK });
    const at = {};
    rows.forEach(function (r, i) {
      const y = top + i * rowH + rowH / 2;
      text(s, left - 10, y + 4, r.label + r.foot, { anchor: "end", fill: INK, weight: r.new ? 700 : null });
      bar(s, x(0), x(r.mean), y, bh, COLOUR[r.harness]);
      const a = x(Math.max(0, r.mean - r.sd)), b = x(r.mean + r.sd);
      svg("line", { x1: a, x2: b, y1: y, y2: y, stroke: INK, "stroke-width": 1 }, s);
      svg("line", { x1: a, x2: a, y1: y - 3.5, y2: y + 3.5, stroke: INK, "stroke-width": 1 }, s);
      svg("line", { x1: b, x2: b, y1: y - 3.5, y2: y + 3.5, stroke: INK, "stroke-width": 1 }, s);
      const v = text(s, b + 7, y + 4, fx(r.mean, 1), { fill: INK, weight: 600 });
      at[r.key] = { y: y, end: b + 7 + v.getComputedTextLength() };
    });
    text(s, x(50), bottom + 40, "Mean GDT_TS over " + C.units + " evaluation units, open-book", { anchor: "middle" });
    /* the jump: from the row of the published harness up to the row of the new one */
    C.jumps.forEach(function (j) {
      const a = at[j.from], b = at[j.to], xs = a.end + 7, xe = b.end + 6, k = 30, hl = 9;
      const lead = 7;                                              // a straight piece into the head, so that the head sits on its line
      svg("path", { d: "M" + n2(xs) + "," + n2(a.y) + "h" + lead + "C" + n2(xs + lead + k) + "," + n2(a.y) + " " + n2(xe + hl + lead + k) + "," + n2(b.y) + " " + n2(xe + hl + lead) + "," + n2(b.y) + "H" + n2(xe + hl - 1),
        fill: "none", stroke: NEW, "stroke-width": 2, "stroke-linecap": "round" }, s);
      head(s, xe, b.y, "left", NEW, hl);
      const tx = Math.max(xs, xe + hl) + lead + k * 0.75 + 9, ym = (a.y + b.y) / 2;
      text(s, tx, ym - 1.5, signed(j.diff), { size: 14, weight: 700, fill: INK });
      text(s, tx, ym + 13.5, "better harness", { size: 12 });
    });
    fig.done(H);
  }

  /* ------------------------------------------------------------------------------------------------ CASP12: beside the servers of 2016 */
  function casp12(host) {
    const C = F.casp12, rows = C.rows;
    const fig = figure(host, "fig-casp12", "Mean GDT_TS on CASP12: the agents, Gemini 4 Neon with the Antigravity harness, and the best servers of 2016"), s = fig.s;
    const y0 = header(s, "With a better harness, Gemini 4 Neon moves above the best server of 2016",
      "CASP12 · open-book · mean GDT_TS over " + C.units + " evaluation units · one run per entry", [
        { kind: "box", colour: COLOUR["Claude Code"], label: "Claude Fable 5.2 (Claude Code)" },
        { kind: "box", colour: COLOUR["Gemini CLI"], label: "Gemini 4 Neon (Gemini CLI)" },
        { kind: "box", colour: NEW, label: "Gemini 4 Neon + Antigravity (new)" },
        { kind: "box", colour: COLOUR.server, label: "servers of CASP12" }]);
    let widest = 0;
    rows.forEach(function (r) { widest = Math.max(widest, width(s, r.label, { weight: r.kind === "agent" ? 700 : 400, fill: INK })); });
    const left = M + Math.ceil(widest) + 12, right = M + 30, top = y0 + 16, rowH = 30, bh = 16;
    const bottom = top + rows.length * rowH, H = bottom + 46 + M - 6;
    const x = function (v) { return left + (W - left - right) * v / 100; };
    axisX(s, x, [0, 20, 40, 60, 80, 100], top - 4, bottom + 4, bottom + 20, 0);
    const at = {}, order = [];
    rows.forEach(function (r, i) {
      const y = top + i * rowH + rowH / 2;
      text(s, left - 10, y + 4, r.label, { anchor: "end", fill: INK, weight: r.kind === "agent" ? 700 : null });
      bar(s, x(0), x(r.value), y, bh, r.kind === "server" ? COLOUR.server : COLOUR[r.harness]);
      const v = text(s, x(r.value) + 6, y + 4, fx(r.value, 1), { fill: INK, weight: 600 });
      at[r.key] = { y: y, end: x(r.value) + 6 + v.getComputedTextLength() };
      order.push(at[r.key]);
    });
    text(s, x(50), bottom + 40, "Mean GDT_TS, " + C.units + " evaluation units", { anchor: "middle" });
    /* one arrow for the two run lengths: stubs from the rows of the published harness join a trunk that runs up to the rows of the new one */
    const from = C.jumps.map(function (j) { return at[j.from]; }).sort(function (a, b) { return b.y - a.y; });    // lowest first
    const to = C.jumps.map(function (j) { return at[j.to]; }).sort(function (a, b) { return a.y - b.y; });        // highest first
    const yTop = to[0].y, yLow = from[0].y, q = 8, hl = 9;
    let reach = 0;
    order.forEach(function (o) { if (o.y >= yTop - 1 && o.y <= yLow + 1) reach = Math.max(reach, o.end); });
    const xt = reach + 26;
    let d = "M" + n2(from[0].end + 7) + "," + n2(yLow) + "H" + n2(xt - q) + "Q" + n2(xt) + "," + n2(yLow) + " " + n2(xt) + "," + n2(yLow - q) +
      "V" + n2(yTop + q) + "Q" + n2(xt) + "," + n2(yTop) + " " + n2(xt - q) + "," + n2(yTop) + "H" + n2(to[0].end + 6 + hl - 1);
    from.slice(1).forEach(function (o) { d += "M" + n2(o.end + 7) + "," + n2(o.y) + "H" + n2(xt - q) + "Q" + n2(xt) + "," + n2(o.y) + " " + n2(xt) + "," + n2(o.y - q); });
    to.slice(1).forEach(function (o) { d += "M" + n2(xt) + "," + n2(o.y + q) + "Q" + n2(xt) + "," + n2(o.y) + " " + n2(xt - q) + "," + n2(o.y) + "H" + n2(o.end + 6 + hl - 1); });
    svg("path", { d: d, fill: "none", stroke: NEW, "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" }, s);
    to.forEach(function (o) { head(s, o.end + 6, o.y, "left", NEW, hl); });
    const lines = C.jumps.length + 1, lh = 18, ym = (yTop + yLow) / 2, tx = xt + 14;
    C.jumps.forEach(function (j, i) {
      const t = text(s, tx, ym - (lines - 1) * lh / 2 + i * lh + 4.5, null, { size: 14, weight: 700, fill: INK });
      span(t, signed(j.diff), null);
      span(t, "  at " + j.hours + " h", { weight: 400, fill: MUTED, size: 12.5 });
    });
    text(s, tx, ym - (lines - 1) * lh / 2 + (lines - 1) * lh + 4.5, "same model, better harness", { size: 12 });
    fig.done(H);
  }

  /* ------------------------------------------------------------------------------------------------ the jump at a readable scale */
  function jump(host) {
    const J = F.jump, rows = J.rows, lo = J.axis[0], hi = J.axis[1];
    const fig = figure(host, "fig-jump", "Gemini 4 Neon with the Gemini CLI and with the Antigravity harness: mean GDT_TS on CASP16 and CASP12"), s = fig.s;
    const level = rows.map(function (r) { return r.refs.filter(function (q) { return q.kind === "level"; })[0]; }).filter(Boolean)[0];
    const items = [
      { kind: "ring", colour: COLOUR["Gemini CLI"], label: "Gemini 4 Neon + Gemini CLI" },
      { kind: "dot", colour: NEW, label: "Gemini 4 Neon + Antigravity (new)" },
      { kind: "diamond", colour: COLOUR["Claude Code"], label: "Claude Fable 5.2 + Claude Code" }];
    if (level) items.push({ kind: "dash", colour: MUTED, thin: true, label: level.name + ", the best server of CASP12" });
    if (rows.some(function (r) { return r.from.per_run; })) items.push({ kind: "tick", label: "single runs" });
    const y0 = header(s, "The same model, Gemini 4 Neon, with a better harness", "Mean GDT_TS, open-book · CASP16: three runs per harness · CASP12: one run per entry", items);
    let widest = 0;
    rows.forEach(function (r) { widest = Math.max(widest, width(s, r.label, { size: 13, weight: 700 }), width(s, r.note, { size: 11.5 })); });
    const left = M + Math.ceil(widest) + 26, right = M + 14;
    const x = function (v) { return left + (W - left - right) * (v - lo) / (hi - lo); };
    /* the rows: more room above the first row of a group whose level carries its name there */
    const ys = [];
    let y = y0 + 6;
    rows.forEach(function (r, i) {
      const named = r.refs.some(function (q) { return q.kind === "level"; }) && !(i > 0 && rows[i - 1].group === r.group);
      y += i === 0 ? 44 : (named ? 112 : 74);
      ys.push(y);
    });
    const top = y0 + 8, bottom = ys[ys.length - 1] + 44, H = bottom + 44 + M - 6;
    const ticks = []; for (let v = lo; v <= hi; v++) ticks.push(v);
    axisX(s, x, ticks, top, bottom, bottom + 18, null);
    text(s, x((lo + hi) / 2), bottom + 38, "Mean GDT_TS (the axis runs from " + lo + " to " + hi + ")", { anchor: "middle" });
    /* the level of the best server: one dashed line through the rows of its group, named once above them */
    rows.forEach(function (r, i) {
      const q = r.refs.filter(function (z) { return z.kind === "level"; })[0];
      if (!q || (i > 0 && rows[i - 1].group === r.group)) return;
      let last = i; while (last + 1 < rows.length && rows[last + 1].group === r.group) last++;
      svg("line", { x1: x(q.value), x2: x(q.value), y1: ys[i] - 38, y2: ys[last] + 36, stroke: MUTED, "stroke-width": 1.5, "stroke-dasharray": "5 4" }, s);
      text(s, x(q.value), ys[i] - 46, q.name + " · " + fx(q.value, 1), { anchor: "middle", fill: INK2 });
    });
    rows.forEach(function (r, i) {
      const yy = ys[i], xa = x(r.from.value), xb = x(r.to.value);
      text(s, M, yy - 1, r.label, { size: 13, weight: 700, fill: INK });
      text(s, M, yy + 15, r.note, { size: 11.5 });
      svg("line", { x1: x(lo), x2: x(hi), y1: yy, y2: yy, stroke: SOFT, "stroke-width": 1 }, s);
      /* the single runs, where an entry is the mean of several */
      [[r.from, COLOUR[r.from.harness]], [r.to, COLOUR[r.to.harness]]].forEach(function (p) {
        (p[0].per_run || []).forEach(function (v) { svg("line", { x1: x(v), x2: x(v), y1: yy + 9, y2: yy + 18, stroke: p[1], "stroke-width": 1.6 }, s); });
      });
      const tip = xb - 9.5;
      svg("line", { x1: xa + 8.5, x2: tip - 8, y1: yy, y2: yy, stroke: NEW, "stroke-width": 2.5 }, s);
      head(s, tip, yy, "right", NEW, 10, 5.5);
      svg("circle", { cx: xa, cy: yy, r: 6, fill: SURFACE, stroke: COLOUR[r.from.harness], "stroke-width": 2.5 }, s);
      svg("circle", { cx: xb, cy: yy, r: 6.5, fill: COLOUR[r.to.harness] }, s);
      text(s, (xa + xb) / 2, yy - 12, signed(r.diff), { size: 14, weight: 700, fill: INK, anchor: "middle", halo: true });
      text(s, xa, yy + 33, fx(r.from.value, 1), { fill: INK, weight: 600, anchor: "middle" });
      text(s, xb, yy + 33, fx(r.to.value, 1), { fill: INK, weight: 600, anchor: "middle" });
      r.refs.filter(function (q) { return q.kind === "agent"; }).forEach(function (q) {
        diamond(s, x(q.value), yy, 6, COLOUR["Claude Code"]);
        text(s, x(q.value), yy + 33, fx(q.value, 1), { anchor: "middle" });
      });
    });
    fig.done(H);
  }


  /* ------------------------------------------------------------------------------------------------ CASP17: the newest targets */
  function casp17(host) {
    const C = F.casp17, rows = C.rows;
    const fig = figure(host, "fig-casp17", "Mean GDT_TS on CASP17 targets: coding agents, I-TASSER, and the groups of CASP17"), s = fig.s;
    const y0 = header(s, "On the newest targets, agents reach about 40 GDT_TS",
      "CASP17 · open-book · mean GDT_TS of the first model on the " + C.units + " official evaluation units (" + C.targets + " targets) released so far", [
        { kind: "box", colour: COLOUR["Claude Code"], label: "Claude Fable 5.2 (Claude Code)" },
        { kind: "box", colour: COLOUR["Gemini CLI"], label: "Gemini 4 Neon (Gemini CLI)" },
        { kind: "box", colour: C.blue2, label: "Gemini 4 Neon (Claude Code†)" },
        { kind: "box", colour: COLOUR.server, label: "I-TASSER" },
        { kind: "dash", colour: INK, label: "groups of CASP17" }]);
    let widest = 0;
    rows.forEach(function (r) { widest = Math.max(widest, width(s, r.label, { weight: r.agent ? 700 : 400, fill: INK })); });
    const left = M + Math.ceil(widest) + 12, right = M + 30, top = y0 + 34, rowH = 30, bh = 16;
    const bottom = top + rows.length * rowH, H = bottom + 46 + M - 6;
    const x = function (v) { return left + (W - left - right) * v / 100; };
    axisX(s, x, [0, 20, 40, 60, 80, 100], top - 6, bottom + 4, bottom + 20, 0);
    C.refs.forEach(function (q, i) {
      svg("line", { x1: x(q.value), x2: x(q.value), y1: top - 8, y2: bottom + 4, stroke: INK, "stroke-width": 1.5, "stroke-dasharray": "5 4" }, s);
      text(s, x(q.value) + (i === 0 ? -5 : 5), top - 14, q.name + " · " + q.shown, { anchor: i === 0 ? "end" : "start", fill: INK });
    });
    rows.forEach(function (r, i) {
      const y = top + i * rowH + rowH / 2;
      text(s, left - 10, y + 4, r.label, { anchor: "end", fill: INK, weight: r.agent ? 700 : null });
      bar(s, x(0), x(r.value), y, bh, r.colour);
      text(s, x(r.value) + 6, y + 4, r.shown, { fill: INK, weight: 600 });
    });
    text(s, x(50), bottom + 40, "Mean GDT_TS, " + C.units + " official evaluation units", { anchor: "middle" });
    fig.done(H);
  }

  function draw() {
    const only = new URLSearchParams(location.search).get("only");
    [["fig-casp16", casp16], ["fig-casp12", casp12], ["fig-jump", jump], ["fig-casp17", casp17]].forEach(function (p) {
      const host = document.getElementById(p[0]);
      if (host && (!only || only === p[0])) p[1](host);
    });
    window.FIG_READY = true;
  }
  /* the widths of the names are measured: the letters must be there first */
  const fonts = document.fonts && document.fonts.load
    ? Promise.all(["400 12.5px Roboto", "600 12.5px Roboto", "700 12.5px Roboto"].map(function (f) { return document.fonts.load(f); })) : Promise.resolve();
  fonts.then(draw, draw);
})();
