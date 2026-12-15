module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({error: 'Use POST to sign up.'});
  }
  if (req.headers.origin !== `https://${req.headers.host}`) {
    return res.status(403).json({error: 'Submit from the Pearl & Leaf website.'});
  }
  if (!req.headers['content-type']?.startsWith('application/json')) {
    return res.status(415).json({error: 'Invalid submission format.'});
  }
  if (Number(req.headers['content-length']) > 1024) {
    return res.status(413).json({error: 'Submission is too large.'});
  }

  let webhook;
  try {
    webhook = new URL(process.env.VERCEL_ENV === 'preview' ? process.env.PREVIEW_GHL_WEBHOOK_URL : process.env.GHL_WEBHOOK_URL);
    if (webhook.protocol !== 'https:' || webhook.hostname !== 'services.leadconnectorhq.com') throw new Error('INVALID_WEBHOOK');
  } catch {
    return res.status(503).json({error: 'Signups are temporarily unavailable. Please try again later.'});
  }

  let email,utm;
  try {
    const data = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    if (!data || typeof data !== 'object' || Array.isArray(data) || JSON.stringify(data).length > 1024) throw new Error('INVALID_BODY');
    utm=Object.fromEntries(['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].filter(k=>typeof data[k]==='string'&&/^[a-zA-Z0-9_-]{1,64}$/.test(data[k])).map(k=>[k,data[k]]));
    email = typeof data.email === 'string' ? data.email.trim() : '';
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('INVALID_EMAIL');
  } catch {
    return res.status(400).json({error: 'Enter a valid email address.'});
  }

  try {
    const upstream = await fetch(webhook, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({...utm,email, email_consent: 'yes', sms_consent: 'no', source: 'pearl & leaf website', form: 'opening notify', brand: 'pearl & leaf'}),
      redirect: 'error',
      signal: AbortSignal.timeout(10000)
    });
    if (!upstream.ok) {
      console.error('Pearl & Leaf GHL delivery failed with status', upstream.status);
      return res.status(502).json({error: 'We could not confirm your signup. Please try again later.'});
    }
    if(process.env.BIO_RECEIPT_KEY && utm.utm_source && utm.utm_campaign && utm.utm_term){
      try{
        const result=await fetch('https://www.dhanmondiplaza.com/api/bio',{
          method:'POST',redirect:'error',signal:AbortSignal.timeout(2200),
          headers:{'Content-Type':'application/json',Authorization:'Bearer '+process.env.BIO_RECEIPT_KEY},
          body:JSON.stringify({brand:'pearl-and-leaf',platform:utm.utm_source,campaign:utm.utm_campaign,action:utm.utm_term})
        });
        if(!result.ok)console.warn('Bio reporting unavailable');
      }catch{console.warn('Bio reporting unavailable')}
    }
    return res.status(200).json({ok: true});
  } catch (error) {
    console.error('Pearl & Leaf GHL delivery failed', error?.name || 'Unknown error');
    return res.status(502).json({error: 'We could not confirm your signup. Please try again later.'});
  }
};
