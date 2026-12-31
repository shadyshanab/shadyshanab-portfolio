/** The EU with its overseas regions, the rest of the EEA, Switzerland, and the UK with its islands and Gibraltar. */
const ASK_IN = new Set(
  ('AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE ' +
    'AX GF GP MF MQ RE YT IS LI NO CH GB GG IM JE GI').split(' '),
);

/** Whether to ask this visitor before loading Google Analytics. Vercel adds the country; without one, ask. */
export function GET(request: Request) {
  const country = request.headers.get('x-vercel-ip-country');
  return Response.json(
    { ask: !country || !/^[A-Z]{2}$/.test(country) || country === 'XX' || ASK_IN.has(country) },
    { headers: { 'Cache-Control': 'private, no-store' } },
  );
}
