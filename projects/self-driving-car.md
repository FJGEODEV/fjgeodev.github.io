---
title: Self-driving car experience
permalink: /projects-2/project-self-driving-car/
layout: page
---

### Part 1: Computer Vision and Deep Learning

- **Finding lane lines**
  - Workflow for lane detection pipeline:
    - Load video -> Greyscale transform ->Gaussian smoothing -> Canny edge detection -> select the region of interest -> Hough transform -> Draw lines on original video

<video controls preload="metadata" src="/assets/uploads/2020/04/solidWhiteRight.mp4" style="max-width:100%"></video>
<video controls preload="metadata" src="/assets/uploads/2020/04/clipped_drive_video.mp4" style="max-width:100%"></video>

- **Traffic sign classifier**
  - Datasets: German Traffic Sign Recognition Benchmark
  - Three layers neural network including a fully connected layer
  - Test accuracy: 0.935

![](/assets/uploads/2020/04/traffic_sign_classification.png)

- **Advanced lane finding**
  - Workflow:
    - Compute the camera **calibration matrix** and **distortion coefficient**s given a set of chessboard images.
    - Apply a **distortion correction** to raw images.
    - Use **color transforms**, **gradients**, etc., to create a thresholded binary image.
    - Apply a **perspective transform** to rectify binary image (“birds-eye view”).
    - Detect **lane pixels** and fit to find the lane boundary.
    - Determine **the curvature of the lane** and vehicle position with respect to center.
    - **Warp the detected lane boundaries** back onto the original image.
    - Output visual display of the lane boundaries and **numerical estimation** of lane curvature and vehicle position.

<video controls preload="metadata" src="/assets/uploads/2020/04/output_lane.mp4" style="max-width:100%"></video>

1. Vehicle detection and tracking

<video controls preload="metadata" src="/assets/uploads/2020/04/project_video_out.mp4" style="max-width:100%"></video>

#### Part 2: Sensor fusion, Localization, and control

Extended Kalman filter

<video controls preload="metadata" src="/assets/uploads/2020/04/Extended-Kalman-Filter.mp4" style="max-width:100%"></video>

1. Uncented Kalman Filter
2. Kidnapped vehicle
3. PID controller

<video controls preload="metadata" src="/assets/uploads/2020/04/PIDComp.mkv" style="max-width:100%"></video>

1. Model predictive control

#### Part 3: Path planning, concentrations, and system integration

1. Path planning
2. Semantic segmentation
3. Functional safety
4. Systemintegration
