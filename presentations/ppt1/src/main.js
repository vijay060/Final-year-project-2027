import './style.css';
import { createIcons, icons } from 'lucide';
import katex from 'katex';

// Speaker Notes Data for Review 1 Presenter Guide
const SPEAKER_NOTES = {
  1: `<strong>Slide 1 (Title):</strong> Good morning members of the evaluation panel. Today, our team presents our 1st B.Tech Major Project Review on "A Spatial-Temporal Deep Learning Framework for Synthetic Media Detection". Please note that our overall system processing pipeline is structurally finalized, but neural network backbones are kept as flexible placeholders so we can empirically benchmark competing candidate models before Review 2.`,
  2: `<strong>Slide 2 (Abstract):</strong> The key insight of our project is that while facial manipulation detectors operating in standard RGB space fail under lossy social media compression (JPEG/H.264), generative upsampling leaves distinct high-frequency spectral signatures in the 2D Fourier domain. We combine 2D FFT magnitude spectrum analysis with temporal frame tracking.`,
  3: `<strong>Slide 3 (Aim & Objectives):</strong> Our primary aim is multi-modal detection across video, audio, and documents. For Review 1, our key milestone is completing Phase 1 frequency-domain feature extraction and setting up the comparative benchmarking suite for 2D CNN spatial backbones and RNN temporal sequence trackers.`,
  4: `<strong>Slide 4 (Introduction & Scope):</strong> Generative tools like Sora, Midjourney, and ElevenLabs have escalated the deepfake threat landscape. Our project scope spans Video (face swaps, facial reenactments), Audio (voice cloning, speech synthesis), and Document tampering. Review 1 focuses on video and audio architecture foundations.`,
  5: `<strong>Slide 5 (Motivation):</strong> Standard RGB CNNs overfit to specific GAN training datasets and degrade under video compression. In contrast, 2D FFT log-magnitude spectra isolate the periodic checkerboard artifacts created by transposed convolution upsampling. Temporal sequence modeling captures frame-to-frame jitter and unnatural eye-blinking desynchronization.`,
  6: `<strong>Slide 6 (System Architecture Flowchart):</strong> Here is our end-to-end block diagram. Frames are sampled and split into two parallel processing streams: Branch A extracts spatial features via a candidate CNN backbone, while Branch B computes high-pass 2D FFT log-magnitude maps. Features are concatenated and passed into a temporal sequence model before binary classification.`,
  7: `<strong>Slide 7 (2D FFT Frequency Analysis):</strong> Mathematically, we compute the 2D Discrete Fourier Transform F(u,v) of frame images, shift low frequencies to the center, and take the log-magnitude spectrum. A Gaussian high-pass radial filter removes low-frequency content to highlight grid-like upsampling artifacts.`,
  8: `<strong>Slide 8 (Backbone Benchmarking Workbench):</strong> For Review 1, we explicitly keep backbones flexible. For Spatial CNNs, we are evaluating EfficientNet-B0 (lightweight), ResNeXt-50 (grouped convolutions), and XceptionNet (depthwise separable). For Sequence modeling, we benchmark Bi-LSTM, Bi-GRU, and Temporal Attention.`,
  9: `<strong>Slide 9 (Multi-Modal Expansion Pipeline):</strong> In Phase 3, we extend the pipeline to audio forensics by converting .wav tracks into Mel-Spectrograms via STFT and classifying voice clone artifacts using a custom CNN/Wav2Vec2 backbone. Document forensics leverages Error Level Analysis (ELA) and token perplexity.`,
  10: `<strong>Slide 10 (System Specs & Requirements):</strong> Our software stack relies on PyTorch 2.2+, OpenCV, Librosa, and Scikit-Learn. Model training and benchmarking are conducted on Google Colab Pro and an NVIDIA RTX 4090 GPU work station using FaceForensics++, DFDC, and ASVspoof 2021 datasets.`,
  11: `<strong>Slide 11 (Applications & Forensic Use Cases):</strong> Real-world applications include Newsroom media verification, financial KYC biometric identity defense, courtroom digital evidence validation, and social media platform API content tagging.`,
  12: `<strong>Slide 12 (Conclusion & Next Steps for Review 2):</strong> In Review 1, theoretical framework and FFT prototypes are complete. Our immediate action plan for Review 2 is: 1) Preprocess FaceForensics++ dataset, 2) Train and benchmark the 3 CNN spatial candidates, 3) Select the top temporal sequence tracker, and 4) Compute final AUC-ROC and EER metrics.`
};

