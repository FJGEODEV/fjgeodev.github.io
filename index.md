---
title: Data Science Applications in Geophysical Interpretation
permalink: /
layout: home
---

{% include news.html %}

### **Introduction**:

Machine learning approaches to geophysical interpretation have recently shown success in automating the identification of structures in seismic data, which in turn can help reduce the time required for the interpretation life-cycle.

I have started to contribute to Landmark’s research team in areas of image segmentation, feature extraction, pattern recognition in salt body detection, fault plane prediction, and multi-facies classification. My experience also includes seismic processing, seismic modeling, inversion, and migration. I have been granted multiple U.S. patents and have several U.S. pending patents. During my research in academia and industry, I have published over 30 peer-reviewed technical papers and gave presentations at different geophysical conferences. Please check out other pages for more detailed projects, publications, and patents.

Below are my recent research and related papers. Some papers are still ***In Press*** and will be ***published soon***:

#### **Technology Spotlight 1:** [Optimize Seismic Interpretation with AI & Cloud Technologies](https://www.landmark.solutions/Spotlights/ID/49/Optimizing-Seismic-Fault-Interpretation-with-AI-and-Cloud-Technologies)

#### **Technology Spotlight 2:** [Prediction of Salt Boundaries using Deep Learning Neural Network](https://www.landmark.solutions/Spotlights/ID/295/Prediction-of-Salt-Boundaries-using-Deep-Learning-Neural-Network)

