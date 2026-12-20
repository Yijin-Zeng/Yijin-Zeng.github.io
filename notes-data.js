window.NOTES_CONFIG = {
    "CHAPTERS":  [
                     {
                         "id":  "llm",
                         "title":  "Large Language Models",
                         "titleZh":  "大语言模型",
                         "shortTitle":  "LLM",
                         "color":  "#dc2626",
                         "colorClass":  "chapter-color-llm",
                         "subtopics":  [
                                           {
                                               "id":  "architecture",
                                               "title":  "Architecture",
                                               "titleZh":  "架构"
                                           },
                                           {
                                               "id":  "training-and-inference",
                                               "title":  "Training \u0026 Inference",
                                               "titleZh":  "训练与推理"
                                           },
                                           {
                                               "id":  "interpretability-and-safety",
                                               "title":  "Interpretability \u0026 Safety",
                                               "titleZh":  "可解释性与安全性"
                                           }
                                       ]
                     },
                     {
                         "id":  "machine-learning",
                         "title":  "Machine Learning",
                         "titleZh":  "机器学习",
                         "shortTitle":  "Machine Learning",
                         "color":  "#2563eb",
                         "colorClass":  "chapter-color-ml",
                         "subtopics":  [
                                           {
                                               "id":  "deep-learning",
                                               "title":  "Deep Learning",
                                               "titleZh":  "深度学习"
                                           },
                                           {
                                               "id":  "classic-ml",
                                               "title":  "Classic ML",
                                               "titleZh":  "经典机器学习"
                                           },
                                           {
                                               "id":  "retrieval-and-recommendation",
                                               "title":  "Retrieval \u0026 Recommendation",
                                               "titleZh":  "检索与推荐"
                                           }
                                       ]
                     },
                     {
                         "id":  "genai",
                         "title":  "Generative AI",
                         "titleZh":  "生成式人工智能",
                         "shortTitle":  "Generative AI",
                         "color":  "#16a34a",
                         "colorClass":  "chapter-color-genai",
                         "subtopics":  [

                                       ]
                     },
                     {
                         "id":  "math",
                         "title":  "Math \u0026 Statistics",
                         "titleZh":  "数学与统计学",
                         "shortTitle":  "Math \u0026 Statistics",
                         "color":  "#eab308",
                         "colorClass":  "chapter-color-math",
                         "subtopics":  [

                                       ]
                     },
                     {
                         "id":  "cs",
                         "title":  "Computer Science",
                         "titleZh":  "计算机科学",
                         "shortTitle":  "Computer Science",
                         "color":  "#ca8a04",
                         "colorClass":  "chapter-color-cs",
                         "subtopics":  [
                                           {
                                               "id":  "fundamentals",
                                               "title":  "Fundamentals",
                                               "titleZh":  "基础"
                                           },
                                           {
                                               "id":  "leetcode-style-questions",
                                               "title":  "LeetCode-Style Questions",
                                               "titleZh":  "力扣风格题目"
                                           }
                                       ]
                     }
                 ],
    "NOTES":  [
                  {
                      "title":  "Multi-Head Attention and Variants",
                      "url":  "blog/LLM/Architecture/multi-head-attention-and-variants.html",
                      "pdf":  "notes/LLM/Architecture/Multi-head Attention And Variants.pdf",
                      "desc":  "KV cache bottleneck and grouped query attention",
                      "chapter":  "llm",
                      "subtopic":  "architecture",
                      "year":  2025,
                      "timelineOrder":  1
                  },
                  {
                      "title":  "Linear Self-Attention",
                      "url":  "blog/LLM/Architecture/linear-self-attention.html",
                      "pdf":  "notes/LLM/Architecture/Linear Self Attention.pdf",
                      "desc":  "O(n²) → O(n) by reordering matrix multiplication",
                      "chapter":  "llm",
                      "subtopic":  "architecture",
                      "year":  2025,
                      "timelineOrder":  5
                  },
                  {
                      "title":  "FlashAttention",
                      "url":  "blog/LLM/Architecture/flash-attention.html",
                      "pdf":  "notes/LLM/Architecture/FlashAttention.pdf",
                      "desc":  "IO-aware exact attention via block-wise computation",
                      "chapter":  "llm",
                      "subtopic":  "architecture",
                      "year":  2026,
                      "timelineOrder":  8
                  },
                  {
                      "title":  "Massive Activations and Attention Sink",
                      "url":  "blog/LLM/Architecture/massive-attention-and-attention-sink.html",
                      "pdf":  "notes/LLM/Architecture/Massive Attention And Attention Sink.pdf",
                      "desc":  "Why LLMs dump attention onto the first token",
                      "chapter":  "llm",
                      "subtopic":  "architecture",
                      "year":  2026,
                      "timelineOrder":  4
                  },
                  {
                      "title":  "FFN and Mixture of Experts",
                      "url":  "blog/LLM/Architecture/ffn-and-moes.html",
                      "pdf":  "notes/LLM/Architecture/FFN and MoEs.pdf",
                      "desc":  "Sparse expert routing for more capacity, same compute",
                      "chapter":  "llm",
                      "subtopic":  "architecture",
                      "year":  2026,
                      "timelineOrder":  2
                  },
                  {
                      "title":  "Perplexity",
                      "url":  "blog/LLM/Architecture/perplexity.html",
                      "pdf":  "notes/LLM/Architecture/Perplexity.pdf",
                      "desc":  "What perplexity actually means as a metric",
                      "chapter":  "llm",
                      "subtopic":  "architecture",
                      "year":  2025,
                      "timelineOrder":  4
                  },
                  {
                      "title":  "RLHF",
                      "url":  "blog/LLM/Training \u0026 Inference/rlhf.html",
                      "pdf":  "notes/LLM/Training \u0026 Inference/RLHF.pdf",
                      "desc":  "Reward modelling → PPO for instruction following",
                      "chapter":  "llm",
                      "subtopic":  "training-and-inference",
                      "year":  2026,
                      "timelineOrder":  5
                  },
                  {
                      "title":  "Direct Preference Optimization",
                      "url":  "blog/LLM/Training \u0026 Inference/direct-preference-optimization.html",
                      "pdf":  "notes/LLM/Training \u0026 Inference/Direct Preference Optimization.pdf",
                      "desc":  "Alignment as supervised classification, no reward model needed",
                      "chapter":  "llm",
                      "subtopic":  "training-and-inference",
                      "year":  2026,
                      "timelineOrder":  11
                  },
                  {
                      "title":  "Speculative Decoding",
                      "url":  "blog/LLM/Training \u0026 Inference/speculative-decoding.html",
                      "pdf":  "notes/LLM/Training \u0026 Inference/Speculative Decoding.pdf",
                      "desc":  "Draft model + parallel verification, lossless speedup",
                      "chapter":  "llm",
                      "subtopic":  "training-and-inference",
                      "year":  2026,
                      "timelineOrder":  16
                  },
                  {
                      "title":  "Retrieval-Augmented Generation (RAG)",
                      "url":  "blog/LLM/Training \u0026 Inference/rag.html",
                      "pdf":  "notes/LLM/Training \u0026 Inference/RAG.pdf",
                      "desc":  "Chunking, embedding, and HNSW retrieval",
                      "chapter":  "llm",
                      "subtopic":  "training-and-inference",
                      "year":  2026,
                      "timelineOrder":  10
                  },
                  {
                      "title":  "Polysemanticity and Superposition",
                      "url":  "blog/LLM/Interpretability \u0026 Safety/polysemanticity-and-superposition.html",
                      "pdf":  "notes/LLM/Interpretability \u0026 Safety/Polysemanticity And Superposition.pdf",
                      "desc":  "Why neurons fire for unrelated concepts",
                      "chapter":  "llm",
                      "subtopic":  "interpretability-and-safety",
                      "year":  2026,
                      "timelineOrder":  13
                  },
                  {
                      "title":  "Text Watermarking",
                      "url":  "blog/LLM/Interpretability \u0026 Safety/text-watermarking.html",
                      "pdf":  "notes/LLM/Interpretability \u0026 Safety/Text Watermarking.pdf",
                      "desc":  "Detecting AI-generated text via statistical signals",
                      "chapter":  "llm",
                      "subtopic":  "interpretability-and-safety",
                      "year":  2026,
                      "timelineOrder":  14
                  },
                  {
                      "title":  "Backpropagation: From Scratch to Batch",
                      "url":  "blog/Machine Learning/Deep Learning/backpropagation.html",
                      "pdf":  "notes/Machine Learning/Deep Learning/Backpropagation.pdf",
                      "desc":  "Chain rule, numerator layout, and batch gradients",
                      "chapter":  "machine-learning",
                      "subtopic":  "deep-learning",
                      "year":  2026,
                      "timelineOrder":  20
                  },
                  {
                      "title":  "Shallow and Deep Neural Networks",
                      "url":  "blog/Machine Learning/Deep Learning/shallow-and-deep-neural-networks.html",
                      "pdf":  "notes/Machine Learning/Deep Learning/Shallow and Deep Neural Network.pdf",
                      "desc":  "Universal approximation and exponential expressiveness",
                      "chapter":  "machine-learning",
                      "subtopic":  "deep-learning",
                      "year":  2026,
                      "timelineOrder":  18
                  },
                  {
                      "title":  "Contrastive Learning",
                      "url":  "blog/Machine Learning/Deep Learning/contrastive-learning.html",
                      "pdf":  "notes/Machine Learning/Deep Learning/Contrastive Learning.pdf",
                      "desc":  "CLIP, pairwise loss, and triplet loss",
                      "chapter":  "machine-learning",
                      "subtopic":  "deep-learning",
                      "year":  2026,
                      "timelineOrder":  12
                  },
                  {
                      "title":  "SLERP for Model Merging",
                      "url":  "blog/Machine Learning/Deep Learning/slerp-model-merging.html",
                      "pdf":  "notes/Machine Learning/Deep Learning/SLERP For Model Merging.pdf",
                      "desc":  "Spherical interpolation of weight matrices",
                      "chapter":  "machine-learning",
                      "subtopic":  "deep-learning",
                      "year":  2026,
                      "timelineOrder":  7
                  },
                  {
                      "title":  "From SGD to Adam",
                      "url":  "blog/Machine Learning/Deep Learning/from-sgd-to-adam.html",
                      "pdf":  "notes/Machine Learning/Deep Learning/Adam.pdf",
                      "desc":  "Why each piece of Adam exists",
                      "chapter":  "machine-learning",
                      "subtopic":  "deep-learning",
                      "year":  2026,
                      "timelineOrder":  31
                  },
                  {
                      "title":  "Adam and AdamW",
                      "url":  "blog/Machine Learning/Deep Learning/adam-and-adamw.html",
                      "pdf":  "notes/Machine Learning/Deep Learning/Adam and AdamW.pdf",
                      "desc":  "Why L2 loss breaks Adam, and AdamW\u0027s fix",
                      "chapter":  "machine-learning",
                      "subtopic":  "deep-learning",
                      "year":  2026,
                      "timelineOrder":  32
                  },
                  {
                      "title":  "SGD and Implicit Regularization",
                      "url":  "blog/Machine Learning/Deep Learning/sgd-and-implicit-regularization.html",
                      "pdf":  "notes/Machine Learning/Deep Learning/SGD and Implicit Regularization.pdf",
                      "desc":  "Why gradient descent secretly regularizes itself",
                      "chapter":  "machine-learning",
                      "subtopic":  "deep-learning",
                      "year":  2026,
                      "timelineOrder":  33
                  },
                  {
                      "title":  "Parameter Initialization",
                      "url":  "blog/Machine Learning/Deep Learning/parameter-initialization.html",
                      "pdf":  "notes/Machine Learning/Deep Learning/Parameter Initialization.pdf",
                      "desc":  "Why He initialization keeps variance stable",
                      "chapter":  "machine-learning",
                      "subtopic":  "deep-learning",
                      "year":  2026,
                      "timelineOrder":  34
                  },
                  {
                      "title":  "Residual Connections",
                      "url":  "blog/Machine Learning/Deep Learning/residual-connections.html",
                      "pdf":  "notes/Machine Learning/Deep Learning/Residual Connections.pdf",
                      "desc":  "Why one extra addition makes depth trainable",
                      "chapter":  "machine-learning",
                      "subtopic":  "deep-learning",
                      "year":  2026,
                      "timelineOrder":  35
                  },
                  {
                      "title":  "Bias-Variance Trade-off and Double Descent",
                      "url":  "blog/Machine Learning/Deep Learning/bias-variance-trade-off-and-double-descent.html",
                      "pdf":  "notes/Machine Learning/Deep Learning/Bias Variance Trade-off And Double Descent.pdf",
                      "desc":  "Why bigger models can generalize better",
                      "chapter":  "machine-learning",
                      "subtopic":  "deep-learning",
                      "year":  2026,
                      "timelineOrder":  36
                  },
                  {
                      "title":  "RNNs and Attention",
                      "url":  "blog/Machine Learning/Deep Learning/rnns-and-attention.html",
                      "pdf":  "notes/Machine Learning/Deep Learning/RNNs and Attention.pdf",
                      "desc":  "LSTM, GRU, and Bahdanau attention before Transformers",
                      "chapter":  "machine-learning",
                      "subtopic":  "deep-learning",
                      "year":  2026,
                      "timelineOrder":  43
                  },
                  {
                      "title":  "SHAP and LIME",
                      "url":  "blog/Machine Learning/Classic ML/shap-and-lime.html",
                      "pdf":  "notes/Machine Learning/Classic ML/SHAP and LIME.pdf",
                      "desc":  "Model-agnostic feature attribution methods",
                      "chapter":  "machine-learning",
                      "subtopic":  "classic-ml",
                      "year":  2026,
                      "timelineOrder":  1
                  },
                  {
                      "title":  "E2E Machine Learning Project Checklist",
                      "url":  "blog/Machine Learning/Classic ML/e2e-machine-learning-project.html",
                      "pdf":  "notes/Machine Learning/Classic ML/E2E Machine Learning Project.pdf",
                      "desc":  "A checklist from framing the problem to production",
                      "chapter":  "machine-learning",
                      "subtopic":  "classic-ml",
                      "year":  2026,
                      "timelineOrder":  37
                  },
                  {
                      "title":  "PCA and PPCA",
                      "url":  "blog/Machine Learning/Classic ML/pca-and-ppca.html",
                      "pdf":  "notes/Machine Learning/Classic ML/PCA and PPCA.pdf",
                      "desc":  "Eigenvectors, the Lagrangian, and a probabilistic view",
                      "chapter":  "machine-learning",
                      "subtopic":  "classic-ml",
                      "year":  2026,
                      "timelineOrder":  52
                  },
                  {
                      "title":  "K-means and Hierarchical K-means",
                      "url":  "blog/Machine Learning/Classic ML/kmeans-and-hierarchical-kmeans.html",
                      "pdf":  "notes/Machine Learning/Classic ML/KMeans and Hierarchical KMeans.pdf",
                      "desc":  "K-means++, choosing k, and why hierarchical splits help",
                      "chapter":  "machine-learning",
                      "subtopic":  "classic-ml",
                      "year":  2026,
                      "timelineOrder":  50
                  },
                  {
                      "title":  "Gaussian Mixture Model and EM Algorithm",
                      "url":  "blog/Machine Learning/Classic ML/gaussian-mixture-model-and-em-algorithm.html",
                      "pdf":  "notes/Machine Learning/Classic ML/Gaussian Mixture Model and EM Algorithm.pdf",
                      "desc":  "Why K-means fails and EM fixes it",
                      "chapter":  "machine-learning",
                      "subtopic":  "classic-ml",
                      "year":  2026,
                      "timelineOrder":  27
                  },
                  {
                      "title":  "Linear Regression",
                      "url":  "blog/Machine Learning/Classic ML/linear-regression.html",
                      "pdf":  "notes/Machine Learning/Classic ML/Linear Regression.pdf",
                      "desc":  "Estimation, projection, and the Gauss-Markov theorem",
                      "chapter":  "machine-learning",
                      "subtopic":  "classic-ml",
                      "year":  2026,
                      "timelineOrder":  44
                  },
                  {
                      "title":  "ARIMA",
                      "url":  "blog/Machine Learning/Classic ML/arima.html",
                      "pdf":  "notes/Machine Learning/Classic ML/ARIMA.pdf",
                      "desc":  "White noise, MA, AR, and differencing for time series",
                      "chapter":  "machine-learning",
                      "subtopic":  "classic-ml",
                      "year":  2026,
                      "timelineOrder":  45
                  },
                  {
                      "title":  "Dense Retrieval",
                      "url":  "blog/Machine Learning/Retrieval \u0026 Recommendation/dense-retrieval.html",
                      "pdf":  "notes/Machine Learning/Retrieval \u0026 Recommendation/Dense Retrieval .pdf",
                      "desc":  "Bi-encoders, cross-encoders, and late-interaction (ColBERT)",
                      "chapter":  "machine-learning",
                      "subtopic":  "retrieval-and-recommendation",
                      "year":  2026,
                      "timelineOrder":  38
                  },
                  {
                      "title":  "Sparse Retrieval",
                      "url":  "blog/Machine Learning/Retrieval \u0026 Recommendation/sparse-retrieval.html",
                      "pdf":  "notes/Machine Learning/Retrieval \u0026 Recommendation/Sparse Retrieval.pdf",
                      "desc":  "TF-IDF, BM25, and sparse-but-semantic SPLADE",
                      "chapter":  "machine-learning",
                      "subtopic":  "retrieval-and-recommendation",
                      "year":  2026,
                      "timelineOrder":  39
                  },
                  {
                      "title":  "Learning to Rank Algorithms",
                      "url":  "blog/Machine Learning/Retrieval \u0026 Recommendation/learning-to-rank-algorithms.html",
                      "pdf":  "notes/Machine Learning/Retrieval \u0026 Recommendation/Learning To Rank Algorithms.pdf",
                      "desc":  "Pointwise, pairwise, and listwise losses",
                      "chapter":  "machine-learning",
                      "subtopic":  "retrieval-and-recommendation",
                      "year":  2026,
                      "timelineOrder":  40
                  },
                  {
                      "title":  "LTR Pipeline",
                      "url":  "blog/Machine Learning/Retrieval \u0026 Recommendation/ltr-pipeline.html",
                      "pdf":  "notes/Machine Learning/Retrieval \u0026 Recommendation/LTR Pipeline.pdf",
                      "desc":  "From implicit feedback to NDCG, end to end",
                      "chapter":  "machine-learning",
                      "subtopic":  "retrieval-and-recommendation",
                      "year":  2026,
                      "timelineOrder":  41
                  },
                  {
                      "title":  "Generative Adversarial Networks (GANs)",
                      "url":  "blog/Generative AI/gan.html",
                      "pdf":  "notes/Generative AI/GAN.pdf",
                      "desc":  "Minmax games, mode collapse, and why Wasserstein helps",
                      "chapter":  "genai",
                      "subtopic":  null,
                      "year":  2026,
                      "timelineOrder":  22
                  },
                  {
                      "title":  "Conditional and Style GAN",
                      "url":  "blog/Generative AI/conditional-and-style-gan.html",
                      "pdf":  "notes/Generative AI/Conditional and Style GAN.pdf",
                      "desc":  "Controlling what a GAN generates",
                      "chapter":  "genai",
                      "subtopic":  null,
                      "year":  2026,
                      "timelineOrder":  23
                  },
                  {
                      "title":  "Variational Autoencoders (VAE)",
                      "url":  "blog/Generative AI/vae.html",
                      "pdf":  "notes/Generative AI/VAE.pdf",
                      "desc":  "From Gaussian mixtures to the ELBO",
                      "chapter":  "genai",
                      "subtopic":  null,
                      "year":  2026,
                      "timelineOrder":  24
                  },
                  {
                      "title":  "Normalizing Flow",
                      "url":  "blog/Generative AI/normalizing-flow.html",
                      "pdf":  "notes/Generative AI/Normalizing Flow.pdf",
                      "desc":  "Exact likelihoods via invertible transformations",
                      "chapter":  "genai",
                      "subtopic":  null,
                      "year":  2026,
                      "timelineOrder":  25
                  },
                  {
                      "title":  "Diffusion Models",
                      "url":  "blog/Generative AI/diffusion.html",
                      "pdf":  "notes/Generative AI/Diffusion.pdf",
                      "desc":  "From pure noise to images, derived fully",
                      "chapter":  "genai",
                      "subtopic":  null,
                      "year":  2026,
                      "timelineOrder":  26
                  },
                  {
                      "title":  "Fourier Transform",
                      "url":  "blog/Math \u0026 Statistics/fourier-transform.html",
                      "pdf":  "notes/Math \u0026 Statistics/Fourier Transform.pdf",
                      "desc":  "The winding machine intuition → integral formula",
                      "chapter":  "math",
                      "subtopic":  null,
                      "year":  2026,
                      "timelineOrder":  6
                  },
                  {
                      "title":  "Constrained Optimization",
                      "url":  "blog/Math \u0026 Statistics/constrained-optimization.html",
                      "pdf":  "notes/Math \u0026 Statistics/Constraint Optimization Problem.pdf",
                      "desc":  "Lagrange duality, KKT conditions, and strong duality",
                      "chapter":  "math",
                      "subtopic":  null,
                      "year":  2026,
                      "timelineOrder":  19
                  },
                  {
                      "title":  "Linear Programming",
                      "url":  "blog/Math \u0026 Statistics/linear-programming.html",
                      "pdf":  "notes/Math \u0026 Statistics/Linear Programming.pdf",
                      "desc":  "Corner points, geometry, and the simplex algorithm",
                      "chapter":  "math",
                      "subtopic":  null,
                      "year":  2026,
                      "timelineOrder":  28
                  },
                  {
                      "title":  "Wasserstein Distance",
                      "url":  "blog/Math \u0026 Statistics/wasserstein-distance.html",
                      "pdf":  "notes/Math \u0026 Statistics/Wasserstein Distance.pdf",
                      "desc":  "Earth mover\u0027s view of comparing distributions",
                      "chapter":  "math",
                      "subtopic":  null,
                      "year":  2026,
                      "timelineOrder":  29
                  },
                  {
                      "title":  "Singular Value Decomposition (SVD)",
                      "url":  "blog/Math \u0026 Statistics/svd.html",
                      "pdf":  "notes/Math \u0026 Statistics/SVD.pdf",
                      "desc":  "Deriving A = UΣV^T from the eigenvectors of AA^T",
                      "chapter":  "math",
                      "subtopic":  null,
                      "year":  2026,
                      "timelineOrder":  42
                  },
                  {
                      "title":  "Review of Change Point Detection Methods",
                      "url":  "blog/Math \u0026 Statistics/change-point-detection.html",
                      "pdf":  "notes/Math \u0026 Statistics/ReviewForCPD.pdf",
                      "desc":  "Finding structural shifts in time series data",
                      "chapter":  "math",
                      "subtopic":  null,
                      "year":  2025,
                      "timelineOrder":  2
                  },
                  {
                      "title":  "Gaussian Identities",
                      "url":  "blog/Math \u0026 Statistics/gaussian-identities.html",
                      "pdf":  "notes/Math \u0026 Statistics/Gaussian Identities .pdf",
                      "desc":  "MGF, multivariate proofs, and conditional distributions",
                      "chapter":  "math",
                      "subtopic":  null,
                      "year":  2026,
                      "timelineOrder":  46
                  },
                  {
                      "title":  "Nonuniform Random Number Generation",
                      "url":  "blog/Math \u0026 Statistics/nonuniform-random-number-generation.html",
                      "pdf":  "notes/Math \u0026 Statistics/Nonuniform Random Number Generation.pdf",
                      "desc":  "Inversion, acceptance-rejection, and Box-Muller",
                      "chapter":  "math",
                      "subtopic":  null,
                      "year":  2026,
                      "timelineOrder":  47
                  },
                  {
                      "title":  "Numerical Stability and QR Decomposition",
                      "url":  "blog/Math \u0026 Statistics/numerical-stability-and-qr-decomposition.html",
                      "pdf":  "notes/Math \u0026 Statistics/Numerical Stability and QR Decomposition.pdf",
                      "desc":  "Condition numbers and why we avoid X^TX",
                      "chapter":  "math",
                      "subtopic":  null,
                      "year":  2026,
                      "timelineOrder":  48
                  },
                  {
                      "title":  "PLU Decomposition and Implementation",
                      "url":  "blog/Math \u0026 Statistics/plu-decomposition-and-implementation.html",
                      "pdf":  "notes/Math \u0026 Statistics/PLU Decomposition and Implementation.pdf",
                      "desc":  "Gaussian elimination as elementary matrices",
                      "chapter":  "math",
                      "subtopic":  null,
                      "year":  2026,
                      "timelineOrder":  49
                  },
                  {
                      "title":  "Disjoint Set Union",
                      "url":  "blog/Computer Science/Fundamentals/disjoint-set-union.html",
                      "pdf":  "notes/Computer Science/Fundamentals/Disjoint Set Union.pdf",
                      "desc":  "Nearly O(1) connectivity queries with union-find",
                      "chapter":  "cs",
                      "subtopic":  "fundamentals",
                      "year":  2026,
                      "timelineOrder":  21
                  },
                  {
                      "title":  "GPU Basics",
                      "url":  "blog/Computer Science/Fundamentals/gpu-basics.html",
                      "pdf":  "notes/Computer Science/Fundamentals/GPU Basics.pdf",
                      "desc":  "Memory hierarchy, SMs, and how a GPU does a matrix multiplication",
                      "chapter":  "cs",
                      "subtopic":  "fundamentals",
                      "year":  2026,
                      "timelineOrder":  51
                  },
                  {
                      "title":  "Bits and Bytes",
                      "url":  "blog/Computer Science/Fundamentals/bits-and-bytes.html",
                      "pdf":  "notes/Computer Science/Fundamentals/Bits And Bytes.pdf",
                      "desc":  "How floating-point numbers are stored in 32 bits",
                      "chapter":  "cs",
                      "subtopic":  "fundamentals",
                      "year":  2026,
                      "timelineOrder":  15
                  },
                  {
                      "title":  "Binary Indexed Tree",
                      "url":  "blog/Computer Science/Fundamentals/binary-indexed-tree.html",
                      "pdf":  "notes/Computer Science/Fundamentals/Binary Indexed Tree.pdf",
                      "desc":  "O(log n) prefix sums and updates via bit manipulation",
                      "chapter":  "cs",
                      "subtopic":  "fundamentals",
                      "year":  2026,
                      "timelineOrder":  17
                  },
                  {
                      "title":  "Huffman Encoding",
                      "url":  "blog/Computer Science/Fundamentals/huffman-encoding.html",
                      "pdf":  "notes/Computer Science/Fundamentals/Huffman Encoding.pdf",
                      "desc":  "Building optimal prefix codes for lossless compression",
                      "chapter":  "cs",
                      "subtopic":  "fundamentals",
                      "year":  2026,
                      "timelineOrder":  30
                  },
                  {
                      "title":  "Dijkstra\u0027s Algorithm",
                      "url":  "blog/Computer Science/Fundamentals/dijkstra-algorithm.html",
                      "pdf":  "notes/Computer Science/Fundamentals/Dijkstra Algorithm.pdf",
                      "desc":  "Heap-based shortest path with correctness proof",
                      "chapter":  "cs",
                      "subtopic":  "fundamentals",
                      "year":  2026,
                      "timelineOrder":  9
                  },
                  {
                      "title":  "416. Partition Equal Subset Sum",
                      "url":  "blog/Computer Science/Leetcode Style Question/partition-equal-subset-sum.html",
                      "pdf":  "notes/Computer Science/Leetcode Style Question/416 Partition Equal Subset Sum.pdf",
                      "desc":  "Brute force → memoization → bottom-up DP",
                      "chapter":  "cs",
                      "subtopic":  "leetcode-style-questions",
                      "year":  2026,
                      "timelineOrder":  3
                  },
                  {
                      "title":  "142. Linked List Cycle II",
                      "url":  "blog/Computer Science/Leetcode Style Question/linked-list-cycle-ii.html",
                      "pdf":  "notes/Computer Science/Leetcode Style Question/142 Linked List Cycle II.pdf",
                      "desc":  "Floyd\u0027s algorithm: why reset-to-head works",
                      "chapter":  "cs",
                      "subtopic":  "leetcode-style-questions",
                      "year":  2025,
                      "timelineOrder":  3
                  }
              ]
};
