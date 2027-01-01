// Atka: what two people see when a payment is stuck between them.
// One state drives both phones and the sound box, so they can never disagree.
window.Atka = (() => {
  const T = {
    en: {
      you: 'You', shop: 'Shop', from: 'Asha', store: 'Gupta Store', now: 'Right now',
      pay: { c: ['Pay Gupta Store', 'Two packets of milk and bread', 'Pay ₹240'], s: ['Ready for the next one', 'Nothing is waiting.'] },
      stuck: { c: ['Stuck on the way', 'Your ₹240 has left your account. It hasn’t reached Gupta Store.', 'It will reach the shop, or come back to you by Wed 6 Jan. Don’t pay again yet.'], s: ['₹240 is on its way', 'Asha has paid. You don’t have it yet.', 'You both see the same picture. How do you want to settle it?'], who: 'Nobody has the ₹240. The banks do.' },
      go: 'Let her go, keep a slip', cash: 'Take cash for now', wait: 'The shop is choosing what to do.',
      slip: { go: { c: ['You can go', 'Gupta Store has a slip for your ₹240. We’ll tell you both how it ends.'], s: ['Slip kept for Asha', 'You gave her the milk and bread. If the ₹240 comes back to her, she owes you.'] }, cash: { c: ['Paid in cash', 'If the stuck ₹240 reaches the shop later, they owe it back to you.'], s: ['Cash taken from Asha', 'If the stuck ₹240 reaches you later, it isn’t yours. You owe it back.'] }, who: 'Still nobody. The slip is open.' },
      done: {
        'go-in': { c: ['It reached the shop', 'You’re settled. Nothing to do.'], s: ['₹240 has arrived', 'Asha is settled. The slip is closed.'], who: 'Gupta Store has the ₹240.' },
        'go-back': { c: ['It came back to you', 'So Gupta Store hasn’t been paid. You owe them ₹240.', 'Pay ₹240 now'], s: ['₹240 went back to Asha', 'She owes you ₹240. We’ve asked her to pay.'], who: 'Asha has the ₹240. She owes the shop.' },
        'cash-in': { c: ['It reached the shop after all', 'You’ve paid twice. Gupta Store owes you ₹240.'], s: ['₹240 has arrived', 'You already took cash, so this is Asha’s.', 'Send ₹240 back to Asha'], who: 'Gupta Store has it twice. They owe Asha.' },
        'cash-back': { c: ['It came back to you', 'You paid in cash, so you’re settled.'], s: ['Settled in cash', 'The stuck ₹240 went back to Asha. The slip is closed.'], who: 'Asha has her ₹240. The shop has the cash.' }
      },
      box: { pay: 'Gupta Store', stuck: 'Two hundred and forty rupees, on the way. Not received yet.', go: 'Slip kept. I’ll say when it lands.', cash: 'Cash taken. I’ll say if the other one lands.', 'go-in': 'Two hundred and forty rupees received.', 'go-back': 'Two hundred and forty rupees went back to the customer.', 'cash-in': 'Two hundred and forty rupees received. Give it back to Asha.', 'cash-back': 'Settled.' }
    },
    hi: {
      you: 'आप', shop: 'दुकान', from: 'आशा', store: 'गुप्ता स्टोर', now: 'अभी',
      pay: { c: ['गुप्ता स्टोर को पैसे दें', 'दो पैकेट दूध और ब्रेड', '₹240 दें'], s: ['अगले ग्राहक के लिए तैयार', 'कुछ रुका हुआ नहीं है।'] },
      stuck: { c: ['रास्ते में अटक गए', 'आपके ₹240 खाते से निकल चुके हैं, पर गुप्ता स्टोर तक नहीं पहुँचे।', 'पैसे दुकान तक पहुँचेंगे, या बुधवार 6 जनवरी तक आपके पास लौट आएँगे। अभी दोबारा पैसे न दें।'], s: ['₹240 रास्ते में हैं', 'आशा ने पैसे दे दिए हैं। आपको अभी मिले नहीं हैं।', 'दोनों को एक ही तस्वीर दिख रही है। आप क्या करना चाहेंगे?'], who: '₹240 किसी के पास नहीं हैं। बैंक के पास हैं।' },
      go: 'जाने दें, पर्ची रख लें', cash: 'अभी नकद ले लें', wait: 'दुकानदार तय कर रहे हैं।',
      slip: { go: { c: ['आप जा सकती हैं', 'आपके ₹240 की पर्ची गुप्ता स्टोर के पास है। आगे जो होगा, हम दोनों को बताएँगे।'], s: ['आशा की पर्ची रख ली', 'दूध और ब्रेड आपने दे दिए। ₹240 उनके पास लौटे, तो वे आपको देंगी।'] }, cash: { c: ['नकद दे दिए', 'अटके हुए ₹240 बाद में दुकान पहुँचे, तो दुकान आपको लौटाएगी।'], s: ['आशा से नकद ले लिए', 'अटके हुए ₹240 बाद में आए, तो वे आपके नहीं हैं। लौटाने होंगे।'] }, who: 'अब भी किसी के पास नहीं। पर्ची खुली है।' },
      done: {
        'go-in': { c: ['दुकान तक पहुँच गए', 'हिसाब पूरा। अब कुछ नहीं करना है।'], s: ['₹240 आ गए', 'आशा का हिसाब पूरा। पर्ची बंद।'], who: '₹240 गुप्ता स्टोर के पास हैं।' },
        'go-back': { c: ['पैसे आपके पास लौट आए', 'यानी गुप्ता स्टोर को पैसे नहीं मिले। आपको ₹240 देने हैं।', 'अभी ₹240 दें'], s: ['₹240 आशा के पास लौट गए', 'आशा को आपके ₹240 देने हैं। हमने उन्हें बता दिया है।'], who: '₹240 आशा के पास हैं। दुकान को देने हैं।' },
        'cash-in': { c: ['पैसे दुकान पहुँच ही गए', 'आपने दो बार दे दिए। गुप्ता स्टोर को ₹240 लौटाने हैं।'], s: ['₹240 आ गए', 'आप नकद ले चुके हैं, इसलिए ये आशा के हैं।', 'आशा को ₹240 लौटाएँ'], who: 'दुकान के पास दो बार आ गए। आशा को लौटाने हैं।' },
        'cash-back': { c: ['पैसे आपके पास लौट आए', 'आपने नकद दिए थे, इसलिए हिसाब पूरा है।'], s: ['नकद में हिसाब पूरा', 'अटके हुए ₹240 आशा के पास लौट गए। पर्ची बंद।'], who: '₹240 आशा के पास, नकद दुकान के पास।' }
      },
      box: { pay: 'गुप्ता स्टोर', stuck: 'दो सौ चालीस रुपये रास्ते में हैं। अभी मिले नहीं।', go: 'पर्ची रख ली। पैसे आते ही बताऊँगा।', cash: 'नकद ले लिए। दूसरे आए तो बताऊँगा।', 'go-in': 'दो सौ चालीस रुपये प्राप्त हुए।', 'go-back': 'दो सौ चालीस रुपये ग्राहक के पास लौट गए।', 'cash-in': 'दो सौ चालीस रुपये आ गए। आशा को लौटा दें।', 'cash-back': 'हिसाब पूरा।' }
    }
  };
  // Where the coin is: 0 in the customer's account, 1 in the shop's, a half when it's stuck
  const coin = s => (s.at === 'pay' ? 0 : s.at === 'stuck' || s.at === 'slip' ? .5 : s.end === 'in' ? 1 : 0);
  const track = (s, t, big) => { const c = coin(s), held = c === .5; return `<div class="track${big ? ' big' : ''}" data-held="${held}"><i class="a"></i><i class="b"></i><span class="coin" style="left:${c * 100}%">₹240</span><b>${t.from}</b><b>${t.store}</b></div>`; };
  const words = (s, t) => { const k = s.at === 'done' ? t.done[s.how + '-' + s.end] : s.at === 'slip' ? t.slip[s.how] : t[s.at]; return { c: k.c, s: k.s, who: s.at === 'done' ? k.who : s.at === 'slip' ? t.slip.who : s.at === 'stuck' ? t.stuck.who : '' }; };
  const phone = (side, s, lang) => {
    const t = T[lang], w = words(s, t), [h, p, x] = w[side], mood = s.at === 'done' ? (/go-back|cash-in/.test(s.how + '-' + s.end) ? 'owes' : 'ok') : s.at === 'pay' ? 'calm' : 'held';
    const acts = s.at === 'pay' && side === 'c' ? `<button data-do="pay">${x}</button>` : s.at === 'stuck' && side === 's' ? `<button data-do="go">${t.go}</button><button data-do="cash" class="two">${t.cash}</button>` : s.at === 'done' && x ? `<button data-do="again">${x}</button>` : '';
    return `<div class="scr" data-mood="${mood}" lang="${lang}"><h4>${h}</h4><p>${p}</p>${s.at === 'pay' ? (side === 'c' ? '<div class="sum">₹240</div>' : '') : track(s, t)}${s.at === 'stuck' ? `<p class="next">${x}</p>` : ''}${w.who ? `<p class="who"><span>${t.now}</span>${w.who}</p>` : ''}<div class="acts">${acts || (s.at === 'stuck' && side === 'c' ? `<em>${t.wait}</em>` : '')}</div></div>`;
  };
  const box = (s, lang) => T[lang].box[s.at === 'done' ? s.how + '-' + s.end : s.at === 'slip' ? s.how : s.at];
  return { T, phone, box, track, coin };
})();
