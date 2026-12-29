---
permalink: /
title: "Assistant Professor at Stevens Institute of Technology"
excerpt: "Assistant Professor in the School of Computing at Stevens Institute of Technology and Director of the STAN Lab."
author_profile: false
academic: true
hide_title: true
redirect_from:
  - /about/
  - /about.html
---

{% assign author = site.author %}
<div class="zt-intro" itemscope itemtype="https://schema.org/Person">
  <div class="zt-intro__heading">
    <h1 itemprop="name">{{ author.name }}</h1>
    <p><span itemprop="jobTitle">{{ author.role }}</span> <span class="zt-dot">·</span> <a href="{{ author.employer_url }}" itemprop="affiliation">{{ author.employer }}</a></p>
  </div>
  <div class="zt-portrait">
    <img src="{{ author.avatar | prepend: '/images/' | relative_url }}" width="800" height="869" alt="{{ author.name }} overlooking a river canyon" itemprop="image" fetchpriority="high">
  </div>
  <div class="zt-intro__body">
    <p>I lead the <strong>Stevens Trustworthy AI and Neurosymbolics (STAN) Lab</strong> in the <a href="{{ author.department_url }}">{{ author.department }}</a> at Stevens.</p>
    <p>I study how foundation models reason, when they fail, and how we can explain their decisions. My group combines neuro-symbolic learning and reinforcement learning to build reliable AI systems for science and healthcare.</p>
    {% include contact-links.html %}
  </div>
</div>

<details class="zt-openings" id="openings">
  <summary>
    <svg class="zt-megaphone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M8 9L19 4v15L8 15H4a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h4v6M5 15l1.5 6H10l-1.5-6M22 10v3"/>
    </svg>
    <span><strong>Join STAN Lab</strong> I’m recruiting Ph.D. students for Fall 2027, as well as interns, externs, and visiting students.</span>
    <span class="zt-apply">How to apply <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m4 7 6 6 6-6"/></svg></span>
  </summary>
  <p>Email <strong>{{ author.recruiting_email }}</strong> with your CV or résumé, transcripts, and a short description of your research interests. Applications for internships, externships, and visiting positions are open on a rolling basis.</p>
</details>

<div class="zt-section-head" id="news">
  <div>
    <h2>News &amp; Updates</h2>
  </div>
  <div class="zt-filter-bar" role="group" aria-label="Filter news items">
    <button type="button" class="zt-chip is-active" data-news-filter="all">All</button>
    <button type="button" class="zt-chip" data-news-filter="award">Awards &amp; Press</button>
    <button type="button" class="zt-chip" data-news-filter="paper">Papers</button>
    <button type="button" class="zt-chip" data-news-filter="talk">Talks &amp; Tutorials</button>
  </div>
</div>

<div id="zt-news-root" class="zt-news-box" markdown="1">

