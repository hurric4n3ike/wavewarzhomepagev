"use client";

import { useEffect, useMemo } from "react";
import { usePrivy } from "@privy-io/react-auth";

const REST_OF_PAGE_HTML = `
<div class="hero-section">
  <div style="text-align:center;">
    <img src="/assets/logo-transparent.png" alt="WaveWarz" class="hero-logo">
    <div class="hero-title">Music Battles Meet Music Markets</div>
    <p class="hero-sub">Support the songs you feel, put your SOL where your vibes are — and profit if your selection lives on the charts.</p>
    <button class="btn-launch-hero" onclick="document.getElementById('artist-modal').style.display='flex'">Launch a Battle</button>
  </div>
</div>

<div class="stats-bar fade-up">
  <div class="stats-inner">
    <div class="stat-item"><div class="stat-val">$40K+</div><div class="stat-lbl">Trading Volume</div></div>
    <div class="stat-item"><div class="stat-val">44+</div><div class="stat-lbl">Main Events</div></div>
    <div class="stat-item"><div class="stat-val">645+</div><div class="stat-lbl">Quick Battlez</div></div>
    <div class="stat-item"><div class="stat-val" style="font-size:18px;">◎ Solana</div><div class="stat-lbl">Live on Mainnet</div></div>
  </div>
</div>

<div class="tabs-bar">
  <div class="tabs-inner">
    <div class="tab-group">
      <button class="tab tab-active-green" id="tab-quick" onclick="switchTab('quick')">Quick BattleZ</button>
      <button class="tab tab-inactive" id="tab-community" onclick="switchTab('community')">Community Battles</button>
    </div>
    <div class="tabs-right">
      <span style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:#22d3ee;letter-spacing:.08em;text-transform:uppercase;">
        <span class="live-ping"></span> Quick BattleZ Live
      </span>
      <a href="/audius/search" style="background:var(--green);color:#000;font-family:'Rajdhani',sans-serif;font-weight:700;font-size:11px;letter-spacing:.05em;text-transform:uppercase;padding:6px 10px;border-radius:6px;text-decoration:none;white-space:nowrap;">+ Quick BattleZ</a>
    </div>
  </div>
</div>

<div class="existing-section" id="section-quick">
  <div class="wrap">

    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
      <div class="existing-section-label">
        <span class="live-ping"></span>
        Active Quick BattleZ
      </div>
      <a href="/quick-battles" style="font-size:12px;color:var(--blue);text-decoration:none;font-weight:500;">View Quick BattleZ Queue →</a>
    </div>

    <a href="/v2/battles/BATTLE_ID" class="active-battle-card">
      <div class="active-battle-inner">
        <div class="abc-side" style="position:relative;">
          <div class="abc-badge"><span class="live-ping" style="width:6px;height:6px;background:#22d3ee;"></span>Active</div>
          <div style="margin-top:28px;">
            <div class="abc-artwork">🎵</div>
            <div class="abc-track">TRACK TITLE A</div>
            <div class="abc-artist">Artist Name</div>
            <div class="abc-price">◎ 0.0218</div>
          </div>
        </div>
        <div class="abc-vs">
          <div class="abc-vs-txt">VS</div>
          <div class="abc-timer" id="timer">13:47</div>
          <div style="font-size:10px;color:#6b7280;letter-spacing:.1em;text-transform:uppercase;">Left</div>
          <div class="waveform"><span></span><span></span><span></span><span></span><span></span></div>
          <button class="btn-jump">Jump In</button>
        </div>
        <div class="abc-side right">
          <div style="margin-top:4px;">
            <div class="abc-artwork" style="margin-left:auto;background:#1a2a3a;">🎵</div>
            <div class="abc-track">TRACK TITLE B</div>
            <div class="abc-artist">Artist Name</div>
            <div class="abc-price" style="color:var(--blue);">◎ 0.0194</div>
          </div>
        </div>
      </div>
    </a>

    <div style="display:flex;align-items:center;justify-content:space-between;margin:18px 0 10px;flex-wrap:wrap;gap:8px;">
      <div class="existing-section-label" style="margin:0;">Upcoming Quick BattleZ</div>
      <div style="display:flex;gap:8px;">
        <button class="btn-add-queue">Launch Next Quick Battle</button>
        <a href="/quick-battles" style="font-size:12px;color:var(--blue);text-decoration:none;font-weight:500;display:flex;align-items:center;">View all →</a>
      </div>
    </div>
    <div class="hscroll">
      <div class="queue-card next"><div class="queue-card-art">🎵</div><div class="queue-card-body"><div class="queue-card-title">Track A vs Track B</div><div class="queue-card-sub" style="color:#22d3ee;font-size:10px;font-weight:600;">NEXT TO LAUNCH</div></div></div>
      <div class="queue-card"><div class="queue-card-art">🎶</div><div class="queue-card-body"><div class="queue-card-title">Track C vs Track D</div><div class="queue-card-sub">Queued</div></div></div>
      <div class="queue-card"><div class="queue-card-art">🎸</div><div class="queue-card-body"><div class="queue-card-title">Track E vs Track F</div><div class="queue-card-sub">Queued</div></div></div>
      <div class="queue-card"><div class="queue-card-art">🥁</div><div class="queue-card-body"><div class="queue-card-title">Track G vs Track H</div><div class="queue-card-sub">Queued</div></div></div>
      <div class="queue-card"><div class="queue-card-art">🎤</div><div class="queue-card-body"><div class="queue-card-title">Track I vs Track J</div><div class="queue-card-sub">Queued</div></div></div>
    </div>

    <div style="margin-top:12px;padding:10px 14px;background:#1f2937;border:1px solid #374151;border-radius:6px;font-size:12px;color:#9ca3af;">
      ⚡ View <a href="/quick-battles" style="color:var(--blue);">recent completed Quick BattleZ</a> — battles powered by DJ Wavy AI judge &amp; community poll.
    </div>

  </div>
</div>

<div id="section-community" style="display:none;">
  <div class="wrap" style="padding:16px 16px;">
    <div class="community-tools">
      <div class="existing-section-label" style="margin:0;"><span class="live-ping" style="background:#22c55e;"></span>Active Community Battles</div>
      <input id="communitySearch" class="community-search" placeholder="Search active community battles by artist..." oninput="filterCommunityCards()">
      <a href="/v2/community/create" class="btn-add-queue" style="text-decoration:none;">Launch Community Battle</a>
    </div>
    <div class="hscroll" id="communityCards">
      <a data-artists="KATA YST ROCKY2GRIMEY" href="/v2/battles/COMMUNITY_BATTLE_ID_1" class="community-card"><div class="community-card-art"><span class="active-chip">Active</span>🎤 VS 🎤</div><div class="community-card-body"><div class="community-title">KATA&amp;YST vs ROCKY2GRIMEY</div><div class="community-meta"><span>◎ 12.4 SOL</span><span>Ends soon</span></div></div></a>
      <a data-artists="Canon Rome" href="/v2/battles/COMMUNITY_BATTLE_ID_2" class="community-card"><div class="community-card-art"><span class="active-chip">Active</span>🎧 VS 🎸</div><div class="community-card-body"><div class="community-title">Canon vs Rome</div><div class="community-meta"><span>◎ 5.8 SOL</span><span>Live now</span></div></div></a>
      <a data-artists="Anesi Shawn Web3 Metal" href="/v2/battles/COMMUNITY_BATTLE_ID_3" class="community-card"><div class="community-card-art"><span class="active-chip">Active</span>🥁 VS 🎶</div><div class="community-card-body"><div class="community-title">Anesi vs Shawn Web3 Metal</div><div class="community-meta"><span>◎ 3.1 SOL</span><span>Live now</span></div></div></a>
    </div>
    <div class="component-note">Integration note: replace these mock cards with the existing CommunityBattleCarousel data from <code>/api/v2/community-battles/active</code> while keeping the search input, route pattern, live state, and horizontal carousel behavior.</div>
  </div>
</div>

<div class="divider"></div>

<div class="pick-side fade-up">
  <div class="pys-inner">
    <div class="pys-eyebrow">Step 1 of 3 · Music is no longer passive</div>
    <div class="pys-title">PICK YOUR SIDE</div>
    <p class="pys-sub">Two artists. Two charts. Back the one you believe in and earn when they win.</p>
    <div class="pys-badges">
      <div class="pys-badge"><span class="dot-g"></span>Side A or Side B</div>
      <div class="pys-badge"><span class="dot-b"></span>Real SOL on the line</div>
      <div class="pys-badge"><span class="dot-gold"></span>Community decides the winner</div>
    </div>
  </div>
</div>

<div class="video-section fade-up">
  <div class="video-section-inner">
    <div class="video-section-center">
      <div class="sec-label">Step 2 of 3 · Real-Time Markets</div>
      <div class="sec-title">TRADE <span class="green">THE BEAT</span></div>
      <p class="sec-sub">Each artist has their own live bonding-curve chart. Buy tokens on the side you back — every trade puts 1.5% in the pool. Artists earn 1% on every trade made on their side. The more energy behind your pick, the higher the chart climbs.</p>
    </div>
    <div class="video-wrap bracket">
      <div class="video-lbl">◎ Live Trading</div>
      <video autoplay muted loop playsinline src="/assets/chart-animation.mp4"></video>
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:2px;background:var(--border);border:1px solid var(--border);border-radius:8px;overflow:hidden;margin-top:14px;">
      <div style="background:var(--card);padding:18px 20px;">
        <div style="font-family:'Rajdhani',sans-serif;font-size:10px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--green);margin-bottom:6px;">Every Trade</div>
        <div style="font-family:'Rajdhani',sans-serif;font-weight:700;font-size:32px;color:var(--ice);line-height:1;text-shadow:var(--glow-g);">1.5%</div>
        <div style="font-size:12px;color:var(--grey);margin-top:4px;">Trading fee on every buy or sell</div>
      </div>
      <div style="background:var(--card);padding:18px 20px;">
        <div style="font-family:'Rajdhani',sans-serif;font-size:10px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--green);margin-bottom:6px;">Artist Earnings</div>
        <div style="font-family:'Rajdhani',sans-serif;font-weight:700;font-size:32px;color:var(--ice);line-height:1;text-shadow:var(--glow-g);">1%</div>
        <div style="font-size:12px;color:var(--grey);margin-top:4px;">Goes directly to the artist on their side — every single trade</div>
      </div>
      <div style="background:var(--card);padding:18px 20px;">
        <div style="font-family:'Rajdhani',sans-serif;font-size:10px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--blue);margin-bottom:6px;">The Pool</div>
        <div style="font-family:'Rajdhani',sans-serif;font-weight:700;font-size:32px;color:var(--blue);line-height:1;text-shadow:var(--glow-b);">Both Sides</div>
        <div style="font-size:12px;color:var(--grey);margin-top:4px;">Winning traders earn from the losing side's pool at settlement</div>
      </div>
    </div>
  </div>
</div>

<div class="video-section fade-up">
  <div class="video-section-inner">
    <div class="video-section-center">
      <div class="sec-label">Step 3 of 3 · When The Timer Hits Zero</div>
      <div class="sec-title">INSTANT <span class="green">SETTLEMENT</span></div>
      <p class="sec-sub">Trading stops. The battle is decided by poll, charts, and DJ Wavy. Winners are paid automatically on-chain from the losing side's pool — no waiting, no middlemen.</p>
    </div>
    <div class="video-wrap bracket">
      <div class="video-lbl">◎ On-Chain Settlement</div>
      <video autoplay muted loop playsinline src="/assets/settlement-viz.mp4" style="max-height:520px;object-fit:cover;"></video>
    </div>
    <div style="margin-top:14px;background:rgba(149,254,124,.04);border:1px solid rgba(149,254,124,.22);border-radius:8px;padding:20px 24px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;">
      <div>
        <div style="font-family:'Rajdhani',sans-serif;font-size:11px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--green);margin-bottom:5px;">◎ Claim Your Winnings</div>
        <div style="font-size:14px;color:var(--ice);margin-bottom:3px;font-weight:500;">Withdraw your SOL directly after the battle settles.</div>
        <div style="font-size:12px;color:var(--grey);">Missed your withdrawal window? Visit <a href="https://claim.wavewarz.info" target="_blank" style="color:var(--green);font-weight:600;">claim.wavewarz.info</a> — enter your wallet and claim anytime.</div>
      </div>
      <a href="https://claim.wavewarz.info" target="_blank" style="background:var(--green);color:#000;font-family:'Rajdhani',sans-serif;font-weight:700;font-size:13px;letter-spacing:.08em;text-transform:uppercase;padding:11px 22px;border-radius:4px;text-decoration:none;white-space:nowrap;flex-shrink:0;box-shadow:var(--glow-g);">Claim Winnings →</a>
    </div>
  </div>
</div>

<div class="divider-dark"></div>

<div style="background:#111827;padding:24px 16px;">
  <div class="wrap">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:8px;">
      <div class="existing-section-label" style="margin:0;">Featured Battle</div>
      <img src="/assets/logo-vs-main-event.png" alt="VS Main Event" style="height:40px;object-fit:contain;filter:drop-shadow(0 0 10px rgba(126,193,251,.3));">
    </div>
    <a href="/v2/battles/FEATURED_BATTLE_ID" class="featured-battle-card">
      <div class="fbc-bg">
        <div class="fbc-side">🎤</div>
        <div class="fbc-side">🎤</div>
      </div>
      <div class="fbc-overlay"></div>
      <div class="fbc-content">
        <div class="fbc-artist">ARTIST ONE</div>
        <div class="fbc-round">ROUND 3</div>
        <div class="fbc-artist">ARTIST TWO</div>
      </div>
    </a>
    <div style="margin-top:8px;font-size:12px;color:#6b7280;">Artist One vs Artist Two</div>
  </div>
</div>

<div style="background:#111827;padding:20px 16px 28px;">
  <div class="wrap">
    <div class="existing-section-label" style="margin-bottom:12px;">Past Battles</div>
    <div class="hscroll">
      <a href="/v2/battles/1" class="past-card"><div class="past-card-art">🎤<div class="past-card-vs">VS</div></div><div class="past-card-body"><div class="past-card-title">Artist A vs Artist B</div></div></a>
      <a href="/v2/battles/2" class="past-card"><div class="past-card-art">🎤<div class="past-card-vs">VS</div></div><div class="past-card-body"><div class="past-card-title">Artist C vs Artist D</div></div></a>
      <a href="/v2/battles/3" class="past-card"><div class="past-card-art">🎤<div class="past-card-vs">VS</div></div><div class="past-card-body"><div class="past-card-title">Artist E vs Artist F</div></div></a>
      <a href="/v2/battles/4" class="past-card"><div class="past-card-art">🎤<div class="past-card-vs">VS</div></div><div class="past-card-body"><div class="past-card-title">Artist G vs Artist H</div></div></a>
    </div>
    <div style="text-align:center;margin-top:18px;">
      <button style="background:var(--green);color:#000;font-family:'Rajdhani',sans-serif;font-weight:700;font-size:14px;letter-spacing:.08em;text-transform:uppercase;padding:11px 28px;border-radius:6px;border:none;cursor:pointer;">Play Our Poll</button>
    </div>
  </div>
</div>

<div class="divider"></div>

<div class="schedule-section fade-up">
  <div class="schedule-card">
    <div class="sched-left">
      <div class="sched-icon">📅</div>
      <div>
        <div class="sched-title">Mon – Fri · 8:30 PM ET</div>
        <div class="sched-sub">6 live Quick BattleZ every weeknight — artists battle, fans trade in real time</div>
      </div>
    </div>
    <div class="sched-platforms">
      <span style="font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--grey);margin-right:2px;">Watch on</span>
      <a href="https://x.com/wavewarz" target="_blank" class="plat-badge"><span class="plat-dot"></span>X</a>
      <a href="https://www.youtube.com/@wavewarz" target="_blank" class="plat-badge"><span class="plat-dot"></span>YouTube</a>
      <a href="https://www.twitch.tv/wavewarzofficial" target="_blank" class="plat-badge"><span class="plat-dot"></span>Twitch</a>
    </div>
  </div>
</div>

<div class="divider-dark"></div>

<div class="hiw-section">
  <div class="hiw-inner">

    <div style="text-align:center;margin-bottom:28px;" class="fade-up">
      <div class="sec-label">All Battle Formats</div>
      <div class="sec-title" style="text-align:center;">HOW IT <span class="green">WORKS!</span></div>
      <p class="sec-sub" style="text-align:center;max-width:500px;margin:8px auto 0;">Three ways to battle. All live. All on-chain.</p>
    </div>

    <div class="hiw-wallet-banner fade-up">
      <div class="hiw-wallet-text">
        <div class="hiw-wallet-lbl">◎ Solana Wallet Required</div>
        <p class="hiw-wallet-p">All participants — artists and traders — need a Solana wallet to connect.</p>
      </div>
      <div style="display:flex;gap:8px;align-items:center;flex-shrink:0;">
        <a href="https://phantom.app" target="_blank" class="hiw-wallet-btn"><img src="/assets/phantom-logo.png" alt="Phantom"> Phantom</a>
        <a href="https://solflare.com" target="_blank" class="hiw-wallet-btn"><img src="/assets/solflare-logo.png" alt="Solflare"> Solflare</a>
      </div>
    </div>

    <div class="hiw-format-divider fade-up"><div class="hiw-format-line"></div><span>Battle Format 01</span><div class="hiw-format-line"></div></div>
    <div class="hiw-battle-header fade-up">
      <img src="/assets/logo-quick-battlez.png" alt="Quick BattleZ" class="hiw-battle-logo">
      <div><div class="hiw-tag-pill hiw-tag-green">Audius + DJ Wavy AI Judge</div><div class="hiw-format-title">Quick BattleZ</div><div class="hiw-format-sub">Community-run track-vs-track battles. Anyone can start one, anyone can trade.</div></div>
    </div>
    <div class="hiw-steps fade-up">
      <div class="hiw-step">
        <div class="hiw-step-num">Step 01</div><span class="hiw-step-icon">🎵</span>
        <div class="hiw-step-title">Upload to Audius</div>
        <p class="hiw-step-body">Artists must upload music to <strong>Audius</strong> first, then sync to the WaveWarz Quick BattleZ catalog.</p>
        <a href="https://audius.co" target="_blank" class="hiw-req-pill hiw-audius"><img src="/assets/audius-logo.png" alt="Audius"> Upload on Audius</a>
      </div>
      <div class="hiw-step">
        <div class="hiw-step-num">Step 02</div><span class="hiw-step-icon">◎</span>
        <div class="hiw-step-title">Connect Your Wallet</div>
        <p class="hiw-step-body">Connect a Solana wallet. Artists pay a small <strong>on-chain reservation fee</strong> to reserve their slot.</p>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:8px;">
          <a href="https://phantom.app" target="_blank" class="hiw-req-pill"><img src="/assets/phantom-logo.png" alt="Phantom"> Phantom</a>
          <a href="https://solflare.com" target="_blank" class="hiw-req-pill"><img src="/assets/solflare-logo.png" alt="Solflare"> Solflare</a>
        </div>
      </div>
      <div class="hiw-step">
        <div class="hiw-step-num">Step 03</div><span class="hiw-step-icon">⚔️</span>
        <div class="hiw-step-title">Pick Two Tracks</div>
        <p class="hiw-step-body">Select two Audius tracks and submit. Battle enters the <strong>public queue</strong> — anyone can launch it.</p>
      </div>
      <div class="hiw-step">
        <div class="hiw-step-num">Step 04</div><span class="hiw-step-icon">📈</span>
        <div class="hiw-step-title">Trade + Vote</div>
        <p class="hiw-step-body">Traders <strong>buy and sell tokens</strong> on each track's chart. Community casts votes in the live poll.</p>
        <div class="waveform" style="margin-top:8px;"><span></span><span></span><span></span><span></span><span></span></div>
      </div>
      <div class="hiw-step">
        <div class="hiw-step-num">Step 05</div><span class="hiw-step-icon">🤖</span>
        <div class="hiw-step-title">DJ Wavy Judges</div>
        <p class="hiw-step-body"><strong>DJ Wavy</strong> — our AI judge — analyzes both tracks, gives pro feedback, and casts an official vote.</p>
      </div>
    </div>
    <div class="hiw-verdict-bar fade-up">
      <div class="hiw-verdict-item hiw-vgreen"><div class="hiw-v-lbl">Poll</div><div class="hiw-v-val">Community</div></div>
      <div class="hiw-verdict-item hiw-vblue"><div class="hiw-v-lbl">Charts</div><div class="hiw-v-val">Traders</div></div>
      <div class="hiw-verdict-item hiw-vgold"><div class="hiw-v-lbl">AI Judge</div><div class="hiw-v-val">DJ Wavy</div></div>
    </div>
    <div class="hiw-settlement fade-up">Winner decided by best-of-3: Poll · Charts · DJ Wavy — settlement instant on-chain.</div>

    <div class="hiw-format-divider fade-up" style="margin-top:40px;"><div class="hiw-format-line"></div><span>Battle Format 02</span><div class="hiw-format-line"></div></div>
    <div class="hiw-battle-header fade-up">
      <img src="/assets/logo-community-battlez.png" alt="Community BattleZ" class="hiw-battle-logo">
      <div><div class="hiw-tag-pill hiw-tag-blue">Creator-Launched</div><div class="hiw-format-title">Community BattleZ</div><div class="hiw-format-sub">Any creator can launch their own battle and bring it live on-chain.</div></div>
    </div>
    <div class="hiw-steps fade-up">
      <div class="hiw-step">
        <div class="hiw-step-num">Step 01</div><span class="hiw-step-icon">◎</span>
        <div class="hiw-step-title">Connect Your Wallet</div>
        <p class="hiw-step-body">Connect your Solana wallet — required to launch a battle on-chain.</p>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:8px;">
          <a href="https://phantom.app" target="_blank" class="hiw-req-pill"><img src="/assets/phantom-logo.png" alt="Phantom"> Phantom</a>
          <a href="https://solflare.com" target="_blank" class="hiw-req-pill"><img src="/assets/solflare-logo.png" alt="Solflare"> Solflare</a>
        </div>
      </div>
      <div class="hiw-step">
        <div class="hiw-step-num">Step 02</div><span class="hiw-step-icon">🚀</span>
        <div class="hiw-step-title">Launch a Battle</div>
        <p class="hiw-step-body">Go to the <strong>Community BattleZ</strong> section and press <strong>Launch a Community Battle</strong>.</p>
      </div>
      <div class="hiw-step">
        <div class="hiw-step-num">Step 03</div><span class="hiw-step-icon">🔴</span>
        <div class="hiw-step-title">Battle Goes Live</div>
        <p class="hiw-step-body">Your battle is deployed on-chain instantly and shows up in <strong>Active Community Battles</strong>.</p>
        <div style="margin-top:8px;"><span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--green);animation:ping 1.8s ease-in-out infinite;margin-right:5px;vertical-align:middle;box-shadow:var(--glow-g);"></span><span style="font-size:11px;color:var(--green);">LIVE ON-CHAIN</span></div>
      </div>
      <div class="hiw-step">
        <div class="hiw-step-num">Step 04</div><span class="hiw-step-icon">📈</span>
        <div class="hiw-step-title">Trade While It Streams</div>
        <p class="hiw-step-body">Traders buy and sell tokens on each artist's bonding-curve chart while the stream runs.</p>
      </div>
    </div>
    <div class="hiw-settlement fade-up">When the timer ends, settlement happens instantly on-chain.</div>

    <div class="hiw-format-divider fade-up" style="margin-top:40px;"><div class="hiw-format-line"></div><span>Battle Format 03</span><div class="hiw-format-line"></div></div>
    <div class="hiw-battle-header fade-up">
      <img src="/assets/logo-vs-main-event.png" alt="VS Main Event" class="hiw-battle-logo" style="filter:drop-shadow(0 0 16px rgba(126,193,251,.3));">
      <div><div class="hiw-tag-pill hiw-tag-gold" style="white-space:nowrap;">Curated · Sundays</div><div class="hiw-format-title">Featured Battles</div><div class="hiw-format-sub">High-stakes, livestreamed head-to-heads curated by the WaveWarz team.</div></div>
    </div>
    <div class="hiw-steps fade-up">
      <div class="hiw-step">
        <div class="hiw-step-num">Step 01</div><span class="hiw-step-icon">🎤</span>
        <div class="hiw-step-title">Apply as an Artist</div>
        <p class="hiw-step-body">Use the <strong>Sign Up as an Artist</strong> button to submit your application for a Sunday night slot.</p>
      </div>
      <div class="hiw-step">
        <div class="hiw-step-num">Step 02</div><span class="hiw-step-icon">🏆</span>
        <div class="hiw-step-title">Curated Selection</div>
        <p class="hiw-step-body">The WaveWarz team curates <strong>Sunday night featured battles</strong>. Selection is at the team's sole discretion.</p>
      </div>
      <div class="hiw-step">
        <div class="hiw-step-num">Step 03</div><span class="hiw-step-icon">◎</span>
        <div class="hiw-step-title">Connect + Trade</div>
        <p class="hiw-step-body">Traders connect a Solana wallet to buy and sell tokens on each artist's live chart during the event.</p>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:8px;">
          <a href="https://phantom.app" target="_blank" class="hiw-req-pill"><img src="/assets/phantom-logo.png" alt="Phantom"> Phantom</a>
          <a href="https://solflare.com" target="_blank" class="hiw-req-pill"><img src="/assets/solflare-logo.png" alt="Solflare"> Solflare</a>
        </div>
      </div>
      <div class="hiw-step">
        <div class="hiw-step-num">Step 04</div><span class="hiw-step-icon">🎯</span>
        <div class="hiw-step-title">Rounds + Best-of-3</div><p class="hiw-step-body">Each round decided by <strong>Judges · Poll · Charts</strong>. Whoever wins the most rounds wins the battle.</p>
      </div>
    </div>
    <div class="hiw-verdict-bar fade-up">
      <div class="hiw-verdict-item hiw-vgold"><div class="hiw-v-lbl">Judges</div><div class="hiw-v-val">Official Panel</div></div>
      <div class="hiw-verdict-item hiw-vgreen"><div class="hiw-v-lbl">Poll</div><div class="hiw-v-val">Community</div></div>
      <div class="hiw-verdict-item hiw-vblue"><div class="hiw-v-lbl">Charts</div><div class="hiw-v-val">Traders</div></div>
    </div>
    <div class="hiw-settlement fade-up">Winner of best-of-rounds takes the overall featured battle. On-chain payouts are instant.</div>

  </div>
</div>

<div class="divider"></div>

<div class="artist-cta">
  <div class="wrap">
    <h2>READY TO <span>BATTLE?</span></h2>
    <p>Apply to compete in a Featured Sunday night battle, or launch your own right now.</p>
    <div class="cta-group">
      <button class="btn-signup" onclick="document.getElementById('artist-modal').style.display='flex'">Sign Up as an Artist</button>
      <a href="/v2/community/create" class="btn-ghost">Launch a Community Battle</a>
    </div>
  </div>
</div>

<footer class="footer">
  <div class="footer-inner">
    <div class="footer-col">
      <img src="/assets/logo-transparent.png" alt="WaveWarz" style="height:28px;margin-bottom:10px;filter:drop-shadow(0 0 8px rgba(149,254,124,.3));">
      <p style="font-size:12px;color:#6b7280;max-width:200px;line-height:1.5;">The first music market arena on Solana.</p>
    </div>
    <!--
    <div class="footer-col">
      <h4>About WaveWarz</h4>
      <a href="#">How It Works</a>
      <a href="#">For Artists</a>
      <a href="#">For Traders</a>
      <a href="/quick-battles">Quick BattleZ</a>
    </div>
    -->
    <div class="footer-col">
      <h4>Quick Links</h4>
      <a href="/v2/community/create">Launch a Battle</a>
      <a href="/audius/search">Create Quick BattleZ</a>
      <a href="#">Sign Up as Artist</a>
    </div>
    <div class="footer-col">
      <h4>Follow</h4>
      <a href="https://x.com/wavewarz" target="_blank">X (Twitter)</a>
      <a href="https://www.youtube.com/@wavewarz" target="_blank">YouTube</a>
      <a href="https://www.twitch.tv/wavewarzofficial" target="_blank">Twitch</a>
    </div>
  </div>
  <div class="footer-bottom">© 2026 WaveWarz · Live on Solana Mainnet · <a href="#" style="color:#6b7280;">Terms</a> · <a href="#" style="color:#6b7280;">Privacy</a></div>
</footer>

<div id="artist-modal" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,.82);z-index:500;align-items:center;justify-content:center;">
  <div style="background:#1f2937;border:1px solid #374151;border-radius:10px;width:min(540px,94vw);max-height:90vh;overflow:auto;position:relative;">
    <div style="display:flex;align-items:center;justify-content:space-between;padding:18px 22px;border-bottom:1px solid #374151;">
      <div style="font-family:'Rajdhani',sans-serif;font-weight:700;font-size:17px;text-transform:uppercase;letter-spacing:.06em;color:var(--green);">Sign Up as an Artist</div>
      <button onclick="document.getElementById('artist-modal').style.display='none';document.body.style.overflow='';" style="background:none;border:none;color:#9ca3af;font-size:22px;cursor:pointer;line-height:1;">×</button>
    </div>
    <div style="padding:22px;">
      <div style="background:#111827;border:1px solid #374151;border-radius:6px;padding:36px;text-align:center;color:#6b7280;">
        <div style="font-size:13px;margin-bottom:6px;">Tally form iframe loads here</div>
        <div style="font-size:10px;letter-spacing:.1em;text-transform:uppercase;opacity:.5;">Replace with Tally script (blueprint §2.4)</div>
      </div>
    </div>
  </div>
</div>
`;

