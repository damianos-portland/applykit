// ApplyKit — creates a $19 Stripe Checkout Session. ENV: STRIPE_SECRET_KEY
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  try {
    const proto = req.headers['x-forwarded-proto'] || 'https';
    const host = req.headers['x-forwarded-host'] || req.headers.host;
    const base = `${proto}://${host}`;
    const p = new URLSearchParams();
    p.append('mode', 'payment');
    p.append('success_url', `${base}/?paid=1&session_id={CHECKOUT_SESSION_ID}`);
    p.append('cancel_url', `${base}/`);
    p.append('line_items[0][quantity]', '1');
    p.append('line_items[0][price_data][currency]', 'usd');
    p.append('line_items[0][price_data][unit_amount]', '1900');
    p.append('line_items[0][price_data][product_data][name]', 'ApplyKit — Full Application Kit');
    p.append('line_items[0][price_data][product_data][description]', 'Tailored CV + cover letter + 10 interview Q&A + LinkedIn headline');
    const r = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + process.env.STRIPE_SECRET_KEY, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: p,
    });
    const d = await r.json();
    if (!r.ok) return res.status(500).json({ error: d?.error?.message || 'Stripe error' });
    return res.status(200).json({ url: d.url });
  } catch (e) {
    return res.status(500).json({ error: e.message || 'Server error' });
  }
};
