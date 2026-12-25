export type View = 'revenue' | 'customer' | 'quality';
export type Period = 30 | 90;

type Day = {
  date: string; visits: number; signups: number; orders: number;
  gross: number; refunds: number; runs: number; failed: number;
};
function rand(seed: number) {
  return (Math.sin(seed * 127.1 + 311.7) * 43758.5453) % 1 + 1;
}
function noise(seed: number) { return rand(seed) % 1; }
export const days: Day[] = Array.from({ length: 90 }, (_, i) => {
  const visits = Math.round(780 + i * 5 + noise(i + 10) * 320);
  const signups = Math.round(visits * (0.17 + noise(i + 200) * 0.05));
  const orders = Math.round(signups * (0.58 + noise(i + 305) * .24));
  const gross = Math.round(orders * (60 + noise(i + 400) * 30));
  const refunds = Math.round(gross * (.025 + noise(i + 500) * .045));
  return { date: new Date(Date.UTC(2026, 8, 1 + i)).toISOString().slice(0, 10), visits, signups, orders, gross, refunds, runs: 16, failed: noise(i + 600) > .88 ? 1 : 0 };
});
const money = (v: number) => '$' + (v >= 1000 ? (v / 1000).toFixed(1) + 'k' : v.toFixed(0));
const percent = (v: number) => (v * 100).toFixed(1) + '%';
const integer = (v: number) => v.toLocaleString('en-US');
export function dashboard(view: View, period: Period) {
  const active = days.slice(-period);
  const sum = (key: keyof Omit<Day, 'date'>) => active.reduce((a, d) => a + d[key], 0);
  const groups = Array.from({ length: 6 }, (_, i) => active.slice(i * period / 6, (i + 1) * period / 6));
  const values = groups.map((group) => {
    const date = group[0].date;
    const value = view === 'revenue' ? group.reduce((a, d) => a + d.gross - d.refunds, 0)
      : view === 'customer' ? group.reduce((a, d) => a + d.signups, 0)
      : group.reduce((a, d) => a + d.runs - d.failed, 0);
    return { label: date.slice(5), value };
  });
  if (view === 'revenue') return { title: 'Net revenue by period', format: money, values, metrics: [
    { label: 'Gross revenue', value: money(sum('gross')) },
    { label: 'Net revenue', value: money(sum('gross') - sum('refunds')) },
    { label: 'Orders', value: integer(sum('orders')) },
  ], caption: 'Net revenue = gross sales − refunds; excludes taxes, fees and other costs in this simplified example.' };
  if (view === 'customer') return { title: 'Registrations by period', format: integer, values, metrics: [
    { label: 'Visits', value: integer(sum('visits')) },
    { label: 'Registrations', value: integer(sum('signups')) },
    { label: 'Conversion', value: percent(sum('signups') / sum('visits')) },
  ], caption: 'Conversion rate = registrations ÷ visits in the selected sample period.' };
  return { title: 'Successful checks by period', format: integer, values, metrics: [
    { label: 'Checks', value: integer(sum('runs')) },
    { label: 'Failed', value: integer(sum('failed')) },
    { label: 'Pass rate', value: percent((sum('runs') - sum('failed')) / sum('runs')) },
  ], caption: 'Illustrative checks only; the production observability demo will use actual dbt test execution results.' };
}
