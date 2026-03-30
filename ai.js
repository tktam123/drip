var chatArea = document.getElementById('chatArea');
var quickOpts = document.getElementById('quickOptions');

var styleDB = {
    casual: { title:"Casual Streetwear Look", items:[
        {emoji:"👕",piece:"Oversized graphic tee or plain heavyweight tee",why:"Relaxed fit keeps it effortless"},
        {emoji:"👖",piece:"Baggy or wide-leg jeans (light wash or black)",why:"Foundation of any casual fit"},
        {emoji:"👟",piece:"Clean white sneakers or New Balance 550s",why:"Versatile, goes with everything"},
        {emoji:"🧢",piece:"Baseball cap or beanie",why:"Adds personality to a simple outfit"},
        {emoji:"🎒",piece:"Crossbody bag or mini backpack",why:"Practical and completes the look"}
    ]},
    interview: { title:"Smart Interview Outfit", items:[
        {emoji:"👔",piece:"Fitted button-down shirt (white or light blue)",why:"Clean, professional first impression"},
        {emoji:"👖",piece:"Slim-fit chinos or tailored trousers",why:"Sharp without being overdressed"},
        {emoji:"🧥",piece:"Unstructured blazer or smart overshirt",why:"Shows effort without looking stiff"},
        {emoji:"👞",piece:"Clean leather shoes or minimal sneakers",why:"Polished finish to the outfit"},
        {emoji:"⌚",piece:"Simple watch, no flashy jewellery",why:"Subtle details show attention"}
    ]},
    date: { title:"Date Night Fit", items:[
        {emoji:"🖤",piece:"Black fitted tee or turtleneck",why:"Sleek, confident, effortlessly cool"},
        {emoji:"👖",piece:"Dark wash slim or straight jeans",why:"Clean silhouette that flatters"},
        {emoji:"🧥",piece:"Leather jacket or tailored bomber",why:"Adds edge and structure"},
        {emoji:"👢",piece:"Chelsea boots or clean leather sneakers",why:"Elevates the whole outfit"},
        {emoji:"✨",piece:"Silver chain or minimal rings",why:"Just enough to stand out"}
    ]},
    uni: { title:"Uni Lecture Fit", items:[
        {emoji:"🧥",piece:"Zip-up hoodie or crewneck sweatshirt",why:"Comfortable for long lectures"},
        {emoji:"👖",piece:"Baggy cargos or relaxed jeans",why:"Practical with pockets"},
        {emoji:"👟",piece:"Air Force 1s or Adidas Sambas",why:"Classic student shoes"},
        {emoji:"🎒",piece:"Tote bag or decent backpack",why:"Fits laptop and books"},
        {emoji:"🧢",piece:"No-effort beanie or cap",why:"For early morning lectures"}
    ]},
    nightout: { title:"Night Out Look", items:[
        {emoji:"🖤",piece:"Slim-fit black shirt or satin-finish top",why:"Club-ready with a luxe feel"},
        {emoji:"👖",piece:"Black skinny or slim jeans",why:"Sleek silhouette for the night"},
        {emoji:"👢",piece:"Cuban heel boots or Chelsea boots",why:"Adds height and presence"},
        {emoji:"⛓️",piece:"Layered chains and rings",why:"Statement under the lights"},
        {emoji:"🧴",piece:"Good cologne and styled hair",why:"Finishing touches that matter"}
    ]},
    gym: { title:"Gym Workout Kit", items:[
        {emoji:"👕",piece:"Moisture-wicking fitted tee or tank",why:"Breathable and shows your work"},
        {emoji:"🩳",piece:"Athletic shorts or joggers",why:"Freedom of movement"},
        {emoji:"👟",piece:"Proper training shoes (not runners)",why:"Stable base for lifting"},
        {emoji:"🧦",piece:"Cushioned ankle socks",why:"Small detail, big comfort"},
        {emoji:"💧",piece:"Water bottle and gym towel",why:"Stay hydrated, stay clean"}
    ]}
};

function matchStyle(input) {
    var l = input.toLowerCase();
    if (l.match(/casual|chill|relax|hang/)) return 'casual';
    if (l.match(/interview|job|formal|office|work/)) return 'interview';
    if (l.match(/date|dinner|romantic/)) return 'date';
    if (l.match(/uni|lecture|school|class|college/)) return 'uni';
    if (l.match(/night|club|party|bar|rave/)) return 'nightout';
    if (l.match(/gym|workout|exercise|train|sport|run/)) return 'gym';
    return null;
}

function buildOutfitHTML(style) {
    var s = styleDB[style];
    var html = '<div class="outfit-card"><h4>'+s.title+'</h4>';
    s.items.forEach(function(item) {
        html += '<div class="outfit-item"><span class="emoji">'+item.emoji+'</span><span class="piece">'+item.piece+'</span><span class="why">'+item.why+'</span></div>';
    });
    return html + '</div>';
}

function addMessage(text, type, extra) {
    var div = document.createElement('div');
    div.className = 'message ' + type;
    div.innerHTML = '<div class="avatar">'+(type==='ai'?'✨':'You')+'</div><div class="bubble">'+text+(extra||'')+'</div>';
    chatArea.appendChild(div);
    window.scrollTo({top:document.body.scrollHeight, behavior:'smooth'});
}

function showTyping() {
    var div = document.createElement('div');
    div.className = 'message ai'; div.id = 'typing';
    div.innerHTML = '<div class="avatar">✨</div><div class="typing"><span></span><span></span><span></span></div>';
    chatArea.appendChild(div);
    window.scrollTo({top:document.body.scrollHeight, behavior:'smooth'});
}
function removeTyping() { var el = document.getElementById('typing'); if(el) el.remove(); }

function respond(userText) {
    var style = matchStyle(userText);
    showTyping();
    setTimeout(function() {
        removeTyping();
        if (style) {
            var r = ["Here's what I'd put together:","Great choice! Here's my recommendation:","Love it — here's a solid look:","Alright, I've styled this for you:"];
            addMessage(r[Math.floor(Math.random()*r.length)], 'ai', buildOutfitHTML(style));
            setTimeout(function(){ addMessage("Want me to style you for a different occasion? Or ask about specific pieces.", 'ai'); }, 700);
        } else {
            var tips = [
                "I'd need a bit more context — try telling me the occasion! Like <strong>'casual day out'</strong>, <strong>'job interview'</strong>, or <strong>'night out'</strong>.",
                "Here's a universal tip: <strong>fit is everything</strong>. A well-fitting £20 tee beats an ill-fitting £200 one. Tell me where you're heading and I'll style you!",
                "Not sure about that one — try asking for a <strong>casual</strong>, <strong>smart</strong>, or <strong>night out</strong> look and I'll put together a full outfit!"
            ];
            addMessage(tips[Math.floor(Math.random()*tips.length)], 'ai');
        }
    }, 1100);
}

function sendMessage() {
    var input = document.getElementById('userInput');
    var text = input.value.trim(); if(!text) return;
    addMessage(text, 'user'); input.value = '';
    quickOpts.style.display = 'none';
    respond(text);
}
function sendQuick(text) { addMessage(text, 'user'); quickOpts.style.display = 'none'; respond(text); }