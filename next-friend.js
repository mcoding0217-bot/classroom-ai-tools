/* "다음 친구 시작하기": 이 컴퓨터에 남은 학생 기록을 한 번에 지운다. [data-next-friend] 버튼에서 연다.
   새 사이트를 만들면 저장 이름을 KEYS에 넣는다 (끝이 *이면 앞부분이 같은 것 모두). 선생님 도구 기록은 넣지 않는다. */
(()=>{
  const KEYS=['ad-shorts-photos-v1','aice-future2','ad-shorts-v1','ai-cube-v1','ai-teach-v1','altino-drive-v1','altino-mission-*','cat-fish-steps-v1','codiny-mission-v1','codiny-sensor-v1','cpp-ai-buddy-v1','cpp-editor-v1','cube333-v1','cube-mission-easy','cube-mission-hard','drone-coding-*','drone-mission-stars','drone-practice-best-*','goodsPrompt.v1','hpp-v1','my-font-letter-v1','game-ingredients-v1','posterPrompt.v1','pp-drafts-v1','pygame-image-prompt-v1','python-ai-buddy-v2','python-editor-v1','shorts4-v1','shorts4-v2','space-bomb-steps-v1','storybook-v1','vibe-assistant-*','vibe-bomb-v1','vibe-jump-v1','vibe-mole-v1','webtoon4-v1',
    'lesson-altino-track-v1','lesson-cube-daily-v1','lesson-drone-license-v1','lesson-help-desk-v1','lesson-invention-studio-v1','lesson-future-car-v1','lesson-codiny-pair-v1','lesson-cube-pair-v1','lesson-python-bug-v1','lesson-drone-bug-v1','lesson-altino-bug-v1','lesson-ai-detective-v1','lesson-music-lab-v1','lesson-music-art-v1','lesson-music-bach-v1','lesson-album-maker-v1'];
  const DBS=['storybook-imgs','webtoon4-imgs'];
  const mine=k=>KEYS.some(p=>p.endsWith('*')?k.startsWith(p.slice(0,-1)):k===p);
  const found=()=>{try{return Object.keys(localStorage).filter(mine)}catch(e){return[]}};
  const drop=n=>new Promise(ok=>{try{const q=indexedDB.deleteDatabase(n);q.onsuccess=()=>ok(true);q.onerror=q.onblocked=()=>ok(false)}catch(e){ok(true)}});
  async function clear(){let ok=true;for(const k of found())try{localStorage.removeItem(k)}catch(e){ok=false}for(const r of await Promise.all(DBS.map(drop)))ok=ok&&r;return ok&&!found().length}
  const css=document.createElement('style');
  css.textContent='.nf{border:0;border-radius:24px;padding:26px;width:min(92vw,520px);color:#2b3350;font:18px/1.6 "Gowun Dodum","Malgun Gothic",sans-serif;word-break:keep-all}.nf::backdrop{background:rgba(255,226,130,.75)}.nf h2{font:400 27px/1.3 Jua,"Malgun Gothic",sans-serif;margin:0 0 8px}.nf p{margin:0 0 10px}.nf div{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}.nf button{font:400 19px/1.2 Jua,"Malgun Gothic",sans-serif;min-height:50px;padding:0 20px;border-radius:12px;border:2px solid #98a3c0;background:#fff;color:inherit;cursor:pointer}.nf .go{background:#ffcf3d;border-color:#dda900}.nf button:focus-visible{outline:3px solid #2f55d4;outline-offset:2px}';
  document.head.append(css);
  function open(){const d=document.createElement('dialog');d.className='nf';d.setAttribute('aria-labelledby','nf-t');
    d.innerHTML='<h2 id="nf-t">다음 친구가 시작할까요?</h2><p>이 컴퓨터에 남은 앞 친구의 <b>기록, 별, 쓰던 글과 코드</b>를 모두 지워요. 지우면 되돌릴 수 없어요.</p><p>저장할 작품이 있으면 먼저 저장하고, 열어 둔 다른 활동 창은 닫아 주세요.</p><div><button type="button" class="go" data-y>지우고 새로 시작</button><button type="button" data-n>그만두기</button></div>';
    document.body.append(d);d.addEventListener('close',()=>d.remove());d.querySelector('[data-n]').onclick=()=>d.close();
    d.querySelector('[data-y]').onclick=async()=>{const ok=await clear();d.innerHTML=ok?'<h2 id="nf-t">새로 시작할 수 있어요!</h2><p>앞 친구의 기록을 모두 지웠어요.</p><div><button type="button" class="go">좋아요</button></div>':'<h2 id="nf-t">조금 남았어요</h2><p>열어 둔 다른 활동 창을 모두 닫고 다시 눌러 주세요.</p><div><button type="button" class="go">알겠어요</button></div>';const b=d.querySelector('button');b.onclick=()=>d.close();b.focus()};
    d.showModal();d.querySelector('[data-n]').focus()}
  document.addEventListener('click',e=>{if(e.target.closest('[data-next-friend]'))open()});
  window.NextFriend={KEYS,DBS,mine,found,clear};
})();