**AI ML Webinar** **Recording**: [Optimize Seismic Interpretation with AI & Cloud Technologies](https://cdnapisec.kaltura.com/html5/html5lib/v2.83.2/mwEmbedFrame.php/p/1781281/uiconf_id/34273702/entry_id/1_kxpb1bfw?wid=_1781281&iframeembed=true&playerId=kaltura_player_1602159439&entry_id=1_kxpb1bfw#), by Phill Norlund and Fan Jiang, Halliburton Landmark

#### Vision Transformer with Affinity Similarity Model for Interactive Seismic Interpretation, Jiang et al., [[PDF](/assets/uploads/2026/01/2025_IMAGE_Affinity_ViT_for-Interactive_Seismic_Interpretation.pdf)]

![](/assets/uploads/2026/01/image.png)

#### Leveraging Visual Prompting to Fine-Tune the Segment Anything Model for Seismic Facies Analysis, Jiang et al., [[PDF](/assets/uploads/2026/01/2025EAGE_Visual_Prompting_Finetune_SegmentAnything.pdf)]

![](/assets/uploads/2025/03/image-2-1024x509.png)

The architecture for fine-tuning Segment Anything Model (SAM) using multi-label visual prompts.

![](/assets/uploads/2025/03/image-3-1024x777.png)

Multiple validation tests of the original SAM and our fine-tuned model. Each color field represents a desired facies type. The IoU scores are significantly improved by fine-tuning SAM with seismic facies data

#### Implementation of frequency-dependent fault identification by convolutional neural networks with uncertainty analysis, Jiang et al., [[PDF](/assets/uploads/2025/03/2022-IMAGE-Implementation-of-frequency-dependent-fault-identificationby-convolutional-neural-networkswith-uncertainty-analysis.pdf)]

![](/assets/uploads/2025/03/image-1-1024x474.png)

The workflow to implement frequency-dependent neural network and uncertainty analysis to a fault interpretation process

#### Improving fault resolution from multiple angle stacks by latent feature analysis with deep learning, Jiang and Osypov, 2024 [[PDF](/assets/uploads/2025/03/2024_IMAGE_Data_Fusion_From_Multiple_Angle_Stacks.pdf)]

![](/assets/uploads/2025/03/image-1024x576.png)

Implemented a deep learning network to analyze the detailed faults and to extract deep features from latent space (shown at the above picture). The weight coefficient from the original VGG19 network is applied to each angle stack dependent fault volume at different layers.

#### Implementation of Denosing Diffusion Probability Model for Seismic Interpretation, Jiang and Osypov, IMAGE, 2023 [[PDF](/assets/uploads/2025/03/Jiang_Implementation-of-Denoising-Diffusion-Probability-Model-for-Seismic-Interpretation.pdf)]

![](/assets/uploads/2023/05/DDPM_IMAGE23-1024x603.png)

An architecture of the Diffusion Model for seismic interpretation. Seismic image is served as prior to guide the diffusion process.

![](/assets/uploads/2023/05/DDPM2_IMAGE23-1024x245.png)

Diffusion Model inference process from t=T to t=0. (Top) salt segmentation; (bottom) fault prediction.

#### Implementation of neural style transfer to mitigate domain discrepancy in the seismic salt interpretation, Jiang and Osypov, 2023 [[PDF](/assets/uploads/2023/09/2023_Fan_Implementation-of-neural-style-transfer-to-mitigate-domain-discrepancy.pdf)]

![](/assets/uploads/2023/05/NST_EAGE.png)

The comparisons of salt prediction between different train and test strategies.

#### Uncertainty analysis for seismic salt interpretation by deep learning, Jiang et al., 2022, [[PDF](/assets/uploads/2022/11/2022-Fan-Uncertainty-Analysis-for-Seismic-Salt-Interpretation-by-CNN.pdf)]

![](/assets/uploads/2022/11/image-1024x609.png)

#### Machine Learning Based Feature Importance Analysis Of Seismic Attributes To Assist Fault Prediction, Jiang and Norlund, 2022, [[PDF](/assets/uploads/2022/11/2022Published_Machine-Learning-Based-Feature-Importance-Analysis-of-Seismic-Attributes-to-Assisted-Fault-Prediction.pdf)]

![](/assets/uploads/2022/11/image-1.png)

Seismic attributes towards the predictability of seismic features.

#### \* **Assisted fault identification and surface extraction by machine learning, a case study from Oman**, Jiang et al., 2021, [[PDF](/assets/uploads/2021/09/Published_version_Jiang_AFI-Oman.pdf)]

![](/assets/uploads/2021/07/Picture1-1024x303.png)

Attribute-assisted fault prediction by deep learning and transfer learning, section & map view (Data courtesy of OXY)  
Colored dashed lines represent manual interpretation, black solid lines represent ML prediction.

![](/assets/uploads/2021/07/Picture2.png)

Fault extraction from the ML prediction volume (Data courtesy of OXY)

#### \* Assisted Fault Interpretation by Multi-scale Dilated Convolutional Neural Network, Jiang and Norlund, 2021,[[PDF](/assets/uploads/2021/10/2020_Jiang_Norlund_Multi-scale_AFI.pdf)]

![](/assets/uploads/2021/07/Picture3-1024x525.png)

Aggregated multi-scale receptive fields. Both seismic and discontinuity-along-dip will be used as dual-channel data to a CNN architecture. (Modified after Yu and Koltun, 2016)

#### \* The Evolution of Assisted Fault Interpretation — Part 2 [[PDF](/assets/uploads/2021/10/2021_Subsurface_Insight.pdf)]

- ![](/assets/uploads/2021/10/2021_Subsurface_Insight_P1-1-1024x703.png)

A simplified diagram showing how a U-Net Convolutional Neural Network takes an input seismic volume and classifies it into distinct features (fault & not-fault). Resolution = IL, XL, Z, Channels.

- ![](/assets/uploads/2021/10/2021_Subsurface_Insight_P2-1024x475.png)

A workflow for augmenting ML fault model training with (a) multiple seismic attributes, and (b) real data. Based on Jiang & Norlund, 2020.

#### \* Analysis of Seismic Attributes to Assist in the Classification of Salt by Multi-channel Convolutional Neural Networks, Jiang et al., 2020, [[PDF](/assets/uploads/2020/05/2020_Jiang-et-al_Analysis-of-Seismic-Attributes-to-Assist-in-the-Classification-of-Salt.pdf)]

![](/assets/uploads/2020/04/salt_comparison-1024x390.jpg)

(Data courtesy of SEAM)

#### \* Super Resolution of Fault Plane Prediction by a Generative Adversarial Network, Jiang and Norlund, 2020, [[PDF](/assets/uploads/2020/05/2020_Jiang_Norlund_Super-Resolution-of-Fault-Plane-Prediction-by-a-GAN.pdf)]

![](/assets/uploads/2020/04/Picture1-1-1024x286.jpg)

(Data courtesy of the Australian Government)

#### \* Seismic Attribute-Guided Automatic Fault Prediction by Deep Learning, Jiang and Norlund, 2020, [[PDF](/assets/uploads/2020/07/2020-Jiang-and-Norlund-Seismic-Attribute-Guided-AFI-by-Deep-Learning.pdf)].

![](/assets/uploads/2020/04/AFI-1024x460.jpg)

(Data courtesy of New Zealand Petroleum and Minerals)

#### \* Seismic Elastic Wave Modeling with an Adaptive Staggered Grid in Tilted Transversely Isotropic Media, Fan Jiang, 2020, [[PDF](/assets/uploads/2020/07/2020-Jiang-Adaptive-TTI-Elastic-Modeling.pdf)]

![](/assets/uploads/2020/04/AdaptiveGrid-1024x475.jpg)

#### \* Seismic Feature Extraction by Attribute-assisted Convolutional Neural Networks, Jiang et al., 2020, In press

#### \* Improve the Resolution of Fault Probability Map by Deep Learning Generative Adversarial Network, Jiang and Norlund, 2020, In press.

### [Deep learning enabled self-driving car](/projects-2/project-self-driving-car/)

<video controls preload="metadata" src="/assets/uploads/2020/04/self_driving_car.mp4" style="max-width:100%"></video>

#### Under “[Projects](/projects-2/)” page, you will find several projects I have lead and completed in recent years:

![](/assets/uploads/2020/04/1.jpg)

- Practical machine learning projects
  - [Self-driving car experience](/projects-2/project-self-driving-car/)
  - [Breast cancer classification](/projects-2/breast-cancer-classification/)
  - [Fashion class classification](/projects-2/fashion-class-classification/)
  - [Analyzing subscription through app behavior](/projects-2/analyzing-customer-subscription-through-app-behavior/)
  - Minimizing churn rate through analysis of financial habits
  - Credit card fraud detection
![](/assets/uploads/2020/04/3.png)

- Geophysical machine learning projects (will update later)
  - multi-label salt body recognition and classification
  - Automatic fault interpretation
  - Super-resolution of the classified fault probability map
![](/assets/uploads/2020/04/2.png)

- [Seismic data processing & imaging](/imaging/)
  - Adaptive grid for anisotropic wave modeling and inversion
  - Hybrid implementation of wave-equation-migration and reverse time migration in anisotropic structure
  - Microseismic modeling with moment tensor sources/simultaneous sources

### **Last but not least, LIFE is short but colorful, here is my [personal photography website](http://igeoph.com), hope you also enjoy it!**
