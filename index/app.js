
const ASSET='./assets/';
function imageSource(name){return ASSET+name;}
const stages=[
 {title:'第一轮学习',short:'词义识别',type:'meaning',desc:'认识单词含义，建立词义联系',items:[
  {word:'intricate',phonetic:'/ˈɪn.trɪ.kət/',pos:'adj.',sentence:'The inside of this watch is quite intricate.',image:'gear_illustration.png',answer:'错综复杂的；复杂精细的',options:['表明；指示；暗示','错综复杂的；复杂精细的','使醉；使陶醉','拯救；救出'],tip:'intricate 常用来形容结构、细节或设计复杂精细。'},
  {word:'resilient',phonetic:'/rɪˈzɪl.jənt/',pos:'adj.',sentence:'A resilient person can recover after difficulties.',image:null,answer:'有韧性的；能迅速恢复的',options:['脆弱的；易损坏的','有韧性的；能迅速恢复的','短暂的；临时的','相似的；类似的'],tip:'resilient 强调受到压力或挫折后恢复、适应的能力。'},
  {word:'preserve',phonetic:'/prɪˈzɝːv/',pos:'v.',sentence:'We should preserve these historic buildings.',image:null,answer:'保护；保存；维持',options:['减少；削弱','交换；替代','保护；保存；维持','拒绝；否认'],tip:'preserve 表示保护某物不受损害，也可以表示保存。'}]},
 {title:'第一轮复习',short:'拼写辨析',type:'spelling-choice',desc:'根据词义和图片线索，识别正确拼写',items:[
  {meaning:'错综复杂的；复杂精细的',phonetic:'/ˈɪn.trɪ.kət/',image:'gear_illustration.png',answer:'intricate',options:['extricate','indicate','intoxicate','intricate'],tip:'intricate 表示复杂精细；注意与 extricate（解救）区分。'},
  {meaning:'经理；主管',phonetic:'/ɪɡˈzek.jə.tɪv/',image:'office_illustration.png',answer:'executive',options:['exclusive','executive','excessive','expensive'],tip:'executive 可作名词，表示主管、管理人员。'},
  {meaning:'有韧性的；能恢复的',phonetic:'/rɪˈzɪl.jənt/',image:null,answer:'resilient',options:['resistant','resilient','relevant','resonant'],tip:'resilient 强调恢复力，resistant 更强调抵抗力。'}]},
 {title:'第二轮复习',short:'看图拼写',type:'picture-spell',desc:'结合图片提示，输入完整单词',items:[
  {prefix:'exe',word:'executive',pos:'n.',meaning:'经理；主管',image:'office_illustration.png',tip:'executive：经理、主管；注意 exe 后面还需补全 cutive。'},
  {prefix:'intr',word:'intricate',pos:'adj.',meaning:'错综复杂的；复杂精细的',image:'gear_illustration.png',tip:'intricate：复杂精细的；常用于描述结构或细节。'},
  {prefix:'pre',word:'preserve',pos:'v.',meaning:'保护；保存；维持',image:null,tip:'preserve：保护、保存；注意拼写中的 serve。'}]},
 {title:'第二轮复习',short:'语境拼写',type:'context-spell',desc:'结合英文语境，补全目标单词',items:[
  {word:'executive',meaning:'经理；主管',sentence:'The company is looking for a new ______ to lead the project.',tip:'句意：公司正在寻找一位新的主管来领导这个项目。'},
  {word:'preserve',meaning:'保护；保存',sentence:'We should ______ the old buildings for future generations.',tip:'句意：我们应该为后代保护这些古老建筑。'},
  {word:'resilient',meaning:'有韧性的；能迅速恢复的',sentence:'Children are often more ______ than adults expect.',tip:'句意：孩子往往比成年人想象的更有韧性。'}]}
];
const courses=[
 {cat:'member',icon:'👑',title:'PRO会员学习权益',desc:'解锁专属词库、学习工具与进阶体验。',tag:'会员服务',cta:'查看权益'},
 {cat:'exam',icon:'📘',title:'四六级高频词专项课',desc:'围绕考试高频词汇，搭配练习与阶段复习。',tag:'考试课程',cta:'课程详情'},
 {cat:'exam',icon:'🎓',title:'考研核心词汇进阶课',desc:'按主题与难度组织词汇，适合备考阶段学习。',tag:'考试课程',cta:'了解课程'},
 {cat:'exam',icon:'🌍',title:'雅思词汇与真题训练',desc:'结合常见话题词汇与真题题型练习。',tag:'考试课程',cta:'免费试听'},
 {cat:'service',icon:'🚀',title:'错词专项强化',desc:'根据错词记录生成针对性的复习练习。',tag:'学习服务',cta:'体验训练'},
 {cat:'service',icon:'🎧',title:'听音辨词训练',desc:'通过发音识别与词义选择，提高听辨熟悉度。',tag:'学习服务',cta:'开始体验'},
 {cat:'welfare',icon:'🎁',title:'新用户公开体验课',desc:'体验课程内容与练习流程，再决定是否继续。',tag:'活动福利',cta:'领取体验'},
 {cat:'welfare',icon:'🎟️',title:'学习计划限时福利',desc:'查看当前可参与的学习活动与优惠信息。',tag:'活动福利',cta:'查看福利'}
];
let mode='fast',stageIndex=0,itemIndex=0,correctCount=0,wrongCount=0,answered=false,typed='',toastTimer,learned=0,reviewed=0,mistakeForCurrent=false,unknownWords=[],reviewTab='phrases';
function setMode(next){mode=next;document.getElementById('modeSwitch').classList.toggle('play',next==='play');document.getElementById('fastModeBtn').classList.toggle('active',next==='fast');document.getElementById('playModeBtn').classList.toggle('active',next==='play');document.getElementById('fastHome').style.display=next==='fast'?'block':'none';document.getElementById('playHome').style.display=next==='play'?'block':'none';}
function showPage(id){document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));document.getElementById(id).classList.add('active');document.body.classList.toggle('home-mode',id==='homePage');document.body.classList.toggle('learning-mode',id==='studyPage');const nav=document.querySelector('.bottom-nav');if(nav)nav.style.display=id==='homePage'?'grid':'none';try{window.scrollTo(0,0);}catch(scrollError){}}
function goHome(){showPage('homePage');setNav('home');}
function setNav(key){document.querySelectorAll('.nav-item').forEach(n=>n.classList.toggle('active',n.dataset.nav===key));}
function navigate(key){setNav(key);if(key==='home'){goHome();return;}if(key==='study'){showPage('otherPage');setOther('学习','🎯','继续你的学习','从新学、复习或专项训练开始，逐步巩固记忆。');return;}if(key==='training'){showPage('otherPage');setOther('训练场','⚔️','挑战你的词汇掌握度','通过不同题型检验词汇记忆与拼写能力。');return;}if(key==='me'){showPage('otherPage');setOther('我的','👤','你的学习档案','查看学习进度、连续打卡和个人学习设置。');}}
function setOther(title,emoji,heading,desc){document.getElementById('otherTitle').textContent=title;document.getElementById('otherEmoji').textContent=emoji;document.getElementById('otherHeading').textContent=heading;document.getElementById('otherDesc').textContent=desc;}
function startJourney(startAt=0){stageIndex=startAt;itemIndex=0;correctCount=0;wrongCount=0;answered=false;typed='';showPage('studyPage');setNav('study');renderStudy();}
function renderStudy(){const s=stages[stageIndex];document.getElementById('studyTitle').textContent=stageIndex<2?'第一轮 · '+s.short:'第二轮 · '+s.short;document.getElementById('studySubtitle').textContent=`${s.desc} · 第 ${itemIndex+1}/${s.items.length} 题`;document.getElementById('stageTrack').innerHTML=stages.map((x,i)=>`<div class="stage-chip ${i===stageIndex?'current':i<stageIndex?'done':''}"><b>${i<stageIndex?'✓':'0'+(i+1)}</b>${x.short}</div>`).join('');document.getElementById('studyProgressBar').style.width=`${((stageIndex+itemIndex/stages[stageIndex].items.length)/4)*100}%`;const target=document.getElementById('studyContent');if(itemIndex>=s.items.length){target.innerHTML=`<div class="card round-complete"><div class="big-check">✓</div><h2>${s.title}完成</h2><p>本轮完成 ${s.items.length} 道练习。继续下一轮，逐步巩固单词记忆。</p><div class="summary-stats"><div><b>${correctCount}</b><small>累计答对</small></div><div><b>${wrongCount}</b><small>需要加强</small></div></div><button class="primary" data-action="nextStage()">${stageIndex===3?'查看学习总结':'进入下一轮'}　›</button></div>`;return;}const item=s.items[itemIndex];answered=false;typed='';mistakeForCurrent=false;if(s.type==='meaning')renderMeaning(item);else if(s.type==='spelling-choice')renderSpellingChoice(item);else if(s.type==='picture-spell')renderPictureSpell(item);else renderContextSpell(item);}
function imageHTML(src,cls='gear-img'){return src?`<img class="${cls}" src="${imageSource(src)}" alt="题目图片线索">`:''}
function renderMeaning(item){const target=document.getElementById('studyContent');target.innerHTML=`<div class="card prompt-card"><div class="round-eyebrow">ROUND 01 · 第一轮学习</div><div class="question-word">${item.word}</div><div class="phonetic">${item.phonetic} <button class="round-action" style="padding:4px 8px;margin-left:4px" data-action="speak('${item.word}')">🔊 发音</button></div>${item.image?imageHTML(item.image):`<div style="font-size:54px;margin:16px 0">${item.word==='resilient'?'🌱':'🏛️'}</div>`}<div class="example">${item.sentence}</div></div><div class="question-text">请选择这个单词的正确释义</div><div class="choice-grid" id="choiceGrid">${item.options.map((o,i)=>`<button class="answer-choice" data-action="chooseMeaning(${i})"><span class="choice-letter">${'ABCD'[i]}</span>${o}</button>`).join('')}</div><div class="feedback" id="answerFeedback"></div><button class="main-next" id="nextQuestionButton" data-action="advanceItem()">下一题　›</button>`;}
function chooseMeaning(i){
 if(answered)return;
 const item=stages[stageIndex].items[itemIndex],buttons=[...document.querySelectorAll('.answer-choice')],correct=item.options.indexOf(item.answer);
 buttons.forEach(b=>b.classList.remove('wrong'));
 if(i!==correct){
  if(!mistakeForCurrent){wrongCount++;mistakeForCurrent=true;}
  buttons[i].classList.add('wrong');
  feedback(false,'再试一次','先不要跳过这道题，重新选择正确释义后再继续。');
  return;
 }
 answered=true;correctCount++;
 buttons.forEach((b,j)=>{b.disabled=true;if(j===correct)b.classList.add('correct')});
 feedback(true,'回答正确',item.tip);
 if(mistakeForCurrent)showWordReview(item);else showNext();
}
function renderSpellingChoice(item){const target=document.getElementById('studyContent');target.innerHTML=`<div class="card prompt-card"><div class="round-eyebrow">ROUND 02 · 第一轮复习</div><div class="question-word" style="font-size:27px">${item.meaning}</div><div class="phonetic">${item.phonetic}</div><button class="image-hint-btn" data-action="showClue('${item.image||''}')">▧　查看图片线索</button><div style="font-size:11px;color:#92a0b3;margin-top:10px">根据词义和图片线索，选择正确的英文拼写</div></div><div class="choice-grid" style="margin-top:12px" id="choiceGrid">${item.options.map((o,i)=>`<button class="answer-choice" style="min-height:67px;text-align:center;font-size:14px" data-action="chooseSpelling(${i})"><span class="choice-letter">${'ABCD'[i]}　</span>${o}</button>`).join('')}</div><div class="feedback" id="answerFeedback"></div><button class="main-next" id="nextQuestionButton" data-action="advanceItem()">下一题　›</button>`;}
function chooseSpelling(i){
 if(answered)return;
 const item=stages[stageIndex].items[itemIndex],buttons=[...document.querySelectorAll('.answer-choice')],correct=item.options.indexOf(item.answer);
 buttons.forEach(b=>b.classList.remove('wrong'));
 if(i!==correct){
  if(!mistakeForCurrent){wrongCount++;mistakeForCurrent=true;}
  buttons[i].classList.add('wrong');
  feedback(false,'再试一次','请继续辨认正确拼写，选对后才能进入下一步。');
  return;
 }
 answered=true;correctCount++;
 buttons.forEach((b,j)=>{b.disabled=true;if(j===correct)b.classList.add('correct')});
 feedback(true,'拼写正确',item.tip);
 if(mistakeForCurrent)showWordReview(item);else showNext();
}
function fallbackPicture(word){return `<svg class="office-img" viewBox="0 0 340 190" role="img" aria-label="词汇图片提示"><rect x="1" y="1" width="338" height="188" rx="18" fill="#edf5ff"/><path d="M20 150 Q85 106 145 145 T320 140 V180 H20Z" fill="#cde8d6"/><g transform="translate(126 34)"><rect x="0" y="45" width="88" height="90" rx="13" fill="#d8e8ff" stroke="#83a8e8" stroke-width="3"/><path d="M8 48 Q44 26 80 48" fill="none" stroke="#83a8e8" stroke-width="5"/><path d="M44 90 Q15 61 27 45 Q51 46 44 90Z" fill="#57b982"/><path d="M44 90 Q72 59 65 43 Q43 48 44 90Z" fill="#80cf91"/><path d="M44 90 V125" stroke="#398d61" stroke-width="4"/><path d="M20 111 Q44 121 68 111" fill="none" stroke="#89b3e9" stroke-width="3"/></g><g fill="#fff"><circle cx="68" cy="48" r="10"/><circle cx="85" cy="40" r="15"/><circle cx="101" cy="49" r="9"/></g><text x="170" y="174" text-anchor="middle" font-size="11" font-weight="700" fill="#7797c4">${word==='preserve'?'PRESERVE':'WORD CLUE'}</text></svg>`;}
function renderPictureSpell(item){const letters=item.word.length-(item.prefix||'').length;document.getElementById('studyContent').innerHTML=`<div class="card prompt-card"><div class="round-eyebrow">ROUND 03 · 第二轮复习 · 看图拼写</div>${item.image?imageHTML(item.image,'office-img'):fallbackPicture(item.word)}<div class="mask-word">${item.prefix}${'＿'.repeat(letters)}</div><div class="meaning-line"><span>${item.pos}</span>${item.meaning}</div><div class="typing-row"><span class="typing-prefix">${item.prefix}</span><input class="typing-input" id="typingInput" value="" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="补全单词" data-input-action="typed"></div><div class="keyboard" id="keyboard">${keyboardHTML()}</div><div class="feedback" id="answerFeedback"></div><div class="typing-actions"><button class="clear" data-action="deleteTyped()">⌫ 删除</button><button class="submit" id="submitTypedButton" data-action="submitPictureSpell()">确认</button></div><button class="main-next" id="nextQuestionButton" data-action="advanceItem()">下一题　›</button></div>`;}
function renderContextSpell(item){document.getElementById('studyContent').innerHTML=`<div class="card prompt-card"><div class="round-eyebrow">ROUND 04 · 第二轮复习 · 语境拼写</div><div class="pos-pill">${item.meaning}</div><div class="question-text" style="margin-top:20px">根据句意，输入空缺处的单词</div><div class="context-box">${item.sentence.replace('______','<span style="display:inline-block;min-width:85px;border-bottom:2px solid #75a2f5;color:#2768ed;font-weight:900">'+(typed||'　　')+'</span>')}</div><div class="typing-row"><input class="typing-input context-input" id="typingInput" value="${typed}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="输入完整单词" data-input-action="typed"></div><div class="keyboard" id="keyboard">${keyboardHTML()}</div><div class="feedback" id="answerFeedback"></div><div class="typing-actions"><button class="clear" data-action="deleteTyped()">⌫ 删除</button><button class="submit" id="submitTypedButton" data-action="submitContextSpell()">提交</button></div><button class="main-next" id="nextQuestionButton" data-action="advanceItem()">下一题　›</button></div>`;}
function keyboardHTML(){const rows=['qwertyuiop','asdfghjkl','zxcvbnm'];return rows.map(row=>`<div class="key-row">${row.split('').map(k=>`<button class="key" data-action="appendKey('${k}')">${k}</button>`).join('')}</div>`).join('')+`<div class="key-row"><button class="key wide" data-action="clearTyped()">清空</button><button class="key wide" data-action="deleteTyped()">⌫ 删除</button></div>`;}
function appendKey(k){if(answered)return;typed+=k;syncTypingInput();}
function deleteTyped(){if(answered)return;typed=typed.slice(0,-1);syncTypingInput();}
function clearTyped(){if(answered)return;typed='';syncTypingInput();}
function syncTypingInput(){const input=document.getElementById('typingInput');if(input){input.value=typed;input.focus();}if(stages[stageIndex].type==='context-spell'){const box=document.querySelector('.context-box');const item=stages[stageIndex].items[itemIndex];box.innerHTML=item.sentence.replace('______','<span style="display:inline-block;min-width:85px;border-bottom:2px solid #75a2f5;color:#2768ed;font-weight:900">'+(typed||'　　')+'</span>');}}
function submitPictureSpell(){
 const item=stages[stageIndex].items[itemIndex],full=(item.prefix||'')+typed;
 if(full.toLowerCase()!==item.word.toLowerCase()){
  if(!mistakeForCurrent){wrongCount++;mistakeForCurrent=true;}
  feedback(false,'还差一点，再试一次','可以删除或补充字母，输入正确拼写后继续。');
  return;
 }
 correctCount++;answered=true;feedback(true,'拼写正确',item.tip);
 document.querySelectorAll('.key').forEach(k=>k.disabled=true);const submit=document.getElementById('submitTypedButton');if(submit)submit.disabled=true;const field=document.getElementById('typingInput');if(field)field.disabled=true;
 if(mistakeForCurrent)showWordReview(item);else showNext();
}
function submitContextSpell(){
 const item=stages[stageIndex].items[itemIndex];
 if(typed.trim().toLowerCase()!==item.word.toLowerCase()){
  if(!mistakeForCurrent){wrongCount++;mistakeForCurrent=true;}
  feedback(false,'再检查一下拼写','修改输入内容后重新提交，答对后才能继续。');
  return;
 }
 correctCount++;answered=true;feedback(true,'填空正确',item.tip);
 document.querySelectorAll('.key').forEach(k=>k.disabled=true);const submit=document.getElementById('submitTypedButton');if(submit)submit.disabled=true;const field=document.getElementById('typingInput');if(field)field.disabled=true;
 if(mistakeForCurrent)showWordReview(item);else showNext();
}
const reviewLexicon={
 intricate:{pos:'adj.',meaning:'错综复杂的；复杂精细的',frequency:3,translation:'这块手表的内部结构相当复杂精细。',phrases:[['intricate design','复杂精细的设计'],['intricate details','错综复杂的细节'],['intricate pattern','复杂的图案']],synonyms:[['complicated','复杂的'],['elaborate','精细复杂的']],derived:[['intricacy','n. 复杂；错综'],['intricately','adv. 复杂精细地']],root:'来自拉丁语 intricatus，含有“使纠缠、使复杂”的意思。'},
 resilient:{pos:'adj.',meaning:'有韧性的；能迅速恢复的',frequency:4,translation:'有韧性的人能够在困难之后恢复。',phrases:[['highly resilient','极具韧性的'],['resilient material','有弹性的材料'],['resilient economy','有韧性的经济']],synonyms:[['tough','坚韧的'],['adaptable','适应力强的']],derived:[['resilience','n. 韧性；恢复力'],['resiliently','adv. 坚韧地']],root:'常与“回弹、恢复”这一含义联系记忆。'},
 preserve:{pos:'v.',meaning:'保护；保存；维持',frequency:4,translation:'我们应该保护这些历史建筑。',phrases:[['preserve the environment','保护环境'],['preserve tradition','保留传统'],['well-preserved','保存完好的']],synonyms:[['protect','保护'],['maintain','维持']],derived:[['preservation','n. 保护；保存'],['preservative','n. 防腐剂；保护性的']],root:'pre-（在前、事先）+ serve（保持、守护），联想“提前守护”。'},
 executive:{pos:'n.',meaning:'经理；主管；行政人员',frequency:5,translation:'公司正在寻找一位新的主管来领导这个项目。',phrases:[['chief executive','首席执行官'],['executive director','执行董事'],['executive decision','行政决策']],synonyms:[['administrator','管理人员'],['manager','经理']],derived:[['execute','v. 执行'],['execution','n. 执行；实施']],root:'与 execute（执行）同源，记住“负责执行事务的人”。'}
};
function reviewDataFor(item){
 const word=item.word||item.answer||'word';
 const related=stages.flatMap(x=>x.items).filter(x=>(x.word||x.answer||'').toLowerCase()===word.toLowerCase());
 const lex=reviewLexicon[word.toLowerCase()]||{};
 const findValue=(key)=>item[key]||related.map(x=>x[key]).find(Boolean)||'';
 let meaning=item.meaning||((item.answer&&item.answer.toLowerCase()!==word.toLowerCase())?item.answer:'')||related.map(x=>x.meaning||((x.answer&&x.answer.toLowerCase()!==word.toLowerCase())?x.answer:'')).find(Boolean)||lex.meaning||'结合本题释义进行记忆';
 return {word,phonetic:findValue('phonetic')||'/ pronunciation /',pos:findValue('pos')||lex.pos||'词汇',meaning,image:findValue('image'),sentence:findValue('sentence'),tip:findValue('tip')||'结合词义、发音和例句进行记忆。',frequency:lex.frequency||3,translation:lex.translation||'',phrases:lex.phrases||[[word+' meaning','单词含义'],[word+' example','单词例句']],synonyms:lex.synonyms||[['related word','相关表达']],derived:lex.derived||[['word form','词形变化']],root:lex.root||'通过词义、词形和语境建立记忆联系。'};
}
function reviewFallbackSVG(word){
 const motif=word==='resilient'?'<path d="M170 128 C140 93 153 54 177 44 C195 72 190 102 170 128Z" fill="#65bd8b"/><path d="M171 128 C206 93 234 98 242 118 C222 139 197 140 171 128Z" fill="#8bd3a7"/><path d="M170 128 L171 171" stroke="#528e69" stroke-width="6" stroke-linecap="round"/>':word==='preserve'?'<path d="M95 151 L170 87 L245 151 V184 H95Z" fill="#d6e8ff"/><path d="M123 132 V181 M170 132 V181 M217 132 V181" stroke="#6d96d5" stroke-width="9"/>':'<rect x="112" y="72" width="116" height="100" rx="15" fill="#dbeaff" stroke="#7da5e9" stroke-width="4"/><path d="M127 91 L212 151 M212 91 L127 151 M170 72 V172" stroke="#6c92d0" stroke-width="8" stroke-linecap="round"/><circle cx="170" cy="122" r="17" fill="#fff" stroke="#f2ba49" stroke-width="6"/>';
 return `<svg class="review-fallback" viewBox="0 0 340 205" role="img" aria-label="${word}记忆插图"><rect width="340" height="205" rx="18" fill="#fff1bf"/><circle cx="55" cy="45" r="24" fill="#fff8df"/><circle cx="285" cy="40" r="18" fill="#ffe49b"/><path d="M0 160 Q72 115 145 154 T340 148 V205 H0Z" fill="#ffe6a3"/>${motif}<text x="170" y="194" text-anchor="middle" font-size="12" font-weight="800" fill="#8c7741">WORD MEMORY</text></svg>`;
}
function showWordReview(item){
 const d=reviewDataFor(item);reviewTab='phrases';
 const img=d.image?`<img class="review-illustration" src="${imageSource(d.image)}" alt="${d.word}记忆插图">`:reviewFallbackSVG(d.word);
 const defs=`<div class="review-def-row"><span class="review-pos gold">${d.pos}</span><span>${d.meaning}</span></div>`;
 document.getElementById('wordReviewOverlay').innerHTML=`
  <div class="review-status"><span>单词复习</span><span class="review-status-icons"><button data-action="showToast('已加入生词收藏')" aria-label="收藏单词">☆</button><button data-action="showToast('单词笔记功能为示意')" aria-label="单词笔记">▤</button><button data-action="showToast('更多功能')" aria-label="更多">•••</button></span></div>
  <div class="review-word-head"><h1>${d.word}</h1><div class="review-pron-line"><button data-action="speak('${d.word}')" aria-label="播放发音">◖♪</button><span>${d.phonetic}</span></div></div>
  <div class="review-defs">${defs}</div>
  <section class="review-memory-card"><div class="review-memory-meta"><span class="review-pos gold">${d.pos}</span><span>考频 <b class="stars">${'★'.repeat(d.frequency)}<i>${'☆'.repeat(5-d.frequency)}</i></b></span></div><div class="review-picture">${img}</div><div class="review-sentence">${d.sentence||`Remember the word <b>${d.word}</b> in context.`}</div><div class="review-translation">${d.translation||d.meaning}</div></section>
  <div class="review-dots"><i class="active"></i><i></i><i></i><i></i><i></i><i></i></div>
  <section class="review-detail-card"><div class="review-tab-content" id="reviewTabContent"></div><div class="review-tabs"><button class="active" data-tab="phrases" data-action="setReviewTab('phrases')">词组搭配</button><button data-tab="synonyms" data-action="setReviewTab('synonyms')">同义替换</button><button data-tab="derived" data-action="setReviewTab('derived')">派生</button><button data-tab="root" data-action="setReviewTab('root')">词根</button></div></section>
  <div class="review-actions"><button class="review-unknown" data-action="markUnknownAndContinue()">不认识</button><button class="review-continue" data-action="continueAfterReview()">继续</button></div>`;
 document.getElementById('wordReviewOverlay').dataset.word=d.word;
 document.getElementById('wordReviewOverlay').classList.remove('show');
 document.getElementById('wordReviewOverlay').scrollTop=0;
 requestAnimationFrame(()=>document.getElementById('wordReviewOverlay').classList.add('show'));
 setReviewTab('phrases');
}
function setReviewTab(tab){
 reviewTab=tab;const overlay=document.getElementById('wordReviewOverlay');const d=reviewDataFor(stages[stageIndex].items[itemIndex]);
 overlay.querySelectorAll('.review-tabs button').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));
 const content=document.getElementById('reviewTabContent');
 if(tab==='root'){content.innerHTML=`<div class="review-root-note">${d.root}</div>`;return;}
 const rows=d[tab]||[];content.innerHTML=rows.map(r=>`<div class="review-phrase-row"><b>${r[0]}</b><span>${r[1]}</span></div>`).join('');
}
function hideWordReview(){const overlay=document.getElementById('wordReviewOverlay');if(overlay)overlay.classList.remove('show');}
function continueAfterReview(){hideWordReview();advanceItem();}
function markUnknownAndContinue(){const word=document.getElementById('wordReviewOverlay').dataset.word;if(word&&!unknownWords.includes(word))unknownWords.push(word);showToast('已标记为待复习词汇');continueAfterReview();}
function feedback(good,title,desc){const el=document.getElementById('answerFeedback');el.className='feedback show '+(good?'good':'bad');el.innerHTML=`<b>${good?'✓':'✦'} ${title}</b><div>${desc}</div>`;}
function showNext(){const b=document.getElementById('nextQuestionButton');if(b)b.classList.add('show');}
function advanceItem(){itemIndex++;renderStudy();}
function nextStage(){if(stageIndex<3){stageIndex++;itemIndex=0;renderStudy();return;}finishJourney();}
function finishJourney(){document.getElementById('studyTitle').textContent='学习总结';document.getElementById('studySubtitle').textContent='四轮练习已完成';document.getElementById('stageTrack').innerHTML=stages.map((x)=>`<div class="stage-chip done"><b>✓</b>${x.short}</div>`).join('');document.getElementById('studyProgressBar').style.width='100%';document.getElementById('studyContent').innerHTML=`<div class="card summary-card"><div class="big-check" style="margin:0 auto">🏆</div><h2 style="margin:12px 0 4px">今天的单词挑战完成！</h2><p style="color:#8795aa;font-size:12px">你已完成看词识义、拼写辨析、看图拼写和语境拼写四轮训练。</p><div class="score">${correctCount} / ${correctCount+wrongCount}</div><div class="summary-stats"><div><b>${correctCount}</b><small>答对题数</small></div><div><b>${wrongCount}</b><small>待巩固题数</small></div></div><button class="primary" style="width:100%" data-action="goHome()">返回首页</button><button class="soft-btn" style="width:100%;margin-top:9px" data-action="startJourney(0)">再练一遍</button></div>`;document.getElementById('homeProgress').style.width='35%';document.getElementById('homeProgressText').textContent='12 / 3527 词';}
function showClue(src){let img=src?`<img class="modal-img" src="${imageSource(src)}" alt="图片线索">`:`<div style="font-size:65px;text-align:center;padding:20px">🌱</div>`;openModal('图片线索',img+'<p style="text-align:center">观察图像，结合释义辨认正确拼写。</p>','返回练习');}
function speak(text){if('speechSynthesis'in window){window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.rate=.86;window.speechSynthesis.speak(u);}else showToast('当前浏览器暂不支持发音');}
function showCourses(cat='all'){filterCourses(cat,document.querySelector(`.cat-tab[data-cat="${cat}"]`));showPage('coursesPage');setNav('home');}
function filterCourses(cat,el){document.querySelectorAll('.cat-tab[data-cat]').forEach(t=>t.classList.toggle('active',t.dataset.cat===cat));const list=document.getElementById('courseList');list.innerHTML='';courses.filter(c=>cat==='all'||c.cat===cat).forEach(c=>{const item=document.createElement('div');item.className='course-item';item.innerHTML=`<div class="course-icon">${c.icon}</div><div class="course-info"><b>${c.title}</b><p>${c.desc}</p><span class="sponsor">${c.tag} · 推广内容</span></div><button>${c.cta} ›</button>`;item.querySelector('button').onclick=()=>openCourse(c);list.appendChild(item);});}
function openCourse(c){
 const isIelts = /雅思|IELTS/i.test(c.title+' '+c.desc);
 const isTrial = /开始体验|免费试听|领取体验|体验训练/.test(c.cta||'');
 if(isIelts || isTrial){openIeltsQuizAd(c);return;}
 openModal(c.title,`<p>${c.desc}</p><p>可以先体验部分练习内容，再根据自己的学习计划决定是否继续。</p><div style="background:#f1f6ff;border-radius:12px;padding:12px;color:#52719a;font-size:11px">本页面为商业内容交互示意，具体课程权益与价格以上线信息为准。</div>`,'开始体验',()=>{closeModal();startJourney(0);});
}
let quizAdAnswered=false;
function openIeltsQuizAd(course=null){
 quizAdAnswered=false;
 const backdrop=document.getElementById('quizAdBackdrop');
 const title=document.getElementById('quizAdTitle');
 if(title)title.innerHTML='2024年雅思真题风格练习 <span>模拟题</span>';
 document.querySelectorAll('.quiz-ad-option').forEach(btn=>{btn.disabled=false;btn.classList.remove('selected-wrong','correct');});
 const feedback=document.getElementById('quizAdFeedback');feedback.className='quiz-ad-feedback';feedback.textContent='';
 const cta=document.getElementById('quizAdCta');cta.disabled=true;cta.textContent='答对后了解课程';
 backdrop.classList.add('show');backdrop.setAttribute('aria-hidden','false');
 document.body.style.overflow='hidden';
}
function chooseQuizAdOption(index){
 if(quizAdAnswered)return;
 const buttons=[...document.querySelectorAll('.quiz-ad-option')];
 const feedback=document.getElementById('quizAdFeedback');
 buttons.forEach(b=>b.classList.remove('selected-wrong','correct'));
 if(index!==0){
  buttons[index].classList.add('selected-wrong');
  feedback.className='quiz-ad-feedback show wrong';
  feedback.innerHTML='<b>再想一想</b>　“alleviate traffic congestion”表示“缓解交通拥堵”，请重新选择。';
  return;
 }
 quizAdAnswered=true;buttons[0].classList.add('correct');
 buttons.forEach(b=>b.disabled=true);
 feedback.className='quiz-ad-feedback show right';
 feedback.innerHTML='<b>✓ 回答正确</b>　alleviate 意为“缓解、减轻”，常与 pressure、problem、congestion 等词搭配。';
 const cta=document.getElementById('quizAdCta');cta.disabled=false;cta.textContent='了解雅思课程方案　›';
}
function openIeltsCourseDetails(){
 if(!quizAdAnswered){showToast('先完成这道练习题');return;}
 closeQuizAd();
 openModal('雅思词汇与真题训练',`<p>结合雅思高频词汇、阅读语境与专项练习，帮助你建立持续的备考节奏。</p><div style="background:#f1f6ff;border-radius:14px;padding:13px;color:#49678f;font-size:11px;line-height:1.7"><b style="color:#264c83">课程体验内容</b><br>• 高频词汇与场景记忆<br>• 阅读题型与词汇应用<br>• 阶段练习与错题巩固</div><p style="font-size:10px;color:#9aa6b7">课程安排、适用人群及实际效果请以正式课程说明为准。</p>`,'知道了',closeModal);
}
function closeQuizAd(){const backdrop=document.getElementById('quizAdBackdrop');if(backdrop){backdrop.classList.remove('show');backdrop.setAttribute('aria-hidden','true');}document.body.style.overflow='';}
function openModal(title,body,action='知道了',callback=null){document.getElementById('modalTitle').textContent=title;document.getElementById('modalBody').innerHTML=body;const btn=document.getElementById('modalAction');btn.textContent=action;btn.onclick=callback||closeModal;document.getElementById('modalBackdrop').classList.add('show');}
function closeModal(){document.getElementById('modalBackdrop').classList.remove('show');}
function showToast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),1850);}

