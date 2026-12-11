'use strict';

const groupKey = run => JSON.stringify([run.course, run.cat, run.laps, run.trans, run.setup]);

function conditionLabel(key) {
  const [course, category, laps, transmission, setup] = JSON.parse(key);
  return [course, category, `${laps}周`, transmission || '変速方式未記録', setup || '条件未記録'].join(' ／ ');
}

function timeStats(times) {
  if (!times.length) return null;
  let best = Infinity;
  let worst = -Infinity;
  let total = 0;
  for (const seconds of times) {
    best = Math.min(best, seconds);
    worst = Math.max(worst, seconds);
    total += seconds;
  }
  const average = total / times.length;
  const variance = times.reduce((sum, seconds) => sum + (seconds - average) ** 2, 0) / times.length;
  return {best, average, worst, deviation: times.length > 1 ? Math.sqrt(variance) : null, count: times.length};
}

function performanceAverage(performance) {
  const scores = performanceFields.map(([key]) => performance?.[key]).filter(value => value > 0);
  return scores.length ? scores.reduce((sum, value) => sum + value, 0) / scores.length : null;
}