// Overview Grid Titles
const SLIDE_TITLES = [
  "Title & Team Info",
  "Project Abstract",
  "Aim & Objectives",
  "Introduction & Scope",
  "Motivation: RGB vs FFT",
  "System Block Diagram",
  "2D FFT Math & Analysis",
  "Candidate Benchmarking",
  "Multi-Modal Pipeline",
  "Specs & Environment",
  "Forensic Use Cases",
  "Conclusion & Next Steps"
];

// App State
let currentSlide = 1;
const totalSlides = 12;

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons
  createIcons({ icons });

  // Initialize KaTeX Math Formulas
  renderMathEquations();

  // Initialize Footer Dots & Overview Grid
  buildFooterDots();
  buildOverviewGrid();

  // Attach Event Listeners
  setupEventListeners();

  // Initial Render State
  updateSlideDisplay();
});

function renderMathEquations() {
  const fftEq = document.getElementById('math-fft-eq');
  const logEq = document.getElementById('math-log-eq');
  const hpEq = document.getElementById('math-hp-eq');

  if (fftEq) {
    katex.render(
      'F(u,v) = \\sum_{x=0}^{M-1} \\sum_{y=0}^{N-1} f(x,y) \\cdot e^{-j 2\\pi \\left(\\frac{ux}{M} + \\frac{vy}{N}\\right)}',
      fftEq,
      { displayMode: true, throwOnError: false }
    );
  }

  if (logEq) {
    katex.render(
      'S(u,v) = \\log\\left(1 + \\left| \\text{FFTShift}\\left(F(u,v)\\right) \\right|\\right)',
      logEq,
      { displayMode: true, throwOnError: false }
    );
  }

  if (hpEq) {
    katex.render(
      'H(u,v) = 1 - \\exp\\left( -\\frac{D^2(u,v)}{2 D_0^2} \\right)',
      hpEq,
      { displayMode: true, throwOnError: false }
    );
  }
}

function updateSlideDisplay() {
  // Toggle Slide Classes
  document.querySelectorAll('.slide').forEach((slide) => {
    const slideNum = parseInt(slide.dataset.slide, 10);
    if (slideNum === currentSlide) {
      slide.classList.add('active');
    } else {
      slide.classList.remove('active');
    }
  });

  // Update Header & Progress Bar
  const counter = document.getElementById('slideCounter');
  if (counter) counter.innerText = `Slide ${currentSlide} of ${totalSlides}`;

  const bar = document.getElementById('progressBar');
  if (bar) bar.style.width = `${(currentSlide / totalSlides) * 100}%`;

  // Update Dots
  document.querySelectorAll('.dot').forEach((dot, idx) => {
    if (idx + 1 === currentSlide) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }
  });

  // Update Speaker Notes Content
  const notesContent = document.getElementById('speakerNotesContent');
  if (notesContent) {
    notesContent.innerHTML = SPEAKER_NOTES[currentSlide] || "No notes for this slide.";
  }

  // Update Overview Grid Active State
  document.querySelectorAll('.thumb-card').forEach((card, idx) => {
    if (idx + 1 === currentSlide) {
      card.classList.add('active');
    } else {
      card.classList.remove('active');
    }
  });
}

function goToSlide(n) {
  if (n >= 1 && n <= totalSlides) {
    currentSlide = n;
    updateSlideDisplay();
  }
}

function nextSlide() {
  if (currentSlide < totalSlides) {
    goToSlide(currentSlide + 1);
  }
}

function prevSlide() {
  if (currentSlide > 1) {
    goToSlide(currentSlide - 1);
  }
}

function buildFooterDots() {
  const container = document.getElementById('slideDots');
  if (!container) return;
  container.innerHTML = '';

  for (let i = 1; i <= totalSlides; i++) {
    const dot = document.createElement('div');
    dot.className = `dot ${i === currentSlide ? 'active' : ''}`;
    dot.title = `Go to Slide ${i}: ${SLIDE_TITLES[i - 1]}`;
    dot.addEventListener('click', () => goToSlide(i));
    container.appendChild(dot);
  }
}

