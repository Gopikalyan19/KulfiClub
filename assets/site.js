/* Your shop details. Fill these in once and every page uses them.
   Anything left as '' is hidden on the site, so no made-up details are ever shown.
   After editing, just refresh the page. No rebuild needed. */
window.SITE = {
  email:    '',                        // e.g. 'hello@kulficlub.in'
  phone:    '',                        // 10-digit mobile, e.g. '9876543210'
  whatsapp: '',                        // 10-digit WhatsApp number (can be the same as phone)
  hours:    'Mon–Sat, 10am–6pm IST',   // when you answer messages
  upi:      '',                        // your UPI ID, e.g. 'kulficlub@okaxis'. Empty = UPI is hidden at checkout

  // Your studio or return address. Shown on the contact page and as the "From" address on shipping labels.
  studio: { line1: '', city: 'Panaji', state: 'Goa', pin: '', note: 'Visits by appointment only.' },

  // Full links to your profiles. Empty ones are hidden.
  social: { instagram: '', pinterest: '', tiktok: '' },

  // Shops that stock your products. Empty list = the Stockists section and links are hidden.
  stockists: [
    // { name: 'The Paper Kite', city: 'Bengaluru' },
  ],
};