/* Mobile-safe delegated interactions: all controls use external JS listeners. */
function splitActionArguments(source){
  var args=[],token='',quote='',escaped=false,depth=0;
  for(var i=0;i<source.length;i++){
    var ch=source.charAt(i);
    if(quote){
      token+=ch;
      if(escaped){escaped=false;continue;}
      if(ch.charCodeAt(0)===92){escaped=true;continue;}
      if(ch===quote)quote='';
      continue;
    }
    if(ch==="'"||ch==='"'){quote=ch;token+=ch;continue;}
    if(ch==='('||ch==='['||ch==='{'){depth++;token+=ch;continue;}
    if(ch===')'||ch===']'||ch==='}'){depth--;token+=ch;continue;}
    if(ch===','&&depth===0){args.push(token.trim());token='';continue;}
    token+=ch;
  }
  if(token.trim()!=='')args.push(token.trim());
  return args;
}
function parseActionArgument(value,element){
  if(value==='this'||value==='event.target')return element;
  if(value==='true')return true;
  if(value==='false')return false;
  if(value==='null')return null;
  if(value!==''&&String(Number(value))===value)return Number(value);
  var first=value.charAt(0),last=value.charAt(value.length-1);
  if((first==="'"&&last==="'")||(first==='"'&&last==='"'))return value.slice(1,-1);
  return value;
}
function runDataAction(element,event){
  var expression=element.getAttribute('data-action');
  if(!expression)return;
  if(expression==='if(event.target===this)closeModal()'){
    if(event.target===element)closeModal();
    return;
  }
  if(expression==='if(event.target===this)closeQuizAd()'){
    if(event.target===element)closeQuizAd();
    return;
  }
  var open=expression.indexOf('('), close=expression.lastIndexOf(')');
  if(open<1||close!==expression.length-1)return;
  var actionName=expression.slice(0,open);
  if(!/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(actionName))return;
  var action=window[actionName];
  if(typeof action!=='function')return;
  var rawArgs=expression.slice(open+1,close);
  var args=rawArgs.trim()===''?[]:splitActionArguments(rawArgs).map(function(value){return parseActionArgument(value,element);});
  action.apply(element,args);
}
document.addEventListener('click',function(event){
  var node=event.target;
  if(node&&node.nodeType===3)node=node.parentNode;
  while(node&&node!==document&&!(node.getAttribute&&node.hasAttribute('data-action')))node=node.parentNode;
  if(node&&node!==document)runDataAction(node,event);
},false);
document.addEventListener('input',function(event){
  if(event.target&&event.target.getAttribute&&event.target.getAttribute('data-input-action')==='typed')typed=String(event.target.value||'').toLowerCase();
},false);