function buildOverviewGrid() {
  const grid = document.getElementById('overviewGrid');
  if (!grid) return;
  grid.innerHTML = '';

  for (let i = 1; i <= totalSlides; i++) {
    const card = document.createElement('div');
    card.className = `thumb-card ${i === currentSlide ? 'active' : ''}`;
    card.innerHTML = `
      <span class="thumb-num">SLIDE ${i < 10 ? '0' + i : i}</span>
      <span class="thumb-title">${SLIDE_TITLES[i - 1]}</span>
    `;
    card.addEventListener('click', () => {
      goToSlide(i);
      toggleOverview(false);
    });
    grid.appendChild(card);
  }
}

function toggleSpeakerNotes(show) {
  const drawer = document.getElementById('speakerNotesDrawer');
  if (!drawer) return;
  if (show === undefined) {
    drawer.classList.toggle('open');
  } else if (show) {
    drawer.classList.add('open');
  } else {
    drawer.classList.remove('open');
  }
}

function toggleOverview(show) {
  const modal = document.getElementById('overviewModal');
  if (!modal) return;
  if (show === undefined) {
    modal.classList.toggle('open');
  } else if (show) {
    modal.classList.add('open');
  } else {
    modal.classList.remove('open');
  }
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(err => {
      console.log(`Error attempting to enable fullscreen: ${err.message}`);
    });
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  }
}

function setupEventListeners() {
  // Navigation Buttons
  document.getElementById('btnNext')?.addEventListener('click', nextSlide);
  document.getElementById('btnPrev')?.addEventListener('click', prevSlide);

  // Top Bar Buttons
  document.getElementById('btnNotes')?.addEventListener('click', () => toggleSpeakerNotes());
  document.getElementById('btnCloseNotes')?.addEventListener('click', () => toggleSpeakerNotes(false));

  document.getElementById('btnOverview')?.addEventListener('click', () => toggleOverview());
  document.getElementById('btnCloseOverview')?.addEventListener('click', () => toggleOverview(false));

  document.getElementById('btnFullscreen')?.addEventListener('click', toggleFullscreen);

  document.getElementById('btnPrint')?.addEventListener('click', () => {
    window.print();
  });

  // Keyboard Shortcuts
  window.addEventListener('keydown', (e) => {
    // Ignore keybindings if user is typing in an input
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

    switch (e.key) {
      case 'ArrowRight':
      case 'PageDown':
      case ' ':
        nextSlide();
        break;
      case 'ArrowLeft':
      case 'PageUp':
        prevSlide();
        break;
      case 'Home':
        goToSlide(1);
        break;
      case 'End':
        goToSlide(totalSlides);
        break;
      case 'n':
      case 'N':
        toggleSpeakerNotes();
        break;
      case 'o':
      case 'O':
        toggleOverview();
        break;
      case 'f':
      case 'F':
        toggleFullscreen();
        break;
      case 'p':
      case 'P':
        window.print();
        break;
      case 'Escape':
        toggleOverview(false);
        toggleSpeakerNotes(false);
        break;
    }
  });

  // Interactive Candidate Backbone Switcher (Slide 6 & Slide 8)
  document.querySelectorAll('[data-spatial-switch]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const val = e.target.getAttribute('data-spatial-switch');
      document.querySelectorAll('[data-spatial-switch]').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');

      const spatialLabel = document.getElementById('flowSpatialName');
      if (spatialLabel) spatialLabel.innerText = `${val} Backbone`;
    });
  });

  document.querySelectorAll('[data-temporal-switch]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const val = e.target.getAttribute('data-temporal-switch');
      document.querySelectorAll('[data-temporal-switch]').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');

      const temporalLabel = document.getElementById('flowTemporalName');
      if (temporalLabel) temporalLabel.innerText = `${val} Model`;
    });
  });

  // Slide 8 Candidate Cards Click Handler
  document.querySelectorAll('.candidate-card').forEach(card => {
    card.addEventListener('click', (e) => {
      const parentCol = card.closest('.candidate-column');
      if (parentCol) {
        parentCol.querySelectorAll('.candidate-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
      }
    });
  });
}