export default function Home() {
  const { ready, authenticated, user, login, logout } = usePrivy();

  const restOfPageHtml = useMemo(() => ({ __html: REST_OF_PAGE_HTML }), []);

  useEffect(() => {
    function switchTab(tab) {
      const isQuick = tab === "quick";
      const sectionQuick = document.getElementById("section-quick");
      const sectionCommunity = document.getElementById("section-community");
      if (sectionQuick) sectionQuick.style.display = isQuick ? "" : "none";
      if (sectionCommunity) sectionCommunity.style.display = isQuick ? "none" : "";
      const tq = document.getElementById("tab-quick");
      const tc = document.getElementById("tab-community");
      if (tq) tq.className = "tab " + (isQuick ? "tab-active-green" : "tab-inactive");
      if (tc) tc.className = "tab " + (!isQuick ? "tab-active-blue" : "tab-inactive");
    }

    function filterBattleSearch() {
      const q = (document.getElementById("battleSearchInput")?.value || "").toLowerCase();
      document.querySelectorAll(".battle-search-row").forEach((row) => {
        row.style.display = (row.dataset.search || row.textContent)
          .toLowerCase()
          .includes(q)
          ? "flex"
          : "none";
      });
    }

    function filterCommunityCards() {
      const q = (document.getElementById("communitySearch")?.value || "").toLowerCase();
      document.querySelectorAll("#communityCards .community-card").forEach((card) => {
        card.style.display = ((card.dataset.artists || "") + " " + card.textContent)
          .toLowerCase()
          .includes(q)
          ? "block"
          : "none";
      });
    }

    window.switchTab = switchTab;
    window.filterBattleSearch = filterBattleSearch;
    window.filterCommunityCards = filterCommunityCards;

    const artistModal = document.getElementById("artist-modal");
    if (artistModal) {
      const onBackdropClick = function (e) {
        if (e.target === this) {
          this.style.display = "none";
          document.body.style.overflow = "";
        }
      };
      artistModal.addEventListener("click", onBackdropClick);
    }

    let s = 13 * 60 + 47;
    const countdownId = setInterval(() => {
      const el = document.getElementById("timer");
      if (el) el.textContent = `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
      s = s > 0 ? s - 1 : 15 * 60;
    }, 1000);

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.07 }
    );

    document.querySelectorAll(".fade-up").forEach((el) => obs.observe(el));
    document.querySelectorAll(".fade-up").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("visible");
    });

    const fadeFallbackId = window.setTimeout(() => {
      document.querySelectorAll(".fade-up").forEach((el) => el.classList.add("visible"));
    }, 800);

    document.querySelectorAll("video").forEach((v) => {
      const key = "ww_vid_" + v.src.split("/").pop();
      const t = parseFloat(localStorage.getItem(key) || "0");
      v.addEventListener("timeupdate", () => localStorage.setItem(key, v.currentTime));

      // eslint-disable-next-line no-console
      console.info("[WaveWarz] Video init", {
        currentSrc: v.currentSrc,
        src: v.getAttribute("src"),
        autoplay: v.autoplay,
        muted: v.muted,
        loop: v.loop,
        playsInline: v.playsInline,
      });

      const logEvent = (name) => {
        // eslint-disable-next-line no-console
        console.info(`[WaveWarz] Video event: ${name}`,
          {
            currentSrc: v.currentSrc,
            src: v.getAttribute("src"),
            paused: v.paused,
            ended: v.ended,
            readyState: v.readyState,
            networkState: v.networkState,
            currentTime: v.currentTime,
            duration: v.duration,
            videoWidth: v.videoWidth,
            videoHeight: v.videoHeight,
          }
        );
      };

      v.addEventListener("loadedmetadata", () => logEvent("loadedmetadata"));
      v.addEventListener("loadedmetadata", () => {
        if (t > 0) v.currentTime = t;
      });
      v.addEventListener("canplay", () => {
        logEvent("canplay");
        if (v.autoplay) {
          tryPlay();
        }
      });
      v.addEventListener("playing", () => logEvent("playing"));
      v.addEventListener("waiting", () => logEvent("waiting"));
      v.addEventListener("stalled", () => logEvent("stalled"));

      const onVideoError = () => {
        // Surface the underlying HTMLMediaElement error to the console so we can
        // determine whether this is a 404, codec issue, autoplay policy, etc.
        // (We intentionally keep this lightweight and removable once fixed.)
        // eslint-disable-next-line no-console
        console.error("[WaveWarz] Video failed to load/play", {
          currentSrc: v.currentSrc,
          src: v.getAttribute("src"),
          error: v.error,
          networkState: v.networkState,
          readyState: v.readyState,
        });
      };

      v.addEventListener("error", onVideoError);

      // If autoplay is blocked for any reason, attempt play after a user gesture.
      const tryPlay = () => {
        // eslint-disable-next-line no-console
        console.info("[WaveWarz] Attempting video play()", {
          currentSrc: v.currentSrc,
          src: v.getAttribute("src"),
        });
        const p = v.play?.();
        if (p && typeof p.catch === "function") {
          p.catch((err) => {
            // eslint-disable-next-line no-console
            console.error("[WaveWarz] Video play() rejected", { currentSrc: v.currentSrc, err });
          });
        }
      };

      window.addEventListener("click", tryPlay, { once: true });

      if (v.autoplay) {
        tryPlay();
      }
    });

    return () => {
      clearInterval(countdownId);
      clearTimeout(fadeFallbackId);
      obs.disconnect();
    };
  }, []);

  return (
    <>
      <div className="banner-community">
        🔥 Community Battles are live — anyone can launch one!
        <a href="/v2/community/create">Launch a Battle →</a>
      </div>
      <div className="banner-beta">
        <strong>🌟 Mainnet Beta 🌟</strong> &nbsp;·&nbsp; Connect your wallet to Solana Mainnet to BATTLE!
      </div>

      <nav className="nav">
        <div className="nav-inner">
          <img src="/assets/logo-transparent.png" alt="WaveWarz" className="nav-logo" />
          <div className="nav-right">
            <button
              className="btn-connect"
              onClick={() => {
                if (!ready) return;
                if (authenticated) logout();
                else login();
              }}
            >
              {ready && authenticated
                ? user?.wallet?.address
                  ? `${user.wallet.address.slice(0, 4)}...${user.wallet.address.slice(-4)}`
                  : "Connected"
                : "Log In"}
            </button>
            <button className="btn-battle">Start Battle</button>
          </div>
        </div>
      </nav>

      <div dangerouslySetInnerHTML={restOfPageHtml} />
    </>
  );
}