/* Explicit global exports for mobile WebViews. */
window.imageSource=imageSource;
window.setMode=setMode;
window.showPage=showPage;
window.goHome=goHome;
window.setNav=setNav;
window.navigate=navigate;
window.setOther=setOther;
window.startJourney=startJourney;
window.renderStudy=renderStudy;
window.imageHTML=imageHTML;
window.renderMeaning=renderMeaning;
window.chooseMeaning=chooseMeaning;
window.renderSpellingChoice=renderSpellingChoice;
window.chooseSpelling=chooseSpelling;
window.fallbackPicture=fallbackPicture;
window.renderPictureSpell=renderPictureSpell;
window.renderContextSpell=renderContextSpell;
window.keyboardHTML=keyboardHTML;
window.appendKey=appendKey;
window.deleteTyped=deleteTyped;
window.clearTyped=clearTyped;
window.syncTypingInput=syncTypingInput;
window.submitPictureSpell=submitPictureSpell;
window.submitContextSpell=submitContextSpell;
window.reviewDataFor=reviewDataFor;
window.reviewFallbackSVG=reviewFallbackSVG;
window.showWordReview=showWordReview;
window.setReviewTab=setReviewTab;
window.hideWordReview=hideWordReview;
window.continueAfterReview=continueAfterReview;
window.markUnknownAndContinue=markUnknownAndContinue;
window.feedback=feedback;
window.showNext=showNext;
window.advanceItem=advanceItem;
window.nextStage=nextStage;
window.finishJourney=finishJourney;
window.showClue=showClue;
window.speak=speak;
window.showCourses=showCourses;
window.filterCourses=filterCourses;
window.openCourse=openCourse;
window.openIeltsQuizAd=openIeltsQuizAd;
window.chooseQuizAdOption=chooseQuizAdOption;
window.openIeltsCourseDetails=openIeltsCourseDetails;
window.closeQuizAd=closeQuizAd;
window.openModal=openModal;
window.closeModal=closeModal;
window.showToast=showToast;
window.splitActionArguments=splitActionArguments;
window.parseActionArgument=parseActionArgument;
window.runDataAction=runDataAction;

document.addEventListener('DOMContentLoaded',()=>{filterCourses('all',document.querySelector('.cat-tab[data-cat="all"]'));});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeQuizAd();closeModal();return;}if(!document.getElementById('studyPage').classList.contains('active'))return;if(e.key==='Enter'&&!answered){const t=stages[stageIndex].type;if(t==='picture-spell')submitPictureSpell();if(t==='context-spell')submitContextSpell();}if(e.key==='Backspace'&&(!document.activeElement || document.activeElement.id!=='typingInput')){e.preventDefault();deleteTyped();}});