* 2026.12: [Paper] Four papers accepted at **ICLR 2027** in San Francisco.
* 2026.12: [Paper] Two papers accepted at **AAAI 2027**.
* 2026.11: [Award] I received the 2026–27 **Dean’s Dissertation Award** from ASU's Ira A. Fulton Schools of Engineering! Thank you to my advisor, Prof. Huan Liu, and my dissertation committee for their support.
* 2026.07: [Paper] Four papers accepted at **NeurIPS 2026**.
* 2026.07: [Paper] One paper accepted to the main conference at **EMNLP 2026**.
* 2026.07: [Paper] One paper accepted at **COLM 2026** in San Francisco.
* 2026.06: [Paper] Our comprehensive survey on "**Rethinking Memory Mechanisms of Foundation Agents in the Second Half: A Survey**" is accepted to **TMLR**!
* 2026.05: [Paper] One paper is accepted to **npj Digital Medicine**!
* 2026.05: [Paper] One paper is accepted to **USENIX Security Symposium** 2026! My first paper at a security conference!
* 2026.05: [Paper] One paper is accepted to **KDD** 2026 Research Track! See you in Jeju, South Korea!
* 2026.05: [Paper] Two papers are accepted to **ICML** 2026! See you in Seoul, South Korea (maybe)!
* 2026.04: [Paper] One survey paper on "**Scaling in LLM Reasoning**" is accepted to **SIGKDD Explorations** 2026!
* 2026.04: [Paper] Four papers are accepted to **ACL** Findings 2026! See you in San Diego (maybe)!
* 2026.04: [Invited Talk] Gave a guest lecture at **Emory University** on "**Explaining the Unexplainable LLMs**". Many thanks to Dr. Kai Shu for hosting!
* 2026.02: [Paper] One paper is accepted to **CVPR** 2026! See you in Denver (maybe)!
* 2026.01: [Paper] Six papers are accepted to **ICLR** 2026! See you in Rio de Janeiro, Brazil (maybe)!
* 2026.01: [Award] Thrilled to receive the **CPAL Rising Stars Award 2026** for my work on "**Parsimony as the Bridge: From Sparse Mechanisms to Scientific Discovery**"! See you in Tübingen, Germany!
* 2026.01: [Paper] One paper is accepted to **CPAL** 2026! See you in Tübingen, Germany!
* 2025.11: [Award] Our paper on "**CAND: Cross-Domain Ambiguity Inference for Early Detecting Nuanced Illness Deterioration**" received the **Best Paper Award** at the Time Series for Health Workshop at **NeurIPS** 2025! Congratulations to all the co-authors!
* 2025.11: [Paper] One paper is accepted to **ICWSM** 2026! See you in Los Angeles (maybe)!
* 2025.11: [Paper] Two papers are accepted to **AAAI** 2026, including one **Oral**! See you in Singapore (maybe)!
* 2025.11: [Paper] Two papers are accepted to **IEEE BigData** 2025! See you in Macau (maybe)!
* 2025.11: [Tutorial] Presented a tutorial on "**Explainability of LLMs**" at **ICDM** 2025 in Washington, D.C.! [Request slides on Google Drive](https://drive.google.com/file/d/1hfoMRywXAVjE_JzxOuCtf8CfNGF2amaB/view?usp=sharing)
* 2025.10: [Tutorial] Our tutorial on "**Explainability of LLMs**" is accepted to **WSDM** 2026! See you in Boise!
* 2025.09: [Invited Talk] Gave an invited talk at **ASU Osher Lifelong Learning Institute (OLLI)** on "**How Smart Is Today's AI: An Introduction to Chatbots and Digital Assistants**" to 140+ lifelong learners across the U.S. Many thanks to the hosts!
* 2025.09: [Paper] Two papers are accepted to **CIKM** 2025! See you in Seoul (maybe)!
* 2025.09: [Guest Lecture] Gave invited lectures titled "**LLMs and Safety: Securing AI Systems and Harnessing AI for Human Safety**" at UNC Chapel Hill, NC State, and UNC Charlotte! Many thanks to the hosts!
* 2025.09: [Invited Talk] Gave an invited talk at **Intuit AI** on "**Securing and Governing Large Language Model Ecosystems: From Model Outputs to Multi-Agent Systems**", presenting safety, accountability, and governance frameworks for enterprise LLMs.
* 2025.08: [Paper] Seven papers are accepted at **EMNLP** Main 2025, including two **Orals**! See you in Suzhou (maybe)!
* 2025.08: [Tutorial] One tutorial on "**Explainability of LLMs**" is accepted to **ICDM** 2025! See you in Washington, D.C.!
* 2025.08: [Paper] Three papers are accepted at **NeurIPS** 2025! See you in San Diego!
* 2025.07: [Workshop] We are hosting [The 1st **Lock-LLM Workshop**: Prevent Unauthorized Knowledge Use from LLMs](https://lock-llm.github.io/) at **NeurIPS** 2025! See you in San Diego!
* 2025.07: [News, Patent] My ACL paper on "**Memory Management for LLM Agents**" from my Google internship was featured by [Google Cloud](https://cloud.google.com/blog/products/ai-machine-learning/vertex-ai-memory-bank-in-public-preview), alongside an invitation to file a **Patent** with Google!
* 2025.05: [Paper] Three papers are accepted at **ACL** Main 2025 (including one completed at **Google Cloud Research**), with two selected as **Orals**! See you in Vienna (maybe)!
* 2025.05: [Paper] One paper is accepted at **KDD** 2025 Applied Data Science Track! See you in Toronto (maybe)!
* 2025.05: [Award] My **PAKDD Best Paper Award** work on "**Interpreting Pretrained Language Models via Concept Bottlenecks**" was invited to the **IJCAI Best Paper Track**! See you in Montreal (maybe)!
* 2025.05: [Paper] Two papers are accepted at **ICML** 2025! See you in Vancouver (maybe)!
* 2025.03: [Award] One paper is accepted at **AMIA** Informatics Summit 2025 with the **Marco Ramoni Distinguished Paper Award**!
* 2025.01: [Paper] One paper is accepted at **ICLR** 2025 as a **Spotlight**! See you in Singapore (maybe)!
* 2024.12: [Paper] Two papers are accepted at **AAAI** 2025 as **Orals**! See you in Philadelphia!

<div class="zt-news-more-wrap" id="zt-news-more-wrap">
  <button type="button" class="zt-btn zt-btn--secondary" id="zt-news-more-btn">Show all updates</button>
</div>

</div>

<section id="research">
  <div class="zt-section-head">
    <h2>Research</h2>
    <a href="{{ '/publications/' | relative_url }}">View publications <span aria-hidden="true">→</span></a>
  </div>
  <p>At STAN Lab, we study how AI systems can use structured knowledge, physical laws, and feedback to reason about situations they have never seen.</p>
  <div class="zt-research-grid">
    <div>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
      <h3>Interpretability &amp; trustworthy AI</h3>
      <p>We use concept bottlenecks and sparse mechanisms to test whether a model’s explanations reflect how it made a decision. We also study defenses against distillation, trojans, and injection attacks.</p>
    </div>
    <div>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
      <h3>Neuro-symbolic reasoning</h3>
      <p>We combine symbolic rules, structured world models, and reinforcement learning to help language and multimodal models generalize beyond their training data.</p>
    </div>
    <div>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="14" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect></svg>
      <h3>Autonomous agents</h3>
      <p>We study how agents manage long-term memory, assess their reasoning step by step, and decide when to ask another model for help.</p>
    </div>
    <div>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2v7.31"></path><path d="M14 9.3V1.99"></path><path d="M8.5 2h7"></path><path d="M14 9.3a6.5 6.5 0 1 1-4 0"></path><path d="M5.52 16h12.96"></path></svg>
      <h3>AI for science &amp; healthcare</h3>
      <p>We incorporate physical laws and biological knowledge into foundation models for genomics, cell biology, equitable medical imaging, drug repurposing, and robotics.</p>
    </div>
  </div>
</section>
