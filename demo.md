### Increasing Damages in the Encrypted Color Image

**domain:** image processing + cyber.

**link:** https://uijrt.com/articles/v3/i5/UIJRTV3I50008.pdf

basic working:

* **The Problem:** Scrambling big pictures using normal math methods takes too long.
* **The Setup:** You and your friend secretly save the **same random picture (Key)** on your phones ahead of time.
* **Sending:** You mix your **Secret Picture** with that **Key**, shuffle it up, and send the messy result. It looks like random garbage to anyone else.
* **Receiving:** Your friend uses their saved **Key** to unmix the garbage and see your **Secret Picture**.

It is just a way faster way to hide pictures in plain sight.

![alt text](/enc.png)

### Deepfake 

The execution pipeline processes input media through six main steps:

    Data Acquisition & Upload: The user uploads a video or image via a web interface.

    Preprocessing (Face Detection & Cropping): Tools like MTCNN or OpenCV Haar Cascades segment input video into frames and isolate facial regions, stripping background noise.

    Feature Extraction: The system inspects spatial and temporal anomalies—such as unnatural eye blinking, frame distortion, lighting irregularities, and frequency artifacts.

    Model Prediction: Extracted facial features are evaluated using pre-trained deep learning networks (e.g., CNNs, ResNet, XceptionNet, or LSTMs).

    Output & Confidence Score: The system classifies media as REAL or FAKE along with a confidence metric.

    Web Deployment: A frontend built with HTML serves as an interface connected to a backend running Flask or Django.

![alt text](/deepfake_pro.png)