<?php
/*
For professional support, custom implementations, or enterprise solutions, please contact us:

Email: help@rskworld.in
Phone/WhatsApp: +91 9330539277
Website: rskworld.in
Business Inquiries: help@rskworld.in
*/

$game = include __DIR__ . '/metadata.php';
?><!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title><?php echo htmlspecialchars($game['title']); ?></title>
    <meta name="description" content="<?php echo htmlspecialchars($game['description']); ?>">
    <link rel="preload" href="assets/css/style.css" as="style">
    <link rel="stylesheet" href="assets/css/style.css">
  </head>
  <body>
    <!--
    For professional support, custom implementations, or enterprise solutions, please contact us:
    Email: help@rskworld.in | Phone/WhatsApp: +91 9330539277 | Website: rskworld.in | Business Inquiries: help@rskworld.in
    -->

    <header class="app-header">
      <div class="container">
        <div class="ad-slot ad-top" id="adTop" role="complementary" aria-label="Advertisement">
          <button class="ad-close" data-close="#adTop" aria-label="Close ad">×</button>
          <iframe class="ad-iframe" src="ads/profitableratecpm.html?slot=adTop" title="Ad" loading="lazy" referrerpolicy="no-referrer-when-downgrade" style="width:100%;height:100px;border:0;overflow:hidden;"></iframe>
        </div>
        <h1 class="title"><?php echo htmlspecialchars($game['title']); ?></h1>
        <p class="subtitle"><?php echo htmlspecialchars($game['description']); ?></p>
      </div>
    </header>

    <main class="app-main">
      <div class="container">
        <section class="controls" aria-label="Game Controls">
          <div class="control-row">
            <label class="control">
              <span>Image</span>
              <input type="file" id="imageInput" accept="image/*">
            </label>
            <label class="control">
              <span>Difficulty</span>
              <select id="difficulty">
                <option value="3x3">Easy (3×3)</option>
                <option value="4x4" selected>Medium (4×4)</option>
                <option value="6x6">Hard (6×6)</option>
                <option value="8x8">Expert (8×8)</option>
              </select>
            </label>
            <label class="control toggle">
              <input type="checkbox" id="rotationToggle">
              <span>Rotation</span>
            </label>
          </div>

          <div class="control-row">
            <button id="newGameBtn" class="btn primary" type="button">New Game</button>
            <button id="shuffleBtn" class="btn" type="button">Shuffle</button>
            <button id="pauseBtn" class="btn" type="button">Pause</button>
            <button id="hintBtn" class="btn" type="button">Hint</button>
            <button id="previewBtn" class="btn" type="button">Preview</button>
            <button id="resetBtn" class="btn danger" type="button">Reset</button>
            <button id="galleryBtn" class="btn" type="button">Gallery</button>
            <button id="resumeBtn" class="btn" type="button" disabled>Resume</button>
            <button id="helpBtn" class="btn" type="button">Help</button>
          </div>

          <div class="control-row">
            <label class="control toggle">
              <input type="checkbox" id="soundToggle" checked>
              <span>Sound</span>
            </label>
            <label class="control toggle">
              <input type="checkbox" id="gridToggle">
              <span>Grid</span>
            </label>
            <label class="control">
              <span>Theme</span>
              <select id="themeSelect">
                <option value="dark" selected>Dark</option>
                <option value="light">Light</option>
                <option value="system">System</option>
              </select>
            </label>
          </div>

          <div class="stats" role="status" aria-live="polite">
            <div class="stat"><span class="label">Time</span><span id="timeDisplay" class="value">00:00</span></div>
            <div class="stat"><span class="label">Moves</span><span id="movesDisplay" class="value">0</span></div>
            <div class="stat"><span class="label">Score</span><span id="scoreDisplay" class="value">0</span></div>
            <div class="stat"><span class="label">Best</span><span id="bestDisplay" class="value">—</span></div>
            <div class="stat"><span class="label">Solved</span><span id="solvedDisplay" class="value">0/0</span></div>
          </div>
        </section>

        <section class="board-section" aria-label="Jigsaw Board">
          <div id="boardContainer" class="board-container">
            <div id="board" class="board" aria-label="Puzzle Board"></div>
            <div id="previewOverlay" class="preview-overlay" aria-hidden="true"></div>
            <div id="gridOverlay" class="grid-overlay" aria-hidden="true"></div>
            <canvas id="confettiCanvas" class="confetti-canvas" aria-hidden="true"></canvas>
          </div>
          <div class="ad-slot ad-inline" id="adInline" role="complementary" aria-label="Advertisement">
            <button class="ad-close" data-close="#adInline" aria-label="Close ad">×</button>
            <iframe class="ad-iframe" src="ads/profitableratecpm.html?slot=adInline" title="Ad" loading="lazy" referrerpolicy="no-referrer-when-downgrade" style="width:100%;height:250px;border:0;overflow:hidden;"></iframe>
          </div>
          <noscript>
            <p class="noscript">This game requires JavaScript to run.</p>
          </noscript>
        </section>

        <section class="about" aria-label="About This Game">
          <h2>Features</h2>
          <ul class="features">
            <?php foreach ($game['features'] as $feature): ?>
              <li><?php echo htmlspecialchars($feature); ?></li>
            <?php endforeach; ?>
          </ul>
        </section>
      </div>
    </main>

    <footer class="app-footer">
      <div class="container">
        <aside class="ad-slot ad-footer" id="adFooter" role="complementary" aria-label="Advertisement">
          <button class="ad-close" data-close="#adFooter" aria-label="Close ad">×</button>
          <iframe class="ad-iframe" src="ads/profitableratecpm.html?slot=adFooter" title="Ad" loading="lazy" referrerpolicy="no-referrer-when-downgrade" style="width:100%;height:100px;border:0;overflow:hidden;"></iframe>
        </aside>
        <p>
          For professional support, custom implementations, or enterprise solutions, please contact us:
          <br>
          Email: <a href="mailto:help@rskworld.in">help@rskworld.in</a>
          &nbsp;|&nbsp; Phone/WhatsApp: <a href="https://wa.me/919330539277" target="_blank" rel="noopener">+91 9330539277</a>
          &nbsp;|&nbsp; Website: <a href="https://rskworld.in" target="_blank" rel="noopener">rskworld.in</a>
          &nbsp;|&nbsp; Business Inquiries: <a href="mailto:help@rskworld.in">help@rskworld.in</a>
        </p>
      </div>
    </footer>

    <div id="pauseOverlay" class="overlay hidden" role="dialog" aria-modal="true" aria-labelledby="pauseTitle">
      <div class="overlay-card">
        <h3 id="pauseTitle">Paused</h3>
        <p>Take a break. Your progress is saved.</p>
        <button id="resumeBtnOverlay" class="btn primary" type="button">Resume</button>
      </div>
    </div>

    <div id="winModal" class="modal hidden" role="dialog" aria-modal="true" aria-labelledby="winTitle">
      <div class="modal-window">
        <div class="modal-header">
          <h3 id="winTitle">Puzzle Completed!</h3>
          <button class="modal-close" id="winClose" aria-label="Close">×</button>
        </div>
        <div class="modal-body">
          <div class="win-stats">
            <div><strong>Time:</strong> <span id="winTime">00:00</span></div>
            <div><strong>Moves:</strong> <span id="winMoves">0</span></div>
            <div><strong>Score:</strong> <span id="winScore">0</span></div>
          </div>
          <div class="win-actions">
            <button id="winNewGame" class="btn primary">New Game</button>
            <button id="winShare" class="btn">Share</button>
          </div>
        </div>
      </div>
    </div>

    <div id="galleryModal" class="modal hidden" role="dialog" aria-modal="true" aria-labelledby="galleryTitle">
      <div class="modal-window large">
        <div class="modal-header">
          <h3 id="galleryTitle">Choose an Image</h3>
          <button class="modal-close" id="galleryClose" aria-label="Close">×</button>
        </div>
        <div class="modal-body">
          <div id="galleryGrid" class="gallery-grid" aria-label="Image Gallery"></div>
        </div>
      </div>
    </div>

    <div id="helpModal" class="modal hidden" role="dialog" aria-modal="true" aria-labelledby="helpTitle">
      <div class="modal-window">
        <div class="modal-header">
          <h3 id="helpTitle">How to Play</h3>
          <button class="modal-close" id="helpClose" aria-label="Close">×</button>
        </div>
        <div class="modal-body">
          <ul>
            <li>Drag pieces to their correct positions.</li>
            <li>Hold Preview to see the final image overlay.</li>
            <li>Enable Rotation to rotate pieces with mouse wheel or double-tap/click.</li>
            <li>Use Hint to pulse the correct cell for a random piece.</li>
            <li>Gallery lets you pick a curated image; you can also upload your own.</li>
          </ul>
        </div>
      </div>
    </div>

    <div id="rewardAdModal" class="modal hidden" role="dialog" aria-modal="true" aria-labelledby="rewardTitle">
      <div class="modal-window">
        <div class="modal-header">
          <h3 id="rewardTitle">Watch ad to unlock Hint</h3>
          <button class="modal-close" id="rewardClose" aria-label="Close">×</button>
        </div>
        <div class="modal-body">
          <div class="ad-slot ad-inline" id="adReward" role="complementary" aria-label="Rewarded Advertisement">
            <iframe class="ad-iframe" src="ads/profitableratecpm.html?slot=adReward" title="Ad" loading="lazy" referrerpolicy="no-referrer-when-downgrade" style="width:100%;height:250px;border:0;overflow:hidden;"></iframe>
          </div>
          <p id="rewardCountdown">Please wait…</p>
          <button id="claimHintBtn" class="btn primary" type="button" disabled>Get Hint</button>
        </div>
      </div>
    </div>

    <div id="interstitialAdModal" class="modal hidden" role="dialog" aria-modal="true" aria-labelledby="interstitialTitle">
      <div class="modal-window large">
        <div class="modal-header">
          <h3 id="interstitialTitle">Sponsored</h3>
          <button class="modal-close" id="interstitialClose" aria-label="Close">×</button>
        </div>
        <div class="modal-body">
          <div class="ad-slot ad-inline" id="adInterstitial" role="complementary" aria-label="Interstitial Advertisement">
            <iframe class="ad-iframe" src="ads/profitableratecpm.html?slot=adInterstitial" title="Ad" loading="lazy" referrerpolicy="no-referrer-when-downgrade" style="width:100%;height:300px;border:0;overflow:hidden;"></iframe>
          </div>
        </div>
      </div>
    </div>

    <script defer src="assets/js/main.js"></script>

    <!-- Third-party ad network scripts -->
  </body>
  </html>


