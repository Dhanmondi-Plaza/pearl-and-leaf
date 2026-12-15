const {throttle,deliver} = require('../lib/intake.cjs');
module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({error: 'Use POST to sign up.'});
  }
  if (req.headers.origin !== `https://${req.headers.host}`) {
    return res.status(403).json({error: 'Submit from the Pearl & Leaf website.'});
  }
  const blocked = throttle(req,res);
  if (blocked) return res.status(blocked).json({error:'Please try again later.'});
  if (!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type'] || '')) {
    return res.status(415).json({error: 'Invalid submission format.'});
  }
  if (Number(req.headers['content-length']) > 1024) {
    return res.status(413).json({error: 'Submission is too large.'});
  }

  let email;
  try {
    const data = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    if (data?.website || !data || typeof data !== 'object' || Array.isArray(data) || Buffer.byteLength(JSON.stringify(data)) > 1024) throw new Error('INVALID_BODY');
    email = typeof data.email === 'string' ? data.email.trim() : '';
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('INVALID_EMAIL');
  } catch {
    return res.status(400).json({error: 'Enter a valid email address.'});
  }

  return deliver(req,res,'pearl',{email, email_consent: 'yes', sms_consent: 'no', source: 'pearl & leaf website', form: 'opening notify', brand: 'pearl & leaf'});
};
